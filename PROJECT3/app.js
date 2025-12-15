const form=document.querySelector('form');

form.addEventListener('submit',(e)=>{
// it prevents from refreshing page 
    e.preventDefault();
  const boy=document.getElementById("boy");
  const girl=document.getElementById('girl');
const l1=boy.value.length;
const l2=girl.value.length;
const submit=Math.pow(l1+l2,6)%101;
document.getElementById('second').textContent=`RESULT:${submit}%`;


})
//reset the form by clicking  on clear button 
const clear=document.getElementById('clear');
clear.addEventListener('click',()=>{
  form.reset();
  document.getElementById('second').textContent="RESULT:";
})