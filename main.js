(function(){
  var reduceMotion=window.matchMedia&&matchMedia('(prefers-reduced-motion: reduce)').matches;
  var hasIO='IntersectionObserver' in window;

  /* ---------- ticker ---------- */
  var items=[
    ["BTC","68,420","up","+2.14%"],["ETH","3,580","up","+1.07%"],["SOL","172.4","down","-0.83%"],
    ["loss","0.0241","up","↓ conv"],["acc","94.7%","up","+0.6"],["IHSG","7,210","down","-0.42%"],
    ["GPU","M1 Pro","up","ready"],["lr","3e-4","up","stable"],["epoch","128/200","up","run"]
  ];
  var track=document.getElementById('tkr');
  var SETS=6; /* 3 sets per half so translateX(-50%) lands exactly on a seam */
  var btcEls=[],solEls=[];

  function build(){
    var one=items.map(function(i){
      return '<span class="tk"><b>'+i[0]+'</b><span class="v">'+i[1]+'</span><span class="'+i[2]+'">'+i[3]+'</span></span>';
    }).join('');
    var html='';
    for(var k=0;k<SETS;k++) html+=one;
    track.innerHTML=html;
    btcEls=[];solEls=[];
    for(var j=0;j<SETS;j++){
      btcEls.push(track.children[j*items.length].children[1]);
      solEls.push(track.children[j*items.length+2]);
    }
  }

  /* update the few live values in place — no DOM rebuild, no layout of 54 nodes */
  function tick(){
    var t=items[2];
    t[1]=(170+Math.random()*6).toFixed(1);
    t[2]=Math.random()>.5?'up':'down';
    t[3]=(t[2]==='up'?'+':'-')+(Math.random()*1.2).toFixed(2)+'%';
    var btc=(68000+Math.random()*900|0).toLocaleString('en-US');
    items[0][1]=btc;
    for(var k=0;k<SETS;k++){
      btcEls[k].textContent=btc;
      var s=solEls[k];
      s.children[1].textContent=t[1];
      s.children[2].className=t[2];
      s.children[2].textContent=t[3];
    }
  }

  var timer=null,tickerVisible=true,paused=false;
  function setTimer(){
    var want=!document.hidden&&tickerVisible&&!paused&&!reduceMotion;
    if(want&&!timer) timer=setInterval(tick,2600);
    else if(!want&&timer){ clearInterval(timer); timer=null; }
  }

  if(track){
    build();
    var tickerEl=track.parentElement;
    document.addEventListener('visibilitychange',setTimer);
    if(hasIO){
      new IntersectionObserver(function(es){
        tickerVisible=es[0].isIntersecting; setTimer();
      }).observe(tickerEl);
    }
    var btn=document.getElementById('tkp');
    if(btn){
      btn.addEventListener('click',function(){
        paused=!paused;
        tickerEl.classList.toggle('paused',paused);
        btn.setAttribute('aria-pressed',String(paused));
        btn.setAttribute('aria-label',paused?'Resume ticker':'Pause ticker');
        btn.textContent=paused?'▶':'⏸';
        setTimer();
      });
    }
    setTimer();
  }

  /* ---------- scroll reveal ---------- */
  if(hasIO){
    var io=new IntersectionObserver(function(es){
      es.forEach(function(e){ if(e.isIntersecting){ e.target.classList.add('in'); io.unobserve(e.target); } });
    },{threshold:.16});
    document.querySelectorAll('.rv,.rv-t,.card').forEach(function(el){ io.observe(el); });
  }

  /* ---------- pointer-tracked specular light on glass cards ---------- */
  if(window.matchMedia&&matchMedia('(hover: hover)').matches){
    document.querySelectorAll('.card').forEach(function(c){
      var raf=null;
      c.addEventListener('pointermove',function(e){
        if(raf) return;
        raf=requestAnimationFrame(function(){
          raf=null;
          var r=c.getBoundingClientRect();
          c.style.setProperty('--mx',(e.clientX-r.left)+'px');
          c.style.setProperty('--my',(e.clientY-r.top)+'px');
        });
      });
    });
  }

  /* ---------- nav scroll progress ---------- */
  var prg=document.getElementById('prg');
  if(prg){
    var praf=null;
    var onScroll=function(){
      if(praf) return;
      praf=requestAnimationFrame(function(){
        praf=null;
        var h=document.documentElement;
        var max=h.scrollHeight-h.clientHeight;
        prg.style.transform='scaleX('+(max>0?(window.scrollY||h.scrollTop)/max:0)+')';
      });
    };
    addEventListener('scroll',onScroll,{passive:true});
    onScroll();
  }
})();
