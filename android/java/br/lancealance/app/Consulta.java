package br.lancealance.app;

import java.io.IOException;
import java.net.HttpURLConnection;
import java.net.URL;
import java.util.*;

/** Pergunta ao servidor se há desafios ou pedidos de amizade. Java puro, testável fora do Android. */
class Consulta {
    /** @return linhas {chave, título, texto}; null se a conta não vale mais. */
    static List<String[]> busca(String srv, String tok, String fcm) throws IOException {
        HttpURLConnection c = (HttpURLConnection) new URL(srv + "/avisos").openConnection();
        c.setConnectTimeout(15000); c.setReadTimeout(15000); c.setUseCaches(false);
        c.setRequestMethod("POST"); c.setDoOutput(true); c.setFixedLengthStreamingMode(0);
        c.setRequestProperty("Authorization", "Bearer " + tok);
        if (fcm != null) c.setRequestProperty("X-Toque", fcm); // onde o servidor pode tocar este celular
        try {
            c.getOutputStream().close();
            int n = c.getResponseCode();
            if (n == 401) return null;
            if (n != 200) throw new IOException("HTTP " + n);
            List<String[]> r = new ArrayList<String[]>();
            for (String l : new String(Updater.read(c.getInputStream(), 100000), "UTF-8").split("\n")) { String[] p = l.split("\t"); if (p.length == 3) r.add(p); }
            return r;
        } finally { c.disconnect(); }
    }
    /** Só o que ainda não foi mostrado. Atualiza "vistos", descartando o que já saiu da lista. */
    static List<String[]> novos(List<String[]> l, Set<String> vistos) {
        List<String[]> r = new ArrayList<String[]>(); Set<String> agora = new HashSet<String>();
        for (String[] p : l) { agora.add(p[0]); if (!vistos.contains(p[0])) r.add(p); }
        vistos.clear(); vistos.addAll(agora);
        return r;
    }
}
