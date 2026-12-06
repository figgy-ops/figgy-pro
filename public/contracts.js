const records=[
 ['Exhibits maintenance','Facilities','Vendor-shared','Renewal: March 2027 · Annual exhibit inspection'],
 ['Outdoor signage','Facilities','Internal','Renewal: October 2027 · Sign fabrication and installation'],
 ['Help desk platform','IT','Internal','Renewal: June 2027 · Service desk license'],
 ['Laptop recycling','IT','Vendor-shared','Renewal: February 2027 · Equipment pickup'],
 ['Records storage','Operations','Internal','Renewal: August 2027 · Off-site storage'],
 ['Document scanning','Operations','Vendor-shared','Renewal: May 2027 · Digitization pilot']
];
const search=document.querySelector('#search'),division=document.querySelector('#division'),role=document.querySelector('#role'),list=document.querySelector('#results'),count=document.querySelector('#count');
function show(){
 const matches=records.filter(([title,part,access,detail])=>(!division.value||division.value===part)&&(role.value==='Site member'||access==='Vendor-shared')&&[title,part,detail].join(' ').toLowerCase().includes(search.value.trim().toLowerCase()));
 count.textContent=matches.length+' contract'+(matches.length===1?'':'s')+' visible'+(matches.length?'':'. Try a different search or division.');
 list.replaceChildren(...matches.map(([title,part,access,detail])=>{
  const item=document.createElement('li'),d=document.createElement('details'),s=document.createElement('summary'),p=document.createElement('p');
  s.textContent=title+' · '+part;p.textContent=access+' · '+detail;d.append(s,p);item.append(d);return item;
 }));
}
search.addEventListener('input',show);division.addEventListener('change',show);role.addEventListener('change',show);show();
