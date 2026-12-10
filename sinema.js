// Cut-in ultimate, layar VS, dan K.O. slow motion
(()=>{
const LAMA_CUTIN=1,LAMA_KO=1.6,cache={};
const gambar=c=>{if(!cache[c.id]){cache[c.id]=new Image();cache[c.id].src=portrait(c)}return cache[c.id]};
const actAsli=act,updAsli=upd,drawAsli=draw;

act=function(f,t,fo){
 if(G&&G.cin)return;
 const lama=f.atk;
 actAsli(f,t,fo);
 if(t=='U'&&f.atk!==lama&&f.atk&&f.atk.k=='U')G.cin={f,t:0};
};
upd=function(dt){
 if(G.cin){G.cin.t+=dt;if(G.cin.t>=LAMA_CUTIN)G.cin=null;return}
 if(G.ko>0){G.ko-=dt;dt*=.25}
 const sebelum=G.st,game=G;
 updAsli(dt);
 if(G===game&&sebelum=='fight'&&G.st=='over'&&G.p.some(f=>f.hp<=0))G.ko=LAMA_KO;
};

function sosok(c,cx,bawah,tinggi,balik){
 const im=gambar(c);if(!im.complete||!im.naturalWidth)return;
 const l=tinggi*im.naturalWidth/im.naturalHeight;
 x.save();x.translate(cx,bawah);if(balik)x.scale(-1,1);x.drawImage(im,-l/2,-tinggi,l,tinggi);x.restore();
}
function tulis(s,px,py,ukuran,warna){
 x.font='italic 900 '+ukuran+'px sans-serif';x.textAlign='center';x.lineWidth=8;x.strokeStyle='#000';
 x.strokeText(s,px,py);x.fillStyle=warna;x.fillText(s,px,py);
}
const masuk=p=>1-Math.pow(1-Math.max(0,Math.min(1,p)),3);

draw=function(){
 drawAsli();
 x.save();x.setTransform(2,0,0,2,0,0);
 if(G.st=='intro'){
  const [a,b]=G.p,m=masuk((2-G.s)/.5);
  [[a,0,-1],[b,W/2,1]].forEach(([f,kiri,arah])=>{
   x.fillStyle='#0b1020';x.fillRect(kiri+arah*(1-m)*W/2,0,W/2,540);
   const cx=kiri+W/4+arah*(1-m)*W/2;
   x.globalAlpha=.35;x.fillStyle=f.c.col;x.fillRect(cx-W/4,0,W/2,540);x.globalAlpha=1;
   sosok(f.c,cx,450,340,arah>0);tulis(f.c.n.toUpperCase(),cx,500,40,'#fff');
  });
  if(m>.9){tulis('VS',W/2,300,110,'#ffd66b');tulis(G.msg,W/2,130,28,'#fff')}
 }
 if(G.cin){
  const {f,t}=G.cin,m=masuk(t/.25),kanan=f===G.p[1],cx=kanan?W-220+(1-m)*500:220-(1-m)*500;
  x.fillStyle='rgba(0,0,0,.75)';x.fillRect(0,0,W,540);
  x.fillStyle=f.c.col;x.fillRect(0,150,W,240);
  x.fillStyle='rgba(255,255,255,.5)';
  for(let i=0;i<14;i++)x.fillRect(((i*173+t*1800)%(W+200))-200,160+i*16,150,3);
  sosok(f.c,cx,430,370,kanan);
  const tx=kanan?330-(1-m)*600:630+(1-m)*600;
  tulis(f.c.ult,tx,280,48,'#fff');tulis('ULTIMATE!',tx,330,30,'#ffd66b');
 }
 if(G.ko>0){
  const u=170-60*masuk((LAMA_KO-G.ko)/.3);
  x.fillStyle='rgba(0,0,0,.35)';x.fillRect(0,0,W,540);tulis('K.O.!',W/2,190,u,'#ff4d5e');
 }
 x.restore();
};
})();
