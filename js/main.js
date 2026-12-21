  function showPane(name){
    document.querySelectorAll('.tab').forEach(t=>t.classList.toggle('on',t.dataset.pane===name));
    document.querySelectorAll('.pane').forEach(p=>p.classList.toggle('on',p.id==='pane-'+name));
  }
  document.querySelectorAll('.tab').forEach(t=>t.addEventListener('click',()=>showPane(t.dataset.pane)));
  document.querySelectorAll('[data-tab]').forEach(a=>a.addEventListener('click',()=>showPane(a.dataset.tab)));
  document.querySelectorAll('nav a').forEach(a=>a.addEventListener('click',()=>document.querySelector('nav').classList.remove('open')));

  function toast(msg){
    const el=document.getElementById('toast');el.textContent=msg;el.classList.add('show');
    clearTimeout(el._t);el._t=setTimeout(()=>el.classList.remove('show'),2600);
  }

  // Rolling banner
  (function(){
    const hero=document.querySelector('.hero'), slides=[...hero.querySelectorAll('.slide')], dots=[...hero.querySelectorAll('.dot')];
    const DUR=6000; let i=0, timer, paused=false;
    function go(n){
      slides[i].classList.remove('on'); dots[i].classList.remove('on');
      i=(n+slides.length)%slides.length;
      slides[i].classList.add('on');
      const d=dots[i]; d.classList.add('on'); const bar=d.firstElementChild; bar.style.animation='none'; bar.offsetWidth; bar.style.animation='';
      document.getElementById('cur').textContent=String(i+1).padStart(2,'0');
      restart();
    }
    function restart(){clearTimeout(timer); if(!paused) timer=setTimeout(()=>go(i+1),DUR);}
    hero.querySelector('.next').onclick=()=>go(i+1);
    hero.querySelector('.prev').onclick=()=>go(i-1);
    dots.forEach((d,n)=>d.onclick=()=>go(n));
    const pp=hero.querySelector('.pp');
    pp.onclick=()=>{paused=!paused;hero.classList.toggle('paused',paused);pp.textContent=paused?'▶':'❚❚';pp.setAttribute('aria-label',paused?'재생':'일시정지');paused?clearTimeout(timer):go(i);};
    let x0=null; hero.addEventListener('touchstart',e=>x0=e.touches[0].clientX,{passive:true});
    hero.addEventListener('touchend',e=>{if(x0===null)return;const dx=e.changedTouches[0].clientX-x0;if(Math.abs(dx)>50)go(i+(dx<0?1:-1));x0=null;});
    restart();
  })();

  // Sub page routing for 회사소개
  function enterSub(tab){document.body.classList.add('subpage');showPane(tab);window.scrollTo(0,0);}
  function exitSub(){document.body.classList.remove('subpage');}
  document.addEventListener('click',e=>{
    const a=e.target.closest('a[href^="#"]'); if(!a) return;
    if(a.dataset.tab){e.preventDefault();enterSub(a.dataset.tab);history.replaceState(null,'','#about');}
    else if(document.body.classList.contains('subpage')){exitSub();}
  });
  document.querySelector('.logo').addEventListener('click',exitSub);
  if(location.hash==='#about') enterSub('vision');
