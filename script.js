
const ids=['corpName','profession','shareholderName','address','license','county','processAddress','incorporator','incAddress'];

function updateSummary(){
let s='';
ids.forEach(id=>{
 const el=document.getElementById(id);
 s += `<p><strong>${id}</strong>: ${el.value}</p>`;
});
document.getElementById('summary').innerHTML=s;
}

function saveData(){
 const data={};
 ids.forEach(id=>data[id]=document.getElementById(id).value);
 localStorage.setItem('pcForm',JSON.stringify(data));
 alert('Saved in browser');
}

window.onload=()=>{
 const saved=localStorage.getItem('pcForm');
 if(saved){
   const data=JSON.parse(saved);
   ids.forEach(id=>{if(data[id]) document.getElementById(id).value=data[id];});
 }
 ids.forEach(id=>document.getElementById(id).addEventListener('input',updateSummary));
 updateSummary();
}
