const resources={ 'Facilities':['Site opening checklist','Visitor services orientation','Field safety briefing'], IT:['Account setup and MFA','Help desk shadowing','Equipment checkout'], Marketing:['Editorial calendar','Image permissions','Web publishing orientation']};
const division=document.querySelector('#division'),list=document.querySelector('#resources'),log=document.querySelector('#submissions'),receipt=document.querySelector('#receipt'),hours=document.querySelector('#hours');
function draw(){list.replaceChildren(...resources[division.value].map(text=>{const li=document.createElement('li');li.textContent=text;return li;}));}
let n=0;
division.onchange=draw;
document.querySelector('#timeform').onsubmit=e=>{e.preventDefault();const li=document.createElement('li');li.textContent='TS-'+(++n)+' · '+division.value+' · '+hours.value+' hours';log.append(li);receipt.textContent='Saved in this preview: '+li.textContent+'.';};
draw();
