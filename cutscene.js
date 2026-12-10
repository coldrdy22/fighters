// Cutscene percakapan sebelum pertarungan Story Mode.
// Ubah dialog di sini. 'H' = pahlawan yang dipilih, 'R' = lawan chapter.
const DIALOG=[
 [['R','Cepat juga kamu menemukan jejakku di server sekolah.'],['H','Jadi benar kamu yang meretasnya, {R}?'],['R','Aku cuma membuka pintu. Yang masuk setelahnya, itu cerita lain.'],['H','Kalau begitu, ceritakan semuanya!'],['R','Kalahkan dulu aku di dalam jaringan!']],
 [['H','{R}, aku tahu kamu menyimpan petunjuk berikutnya.'],['R','Santai dulu, bang. Sudah makan belum? Nasi Padang ada!'],['H','Server sekolah lagi kacau. Tidak ada waktu.'],['R','Petunjuk ini tidak gratis. Bayarnya pakai duel!']],
 [['R','Selamat datang di kolam UNIMED, {H}.'],['H','Serahkan pecahan data terakhir itu.'],['R','Buru-buru amat. Nanti fokusmu pecah karena pesonaku.'],['H','Fokusku tidak semudah itu dipecah!'],['R','Kita buktikan sekarang.']],
 [['H','Siapa di sana? Keluar!'],['R','Kamu nggak akan pernah tahu dari mana aku datang...'],['H','{R}! Jangan halangi jalanku ke Lembah Akhir.'],['R','Aku harus tahu apakah kamu layak. Tunjukkan padaku!']],
 [['R','Akhirnya kamu sampai juga, {H}.'],['H','Jadi semua ini ujian darimu?'],['R','Aku ingin tahu siapa yang siap menjadi legenda baru.'],['H','Aku sudah sejauh ini. Aku tidak akan mundur.'],['R','Bagus. Hadapi aku dengan seluruh kekuatanmu!']]
];
(()=>{
const css=document.createElement('style');
css.textContent=`
#cs{position:fixed;inset:0;z-index:50;overflow:hidden;background:#050812 center/cover;cursor:pointer;user-select:none;text-align:left;animation:csIn .5s}
#cs:before{content:"";position:absolute;inset:0;background:linear-gradient(#0006,#000c)}
#cs h2{position:absolute;top:calc(14px + env(safe-area-inset-top,0px));left:16px;right:90px;margin:0;color:#ffd66b;font-size:clamp(13px,3vw,22px);animation:csIn 1s}
.cs-c{position:absolute;bottom:26%;height:min(55%,70vw);transition:filter .3s,transform .3s}
.cs-c img{height:100%;display:block;animation:csNapas 1.8s ease-in-out infinite}
.cs-l{left:5%;animation:csKiri .6s}.cs-r{right:5%;animation:csKanan .6s}
.cs-r img{scale:-1 1}
.cs-c.diam{filter:brightness(.35);transform:scale(.92)}
.cs-box{position:absolute;left:3%;right:3%;bottom:calc(12px + env(safe-area-inset-bottom,0px));height:20%;min-height:96px;padding:12px 16px;background:#0d1526ee;border:2px solid;border-radius:12px;font-size:clamp(14px,2.6vw,22px)}
.cs-box b{display:block;margin-bottom:6px}
.cs-box small{position:absolute;right:12px;bottom:6px;color:#8394b7;font-size:11px}
#cs button{position:absolute;right:10px;top:calc(8px + env(safe-area-inset-top,0px))}
@keyframes csIn{from{opacity:0}}
@keyframes csKiri{from{translate:-120% 0}}
@keyframes csKanan{from{translate:120% 0}}
@keyframes csNapas{50%{translate:0 -6px}}`;
document.head.appendChild(css);

function putar(selesai){
 const ch=STORY[storyChapter],H=C[pick[0]],R=C.find(c=>c.id==ch.r),
 nama={H:H.n,R:H==R?'Bayangan '+R.n:R.n},baris=DIALOG[storyChapter],
 el=document.createElement('div');
 el.id='cs';
 el.style.backgroundImage='url(assets/maps/'+MAPS[ch.map][3]+'_bg.png)';
 el.style.backgroundColor=MAPS[ch.map][2];
 el.innerHTML='<h2>CHAPTER '+(storyChapter+1)+' · '+ch.title+'</h2><button>Lewati ≫</button><div class="cs-c cs-l"><img src="'+portrait(H)+'" alt=""></div><div class="cs-c cs-r"><img src="'+portrait(R)+'" alt=""></div><div class="cs-box"><b></b><span></span><small>Ketuk / Enter ▶</small></div>';
 document.body.appendChild(el);
 document.activeElement.blur();
 const [kiri,kanan]=el.querySelectorAll('.cs-c'),box=el.querySelector('.cs-box'),n=box.querySelector('b'),t=box.querySelector('span');
 if(H==R)kanan.querySelector('img').style.filter='hue-rotate(180deg) brightness(.7)';
 let i=0,huruf=0,teks='',timer;
 function tampil(){
  const [siapa,isi]=baris[i],c=siapa=='H'?H:R;
  teks=isi.replace('{H}',nama.H).replace('{R}',nama.R);huruf=0;
  kiri.classList.toggle('diam',siapa!='H');kanan.classList.toggle('diam',siapa!='R');
  n.textContent=nama[siapa];n.style.color=box.style.borderColor=c.col;
  clearInterval(timer);t.textContent='';
  timer=setInterval(()=>{t.textContent=teks.slice(0,++huruf);if(huruf>=teks.length)clearInterval(timer)},28);
 }
 function tutup(){clearInterval(timer);removeEventListener('keydown',tombol,true);el.remove();selesai()}
 function lanjut(){
  if(huruf<teks.length){clearInterval(timer);huruf=teks.length;t.textContent=teks}
  else if(++i<baris.length)tampil();
  else tutup();
 }
 function tombol(e){
  e.preventDefault();e.stopPropagation();
  if(e.repeat)return;
  if(e.code=='Escape')tutup();else if(e.code=='Enter'||e.code=='Space')lanjut();
 }
 addEventListener('keydown',tombol,true);
 el.onclick=lanjut;
 el.querySelector('button').onclick=e=>{e.stopPropagation();tutup()};
 tampil();
}
const go=document.getElementById('go'),mulai=go.onclick;
go.onclick=()=>{if(mode!=3)return mulai();startMusic(false);putar(mulai)};
})();
