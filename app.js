(function(){
var ic = {
 vac:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="3" y="7" width="18" height="13" rx="2"/><path d="M9 7V5a2 2 0 0 1 2-2h2a2 2 0 0 1 2 2v2"/></svg>',
 short:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M4 6h16M4 12h10M4 18h6"/></svg>',
 docs:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M7 3h7l5 5v13H7z"/><path d="M14 3v5h5"/></svg>'
};
function dot(c,t){ return '<span class="dot '+c+'">'+t+'</span>'; }
function who(ini,name,sub,best){ return '<div class="who"><div class="av">'+ini+'</div><div><b>'+name+(best?'<span class="best">Best match</span>':'')+'</b><small>'+sub+'</small></div></div>'; }
function sc(n){ return '<span class="sc'+(n>=85?' hi':'')+'">'+n+'</span>'; }
var H =
'<div class="mw">'+
'<div class="sb"><div class="sb-logo"><span>M</span>Muster</div>'+
 '<button data-t="vac">'+ic.vac+'Vacancies<em>4</em></button>'+
 '<button data-t="short" class="on">'+ic.short+'Shortlists</button>'+
 '<button data-t="docs">'+ic.docs+'Documents<em>30</em></button>'+
 '<div class="sb-foot"><b>Demo agency</b>Crew manager</div></div>'+
'<div class="main">'+

'<div class="view on" id="v-short"><div class="vh"><div><div class="crumb">Shortlist · joining 15 Jan</div><h3>2nd Engineer, oil/chemical tanker</h3></div><div class="abtn">Send to principal</div></div>'+
'<div class="nums"><div><b>38</b><span>applied on WhatsApp</span></div><div><b>9</b><span>meet every requirement</span></div><div><b>4 min</b><span>average screening time</span></div></div>'+
'<div class="tw"><table class="mt"><tr><th>Applicant</th><th>Tanker sea time</th><th>Documents</th><th>Can join</th><th class="n">Match</th></tr>'+
'<tr class="r"><td>'+who('RN','R. Nair','Kochi',1)+'</td><td>31 months</td><td>'+dot('','All valid')+'</td><td>10 Jan</td><td class="n">'+sc(96)+'</td></tr>'+
'<tr class="r"><td>'+who('AF','A. Fernandes','Goa')+'</td><td>26 months</td><td>'+dot('a','DCE expires in 41 days')+'</td><td>15 Jan</td><td class="n">'+sc(88)+'</td></tr>'+
'<tr class="r"><td>'+who('SY','S. Yadav','Mumbai')+'</td><td>19 months</td><td>'+dot('a','No US visa')+'</td><td>12 Jan</td><td class="n">'+sc(74)+'</td></tr>'+
'<tr class="r"><td>'+who('MK','M. Khan','Kolkata')+'</td><td>8 months</td><td>'+dot('r','DCE not held')+'</td><td>Now</td><td class="n">'+sc(52)+'</td></tr>'+
'<tr class="r"><td>'+who('PD','P. Das','Chennai')+'</td><td>None</td><td>'+dot('r','COC Class IV only')+'</td><td>Now</td><td class="n">'+sc(21)+'</td></tr>'+
'</table></div><p class="note">Sample data, invented for this preview.</p></div>'+

'<div class="view" id="v-docs"><div class="vh"><div><div class="crumb">Seafarer pool · checked daily</div><h3>Documents expiring</h3></div><div class="abtn">Send reminders</div></div>'+
'<div class="nums"><div><b>412</b><span>seafarers in pool</span></div><div><b>7</b><span>expired</span></div><div><b>23</b><span>expiring in 60 days</span></div></div>'+
'<div class="tw"><table class="mt"><tr><th>Seafarer</th><th>Document</th><th>Expires</th><th>Reminder</th></tr>'+
'<tr class="r"><td>'+who('KR','K. Reddy','Oiler')+'</td><td>STCW refresher</td><td>'+dot('r','Expired 11 Dec')+'</td><td>Sent twice on WhatsApp</td></tr>'+
'<tr class="r"><td>'+who('VP','V. Pillai','Chief Officer')+'</td><td>Medical fitness</td><td>'+dot('r','In 4 days')+'</td><td>Sent, he replied</td></tr>'+
'<tr class="r"><td>'+who('AF','A. Fernandes','2nd Engineer')+'</td><td>DCE (Oil)</td><td>'+dot('a','In 41 days')+'</td><td>Sent on WhatsApp</td></tr>'+
'<tr class="r"><td>'+who('JD','J. D\'Souza','AB')+'</td><td>Passport</td><td>'+dot('a','In 52 days')+'</td><td>Scheduled</td></tr>'+
'</table></div><p class="note">Sample data.</p></div>'+

'<div class="view" id="v-vac"><div class="vh"><div><div class="crumb">This week</div><h3>Open vacancies</h3></div><div class="abtn">New vacancy</div></div>'+
'<div class="nums"><div><b>4</b><span>open vacancies</span></div><div><b>184</b><span>applicants screened</span></div><div><b>47</b><span>qualified</span></div></div>'+
'<div class="tw"><table class="mt"><tr><th>Vacancy</th><th>Joining</th><th class="n">Applied</th><th class="n">Qualified</th><th style="padding-left:28px">Stage</th></tr>'+
'<tr class="r"><td>'+who('2E','2nd Engineer','Oil/chemical tanker')+'</td><td>15 Jan</td><td class="n">38</td><td class="n">9</td><td style="padding-left:28px">'+dot('','Shortlist sent')+'</td></tr>'+
'<tr class="r"><td>'+who('AB','AB, 3 positions','Bulk carrier')+'</td><td>22 Jan</td><td class="n">117</td><td class="n">31</td><td style="padding-left:28px">'+dot('','Screening')+'</td></tr>'+
'<tr class="r"><td>'+who('CK','Chief Cook','Container')+'</td><td>02 Feb</td><td class="n">24</td><td class="n">6</td><td style="padding-left:28px">'+dot('','Screening')+'</td></tr>'+
'<tr class="r"><td>'+who('MA','Master','LPG carrier')+'</td><td>10 Feb</td><td class="n">5</td><td class="n">1</td><td style="padding-left:28px">'+dot('r','Too few qualified')+'</td></tr>'+
'</table></div><p class="note">Sample data.</p></div>'+
'</div></div>';

var root;
function show(t){ if(!root) return;
  root.querySelectorAll('.view').forEach(function(v){ v.classList.remove('on'); });
  var v = root.querySelector('#v-'+t); void v.offsetWidth; v.classList.add('on');
  root.querySelectorAll('.sb button').forEach(function(b){ b.classList.toggle('on', b.dataset.t === t); }); }
window.MusterApp = { mount:function(el, onNav){ root = el; el.innerHTML = H;
    el.querySelectorAll('.sb button').forEach(function(b){ b.addEventListener('click', function(){ show(b.dataset.t); if(onNav) onNav(b.dataset.t); }); }); }, show:show };

var S = [
 ['','Hello, this is the crew desk. Which rank are you applying for?'],
 ['me','2nd Engineer'],
 ['','Which vessel types have you sailed on, and for how long?'],
 ['me','Oil/chemical tanker, 26 months'],
 ['','Please send a photo of your CDC, COC and DCE.'],
 ['me file','CDC.jpg'],['me file','COC.pdf'],['me file','DCE.jpg'],
 ['read','<span class="ok">CDC valid to Mar 2031</span><span class="ok">COC Class II valid</span><span class="wr">DCE expires in 41 days</span>'],
 ['','Do you hold a valid US C1/D visa?'],
 ['me','Yes, till 2029'],
 ['','When can you join?'],
 ['me','15 Jan'],
 ['','Thank you. Your profile is now with our crew manager.']
];
var PH = '<div class="ph"><div class="ph-s"><div class="ph-h"><div class="pa">C</div><div><b>Crew Desk</b><small>Demo agency</small></div></div><div class="ph-c"></div></div></div>';
window.MusterChat = { mount:function(el){ el.innerHTML = PH; return el.querySelector('.ph-c'); },
  play:function(c, gap, loop, onStep){ var t; (function run(){ c.innerHTML = ''; var i = 0;
    (function next(){ if(i >= S.length){ if(loop) t = setTimeout(run, 6000); return; }
      var d = document.createElement('div'); d.className = 'bm ' + S[i][0]; d.innerHTML = S[i][1]; c.appendChild(d);
      while(c.scrollHeight > c.clientHeight + 2 && c.firstChild) c.removeChild(c.firstChild);
      if(onStep) onStep(i); i++; t = setTimeout(next, gap); })(); })(); } };
})();
