(() => {
  const elements = document.getElementById('elements');
  if (!elements) return;
  const rows = [
    ['Sc','钪',22,'铝钪合金中的添加元素'],['Y','钇',33,'稳定氧化锆晶体结构'],
    ['La','镧',30,'光学玻璃和储氢合金'],['Ce','铈',60,'玻璃抛光粉和汽车尾气催化材料'],
    ['Pr','镨',8.2,'与钕共同制备永磁合金'],['Nd','钕',28,'钕铁硼磁体和固体激光器'],
    ['Pm','钷',null,'特定同位素用于微型核电源研究'],['Sm','钐',6,'耐高温的钐钴永磁体'],
    ['Eu','铕',1.2,'红色荧光材料'],['Gd','钆',5.4,'某些磁共振成像用的螯合物'],
    ['Tb','铽',0.9,'绿色荧光材料和高性能磁体'],['Dy','镝',3,'提高磁体抵抗高温退磁的能力'],
    ['Ho','钬',1.2,'掺钬激光晶体'],['Er','铒',2.8,'光纤通信放大器'],
    ['Tm','铥',0.5,'掺铥光纤激光器'],['Yb','镱',3.4,'光纤激光器'],
    ['Lu','镥',0.5,'正电子发射断层扫描仪中的闪烁晶体']
  ];
  const number = i => i===0 ? 21 : i===1 ? 39 : i+55;
  const mark = (el,i) => el.querySelectorAll('button').forEach((b,j)=>b.setAttribute('aria-pressed',String(i===j)));
  const bar = (name,value,label,accent=false) =>
    '<div class="barline">'+name+'<b>'+label+'</b></div><div class="track"><i style="width:'+value+'%;background:var(--'+(accent?'hot':'ink')+')"></i></div>';
  const pick = i => {
    const [symbol,name,ppm,use] = rows[i];
    mark(elements,i);
    elements.querySelector('.readout').innerHTML = '<b>'+name+' '+symbol+' · '+number(i)+'</b>　'+use+
      (ppm===null ? '<br>没有可比丰度数据。' : bar(name,ppm/60*100,ppm+' ppm')+bar(i===5?'镨（对照）':'钕（对照）',(i===5?8.2:28)/60*100,(i===5?8.2:28)+' ppm',true));
  };
  rows.forEach(([symbol,name],i)=>{
    const b = document.createElement('button');
    b.type='button';
    b.innerHTML=symbol+'<span>'+number(i)+' '+name+'</span>';
    b.onclick=()=>pick(i);
    elements.querySelector('.elgrid').append(b);
  });
  pick(5);

  const rack = document.getElementById('contraction');
  const radii = [116,114.3,112.6,110.9,109.3,107.9,106.6,105.3,104,102.7,101.5,100.4,99.4,98.5,97.7];
  const x = i=>30+21*i, y=r=>13+(118-r)*5;
  const slide = rack.querySelector('input');
  function radius(){
    const i=+slide.value, [symbol,name]=rows[i+2];
    const grid=[95,100,105,110,115].map(r=>
      '<path d="M25 '+y(r)+'h305" stroke="var(--line)"/><text x="1" y="'+(y(r)+3)+'">'+r+'</text>').join('');
    const points=radii.map((r,k)=>'<circle cx="'+x(k)+'" cy="'+y(r)+'" r="'+(i===k?5:2.7)+'" fill="var(--'+(i===k?'hot':'ink')+')"/><text x="'+x(k)+'" y="144" text-anchor="middle">'+rows[k+2][0]+'</text>').join('');
    rack.querySelector('.plot').innerHTML='<svg viewBox="0 0 340 151" font-size="9.5" fill="currentColor" aria-hidden="true">'+grid+
      '<polyline stroke="var(--ink)" fill="none" points="'+radii.map((r,j)=>x(j)+','+y(r)).join(' ')+'"/>'+points+'</svg>';
    const msg=name+' '+symbol+'³⁺　'+radii[i].toFixed(1)+' 皮米　·　4f 电子 '+i+' 个';
    slide.setAttribute('aria-valuetext',msg);
    rack.querySelector('.readout').innerHTML='<b>'+msg+'</b><div class="cells" aria-hidden="true">'+radii.slice(1).map((_,k)=>'<i class="'+(k<i?'full':'')+'"></i>').join('')+'</div>';
  }
  slide.oninput=radius;
  radius();

  const sep=document.getElementById('separate');
  const [steps,keep]=sep.querySelectorAll('input');
  function split(){
    const n=+steps.value, k=+keep.value;
    const a=100*0.8**n,b=100*(k/100)**n;
    const outputs=sep.querySelectorAll('output');
    outputs[0].textContent=n+' 次';
    outputs[1].textContent=k+'%';
    const amount=v=>v<.01?'不足 0.01 份':v.toFixed(2)+' 份';
    sep.querySelector('.plot').innerHTML=bar('甲剩余',a,amount(a))+bar('乙剩余',b,amount(b),true);
    const purity=100*a/(a+b);
    sep.querySelector('.readout').textContent='甲的纯度 '+(purity>=99.95?'超过 99.9':purity.toFixed(1))+'%　·　甲的回收率 '+a.toFixed(1)+'%';
  }
  steps.oninput=keep.oninput=split;
  split();

  const magnet=document.getElementById('domains');
  const captions=['各个方向大体抵消。','强场向右，两种材料都趋于沿场排列。','撤场后，软磁材料更易重新调整，硬磁材料仍保留明显的磁化。','相同的反向弱场已让上排多数区域反转，下排仍大多朝右。','反向场足够强时，两种材料都可以改变磁化方向。'];
  function field(i){
    mark(magnet,i);
    const angles=[[0,90,180,270],[0],[0,90,180,0,270,180,0,0],[180,180,180,90,180,180,270,180],[180]];
    const hard=[angles[0],[0],[0,0,0,0,0,0,90,0],[0,0,0,180,0,0,0,0],[180]];
    const bands=[angles[i],hard[i]].map((arr,j)=>{
      let shapes='';
      for(let k=0;k<16;k++){
        const cx=65+k%8*35,cy=20+Math.floor(k/8)*29+j*74;
        shapes+='<g transform="translate('+cx+' '+cy+') rotate('+arr[k%arr.length]+')"><rect x="-13" y="-13" width="26" height="26" fill="currentColor" opacity=".06"/><path d="M-9 0H8L2 -6M8 0L2 6" fill="none" stroke-width="2" stroke="var(--'+(j?'hot':'ink')+')"/></g>';
      }
      return '<text x="4" y="'+(39+j*74)+'">'+(j?'硬磁':'软磁')+'</text>'+shapes;
    });
    magnet.querySelector('.plot').innerHTML='<svg viewBox="0 0 332 144" font-size="13" fill="currentColor" aria-hidden="true">'+bands.join('')+'</svg>';
    magnet.querySelector('.readout').textContent=captions[i];
  }
  magnet.querySelectorAll('button').forEach((b,i)=>b.onclick=()=>field(i));
  field(2);
})();
