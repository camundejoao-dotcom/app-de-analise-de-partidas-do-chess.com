package br.lancealance.app;

import android.Manifest;
import android.content.Intent;
import android.content.SharedPreferences;
import android.content.pm.PackageManager;
import android.os.Build;
import android.provider.Settings;
import android.webkit.JavascriptInterface;

/** O que a página pode pedir ao Android. */
public class Ponte {
    final Main m;
    Ponte(Main m) { this.m = m; }

    /** Guarda a conta conectada, para procurar desafios com o app fechado. Vazio = saiu da conta. */
    @JavascriptInterface public void conta(String srv, String tok) { Avisos.conta(m, srv, tok); }
    @JavascriptInterface public String avisos() { return Avisos.permitido(m) ? "sim" : "nao"; }
    /** Aviso na hora, enquanto o app ainda está vivo em segundo plano. */
    @JavascriptInterface public void avisa(String chave, String titulo, String texto) { if (!Main.aberto) Avisos.mostra(m, chave, titulo, texto); }
    /** Cores das barras do Android, escolhidas pela página: mudar a cor do app não exige outro APK. */
    @JavascriptInterface public void barras(final String cima, final String baixo) {
        if (cima == null || baixo == null || !cima.matches("#[0-9a-f]{6}") || !baixo.matches("#[0-9a-f]{6}")) return;
        m.runOnUiThread(new Runnable() { @Override public void run() { m.getWindow().setStatusBarColor(android.graphics.Color.parseColor(cima)); m.getWindow().setNavigationBarColor(android.graphics.Color.parseColor(baixo)); } });
    }
    /** Tela acesa enquanto há partida em andamento. */
    @JavascriptInterface public void tela(final boolean acesa) {
        m.runOnUiThread(new Runnable() { @Override public void run() { int f = android.view.WindowManager.LayoutParams.FLAG_KEEP_SCREEN_ON; if (acesa) m.getWindow().addFlags(f); else m.getWindow().clearFlags(f); } });
    }
    @JavascriptInterface public void pede() {
        m.runOnUiThread(new Runnable() { @Override public void run() {
            SharedPreferences p = Avisos.prefs(m);
            boolean falta = Build.VERSION.SDK_INT >= 33 && m.checkSelfPermission(Manifest.permission.POST_NOTIFICATIONS) != PackageManager.PERMISSION_GRANTED;
            // Depois de uma recusa definitiva o Android não pergunta mais: só pelas configurações.
            if (falta && (!p.getBoolean("pediu", false) || m.shouldShowRequestPermissionRationale(Manifest.permission.POST_NOTIFICATIONS))) {
                p.edit().putBoolean("pediu", true).apply();
                m.requestPermissions(new String[]{ Manifest.permission.POST_NOTIFICATIONS }, 2);
                return;
            }
            try {
                Intent i = Build.VERSION.SDK_INT >= 26 ? new Intent(Settings.ACTION_APP_NOTIFICATION_SETTINGS).putExtra(Settings.EXTRA_APP_PACKAGE, m.getPackageName())
                    : new Intent(Settings.ACTION_APPLICATION_DETAILS_SETTINGS, android.net.Uri.parse("package:" + m.getPackageName()));
                m.startActivity(i);
            } catch (RuntimeException e) { /* aparelho sem essa tela */ }
        } });
    }
}
