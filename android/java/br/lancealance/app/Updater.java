package br.lancealance.app;

import java.io.*;
import java.net.HttpURLConnection;
import java.net.URL;
import java.security.*;
import java.util.Properties;
import java.util.zip.GZIPInputStream;

/** Baixa a página nova do app e só a aceita se estiver assinada com a mesma chave do APK. Java puro, testável fora do Android. */
class Updater {
    static final String BASE = "https://raw.githubusercontent.com/camundejoao-dotcom/app-de-analise-de-partidas-do-chess.com/download/";
    static final int MAX = 30000000;
    final File dir; final int apk; final PublicKey key;

    Updater(File dir, int apk, PublicKey key) { this.dir = dir; this.apk = apk; this.key = key; }

    /** Versão mais nova já baixada, se for mais nova que a do APK. */
    synchronized int version() {
        int best = 0; String[] l = dir.list();
        if (l != null) for (String n : l) if (n.matches("\\d{1,9}\\.html")) best = Math.max(best, Integer.parseInt(n.substring(0, n.length() - 5)));
        return best > apk ? best : 0;
    }
    synchronized File current() { int v = version(); return v == 0 ? null : new File(dir, v + ".html"); }
    /** Descarta a versão com defeito e lembra dela, para não baixar de novo. */
    synchronized void discard() { int v = version(); if (v == 0) return; new File(dir, v + ".html").delete(); try { new File(dir, v + ".ruim").createNewFile(); } catch (IOException e) { } }

    /** @return {nome, nota, link}: link só quando é preciso baixar outro APK. null = nada novo. */
    String[] check(String base) throws Exception {
        Properties p = new Properties();
        p.load(new InputStreamReader(new ByteArrayInputStream(get(base + "atualizacao.txt", 20000)), "UTF-8"));
        int v = Integer.parseInt(p.getProperty("versao")), min = Integer.parseInt(p.getProperty("apk"));
        String sha = p.getProperty("sha256"), nome = p.getProperty("nome"), nota = p.getProperty("nota", "");
        if (v <= Math.max(apk, version()) || new File(dir, v + ".ruim").exists()) return null;
        Signature s = Signature.getInstance("SHA256withRSA"); s.initVerify(key);
        s.update((v + "\n" + min + "\n" + nome + "\n" + nota + "\n" + sha).getBytes("UTF-8"));
        if (!s.verify(hex(p.getProperty("assinatura")))) throw new SecurityException("assinatura");
        if (min > apk) return new String[]{ nome, nota, base.replace("raw.githubusercontent.com", "github.com").replace("/download/", "/raw/download/") + "lance-a-lance.apk" };
        byte[] html = read(new GZIPInputStream(new ByteArrayInputStream(get(base + "app-" + v + ".html.gz", MAX))), MAX);
        if (!MessageDigest.isEqual(MessageDigest.getInstance("SHA-256").digest(html), hex(sha))) throw new SecurityException("sha256");
        synchronized (this) {
            dir.mkdirs(); File t = new File(dir, "novo.tmp"), f = new File(dir, v + ".html"); File[] old = dir.listFiles();
            FileOutputStream o = new FileOutputStream(t); try { o.write(html); o.getFD().sync(); } finally { o.close(); }
            if (!t.renameTo(f)) throw new IOException("gravar");
            if (old != null) for (File x : old) if (x.getName().endsWith(".html") && !x.equals(f)) x.delete();
        }
        return new String[]{ nome, nota, null };
    }
    static byte[] get(String u, int max) throws IOException {
        HttpURLConnection c = (HttpURLConnection) new URL(u).openConnection(); c.setConnectTimeout(15000); c.setReadTimeout(30000); c.setUseCaches(false);
        try { if (c.getResponseCode() != 200) throw new IOException("HTTP " + c.getResponseCode()); return read(c.getInputStream(), max); } finally { c.disconnect(); }
    }
    static byte[] read(InputStream in, int max) throws IOException {
        ByteArrayOutputStream o = new ByteArrayOutputStream(); byte[] b = new byte[65536]; int n;
        try { while ((n = in.read(b)) > 0) { o.write(b, 0, n); if (o.size() > max) throw new IOException("grande demais"); } } finally { in.close(); }
        return o.toByteArray();
    }
    static byte[] hex(String s) { byte[] r = new byte[s.length() / 2]; for (int i = 0; i < r.length; i++) r[i] = (byte) Integer.parseInt(s.substring(2 * i, 2 * i + 2), 16); return r; }
}
