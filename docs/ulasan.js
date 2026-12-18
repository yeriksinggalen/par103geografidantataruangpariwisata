// Ruang ulasan simulasi kuliah. Seluruh konten peserta dirender sebagai teks.
(()=>{
'use strict';
const course=document.currentScript.dataset.course;
const reviewOnly=course==='PAR103';
const topics={"1":"Lokasi absolut, lokasi relatif, dan tempat","2":"Simpul, jaringan, dan hierarki kawasan","3":"Ketinggian, kelerengan, dan kelayakan jalur","4":"Sebaran kunjungan dan manfaat antardesa","5":"Zonasi dan kesesuaian pemanfaatan ruang","6":"Skala peta dan pengukuran jarak","7":"Lapisan data dan kueri atribut dalam SIG","9":"Buffer jarak dan jangkauan jaringan","10":"Tumpang susun berbobot untuk lokasi homestay","11":"Tekanan kunjungan, kapasitas, dan risiko","12":"Tujuan, audiens, variabel, dan klasifikasi","13":"Simbol, warna, dan keterbacaan","14":"Kelengkapan elemen peta tematik","15":"Dari peta ke bukti dan rekomendasi"};
const question="Apa pola keruangan yang Anda temukan pada peta? Jelaskan pengaruhnya pada keputusan pengelolaan destinasi.";
const host=document.createElement('div');
host.id='ulasan-kuliah';
if(reviewOnly)host.classList.add('par103-review');
const shadow=host.attachShadow({mode:'open'});
shadow.innerHTML="<style>\n:host{--ink:#18253c;--muted:#4c5970;--orange:#ac3d16;--line:#d9dee8;display:block;min-width:0;grid-column:1/-1;margin:24px auto;width:100%;max-width:1100px;font:15px/1.55 system-ui,sans-serif;color:var(--ink);scroll-margin-top:90px;text-align:left}\n*{box-sizing:border-box}[hidden]{display:none!important}\n.card{background:#fff;border:1px solid var(--line);border-radius:16px;padding:clamp(14px,2vw,26px)}\n.row{display:flex;flex-wrap:wrap;justify-content:space-between;gap:9px;align-items:center}\n.eyebrow{color:var(--orange);font-size:.83rem;font-weight:700;overflow-wrap:anywhere}\nbutton{border:1px solid var(--line);min-height:42px;background:white;padding:7px 13px;cursor:pointer;border-radius:8px;color:var(--ink);font:650 .9rem/1.35 system-ui,sans-serif}\nbutton:disabled{cursor:default}button:hover:not(:disabled){border-color:var(--orange)}\nsmall{font-size:.86rem;color:var(--muted)}\n.primary{color:white}textarea{display:block;width:100%;padding:10px;border:1px solid #9aa3b0;border-radius:9px;resize:vertical;font:inherit}\n#myNote{padding:14px;background:#f5f6fa;border-radius:10px;margin-bottom:12px}\n#forum #note{margin:7px 0}\n#forum {scroll-margin:16px}\n#forum h3{font-size:1.3rem;margin:.2em 0 0}\n#forum p{margin:.6em 0;overflow-wrap:anywhere}\n#forum #promptPost {color:var(--muted);margin:.6em 0 1em}\n#forum .post{display:grid;grid-template-columns:auto minmax(0,1fr);gap:12px;padding:16px 0;border-top:1px solid var(--line);overflow-wrap:anywhere}\n#forum .post p{white-space:pre-wrap;line-height:1.55;max-height:24em;overflow:auto;margin:.35em 0}\n#forum .post small{margin-left:.3em}\n#forum .initial{background:#e9eef7;color:#2f4163;border-radius:50%;width:38px;height:38px;display:grid;place-items:center;font-weight:750}\n#forum #draftCard{border:1px solid #f2d2bd;background:#fff7ef;padding:14px;border-radius:12px;margin:12px 0}\n#draftCard .initial{background:#f9d8bd;color:#803516}\n#forum #postHelp,#forum #postStatus,#forum a{font-size:.9rem}\n#forum #postHelp{color:var(--muted);margin:12px 0 20px;border-bottom:1px solid var(--line);padding-bottom:16px}\n#postActions{display:flex;align-items:center;flex-wrap:wrap;gap:10px}\n#postActions .primary{background:var(--orange)}\n#forum #postStatus{color:var(--muted)}\n#forum #postStatus:empty{display:none}\n#forum #postStatus[data-state=\"empty\"]{background:#f5f6fa;border-radius:10px;padding:12px 15px}\n#forum .post a{font-weight:650}\n#forum button:disabled{opacity:.7}\n@media(max-width:530px){#forum .initial{width:30px;height:30px}#forum .post small{display:block;margin:0}#forum .post{gap:8px}#forum h3{font-size:1.12rem}}\n\n\n#authorFields{display:grid;grid-template-columns:minmax(0,2fr) minmax(130px,1fr);gap:12px;margin:14px 0}\n#forum label{font-weight:650;font-size:.9rem}\n#forum input:not([hidden]){width:100%;font:400 16px system-ui;min-height:42px;padding:8px 11px;border-radius:8px;border:1px solid #aab2bc;display:block;margin-top:5px}\n#forum textarea{font-size:16px;margin-top:6px}\n#forum #switchDraft, #forum .replyButton,#cancelReply{color:var(--orange);border:0;padding:0 .25em;background:transparent;min-height:34px}\n#replyBox,.replyRef{background:#f4f5f8;border-left:3px solid #94a1b1;padding:6px 12px;border-radius:5px;font-size:.87rem;color:#455367;margin:6px 0;overflow-wrap:anywhere}\n#sendStatus:not(:empty){padding:9px 12px;border-radius:8px;background:#edf1fa;margin-top:12px}\n#sendStatus[data-error=true],#postStatus[data-state=error]{color:#902739;background:#fff2ef}\n#forum #draftCard{margin:8px 0}\n#forum #draftText{max-height:none}\n@media(max-width:490px){#authorFields{grid-template-columns:1fr}}\n</style>\n<section class=\"card steps\" id=\"forum\" aria-labelledby=\"forumTitle\">\n  <div class=\"row\"><div><div class=\"eyebrow\" id=\"forumLesson\"></div><h3 id=\"forumTitle\" tabindex=\"-1\">Komentar dan ulasan</h3></div><button id=\"refreshPosts\">↻ Perbarui</button></div>\n  <p id=\"promptPost\"></p>\n  <div id=\"myNote\"><label for=\"note\">Kesimpulan saya</label>\n<textarea id=\"note\" maxlength=\"800\" rows=\"3\" placeholder=\"Apa yang Anda pelajari? Bukti apa yang mendukungnya?\"></textarea>\n<small>Draf tetap pribadi sampai Anda mengirimnya. Draf hilang saat halaman dimuat ulang.</small></div>\n<div id=\"replyBox\" hidden><span id=\"replyTarget\"></span> <button id=\"cancelReply\">Batal membalas</button></div>\n  <div class=\"row\"><label for=\"review\" id=\"writeLabel\">Ulasan Anda</label><button id=\"switchDraft\">Tulis ulasan lain</button></div>\n  <textarea id=\"review\" rows=\"3\" maxlength=\"800\" placeholder=\"Bagikan pengalaman atau pertanyaan Anda tentang simulasi ini.\"></textarea>\n  <article id=\"draftCard\" class=\"post\" hidden>\n    <span class=\"initial\" aria-hidden=\"true\">S</span>\n    <div><strong id=\"draftName\">Saya</strong> <small>Pratinjau pribadi · Belum dikirim</small><p id=\"draftText\"></p></div>\n  </article>\n  <div class=\"row\" id=\"authorFields\">\n    <label>Nama samaran (opsional)<input id=\"nickname\" type=\"text\" autocomplete=\"off\" maxlength=\"30\" placeholder=\"Anonim\"></label>\n    <label><span id=\"sumLabel\">Verifikasi</span><input id=\"sumInput\" autocomplete=\"off\" inputmode=\"numeric\" maxlength=\"2\" placeholder=\"Hasil\"></label>\n    <input hidden tabindex=\"-1\" id=\"website\" autocomplete=\"off\" aria-hidden=\"true\">\n  </div>\n  <div id=\"postActions\"><button class=\"primary\" id=\"sendPost\">Kirim komentar</button><small id=\"charCount\"></small></div>\n  <div id=\"sendStatus\" role=\"status\"></div>\n  <p id=\"postHelp\">Komentar yang dikirim dapat dibaca siapa saja. Gunakan nama samaran atau biarkan kosong. Hindari NIM, nomor telepon, alamat surel, dan tautan.</p>\n  <div class=\"row\"><strong id=\"totalPosts\"></strong><small>Terbaru dahulu</small></div>\n  <p id=\"postStatus\" role=\"status\"></p>\n  <div id=\"posts\"></div>\n  <button hidden id=\"morePosts\">Tampilkan komentar lainnya</button>\n</section>\n";
const par103Style=document.createElement('style');
par103Style.textContent=`
:host(.par103-review){--line:var(--card-border-color);--orange:var(--ort);--muted:var(--mut);max-width:none;width:auto;margin:var(--gap) 0 0;font:inherit;color:inherit}
:host(.par103-review) #forum{padding:var(--card-padding);background:var(--card);border:1px solid var(--line);border-radius:var(--r);box-shadow:var(--sh)}
:host(.par103-review) #forumHeader{display:grid;grid-template-columns:minmax(0,1fr) auto;gap:10px;align-items:start}
:host(.par103-review) #forumTitle{margin:var(--card-h3-margin);color:var(--br);font-size:1.2rem;line-height:1.3;padding-bottom:var(--card-h3-bottom);border-bottom:2px solid var(--soft);display:flex;align-items:center;gap:10px}
:host(.par103-review) #forumTitle::before{content:'';width:10px;height:10px;border-radius:3px;background:var(--or);flex:0 0 auto}
:host(.par103-review) #forumLesson{margin-bottom:5px;font-size:.82rem;letter-spacing:.08em;text-transform:uppercase;color:var(--ort)}
:host(.par103-review) #promptPost{margin-top:0}
:host(.par103-review) button,:host(.par103-review) textarea{font-family:inherit}
`;
if(reviewOnly)shadow.append(par103Style);
const shortcut=document.createElement('div');
shortcut.style.cssText='grid-column:1/-1;margin:8px 0 12px';
const jump=document.createElement('button');
jump.textContent=reviewOnly?'↓ Ulasan':'↓ Kesimpulan dan komentar';
jump.type='button';
jump.style.cssText='display:inline-block;cursor:pointer;border:1px solid #d9ae90;background:#fff6ee;color:#913313;padding:9px 14px;font:650 14px/1.45 system-ui,sans-serif;border-radius:8px;width:auto;height:auto';
shortcut.attachShadow({mode:'open'}).append(jump);
const el=id=>shadow.getElementById(id);
const make=(tag,str)=>{const n=document.createElement(tag);if(str!==undefined)n.textContent=str;return n};
const sessions={},session=()=>sessions[active.id];
let active;
const lessonCode=id=>'P'+String(id).padStart(2,'0');
const noteInput=el('note'),switchDraft=el('switchDraft');
if(reviewOnly){
  el('myNote').remove();
  switchDraft.remove();
  el('forumTitle').textContent='Ulasan simulasi';
  const header=el('forumTitle').parentElement.parentElement;
  header.id='forumHeader';
  header.before(el('forumLesson'));
  header.replaceChild(el('forumTitle'), header.firstElementChild);
}
function previewPost(){
  const f=session().forum;
  const useNote=!reviewOnly&&!!session().note.trim()&&!f.separate&&session().note.trim()!==f.shared;
  const text=(useNote?session().note:f.draft).trim();
  el('review').hidden=useNote;
  if(el('review').value!==f.draft)el('review').value=f.draft;
  el('writeLabel').hidden=useNote;
  if(!reviewOnly){
    switchDraft.hidden=!session().note.trim()||session().note.trim()===f.shared||!!f.reply;
    switchDraft.textContent=useNote?'Tulis ulasan lain':'Gunakan kesimpulan saya';
  }
  el('draftText').textContent=text;
  el('draftName').textContent=f.name.trim()||'Anonim';
  el('draftCard').querySelector('.initial').textContent=Array.from(el('draftName').textContent)[0].toUpperCase();
  el('draftCard').hidden=reviewOnly?!text:!useNote;
  el('replyBox').hidden=!f.reply;
  el('replyTarget').textContent=f.reply?'Membalas '+f.reply.name+' · '+f.reply.body.slice(0,90):'';
  el('charCount').textContent=text.length+' / 800'+(text.length>800?' · Persingkat sebelum mengirim.':'');
  el('sendPost').textContent=f.sending?'Mengirim…':f.reply?'Kirim balasan':useNote?'Kirim kesimpulan sebagai komentar':reviewOnly?'Kirim ulasan':'Kirim komentar';
  el('sendPost').disabled=!!(f.sending||f.loading||!text||text.length>800||!f.challenge||!el('sumInput').value.trim());
  el('review').disabled=el('nickname').disabled=switchDraft.disabled=el('cancelReply').disabled=f.sending;
  el('sumInput').disabled=f.sending||!f.challenge;
  el('refreshPosts').disabled=el('morePosts').disabled=!!(f.loading||f.sending);
  el('sendStatus').textContent=f.status;
  el('sendStatus').dataset.error=String(!!f.error);
  return {text,useNote};
}
noteInput.oninput=()=>{const f=session().forum;session().note=noteInput.value;f.status='';if(!f.draft&&!f.reply)f.separate=false;previewPost()};
el('review').oninput=()=>{const f=session().forum;f.draft=el('review').value;f.status='';previewPost()};
el('nickname').oninput=()=>{session().forum.name=el('nickname').value;previewPost()};
el('sumInput').oninput=()=>previewPost();
switchDraft.onclick=()=>{const f=session().forum;f.separate=!f.separate;f.status='';previewPost();if(f.separate)el('review').focus()};
el('cancelReply').onclick=()=>{const f=session().forum;f.reply=null;f.status='';previewPost()};
jump.onclick=()=>{
  el('forumTitle').focus({preventScroll:true});host.scrollIntoView({block:'start'});loadForum();
};
function forumStatus(text,state=''){
  el('postStatus').textContent=text;
  el('postStatus').dataset.state=state;
}
function makePost(author,body,date){
  const article=make('article'),head=make('div'),initial=make('span',Array.from(author)[0].toUpperCase());
  article.className='post';initial.className='initial';initial.setAttribute('aria-hidden','true');
  const stamp=new Date(date);
  head.append(make('strong',author));
  if(Number.isFinite(+stamp)){
    const when=make('small',stamp.toLocaleString('id-ID',{day:'numeric',month:'short',year:'numeric',hour:'2-digit',minute:'2-digit'}));
    head.append(when);
  }
  const message=make('p',body);
  message.dir='auto';head.append(message);
  article.append(initial,head);return article;
}
let observer;
function showForum(){
  const id=active.id;
  el('forumLesson').textContent=course.replace(/(\d)/,' $1')+' · '+lessonCode(id)+' · '+topics[id];
  el('promptPost').textContent=reviewOnly?'Bagikan pengalaman, masukan, atau pertanyaan tentang simulasi ini.':question;
  el('totalPosts').textContent='Diskusi peserta';
  el('posts').replaceChildren();el('morePosts').hidden=true;
  el('refreshPosts').disabled=false;
  forumStatus('');
  prepareRoom(id);
  previewPost();
  observer?.disconnect();
  if('IntersectionObserver' in window){
    observer=new IntersectionObserver(items=>{
      if(items.some(i=>i.isIntersecting)&&id===active.id){
        observer.disconnect();loadForum();
      }
    },{rootMargin:'160px'});
    observer.observe(el('forum'));
  }else if(typeof fetch==='function')loadForum();
}
el('refreshPosts').onclick=()=>loadForum(true);


const commentsEndpoint='https://script.google.com/macros/s/AKfycby31KnadX_UzmJT46y1SARwfEZnBnQMocWurpzn4Ti2hAu12NojXkuxD_v84kyhK95x1w/exec';
function prepareRoom(id){
  const f=session().forum??={items:[],total:0,more:false,draft:'',name:'',shared:'',status:'',sending:false,separate:false};
  el('nickname').value=f.name;
  setChallenge(f.challenge);
  if(f.loaded||f.items.length)renderPosts(f);
}
function setChallenge(ch){
  el('sumLabel').textContent=ch?'Verifikasi · '+ch.a+' + '+ch.b+' = ?':'Verifikasi';
  el('sumInput').value='';
}
function renderPosts(f){
  el('totalPosts').textContent=f.total+' komentar';
  el('morePosts').hidden=!f.more;
  el('posts').replaceChildren(...f.items.map(p=>{
    const article=makePost(p.name,p.body,p.time), content=article.lastChild;
    const badge=make('small',p.reply?'Balasan':p.kind==='kesimpulan'?'Kesimpulan belajar':'Ulasan');
    badge.style.cssText='display:inline-block;margin:0 8px 0 0;border-radius:6px;background:#fff0e2;color:#89330d;padding:2px 7px;font-weight:650';
    content.prepend(badge);
    if(p.reply){
      const ref=f.items.find(x=>x.id===p.reply);
      const context=make('div',ref?'Membalas '+ref.name+' · '+ref.body.slice(0,95)+(ref.body.length>95?'…':''):'Balasan untuk komentar sebelumnya');
      context.className='replyRef';content.querySelector('p').before(context);
    }
    const reply=make('button','Balas');
    reply.className='replyButton';reply.setAttribute('aria-label','Balas komentar '+p.name);
    reply.onclick=()=>{
      if(f.sending)return;
      f.reply=p;f.separate=true;f.status='';previewPost();el('review').focus();
      el('replyBox').scrollIntoView({block:'center'});
    };
    content.append(reply);return article;
  }));
  if(!f.total)forumStatus('Belum ada komentar. Jadilah yang pertama berbagi di '+lessonCode(active.id)+'.','empty');
  else forumStatus('');
}
async function requestForum(suffix,options={}){
  const controller=new AbortController();
  const timeout=setTimeout(()=>controller.abort(),30000);
  try{
    const result=await fetch(commentsEndpoint+suffix,{cache:'no-store',credentials:'omit',referrerPolicy:'no-referrer',signal:controller.signal,...options});
    if(!result.ok)throw Error('service');
    return await result.json();
  }finally{clearTimeout(timeout)}
}
async function loadForum(force=false,more=false){
  const id=active.id,f=session().forum;
  if(f.loading||f.sending||(!force&&Date.now()-f.loaded<60000))return;
  f.loading=true;
  const cursor=more?f.items.at(-1)?.time:0;
  forumStatus('Memuat komentar…');previewPost();
  try{
    const data=await requestForum('?course='+course+'&lesson='+id+(cursor?'&before='+cursor:''));
    if(!data.ok||data.lesson!==id||!Array.isArray(data.items)||!data.key)throw Error('room');
    f.items=cursor?[...f.items,...data.items]:data.items;
    f.total=data.total;f.more=data.more;f.loaded=Date.now();
    f.challenge={key:data.key,a:data.a,b:data.b};
    if(active.id===id){setChallenge(f.challenge);renderPosts(f)}
  }catch{
    if(active.id===id)forumStatus('Komentar belum dapat dimuat. Periksa koneksi, lalu pilih Perbarui. Draf Anda tetap ada selama halaman terbuka.','error');
  }finally{f.loading=false;if(active.id===id)previewPost()}
}
el('morePosts').onclick=()=>loadForum(true,true);
window.addEventListener('online',()=>{if(active&&host.isConnected)loadForum(true)});
const sendErrors={
 answer:'Verifikasi salah atau sudah kedaluwarsa. Coba hitungan baru.',
 format:'Periksa isi komentar dan nama samaran. Batas komentar 800 karakter.',
 personal:'Hapus tautan, nomor telepon, atau alamat surel dari komentar dan nama.',
 duplicate:'Komentar yang sama baru saja dikirim. Periksa daftar komentar.',
 reply:'Komentar yang hendak dibalas sudah tidak tersedia. Batalkan balasan.',
 busy:'Terlalu banyak kiriman. Coba lagi sebentar.',
 full:'Ruang penyimpanan penuh. Hubungi pengelola kelas.'
};
el('sendPost').onclick=async()=>{
  const id=active.id,f=session().forum;
  const {text,useNote}=previewPost();
  if(f.sending||f.loading||el('sendPost').disabled)return;
  const payload={course,kind:useNote?'kesimpulan':'ulasan',lesson:id,name:f.name.trim(),body:text,reply:f.reply?.id||'',key:f.challenge.key,answer:el('sumInput').value.trim(),website:el('website').value};
  f.sending=true;f.error=false;f.status='Menunggu konfirmasi penyimpanan…';previewPost();
  try{
    const data=await requestForum('',{method:'POST',body:JSON.stringify(payload)});
    if(!data.ok||data.lesson!==id||!data.item?.id)throw Error(data.error||'save');
    if(useNote)f.shared=text;else f.draft='';
    f.reply=null;f.separate=true;f.status='Komentar berhasil diterbitkan di '+lessonCode(id)+'.';
    f.items.unshift(data.item);f.total++;f.challenge=null;
    if(active.id===id){renderPosts(f);setChallenge(null)}
  }catch(e){
    f.error=true;
    f.status=sendErrors[e.message]||'Kiriman belum terkonfirmasi. Periksa daftar komentar sebelum mencoba lagi.';
  }finally{
    f.sending=false;f.loaded=0;
    if(active.id===id){previewPost();await loadForum(true)}
  }
};

function attach(){
  const main=document.querySelector('main');
  const isAudit=course==='SFT401';
  const href=document.querySelector('nav a[aria-current="page"][href^="#p"]')?.getAttribute('href');
  const id=isAudit?(location.pathname.endsWith('p09.html')?9:Number(new URLSearchParams(location.search).get('p')??location.hash.slice(2))):Number(href?.slice(2));
  if(!main||!topics[id])return;
  const container=course==='PAR203'?main.querySelector('#panel'):main;
  const pager=container.querySelector(':scope > .pager');
  if(!host.isConnected)container.insertBefore(host,pager);
  const title=container.querySelector('h2, h1');
  if(!shortcut.isConnected&&title)title.after(shortcut);
  if(active?.id===id)return;
  sessions[id]??={note:''};active={id};
  noteInput.value=session().note;
  showForum();
}
window.addEventListener('hashchange',()=>queueMicrotask(attach));
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',attach);else attach();
})();
