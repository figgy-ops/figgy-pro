const baseline=[['Event registration','Needs review','Keyboard focus disappears after closing the registration dialog.'],['Volunteer portal','In progress','Form errors need to be announced to screen readers.'],['Training catalog','Reviewed','Keyboard navigation and visible focus checked.'],['Sites directory','Needs review','Test navigation at 200% zoom.'],['Contract library','Reviewed','Search and document controls tested with keyboard.']];
let data=baseline.map(x=>x.slice());
const filter=document.querySelector('#filter'),results=document.querySelector('#results'),count=document.querySelector('#count');
function show(prefix='',openName=''){
  const matches=data.filter(([,status])=>!filter.value||filter.value===status);
  count.textContent=prefix+matches.length+' applications shown.';
  results.replaceChildren(...matches.map(row=>{
    const [title,status,issue]=row;
    const li=document.createElement('li'),d=document.createElement('details'),s=document.createElement('summary'),p=document.createElement('p'),label=document.createElement('label'),sel=document.createElement('select');
    d.open=title===openName;s.textContent=title+' · '+status;p.textContent=issue;
    label.className='statusedit';label.append('Review status ',sel);sel.setAttribute('aria-label','Review status for '+title);
    for(const state of ['Needs review','In progress','Reviewed'])sel.add(new Option(state,state,state===status,state===status));
    sel.onchange=()=>{const value=sel.value;row[1]=value;show(title+' marked '+value.toLowerCase()+'. ',title);const next=[...results.querySelectorAll('select')].find(x=>x.getAttribute('aria-label')==='Review status for '+title);(next||filter).focus();};
    d.append(s,p,label);li.append(d);return li;
  }));
}
filter.onchange=()=>show();document.querySelector('#reset').onclick=()=>{data=baseline.map(x=>x.slice());filter.value='';show('Sample data reset. ');};
document.querySelector('#print').onclick=()=>window.print();show();
