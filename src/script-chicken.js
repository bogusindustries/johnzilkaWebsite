import "./style.css"

const mainContent = document.querySelector(".mainContent")
mainContent.style.display = "block"

// Buttons
const hamburgerButton = document.getElementById("hamburgerButton")
hamburgerButton.addEventListener("click", () => {
    const menu = document.querySelector(".mobileButtonsListDiv")
    menu.classList.toggle("open")
})

// Home Buttons
const homeButton = document.getElementById("homeButton")
homeButton.addEventListener("click", () => {
    window.location.href="./"
})

const homeButtonMobile = document.getElementById("homeButtonMobile")
homeButtonMobile.addEventListener("click", () => {
    window.location.href="./"
})

// Animation Buttons
const animationButton = document.getElementById("animationButton")
animationButton.addEventListener("click", () =>{
    window.location.href = "portfolio-gallery.html"
})

const animationButtonMobile = document.getElementById("animationButtonMobile")
animationButtonMobile.addEventListener("click", () =>{
    window.location.href = "portfolio-gallery.html"
})

// Photography Buttons
const photographyButton = document.getElementById("photographyButton")
photographyButton.addEventListener("click", () => {
    window.location.href="photography.html"
})

const photographyButtonMobile = document.getElementById("photographyButtonMobile")
photographyButtonMobile.addEventListener("click", () => {
    window.location.href="photography.html"
})

// Blog Button
const blogButton = document.getElementById("blogButton")
blogButton.addEventListener("click", () => {
    window.location.href="blog.html"
})

const blogButtonMobile = document.getElementById("blogButtonMobile")
blogButtonMobile.addEventListener("click", () => {
    window.location.href="blog.html"
})

// Contact Buttons
const contactButton = document.getElementById("contactButton")
contactButton.addEventListener("click", () => {
    window.location.href="contact.html"
})

const contactButtonMobile = document.getElementById("contactButtonMobile")
contactButtonMobile.addEventListener("click", () => {
    window.location.href="contact.html"
})

// About Buttons
const aboutButton = document.getElementById("aboutButton")
aboutButton.addEventListener("click", () =>{
    window.location.href="about.html"
})

const aboutButtonMobile = document.getElementById("aboutButtonMobile")
aboutButtonMobile.addEventListener("click", () =>{
    window.location.href="about.html"
})