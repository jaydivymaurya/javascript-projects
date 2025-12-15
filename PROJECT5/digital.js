const  div=document.querySelector('div');
//this used to get  local time and date
//console.log(time.toLocaleTimeString());
  
  setInterval(()=>{
    const time=new Date();//it gives full infi about date 
    div.textContent=time.toLocaleTimeString();
  },1000)