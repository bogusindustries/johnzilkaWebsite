import "./style.css"

document.getElementById("hamburgerButton").addEventListener("click", function(){
    console.log("clicked hamburger")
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

document.getElementById("contactButton").addEventListener("click", function(){
    window.location.href="/contact.html"
})

document.getElementById("blogButtonMobile").addEventListener("click", function(){
    window.location.href="/blog.html"
})

document.getElementById("aboutButton").addEventListener("click", function(){
    window.location.href="/about.html"
})
document.getElementById("aboutButtonMobile").addEventListener("click", function(){
    window.location.href="/about.html"
})

document.getElementById("petButton").addEventListener("click", function(){
    window.location.href="/photography.html#petSection"
})

document.getElementById("peopleButton").addEventListener("click", function(){
    window.location.href="/photography.html#peopleSection"
})
document.getElementById("productButton").addEventListener("click", function(){
    window.location.href="/photography.html#productSection"
})

document.getElementById("miscButton").addEventListener("click", function(){
    window.location.href="/photography.html#miscSection"
})

// scroll gallery controls

const galleryImageScroller = document.getElementById('galleryImageScroller')
const petImageScroller = document.getElementById('petImageScroller')
const peopleImageScroller = document.getElementById('peopleImageScroller')
const productImageScroller = document.getElementById('productImageScroller')
const miscImageScroller = document.getElementById('miscImageScroller')
// Gallery
if(galleryImageScroller != null){
    const scrollImage = galleryImageScroller.querySelector('img')
    const scrollImageWidth = scrollImage.offsetWidth
    const gap = 10
    const scrollAmount = scrollImageWidth + gap
    const scrollLeftButton = document.getElementById('galleryScrollLeftButton')
    const scrollRightButton = document.getElementById('galleryScrollRightButton')

    scrollLeftButton.addEventListener('click', () => {
        galleryImageScroller.scrollLeft -= scrollAmount;
        updateGalleryScrollButtons();
    })

    scrollRightButton.addEventListener('click', () => {
        galleryImageScroller.scrollLeft += scrollAmount;
        updateGalleryScrollButtons();
    })
    
    function updateGalleryScrollButtons(){
        const maxScrollLeft = galleryImageScroller.scrollWidth - galleryImageScroller.clientWidth
        scrollLeftButton.disabled = galleryImageScroller.scrollLeft <=0
        scrollRightButton.disabled = galleryImageScroller.scrollLeft >= maxScrollLeft
       
    }

    updateGalleryScrollButtons()
    galleryImageScroller.addEventListener('scroll', updateGalleryScrollButtons)
}

// Pets
if(petImageScroller != null){
    const scrollImage = petImageScroller.querySelector('img')
    const scrollImageWidth = scrollImage.offsetWidth
    const gap = 10
    const scrollAmount = scrollImageWidth + gap
    const scrollLeftButton = document.getElementById('petScrollLeftButton')
    const scrollRightButton = document.getElementById('petScrollRightButton')

    scrollLeftButton.addEventListener('click', () => {
        petImageScroller.scrollLeft -= scrollAmount;
        updatePetScrollButtons();
    })

    scrollRightButton.addEventListener('click', () => {
        petImageScroller.scrollLeft += scrollAmount;
        updatePetScrollButtons();
    })
    
    function updatePetScrollButtons(){
        const maxScrollLeft = petImageScroller.scrollWidth - petImageScroller.clientWidth
        scrollLeftButton.disabled = petImageScroller.scrollLeft <=0
        scrollRightButton.disabled = petImageScroller.scrollLeft >= maxScrollLeft
    }

    updatePetScrollButtons()
    petImageScroller.addEventListener('scroll', updatePetScrollButtons)
}
if(peopleImageScroller != null){
    const scrollImage = peopleImageScroller.querySelector('img')
    const scrollImageWidth = scrollImage.offsetWidth
    const gap = 10
    const scrollAmount = scrollImageWidth + gap
    const scrollLeftButton = document.getElementById("peopleScrollLeftButton")
    const scrollRightButton = document.getElementById("peopleScrollRightButton")

    scrollLeftButton.addEventListener('click', () => {
        peopleImageScroller.scrollLeft -= scrollAmount;
        updatePeopleScrollButtons();
    })

    scrollRightButton.addEventListener('click', () => {
        peopleImageScroller.scrollLeft += scrollAmount;
        updatePeopleScrollButtons();
    })
    
    function updatePeopleScrollButtons(){
        const maxScrollLeft = peopleImageScroller.scrollWidth - peopleImageScroller.clientWidth
        scrollLeftButton.disabled = peopleImageScroller.scrollLeft <=0
        scrollRightButton.disabled = peopleImageScroller.scrollLeft >= maxScrollLeft
    }

    updatePeopleScrollButtons()
    peopleImageScroller.addEventListener('scroll', updatePeopleScrollButtons)
}

if(productImageScroller != null){
    const scrollImage = productImageScroller.querySelector('img')
    const scrollImageWidth = scrollImage.offsetWidth
    const gap = 10
    const scrollAmount = scrollImageWidth + gap
    const scrollLeftButton = document.getElementById("productScrollLeftButton")
    const scrollRightButton = document.getElementById("productScrollRightButton")

    scrollLeftButton.addEventListener('click', () => {
        productImageScroller.scrollLeft -= scrollAmount;
        updateProductScrollButtons();
    })

    scrollRightButton.addEventListener('click', () => {
        productImageScroller.scrollLeft += scrollAmount;
        updateProductScrollButtons();
    })
    
    function updateProductScrollButtons(){
        const maxScrollLeft = productImageScroller.scrollWidth - productImageScroller.clientWidth
        scrollLeftButton.disabled = productImageScroller.scrollLeft <=0
        scrollRightButton.disabled = productImageScroller.scrollLeft >= maxScrollLeft
    }

    updateProductScrollButtons()
    productImageScroller.addEventListener('scroll', updateProductScrollButtons)
}
//Interactive
if(miscImageScroller != null){
    const scrollImage = miscImageScroller.querySelector('img')
    const scrollImageWidth = scrollImage.offsetWidth
    const gap = 10
    const scrollAmount = scrollImageWidth + gap
    const scrollLeftButton = document.getElementById("miscScrollLeftButton")
    const scrollRightButton = document.getElementById("miscScrollRightButton")

    scrollLeftButton.addEventListener('click', () => {
        miscImageScroller.scrollLeft -= scrollAmount;
        updateMiscScrollButtons();
    })

    scrollRightButton.addEventListener('click', () => {
        miscImageScroller.scrollLeft += scrollAmount;
        updateMiscScrollButtons();
    })
    
    function updateMiscScrollButtons(){
        const maxScrollLeft = miscImageScroller.scrollWidth - miscImageScroller.clientWidth
        scrollLeftButton.disabled = miscImageScroller.scrollLeft <=0
        scrollRightButton.disabled = miscImageScroller.scrollLeft >= maxScrollLeft
    }

    updateMiscScrollButtons()
    miscImageScroller.addEventListener('scroll', updateMiscScrollButtons)
}


