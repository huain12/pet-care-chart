(function(){
var SMARTLINK='https://asiafilm.org/4/a94b6b0340372cd20a1033f086a19c17';
var PRESETS={
dog:'Morning feeding | 1 cup, 7 AM\nMorning walk | 20 minutes\nFresh water\nPlay / training | 15 minutes\nEvening feeding | 1 cup, 6 PM\nEvening walk\nBrush / grooming\nMedicine | as directed\nLast toilet break | before bed',
cat:'Morning feeding | 1/2 cup, 7 AM\nFresh water\nLitter box scoop\nPlay time | 10 minutes\nEvening feeding | 1/2 cup, 6 PM\nBrush / grooming\nMedicine | as directed\nLitter box scoop (evening)',
sitter:'Morning feeding | exact amount below\nFresh water\nMorning walk / play\nMedicine | exact dose & time\nLitter / cage clean\nEvening feeding\nEvening walk\nLock up & lights',
small:'Morning feeding\nFresh water\nHay / greens top-up\nSpot clean cage\nPlay / handling time\nEvening feeding\nFull cage clean | weekly'};
var THEMES={teal:['#0f766e','#f59e0b','#fff8ec'],coral:['#e4572e','#1d3557','#fff4ec'],forest:['#2e5b3e','#d9a441','#f4f1e4'],berry:['#8e2a5c','#f2b8c6','#fdf3f6'],sky:['#2277b3','#f6c453','#eef7fd']};
var DAYNAMES=['Mon','Tue','Wed','Thu','Fri','Sat','Sun'];
function parseTasks(text){return text.split('\n').map(function(l){l=l.trim();if(!l)return null;var p=l.split('|');return{name:p[0].trim(),detail:(p[1]||'').trim()};}).filter(Boolean).slice(0,12);}
function $(id){return document.getElementById(id);}
function state(){var days=[];document.querySelectorAll('#days input').forEach(function(c,i){if(c.checked)days.push(i);});
return{name:$('petName').value||'My Pet',type:$('petType').value,week:$('weekLabel').value,tasks:parseTasks($('tasks').value),days:days.length?days:[0,1,2,3,4,5,6],theme:$('theme').value,mark:$('mark').value,notes:$('notes').value,paper:$('paper').value};}
function drawPaw(x,cx,cy,s,color){x.fillStyle=color;x.beginPath();x.ellipse(cx,cy+4*s,9*s,7*s,0,0,7);x.fill();
[[-11,-4],[-4,-9],[4,-9],[11,-4]].forEach(function(o){x.beginPath();x.ellipse(cx+o[0]*s,cy+o[1]*s,3.4*s,4.4*s,0,0,7);x.fill();});}
function drawMark(x,style,cx,cy,s,color){x.strokeStyle=color;x.fillStyle=color;x.lineWidth=2;
if(style==='paw'){drawPaw(x,cx,cy,s*.85,color);return;}
if(style==='star'){x.beginPath();for(var i=0;i<10;i++){var r=i%2?6*s:13*s,a=-Math.PI/2+i*Math.PI/5;var px=cx+r*Math.cos(a),py=cy+r*Math.sin(a);i?x.lineTo(px,py):x.moveTo(px,py);}x.closePath();x.globalAlpha=.28;x.fill();x.globalAlpha=1;x.stroke();return;}
if(style==='circle'){x.beginPath();x.arc(cx,cy,12*s,0,7);x.stroke();return;}
x.strokeRect(cx-12*s,cy-12*s,24*s,24*s);}
function draw(){var s=state(),c=$('sheet'),x=c.getContext('2d'),t=THEMES[s.theme],W=c.width,H=c.height;
x.fillStyle=t[2];x.fillRect(0,0,W,H);
x.fillStyle=t[0];x.fillRect(0,0,W,118);x.fillStyle=t[1];x.fillRect(0,118,W,8);
drawPaw(x,64,58,2.1,'#ffffff');
x.fillStyle='#fff';x.textAlign='left';x.font='bold 44px Georgia,serif';
var title=s.name+"'s Care Chart";while(x.measureText(title).width>W-330&&parseInt(x.font)>24)x.font='bold '+(parseInt(x.font)-2)+'px Georgia,serif';
x.fillText(title,112,62);x.font='20px Verdana';x.globalAlpha=.92;
x.fillText((s.type==='other'?'Pet':s.type[0].toUpperCase()+s.type.slice(1))+'  ·  '+s.week,114,96);x.globalAlpha=1;
var left=44,top=158,taskW=372,gridW=W-left*2-taskW,colW=gridW/s.days.length;
var rows=Math.max(s.tasks.length,1),rowH=Math.min(56,(H-top-92)/rows);
x.font='bold 19px Verdana';x.fillStyle=t[0];x.textAlign='center';
s.days.forEach(function(d,i){x.fillText(DAYNAMES[d],left+taskW+colW*i+colW/2,top-14);});
s.tasks.forEach(function(task,r){var y=top+r*rowH;
x.fillStyle=r%2?'rgba(0,0,0,.045)':'rgba(255,255,255,.55)';x.fillRect(left,y,W-left*2,rowH-4);
x.fillStyle='#17352f';x.textAlign='left';x.font='bold 19px Verdana';
var nm=task.name;while(x.measureText(nm).width>taskW-18&&nm.length>4)nm=nm.slice(0,-2);
x.fillText(nm,left+12,y+rowH/2+(task.detail?-2:7));
if(task.detail){x.font='15px Verdana';x.fillStyle='#5b6f6a';x.fillText(task.detail,left+12,y+rowH/2+20);}
s.days.forEach(function(d,i){drawMark(x,s.mark,left+taskW+colW*i+colW/2,y+rowH/2,Math.min(1,rowH/52),t[0]);});});
x.fillStyle=t[0];x.font='bold 18px Verdana';x.textAlign='left';
x.fillText(s.notes||'',left,H-34);x.textAlign='right';x.font='15px Verdana';x.fillStyle='#5b6f6a';
x.fillText('PawWeek',W-left,H-34);
try{localStorage.setItem('pawweek_v1',JSON.stringify({name:s.name,type:s.type,week:s.week,tasks:$('tasks').value,theme:s.theme,mark:s.mark,notes:s.notes,paper:s.paper,days:s.days}));}catch(e){}
return s;}
function loadPreset(k){$('tasks').value=PRESETS[k]||PRESETS.dog;if(k==='dog'||k==='cat')$('petType').value=k;draw();}
function init(){var daysBox=$('days');DAYNAMES.forEach(function(d,i){var l=document.createElement('label');
l.innerHTML='<input type="checkbox" checked> '+d;daysBox.appendChild(l);});
var saved=null;try{saved=JSON.parse(localStorage.getItem('pawweek_v1')||'null');}catch(e){}
var q=new URLSearchParams(location.search).get('preset');
if(saved&&!q){$('petName').value=saved.name||'Buddy';$('petType').value=saved.type||'dog';$('weekLabel').value=saved.week||'This week';
$('tasks').value=saved.tasks||PRESETS.dog;$('theme').value=saved.theme||'teal';$('mark').value=saved.mark||'check';
$('notes').value=saved.notes||'';$('paper').value=saved.paper||'letter';
if(saved.days)document.querySelectorAll('#days input').forEach(function(c,i){c.checked=saved.days.indexOf(i)>-1;});}
else $('tasks').value=PRESETS[q]||PRESETS.dog;
if(q==='dog'||q==='cat')$('petType').value=q;
document.querySelectorAll('[data-preset]').forEach(function(b){b.onclick=function(){loadPreset(b.dataset.preset);};});
$('allDays').onclick=function(){setDays([0,1,2,3,4,5,6]);};
$('weekDays').onclick=function(){setDays([0,1,2,3,4]);};
$('weekEnd').onclick=function(){setDays([5,6]);};
['petName','petType','weekLabel','tasks','theme','mark','notes','paper'].forEach(function(id){$(id).addEventListener('input',draw);$(id).addEventListener('change',draw);});
daysBox.addEventListener('change',draw);
$('printBtn').onclick=printSheet;
$('pdfBtn').onclick=function(){gate(downloadPDF);};
$('pngBtn').onclick=function(){gate(downloadPNG);};
draw();}
function setDays(list){document.querySelectorAll('#days input').forEach(function(c,i){c.checked=list.indexOf(i)>-1;});draw();}
function printSheet(){draw();var img=$('sheet').toDataURL('image/png');var w=window.open('','_blank');
w.document.write('<title>Pet Care Chart</title><style>@page{size:landscape;margin:8mm}body{margin:0}img{width:100%}</style><img src="'+img+'" onload="window.print()">');w.document.close();}
function downloadPNG(){draw();var a=document.createElement('a');a.download='pet-care-chart.png';a.href=$('sheet').toDataURL('image/png');a.click();}
function downloadPDF(){var s=draw();var jsPDF=window.jspdf&&window.jspdf.jsPDF;if(!jsPDF){downloadPNG();return;}
var fmt=s.paper==='a4'?'a4':'letter';var doc=new jsPDF({orientation:'landscape',unit:'mm',format:fmt});
var w=doc.internal.pageSize.getWidth(),h=doc.internal.pageSize.getHeight();
doc.addImage($('sheet').toDataURL('image/png'),'PNG',6,6,w-12,h-12);doc.save('pet-care-chart.pdf');}
function gate(action){var m=document.createElement('div');m.className='modal';
m.innerHTML='<div class="modalBox"><h2>Your chart is ready</h2><p>Downloads are free. Step 1 opens one ad in a new tab — come back here and Step 2 activates your download.</p><button type="button" id="gateAd">Step 1: Open Ad &amp; Continue</button><button type="button" id="gateGo" disabled>Step 2: Download Now</button><br><button type="button" id="gateClose">Close</button></div>';
document.body.appendChild(m);
m.querySelector('#gateAd').onclick=function(){window.open(SMARTLINK,'_blank');m.querySelector('#gateGo').disabled=false;};
m.querySelector('#gateGo').onclick=function(){document.body.removeChild(m);action();};
m.querySelector('#gateClose').onclick=function(){document.body.removeChild(m);};}
if(typeof module!=='undefined'&&module.exports){module.exports={parseTasks:parseTasks,PRESETS:PRESETS,THEMES:THEMES};}
else if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',init);else init();
})();
