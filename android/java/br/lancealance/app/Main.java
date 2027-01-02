package br.lancealance.app;

import android.app.Activity;
import android.content.ActivityNotFoundException;
import android.content.Intent;
import android.content.pm.PackageInfo;
import android.content.pm.PackageManager;
import android.net.Uri;
import android.os.Bundle;
import android.webkit.*;
import java.io.ByteArrayInputStream;
import java.io.File;
import java.io.FileInputStream;
import java.io.IOException;
import java.io.InputStream;
import java.security.cert.CertificateFactory;
import java.util.Collections;

/** Mostra o app, que vem dentro do APK, em um WebView. */
public class Main extends Activity {
    // Endereço reservado pelo Android para arquivos locais: nada sai para a internet.
    static final String HOST = "appassets.androidplatform.net", HOME = "https://" + HOST + "/index.html";
    WebView web;
    ValueCallback<Uri[]> pick;
    Updater up;
    long checked;
    boolean checking, usingUpdate;
    String notice;
    static volatile boolean aberto; // na tela agora

    @Override protected void onCreate(Bundle b) {
        super.onCreate(b);
        setVolumeControlStream(android.media.AudioManager.STREAM_MUSIC);
        try {
            PackageInfo p = getPackageManager().getPackageInfo(getPackageName(), PackageManager.GET_SIGNATURES);
            up = new Updater(new File(getFilesDir(), "atualizacao"), p.versionCode,
                CertificateFactory.getInstance("X.509").generateCertificate(new ByteArrayInputStream(p.signatures[0].toByteArray())).getPublicKey());
        } catch (Exception e) { up = null; }
        web = new WebView(this);
        web.setBackgroundColor(0xff391c23);
        WebSettings s = web.getSettings();
        s.setJavaScriptEnabled(true);
        s.setDomStorageEnabled(true);
        s.setAllowFileAccess(false);
        s.setAllowContentAccess(true);
        web.addJavascriptInterface(new Ponte(this), "LalApp"); // só a página do próprio app é aberta aqui
        web.setWebViewClient(new WebViewClient() {
            @Override public WebResourceResponse shouldInterceptRequest(WebView v, WebResourceRequest r) {
                if (!HOST.equals(r.getUrl().getHost())) return null;
                if ("/index.html".equals(r.getUrl().getPath())) try {
                    File f = up == null ? null : up.current();
                    usingUpdate = f != null;
                    InputStream in = f != null ? new FileInputStream(f) : getAssets().open("index.html");
                    return new WebResourceResponse("text/html", "utf-8", 200, "OK", Collections.singletonMap("Cache-Control", "no-store"), in);
                } catch (IOException e) { /* cai no vazio abaixo */ }
                return new WebResourceResponse("text/plain", "utf-8", 404, "Not Found", null, new ByteArrayInputStream(new byte[0]));
            }
            @Override public boolean shouldOverrideUrlLoading(WebView v, WebResourceRequest r) {
                if (HOST.equals(r.getUrl().getHost())) return false;
                try { startActivity(new Intent(Intent.ACTION_VIEW, r.getUrl())); } catch (ActivityNotFoundException e) { }
                return true;
            }
            @Override public void onPageFinished(WebView v, String url) {
                v.evaluateJavascript("!!window.lalOk", new ValueCallback<String>() {
                    @Override public void onReceiveValue(String ok) {
                        if ("true".equals(ok)) tell();
                        else if (usingUpdate && up != null) { up.discard(); web.loadUrl(HOME); } // atualização com defeito: volta à versão do APK
                    }
                });
            }
            @Override public boolean onRenderProcessGone(WebView v, RenderProcessGoneDetail d) { recreate(); return true; }
        });
        web.setWebChromeClient(new WebChromeClient() {
            @Override public boolean onShowFileChooser(WebView v, ValueCallback<Uri[]> cb, FileChooserParams p) {
                if (pick != null) pick.onReceiveValue(null);
                pick = cb;
                // Arquivos .pgn costumam vir sem tipo definido, por isso aceita qualquer um.
                Intent i = new Intent(Intent.ACTION_GET_CONTENT).addCategory(Intent.CATEGORY_OPENABLE).setType("*/*").putExtra(Intent.EXTRA_ALLOW_MULTIPLE, true);
                try { startActivityForResult(i, 1); } catch (ActivityNotFoundException e) { pick = null; return false; }
                return true;
            }
        });
        setContentView(web);
        if (b == null || web.restoreState(b) == null) web.loadUrl(HOME + destino(getIntent()));
    }
    /** Toque na notificação ou em um link de desafio. */
    static String destino(Intent i) {
        if (i == null || (i.getFlags() & Intent.FLAG_ACTIVITY_LAUNCHED_FROM_HISTORY) != 0) return "";
        Uri u = i.getData();
        String c = u == null || u.getPath() == null ? "" : u.getPath().replaceFirst("^/j/", "");
        if (c.matches("[A-Za-z0-9]{6}")) return "?j=" + c + "#jogar";
        return i.getBooleanExtra("jogar", false) ? "#jogar" : "";
    }
    void abre(Intent i) {
        String d = destino(i);
        if (d.startsWith("?")) web.loadUrl(HOME + d);
        else if (d.length() > 0) web.evaluateJavascript("if(location.hash!=='#jogar-partida')location.hash='jogar'", null);
    }
    @Override protected void onNewIntent(Intent i) { super.onNewIntent(i); setIntent(i); abre(i); }
    @Override protected void onPause() { aberto = false; super.onPause(); }
    @Override public void onRequestPermissionsResult(int code, String[] p, int[] r) { if (code == 2) web.evaluateJavascript("window.lalAvisos&&lalAvisos()", null); }
    /** Procura versão nova ao abrir o app, no máximo uma vez por hora. */
    @Override protected void onResume() {
        super.onResume();
        aberto = true; Avisos.limpa(this);
        web.evaluateJavascript("window.lalAvisos&&LalApp.avisos()==='sim'&&document.querySelector('#avz')&&lalAvisos()", null);
        long now = System.currentTimeMillis();
        if (up == null || checking || now - checked < 3600000L) return;
        checking = true;
        new Thread() { @Override public void run() {
            String[] r = null; boolean ok = false;
            try { r = up.check(Updater.BASE); ok = true; } catch (Exception e) { /* sem internet: tenta na próxima vez */ }
            final String[] res = r; final boolean done = ok;
            runOnUiThread(new Runnable() { @Override public void run() {
                checking = false;
                if (done) checked = System.currentTimeMillis();
                if (res == null || isDestroyed()) return;
                notice = "window.lalUpdate&&lalUpdate(" + js(res[0]) + "," + js(res[1]) + "," + js(res[2]) + ")";
                web.evaluateJavascript("!!window.lalOk", new ValueCallback<String>() { @Override public void onReceiveValue(String v) { if ("true".equals(v)) tell(); } });
            } });
        } }.start();
    }
    void tell() { if (notice != null) { web.evaluateJavascript(notice, null); notice = null; } }
    static String js(String s) { return s == null ? "null" : org.json.JSONObject.quote(s); }
    @Override protected void onActivityResult(int code, int result, Intent d) {
        if (code != 1 || pick == null) return;
        Uri[] u = null;
        if (result == RESULT_OK && d != null) {
            if (d.getClipData() != null) { u = new Uri[d.getClipData().getItemCount()]; for (int i = 0; i < u.length; i++) u[i] = d.getClipData().getItemAt(i).getUri(); }
            else if (d.getData() != null) u = new Uri[]{ d.getData() };
        }
        pick.onReceiveValue(u); pick = null;
    }
    @Override protected void onSaveInstanceState(Bundle b) { super.onSaveInstanceState(b); web.saveState(b); }
    @Override public void onBackPressed() { if (web.canGoBack()) web.goBack(); else super.onBackPressed(); }
    @Override protected void onDestroy() { web.destroy(); super.onDestroy(); }
}
