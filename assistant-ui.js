(()=>{
'use strict';
const $=(id)=>document.getElementById(id);
const style=document.createElement('style');
style.textContent="#via-root{--via-bg:#fff;--via-text:#19382b;--via-muted:#587267;--via-soft:#ecf7f0;position:fixed;z-index:800;bottom:calc(78px + env(safe-area-inset-bottom,0px));right:14px;font:14px system-ui;color:var(--via-text)}html[data-theme=dark] #via-root{--via-bg:#182820;--via-text:#e3eee7;--via-muted:#b1c6ba;--via-soft:#243b30}#via-root[hidden],#via-chat[hidden],#via-tip[hidden],#via-launch[hidden]{display:none!important}#via-launch{width:49px;height:49px;border:0;border-radius:50%;background:#087a4d;color:white;box-shadow:0 4px 18px #0003;display:grid;place-items:center;margin-left:auto;cursor:pointer}#via-launch svg{width:27px;height:27px}#via-tip{display:block;max-width:205px;margin:0 0 8px auto;text-align:left;padding:10px 12px;border:1px solid #69b992;border-radius:15px 15px 3px 15px;color:var(--via-text);background:var(--via-bg);font:12px/1.4 system-ui;box-shadow:0 4px 18px #0002;cursor:pointer}#via-chat{width:min(365px,calc(100vw - 28px));height:min(530px,calc(100dvh - 150px));min-height:200px;background:var(--via-bg);border:1px solid #69b992;border-radius:20px;box-shadow:0 12px 45px #0004;display:flex;flex-direction:column;overflow:hidden}#via-head{padding:13px 15px;background:#087a4d;color:#fff;display:flex;align-items:center;justify-content:space-between}#via-head small{display:block;font-size:11px;color:#dcf5e8}#via-head button{background:transparent;color:white;border:0;font-size:25px;cursor:pointer}#via-log{flex:1;min-height:0;overflow:auto;padding:12px;display:flex;flex-direction:column;gap:9px;overscroll-behavior:contain}#via-log div{padding:10px 12px;border-radius:12px;background:var(--via-soft);white-space:pre-wrap;overflow-wrap:anywhere;line-height:1.45;flex-shrink:0}#via-log .via-user{background:#087a4d;color:#fff;margin-left:22px}#via-consent{padding:8px 12px;font-size:11px;line-height:1.4;color:var(--via-muted);border-top:1px solid #78998744;display:flex;align-items:flex-start;gap:7px}#via-form{display:flex;gap:7px;padding:8px 10px 12px}#via-form textarea{min-width:0;flex:1;resize:none;border:1px solid #78998788;background:var(--via-bg);color:var(--via-text);border-radius:12px;padding:9px;font:14px system-ui}#via-form button,#via-quick button{background:#087a4d;color:#fff;border:0;border-radius:10px;padding:8px 12px;font:12px system-ui;cursor:pointer}#via-form button:disabled{opacity:.5}#via-quick{display:flex;flex-wrap:wrap;gap:5px;padding:0 12px 8px}#via-quick button{background:var(--via-soft);color:var(--via-text)}@media(min-width:761px){#via-root{bottom:22px;right:22px}}";
style.textContent+="\n/* Verde IA: typography and expressive, lightweight motion */\n#via-chat{transform-origin:bottom right}\n#via-chat:not([hidden]){animation:via-open .32s cubic-bezier(.2,.8,.2,1) both}\n#via-head{gap:10px}\n#via-head>div{display:flex;align-items:center;gap:10px}\n#via-head>div>span{min-width:0}\n#via-head strong{font-size:15px;letter-spacing:.01em}\n#via-head .via-face{width:32px;height:32px;background:#ffffff19;border-radius:11px;padding:3px}\n#via-close{width:34px;height:34px;line-height:1;border-radius:10px;transition:background .18s,transform .18s}\n#via-close:hover{background:#ffffff20}\n#via-close:active,#via-send:active,#via-launch:active,#via-quick button:active{transform:scale(.94)}\n#via-launch{transition:transform .2s,box-shadow .2s;animation:via-float 3.8s ease-in-out infinite}\n#via-launch:hover{box-shadow:0 6px 24px #0c9f6266}\n#via-launch .via-face{width:32px;height:32px}\n#via-tip:not([hidden]){display:flex;align-items:center;gap:8px;animation:via-tip-in .35s ease-out both}\n#via-tip .via-face{width:26px;height:26px;flex:none;color:#0b9f63}\nhtml[data-theme=dark] #via-tip .via-face{color:#6bdda5}\n#via-tip .via-mouth{animation:via-talk 1.5s ease-in-out infinite}\n.via-face .via-eyes{transform-box:fill-box;transform-origin:center;animation:via-blink 4.8s infinite}\n.via-face .via-antenna{transform-box:fill-box;transform-origin:bottom;animation:via-antenna 3.8s ease-in-out infinite}\n#via-root[data-busy=true] .via-mouth{animation:via-talk .75s ease-in-out infinite}\n#via-log{gap:12px;scrollbar-width:thin;scrollbar-color:#83b69a55 transparent}\n#via-log>.via-answer,#via-log>.via-user,#via-log>.via-pending{animation:via-message .26s cubic-bezier(.2,.75,.3,1) both;min-width:0;padding:12px 13px;line-height:1.6;font-size:13.5px;letter-spacing:0}\n#via-log>.via-user{align-self:flex-end;max-width:88%;border-radius:15px 15px 4px 15px;white-space:pre-wrap}\n#via-log>.via-answer{align-self:flex-start;max-width:100%;width:fit-content;border-radius:15px 15px 15px 4px;white-space:normal;border:1px solid #78998724}\n#via-log .via-answer p{margin:0 0 .65em;white-space:pre-wrap}\n#via-log .via-answer h2,#via-log .via-answer h3,#via-log .via-answer h4{font-size:1.05em;line-height:1.35;letter-spacing:0;margin:.85em 0 .4em;color:var(--via-text);font-weight:780}\n#via-log .via-answer h2{font-size:1.15em}\n#via-log .via-answer strong{font-weight:760}\n#via-log .via-answer ul,#via-log .via-answer ol{padding-inline-start:1.45em;margin:.35em 0 .75em}\n#via-log .via-answer li{margin:.25em 0;white-space:pre-wrap}\n#via-log .via-answer blockquote{margin:.55em 0;padding:.35em .65em;border-left:3px solid #20a66e;color:var(--via-muted);white-space:pre-wrap}\n#via-log .via-answer hr{border:0;border-top:1px solid #78998755;margin:.8em 0}\n#via-log .via-answer pre{max-width:100%;overflow:auto;white-space:pre-wrap;overflow-wrap:anywhere;background:var(--via-bg);padding:9px;border-radius:8px;margin:.55em 0;font-size:12px}\n#via-log .via-answer code{font-family:ui-monospace,monospace;font-size:.9em;background:var(--via-bg);padding:.1em .3em;border-radius:4px}\n#via-log .via-answer pre code{padding:0;background:transparent}\n#via-log .via-answer .via-table-wrap{overflow:auto;max-width:100%;padding:0;background:none;border-radius:8px;margin:.5em 0;white-space:normal}\n#via-log .via-answer table{width:100%;border-collapse:collapse;font-size:12px}\n#via-log .via-answer td,#via-log .via-answer th{padding:6px;border:1px solid #78998755;text-align:left;vertical-align:top}\n#via-log .via-answer th{background:var(--via-bg);font-weight:750}\n#via-log .via-answer>:first-child{margin-top:0}\n#via-log .via-answer>:last-child{margin-bottom:0}\n#via-log>.via-pending{display:flex;align-items:center;gap:9px;align-self:flex-start;color:var(--via-muted);white-space:normal}\n.via-dots{display:inline-flex;gap:4px;align-items:center}\n.via-dots i{width:5px;height:5px;border-radius:50%;background:currentColor;animation:via-dot 1s ease-in-out infinite}\n.via-dots i:nth-child(2){animation-delay:.14s}\n.via-dots i:nth-child(3){animation-delay:.28s}\n#via-send,#via-quick button{transition:transform .18s,opacity .18s,background .18s}\n#via-form textarea{transition:border-color .2s,box-shadow .2s}\n#via-form textarea:focus{outline:none;border-color:#16a36a;box-shadow:0 0 0 3px #16a36a25}\n@keyframes via-open{from{opacity:0;transform:translateY(15px) scale(.94)}to{opacity:1;transform:translateY(0) scale(1)}}\n@keyframes via-message{from{opacity:0;transform:translateY(8px) scale(.985)}to{opacity:1;transform:translateY(0) scale(1)}}\n@keyframes via-tip-in{from{opacity:0;transform:translateY(6px) scale(.97)}to{opacity:1;transform:translateY(0) scale(1)}}\n@keyframes via-float{0%,100%{transform:translateY(0)}50%{transform:translateY(-4px)}}\n@keyframes via-blink{0%,43%,47%,100%{transform:scaleY(1)}45%{transform:scaleY(.13)}}\n@keyframes via-antenna{0%,100%{transform:rotate(0)}50%{transform:rotate(7deg)}}\n@keyframes via-talk{0%,100%{transform:scaleY(.55)}50%{transform:scaleY(1.25)}}\n.via-mouth{transform-box:fill-box;transform-origin:center}\n@keyframes via-dot{0%,70%,100%{transform:translateY(0);opacity:.45}35%{transform:translateY(-4px);opacity:1}}\n@media(prefers-reduced-motion:reduce){#via-root *,#via-root{animation:none!important;transition:none!important}}\n";
style.textContent+="\n#via-root{font-family:inherit}\n#via-chat{width:min(410px,calc(100vw - 24px));height:min(620px,calc(100dvh - 118px));border-color:#78998730;border-radius:22px}\n#via-head{background:var(--via-bg);color:var(--via-text);border-bottom:1px solid #78998725;padding:11px 13px}\n#via-head .via-face{background:#0c9f6216;color:#0b9b60;width:35px;height:35px}\nhtml[data-theme=dark] #via-head .via-face{color:#6bdda5}\n#via-head>div>span{font-weight:750}\n#via-head .via-actions{display:flex;align-items:center;gap:2px}\n#via-head .via-actions button{color:var(--via-muted);width:34px;height:34px;display:grid;place-items:center;background:none;border:0;border-radius:10px;padding:6px}\n#via-head .via-actions button:hover{background:var(--via-soft)}\n#via-head .via-actions svg{width:19px;height:19px}\n#via-log{padding:15px 13px;gap:14px}\n#via-log>.via-answer{background:transparent;border:0;padding:2px 3px;max-width:100%;width:100%;line-height:1.65;font-size:14px}\n#via-log>.via-user{margin-left:25px;padding:10px 13px;background:#16836f;font-size:14px}\n#via-log>.via-pending{background:transparent;padding:4px 3px;font-size:12px}\n#via-log>.via-welcome{align-self:center;margin:auto 0;text-align:center;color:var(--via-muted);background:none;padding:12px;font-size:15px;font-weight:650;animation:via-message .3s both}\n#via-form{border-top:1px solid #78998725;padding:10px 11px 12px;align-items:end;background:var(--via-bg)}\n#via-form textarea{font:inherit;font-size:16px;line-height:1.4;max-height:100px;min-height:43px;padding:10px 12px;border-color:#78998745;background:var(--via-soft);border-radius:19px}\n#via-form button{border-radius:50%;width:43px;height:43px;padding:0;display:grid;place-items:center;flex:none;background:#16836f}\n#via-form button svg{width:21px;height:21px}\n#via-log .via-metric-grid{display:grid;grid-template-columns:repeat(auto-fit,minmax(min(100%,140px),1fr));gap:8px;background:none;padding:0;margin:10px 0 13px;white-space:normal}\n#via-log .via-metric{position:relative;overflow:hidden;min-width:0;display:flex;flex-direction:column;justify-content:center;gap:5px;background:linear-gradient(130deg,#198e78,#16836f);color:#fff;border-radius:17px;padding:13px 10px;text-align:center;box-shadow:0 5px 14px #102a201b;animation:via-message .32s both}\n#via-log .via-metric[data-tone=expense]{background:linear-gradient(130deg,#64333d,#b45557)}\n#via-log .via-metric[data-tone=credit]{background:linear-gradient(130deg,#142b36,#284a63)}\n#via-log .via-metric[data-tone=goal]{background:linear-gradient(130deg,#352552,#7750a5)}\n#via-log .via-metric[data-tone=neutral]{background:linear-gradient(130deg,#34454b,#52636a)}\n#via-log .via-metric .via-metric-label{font-size:11px;font-weight:650;color:#ffffffe0;line-height:1.35}\n#via-log .via-metric .via-metric-value{font-size:clamp(17px,5vw,24px);line-height:1.15;font-weight:750;letter-spacing:-.65px;font-variant-numeric:tabular-nums;color:#fff;overflow-wrap:anywhere;animation:via-number .4s ease both}\n#via-log .via-metric[data-negative=true] .via-metric-value{color:#ffb4b4}\n#via-log .via-metric .via-metric-note{font-size:10px;line-height:1.35;color:#ffffffe0}\n@keyframes via-number{from{opacity:.5;transform:translateY(4px)}to{opacity:1;transform:none}}\n@media(max-width:760px){#via-root{right:12px}#via-chat{max-height:calc(100dvh - 115px)}}\n@media(prefers-reduced-motion:reduce){#via-root *{animation:none!important;transition:none!important}}\n";
style.textContent+="\n/* Financial cards follow the same title / balance / footer hierarchy as the home. */\n#via-log .via-metric-grid{gap:9px;align-items:stretch;grid-template-columns:repeat(auto-fit,minmax(min(100%,132px),1fr))}\n#via-log .via-metric{display:grid;grid-template-rows:minmax(28px,auto) 1fr minmax(26px,auto);align-items:center;justify-items:center;min-height:126px;gap:7px;border-radius:19px;padding:12px 9px;box-sizing:border-box}\n#via-log .via-metric[data-tone=expense]{background:linear-gradient(130deg,#64333d,#c56b69)}\n#via-log .via-metric .via-metric-label{font-size:11px;font-weight:650;line-height:1.3;text-align:center;overflow-wrap:anywhere}\n#via-log .via-metric .via-metric-value{display:block;width:100%;text-align:center;font-size:clamp(17px,4.7vw,25px);font-weight:750;letter-spacing:-.65px;line-height:1.16;overflow-wrap:normal;white-space:normal;font-variant-numeric:tabular-nums}\n#via-log .via-metric .via-metric-value[data-long=true]{font-size:clamp(14px,3.7vw,19px);overflow-wrap:anywhere}\n#via-log .via-metric .via-metric-note{display:flex;align-items:center;justify-content:center;min-width:0;max-width:100%;width:100%;min-height:26px;padding:5px 6px;border-radius:999px;background:#ffffff20;font-size:10px;line-height:1.3;color:#ffffffe8;text-align:center;overflow-wrap:anywhere;font-variant-numeric:tabular-nums}\n#via-log .via-metric .via-metric-note:empty{visibility:hidden}\n";
style.textContent+="\n#via-log .via-answer{overflow-wrap:break-word}\n#via-log .via-answer .via-table-wrap{overflow-x:auto;max-width:100%}\n#via-log .via-answer table{width:max-content;min-width:100%;max-width:none;table-layout:auto}\n#via-log .via-answer td,#via-log .via-answer th{overflow-wrap:normal;word-break:normal;min-width:78px;max-width:205px}\n#via-log .via-answer td[data-numeric=true],#via-log .via-answer th[data-numeric=true]{white-space:nowrap;min-width:96px;font-variant-numeric:tabular-nums}\n#via-log .via-metric .via-metric-value{font-variant-numeric:tabular-nums;white-space:nowrap}\n#via-log .via-metric .via-metric-value[data-long=true]{white-space:normal}\n#via-form textarea{scrollbar-width:none;overflow-y:auto}\n#via-form textarea::-webkit-scrollbar{display:none}\n";
document.head.append(style);
const root=document.createElement('aside');root.id='via-root';root.hidden=true;
root.innerHTML='<button id="via-tip" type="button"><svg class="via-face" viewBox="0 0 32 32" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" aria-hidden="true"><path class="via-antenna" d="M16 9V5m-3 0h6"/><rect x="5" y="9" width="22" height="18" rx="7"/><g class="via-eyes" fill="currentColor" stroke="none"><circle cx="11.5" cy="16" r="1.8"/><circle cx="20.5" cy="16" r="1.8"/></g><path class="via-mouth" d="M12 21Q16 25 20 21" /></svg><span id="via-tip-text"></span></button><button id="via-launch" type="button" aria-label="Abrir Verde IA" aria-expanded="false"><svg class="via-face" viewBox="0 0 32 32" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" aria-hidden="true"><path class="via-antenna" d="M16 9V5m-3 0h6"/><rect x="5" y="9" width="22" height="18" rx="7"/><g class="via-eyes" fill="currentColor" stroke="none"><circle cx="11.5" cy="16" r="1.8"/><circle cx="20.5" cy="16" r="1.8"/></g><path class="via-mouth" d="M12 21Q16 25 20 21" /></svg></button><section id="via-chat" aria-label="Verde IA" hidden><header id="via-head"><div><svg class="via-face" viewBox="0 0 32 32" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" aria-hidden="true"><path class="via-antenna" d="M16 9V5m-3 0h6"/><rect x="5" y="9" width="22" height="18" rx="7"/><g class="via-eyes" fill="currentColor" stroke="none"><circle cx="11.5" cy="16" r="1.8"/><circle cx="20.5" cy="16" r="1.8"/></g><path class="via-mouth" d="M12 21Q16 25 20 21" /></svg><span><strong>Verde IA</strong></span></div><span class="via-actions"><button id="via-privacy" type="button" aria-label="Privacidade da IA" title="Privacidade da IA"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 22s8-4 8-11V5l-8-3-8 3v6c0 7 8 11 8 11z"/><path d="m9 12 2 2 4-4"/></svg></button><button id="via-close" type="button" aria-label="Fechar"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true"><path d="m6 6 12 12M18 6 6 18"/></svg></button></span></header><div id="via-log" role="log" aria-live="polite"></div><form id="via-form"><textarea id="via-question" rows="1" maxlength="1600" aria-label="Pergunta financeira" placeholder="Mensagem…"></textarea><button id="via-send" type="submit" aria-label="Enviar mensagem"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 19V5m-6 6 6-6 6 6"/></svg></button></form></section>';
document.body.append(root);
const history=[];let busy=false,opened=false,dismissed=false,lastTip='';
const money=n=>Number(n).toLocaleString('pt-BR',{style:'currency',currency:'BRL'});

const numberFormat=new Intl.NumberFormat('pt-BR',{maximumFractionDigits:2});
const percentFormat=new Intl.NumberFormat('pt-BR',{maximumFractionDigits:2});
const amountPattern=/-?[\t \u00a0\u202f]*R\$[\t \u00a0\u202f]*-?[\t \u00a0\u202f]*(?:\d{1,3}(?:[ \u00a0\u202f]\d{3})+(?:[.,]\d{1,2})?|\d+(?:[.,]\d+)*)/g;
function parseAmount(raw){
  let str=String(raw).trim().replace(/R\$/g,'').replace(/[ \t\u00a0\u202f]/g,'').replace(/^--/,'-');
  if(!/^-?\d+(?:[.,]\d+)*$/.test(str))return null;
  if(/^-?\d{1,3}(?:\.\d{3})+(?:,\d{1,2})?$/.test(str))str=str.replace(/\./g,'').replace(',','.');
  else if(/^-?\d{1,3}(?:,\d{3})+(?:\.\d{1,2})?$/.test(str))str=str.replace(/,/g,'');
  else if(/^-?\d+(?:[.,]\d{1,2})?$/.test(str))str=str.replace(',','.');
  else return null;
  const n=Number(str);return Number.isFinite(n)&&Math.abs(n)<=1e12?n:null;
}
function formatMoneyText(value){
  return String(value).replace(amountPattern,whole=>{
    const amount=parseAmount(whole);
    return amount===null?whole:(/^[ \t\u00a0\u202f]/.test(whole)?' ':'')+money(amount);
  });
}

function formatDatesBR(text){
  return String(text??'').replace(/\b(\d{4})-(\d{2})-(\d{2})(?!\d)/g,(all,y,m,d)=>{
    const year=Number(y),month=Number(m),day=Number(d);
    const leap=year%4===0&&(year%100!==0||year%400===0);
    const max=[31,leap?29:28,31,30,31,30,31,31,30,31,30,31][month-1];
    return year>0&&day>=1&&day<=max?d+'/'+m+'/'+y:all;
  }).replace(/\b(\d{4})-(0[1-9]|1[0-2])(?![-\d])/g,'$2/$1');
}
function normalizeMetric(x){
  const c={...x};
  const originalNote=typeof c.note==='string'?c.note.trim():'';
  const dateOnly=typeof c.value==='string'&&/^(?:\d{4}-\d{2}(?:-\d{2})?|\d{1,2}\/\d{1,2}\/\d{4}|\d{2}\/\d{4})$/.test(c.value.trim());
  if(c.unit==='text'&&dateOnly){
    const amounts=[...originalNote.matchAll(amountPattern)];
    if(amounts.length===1){
      const matched=amounts[0][0].trim(),formatted=formatMoneyText(matched);
      const amount=parseAmount(formatted);
      if(amount!==null&&Number.isFinite(amount)&&Math.abs(amount)<=1e12&&/^[-]?R\$\s*[\d.]+,\d{2}$/.test(formatted)){
        const date=formatDatesBR(c.value.trim());
        let rest=originalNote.replace(amounts[0][0],' ').replace(/\s+/g,' ').trim().replace(/[:;,\s–-]+$/,'');
        const combined=(c.label+' '+rest).toLowerCase();
        // Retain an explicitly supplied date meaning. Do not turn an installment end date into a due date.
        const caption=/t[eé]rmino|fim|encerra/.test(rest.toLowerCase())?'Término':/venc/.test(rest.toLowerCase())?'Vencimento':/fechamento/.test(rest.toLowerCase())?'Fechamento':/fatura/.test(combined)&&!/parcela/.test(combined)?'Vencimento':'Data';
        if(/^(?:(?:valor|total|de|da|do|vencimento|término|fechamento|data|fatura|parcela|em)\s*)+$/i.test(rest))rest='';
        c.unit='BRL';c.value=amount;c.note=caption+': '+date+(rest?' · '+rest:'');
      }
    }
  }
  c.label=formatDatesBR(c.label);
  if(typeof c.note==='string')c.note=formatDatesBR(formatMoneyText(c.note));
  if(c.unit==='text')c.value=formatDatesBR(formatMoneyText(c.value));
  return c;
}

function parseMetric(line){
  if(!line.trim().startsWith('[[card:')||!line.trim().endsWith(']]'))return null;
  try{
    const x=JSON.parse(line.trim().slice(7,-2));
    if(!x||typeof x.label!=='string'||!x.label.trim()||x.label.length>80)return null;
    const units=['BRL','percent','number','text'],tones=['income','expense','balance','credit','goal','neutral'];
    if(!units.includes(x.unit)||!tones.includes(x.tone))return null;
    if(x.unit==='text'?typeof x.value!=='string'||!x.value.trim()||x.value.length>70:typeof x.value!=='number'||!Number.isFinite(x.value)||Math.abs(x.value)>1e12)return null;
    return normalizeMetric(x);
  }catch(e){return null}
}
function renderMetric(grid,x){
  const card=document.createElement('section');card.className='via-metric';card.dataset.tone=x.tone;card.dataset.negative=String(typeof x.value==='number'&&x.value<0);
  const label=document.createElement('span');label.className='via-metric-label';label.textContent=x.label;
  const value=document.createElement('strong');value.className='via-metric-value';value.textContent=x.unit==='BRL'?money(x.value):x.unit==='percent'?percentFormat.format(x.value)+'%':x.unit==='number'?numberFormat.format(x.value):x.value;
  value.dataset.long=String(value.textContent.length>13);
  card.append(label,value);
  const note=document.createElement('span');note.className='via-metric-note';note.textContent=typeof x.note==='string'?x.note.slice(0,120):'';card.append(note);
  grid.append(card);
}

// Render a deliberately limited Markdown subset as DOM nodes, never as HTML.
function inline(parent,value,depth=0){
  if(depth>6){parent.append(document.createTextNode(value));return}
  const re=/\x60([^\x60\n]+)\x60|\*\*([^*\n]+)\*\*|__([^_\n]+)__|~~([^~\n]+)~~|\*([^*\n]+)\*|_([^_\n]+)_/g;
  let pos=0,m;
  while((m=re.exec(value))){
    parent.append(document.createTextNode(formatDatesBR(formatMoneyText(value.slice(pos,m.index)))));
    const node=document.createElement(m[1]!==undefined?'code':m[2]!==undefined||m[3]!==undefined?'strong':m[4]!==undefined?'s':'em');
    const inner=m.slice(1).find(v=>v!==undefined);
    if(m[1]!==undefined)node.textContent=inner;else inline(node,inner,depth+1);
    parent.append(node);pos=re.lastIndex;
  }
  parent.append(document.createTextNode(formatDatesBR(formatMoneyText(value.slice(pos)))));
}
function tableMetrics(headers,rows){
  const norm=v=>String(v).replace(/[*_]/g,'').normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase().trim();
  const h=headers.map(norm);
  const label=h.findIndex(v=>/^(?:item|lancamento|descricao|nome|categoria|indicador|conta|despesa|receita)$/.test(v));
  const val=h.findIndex(v=>/^(?:valor|valor total|total|montante)(?:\s*\(r\$\))?$/.test(v));
  const date=h.findIndex(v=>/^(?:data|vencimento|data de vencimento|termino|fechamento)$/.test(v));
  if(label<0||val<0||rows.length===0||rows.length>24||headers.length>4||h.some((v,i)=>i!==label&&i!==val&&i!==date&&!/^(?:ordem|n|nº|#)$/.test(v)))return null;
  const list=[];
  for(const r of rows){
    const raw=String(r[val]).replace(/[*_]/g,'').trim(),name=String(r[label]).replace(/[*_]/g,'').trim();
    const n=parseAmount(raw);
    if(n===null||!name||name.length>80)return null;
    const note=date<0?'':String(r[date]).replace(/[*_]/g,'').trim();
    if(date>=0&&!/^(?:\d{4}-\d{2}(?:-\d{2})?|\d{2}\/\d{2}\/\d{4}|\d{2}\/\d{4})$/.test(note))return null;
    const k=norm(name);
    const tone=/saldo|sobra/.test(k)?'balance':/entrada|receita|salario/.test(k)?'income':/fatura|cartao/.test(k)?'credit':/meta|reserva/.test(k)?'goal':'expense';
    list.push({label:name,value:n,unit:'BRL',tone,note:date>=0?(h[date]==='termino'?'Término':h[date]==='fechamento'?'Fechamento':'Vencimento')+': '+formatDatesBR(note):''});
  }
  return list;
}

function renderAnswer(parent,content){
  const lines=String(content).replace(/\r\n?/g,'\n').split('\n');
  const listPattern=/^\s{0,3}(?:(\d+)[.)]|[-+*])\s+(.+)$/;
  const heading=/^\s{0,3}(#{1,6})\s+(.+)$/;
  const rule=/^\s{0,3}(?:-{3,}|\*{3,}|_{3,})\s*$/;
  const cells=line=>line.trim().replace(/^\|/,'').replace(/\|$/,'').split('|').map(x=>x.trim());
  const isTable=i=>i+1<lines.length&&lines[i].includes('|')&&cells(lines[i]).length>1&&cells(lines[i+1]).length===cells(lines[i]).length&&cells(lines[i+1]).every(c=>/^:?-{3,}:?$/.test(c));
  const boundary=i=>!lines[i].trim()||heading.test(lines[i])||listPattern.test(lines[i])||rule.test(lines[i])||/^\s{0,3}(?:>|~{3}|\x60{3})/.test(lines[i])||isTable(i)||!!parseMetric(lines[i]);
  let i=0;
  while(i<lines.length){
    const line=lines[i];if(!line.trim()){i++;continue}
    let m;
    if(parseMetric(line)){
      const grid=document.createElement('div');grid.className='via-metric-grid';let metric;
      while(i<lines.length&&(metric=parseMetric(lines[i]))){renderMetric(grid,metric);i++}
      parent.append(grid);continue;
    }
    if((m=line.match(/^\s{0,3}(\x60{3,}|~{3,})/))){
      const fence=m[1][0],buf=[];i++;
      while(i<lines.length&&!lines[i].trimStart().startsWith(fence.repeat(3)))buf.push(lines[i++]);
      if(i<lines.length)i++;
      const pre=document.createElement('pre'),code=document.createElement('code');code.textContent=buf.join('\n');pre.append(code);parent.append(pre);continue;
    }
    if((m=line.match(heading))){const h=document.createElement(m[1].length===1?'h2':m[1].length===2?'h3':'h4');inline(h,m[2].replace(/\s+#+\s*$/,''));parent.append(h);i++;continue}
    if(rule.test(line)){parent.append(document.createElement('hr'));i++;continue}
    if(isTable(i)){
      const wrap=document.createElement('div');wrap.className='via-table-wrap';const table=document.createElement('table'),thead=document.createElement('thead'),tbody=document.createElement('tbody'),cols=cells(line);
      const dataRows=[];i+=2;while(i<lines.length&&lines[i].trim()&&lines[i].includes('|')&&cells(lines[i]).length===cols.length)dataRows.push(cells(lines[i++]));
      const metrics=tableMetrics(cols,dataRows);
      if(metrics){const grid=document.createElement('div');grid.className='via-metric-grid';metrics.forEach(x=>renderMetric(grid,x));parent.append(grid);continue}
      const row=(target,values,tag)=>{const tr=document.createElement('tr');for(let n=0;n<cols.length;n++){const cell=document.createElement(tag);if(tag==='th')cell.scope='col';if(/valor|total|data|vencimento|percentual|saldo/i.test(cols[n]))cell.dataset.numeric='true';inline(cell,values[n]||'');tr.append(cell)}target.append(tr)};
      row(thead,cols,'th');dataRows.forEach(x=>row(tbody,x,'td'));table.append(thead,tbody);wrap.append(table);parent.append(wrap);continue;
    }
    if((m=line.match(listPattern))){
      const ordered=!!m[1],list=document.createElement(ordered?'ol':'ul');if(ordered)list.start=Number(m[1]);
      while(i<lines.length&&(m=lines[i].match(listPattern))&&!!m[1]===ordered){const li=document.createElement('li');inline(li,m[2]);list.append(li);i++}
      parent.append(list);continue;
    }
    if(/^\s{0,3}>/.test(line)){const q=document.createElement('blockquote'),buf=[];while(i<lines.length&&/^\s{0,3}>/.test(lines[i]))buf.push(lines[i++].replace(/^\s{0,3}>\s?/,''));inline(q,buf.join('\n'));parent.append(q);continue}
    const p=document.createElement('p'),buf=[line];i++;while(i<lines.length&&!boundary(i))buf.push(lines[i++]);inline(p,buf.join('\n'));parent.append(p);
  }
}
function scrollLog(){const log=$('via-log');log.scrollTop=log.scrollHeight}
function add(role,content,remember=true){$('via-log').querySelector('.via-welcome')?.remove();const el=document.createElement('div');el.className=role==='user'?'via-user':'via-answer';if(role==='user')el.textContent=content;else renderAnswer(el,content);$('via-log').append(el);scrollLog();if(remember){history.push({role,content});if(history.length>8)history.shift()}}
const welcome=document.createElement('div');welcome.className='via-welcome';welcome.textContent='Como posso ajudar?';$('via-log').append(welcome);
function show(open){opened=open;$('via-chat').hidden=!open;$('via-launch').hidden=open;$('via-launch').setAttribute('aria-expanded',String(open));$('via-tip').hidden=open||dismissed;if(open){dismissed=true;scrollLog();if(matchMedia('(pointer:fine)').matches)$('via-question').focus({preventScroll:true})}}
$('via-launch').onclick=()=>show(true);$('via-tip').onclick=()=>show(true);$('via-close').onclick=()=>show(false);

function update(){const gate=$('auth-gate');root.hidden=!gate||getComputedStyle(gate).display!=='none';if(root.hidden)return;try{const c=window.VerdeIAContext();let tip=c.saldoMensal<0?'Seu mês tem um déficit previsto de '+money(-c.saldoMensal)+'.':c.parcelasNoMes>0?'Você tem '+money(c.parcelasNoMes)+' em parcelas neste mês.':c.saldoMensal>0?'Há uma sobra prevista de '+money(c.saldoMensal)+'.':'Verde IA';if(tip!==lastTip){lastTip=tip;dismissed=false;$('via-tip-text').textContent=tip}$('via-tip').hidden=opened||dismissed}catch(e){$('via-tip').hidden=true}}
setInterval(update,3000);update();

const consentMemory=new Set();
function consentKey(token){
  try{const payload=token.split('.')[1].replace(/-/g,'+').replace(/_/g,'/');const sub=JSON.parse(atob(payload)).sub;if(typeof sub==='string'&&sub)return 'verde-ia-consent-v2:'+sub}catch(e){}
  return null;
}
function hasConsent(key){if(!key)return false;try{return localStorage.getItem(key)==='yes'||consentMemory.has(key)}catch(e){return consentMemory.has(key)}}
function grantConsent(key){if(key){consentMemory.add(key);try{localStorage.setItem(key,'yes')}catch(e){}}}
$('via-privacy').onclick=async()=>{
  try{const key=consentKey(await window.VerdeCloud.assistantToken());const agreed=hasConsent(key);
    if(agreed){if(confirm('Sua autorização permite enviar perguntas e resumos financeiros à Groq. Deseja revogar a autorização?')){consentMemory.delete(key);try{localStorage.removeItem(key)}catch(e){}}}
    else alert('A Verde IA usa a Groq para analisar perguntas e resumos financeiros. Você poderá autorizar no primeiro envio.');
  }catch(e){alert('Acesse sua conta online para gerenciar a privacidade da IA.')}
};
const input=$('via-question');
function resizeInput(){input.style.height='auto';input.style.height=Math.min(100,Math.max(43,input.scrollHeight))+'px'}
input.addEventListener('input',resizeInput);
input.addEventListener('keydown',e=>{if(e.key==='Enter'&&!e.shiftKey&&!e.isComposing&&matchMedia('(pointer:fine)').matches){e.preventDefault();$('via-form').requestSubmit()}});

$('via-form').onsubmit=async e=>{
 e.preventDefault();if(busy)return;const q=input.value.trim();if(!q)return;
 busy=true;root.dataset.busy='true';$('via-send').disabled=true;let timer,pending;
 try{
   const previous=history.filter(x=>x.role==='user').slice(-1)[0]?.content||'';
   const local=window.VerdeIAConsultaLocal?.(q,previous);
   if(local){add('user',q);input.value='';resizeInput();add('assistant',local);return}
   const token=await window.VerdeCloud.assistantToken(),key=consentKey(token);
   if(!hasConsent(key)){
     if(!confirm('A Verde IA usa a Groq para analisar suas perguntas e um resumo financeiro. Não envie senhas, CPF ou dados bancários identificáveis.\n\nAutorizar o uso da IA neste dispositivo?'))return;
     grantConsent(key);
   }
   const context=window.VerdeIAContext(),past=history.slice(-6).map(x=>({role:x.role,content:String(x.content).slice(0,1200)}));
   while(past.length&&JSON.stringify({question:q,context,history:past,consent:true}).length>21800)past.shift();
   add('user',q);input.value='';resizeInput();
   pending=document.createElement('div');pending.className='via-pending';pending.innerHTML='<span class="via-dots" aria-hidden="true"><i></i><i></i><i></i></span><span>Analisando…</span>';$('via-log').append(pending);scrollLog();
   const controller=new AbortController();timer=setTimeout(()=>controller.abort(),40000);
   const r=await fetch('/api/assistant',{method:'POST',headers:{'Content-Type':'application/json',Authorization:'Bearer '+token},body:JSON.stringify({question:q,context,history:past,consent:true}),signal:controller.signal});
   const result=await r.json();if(!r.ok||!result.answer)throw Error(result.error||'Não foi possível consultar a IA.');
   pending.remove();add('assistant',result.answer);
 }catch(err){pending?.remove();add('assistant',err.name==='AbortError'?'A consulta demorou demais. Tente novamente.':err.message||'Falha ao consultar a IA.',false)}
 finally{clearTimeout(timer);pending?.remove();busy=false;root.dataset.busy='false';$('via-send').disabled=false;scrollLog()}
};
})();