const form=document.querySelector('form');
const alltask=document.querySelector('#alltask');
const input=document.querySelector('input');

form.addEventListener('submit',(e)=>{
    e.preventDefault();
   const text=input.value.trim();
   if(text==""){
    return;
   }
//   creating parent div
   const parent=document.createElement('div');
    parent.style.background='aqua';
    parent.style.marginBottom='10px';

   //creating div which so content of task inside div is span div
   const tasks=document.createElement('span');
   tasks.textContent=text;
   tasks.style.margin='20px';

   
   //creating a delete button 
   const deletebutton=document.createElement('button');
   deletebutton.textContent='DELETE';
      deletebutton.style.marginRight='10px';
      deletebutton.style.background='red';
  

   //creating a done button 
    const donebutton=document.createElement('button');
    donebutton.textContent='DONE';
     donebutton.style.marginRight='10px';
     donebutton.style.background='green';
    
    parent.append(tasks,donebutton,deletebutton);
    alltask.append(parent);
    deletebutton.addEventListener('click',()=>{
        parent.remove();
    })
    donebutton.addEventListener('click',()=>{
       tasks.style.textDecoration='line-through';
       tasks.style.color='white';
    })

})