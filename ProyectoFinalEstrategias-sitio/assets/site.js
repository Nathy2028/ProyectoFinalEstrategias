(function(){
function g(){if(window.gtag)window.gtag.apply(null,arguments)}
var b=document.body,emb=b.getAttribute('data-embudo')||'ninguno',et=b.getAttribute('data-etapa')||'';
document.addEventListener('click',function(e){var a=e.target.closest('[data-cta]');if(!a)return;
g('event','clic_cta',{cta:a.getAttribute('data-cta'),embudo:emb,etapa:et,destino:a.getAttribute('href')||''});
if((a.getAttribute('href')||'').indexOf('pre-registro')>-1)g('event','clic_preregistro',{embudo:emb,etapa:et});});
document.querySelectorAll('details.faq').forEach(function(d){d.addEventListener('toggle',function(){if(d.open)g('event','abrir_faq',{pregunta:d.querySelector('h3').textContent,embudo:emb,etapa:et});});});
if(et==='gracias'){var sp=new URLSearchParams(location.search),q=sp.get('embudo')||'sin_dato';
if(sp.get('confirmado')==='1'){var h=document.querySelector('h1'),an=document.querySelector('.answer'),k=document.querySelector('.kicker');if(k)k.textContent='Pre-registro confirmado';if(h)h.textContent='¡Listo! Tu pre-registro quedó confirmado';if(an)an.textContent='Gracias por confirmar. Ya estás en la lista de Interact2Hack 2027: en unos minutos te llega el correo de bienvenida y te avisaremos antes de que abra el early bird el 5 de enero de 2027, a USD 10.';document.title='Pre-registro confirmado · Interact2Hack 2027';g('event','confirmar_preregistro',{embudo:q});}
else{g('event','pre_registro',{embudo:q});g('event','generate_lead',{embudo:q,currency:'USD',value:0});}}
var f=document.querySelector('.form-box');if(f){var started=false;f.addEventListener('focusin',function(){if(!started){started=true;g('event','inicio_formulario',{embudo:f.getAttribute('data-embudo')});}});}
})();