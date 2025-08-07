// This class instantiates classes that create objects
// Holds objects or instantiates classes that create objects in the world

import * as THREE from 'three'
import Experience from '../Experience.js'
import Environment from "./Environment.js"
import Overlay from "./Overlay.js"
//import Assets from "./Assets.js"
import Sun from "./Sun.js"
import { 
    PlanetAnimation, MoonAnimationModeling, 
    MoonAnimationRigging, MoonAnimationAnimation,
    MoonAnimationSimulation 
} from "./PlanetAnimation.js"

import { 
    PlanetPhotography, MoonPhotographyPets,
    MoonPhotographyPeople, MoonPhotographyProducts,
    MoonPhotographyMisc
 } from "./PlanetPhotography.js"

 import {
    PlanetContact, MoonContactEmail,
    MoonContactYouTube, MoonContactInstagram,
    MoonContactLinkedIn
 } from "./PlanetContact.js"

import gsap from "gsap"

//import { overlay } from 'three/tsl'
//import Floor from "./Floor.js"
//import Fox from "./Fox.js"

export default class World{
    constructor(){
        //console.log("World Class")
        this.experience = new Experience()
        this.camera = this.experience.camera.instance
        this.orbitControls = this.experience.camera.controls
        //console.log("Orbit Controls", this.orbitControls)
        this.scene = this.experience.scene
        this.resources = this.experience.resources

        this.getLoadingText()

        // Subscribe to resourses ready event
        // Ready event is dispatched after all assets in sources.js are loaded
        this.resources.addEventListener("ready", () =>{
            //console.log("Resoures are ready in the World class")

            this.overlay = new Overlay()

            this.sun = new Sun()

            this.planetAnimation = new PlanetAnimation()
            this.moonAnimationModeling = new MoonAnimationModeling(this.planetAnimation)
            this.moonAnimationRigging = new MoonAnimationRigging(this.planetAnimation)
            this.moonAnimationAnimation = new MoonAnimationAnimation(this.planetAnimation)
            this.moonAnimationSimulation = new MoonAnimationSimulation(this.planetAnimation)
            
            this.planetPhotography = new PlanetPhotography()
            this.moonPhotographyPets = new MoonPhotographyPets(this.planetPhotography)
            this.moonPhotographyPeople = new MoonPhotographyPeople(this.planetPhotography)
            this.moonPhotographyProducts = new MoonPhotographyProducts(this.planetPhotography)
            this.moonPhotographyMisc = new MoonPhotographyMisc(this.planetPhotography)

            this.planetContact = new PlanetContact()
            this.moonContactEmail = new MoonContactEmail(this.planetContact)
            this.moonContactYouTube = new MoonContactYouTube(this.planetContact)
            this.moonContactInstagram = new MoonContactInstagram(this.planetContact)
            this.moonContactLinkedIn = new MoonContactLinkedIn(this.planetContact)


            this.environment = new Environment()
            //this.getDOMElements()
            // if(this.animationButton){
            //     this.animationButton.disabled = false
            // }

            // if(this.photographyButton){
            //     this.photographyButton.disabled = false
            // }
            // if(this.contactButton){
            //     this.contactButton.disabled = false
            // }

            // if(this.aboutButton){
            //     this.aboutButton.disabled = false
            // }
        })
    }

    update(){
        let percent = (this.resources.loaded / this.resources.toLoad) * 100
        let percentFixed = percent.toFixed(2)
        this.loadingText.innerHTML = `${percentFixed}%`
    }

    getLoadingText(){
        this.loadingText = document.querySelector(".loader--percent")
        // this.animationButton = document.getElementById("animationButton")
        // if(this.animationButton){
        //     this.animationButton.disabled = true
        // }
        
        // this.photographyButton = document.getElementById("photographyButton")
        // if(this.photographyButton){
        //     this.photographyButton.disabled = true
        // }

        // this.contactButton = document.getElementById("contactButton")
        // if(this.contactButton){
        //     this.contactButton.disabled = true
        // }

        // this.aboutButton = document.getElementById("aboutButton")
        // if(this.aboutButton){
        //     this.aboutButton.disabled = true
        // }
    }

    // getDOMElements(){
    //     console.log("getDOMElements in World.js")
    //     this.animationButton = document.getElementById("animationButton")
    //     this.photographyButton = document.getElementById("photographyButton")
    //     this.contactButton = document.getElementById("contactButton")
    //     this.aboutButton = document.getElementById("aboutButton")

    //     // if(!this.animationButton){
    //     //     console.log("error inside the get DOM elements method")
    //     //     return
    //     // }

    //     this.animationButton.addEventListener("click", () =>{
    //         if(!this.planetAnimation){
    //             console.log("Assets loading")
    //             return
    //         }
    //         this.clickAnimation(this.planetAnimation.planetGroup)
    //     })

    //     this.photographyButton.addEventListener("click", () =>{
    //         if(!this.planetPhotography){
    //             console.log("Assets loading")
    //             return
    //         }
    //         this.clickPhotography(this.planetPhotography.planetGroup)
    //     })

    //     this.contactButton.addEventListener("click", () =>{
    //         if(!this.planetContact){
    //             console.log("Assets loading")
    //             return
    //         }
    //         this.clickContact(this.planetContact.planetGroup)
    //     })

    //     this.aboutButton.addEventListener("click", () =>{
    //         if(!this.sun){
    //             console.log("Assets loading")
    //             return
    //         }
    //         this.clickAbout(this.sun.mesh)
    //     })

    // }

    // clickAnimation(targetObject){
    //     this.clickSection("animationDiv", targetObject, -20, 3, 30, -8)
    // }

    // clickPhotography(targetObject){
    //     this.clickSection("photographyDiv", targetObject, 0, 6, 40, -10)
    // }

    // clickContact(targetObject){
    //     this.clickSection("contactDiv", targetObject, 0, -3, 20, -3)
    // }

    // clickAbout(targetObject){
    //     this.clickSection("aboutDiv", targetObject, 3, 3, 10, 0)
    // }

    // hideAllSections(){
    //     const sections = ["animationDiv","photographyDiv","aboutDiv","contactDiv"]
    //     sections.forEach(sectionId =>{
    //         const element = document.getElementById(sectionId)
    //         element.style.animation="fadeOut 1s ease 0s 1 forwards"
    //         element.addEventListener("animationend", function(event){
    //             if(event.animationName ==="fadeOut"){
    //                 element.style.visibility="hidden"
    //             }
    //         }, {once: true})
    //     })
    // }

    // clickSection(sectionId, targetObject, posOffsetX, posOffsetY, posOffsetZ, rotOffsetY){
    //     this.hideAllSections()
    //     if(!targetObject || !targetObject.position){
    //         console.log("no target or position in clickSelection")
    //         return
    //     }

    //     gsap.to(this.camera.position, {
    //         x: targetObject.position.x + posOffsetX,
    //         y: targetObject.position.y + posOffsetY,
    //         z: targetObject.position.z + posOffsetZ,
    //         duration: 5,
    //         ease: "power2.inOut",
    //         onComplete: () =>{
    //             document.getElementById(sectionId).style.visibility = "visible"
    //             document.getElementById(sectionId).style.animation="fadeIn 1s ease 0s 1 forwards"
    //             //console.log("click selection complete")
    //         }
    //     })

    //     gsap.to(this.orbitControls.target,{
    //         x: targetObject.position.x + rotOffsetY,
    //         y: targetObject.position.y,
    //         z: targetObject.position.z,
    //         duration: 4,
    //         ease: "power2.inOut",
    //         onUpdate: ()=>{
    //             this.orbitControls.update()
    //         }
    //     })
    // }
}