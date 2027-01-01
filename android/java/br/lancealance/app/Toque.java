package br.lancealance.app;

import com.google.firebase.messaging.FirebaseMessagingService;
import com.google.firebase.messaging.RemoteMessage;

/** O servidor "toca" o celular quando há novidade. O toque vem vazio: o texto é buscado no servidor do app. */
public class Toque extends FirebaseMessagingService {
    @Override public void onNewToken(String fcm) { Avisos.endereco(this, fcm); }
    @Override public void onMessageReceived(RemoteMessage m) { if (!Main.aberto) Avisos.consulta(this); } // o Android já chama isto fora da tela principal
}
