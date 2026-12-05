/* Bandeau « match de la R1 aujourd'hui » en haut de l'accueil, piloté par live.txt */
(function(){
function p(t){var o={};t.split(/\n/).forEach(function(l){var m=l.match(/^\s*([^:]+?)\s*:\s*(.*?)\s*$/);if(m&&!/^but/i.test(m[1]))o[m[1].toLowerCase()]=m[2];});return o;}
var d=new Date(),today=d.getFullYear()+"-"+("0"+(d.getMonth()+1)).slice(-2)+"-"+("0"+d.getDate()).slice(-2);
fetch("live.txt?"+Date.now(),{cache:"no-store"}).then(function(r){return r.text();}).then(function(t){
 var o=p(t);if(!/r1/i.test(o.equipe||"")||o.date!==today)return;var st=(o.statut||"").toLowerCase();
 var H=o.domicile||"",A=o["extérieur"]||o.exterieur||"",txt,cls="";
 if(/^(direct|mi)/.test(st)){txt="<b>EN DIRECT</b> · R1 · "+H+" "+(o.score||"0-0")+" "+A+(st.indexOf("mi")===0?" · mi-temps":"");cls=" on";}
 else if(/^(fin|termin)/.test(st)){txt="<b>TERMINÉ</b> · R1 · "+H+" "+(o.score||"")+" "+A;}
 else{txt="<b>CE SOIR"+(o.heure?" · "+o.heure:"")+"</b> · R1 · "+H+" – "+A+" · Live sur le site";}
 var a=document.createElement("a");a.className="r1day"+cls;a.href="#hero-next";a.innerHTML='<span class="r1d-dot"></span><span>'+txt.replace(/</g,"<")+'</span><span class="r1d-go">Voir →</span>';
 var h=document.querySelector("header");(h&&h.parentNode?h.parentNode.insertBefore(a,h.nextSibling):document.body.prepend(a));
}).catch(function(){});
})();
