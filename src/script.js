import * as THREE from "three"
import Experience from "./Experience/Experience.js"
import { OrbitControls } from "three/examples/jsm/controls/OrbitControls.js"
import { FlyControls } from "three/examples/jsm/controls/FlyControls.js"
import { FBXLoader } from "three/examples/jsm/loaders/FBXLoader.js"
import { RectAreaLightHelper } from "three/examples/jsm/helpers/RectAreaLightHelper.js"
import { CubeTextureLoader } from "three"
import gsap from "gsap"

// Custom Shaders
import CustomShaderMaterial from "three-custom-shader-material/vanilla"
import wobbleVertexShader from "./shaders/wobble/vertex.glsl"
import wobbleFragmentShader from "./shaders/wobble/fragment.glsl"

import planetVertexShader from "./shaders/planet/planetVertex.glsl"
import planetFragmentShader from "./shaders/planet/planetFragment.glsl"

import photoMoonPetVertexShader from "./shaders/photoMoonPet/photoMoonPetVertex.glsl"
import photoMoonPetFragmentShader from "./shaders/photoMoonPet/photoMoonPetFragment.glsl"

import photoMoonProductVertexShader from "./shaders/photoMoonProduct/photoMoonProductVertex.glsl"
import photoMoonProductFragmentShader from "./shaders/photoMoonProduct/photoMoonProductFragment.glsl"
import photoMoonWildlifeVertexShader from "./shaders/photoMoonWildlife/photoMoonWildlifeVertex.glsl"
import photoMoonWildlifeFragmentShader from "./shaders/photoMoonWildlife/photoMoonWildlifeFragment.glsl"

import photoMoonPortraitVertexShader from "./shaders/photoMoonPortrait/photoMoonPortraitVertex.glsl"
import photoMoonPortraitFragmentShader from "./shaders/photoMoonPortrait/photoMoonPortraitFragment.glsl"

import photoMoonMiscVertexShader from "./shaders/photoMoonMisc/photoMoonMiscVertex.glsl"
import photoMoonMiscFragmentShader from "./shaders/photoMoonMisc/photoMoonMiscFragment.glsl"

// Planet Animaton Mat
import planetAnimationVertexShader from "./shaders/animationPlanet/planetAnimationVertex.glsl"
import planetAnimationFragmentShader from "./shaders/animationPlanet/planetAnimationFragment.glsl"


// Modeling Mat
import animationMoon3DVertexShader from "./shaders/animationMoon3D/animationMoon3DVertex.glsl"
import animationMoon3DFragmentShader from "./shaders/animationMoon3D/animationMoon3DFragment.glsl"

// Rigging Mat
import animationMoonRiggingVertexShader from "./shaders/animationMoon2D/animationMoon2DVertex.glsl"
import animationMoonRiggingFragmentShader from "./shaders/animationMoon2D/animationMoon2DFragment.glsl"

// Animation Moon - Animation Mat
import animationMoonAnimationVertexShader from "./shaders/animationMoonAnimation/animationMoonAnimationVertex.glsl"
import animationMoonAnimationFragmentShader from "./shaders/animationMoonAnimation/animationMoonAnimationFragment.glsl"

// Animation Moon - Edit Mat
import animationMoonEditVertexShader from "./shaders/animationMoonEdit/animationMoonEditVertex.glsl"
import animationMoonEditFragmentShader from "./shaders/animationMoonEdit/animationMoonEditFragment.glsl"

import { mergeVertices } from "three/examples/jsm/utils/BufferGeometryUtils.js"
//import { debug } from "three/tsl"


// Instantiate Experience
const experience = new Experience(document.querySelector("canvas.webgl"))


//console.log(experience.resources.sources)
// Refactor Deletion
//const loadingContainer = document.querySelector(".loadingContainer")
// Refactor Deletion
//const loadingType = document.querySelector(".loader--percent")

// Refactor Deletion
//const instructions = document.getElementById("instructions")

// responsive hamburger menu stuff
const hamburgerButton = document.getElementById("hamburgerButton")
const mobileDiv = document.querySelector(".mobileDiv")

// Loading Manager
// I need to do this in one of the other classes
//Refactor Deletion
// const loadingManager = new THREE.LoadingManager(
//     () =>{
//         gsap.to(overlayMat.uniforms.uAlpha,{
//             duration: 5, 
//             value: 0,
//             onComplete: function(){
//                 instructions.style.visibility = "visible"
                
//                 gsap.fromTo(instructions,
//                     { opacity: 0 },
//                     {
//                         opacity: 1,
//                         duration: 1,
//                         onComplete:() => {
//                             gsap.to(instructions, {
//                                 delay:4,
//                                 duration: 1,
//                                 opacity: 0,
//                                 onComplete: () => {
//                                     instructions.style.visibility = "hidden"
//                                 }
//                             })
//                         }
//                     }
//                 )

//                 loadingContainer.style.opacity = 0
//                 loadingContainer.style.zIndex = -1
//             }
//         })
//         loadingContainer.style.opacity = 0
//     },
//     (itemURL, itemsLoaded, itemsTotal) =>{
//         const progressRatio = itemsLoaded / itemsTotal
//         let itemName = itemURL
//         let percent = (itemsLoaded / itemsTotal) * 100
//         let percentFixed = percent.toFixed(2)
//         loadingType.innerHTML = `${percentFixed}%`
//     },
//     (e) =>{
//         console.log(e)
//     }
// )

// Refactor Deletion next 3 lines
//const textureLoader = new THREE.TextureLoader(loadingManager)
//const modelLoader = new FBXLoader(loadingManager)
//const cubeTextureLoader = new THREE.CubeTextureLoader(loadingManager)

// this could be from resources
// this works currently
// const envMapTex = cubeTextureLoader.load([
//     "./planetMaps/Env_Stars/px.png",
//     "./planetMaps/Env_Stars/nx.png",
//     "./planetMaps/Env_Stars/py.png",
//     "./planetMaps/Env_Stars/ny.png",
//     "./planetMaps/Env_Stars/pz.png",
//     "./planetMaps/Env_Stars/nz.png",

// ])



// this loads the texture again but it's impossible to work around
// at least it gets it from sources though
// this should be handled in the environment class
// Refactor Deletion
// const envMapTex = experience.resources.loaders.cubeTextureLoader.load(
//     experience.resources.sources[5].path
// )



// Refactor Deletion
// const foilNormal = experience.resources.loaders.textureLoader.load(
//     experience.resources.sources[3].path
// )

// foilNormal.wrapS = THREE.RepeatWrapping
// foilNormal.wrapT = THREE.RepeatWrapping
// foilNormal.repeat.set(5, 5)


//create a Three.js Scene 
// Refactor Deletion
// const scene = new THREE.Scene() 
// scene.background = envMapTex
// scene.backgroundRotation.y = Math.PI * 0.65

// Loading screen
// Refactor Deletion
// const overlayMat = new THREE.ShaderMaterial({
//     transparent: true,
//     uniforms:{
//         uAlpha: {value: 1}
//     },
//     vertexShader:`
//         void main(){
//             gl_Position = vec4(position, 1.0);
//         }
//     `,
//     fragmentShader:`
//         uniform float uAlpha;
//         void main(){
//             gl_FragColor = vec4(1.0, 1.0, 0.0, uAlpha);
//         }
//     `
// })

// const overlayGeo = new THREE.PlaneGeometry(2,2,1,1)
// const overlayMesh = new THREE.Mesh(overlayGeo, overlayMat)
// scene.add(overlayMesh)

//materials

//



// Refacror Deletion
// const basicMat = new THREE.MeshBasicMaterial({
//     color: 0xffffff,
// })


// Refactor Deletion
// const grayMat = new THREE.MeshStandardMaterial({
//     color: 0x3c3c3c,
// })

// Refactor Deletion
// const goldFoilMat = new THREE.MeshStandardMaterial({
//     color: 0xd4af37,
//     roughness: 0.2,
//     metalness: 1,
//     normalMap: foilNormal

// })


// Refactor Deletion
// const redMat = new THREE.MeshPhysicalMaterial({
//     color: 0xff0000,
//     roughness: .2,
//     metalness: .4
// })


// Refactor Deletion
// const blueMat = new THREE.MeshPhysicalMaterial({
//     color: 0x0078d4,
//     roughness: .2,
//     metalness: .4,
// })


//Refactor Deletion
// const debugObject = {}
// debugObject.colorA = '#4fa5d8'//lower
// debugObject.colorB = '#0855b1'// raised
// debugObject.colorC = '#c266a7' //low areas but lighter
// debugObject.colorD = '#52489f'//raised areas but darker
//c266a7
//52489f


// Refactor Deletion
// const photoPlanetColors = {
//     colorA: '#4fa5d8',
//     colorB: '#0855b1',
//     colorC: '#111111', // --
//     colorD: '#eeeeee', // --
//     colorE: '#720bc6', //purple
//     colorF: '#056c71', //aqua
//     colorG: '#ee1d0a', //red
//     colorH: '#ee970a', //orange
//     colorI: '#04bcff', //cyan
//     colorJ: '#eaff04'
// }

//const colorPicker =#279de1

// Refactor Deletion
// const planetUniforms = { // photography planet
//     uPositionFrequency: new THREE.Uniform(0.4),
//     uStrength: new THREE.Uniform(0.1), 
//     uColorC: new THREE.Uniform(new THREE.Color(debugObject.colorC)),
//     uColorD: new THREE.Uniform(new THREE.Color(debugObject.colorD))
// }


// Refactor Deletion
// const photoMoonPetUniforms = {
//     uPositionFrequency: new THREE.Uniform(1.2),
//     uStrength: new THREE.Uniform(0.05),
//     uColorLow: new THREE.Uniform(new THREE.Color(photoPlanetColors.colorI)),
//     uColorHigh: new THREE.Uniform(new THREE.Color(photoPlanetColors.colorJ))
// }


// Refactor Deletion
// const photoMoonProductUniforms = {
//     uPositionFrequency: new THREE.Uniform(3),
//     uStrength: new THREE.Uniform(0.025),
//     uColorLow: new THREE.Uniform(new THREE.Color(photoPlanetColors.colorA)),
//     uColorHigh: new THREE.Uniform(new THREE.Color(photoPlanetColors.colorB))
// }


// Refactor Deletion
// const photoMoonWildlifeUniforms = {
//     uPositionFrequency: new THREE.Uniform(0.9),
//     uStrength: new THREE.Uniform(0.1),
//     uColorLow: new THREE.Uniform(new THREE.Color(photoPlanetColors.colorC)),
//     uColorHigh: new THREE.Uniform(new THREE.Color(photoPlanetColors.colorD))
// }


// Refactor Deletion
// const photoMoonPortraitUniforms = {
//     uPositionFrequency: new THREE.Uniform(1.0),
//     uStrength: new THREE.Uniform(0.1),
//     uColorLow: new THREE.Uniform(new THREE.Color(photoPlanetColors.colorE)),
//     uColorHigh: new THREE.Uniform(new THREE.Color(photoPlanetColors.colorF))
// }

// Refactor Deletion
// const photoMoonMiscUniforms = {
//     uPositionFrequency: new THREE.Uniform(1.1),
//     uStrength: new THREE.Uniform(0.1),
//     uColorLow: new THREE.Uniform(new THREE.Color(photoPlanetColors.colorG)),
//     uColorHigh: new THREE.Uniform(new THREE.Color(photoPlanetColors.colorH))
// }

// Refactor Deletion
// const wobbleUniforms = {
//     uPositionFrequency: new THREE.Uniform(1.9),
//     uStrength: new THREE.Uniform(0.01),
//     uColorA: new THREE.Uniform(new THREE.Color(debugObject.colorA)),
//     uColorB: new THREE.Uniform(new THREE.Color(debugObject.colorB))
// }


// Planet Animation Materials
// const planetAnimationColors = {
//     colorA: '#4fa5d8',
//     colorB: '#0855b1',
//     colorC: '#111111', // --
//     colorD: '#eeeeee', // --
//     colorE: '#720bc6', //purple
//     colorF: '#056c71', //aqua
//     colorG: '#ee1d0a', //red
//     colorH: '#ee970aff', //orange
//     colorI: '#04bcff', //cyan
//     colorJ: '#eaff04'
// }


// Refactor Deletion
// const planetAnimationColors = {
//     colorA: '#14532d', // dark green
//     colorB: '#9ae62d', // lighter green

//     colorC: '#22543d', // dark teal-green
//     colorD: '#68d391', // lighter teal-green

//     colorE: '#3a3a1e', // forest dark green
//     colorF: '#d9de4a', // forest lighter green

//     colorG: '#166465', // moss dark green
//     colorH: '#76dee7', // moss lighter green

//     colorI: '#515c38', // pine dark green
//     colorJ: '#eeff00',  // pine lighter green

//     colorLowRoughness: '0.1',
//     colorHighRoughness: '0.9'
// }


// Refactor Deletion
// const planetAnimationUniforms = {
//     uPositionFrequency: new THREE.Uniform(0.4),
//     uStrength: new THREE.Uniform(0.1),
//     uColorLow: new THREE.Uniform(new THREE.Color(planetAnimationColors.colorA)),
//     uColorHigh: new THREE.Uniform(new THREE.Color(planetAnimationColors.colorB))
// }


// Refactor Deletion
// const planetAnimationMat = new CustomShaderMaterial({
//     // CustomShaderMaterial
//     baseMaterial: THREE.MeshPhysicalMaterial,
//     vertexShader: planetAnimationVertexShader,
//     fragmentShader: planetAnimationFragmentShader,
//     uniforms: planetAnimationUniforms,
//     silent: true,
    
//     //MeshPhysicalMaterial
//     metalness: 0.0,
//     roughness: 0.0,
//     color: 0xffffff,
//     emissive: 0x000000,
//     transmission: 0.001,
//     ior: 1.5,
//     thickness: 1.5,
//     transparent: true,
//     wireframe: false,
//     depthWrite: false,
//     depthTest: true,
// })


//. Refactor Deletion
// const planetAnimationDepthMaterial = new CustomShaderMaterial({
//     baseMaterial: THREE.MeshDepthMaterial,
//     vertexShader: planetAnimationVertexShader,
//     uniforms: planetAnimationUniforms,
//     silent: true,
//     depthPacking: THREE.RGBADepthPacking
// })



// Animation Moon 3d Materials
// Refactor Deletion
// const animationMoon3DUniforms = {
//     uPositionFrequency: new THREE.Uniform(1.9),
//     uStrength: new THREE.Uniform(0.01),
//     uColorLow: new THREE.Uniform(new THREE.Color(planetAnimationColors.colorC)),
//     uColorHigh: new THREE.Uniform(new THREE.Color(planetAnimationColors.colorD))
// }

// Refactor Deltion
// const animationMoon3DMat = new CustomShaderMaterial({
//     // CustomShaderMaterial
//     baseMaterial: THREE.MeshPhysicalMaterial,
//     vertexShader: animationMoon3DVertexShader,
//     fragmentShader: animationMoon3DFragmentShader,
//     uniforms: animationMoon3DUniforms,
//     silent: true,
    
//     //MeshPhysicalMaterial
//     metalness: 0.0,
//     roughness: 1.0,
//     color: 0xffffff,
//     emissive: 0x000000,
//     transmission: 0.1,
//     ior: 1.5,
//     thickness: 1.5,
//     transparent: true,
//     wireframe: false,
//     depthWrite: false,
//     depthTest: true,
// })

// Refactor Deltion
// const animationMoon3DDepthMaterial = new CustomShaderMaterial({
//     baseMaterial: THREE.MeshDepthMaterial,
//     vertexShader: animationMoon3DVertexShader,
//     uniforms: animationMoon3DUniforms,
//     silent: true,
//     depthPacking: THREE.RGBADepthPacking
// })

// Animation Moon - Rigging - Materials
// Refactor Deltion
// const animationMoonRiggingUniforms = {
//     uPositionFrequency: new THREE.Uniform(0.8),
//     uStrength: new THREE.Uniform(0.01),
//     uColorLow: new THREE.Uniform(new THREE.Color(planetAnimationColors.colorE)),
//     uColorHigh: new THREE.Uniform(new THREE.Color(planetAnimationColors.colorF))
// }

// Refactor Deltion
// const animationMoonRiggingMat = new CustomShaderMaterial({
//     // CustomShaderMaterial
//     baseMaterial: THREE.MeshPhysicalMaterial,
//     vertexShader: animationMoonRiggingVertexShader,
//     fragmentShader: animationMoonRiggingFragmentShader,
//     uniforms: animationMoonRiggingUniforms,
//     silent: true,
    
//     //MeshPhysicalMaterial
//     metalness: 0.0,
//     roughness: 1.0,
//     color: 0xffffff,
//     emissive: 0x000000,
//     transmission: 0.1,
//     ior: 1.5,
//     thickness: 1.5,
//     transparent: true,
//     wireframe: false,
//     depthWrite: false,
//     depthTest: true,
// })


// Refactor Deltion
// const animationMoonRiggingDepthMaterial = new CustomShaderMaterial({
//     baseMaterial: THREE.MeshDepthMaterial,
//     vertexShader: animationMoonRiggingVertexShader,
//     uniforms: animationMoonRiggingUniforms,
//     silent: true,
//     depthPacking: THREE.RGBADepthPacking
// })

// Animation Moon - Animation - Materials
// Refactor Deletion
// const animationMoonAnimationUniforms = {
//     uPositionFrequency: new THREE.Uniform(0.65),
//     uStrength: new THREE.Uniform(0.15),
//     uColorLow: new THREE.Uniform(new THREE.Color(planetAnimationColors.colorG)),
//     uColorHigh: new THREE.Uniform(new THREE.Color(planetAnimationColors.colorH))
// }

// Refactor Deletion
// const animationMoonAnimationMat = new CustomShaderMaterial({
//     // CustomShaderMaterial
//     baseMaterial: THREE.MeshPhysicalMaterial,
//     vertexShader: animationMoonAnimationVertexShader,
//     fragmentShader: animationMoonAnimationFragmentShader,
//     uniforms: animationMoonAnimationUniforms,
//     silent: true,
    
//     //MeshPhysicalMaterial
//     metalness: 0.0,
//     roughness: 1.0,
//     color: 0xffffff,
//     emissive: 0x000000,
//     transmission: 0.1,
//     ior: 1.5,
//     thickness: 1.5,
//     transparent: true,
//     wireframe: false,
//     depthWrite: false,
//     depthTest: true,
// })


// Refactor Deletion
// const animationMoonAnimationDepthMaterial = new CustomShaderMaterial({
//     baseMaterial: THREE.MeshDepthMaterial,
//     vertexShader: animationMoonAnimationVertexShader,
//     uniforms: animationMoonAnimationUniforms,
//     silent: true,
//     depthPacking: THREE.RGBADepthPacking
// })

// Animation Moon - Edit - Materials
// Refactor Deletion
// const animationMoonEditUniforms = {
//     uPositionFrequency: new THREE.Uniform(0.65),
//     uStrength: new THREE.Uniform(0.2),
//     uColorLow: new THREE.Uniform(new THREE.Color(planetAnimationColors.colorI)),
//     uColorHigh: new THREE.Uniform(new THREE.Color(planetAnimationColors.colorJ)),
//     uColorLowRoughness: new THREE.Uniform(planetAnimationColors.colorLowRoughness),
//     uColorHighRoughness: new THREE.Uniform(planetAnimationColors.colorHighRoughness)
// }

// Refactor Deletion
// const animationMoonEditMat = new CustomShaderMaterial({
//     // CustomShaderMaterial
//     baseMaterial: THREE.MeshPhysicalMaterial,
//     vertexShader: animationMoonEditVertexShader,
//     fragmentShader: animationMoonEditFragmentShader,
//     uniforms: animationMoonEditUniforms,
//     silent: true,
    
//     //MeshPhysicalMaterial
//     metalness: 0.0,
//     roughness: 1.0,
//     color: 0xffffff,
//     emissive: 0x000000,
//     transmission: 0.1,
//     ior: 1.5,
//     thickness: 1.5,
//     transparent: true,
//     wireframe: false,
//     depthWrite: false,
//     depthTest: true,
// })

// Refactor Deletion
// const animationMoonEditDepthMaterial = new CustomShaderMaterial({
//     baseMaterial: THREE.MeshDepthMaterial,
//     vertexShader: animationMoonEditVertexShader,
//     uniforms: animationMoonEditUniforms,
//     silent: true,
//     depthPacking: THREE.RGBADepthPacking
// })

// Planet Photography Materials
// Refactor Deletion
// const planetAMat = new CustomShaderMaterial({
//     // CustomShaderMaterial
//     baseMaterial: THREE.MeshPhysicalMaterial,
//     vertexShader: planetVertexShader,
//     fragmentShader: planetFragmentShader,
//     uniforms: planetUniforms,
//     silent: true,
    
//     //MeshPhysicalMaterial
//     metalness: 0.0,
//     roughness: 1.0,
//     color: 0xffffff,
//     emissive: 0x000000,
//     transmission: 0.1,
//     ior: 1.5,
//     thickness: 1.5,
//     transparent: true,
//     wireframe: false,
//     depthWrite: false,
//     depthTest: true,
// })

//planetAMat.alphaTest = 0.01

// Photo Moon Pet Material
// Refactor Deletion
// const photoMoonPetMat = new CustomShaderMaterial({
//     // CustomShaderMaterial
//     baseMaterial: THREE.MeshPhysicalMaterial,
//     vertexShader: photoMoonPetVertexShader
// ,
//     fragmentShader: photoMoonPetFragmentShader,
//     uniforms: photoMoonPetUniforms,
//     silent: true,
    
//     //MeshPhysicalMaterial
//     metalness: 0.0,
//     roughness: 0.3,
//     color: 0xffffff,
//     emissive: 0x000000,
//     transmission: 0.1,
//     ior: 1.5,
//     thickness: 1.5,
//     transparent: true,
//     wireframe: false,
// })

// photo moon A mat product photos
// Refactor Deletion
// const photoMoonProductMat = new CustomShaderMaterial({
//     // CustomShaderMaterial
//     baseMaterial: THREE.MeshPhysicalMaterial,
//     vertexShader: photoMoonProductVertexShader,
//     fragmentShader: photoMoonProductFragmentShader,
//     uniforms: photoMoonProductUniforms,
//     silent: true,
    
//     //MeshPhysicalMaterial
//     metalness: 0.0,
//     roughness: 0.3,
//     color: 0xffffff,
//     emissive: 0x000000,
//     transmission: 0.1,
//     ior: 1.5,
//     thickness: 1.5,
//     transparent: true,
//     wireframe: false,
// })

// wildlife photo mat
// Refactor Deletion
// const photoMoonWildlifeMat = new CustomShaderMaterial({
//     // CustomShaderMaterial
//     baseMaterial: THREE.MeshPhysicalMaterial,
//     vertexShader: photoMoonWildlifeVertexShader,
//     fragmentShader: photoMoonWildlifeFragmentShader,
//     uniforms: photoMoonWildlifeUniforms,
//     silent: true,
    
//     //MeshPhysicalMaterial
//     metalness: 0.0,
//     roughness: 0.3,
//     color: 0xffffff,
//     emissive: 0x000000,
//     transmission: 0.1,
//     ior: 1.5,
//     thickness: 1.5,
//     transparent: true,
//     wireframe: false,
// })

// photo moon portrait mat
// Refactor Deletion
// const photoMoonPortraitMat = new CustomShaderMaterial({
//     // CustomShaderMaterial
//     baseMaterial: THREE.MeshPhysicalMaterial,
//     vertexShader: photoMoonPortraitVertexShader,
//     fragmentShader: photoMoonPortraitFragmentShader,
//     uniforms: photoMoonPortraitUniforms,
//     silent: true,
    
//     //MeshPhysicalMaterial
//     metalness: 0.0,
//     roughness: 0.3,
//     color: 0xffffff,
//     emissive: 0x000000,
//     transmission: 0.1,
//     ior: 1.5,
//     thickness: 1.5,
//     transparent: true,
//     wireframe: false,
// })

// photo moon misc mat
// Refactor Deletion
// const photoMoonMiscMat = new CustomShaderMaterial({
//     // CustomShaderMaterial
//     baseMaterial: THREE.MeshPhysicalMaterial,
//     vertexShader: photoMoonMiscVertexShader,
//     fragmentShader: photoMoonMiscFragmentShader,
//     uniforms: photoMoonMiscUniforms,
//     silent: true,
    
//     //MeshPhysicalMaterial
//     metalness: 0.0,
//     roughness: 0.3,
//     color: 0xffffff,
//     emissive: 0x000000,
//     transmission: 0.1,
//     ior: 1.5,
//     thickness: 1.5,
//     transparent: true,
//     wireframe: false,
// })

// Refactor Deletion
// const wobbleMat = new CustomShaderMaterial({
//     // CustomShaderMaterial
//     baseMaterial: THREE.MeshPhysicalMaterial,
//     vertexShader: wobbleVertexShader,
//     fragmentShader: wobbleFragmentShader,
//     uniforms: wobbleUniforms,
//     silent: true,
    
//     //MeshPhysicalMaterial
//     metalness: 0.4,
//     roughness: 1.0,
//     color: 0xffffff,
//     transmission: 0.1,
//     ior: 1.5,
//     thickness: 1.5,
//     transparent: true,
//     wireframe: false

// })

//shadowfix for deformed objects
// Refactor Deletion
// const depthMaterial = new CustomShaderMaterial({
//     // CustomShaderMaterial
//     baseMaterial: THREE.MeshDepthMaterial,
//     vertexShader: wobbleVertexShader,
//     fragmentShader: wobbleFragmentShader,
//     uniforms: wobbleUniforms,
//     silent: true,

//     // MeshDepthMaterial
//     depthPacking: THREE.RGBADepthPacking

// })

// Refactor Deletion
// const photoPlanetDepthMaterial = new CustomShaderMaterial({
//     baseMaterial: THREE.MeshDepthMaterial,
//     vertexShader: planetVertexShader,
//     uniforms: photoMoonPetUniforms,
//     silent: true,
//     depthPacking: THREE.RGBADepthPacking
// })

// Refactor Deletion
// const photoMoonPetDepthMaterial = new CustomShaderMaterial({
//     baseMaterial: THREE.MeshDepthMaterial,
//     vertexShader: photoMoonPetVertexShader,
//     uniforms: photoMoonPetUniforms,
//     silent: true,
//     depthPacking: THREE.RGBADepthPacking
// })

//const sunColor = textureLoader.load("./planetMaps/sun_1k.jpg")
// Refactor Deletion
// const sunColor = experience.resources.loaders.textureLoader.load(
//     experience.resources.sources[5].path
// )

// Refactor Deletion
// const sunMat = new THREE.MeshPhysicalMaterial({
//     color:0xffffff,
//     emissive: 0xffffff,
//     emissiveIntensity: 1,
//     emissiveMap: sunColor
// })

//const geometry = new THREE.BoxGeometry(1, 1, 1) 
// Refactor Deletion
// const material = new THREE.MeshStandardMaterial({
//     color: 0xffffff,
//     //roughness: 0.5,
// }) 

// Refactor Deletion
// const planeGeo = new THREE.PlaneGeometry(200,200, 2, 2)
// const planeMesh = new THREE.Mesh(planeGeo, material)
// planeMesh.castShadow=true
// planeMesh.receiveShadow=true
// planeMesh.position.set(0,-40,0)
// planeMesh.rotation.x = -90 * (Math.PI / 180)
// //scene.add(planeMesh)

// Orbit Materials
// Refactor Deleletion
// const orbitPathMat = new THREE.LineBasicMaterial({
//     color: 0x555555,
//     linewidth: 1
// })

// Refactor Deletion
// let orbitPaths = []
// // Contact Planet
// let contactOrbitPath
// const contactOrbit = new THREE.Group()
// // Refactor Deletion
// //scene.add(contactOrbit)
// const contactAngle = 10
// const contactRadians = contactAngle * (Math.PI/180)
// const contactOrbitAmplitude = 30
// const contactOrbitSpeed = 0
// const contactOrbitOffset = Math.PI * .75


// Refactor Deletion
// let contactPlanetGeo = new THREE.IcosahedronGeometry(1, 60)
// contactPlanetGeo = mergeVertices(contactPlanetGeo)
// contactPlanetGeo.computeTangents()
// const contactMesh = new THREE.Mesh(
//     //new THREE.SphereGeometry(1, 16, 16), 
//     contactPlanetGeo,
//     wobbleMat
// )

// Refactor Deletion
// contactMesh.customDepthMaterial = depthMaterial
// contactMesh.castShadow = true
// contactMesh.receiveShadow = true
// contactMesh.rotation.order = "ZYX"
// // Refactor Deletion
// //scene.add(contactMesh)

// Refactor Deletion
// let emailOrbitPath
// const emailAmplitude = 6
// const emailSpeed = .1
// const emailOffset = Math.PI
// const emailGroup = new THREE.Group()

// Refactor Deletion
// let youtubeOrbitPath
// const youtubeAmplitude = 10
// const youtubeSpeed = .1
// const youtubeOffset = 0
// const youtubeGroup = new THREE.Group()

// let instaOrbitPath
// const instaAmplitude = 15
// const instaSpeed = .1
// const instaOffset = Math.PI * 0.25
// const instaGroup = new THREE.Group()

// let linkedInOrbitPath
// const linkedInAmplitude = 19
// const linkedInSpeed = .1
// const linkedInOffset = Math.PI * 1.25
// const linkedInGroup = new THREE.Group()

// let cassiniOrbitPath
// const cassiniAmplitude = 3
// const cassiniSpeed = .1
// const cassiniOffset = Math.PI * 1
// const cassiniGroup = new THREE.Group()

// photography planet
// Refactor Deletion
// let photoOrbitPath
// const photographyOrbit = new THREE.Group()
// // Refactor Deletion
// //scene.add(photographyOrbit)
// const photoAngle = -23.5
// const photoRadians = photoAngle * (Math.PI / 180)
// const photoAmplitude = 70
// const photoSpeed = 0
// const photoOffset = Math.PI * 1.2

// let petOrbitPath
// const petAmplitude = 9
// const petSpeed = .1
// const petOffset = 0

// let productOrbitPath
// const productAmplitude = 11
// const productSpeed = .1
// const productOffset = Math.PI * 0.375

// let wildlifeOrbitPath
// const wildlifeAmplitude = 15
// const wildlifeSpeed = .1
// const wildlifeOffset = Math.PI * 0.75

// let portraitOrbitPath
// const portraitAmplitude = 19
// const portraitSpeed = .1
// const portraitOffset = Math.PI

// let landscapeOrbitPath
// const landscapeAmplitude = 25
// const landscapeSpeed = .1
// const landscapeOffset = Math.PI * 1.4

// Animation Planet (3D Generalist Planet)
// Refactor Deletion
// let animOrbitPath
// const animOrbit = new THREE.Group()
// // Refactor Deletion
// //scene.add(animOrbit)
// const animTilt = 20 * (Math.PI / 180) // axis tilt (degrees? * (Math.PI / 180))
// const animOrbitAmplitude = 100 // distance from Sun
// const planetAnimationOrbitSpeed = 0.0 //.0005 // controls orbit speed
// const animOffset = Math.PI * 0.01 // offsets planet position in orbit

// // Modeling Moon
// let mayaOrbitPath
// const mayaAmplitude = 6
// const mayaSpeed = 0.1
// const mayaOffset = Math.PI * 1.5

// // Rigging Moon
// let aeOrbitPath
// const aeAmplitude = 15
// const aeSpeed = 0.09
// const aeOffset = Math.PI * 1.25

// // Animation Moon
// let animationMoonOrbitPath
// const animationMoonAmplitude = 22
// const animationMoonOrbitSpeed = 0.1
// const animationMoonOffset = Math.PI * 0.6

// // Edit Moon
// let editMoonOrbitPath
// const editMoonAmplitude = 27
// const editMoonOrbitSpeed = 0.01
// const editMoonOffset = Math.PI * 0.5


// Refactor Deletion
// modelLoader.load(
//     "./models/nurbsCircle.fbx",
//     (fbx) =>{
//         fbx.traverse((child)=>{
//             if(child instanceof THREE.Line){
//                 child.material = orbitPathMat
//                 for(let i = 0; i < 16; i ++){
//                     const childClone = child.clone()
//                     scene.add(childClone)
//                     orbitPaths.push(childClone)
//                 }
//                 [
//                     contactOrbitPath,
//                     emailOrbitPath, 
//                     youtubeOrbitPath, 
//                     instaOrbitPath, 
//                     linkedInOrbitPath,
//                     photoOrbitPath,
//                     petOrbitPath,
//                     productOrbitPath,
//                     wildlifeOrbitPath,
//                     portraitOrbitPath,
//                     landscapeOrbitPath,
//                     animOrbitPath,
//                     mayaOrbitPath,
//                     aeOrbitPath,
//                     animationMoonOrbitPath,
//                     editMoonOrbitPath
//                 ] = orbitPaths
//             }
//         })

//         setContactOrbits()
//         setPhotoOrbits()
//         setAnimOrbits()

//     },
//     ()=>{
//         console.log("loading")
//     },
//     (e)=>{
//         console.log(e)
//     }
// )

// Refactor Deletion
// function setContactOrbits(){
//     contactOrbitPath.scale.set(contactOrbitAmplitude, contactOrbitAmplitude, contactOrbitAmplitude)

//     emailOrbitPath.scale.set(emailAmplitude, emailAmplitude, emailAmplitude)
//     emailOrbitPath.rotation.set(0, 0, contactAngle * (Math.PI/180))

//     youtubeOrbitPath.scale.set(youtubeAmplitude, youtubeAmplitude, youtubeAmplitude)
//     youtubeOrbitPath.rotation.set(0, 0, contactAngle * (Math.PI/180))

//     instaOrbitPath.scale.set(instaAmplitude, instaAmplitude, instaAmplitude)
//     instaOrbitPath.rotation.set(0, 0, contactAngle * (Math.PI/180))

//     linkedInOrbitPath.scale.set(linkedInAmplitude, linkedInAmplitude, linkedInAmplitude)
//     linkedInOrbitPath.rotation.set(0, 0, contactAngle * (Math.PI/180))
// }

// Refactor Deletion
// function setPhotoOrbits(){
//     photoOrbitPath.scale.set(photoAmplitude,photoAmplitude,photoAmplitude,)
//     petOrbitPath.scale.set(petAmplitude, petAmplitude, petAmplitude)
//     petOrbitPath.rotation.set(0, 0, photoAngle * (Math.PI/180))

//     productOrbitPath.scale.set(productAmplitude, productAmplitude, productAmplitude)
//     productOrbitPath.rotation.set(0, 0, photoAngle * (Math.PI/180))

//     wildlifeOrbitPath.scale.set(wildlifeAmplitude, wildlifeAmplitude, wildlifeAmplitude)
//     wildlifeOrbitPath.rotation.set(0, 0, photoAngle * (Math.PI/180))

//     portraitOrbitPath.scale.set(portraitAmplitude, portraitAmplitude, portraitAmplitude)
//     portraitOrbitPath.rotation.set(0, 0, photoAngle * (Math.PI/180))

//     landscapeOrbitPath.scale.set(landscapeAmplitude, landscapeAmplitude, landscapeAmplitude)
//     landscapeOrbitPath.rotation.set(0, 0, photoAngle * (Math.PI/180))
// }

// Refactor Deletion
// function setAnimOrbits(){
//     animOrbitPath.scale.set(animOrbitAmplitude, animOrbitAmplitude, animOrbitAmplitude)
//     animOrbitPath.rotation.set(0, 0, 0)

//     mayaOrbitPath.scale.set(mayaAmplitude, mayaAmplitude, mayaAmplitude)
//     mayaOrbitPath.rotation.set(0, 0, animTilt)

//     aeOrbitPath.scale.set(aeAmplitude, aeAmplitude, aeAmplitude)
//     aeOrbitPath.rotation.set(0,0, animTilt)

//     animationMoonOrbitPath.scale.set(animationMoonAmplitude, animationMoonAmplitude, animationMoonAmplitude)
//     animationMoonOrbitPath.rotation.set(0, 0, animTilt)

//     editMoonOrbitPath.scale.set(editMoonAmplitude, editMoonAmplitude, editMoonAmplitude)
//     editMoonOrbitPath.rotation.set(0, 0, animTilt)
// }


// Meshes
// Refactor Deletion
// const floorMesh = new THREE.Mesh(
//     new THREE.PlaneGeometry(300, 300, 2, 2),
//     new THREE.MeshStandardMaterial()
// )

// floorMesh.receiveShadow = true
// floorMesh.rotation.set(Math.PI * -0.5, 0, 0)
// floorMesh.position.set(0, -10, 0)

// const sunMesh = new THREE.Mesh(
//     new THREE.SphereGeometry(1, 32, 32), 
//     sunMat
// )
// sunMesh.position.set(0,0,0)
// sunMesh.name = "Sun Mesh"
// // Refactor Deletion
// //scene.add(sunMesh)

//sunMesh.castShadow = true

// Planet Photography Geometry
// Refactor Deletion
// let icosahedron = new THREE.IcosahedronGeometry(5, 50)
// icosahedron = mergeVertices(icosahedron)
// icosahedron.computeTangents()
// const planetPhotography = new THREE.Mesh(// photography planet geo
//     //new THREE.SphereGeometry(5, 64, 64), 
//     icosahedron,
//     planetAMat,
//     //material
//     //planetAMat
// )
// planetPhotography.customDepthMaterial = photoPlanetDepthMaterial
// planetPhotography.receiveShadow = true
// planetPhotography.castShadow = true
// planetPhotography.frustumCulled = false
// planetPhotography.name = "Planet Photography"
// // Refactor Deletion
// //scene.add(planetPhotography)

// planetPhotography.geometry.computeBoundingSphere()
// planetPhotography.geometry.boundingSphere.radius *= 3
// //const boxHelper = new THREE.BoxHelper(planetPhotography
// //, 0xff00ff)
// //scene.add(boxHelper)
// planetPhotography.rotation.z = photoAngle * (Math.PI/180)

// Animation Planet
// Refactor Deletion
// let animationPlanetGeo = new THREE.IcosahedronGeometry(4, 50)
// animationPlanetGeo = mergeVertices(animationPlanetGeo)
// animationPlanetGeo.computeTangents()
// const planetAnimation = new THREE.Mesh( 
//     //new THREE.BoxGeometry(5,5,5), 
//     animationPlanetGeo,
//     //material
//     planetAnimationMat
// )
// planetAnimation.depthMaterial = planetAnimationDepthMaterial
// planetAnimation.castShadow = true
// planetAnimation.receiveShadow = true
// // Refactor Deletion
// //scene.add(planetAnimation)


// // Animation Moon 3D (Modeling)
// let animationMoon3DGeo = new THREE.IcosahedronGeometry(1, 50)
// animationMoon3DGeo = mergeVertices(animationMoon3DGeo)
// animationMoon3DGeo.computeTangents()
// const animMoonA = new THREE.Mesh(
//     //new THREE.SphereGeometry(1, 10, 10),
//     animationMoon3DGeo,
//     animationMoon3DMat
// )

// animMoonA.depthMaterial = animationMoon3DDepthMaterial
// animMoonA.castShadow = true
// animMoonA.receiveShadow = true
// // Refactor Deletion
// //scene.add(animMoonA)

// // Animation Moon 2D (Rigging)
// let animationMoonRiggingGeo = new THREE.IcosahedronGeometry(1, 50)
// animationMoonRiggingGeo = mergeVertices(animationMoon3DGeo)
// animationMoonRiggingGeo.computeTangents()
// const animationMoonRiggingMesh = new THREE.Mesh(
//     //new THREE.SphereGeometry(1, 10, 10),
//     animationMoonRiggingGeo,
//     animationMoonRiggingMat
// )

// animationMoonRiggingMesh.depthMaterial = animationMoonRiggingDepthMaterial
// animationMoonRiggingMesh.castShadow = true
// animationMoonRiggingMesh.receiveShadow = true
// // Refactor Deletion
// //scene.add(animationMoonRiggingMesh)

// // Animation Moon - Animation
// let animationMoonAnimationGeo = new THREE.IcosahedronGeometry(1, 50)
// animationMoonAnimationGeo = mergeVertices(animationMoonAnimationGeo)
// animationMoonAnimationGeo.computeTangents()
// const animationMoonAnimationMesh = new THREE.Mesh(
//     //new THREE.SphereGeometry(1, 10, 10),
//     animationMoonAnimationGeo,
//     animationMoonAnimationMat
// )

// animationMoonAnimationMesh.depthMaterial = animationMoonAnimationDepthMaterial
// animationMoonAnimationMesh.castShadow = true
// animationMoonAnimationMesh.receiveShadow = true
// // Refactor Deletion
// //scene.add(animationMoonAnimationMesh)

// // Animation Moon - Edit
// let animationMoonEditGeo = new THREE.IcosahedronGeometry(1, 50)
// animationMoonEditGeo = mergeVertices(animationMoonEditGeo)
// animationMoonEditGeo.computeTangents()
// const animationMoonEditMesh = new THREE.Mesh(
//     //new THREE.SphereGeometry(1, 10, 10),
//     animationMoonEditGeo,
//     animationMoonEditMat
// )

// animationMoonEditMesh.depthMaterial = animationMoonEditDepthMaterial
// animationMoonEditMesh.castShadow = true
// animationMoonEditMesh.receiveShadow = true
// Refactor Deletion
//scene.add(animationMoonEditMesh)

// Refactor Deletion
// modelLoader.load(
//     "./models/Cassini.fbx",
//     (fbx)=>{
        
//         fbx.traverse((child)=>{
//             if(child instanceof THREE.Mesh){
//                 let geo = child.geometry
//                 if(child.name == "dish_Geo"){
//                     let mesh = new THREE.Mesh(geo, grayMat)
//                     mesh.castShadow = true
//                     mesh.receiveShadow = true
//                     cassiniGroup.add(mesh)
//                 }
//                 if(child.name == "aluminum_Geo"){
//                     let mesh = new THREE.Mesh(geo, grayMat)
//                     mesh.castShadow = true
//                     mesh.receiveShadow = true
//                     cassiniGroup.add(mesh)
//                 }
//                 if(child.name == "goldFoil_Geo"){
//                     let mesh = new THREE.Mesh(geo, goldFoilMat)
//                     mesh.castShadow = true
//                     mesh.receiveShadow = true
//                     cassiniGroup.add(mesh)
//                 }
//                 if(child.name == "dark_Geo"){
//                     let mesh = new THREE.Mesh(geo, grayMat)
//                     mesh.castShadow = true
//                     mesh.receiveShadow = true
//                     cassiniGroup.add(mesh)
//                 }
//                 if(child.name == "blackFloil_Geo"){
//                     let mesh = new THREE.Mesh(geo, grayMat)
//                     mesh.castShadow = true
//                     mesh.receiveShadow = true
//                     cassiniGroup.add(mesh)
//                 }
//                 if(child.name == "vents_Geo"){
//                     let mesh = new THREE.Mesh(geo, grayMat)
//                     mesh.castShadow = true
//                     mesh.receiveShadow = true
//                     cassiniGroup.add(mesh)
//                 }
//                 if(child.name == "white_Geo"){
//                     let mesh = new THREE.Mesh(geo, grayMat)
//                     mesh.castShadow = true
//                     mesh.receiveShadow = true
//                     cassiniGroup.add(mesh)
//                 }
//             }
//         })
//     },
//     ()=>{
//         console.log("loading")
//     },
//     (e)=>{
//         console.log(e)
//     }
// )

// Refactor Deletion
// modelLoader.load(
//     "./models/Social_Media_Icons_v02.fbx",
//     (fbx) =>{
//         fbx.traverse((child)=>{
//             if(child instanceof THREE.Mesh){
//                 let geo = child.geometry
//                 if(child.name == "YT_Outside_Geo"){
//                     let mesh = new THREE.Mesh(geo, redMat)
//                     mesh.castShadow = true
//                     mesh.receiveShadow = true
//                     youtubeGroup.add(mesh)
//                 }
//                 if(child.name == "YT_Inside_Geo"){
//                      let mesh = new THREE.Mesh(geo,basicMat)
//                      mesh.castShadow = true
//                      mesh.receiveShadow = true
//                      youtubeGroup.add(mesh)
//                 }
//                 if(child.name == "IG_Inside_Geo"){
//                     let mesh = new THREE.Mesh(geo, basicMat)
//                     mesh.castShadow = true
//                     mesh.receiveShadow = true
//                     instaGroup.add(mesh)
//                 }
//                 if(child.name == "IG_Outside_Geo"){
//                     let mesh = new THREE.Mesh(geo, redMat)
//                     mesh.castShadow = true
//                     mesh.receiveShadow = true
//                     instaGroup.add(mesh)
//                 }
//                 if(child.name == "Linkedin_Inside_Geo"){
//                     let mesh = new THREE.Mesh(geo, basicMat)
//                     mesh.castShadow = true
//                     mesh.receiveShadow = true
//                     linkedInGroup.add(mesh)
//                 }
//                 if(child.name == "Linkedin_Outside_Geo"){
//                     let mesh = new THREE.Mesh(geo, blueMat)
//                     mesh.castShadow = true
//                     mesh.receiveShadow = true
//                     linkedInGroup.add(mesh)
//                 }
//                 if(child.name == "Email_Outside_Geo"){
//                     let mesh = new THREE.Mesh(geo, redMat)
//                     mesh.castShadow = true
//                     mesh.receiveShadow = true
//                     emailGroup.add(mesh)
//                 }
//                 if(child.name == "Email_Inside_Geo"){
//                     let mesh = new THREE.Mesh(geo, basicMat)
//                     mesh.castShadow = true
//                     mesh.receiveShadow = true
//                     emailGroup.add(mesh)
//                 }
//             }
//         })
//     }
// )

// Refactor Deletion
// cassiniGroup.scale.set(.001, .001, .001)
// cassiniGroup.rotation.order = "ZYX"
// cassiniGroup.rotation.z = Math.PI * 0.5
// Refactor Deletion
//scene.add(cassiniGroup)

// Refactor Deletion
// youtubeGroup.scale.x = 0.5
// youtubeGroup.scale.y = 0.5
// youtubeGroup.scale.z = 0.5
// youtubeGroup.rotation.order = "ZYX"
// youtubeGroup.rotation.z = contactRadians
// // Refactor Deletion
// //scene.add(youtubeGroup)

// instaGroup.scale.x = 0.5
// instaGroup.scale.y = 0.5
// instaGroup.scale.z = 0.5
// instaGroup.rotation.order = "ZYX"
// //instaGroup.rotation.x = 90 * (Math.PI/180)
// instaGroup.rotation.z = contactRadians
// // Refactor Deletion
// //scene.add(instaGroup)

// linkedInGroup.scale.set(0.25, 0.25, 0.25)
// linkedInGroup.rotation.z = contactRadians
// // Refactor Deletion
// //scene.add(linkedInGroup)

// emailGroup.scale.set(0.25, 0.25, 0.25)
// emailGroup.rotation.z = contactRadians
// Refactor Deletion
//scene.add(emailGroup)

// const dogColor = textureLoader.load("./textures/Labrador.jpg")
// let dogModel = new THREE.Mesh()

// modelLoader.load(
//     "./models/dogRun.fbx",
//     (fbx) =>{
//         //console.log(fbx)
//         fbx.traverse((child)=>{
//             if(child instanceof THREE.Mesh){
//                 let geo = child.geometry
//                 let mat = new THREE.MeshBasicMaterial({
//                     color:0xffffff,
//                     map: dogColor,
//                     //emissive: 0xffffff,
//                     //emissiveIntensity: 1,
//                     //emissiveMap: dogColor
//                 })
//                 dogModel = new THREE.Mesh(geo, mat)
//                 dogModel.castShadow = true
//                 dogModel.receiveShadow = true
//                 dogModel.scale.x = 0.015
//                 dogModel.scale.y = 0.015
//                 dogModel.scale.z = 0.015
//                 scene.add(dogModel)
//             }
//         })
//     }
// )

// Refactor Deletion
// let petPhotoMoonGeo = new THREE.IcosahedronGeometry(1, 20)
// petPhotoMoonGeo = mergeVertices(petPhotoMoonGeo)
// petPhotoMoonGeo.computeTangents()
// const petMoon = new THREE.Mesh(
//     //new THREE.SphereGeometry(1, 16, 16), 
//     petPhotoMoonGeo,
//     photoMoonPetMat
// )

// petMoon.customDepthMaterial = photoMoonPetDepthMaterial
// petMoon.castShadow = true
// petMoon.receiveShadow = true
// // Refactor Deletion
// //scene.add(petMoon)

// // Product Moon
// let productPhotoMoonGeo = new THREE.IcosahedronGeometry(1, 20)
// productPhotoMoonGeo = mergeVertices(productPhotoMoonGeo)
// productPhotoMoonGeo.computeTangents()
// const productMoon = new THREE.Mesh(
//     //new THREE.SphereGeometry(1, 16, 16), 
//     productPhotoMoonGeo,
//     photoMoonProductMat
// )

// productMoon.castShadow = true
// productMoon.receiveShadow = true
// // Refactor Deletion
// //scene.add(productMoon)


// let wildlifePhotoMoonGeo = new THREE.IcosahedronGeometry(1, 20)
// wildlifePhotoMoonGeo = mergeVertices(wildlifePhotoMoonGeo)
// wildlifePhotoMoonGeo.computeTangents()
// const wildlifeMoon = new THREE.Mesh(
//     //new THREE.SphereGeometry(1, 16, 16),
//     wildlifePhotoMoonGeo,
//     photoMoonWildlifeMat
// )
// wildlifeMoon.castShadow = true
// wildlifeMoon.receiveShadow = true
// // Refactor Deletion
// //scene.add(wildlifeMoon)


// //Photo Portrait Moon
// let portraitPhotoMoonGeo = new THREE.IcosahedronGeometry(1,20)
// portraitPhotoMoonGeo = mergeVertices(portraitPhotoMoonGeo)
// portraitPhotoMoonGeo.computeTangents()
// const portraitMoon = new THREE.Mesh(
//     //new THREE.SphereGeometry(1, 16, 16),
//     portraitPhotoMoonGeo,
//     photoMoonPortraitMat
// )
// portraitMoon.castShadow = true
// portraitMoon.receiveShadow = true
// // Refactor Deletion
// //scene.add(portraitMoon)

// // Photo Moon Misc
// let miscPhotoMoonGeo = new THREE.IcosahedronGeometry(1,20)
// miscPhotoMoonGeo = mergeVertices(miscPhotoMoonGeo)
// miscPhotoMoonGeo.computeTangents()
// const landscapeMoon = new THREE.Mesh(
//     //new THREE.SphereGeometry(1, 16, 16),
//     miscPhotoMoonGeo,
//     photoMoonMiscMat
// )
// landscapeMoon.castShadow = true
// landscapeMoon.receiveShadow = true
// Refactor Deletion
//scene.add(landscapeMoon)

// Lights
// Refactor Deletion
// const PointLight = new THREE.PointLight(0xffffcc, 2000, 400)
// PointLight.castShadow = true
// PointLight.shadow.mapSize.width = 4096
// PointLight.shadow.mapSize.height = 4096
// PointLight.position.set(0 ,0, 0)
// scene.add(PointLight)

// Refactor Deletion
//const ambientLight = new THREE.AmbientLight(0xffffff, .08)
// Refactor Deletion
//scene.add(ambientLight)

// Refactor Deletion
// const spotLight = new THREE.SpotLight(0xffffff, 200,80,Math.PI * 0.3,1,2)
// const spotLightHelper = new THREE.SpotLightHelper(spotLight)
// //scene.add(spotLightHelper)
// //scene.add(spotLight, spotLight.target)

// spotLight.position.set(0, 20, 0)
// spotLight.target.position.set(0, 0, 0)

// spotLight.castShadow = true
// spotLight.shadow.mapSize.width = 4096
// spotLight.shadow.mapSize.height = 4096

// //spotLightHelper.update()
// const areaLight = new THREE.RectAreaLight(0xffffff, .25, 200, 200)
// areaLight.position.set(0, 20, 0)
// areaLight.rotation.set(Math.PI * -0.5, 0, 0)
// //scene.add(areaLight)

// const areaLightHelper = new RectAreaLightHelper(areaLight)
//scene.add(areaLightHelper)

// Raycaster
const raycaster = new THREE.Raycaster()

//Camera 
// Refactor Deletion
// const aspectRatio = { 
//     width: 800, 
//     height: 600, 
// } 

// const sizes = {
//     width: window.innerWidth,
//     height: window.innerHeight
// }

// Refactor Deletion
// window.addEventListener("resize", () => {
//     console.log('java script resize event')
//     sizes.width = innerWidth
//     sizes.height = innerHeight
//     camera.aspect = sizes.width / sizes.height
//     camera.updateProjectionMatrix()
//     renderer.setSize(sizes.width, sizes.height)
//     renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2))
// })

// Mouse
const mouse = new THREE.Vector2()
// Refactor Deletion
// window.addEventListener("mousemove", (e) =>{
//     mouse.x = e.clientX / sizes.width * 2 - 1
//     mouse.y = -(e.clientY / sizes.height) * 2 + 1
// })

// Refactor Addition
window.addEventListener("mousemove", (e) =>{
    mouse.x = e.clientX / experience.sizes.width * 2 - 1
    mouse.y = -(e.clientY / experience.sizes.height) * 2 + 1
})

// Handles 3D object clicking
// prevent raycasting till first click
// let raycastEnabled = false
// window.addEventListener("mousedown", () => {
//     raycastEnabled = true
//     if (currentIntersect){
//         switch(currentIntersect.object){
//             case sunMesh:
//                 clickAbout(sunMesh)
//                 break
//             case contactMesh:
//                 clickContacts(contactMesh)
//                 break
//             case planetPhotography:
//                 clickPhotography(planetPhotography)
//                 break
//             case planetAnimation:
//                 clickAnimation(planetAnimation)
//                 break
//             default:
//                 break
//         }
//     }
// })

// Refactor Deletion
// function hideAllSections() {
//     const sections = ["aboutDiv", "contactDiv", "photographyDiv", "animationDiv"]
//     sections.forEach(sectionId => {
//         //document.getElementById(sectionId).style.animation="fadeOut 1s ease 0s 1 forwards";
//         //document.getElementById(sectionId).style.visibility = "hidden";
//         const element = document.getElementById(sectionId)
//         element.style.animation="fadeOut 1s ease 0s 1 forwards"
//         element.addEventListener("animationend", function(event){
//             if(event.animationName ==="fadeOut"){
//                 element.style.visibility="hidden"
//             }
//         }, {once: true})
//     })
// }

// function clickSection(sectionId, targetObject, posOffsetX, posOffsetY, posOffsetZ, rotOffsetY) {
//     console.log("click Selection")
//     hideAllSections() // Hide all sections before showing the target one

//     // Set section visibility
//     //document.getElementById(sectionId).style.visibility = "visible"

//     // Animate camera position with GSAP
//     //Refactor Deletion
//     // gsap.to(camera.position, {
//     //     x: targetObject.position.x + posOffsetX,
//     //     y: targetObject.position.y + posOffsetY,
//     //     z: targetObject.position.z + posOffsetZ,
//     //     duration: 5,
//     //     ease: "power2.inOut",
//     //     onComplete: function(){
//     //         document.getElementById(sectionId).style.visibility = "visible"
//     //         document.getElementById(sectionId).style.animation="fadeIn 1s ease 0s 1 forwards"
//     //     }
//     // })
    
//     // Refactor Deletion
//     // gsap.to(orbitControls.target,{
//     //     x: targetObject.position.x + rotOffsetY,
//     //     y: targetObject.position.y,
//     //     z: targetObject.position.z,
//     //     duration: 4,
//     //     ease: "power2.inOut",
//     //     onUpdate: function(){
//     //         orbitControls.update()
//     //     }
//     // })
// }

// function clickAbout(targetObject){
//     console.log("Click About")
//     //clickSection("aboutDiv", targetObject, 3, 3, 10, 0)
// }

// function clickContacts(targetObject){
//     console.log("Click Contacts")
//     //clickSection("contactDiv", targetObject, 0, -3, 20, -3)
// }

// function clickPhotography(targetObject){
//     console.log("clicked photography")
//     //clickSection("photographyDiv", targetObject, 0, 6, 40, -10)
// }

// function clickAnimation(targetObject){
//     console.log("clicked animation - disabled function")
//     //clickSection("animationDiv", targetObject, -20, 3, 30, -8)
// }

// HTML button functions

// document.getElementById("hamburgerDiv").addEventListener("click", function(){
//     if(menu != null){
//         menu.classList.toggle("open")
//     }
// })


// hamburgerButton.addEventListener("click", () => {
//     mobileDiv.classList.toggle("active")
// })

// document.getElementById("hamburgerButton").addEventListener("click", function(){
//     console.log("clicked hamburger")
//     const menu = document.querySelector(".mobileButtonsListDiv")
//     menu.classList.toggle("open")
// })

// document.getElementById("homeButton").addEventListener("click", function(){
//     window.location.href="/"
// })

// document.getElementById("homeButtonMobile").addEventListener("click", function(){
//     window.location.href="/"
// })

// document.getElementById("animationButton").addEventListener("click", function(){
//     clickAnimation(planetAnimation)
// })

// document.getElementById("animationButtonMobile").addEventListener("click", function(){
//     clickAnimation(planetAnimation)
// })

// document.getElementById("photographyButton").addEventListener("click", function(){
//     clickPhotography(planetPhotography)
// })

// document.getElementById("photographyButtonMobile").addEventListener("click", function(){
//     clickPhotography(planetPhotography)
// })

// document.getElementById("blogButton").addEventListener("click", function(){
//     window.location.href="/blog.html"
// })

// document.getElementById("blogButtonMobile").addEventListener("click", function(){
//     window.location.href="/blog.html"
// })

// document.getElementById("contactButton").addEventListener("click", function(){
//     clickContacts(contactMesh)
// })

// document.getElementById("contactButtonMobile").addEventListener("click", function(){
//     clickContacts(contactMesh)
// })

// document.getElementById("aboutButton").addEventListener("click", function(){
//     clickAbout(sunMesh)
// })

// document.getElementById("aboutButtonMobile").addEventListener("click", function(){
//     clickAbout(sunMesh)
// })

// document.getElementById("bioButton").addEventListener("click", function(){
//     window.location.href="/about.html"
// })

// document.getElementById("photographyPetButton").addEventListener("click", function(){
//     window.location.href="/photography.html#pets"
// })

// document.getElementById("photographyPeopleButton").addEventListener("click", function(){
//     window.location.href="/photography.html#people"
// })
// document.getElementById("photographyProductButton").addEventListener("click", function(){
//     window.location.href="/photography.html#products"
// })

// document.getElementById("animation3DButton").addEventListener("click", function(){
//     window.location.href="/animation-3d.html"
// })
// document.getElementById("animationSimButton").addEventListener("click", function(){
//     window.location.href="/animation-3d.html"
// })
// document.getElementById("animation2DButton").addEventListener("click", function(){
//     window.location.href="/animation-3d.html"
// })
// document.getElementById("youtubeButton").addEventListener("click", function(){
//     //window.location.href="/contact.html"
//     window.open("https://youtube.com/bogusindustries", "_blank")
// })

// document.getElementById("instagramButton").addEventListener("click", function(){
//     //window.location.href="/contact.html"
//     window.open("https://instagram.com/bogusindustries", "_blank")
// })

// document.getElementById("linkedinButton").addEventListener("click", function(){
//     //window.location.href="/contact.html"
//     window.open("https://www.linkedin.com/in/therealjz/", "_blank")
// })

// document.getElementById("emailButton").addEventListener("click", function() {
//     window.location.href = "mailto:johnzilka@gmail.com?subject=Nice%20Website&body=Hey!%20I'd%20like%20to%20know%20more%20about...";
// })

// const closeButtons = document.querySelectorAll(".rightSideButton")
// closeButtons.forEach(button =>{
//     button.addEventListener("click", function(){
//         console.log("close Button clicked")
//         hideAllSections()
//     })
// })

// Camera
// Refactor Deletion
// const camera = new THREE.PerspectiveCamera(
//     45, 
//     sizes.width / sizes.height,
//     0.01,
//     5000
// ) 

// camera.position.z = 140
// camera.position.y = 10
// camera.position.x = 0
// camera.lookAt(0,100, 0)
// scene.add(camera) 

//renderer 
//get canvas DOM 

// Refator Deletion
//const canvas = document.querySelector(".webgl") 

//Refactor Deletion
// const renderer = new THREE.WebGLRenderer({ 
//     canvas: canvas,
//     alpha: true,
//     antialias: true
// }) 
//set size 
// Refactor Deletion
// renderer.setSize(sizes.width, sizes.height) 
// renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2))
// renderer.shadowMap.enabled = true
// renderer.physicallyCorrectLights = true
// renderer.shadowMap.type = THREE.PCFSoftShadowMap
//render scene 


// Refactor Deletion
// const orbitControls = new OrbitControls(camera, canvas)
// orbitControls.enableDamping = true

// const flyControls = new FlyControls(camera, canvas)
// flyControls.movementSpeed = 4
// flyControls.domElement = canvas
// flyControls.rollSpeed = Math.PI / 24
// flyControls.dragToLook = false

// let currentIntersect
// // Clickable Objects
// const clickable = [
//     sunMesh, 
//     contactMesh, 
//     planetPhotography, 
//     planetAnimation
// ]
// const clock = new THREE.Clock() 

//animation 
//tick is basically an update function 
// const tick = () =>{
//     console.log('js tick running')
//     const delta = clock.getDelta()
//     const elapsedTime = clock.getElapsedTime()

//     sunMesh.rotation.y += delta * 0.01

//     //attr = amp(sin(time + offset))
//     contactOrbit.position.x = contactOrbitAmplitude * Math.sin((elapsedTime * contactOrbitSpeed) + contactOrbitOffset)
//     contactOrbit.position.y = 0
//     contactOrbit.position.z = contactOrbitAmplitude * Math.cos((elapsedTime * contactOrbitSpeed) + contactOrbitOffset)
    
//     photographyOrbit.position.x = photoAmplitude * Math.sin((elapsedTime * photoSpeed) + photoOffset)
//     photographyOrbit.position.y = 1 * Math.sin(elapsedTime * photoSpeed) + 0
//     photographyOrbit.position.z = photoAmplitude * Math.cos((elapsedTime * photoSpeed) + photoOffset)
    
//     //animOrbit
//     animOrbit.position.x = animOrbitAmplitude * Math.sin((elapsedTime * planetAnimationOrbitSpeed) + animOffset)
//     //animOrbit.position.y = animOrbitAmplitude * Math.sin((animTilt) * Math.sin((elapsedTime * planetAnimationOrbitSpeed)))
//     animOrbit.position.z = animOrbitAmplitude * Math.cos((elapsedTime * planetAnimationOrbitSpeed) + animOffset)

//     // contanct Orbits
//     contactMesh.position.x = contactOrbit.position.x 
//     contactMesh.position.y = contactOrbit.position.y 
//     contactMesh.position.z = contactOrbit.position.z 

//     if(emailOrbitPath){
//         emailOrbitPath.position.x = contactOrbit.position.x
//         emailOrbitPath.position.y = contactOrbit.position.y
//         emailOrbitPath.position.z = contactOrbit.position.z
//     }

//     if(youtubeOrbitPath){
//         youtubeOrbitPath.position.x = contactOrbit.position.x
//         youtubeOrbitPath.position.y = contactOrbit.position.y
//         youtubeOrbitPath.position.z = contactOrbit.position.z
//     }
    
//     cassiniGroup.position.x = contactOrbit.position.x + (cassiniAmplitude * Math.sin((elapsedTime * cassiniSpeed) + cassiniOffset))
//     cassiniGroup.position.z = contactOrbit.position.z + (cassiniAmplitude * Math.cos((elapsedTime * cassiniSpeed) + cassiniOffset))
//     cassiniGroup.position.y = contactOrbit.position.y + (cassiniAmplitude * Math.sin((elapsedTime * cassiniSpeed) + cassiniOffset))

//     cassiniGroup.rotation.y = elapsedTime * 0.25
//     cassiniGroup.rotation.x = elapsedTime * 0.005

//     const youtubeMoonRadius = (Math.sin(contactRadians) * youtubeAmplitude) / (Math.tan(contactRadians))

//     //youtubeGroup.rotation.set(90 * (Math.PI/180), 90 * (Math.PI/180), 0)
//     youtubeGroup.rotation.y = elapsedTime * .25
//     youtubeGroup.position.x = contactOrbit.position.x + (youtubeMoonRadius * Math.sin((elapsedTime * youtubeSpeed) + youtubeOffset))
//     youtubeGroup.position.z = contactOrbit.position.z + (youtubeAmplitude * Math.cos((elapsedTime * youtubeSpeed) + youtubeOffset))
//     youtubeGroup.position.y = contactOrbit.position.y + (youtubeAmplitude * Math.sin(contactRadians) * Math.sin((elapsedTime * youtubeSpeed) + youtubeOffset))

//     if(instaOrbitPath){
//         instaOrbitPath.position.x = contactOrbit.position.x
//         instaOrbitPath.position.y = contactOrbit.position.y
//         instaOrbitPath.position.z = contactOrbit.position.z
//     }

//     const instaMoonRadius = (Math.sin(contactRadians) * instaAmplitude) / (Math.tan(contactRadians))
//     //instaGroup.rotation.set(90 * (Math.PI/180), 90 * (Math.PI/180), 0)
//     instaGroup.rotation.y = elapsedTime * .8
//     instaGroup.position.x = contactOrbit.position.x + (instaMoonRadius * Math.sin((elapsedTime * instaSpeed) + instaOffset))
//     instaGroup.position.z = contactOrbit.position.z + (instaAmplitude * Math.cos((elapsedTime * instaSpeed) + instaOffset))
//     instaGroup.position.y = contactOrbit.position.y + (instaAmplitude * Math.sin(contactRadians) * Math.sin((elapsedTime * instaSpeed) + instaOffset))

//     if(linkedInOrbitPath){
//         linkedInOrbitPath.position.x = contactOrbit.position.x
//         linkedInOrbitPath.position.y = contactOrbit.position.y
//         linkedInOrbitPath.position.z = contactOrbit.position.z
//     }

//     const linkedInMoonRadius = (Math.sin(contactRadians) * linkedInAmplitude) / (Math.tan(contactRadians))
//     linkedInGroup.rotation.set(0, 0, contactRadians)
//     linkedInGroup.position.x = contactOrbit.position.x + (linkedInMoonRadius * Math.sin((elapsedTime * linkedInSpeed) + linkedInOffset))
//     linkedInGroup.position.z = contactOrbit.position.z + (linkedInAmplitude * Math.cos((elapsedTime * linkedInSpeed) + linkedInOffset))
//     linkedInGroup.position.y = contactOrbit.position.y + (linkedInAmplitude * Math.sin(contactRadians) * Math.sin((elapsedTime * linkedInSpeed) + linkedInOffset))

// //
//     const emailMoonRadius = (Math.sin(contactRadians) * emailAmplitude) / (Math.tan(contactRadians))
//     emailGroup.rotation.set(0, 0, contactRadians)
//     emailGroup.position.x = contactOrbit.position.x + (emailMoonRadius * Math.sin((elapsedTime * emailSpeed) + emailOffset))
//     emailGroup.position.z = contactOrbit.position.z + (emailAmplitude * Math.cos((elapsedTime * emailSpeed) + emailOffset))
//     emailGroup.position.y = contactOrbit.position.y + (emailAmplitude * Math.sin(contactRadians) * Math.sin((elapsedTime * emailSpeed) + emailOffset))

//     // photo moon orbits
//     //planetPhotography
//     //.rotation.y += elapsedTime
//     planetPhotography
// .position.x = photographyOrbit.position.x
//     planetPhotography
// .position.y = photographyOrbit.position.y
//     planetPhotography
// .position.z = photographyOrbit.position.z

//     //boxHelper.update()

//     if(petOrbitPath){
//         petOrbitPath.position.x = photographyOrbit.position.x
//         petOrbitPath.position.y = photographyOrbit.position.y
//         petOrbitPath.position.z = photographyOrbit.position.z
//     }

//     const petMoonRadius = (Math.sin(photoRadians) * petAmplitude) / (Math.tan(photoRadians)) 
//     //dogModel.rotation.set(0,0,photoRadians)
//     //dogModel.position.x = photographyOrbit.position.x + (petMoonRadius * Math.sin((elapsedTime * petSpeed) + petOffset)) // X position of the moon
//     //dogModel.position.z = photographyOrbit.position.z + (petAmplitude * Math.cos((elapsedTime * petSpeed) + petOffset)) // Z position of the moon
//     //dogModel.position.y = photographyOrbit.position.y + (petAmplitude * Math.sin(photoRadians) * Math.sin((elapsedTime * petSpeed) + petOffset))

//     petMoon.rotation.set(0,0, (photoRadians + 20.0))
//     petMoon.rotation.y = elapsedTime * 0.5
    
//     petMoon.position.x = photographyOrbit.position.x + (petMoonRadius * Math.sin((elapsedTime * petSpeed) + petOffset)) // X position of the moon
//     petMoon.position.z = photographyOrbit.position.z + (petAmplitude * Math.cos((elapsedTime * petSpeed) + petOffset)) // Z position of the moon
//     petMoon.position.y = photographyOrbit.position.y + (petAmplitude * Math.sin(photoRadians) * Math.sin((elapsedTime * petSpeed) + petOffset))

//     if(productOrbitPath){
//         productOrbitPath.position.x = photographyOrbit.position.x
//         productOrbitPath.position.y = photographyOrbit.position.y
//         productOrbitPath.position.z = photographyOrbit.position.z
//     }

//     // Calculate the moon's position around photographyOrbit
//     const productMoonRadius = (Math.sin(photoRadians) * productAmplitude) / (Math.tan(photoRadians)) 
//     productMoon.rotation.y = elapsedTime * 0.25
//     productMoon.position.x = photographyOrbit.position.x + (productMoonRadius * Math.sin((elapsedTime * productSpeed) + productOffset)) // X position of the moon
//     productMoon.position.z = photographyOrbit.position.z + (productAmplitude * Math.cos((elapsedTime * productSpeed) + productOffset)) // Z position of the moon
//     productMoon.position.y = photographyOrbit.position.y + (productAmplitude * Math.sin(photoRadians) * Math.sin((elapsedTime * productSpeed) + productOffset)) // Y position based on tilt

//     //console.log(productAmplitude * Math.sin(photoAngle * (Math.PI/180)))
//     if(wildlifeOrbitPath){
//         wildlifeOrbitPath.position.x = photographyOrbit.position.x
//         wildlifeOrbitPath.position.y = photographyOrbit.position.y
//         wildlifeOrbitPath.position.z = photographyOrbit.position.z
//     }

//     const wildlifeMoonRadius = (Math.sin(photoRadians) * wildlifeAmplitude) / (Math.tan(photoRadians))
//     wildlifeMoon.rotation.y = elapsedTime * 0.05
//     wildlifeMoon.position.x = photographyOrbit.position.x + (wildlifeMoonRadius * Math.sin((elapsedTime * wildlifeSpeed) + wildlifeOffset))
//     wildlifeMoon.position.z = photographyOrbit.position.z + (wildlifeAmplitude * Math.cos((elapsedTime * wildlifeSpeed) + wildlifeOffset))
//     wildlifeMoon.position.y = photographyOrbit.position.y + (wildlifeAmplitude * Math.sin(photoRadians) * Math.sin((elapsedTime * wildlifeSpeed) + wildlifeOffset))
    
//     if(portraitOrbitPath){
//         portraitOrbitPath.position.x = photographyOrbit.position.x
//         portraitOrbitPath.position.y = photographyOrbit.position.y
//         portraitOrbitPath.position.z = photographyOrbit.position.z
//     }

//     const portraitMoonRadius = (Math.sin(photoRadians) * portraitAmplitude) / (Math.tan(photoRadians))
//     portraitMoon.rotation.y = elapsedTime * 0.04
//     portraitMoon.position.x = photographyOrbit.position.x + (portraitMoonRadius * Math.sin((elapsedTime * portraitSpeed) + portraitOffset))
//     portraitMoon.position.z = photographyOrbit.position.z + (portraitAmplitude * Math.cos((elapsedTime * portraitSpeed) + portraitOffset))
//     portraitMoon.position.y = photographyOrbit.position.y + (portraitAmplitude * Math.sin(photoRadians) * Math.sin((elapsedTime * portraitSpeed) + portraitOffset))
    
//     if(landscapeOrbitPath){
//         landscapeOrbitPath.position.x = photographyOrbit.position.x
//         landscapeOrbitPath.position.y = photographyOrbit.position.y
//         landscapeOrbitPath.position.z = photographyOrbit.position.z
//     }

//     const landscapeMoonRadius = (Math.sin(photoRadians) * landscapeAmplitude) / (Math.tan(photoRadians))
//     landscapeMoon.rotation.y = elapsedTime * 0.3
//     landscapeMoon.position.x = photographyOrbit.position.x + (landscapeMoonRadius * Math.sin((elapsedTime * landscapeSpeed) + landscapeOffset))
//     landscapeMoon.position.z = photographyOrbit.position.z + (landscapeAmplitude * Math.cos((elapsedTime * landscapeSpeed) + landscapeOffset))
//     landscapeMoon.position.y = photographyOrbit.position.y + (landscapeAmplitude * Math.sin(photoRadians) * Math.sin((elapsedTime * landscapeSpeed) + landscapeOffset))

//     //anim
//     planetAnimation.position.x = animOrbit.position.x
//     planetAnimation.position.y = animOrbit.position.y
//     planetAnimation.position.z = animOrbit.position.z

//     const animMoonAOrbitRadius = (Math.sin(animTilt) * mayaAmplitude) / (Math.tan(animTilt))
//     animMoonA.position.x = animOrbit.position.x + (animMoonAOrbitRadius * Math.sin((elapsedTime * mayaSpeed) + mayaOffset))
//     animMoonA.position.z = animOrbit.position.z + (mayaAmplitude * Math.cos((elapsedTime * mayaSpeed) + mayaOffset))
//     animMoonA.position.y = animOrbit.position.y + (mayaAmplitude * Math.sin(animTilt) * Math.sin((elapsedTime * mayaSpeed) + mayaOffset))

//     const animationMoonRiggingMeshOrbitRadius = (Math.sin(animTilt) * aeAmplitude) / (Math.tan(animTilt))
//     animationMoonRiggingMesh.position.x = animOrbit.position.x + (animationMoonRiggingMeshOrbitRadius * Math.sin((elapsedTime * aeSpeed) + aeOffset))
//     animationMoonRiggingMesh.position.z = animOrbit.position.z + (aeAmplitude * Math.cos((elapsedTime * aeSpeed) + aeOffset))
//     animationMoonRiggingMesh.position.y = animOrbit.position.y + (aeAmplitude * Math.sin(animTilt) * Math.sin((elapsedTime * aeSpeed) + aeOffset))
    
//     const animationMoonAnimationOrbitRadius = (Math.sin(animTilt) * animationMoonAmplitude) / (Math.tan(animTilt))
//     animationMoonAnimationMesh.position.x = animOrbit.position.x + (animationMoonAnimationOrbitRadius * Math.sin((elapsedTime * animationMoonOrbitSpeed) + animationMoonOffset))
//     animationMoonAnimationMesh.position.z = animOrbit.position.z + (animationMoonAmplitude * Math.cos((elapsedTime * animationMoonOrbitSpeed) + animationMoonOffset))
//     animationMoonAnimationMesh.position.y = animOrbit.position.y + (animationMoonAmplitude * Math.sin(animTilt) * Math.sin((elapsedTime * animationMoonOrbitSpeed) + animationMoonOffset))

//     //

//     const animationMoonEditOrbitRadius = (Math.sin(animTilt) * editMoonAmplitude) / (Math.tan(animTilt))
//     animationMoonEditMesh.position.x = animOrbit.position.x + (animationMoonEditOrbitRadius * Math.sin((elapsedTime * editMoonOrbitSpeed) + editMoonOffset))
//     animationMoonEditMesh.position.z = animOrbit.position.z + (editMoonAmplitude * Math.cos((elapsedTime * editMoonOrbitSpeed) + editMoonOffset))
//     animationMoonEditMesh.position.y = animOrbit.position.y + (editMoonAmplitude * Math.sin(animTilt) * Math.sin((elapsedTime * editMoonOrbitSpeed) + editMoonOffset))
    

//     if(mayaOrbitPath){
//         mayaOrbitPath.position.x = animOrbit.position.x
//         mayaOrbitPath.position.y = animOrbit.position.y
//         mayaOrbitPath.position.z = animOrbit.position.z
//     }


//     if(aeOrbitPath){
//         aeOrbitPath.position.x = animOrbit.position.x
//         aeOrbitPath.position.y = animOrbit.position.y
//         aeOrbitPath.position.z = animOrbit.position.z
//     }

//     if(animationMoonOrbitPath){
//         animationMoonOrbitPath.position.x = animOrbit.position.x
//         animationMoonOrbitPath.position.y = animOrbit.position.y
//         animationMoonOrbitPath.position.z = animOrbit.position.z
//     }

//     if(editMoonOrbitPath){
//         editMoonOrbitPath.position.x = animOrbit.position.x
//         editMoonOrbitPath.position.y = animOrbit.position.y
//         editMoonOrbitPath.position.z = animOrbit.position.z
//     }

//     // Raycaster
//     if(raycastEnabled){
//         raycaster.setFromCamera(mouse, camera)

//         const intersects = raycaster.intersectObjects(clickable)

//         for(const obj of clickable){
//             obj.scale.set(1,1,1)
//         }

//         for(const intersect of intersects){
//             intersect.object.scale.set(1.5, 1.5, 1.5)
//         }

//         if(intersects.length){ 
//             if(currentIntersect === null){ 
//                 console.log("enter") 
             
//             } 
//             currentIntersect = intersects[0] 
//         } 
//         else{ 
//             if(currentIntersect){ 
//                 //mouse leave 
//                 console.log(`leave ${currentIntersect.object.name || 'unnamed object'}`) 
//             } 
//             currentIntersect = null 
//         }
//     }
    
//     //flyControls.update(delta)
//     orbitControls.update(delta)

//     renderer.render(scene, camera) 
    
//     window.requestAnimationFrame(tick) 
// } 
//tick()
