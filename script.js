/* Navbar scroll effect */

window.addEventListener("scroll", function(){

let navbar = document.getElementById("navbar");

if(window.scrollY > 50){
navbar.classList.add("scrolled");
}
else{
navbar.classList.remove("scrolled");
}

});


/* Mobile menu */

function toggleMenu(){

document.getElementById("menu").classList.toggle("show");

}