/* Alertes des matchs de la R1 (OneSignal) */
(function(){
var boxes=document.querySelectorAll(".r1-alert");if(!boxes.length)return;
window.OneSignalDeferred=window.OneSignalDeferred||[];
var s=document.createElement("script");s.src="https://cdn.onesignal.com/sdks/web/v16/OneSignalSDK.page.js";s.defer=true;document.head.appendChild(s);
function ios(){return /iPhone|iPad|iPod/.test(navigator.userAgent);}
function standalone(){return window.matchMedia("(display-mode: standalone)").matches||navigator.standalone;}
function paint(on){boxes.forEach(function(b){var btn=b.querySelector("button"),p=b.querySelector("p");
 if(on){btn.textContent="🔔 Alertes R1 activées";btn.disabled=true;p.textContent="Vous serez prévenu au coup d’envoi, à chaque but, à la mi-temps et à la fin des matchs de la R1.";}
 else if(ios()&&!standalone()){btn.textContent="🔔 Recevoir les alertes de la R1";p.innerHTML="Sur iPhone : ajoutez d’abord le site à l’écran d’accueil (bouton Partager, puis « Sur l’écran d’accueil »), ouvrez-le depuis l’icône, puis touchez ce bouton.";}
 else{btn.textContent="🔔 Recevoir les alertes de la R1";btn.disabled=false;p.textContent="Coup d’envoi, buts, mi-temps et score final des Seniors R1, directement sur votre téléphone.";}});}
paint(false);
OneSignalDeferred.push(async function(OneSignal){
 await OneSignal.init({appId:"dbe295c3-4500-4d38-a698-d27273c1de0a",safari_web_id:"web.onesignal.auto.092506a7-b452-4a06-a822-c1d343884087",serviceWorkerPath:"sw.js",serviceWorkerParam:{scope:"/"},allowLocalhostAsSecureOrigin:true});
 paint(OneSignal.Notifications.permission&&OneSignal.User.PushSubscription.optedIn);
 OneSignal.User.PushSubscription.addEventListener("change",function(){paint(OneSignal.User.PushSubscription.optedIn);});
 boxes.forEach(function(b){b.querySelector("button").addEventListener("click",async function(){
  try{await OneSignal.Notifications.requestPermission();await OneSignal.User.PushSubscription.optIn();OneSignal.User.addTag("r1","1");}catch(e){}
  paint(OneSignal.User.PushSubscription.optedIn);});});
});
})();
