// Layar awal "PRESS ENTER" (preview berantam) + menu INFO skill karakter
(()=>{
const s=document.createElement('style');
s.textContent=`
#ttl,#inf{position:fixed;inset:0;z-index:60;overflow:auto;background:#070a13}
#ttl{cursor:pointer;overflow:hidden;background:url(assets/maps/futsal_bg.png) center/cover}
#ttl h1{position:absolute;top:8%;width:100%;font-size:clamp(32px,8vw,76px);text-shadow:0 4px 20px #000}
#ttl p{position:absolute;bottom:5%;width:100%;font-weight:900;letter-spacing:4px;font-size:clamp(18px,4vw,30px);text-shadow:0 2px 8px #000;animation:kedip 1s infinite}
#ttl img{position:absolute;bottom:18%;transform-origin:bottom center}
@keyframes kedip{50%{opacity:.15}}
#inf{z-index:55;padding:12px}
#inf img{display:block;max-width:min(100%,960px);margin:8px auto}
#inf .isi{max-width:600px;margin:auto;text-align:left;line-height:1.8}`;
document.head.appendChild(s);

// ---- menu INFO ----
const tombol=document.createElement('button');
tombol.textContent='04 · INFO';
document.querySelector('.mode-switch').appendChild(tombol);
tombol.onclick=()=>{
 const el=document.createElement('div');el.id='inf';
 el.innerHTML='<button class="tutup">↩ Kembali</button><h2>INFO SKILL KARAKTER</h2><nav></nav><div class="lihat"></div>';
 const lihat=el.querySelector('.lihat'),tampil=c=>{
  if(c.id!=''){lihat.innerHTML='<img src="assets/info/'+c.id+'.jpg" alt="Info '+c.n+'">';return}
  lihat.innerHTML='<div class="isi"><h3>'+c.n+' · '+c.t+'</h3>HP '+c.hp+' · ATK '+c.atk+' · DEF '+c.def+' · SPD '+c.spd+c.S.map((k,i)=>'<br><b>'+'LUO'[i]+' · '+k.n+'</b> ('+k.c+' mana)').join('')+'<br><b>I · '+c.ult+'</b> (Ultimate)</div>';
 };
 C.forEach(c=>{const b=document.createElement('button');b.textContent=c.n;b.onclick=()=>tampil(c);el.querySelector('nav').appendChild(b)});
 el.querySelector('.tutup').onclick=()=>el.remove();
 document.body.appendChild(el);tampil(C[0]);
};

// ---- layar awal ----
const t=document.createElement('div');t.id='ttl';
t.innerHTML='<h1>RPL <em style="color:#68c8ff">FIGHTERS</em></h1><img alt=""><img alt=""><p>PRESS ENTER</p>';
document.body.appendChild(t);
const img=t.querySelectorAll('img'),acak=()=>C[Math.random()*C.length|0].id;
let duel,waktu=0;
const ganti=()=>{const a=acak();let b=acak();while(b==a)b=acak();duel=[a,b]};
ganti();
const timer=setInterval(()=>{
 waktu++;
 if(waktu%40==0)ganti();
 const fase=waktu%40;
 img.forEach((m,i)=>{
  // maju dulu, lalu saling pukul bergantian
  const lari=fase<10,pukul=!lari&&((fase/5|0)%2==i);
  const aksi=lari?'run':pukul?'pn':'idle',no=lari||pukul?fase%3+1:1;
  m.src='assets/frames_hd/'+duel[i]+'/'+aksi+'_0'+no+'.png';
  const jarak=lari?42-fase*3:pukul?12:15;
  m.style[i?'right':'left']='calc(50% - '+jarak+'vw - 12vh)';
  m.style.height='42vh';
  m.style.transform=i?'scaleX(-1)':'';
  m.style.filter=!lari&&!pukul&&(fase/5|0)%2!=i&&fase%5>1?'brightness(2)':'drop-shadow(0 8px 8px #000)';
 });
},100);
function masuk(){clearInterval(timer);removeEventListener('keydown',kunci,true);t.remove();startMusic(false)}
function kunci(e){e.preventDefault();e.stopPropagation();if(e.code=='Enter'||e.code=='NumpadEnter')masuk()}
addEventListener('keydown',kunci,true);
t.onclick=masuk;
})();
