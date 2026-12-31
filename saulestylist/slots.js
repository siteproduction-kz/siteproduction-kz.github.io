/* Занятость мастеров. Общий файл для сайта (index.html) и журнала (admin.html).
   ДЕМО: начальная занятость условная, отметки журнала хранятся в этом браузере.
   Рабочая версия: заменить load/save на базу, остальное не меняется. */
const SLOTS=(()=>{
  const KEY='saulestylist-slots', close=21, dirs=['Волосы','Макияж','Ногти','Ресницы и брови','Лицо и тело'];
  const now=()=>new Date(Date.now()+5*36e5); // время Алматы
  const today=()=>{const n=now();return Date.UTC(n.getUTCFullYear(),n.getUTCMonth(),n.getUTCDate())};
  const wd=i=>new Date(today()+i*864e5).getUTCDay();
  const open=i=>wd(i)===0||wd(i)===6?10:11; // сб-вс с 10:00, пн-пт с 11:00
  const iso=i=>new Date(today()+i*864e5).toISOString().slice(0,10);
  const load=()=>{try{return JSON.parse(localStorage.getItem(KEY))||{}}catch(_){return{}}};
  const save=m=>{try{localStorage.setItem(KEY,JSON.stringify(m))}catch(_){}};
  const example=(d,k,h)=>{let x=2166136261;for(const c of d+'|'+k+'|'+h)x=Math.imul(x^c.charCodeAt(0),16777619);x^=x>>>13;x=Math.imul(x,1540483477);x^=x>>>15;
    const w=new Date(d+'T00:00Z').getUTCDay();return(x>>>0)/4294967296<.4+(h>=17?.18:0)+(w===6||w===0?.14:0)};
  let map=load();
  const id=(i,k,h)=>`${iso(i)}|${k}|${h}`;
  const busy=(i,k,h)=>{const v=map[id(i,k,h)];return v===undefined?example(iso(i),k,h):!!v};
  const past=(i,h)=>i===0&&h<=now().getUTCHours();
  return{open,close,dirs,busy,past,now,today,wd,
    hours:i=>Array.from({length:close-open(i)},(_,n)=>open(i)+n),
    free:(i,ks,h)=>!past(i,h)&&ks.every(k=>!busy(i,k,h)),
    set(list,v){map=load();const t=iso(0);for(const k in map)if(k.slice(0,10)<t)delete map[k];list.forEach(([i,k,h])=>map[id(i,k,h)]=v?1:0);save(map)},
    onChange(f){addEventListener('storage',e=>{if(e.key===KEY||e.key===null){map=load();f()}});addEventListener('pageshow',()=>{map=load();f()})}};
})();
