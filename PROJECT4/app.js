 const form=document.querySelector('form');

 form.addEventListener('submit',(e)=>{
        e.preventDefault();
    const number=document.getElementById('number');
     const amount=parseInt(number.value);
    
      let tax=0;
    if(amount<=1200000){
        tax=0;
    }
    else if(amount<=1600000){
        tax=(amount-1600000)*0.15;

    }
    else if(amount<=2000000){
        tax=(amount-2000000)*0.20+60000;
    }
    else if(amount<=2400000){
       tax=(amount-2400000)*0.25+60000+80000; 
    }
    
    else{
         tax=(amount-2400000)*0.30+60000+80000+100000;
    }
   const display=document.querySelector('h2');
    display.textContent=`Tax Amount :${tax}`;

        form.reset;
 })
  