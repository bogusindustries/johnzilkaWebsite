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

// Social buttons
document.getElementById("emailButton").addEventListener("click", function() {
    window.location.href = "mailto:johnzilka@gmail.com?subject=Nice%20Website&body=Hey!%20I'd%20like%20to%20know%20more%20about...";
})

document.getElementById("youtubeMediaButton").addEventListener("click", function(){
    window.open("https://youtube.com/bogusindustries", "_blank", "noopener,noreferrer");
})

document.getElementById("linkedinButton").addEventListener("click", function(){
    window.open("https://www.linkedin.com/in/therealjz/", "_blank", "noopener,noreferrer");
})

document.getElementById("mediaInstagramButton").addEventListener("click", function(){
    window.open("https://instagram.com/bogusindustries", "_blank", "noopener,noreferrer");
})

document.getElementById("photographyInstagramButton").addEventListener("click", function(){
    window.open("https://instagram.com/johnzilkaphotography", "_blank", "noopener,noreferrer");
})

document.getElementById("personalInstagramButton").addEventListener("click", function(){
    window.open("https://instagram.com/johnzilka", "_blank", "noopener,noreferrer");
})