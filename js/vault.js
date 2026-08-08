const button = document.getElementById("enterVault");


if(button){


button.addEventListener("click",()=>{


document.body.classList.add("vault-open");



window.scrollTo({

top:

document.getElementById("vault").offsetTop,

behavior:"smooth"

});



});


}