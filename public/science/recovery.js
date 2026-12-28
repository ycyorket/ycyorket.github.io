(() => {
  const flight=document.getElementById('flight');
  if(!flight) return;
  const events=[
    [0,'起飞','一级的九台发动机推动整枚火箭升空。'],
    [72,'最大动压','上升过程中，空气密度与速度平方的乘积达到峰值。'],
    [144,'一级关机','一级主发动机关机，两级仍在一起向前、向上运动。'],
    [148,'两级分离','一级不再推着二级飞行。两者都有很大的向前速度。'],
    [154,'二级点火','二级继续加速，一级沿自己的弧线飞行。'],
    [177,'整流罩分离','卫星外面的保护罩脱离。一级已经踏上单独的旅程。'],
    [367,'再入点火','一级重新点火，在冲入更稠密的空气前减速。'],
    [394,'再入点火结束','主发动机关闭，一级继续下降，栅格舵参与气动控制。'],
    [479,'着陆点火','最后一次点火，一级迅速减小相对甲板的下降速度。'],
    [503,'一级着陆','一级停在海上平台。此时二级仍在工作，离首次关机还剩约十五秒。'],
    [518,'二级首次关机','一级已经着陆。二级随后还有一次点火，本图到此为止。']
  ];
  const clock=t=>String(Math.floor(t/60)).padStart(2,'0')+':'+String(t%60).padStart(2,'0');
  const [prev,play,next,reset]=flight.querySelectorAll('button');
  const slider=flight.querySelector('input');
  const sea='M20 181 Q23 118 89 84';
  const returnLeg='M89 84 C155 41 227 76 250 136 Q262 166 262 181';
  const orbit='M89 84 Q153 42 322 26';
  const base='<path d="M0 181H340V202H0Z" fill="var(--ink)" opacity=".08"/><path d="M0 181H340M0 192H76L91 181" stroke="var(--ink)" fill="none"/><path d="M244 181H280L274 188H250Z" fill="var(--ink)"/>';
  const track=(d,color)=>'<path d="'+d+'" stroke="var(--'+color+')" stroke-width="1.8" fill="none"/>';
  const txt=(x,y,s,color='meta')=>'<text x="'+x+'" y="'+y+'" fill="var(--'+color+')" font-size="11">'+s+'</text>';
  const vessel=(x,y,deg,burn,color,long=false)=>{
    const h=long?28:17;
    return '<g transform="translate('+x+' '+y+') rotate('+deg+')">'+
      (burn?'<path d="M-2 1L0 10 2 1Z" fill="var(--hot)"/>':'')+
      '<rect x="-3" y="-'+h+'" width="6" height="'+h+'" rx="1.5" stroke="var(--bg)" fill="var(--'+color+')"/>'+
      (long?'<path d="M-3-19H3" stroke="var(--bg)"/>':'')+'</g>';
  };
  const space=flight.querySelector('.field');
  space.innerHTML='<svg viewBox="0 0 340 203" aria-hidden="true">'+base+track(sea,'ink')+track(returnLeg,'ink')+track(orbit,'hot')+txt(8,166,'发射场')+txt(97,105,'分离')+txt(195,24,'二级继续加速','hot')+txt(140,58,'一级','ink')+txt(244,199,'回收船')+'<g class="moving"></g></svg>';
  const [up,down,away]=space.querySelectorAll('path[stroke-width="1.8"]');
  const along=(path,t)=>path.getPointAtLength(path.getTotalLength()*Math.max(0,Math.min(1,t)));
  let active=-1, frame=0;
  function draw(sec){
    slider.value=sec;
    flight.querySelector('b').textContent=clock(sec);
    const idx=events.findLastIndex(e=>e[0]<=sec);
    if(idx!==active){
      active=idx;
      flight.querySelector('.instrument span').textContent=events[idx][1];
      flight.querySelector('.readout').textContent=clock(events[idx][0])+'　'+events[idx][2];
    }
    slider.setAttribute('aria-valuetext',clock(sec)+' '+events[idx][1]);
    const a=sec<148?along(up,sec/148):along(down,(sec-148)/355);
    let graphic=vessel(a.x,a.y,sec<148?sec/148*57:Math.max(0,57-(sec-148)*.8),sec<144||(sec>=367&&sec<394)||(sec>=479&&sec<503),'ink',sec<148);
    if(sec>=148){
      const b=along(away,(sec-148)/370);
      graphic+=vessel(b.x,b.y,59+(sec-148)/370*23,sec>=154&&sec<518,'hot');
    }
    space.querySelector('.moving').innerHTML=graphic;
  }
  function stop(){cancelAnimationFrame(frame); frame=0; play.textContent='播放'}
  function jump(t){stop(); draw(t)}
  slider.oninput=()=>jump(+slider.value);
  prev.onclick=()=>jump(events.filter(e=>e[0]<+slider.value).at(-1)?.[0]??0);
  next.onclick=()=>jump(events.find(e=>e[0]>+slider.value)?.[0]??518);
  reset.onclick=()=>jump(0);
  play.onclick=()=>{
    if(frame){stop();return}
    const start=performance.now(), from=+slider.value===518?0:+slider.value;
    play.textContent='暂停';
    function tick(now){
      const t=Math.min(518,Math.floor(from+Math.max(0,now-start)*.012));
      if(t!==+slider.value)draw(t);
      if(t<518)frame=requestAnimationFrame(tick);else stop();
    }
    frame=requestAnimationFrame(tick);
  };
  draw(148);

  const routes=document.getElementById('routes');
  const buttons=routes.querySelectorAll('button');
  function route(land){
    buttons.forEach((b,i)=>b.setAttribute('aria-pressed',String(i===(land?0:1))));
    const leg=land?'M89 84 C141 48 94 21 63 79 Q42 116 48 181':returnLeg;
    routes.querySelector('.field').innerHTML='<svg viewBox="0 0 340 203" aria-hidden="true">'+base+
      track(sea,'ink')+track(leg,'hot')+txt(8,199,'发射场')+txt(241,199,'海上平台')+txt(98,100,'分离')+
      (land?txt(113,51,'返航点火，改变水平速度','hot')+vessel(48,181,0,false,'ink')+'<path d="M38 181H58" stroke="currentColor" stroke-width="3"/><path d="M72 52L68 67 82 59" fill="var(--hot)"/>':
        txt(124,48,'沿航向继续飞行','hot')+vessel(262,181,0,false,'ink')+'<path d="M177 68L190 75 175 77" fill="var(--hot)"/>')+'</svg>';
    routes.querySelector('.readout').textContent=land?'2023 年 5 月 21 日　·　Ax-2。一级折返，降落在卡纳维拉尔角 1 号着陆区。':'2025 年 11 月 20 日　·　星链 6-78。一级降落在大西洋上的 Just Read the Instructions 号。';
  }
  buttons[0].onclick=()=>route(true);
  buttons[1].onclick=()=>route(false);
  route(false);

  const lab=document.getElementById('lander');
  const [thrust,start,again]=lab.querySelectorAll('button');
  const [height,speed,fuel]=lab.querySelectorAll('b');
  const status=lab.querySelector('[role=status]');
  const hint=status.textContent;
  let h,v,power,held,last,timer,running;
  function display(){
    height.textContent=h.toFixed(1);
    speed.textContent=v.toFixed(1);
    fuel.textContent=Math.ceil(power)+'%';
    lab.querySelector('#pod').setAttribute('transform','translate(165 '+(196-168*Math.min(95,h)/90)+')');
    lab.querySelector('#flame').setAttribute('opacity',held&&power>0&&running?1:0);
    thrust.setAttribute('aria-pressed',String(held&&running));
  }
  function initial(){
    cancelAnimationFrame(timer);
    running=held=false;
    h=90; v=0; power=100;
    status.textContent=hint;
    start.textContent='开始下落';
    display();
  }
  function pause(){
    if(!running)return;
    cancelAnimationFrame(timer);
    running=held=false;
    start.textContent='继续';
    status.textContent='已暂停。负速度表示向上运动。';
    display();
  }
  function update(now){
    if(!running)return;
    const dt=Math.max(0,Math.min(.05,(now-last)/1000));
    last=now;
    const burn=held?Math.min(dt,power/18):0;
    power=Math.max(0,power-18*burn);
    const before=v;
    v+=5*dt-15*burn;
    h-=(before+v)*dt/2;
    if(h<=0||h>95){
      running=held=false;
      if(h<=0){
        h=0;
        status.textContent=(v<=3?'平稳着陆！':'接地太快了，下次试试稍早减速。')+' 接地速度 '+v.toFixed(1)+'，剩余能量 '+Math.ceil(power)+'%。';
      }else status.textContent='飞出了练习区。试试先让它下落一段，再给推力。';
      start.textContent='再试一次';
    }else timer=requestAnimationFrame(update);
    display();
  }
  function begin(){
    if(running)return;
    if(h<=0||h>95)initial();
    running=true;
    last=performance.now();
    start.textContent='暂停';
    status.textContent='负速度表示正在上升。松开推进键可以节省能量。';
    timer=requestAnimationFrame(update);
  }
  start.onclick=()=>running?pause():begin();
  again.onclick=initial;
  thrust.onpointerdown=e=>{
    if(e.button!==0)return;
    thrust.setPointerCapture(e.pointerId);
    begin();held=true;
  };
  thrust.onpointerup=thrust.onpointercancel=thrust.onlostpointercapture=()=>{held=false};
  thrust.onkeydown=e=>{
    if(e.code==='Space'||e.code==='Enter'){
      e.preventDefault();
      if(!e.repeat){begin();held=true}
    }
  };
  thrust.onkeyup=thrust.onblur=()=>{held=false};
  window.addEventListener('blur',()=>{pause();stop()});
  document.addEventListener('visibilitychange',()=>{if(document.hidden){pause();stop()}});
  initial();
})();
