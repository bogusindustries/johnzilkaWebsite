import * as THREE from "three"
import { OrbitControls } from "three/examples/jsm/controls/OrbitControls.js"
import { FlyControls } from "three/examples/jsm/controls/FlyControls.js"
import { FBXLoader } from "three/examples/jsm/loaders/FBXLoader.js"

const loadingManager = new THREE.LoadingManager()
const textureLoader = new THREE.TextureLoader(loadingManager)
const modelLoader = new FBXLoader(loadingManager)

//create a Three.js Scene 
const scene = new THREE.Scene() 

//materials
const basicMat = new THREE.MeshBasicMaterial({
    color: 0xffffff,
})

const redMat = new THREE.MeshPhysicalMaterial({
    color: 0xff0000,
})

const sunColor = textureLoader.load("./planetMaps/sun_2k.jpg")
const sunMat = new THREE.MeshPhysicalMaterial({
    color:0xffffff,
    emissive: 0xffffff,
    emissiveIntensity: 1,
    emissiveMap: sunColor
})

const geometry = new THREE.BoxGeometry(1, 1, 1) 
const material = new THREE.MeshPhysicalMaterial({
    color: 0xffffff,
    roughness: 0.5,
}) 

const planeGeo = new THREE.PlaneGeometry(200,200, 2, 2)
const planeMesh = new THREE.Mesh(planeGeo, material)
planeMesh.castShadow=true
planeMesh.receiveShadow=true
planeMesh.position.set(0,-40,0)
planeMesh.rotation.x = -90 * (Math.PI / 180)
scene.add(planeMesh)

const sunGeo = new THREE.SphereGeometry(10, 32, 32)
const sunMesh = new THREE.Mesh(sunGeo, sunMat)
sunMesh.position.set(0,0,0)
scene.add(sunMesh)

//const contactGeo = new THREE.SphereGeometry(1, 16, 16)
const contactMesh = new THREE.Mesh(
    new THREE.SphereGeometry(1, 16, 16), 
    material
)
contactMesh.castShadow = true
contactMesh.receiveShadow = true
scene.add(contactMesh)

const cameraMesh = new THREE.Mesh(
    new THREE.SphereGeometry(1, 16, 16), 
    material
)
cameraMesh.castShadow = true
cameraMesh.receiveShadow = true
scene.add(cameraMesh)

const animMesh = new THREE.Mesh(
    new THREE.BoxGeometry(1,1,1), 
    material
)
animMesh.castShadow = true
animMesh.receiveShadow = true
scene.add(animMesh)

//planet orbits
const contactOrbit = new THREE.Group()
scene.add(contactOrbit)
const contactOrbitAmplitude = 20
const contactOrbitSpeed = .1
const contactOrbitOffset = 0

const photographyOrbit = new THREE.Group()
scene.add(photographyOrbit)
const photoAmplitude = 30
const photoSpeed = .01
const photoOffset = 2

const animOrbit = new THREE.Group()
scene.add(animOrbit)
const animOrbitAmplitude = 40
const animSpeed = .025
const animOffset = 4

// Moon orbits
// Contact Moons
const youtubeAmplitude = 2
const youtubeSpeed = 1
const youtubeOffset = 0

const instaAmplitude = 3
const instaSpeed = .5
const instaOffset = 1

const linkedInAmp = 4
const linkedInSpeed = .25
const linkedInOffset = 2

const youtubeGroup = new THREE.Group()
const instaGroup = new THREE.Group()
const linkedInGroup = new THREE.Group()

modelLoader.load(
    "./models/Social_Media_Icons_V2.fbx",
    (fbx) =>{
        console.log(fbx)
        fbx.traverse((child)=>{
            if(child instanceof THREE.Mesh){
                let geo = child.geometry
                //let mat = basicMat
                //const mesh
                if(child.name == "YT"){
                    let mesh = new THREE.Mesh(geo, redMat)
                    mesh.castShadow = true
                    mesh.receiveShadow = true
                    youtubeGroup.add(mesh)
                }
                if(child.name == "Cube001"){
                    let mesh = new THREE.Mesh(geo,basicMat)
                    mesh.castShadow = true
                    mesh.receiveShadow = true
                    youtubeGroup.add(mesh)
                }

                if(child.name == "IG002"){
                    let mesh = new THREE.Mesh(geo, basicMat)
                    mesh.castShadow = true
                    mesh.receiveShadow = true
                    instaGroup.add(mesh)
                }
                if(child.name =="IG"){
                    let mesh = new THREE.Mesh(geo, redMat)
                    mesh.castShadow = true
                    mesh.receiveShadow = true
                    instaGroup.add(mesh)
                }
                //scene.add(mesh)
            }
        })
    }
)
youtubeGroup.scale.x = 0.1
youtubeGroup.scale.y = 0.1
youtubeGroup.scale.z = 0.1

youtubeGroup.rotation.x = 90 * (Math.PI/180)

scene.add(youtubeGroup)

instaGroup.scale.x = 0.1
instaGroup.scale.y = 0.1
instaGroup.scale.z = 0.1

instaGroup.rotation.x = 90 * (Math.PI/180)

scene.add(instaGroup)

const linkedInMesh = new THREE.Mesh(
    new THREE.BoxGeometry(.2, .2, .2), 
    material
)
linkedInMesh.castShadow = true
linkedInMesh.receiveShadow = true
linkedInGroup.add(linkedInMesh)
scene.add(linkedInGroup)

// photography moons
const petAmplitude = 2
const petSpeed = 0.06
const petOffset = 0

const productAmplitude = 3
const productSpeed = 0.05
const productOffset = 2

const wildlifeAmplitude = 4
const wildlifeSpeed = 0.04
const wildlifeOffset = 4

const portraitAmplitude = 5
const portraitSpeed = 0.03
const portraitOffset = 8

const landscapeAmplitude = 6
const landscapeSpeed = .02
const landscapeOffset = 16

const dogColor = textureLoader.load("./textures/Labrador.jpg")
let dogModel = new THREE.Mesh()

modelLoader.load(
    "./models/dogRun.fbx",
    (fbx) =>{
        console.log(fbx)
        fbx.traverse((child)=>{
            if(child instanceof THREE.Mesh){
                let geo = child.geometry
                let mat = new THREE.MeshPhysicalMaterial({
                    color:0xffffff,
                    map: dogColor,
                    //emissive: 0xffffff,
                    //emissiveIntensity: 1,
                    //emissiveMap: dogColor
                })
                dogModel = new THREE.Mesh(geo, mat)
                dogModel.castShadow = true
                dogModel.receiveShadow = true
                dogModel.scale.x = 0.01
                dogModel.scale.y = 0.01
                dogModel.scale.z = 0.01
                scene.add(dogModel)
            }
        })
    }
)

// Animation Moons
const productMoon = new THREE.Mesh(
    new THREE.SphereGeometry(.25, 16, 16), 
    material
)
productMoon.castShadow = true
productMoon.receiveShadow = true
scene.add(productMoon)

const wildlifeMoon = new THREE.Mesh(
    new THREE.SphereGeometry(0.25, 16, 16),
    material
)
wildlifeMoon.castShadow = true
wildlifeMoon.receiveShadow = true
scene.add(wildlifeMoon)

const portraitMoon = new THREE.Mesh(
    new THREE.SphereGeometry(0.25, 16, 16),
    material
)
portraitMoon.castShadow = true
portraitMoon.receiveShadow = true
scene.add(portraitMoon)

const landscapeMoon = new THREE.Mesh(
    new THREE.SphereGeometry(0.25, 16, 16),
    material
)
landscapeMoon.castShadow = true
landscapeMoon.receiveShadow = true
scene.add(landscapeMoon)

// Lights
const PointLight = new THREE.PointLight(0xffffcc, 2000, 400)
PointLight.castShadow = true
PointLight.shadow.mapSize.width = 2048
PointLight.shadow.mapSize.height = 2048
PointLight.position.set(0 ,0, 0)
scene.add(PointLight)

//Camera 
const aspectRatio = { 
    width: 800, 
    height: 600, 
} 

const sizes = {
    width: window.innerWidth,
    height: window.innerHeight
}

window.addEventListener("resize", () => {
    sizes.width = innerWidth
    sizes.height = innerHeight
    camera.aspect = sizes.width / sizes.height
    camera.updateProjectionMatrix()
    renderer.setSize(sizes.width, sizes.height)
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2))
})

const camera = new THREE.PerspectiveCamera(27, sizes.width / sizes.height) 

//position camera 
camera.position.z = 80 
camera.position.y = 80
camera.position.x = -3
camera.lookAt(0,0,0)
scene.add(camera) 
//renderer 
//get canvas DOM 
const canvas = document.querySelector(".webgl") 
const renderer = new THREE.WebGLRenderer({ 
    canvas: canvas 
}) 
//set size 
renderer.setSize(sizes.width, sizes.height) 
renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2))
renderer.shadowMap.enabled = true
renderer.physicallyCorrectLights = true
renderer.shadowMap.type = THREE.PCFSoftShadowMap
//render scene 

const flyControls = new FlyControls(camera, canvas)
flyControls.movementSpeed = 4
flyControls.domElement = canvas
flyControls.rollSpeed = Math.PI / 24
flyControls.dragToLook = false

let time = Date.now()
const clock = new THREE.Clock() 
//animation 
//tick is basically an update function 
const tick = () =>{
    const delta = clock.getDelta()
    const elapsedTime = clock.getElapsedTime()

    sunMesh.rotation.y += delta * 0.01

    //attr = amp(sin(time + offset))
    contactOrbit.position.x = contactOrbitAmplitude * Math.sin((elapsedTime * contactOrbitSpeed) + contactOrbitOffset)
    contactOrbit.position.y = 1 * Math.sin(elapsedTime * contactOrbitSpeed) + 0
    contactOrbit.position.z = contactOrbitAmplitude * Math.cos((elapsedTime * contactOrbitSpeed) + contactOrbitOffset)
    
    photographyOrbit.position.x = photoAmplitude * Math.sin((elapsedTime * photoSpeed) + photoOffset)
    photographyOrbit.position.y = 1 * Math.sin(elapsedTime * photoSpeed) + 0
    photographyOrbit.position.z = photoAmplitude * Math.cos((elapsedTime * photoSpeed) + photoOffset)
    
    //animOrbit
    animOrbit.position.x = animOrbitAmplitude * Math.sin((elapsedTime * animSpeed) + animOffset)

    animOrbit.position.z = animOrbitAmplitude * Math.cos((elapsedTime * animSpeed) + animOffset)

    // contanct Orbits
    contactMesh.position.x = contactOrbit.position.x 
    contactMesh.position.y = contactOrbit.position.y 
    contactMesh.position.z = contactOrbit.position.z 

    youtubeGroup.rotation.z -= 0.005
    youtubeGroup.position.x = contactOrbit.position.x + (youtubeAmplitude * Math.sin((elapsedTime * youtubeSpeed) + youtubeOffset))
    youtubeGroup.position.y = contactOrbit.position.y
    youtubeGroup.position.z = contactOrbit.position.z + (youtubeAmplitude * Math.cos((elapsedTime * youtubeSpeed)+ youtubeOffset))

    instaGroup.rotation.z -= 0.005
    instaGroup.position.x = contactOrbit.position.x + (instaAmplitude * Math.sin((elapsedTime * instaSpeed) + instaOffset))
    instaGroup.position.y = contactOrbit.position.y
    instaGroup.position.z = contactOrbit.position.z + (instaAmplitude * Math.cos((elapsedTime * instaSpeed) + instaOffset))

    linkedInGroup.rotation.z -= 0.004
    linkedInGroup.position.x = contactOrbit.position.x + (linkedInAmp * Math.sin((elapsedTime * linkedInSpeed) + linkedInOffset))
    linkedInGroup.position.y = contactOrbit.position.y
    linkedInGroup.position.z = contactOrbit.position.z + (linkedInAmp * Math.cos((elapsedTime * linkedInSpeed) + linkedInOffset))

    // photo moon orbits
    cameraMesh.position.x = photographyOrbit.position.x
    cameraMesh.position.y = photographyOrbit.position.y
    cameraMesh.position.z = photographyOrbit.position.z

    dogModel.position.x = photographyOrbit.position.x + (petAmplitude * Math.sin((elapsedTime * petSpeed) + petOffset))
    dogModel.position.y = photographyOrbit.position.y
    dogModel.position.z = photographyOrbit.position.z + (petAmplitude * Math.cos((elapsedTime * petSpeed) + petOffset))

    productMoon.position.x = photographyOrbit.position.x + productAmplitude * Math.sin((elapsedTime * productSpeed) + productOffset)
    productMoon.position.y = photographyOrbit.position.y
    productMoon.position.z = photographyOrbit.position.z + productAmplitude * Math.cos((elapsedTime * productSpeed) + productOffset)

    wildlifeMoon.position.x = photographyOrbit.position.x + wildlifeAmplitude * Math.sin((elapsedTime * wildlifeSpeed) + wildlifeOffset)
    wildlifeMoon.position.y = photographyOrbit.position.y
    wildlifeMoon.position.z = photographyOrbit.position.z + wildlifeAmplitude * Math.cos((elapsedTime * wildlifeSpeed) + wildlifeOffset)
    
    portraitMoon.position.x = photographyOrbit.position.x + portraitAmplitude * Math.sin((elapsedTime * portraitSpeed) + portraitOffset)
    portraitMoon.position.y = photographyOrbit.position.y
    portraitMoon.position.z = photographyOrbit.position.z + portraitAmplitude * Math.cos((elapsedTime * portraitSpeed) + portraitOffset)

    landscapeMoon.position.x = photographyOrbit.position.x + landscapeAmplitude * Math.sin((elapsedTime * landscapeSpeed) + landscapeOffset)
    landscapeMoon.position.y = photographyOrbit.position.y 
    landscapeMoon.position.z = photographyOrbit.position.z + landscapeAmplitude * Math.cos((elapsedTime * landscapeSpeed) + landscapeOffset)

    //anim
    animMesh.position.x = animOrbit.position.x
    animMesh.position.y = animOrbit.position.y
    animMesh.position.z = animOrbit.position.z



    flyControls.update(delta)

    renderer.render(scene, camera) 
    
    window.requestAnimationFrame(tick) 
} 
tick()
