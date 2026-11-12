/* Versión iPhone y Android (PWA): reemplaza lo justo del puente de Electron. Se carga antes que todo lo demás. */
(function(){
  const isIOS=/iP(hone|ad|od)/.test(navigator.userAgent) || (navigator.platform==='MacIntel' && navigator.maxTouchPoints>1);
  /* dentro de la app de Android (android/), que expone window.BibAndroid */
  const AND=window.BibAndroid || null;
  const MIME={pdf:'application/pdf', png:'image/png', json:'application/json', zip:'application/zip', txt:'text/plain',
    docx:'application/vnd.openxmlformats-officedocument.wordprocessingml.document'};
  const b64=bl=>new Promise((res, rej)=>{ const fr=new FileReader(); fr.onload=()=>res(String(fr.result).split(',')[1]||''); fr.onerror=rej; fr.readAsDataURL(bl); });
  /* en el iPhone, «guardar como» = la hoja de compartir (Guardar en Archivos, WhatsApp, Mail…); en Android, Descargas › Bibliotheque */
  async function saveAs(name, buf, kind){
    const ext=String(kind || String(name).split('.').pop() || '').toLowerCase();
    const file=new File([buf], name, {type:MIME[ext] || 'application/octet-stream'});
    if(AND){ const uri=AND.saveFile(name, file.type, await b64(file)); return uri ? name : null; }
    if(navigator.canShare && navigator.canShare({files:[file]})){
      try{ await navigator.share({files:[file]}); return name; }
      catch(e){ if(e && e.name==='AbortError') return null; }
    }
    const a=document.createElement('a'); a.href=URL.createObjectURL(file); a.download=name;
    document.body.appendChild(a); a.click(); setTimeout(()=>{ URL.revokeObjectURL(a.href); a.remove(); }, 8000);
    return name;
  }
  window.bibFS={web:true, saveAs, deleteById:async()=>true, htmlToPdf:async()=>null};
  window.bibWeb={isIOS, android:!!AND, standalone:!!AND || (window.matchMedia && matchMedia('(display-mode: standalone)').matches) || navigator.standalone===true};
  document.documentElement.classList.add('pwa');
  if(isIOS) document.documentElement.classList.add('ios');
  if(AND){
    document.documentElement.classList.add('android');
    /* los enlaces de fuera (SPIJ, RAE, GitHub…) se abren en el navegador del teléfono */
    window.open=function(url){ try{ AND.open(new URL(url, location.href).href); }catch(e){} return null; };
    /* leer en voz alta con la voz del teléfono (el visor de Android no trae la del navegador) */
    const done={}; let n=0;
    window.__bibTtsDone=id=>{ const u=done[id]; delete done[id]; if(u && typeof u.onend==='function') u.onend({type:'end'}); };
    window.SpeechSynthesisUtterance=function(text){ this.text=String(text||''); this.lang='es-ES'; this.rate=1; this.pitch=1; this.voice=null; this.onend=null; this.onstart=null; this.onerror=null; };
    window.speechSynthesis={
      speaking:false, paused:false, pending:false,
      speak(u){ const id='u'+(++n); done[id]=u; if(!AND.ttsSpeak(id, u.text, (u.voice&&u.voice.lang)||u.lang||'es-ES', u.rate||1)){ delete done[id];
        if(!window.__bibNoVoz){ window.__bibNoVoz=1; setTimeout(()=>{ try{ toast('«🔊 Tu teléfono no tiene voz para leer en voz alta: instala «Servicios de voz de Google» desde Play Store»'); }catch(e){} }, 300); }
        if(u.onerror) u.onerror({error:'synthesis-failed'}); if(u.onend) setTimeout(()=>u.onend({type:'end'}), 0); } },
      cancel(){ Object.keys(done).forEach(k=>delete done[k]); AND.ttsStop(); },
      pause(){ this.cancel(); }, resume(){},
      getVoices(){ return [{name:'Voz del teléfono', lang:'es-ES', localService:true, default:true, voiceURI:'android'}]; },
      addEventListener(){}, removeEventListener(){}, onvoiceschanged:null
    };
  }
})();
