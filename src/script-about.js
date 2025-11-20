import "./style.css"

document.getElementById("hamburgerButton").addEventListener("click", function(){
    const menu = document.querySelector(".mobileButtonsListDiv")
    menu.classList.toggle("open")
})

document.getElementById("homeButton").addEventListener("click", function(){
    window.location.href="/"
})

document.getElementById("homeButtonMobile").addEventListener("click", function(){
    window.location.href="/"
})

document.getElementById("animationButton").addEventListener("click", function(){
    window.location.href="/portfolio-gallery.html"
})

document.getElementById("animationButtonMobile").addEventListener("click", function(){
    window.location.href="/portfolio-gallery.html"
})

document.getElementById("photographyButton").addEventListener("click", function(){
    window.location.href="/photography.html"
})

document.getElementById("photographyButtonMobile").addEventListener("click", function(){
    window.location.href="/photography.html"
})

document.getElementById("blogButton").addEventListener("click", function(){
    window.location.href="/blog.html"
})

document.getElementById("blogButtonMobile").addEventListener("click", function(){
    window.location.href="/blog.html"
})

document.getElementById("contactButton").addEventListener("click", function(){
    window.location.href="/contact.html"
})

document.getElementById("contactButtonMobile").addEventListener("click", function(){
    window.location.href="/contact.html"
})

document.getElementById("aboutButton").addEventListener("click", function(){
    window.location.href="/about.html"
})

document.getElementById("aboutButtonMobile").addEventListener("click", function(){
    window.location.href="/about.html"
})



