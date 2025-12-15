const child=document.getElementById('child');
setInterval(()=>{
    const curr=Date.now();
const olympicdate=new Date(2028,6,14).getTime();
let lefttime=olympicdate-curr;
//console.log(lefttime);
const days=Math.floor(lefttime/(1000*60*60*24));
lefttime%=1000*60*60*24;
const hours=Math.floor(lefttime/(1000*60*60));
lefttime%=1000*60*60;
const minuts=Math.floor(lefttime/(1000*60));
lefttime%=1000*60;
const second=Math.floor(lefttime/(1000));
lefttime%=1000;
child.textContent=`${days} :Days ,${hours}:Hours, ${minuts}:Minut ,${second}:Seconds`;
},1000)