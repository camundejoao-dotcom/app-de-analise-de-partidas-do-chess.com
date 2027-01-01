package br.lancealance.app;

import android.app.*;
import android.app.job.*;
import android.content.*;
import android.os.Build;
import java.util.*;

/** Avisos com o app fechado. Chegam na hora pelo Toque; de 15 em 15 minutos (o mínimo do Android) há uma consulta, para quem não tem os serviços do Google. */
public class Avisos extends JobService {
    static final int TAREFA = 1; static final String CANAL = "desafios";

    static SharedPreferences prefs(Context c) { return c.getSharedPreferences("avisos", MODE_PRIVATE); }
    static NotificationManager nm(Context c) { return (NotificationManager) c.getSystemService(NOTIFICATION_SERVICE); }
    static boolean permitido(Context c) { return nm(c).areNotificationsEnabled(); }

    static void conta(Context c, String srv, String tok) {
        JobScheduler js = (JobScheduler) c.getSystemService(JOB_SCHEDULER_SERVICE);
        if (srv == null || !srv.startsWith("https://") || tok == null || tok.isEmpty()) { prefs(c).edit().remove("srv").remove("tok").remove("vistos").remove("reg").apply(); js.cancel(TAREFA); return; }
        prefs(c).edit().putString("srv", srv).putString("tok", tok).apply();
        ligaToque(c);
        for (JobInfo j : js.getAllPendingJobs()) if (j.getId() == TAREFA) return;
        js.schedule(new JobInfo.Builder(TAREFA, new ComponentName(c, Avisos.class)).setPeriodic(15 * 60000L).setRequiredNetworkType(JobInfo.NETWORK_TYPE_ANY).setPersisted(true).build());
    }
    static void mostra(Context c, String chave, String titulo, String texto) {
        if (!permitido(c)) return;
        synchronized (Avisos.class) { // não repete na próxima consulta
            Set<String> v = new HashSet<String>(prefs(c).getStringSet("vistos", new HashSet<String>())); v.add(chave); prefs(c).edit().putStringSet("vistos", v).apply();
        }
        Notification.Builder b;
        if (Build.VERSION.SDK_INT >= 26) {
            NotificationChannel n = new NotificationChannel(CANAL, "Desafios e amigos", NotificationManager.IMPORTANCE_HIGH);
            nm(c).createNotificationChannel(n);
            b = new Notification.Builder(c, CANAL);
        } else b = new Notification.Builder(c).setPriority(Notification.PRIORITY_HIGH).setDefaults(Notification.DEFAULT_ALL);
        Intent i = new Intent(c, Main.class).putExtra("jogar", true).addFlags(Intent.FLAG_ACTIVITY_NEW_TASK);
        nm(c).notify(chave, 1, b.setSmallIcon(R.drawable.aviso).setColor(0xffa62a45).setContentTitle(titulo).setContentText(texto).setAutoCancel(true)
            .setContentIntent(PendingIntent.getActivity(c, 0, i, PendingIntent.FLAG_UPDATE_CURRENT | PendingIntent.FLAG_IMMUTABLE)).build());
    }
    static void limpa(Context c) { nm(c).cancelAll(); }

    /** Descobre o endereço deste celular no serviço do Google e o entrega ao servidor do app. */
    static void ligaToque(final Context c) {
        try {
            com.google.firebase.messaging.FirebaseMessaging.getInstance().getToken().addOnSuccessListener(new com.google.android.gms.tasks.OnSuccessListener<String>() {
                @Override public void onSuccess(String fcm) { endereco(c, fcm); }
            });
        } catch (RuntimeException e) { /* sem serviços do Google: fica a consulta de 15 em 15 minutos */ }
    }
    static void endereco(Context ctx, final String fcm) {
        final Context c = ctx.getApplicationContext();
        final String srv = prefs(c).getString("srv", null), tok = prefs(c).getString("tok", null), reg = tok + " " + fcm;
        if (srv == null || tok == null || fcm == null || reg.equals(prefs(c).getString("reg", null))) return;
        new Thread() { @Override public void run() {
            try { if (Consulta.busca(srv, tok, fcm) != null) prefs(c).edit().putString("reg", reg).apply(); } catch (Exception e) { /* tenta de novo quando o app abrir */ }
        } }.start();
    }

    /** Busca no servidor e mostra o que ainda não foi mostrado. Usa a internet: nunca na tela principal. */
    static void consulta(Context c) {
        String srv = prefs(c).getString("srv", null), tok = prefs(c).getString("tok", null);
        if (srv == null || tok == null || Main.aberto || !permitido(c)) return;
        try {
            List<String[]> l = Consulta.busca(srv, tok, null);
            if (l == null) { if (tok.equals(prefs(c).getString("tok", null))) conta(c, null, null); return; }
            List<String[]> n;
            synchronized (Avisos.class) { Set<String> v = new HashSet<String>(prefs(c).getStringSet("vistos", new HashSet<String>())); n = Consulta.novos(l, v); prefs(c).edit().putStringSet("vistos", v).apply(); }
            if (!Main.aberto) for (String[] a : n) mostra(c, a[0], a[1], a[2]);
        } catch (Exception e) { /* sem internet: tenta na próxima vez */ }
    }
    @Override public boolean onStartJob(final JobParameters p) {
        new Thread() { @Override public void run() { consulta(Avisos.this); jobFinished(p, false); } }.start();
        return true;
    }
    @Override public boolean onStopJob(JobParameters p) { return false; }
}
