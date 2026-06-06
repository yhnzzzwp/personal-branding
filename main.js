(function(){
  var items=[
    ["BTC","68,420","up","+2.14%"],["ETH","3,580","up","+1.07%"],["SOL","172.4","down","-0.83%"],
    ["loss","0.0241","up","↓ conv"],["acc","94.7%","up","+0.6"],["IHSG","7,210","down","-0.42%"],
    ["GPU","M1 Pro","up","ready"],["lr","3e-4","up","stable"],["epoch","128/200","up","run"]
  ];
  var track=document.getElementById('tkr');

  function render(){
    var html=items.map(function(i){
      return '<span class="tk"><b>'+i[0]+'</b><span class="v">'+i[1]+'</span><span class="'+i[2]+'">'+i[3]+'</span></span>';
    }).join('');
    track.innerHTML=html+html;
  }
  render();

  var io=new IntersectionObserver(function(es){
    es.forEach(function(e){ if(e.isIntersecting){ e.target.classList.add('in'); io.unobserve(e.target); } });
  },{threshold:.16});
  document.querySelectorAll('.rv,.card').forEach(function(el){ io.observe(el); });

  document.querySelectorAll('.card').forEach(function(c){
    c.addEventListener('pointermove',function(e){
      var r=c.getBoundingClientRect();
      c.style.setProperty('--mx',(e.clientX-r.left)+'px');
      c.style.setProperty('--my',(e.clientY-r.top)+'px');
    });
  });

  function tick(){
    var t=items[2], v=(170+Math.random()*6).toFixed(1);
    t[1]=v; t[2]=Math.random()>.5?'up':'down'; t[3]=(t[2]==='up'?'+':'-')+(Math.random()*1.2).toFixed(2)+'%';
    items[0][1]=(68000+Math.random()*900|0).toLocaleString();
    render();
  }

  var timer=setInterval(tick,2600);
  document.addEventListener('visibilitychange',function(){
    if(document.hidden){ clearInterval(timer); timer=null; }
    else if(!timer){ timer=setInterval(tick,2600); }
  });
})();
