/* Farias Advogados · interações e animações */
(function(){
  var reduce = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* ---------- navbar: sombra ao rolar + menu mobile ---------- */
  (function(){
    var bar = document.querySelector('.topbar');
    if(bar){
      var onScroll = function(){ bar.classList.toggle('scrolled', window.scrollY > 8); };
      window.addEventListener('scroll', onScroll, {passive:true});
      onScroll();
    }
    var hamb = document.querySelector('.hamb'), menu = document.querySelector('.menu');
    if(hamb && menu){
      hamb.addEventListener('click', function(){ menu.classList.toggle('open'); });
      menu.addEventListener('click', function(e){ if(e.target.tagName === 'A') menu.classList.remove('open'); });
    }
  })();

  /* ---------- reveal on scroll ---------- */
  var els = document.querySelectorAll('.reveal');
  if(!('IntersectionObserver' in window) || reduce){
    els.forEach(function(e){e.classList.add('in');});
  } else {
    var io = new IntersectionObserver(function(en){en.forEach(function(x){if(x.isIntersecting){x.target.classList.add('in');io.unobserve(x.target);}});},{threshold:.12});
    els.forEach(function(e){io.observe(e);});
  }

  /* ---------- hero: rede de conexões (canvas) ---------- */
  (function(){
    var c=document.getElementById('mesh'); if(!c) return;
    var ctx=c.getContext('2d'), W=0,H=0,DPR=Math.min(window.devicePixelRatio||1,2), nodes=[], raf=0, t=0;
    function size(){ var r=c.parentElement.getBoundingClientRect(); W=Math.max(1,r.width); H=Math.max(1,r.height); c.width=W*DPR; c.height=H*DPR; ctx.setTransform(DPR,0,0,DPR,0,0); }
    function build(){ nodes=[]; var n=Math.max(28, Math.min(58, Math.floor(W/24))); for(var i=0;i<n;i++){ nodes.push({x:Math.random()*W,y:Math.random()*H,vx:(Math.random()-.5)*.28,vy:(Math.random()-.5)*.28,r:1.3+Math.random()*1.9,pulse:Math.random()<.16}); } }
    function frame(){
      ctx.clearRect(0,0,W,H);
      for(var i=0;i<nodes.length;i++){ var a=nodes[i]; a.x+=a.vx; a.y+=a.vy; if(a.x<0||a.x>W)a.vx*=-1; if(a.y<0||a.y>H)a.vy*=-1;
        for(var j=i+1;j<nodes.length;j++){ var b=nodes[j],dx=a.x-b.x,dy=a.y-b.y,d=Math.sqrt(dx*dx+dy*dy);
          if(d<150){ ctx.strokeStyle='rgba(0,138,66,'+(0.15*(1-d/150)).toFixed(3)+')'; ctx.lineWidth=1; ctx.beginPath(); ctx.moveTo(a.x,a.y); ctx.lineTo(b.x,b.y); ctx.stroke(); } } }
      for(var k=0;k<nodes.length;k++){ var p=nodes[k]; ctx.fillStyle=p.pulse?'rgba(126,216,72,0.55)':'rgba(0,138,66,0.32)'; ctx.beginPath(); ctx.arc(p.x,p.y,p.r,0,6.283); ctx.fill(); }
      t+=0.0016; var sy=((t%1)*1.4-0.2)*H;
      var g=ctx.createLinearGradient(0,sy-64,0,sy+64); g.addColorStop(0,'rgba(126,216,72,0)'); g.addColorStop(.5,'rgba(126,216,72,0.07)'); g.addColorStop(1,'rgba(126,216,72,0)');
      ctx.fillStyle=g; ctx.fillRect(0,sy-64,W,128);
      raf=requestAnimationFrame(frame);
    }
    function start(){ size(); build(); cancelAnimationFrame(raf); if(!reduce){ frame(); } }
    window.addEventListener('resize', function(){ size(); build(); });
    setTimeout(start,60);
  })();

  /* ---------- chat ao vivo + fluxo de demanda ---------- */
  (function(){
    var stream=document.getElementById('stream'), typing=document.getElementById('typing'),
        steps=[].slice.call(document.querySelectorAll('.fstep')), dnum=document.getElementById('dnum');
    if(!stream) return;

    var convo=[
      {flow:0},
      {who:'them', text:'Pessoal, vou fechar com um fornecedor novo aqui na empresa. O contrato que ele mandou está ok?'},
      {flow:1},
      {who:'us', text:'Manda o contrato aqui que a gente revisa antes de você assinar.'},
      {who:'them', text:'Acabei de enviar o arquivo.'},
      {flow:2, num:'0428'},
      {who:'us', text:'Recebido. Vou olhar multas, prazos e garantias, que costumam ficar desequilibrados.'},
      {flow:3},
      {who:'us', text:'Perfeito. Te retorno revisado até amanhã, com os pontos de atenção destacados.'},
      {who:'them', text:'Ok, muito obrigado! Fico no aguardo do contato de vocês.'},
      {flow:4}
    ];

    function sleep(ms){return new Promise(function(r){setTimeout(r,ms);});}
    function clearMsgs(){ [].slice.call(stream.querySelectorAll('.bubble')).forEach(function(b){b.remove();}); }
    function resetFlow(){ steps.forEach(function(s){s.classList.remove('active','done');}); dnum.textContent='nº 0428'; }
    function setFlow(i,num){
      if(num){ dnum.textContent='nº '+num; dnum.classList.add('flash'); setTimeout(function(){dnum.classList.remove('flash');},600); }
      steps.forEach(function(s){
        var idx=+s.getAttribute('data-i');
        s.classList.remove('active');
        if(idx<i) s.classList.add('done');
        else if(idx===i){ s.classList.add('active'); }
      });
    }
    function addBubble(who,text){
      var d=document.createElement('div');
      d.className='bubble '+who; d.textContent=text;
      stream.insertBefore(d, typing);
      void d.offsetWidth; d.classList.add('show');
      stream.scrollTop=stream.scrollHeight;
    }

    if(reduce){
      convo.forEach(function(s){ if(s.who) addBubble(s.who,s.text); });
      setFlow(4); steps.forEach(function(s){s.classList.add('done');}); dnum.textContent='nº 0428';
      return;
    }

    async function play(){
      while(true){
        clearMsgs(); resetFlow(); await sleep(380);
        for(var i=0;i<convo.length;i++){
          var s=convo[i];
          if(s.flow!==undefined){ setFlow(s.flow,s.num); await sleep(430); continue; }
          if(s.who==='us'){ typing.classList.add('show'); stream.scrollTop=stream.scrollHeight; await sleep(640); typing.classList.remove('show'); }
          else { await sleep(300); }
          addBubble(s.who,s.text);
          await sleep(s.who==='us'?640:520);
        }
        steps.forEach(function(x){x.classList.add('done');x.classList.remove('active');});
        await sleep(2400);
      }
    }
    var started=false;
    var obs=new IntersectionObserver(function(en){
      en.forEach(function(x){ if(x.isIntersecting && !started){ started=true; play(); obs.disconnect(); } });
    },{threshold:.25});
    obs.observe(stream.closest('section'));
  })();

  /* ---------- como começa: sequência viva ---------- */
  (function(){
    var flow=document.querySelector('.stepflow'); if(!flow) return;
    function sleep(ms){return new Promise(function(r){setTimeout(r,ms);});}
    var line=document.createElement('span'); line.className='sfline'; flow.appendChild(line);
    var sfs=[].slice.call(flow.querySelectorAll('.sf'));
    sfs.forEach(function(sf){
      var n=sf.querySelector('.num'); var t=n.textContent.trim();
      n.innerHTML='<span class="lbl">'+t+'</span><span class="chk"><svg viewBox="0 0 24 24" fill="none" stroke="#fff" stroke-width="3.4" stroke-linecap="round" stroke-linejoin="round"><polyline points="20 6 9 17 4 12"/></svg></span>';
    });
    var seg=78/(sfs.length-1);
    if(reduce){ sfs.forEach(function(s){s.classList.add('done');}); line.style.width='78%'; return; }
    function reset(){ sfs.forEach(function(s){s.classList.remove('active','done');}); line.style.width='0%'; }
    async function run(){
      while(true){
        reset(); await sleep(650);
        for(var i=0;i<sfs.length;i++){
          sfs[i].classList.add('active');
          line.style.width=(seg*i)+'%';
          await sleep(1050);
          sfs[i].classList.remove('active'); sfs[i].classList.add('done');
        }
        line.style.width='78%';
        await sleep(2500);
      }
    }
    var started=false;
    var obs=new IntersectionObserver(function(en){en.forEach(function(x){ if(x.isIntersecting&&!started){started=true;run();obs.disconnect();}});},{threshold:.3});
    obs.observe(flow.closest('section'));
  })();

  /* ---------- painel jurídico: monitor ao vivo ---------- */
  (function(){
    var panel=document.querySelector('.alertpanel'); if(!panel) return;
    function sleep(ms){return new Promise(function(r){setTimeout(r,ms);});}
    var rows=[].slice.call(panel.querySelectorAll('.ap-row'));
    rows.forEach(function(r){ var sc=document.createElement('span'); sc.className='ap-scan'; r.insertBefore(sc,r.firstChild); });
    if(reduce){ rows.forEach(function(r){r.classList.add('resolved');}); return; }
    function reset(){ rows.forEach(function(r){r.classList.remove('scanning','resolved');}); }
    async function run(){
      while(true){
        reset(); await sleep(750);
        for(var i=0;i<rows.length;i++){
          rows[i].classList.add('scanning'); await sleep(900);
          rows[i].classList.remove('scanning'); rows[i].classList.add('resolved'); await sleep(540);
        }
        await sleep(2700);
      }
    }
    var started=false;
    var obs=new IntersectionObserver(function(en){en.forEach(function(x){ if(x.isIntersecting&&!started){started=true;run();obs.disconnect();}});},{threshold:.3});
    obs.observe(panel.closest('section'));
  })();

  /* ---------- formulário de contato → WhatsApp ---------- */
  (function(){
    var form=document.getElementById('contact-form'); if(!form) return;
    form.addEventListener('submit', function(e){
      e.preventDefault();
      var nome=(form.querySelector('[name=nome]')||{}).value||'';
      var empresa=(form.querySelector('[name=empresa]')||{}).value||'';
      var msg=(form.querySelector('[name=mensagem]')||{}).value||'';
      var texto='Olá! Meu nome é '+nome+(empresa?(', da empresa '+empresa):'')+'. '+msg;
      var url='https://wa.me/5549999114514?text='+encodeURIComponent(texto);
      window.open(url,'_blank','noopener');
    });
  })();
})();
