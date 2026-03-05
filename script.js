let body=document.body;
let button=document.querySelector('.background-button');
 let bodybgcolororangered="True";
 function changebgcolor(){
   body.style.backgroundColor=orangered==="True"?"orangered":"white";
   bodybgcolororangered=!bodybgcolororangered;
    }
    button.addEventListener('click',changebgcolor());