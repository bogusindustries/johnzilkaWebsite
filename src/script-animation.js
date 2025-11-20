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

document.getElementById("riggingButton").addEventListener("click", function(){
    console.log("rigging button")
})


// scroll gallery controls

const scroller = document.querySelector('.imageScrollerH')
const animationScroller = document.querySelector('.imageScrollerSingleH')
const simulationScroller = document.querySelector('.imageScrollerSimulation')
const interactiveScroller = document.querySelector('.imageScrollerInteractive')

if(scroller != null){
    const scrollImage = scroller.querySelector('img')
    const scrollImageWidth = scrollImage.offsetWidth
    const gap = 10
    const scrollAmount = scrollImageWidth + gap
    const scrollLeftButton = document.querySelector('.scrollLeft')
    const scrollRightButton = document.querySelector('.scrollRight')

    scrollLeftButton.addEventListener('click', () => {
        scroller.scrollLeft -= scrollAmount;
        updateScrollButtons();
    })

    scrollRightButton.addEventListener('click', () => {
        scroller.scrollLeft += scrollAmount;
        updateScrollButtons();
    })
    
    function updateScrollButtons(){
        const maxScrollLeft = scroller.scrollWidth - scroller.clientWidth
        scrollLeftButton.disabled = scroller.scrollLeft <=0
        scrollRightButton.disabled = scroller.scrollLeft >= maxScrollLeft
    }

    updateScrollButtons()
    scroller.addEventListener('scroll', updateScrollButtons)
}
if(animationScroller != null){
    const scrollImage = animationScroller.querySelector('img')
    const scrollImageWidth = scrollImage.offsetWidth
    const gap = 10
    const scrollAmount = scrollImageWidth + gap
    //const scrollLeftButton = document.querySelector('.scrollLeft')
    const scrollLeftButton = document.getElementById("animationScrollLeftButton")
    const scrollRightButton = document.getElementById("animationScrollRightButton")

    scrollLeftButton.addEventListener('click', () => {
        animationScroller.scrollLeft -= scrollAmount;
        updateAnimationScrollButtons();
    })

    scrollRightButton.addEventListener('click', () => {
        animationScroller.scrollLeft += scrollAmount;
        updateAnimationScrollButtons();
    })
    
    function updateAnimationScrollButtons(){
        const maxScrollLeft = animationScroller.scrollWidth - animationScroller.clientWidth
        scrollLeftButton.disabled = animationScroller.scrollLeft <=0
        scrollRightButton.disabled = animationScroller.scrollLeft >= maxScrollLeft
    }

    updateAnimationScrollButtons()
    animationScroller.addEventListener('scroll', updateAnimationScrollButtons)
}

if(simulationScroller != null){
    const scrollImage = simulationScroller.querySelector('img')
    const scrollImageWidth = scrollImage.offsetWidth
    const gap = 10
    const scrollAmount = scrollImageWidth + gap
    //const scrollLeftButton = document.querySelector('.scrollLeft')
    const scrollLeftButton = document.getElementById("simulationScrollLeftButton")
    const scrollRightButton = document.getElementById("simulationScrollRightButton")

    scrollLeftButton.addEventListener('click', () => {
        simulationScroller.scrollLeft -= scrollAmount;
        updateSimulationScrollButtons();
    })

    scrollRightButton.addEventListener('click', () => {
        simulationScroller.scrollLeft += scrollAmount;
        updateSimulationScrollButtons();
    })
    
    function updateSimulationScrollButtons(){
        const maxScrollLeft = simulationScroller.scrollWidth - simulationScroller.clientWidth
        scrollLeftButton.disabled = simulationScroller.scrollLeft <= 0
        scrollRightButton.disabled = simulationScroller.scrollLeft >= maxScrollLeft
    }

    updateSimulationScrollButtons()
    simulationScroller.addEventListener('scroll', updateSimulationScrollButtons)
}
//Interactive
if(interactiveScroller != null){
    const scrollImage = interactiveScroller.querySelector('img')
    const scrollImageWidth = scrollImage.offsetWidth
    const gap = 10
    const scrollAmount = scrollImageWidth + gap
    const scrollLeftButton = document.getElementById("interactiveScrollLeftButton")
    const scrollRightButton = document.getElementById("interactiveScrollRightButton")

    scrollLeftButton.addEventListener('click', () => {
        interactiveScroller.scrollLeft -= scrollAmount;
        updateInteractiveScrollButtons();
    })

    scrollRightButton.addEventListener('click', () => {
        interactiveScroller.scrollLeft += scrollAmount;
        updateInteractiveScrollButtons();
    })
    
    function updateInteractiveScrollButtons(){
        const maxScrollLeft = interactiveScroller.scrollWidth - interactiveScroller.clientWidth
        scrollLeftButton.disabled = interactiveScroller.scrollLeft <=0
        scrollRightButton.disabled = interactiveScroller.scrollLeft >= maxScrollLeft
    }

    updateInteractiveScrollButtons()
    interactiveScroller.addEventListener('scroll', updateInteractiveScrollButtons)
}




