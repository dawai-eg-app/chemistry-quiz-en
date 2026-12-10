/* Essay mode for the English chemistry app — same shape as the Arabic app:
   the essay questions live inside the main app, at the top of the menu. */
(function(){
  var ESSA=function(){return (typeof ESS!=="undefined"&&ESS)?ESS:[]};
  FLAGWHY.essay="A model answer written by Noor from the ministry book. There is no printed official key for the essay questions, so review it with the teacher if anything looks doubtful.";
  var st=document.createElement("style");
  st.textContent=".essbox{margin:6px 0 18px;border-bottom:2px dashed #5a1578;padding-bottom:14px}"+
    ".essbox h2{margin:.2em 0}"+
    ".ans{background:#eef7ee;border:2px solid #2a7a2a;border-radius:10px;padding:10px 14px;margin:10px 0;white-space:pre-wrap;font-size:18px}"+
    ".esscard{background:#fff;border-radius:10px;padding:10px 14px;margin:10px 0;border:1px solid #cdd}"+
    ".kind{display:inline-block;background:#5a1578;color:#fff;border-radius:20px;padding:2px 14px;font-size:15px;margin:0 0 8px}"+
    ".essstem{font-size:20px;font-weight:700;margin:.3em 0;white-space:pre-wrap}";
  document.head.appendChild(st);
  var E={ch:0,k:"all",fl:0,qs:null,i:0,sh:false};
  var CHL=[[0,"All chapters"],[1,"Chapter 1: Transition elements"],[2,"Chapter 2: Chemical analysis"],[3,"Chapter 3: Chemical equilibrium"],[4,"Chapter 4: Electrochemistry"],[5,"Chapter 5: Organic chemistry"]];
  var CHN=["","Chapter 1","Chapter 2","Chapter 3","Chapter 4","Chapter 5"];
  function kinds(){var out=[["all","All types"]];ESSA().forEach(function(q){var has=out.filter(function(x){return x[0]==q.kind}).length;if(!has)out.push([q.kind,q.kind])});return out}
  function ePool(){return ESSA().filter(function(x){return (E.ch==0||x.ch==E.ch)&&(E.k=="all"||x.kind==E.k)&&(!E.fl||x.flag)})}
  function essayHome(){
    var n=ePool().length;
    var h='<h1>Essay questions</h1><p>'+ar(ESSA().length)+' essay questions with a model answer each, taken from the end-of-chapter review in the ministry book.</p>'+
      '<label>Chapter'+sel("ech",CHL,E.ch)+'</label><label>Question type'+sel("ek",kinds(),E.k)+'</label>'+
      '<label>Review'+sel("ef",[[0,"All questions"],[1,"\u26a0\ufe0f Flagged for review only"]],E.fl)+'</label>'+
      (n?'<p>Available: '+ar(n)+' questions</p>':'<p class="warn">No questions match these choices.</p>')+
      '<button class="btn" id="ego"'+(n?'':' disabled')+'>Start</button><button class="btn sec" id="ehm">Back to the menu</button>'+
      '<div class="note">The model answers are Noor\'s own, written from the ministry book. They are not taken from an official printed key for the essay questions. Any question marked \u26a0\ufe0f should be reviewed with the teacher.</div>';
    document.getElementById("app").innerHTML=h;window.scrollTo(0,0);
    ["ech","ek","ef"].forEach(function(k){document.getElementById(k).onchange=function(e){
      if(k=="ech")E.ch=Number(e.target.value);else if(k=="ef")E.fl=Number(e.target.value);else E.k=e.target.value;
      essayHome()}});
    document.getElementById("ego").onclick=function(){E.qs=shuffle(ePool());E.i=0;E.sh=false;essayCard()};
    document.getElementById("ehm").onclick=home;
  }
  function essayCard(){
    if(E.i>=E.qs.length)return essayDone();
    var q=E.qs[E.i];
    var h='<p class="src">Question '+ar(E.i+1)+' of '+ar(E.qs.length)+' | '+CHN[q.ch]+' | '+esc(q.src)+'</p>'+
      (q.flag?'<div class="flag">\u26a0\ufe0f Review with the teacher: '+FLAGWHY.essay+'</div>':'')+
      '<div class="bar"><div style="width:'+(E.i/E.qs.length*100)+'%"></div></div>'+
      '<div class="esscard"><span class="kind">'+esc(q.kind)+'</span><p class="essstem">'+rich(q.stem)+'</p></div>';
    if(q.img!=null&&window.IMGS&&IMGS[q.img])h+='<img class="qfig" src="'+IMGS[q.img]+'" alt="Question figure">';
    if(E.sh)h+='<div class="ans"><b>Model answer:</b>\n'+rich(q.ans)+'</div><button class="btn" id="enx">'+(E.i+1>=E.qs.length?"Finished":"Next question")+'</button>';
    else h+='<button class="btn" id="esh">Show the model answer</button>';
    h+='<button class="btn sec" id="ebk">Back to the list</button>';
    document.getElementById("app").innerHTML=h;window.scrollTo(0,0);
    if(E.sh)document.getElementById("enx").onclick=function(){E.i++;E.sh=false;essayCard()};
    else document.getElementById("esh").onclick=function(){E.sh=true;essayCard()};
    document.getElementById("ebk").onclick=essayHome;
  }
  function essayDone(){
    document.getElementById("app").innerHTML='<h1>You have finished these essay questions</h1><p>You reviewed '+ar(E.qs.length)+' questions. You can go back and pick another chapter.</p><button class="btn" id="ed">Back to the list</button>';
    document.getElementById("ed").onclick=essayHome;
  }
  var _home=home;
  home=function(){
    _home();
    var app=document.getElementById("app");
    var box=document.createElement("div");box.className="essbox";
    box.innerHTML='<h2>Essay questions</h2><p>'+ar(ESSA().length)+' essay questions with a model answer each: give reasons, what happens when, compare and match, write the equations, classify, problems. Chapter by chapter.</p><button class="btn" id="eopen">Open the essay questions</button>';
    var anchor=app.querySelector("label");
    if(anchor)app.insertBefore(box,anchor);else app.insertBefore(box,app.firstChild);
    document.getElementById("eopen").onclick=essayHome;
  };
  home();
})();
