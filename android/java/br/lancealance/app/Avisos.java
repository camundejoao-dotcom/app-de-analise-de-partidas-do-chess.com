package br.lancealance.app;

import android.app.*;
import android.app.job.*;
import android.content.*;
import android.os.Build;
import java.util.*;

/** De tempos em tempos (o Android permite no mínimo 15 minutos), procura desafios com o app fechado. */
public class Avisos extends JobService {
    static final int TAREFA = 1; static final String CANAL = "desafios";

    static SharedPreferences prefs(Context c) { return c.getSharedPreferences("avisos", MODE_PRIVATE); }
    static NotificationManager nm(Context c) { return (NotificationManager) c.getSystemService(NOTIFICATION_SERVICE); }
    static boolean permitido(Context c) { return nm(c).areNotificationsEnabled(); }

    static void conta(Context c, String srv, String tok) {
        JobScheduler js = (JobScheduler) c.getSystemService(JOB_SCHEDULER_SERVICE);
        if (srv == null || !srv.startsWith("https://") || tok == null || tok.isEmpty()) { prefs(c).edit().remove("srv").remove("tok").remove("vistos").apply(); js.cancel(TAREFA); return; }
        prefs(c).edit().putString("srv", srv).putString("tok", tok).apply();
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

    @Override public boolean onStartJob(final JobParameters p) {
        final String srv = prefs(this).getString("srv", null), tok = prefs(this).getString("tok", null);
        if (srv == null || tok == null || Main.aberto || !permitido(this)) return false;
        new Thread() { @Override public void run() {
            try {
                List<String[]> l = Consulta.busca(srv, tok);
                if (l == null) { if (tok.equals(prefs(Avisos.this).getString("tok", null))) conta(Avisos.this, null, null); }
                else {
                    List<String[]> n;
                    synchronized (Avisos.class) { Set<String> v = new HashSet<String>(prefs(Avisos.this).getStringSet("vistos", new HashSet<String>())); n = Consulta.novos(l, v); prefs(Avisos.this).edit().putStringSet("vistos", v).apply(); }
                    if (!Main.aberto) for (String[] a : n) mostra(Avisos.this, a[0], a[1], a[2]);
                }
            } catch (Exception e) { /* sem internet: tenta na próxima vez */ }
            jobFinished(p, false);
        } }.start();
        return true;
    }
    @Override public boolean onStopJob(JobParameters p) { return false; }
}
