const toogleOn = document.querySelector('#toogleOn'); 
const toogleOff = document.querySelector('#toogleOff'); 
const prixMonths = document.querySelectorAll('.prixMonth'); 
const prixYears = document.querySelectorAll('.prixYear'); 

toogleOn.addEventListener('click', ()=>{
  toogleOn.style.display='none';
  toogleOff.style.display='block';
  prixMonths.forEach( month =>{
    month.style.display='none';
  })
  prixYears.forEach( year =>{
    year.style.display='block';
  })
})
toogleOff.addEventListener('click', ()=>{
  toogleOn.style.display='block';
  toogleOff.style.display='none';
  prixMonths.forEach( month =>{
    month.style.display='block';
  })
  prixYears.forEach( year =>{
    year.style.display='none';
  })

})