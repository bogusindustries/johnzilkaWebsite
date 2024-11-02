import * as THREE from "three"

//create a Three.js Scene 
const scene = new THREE.Scene() 
const geometry = new THREE.BoxGeometry(1, 1, 1) 
const material = new THREE.MeshPhysicalMaterial({
    color: 0xffffff,
    roughness: 0.5,
}) 
const mesh = new THREE.Mesh(geometry, material) 
mesh.castShadow=true
mesh.receiveShadow=true
scene.add(mesh) 

const planeGeo = new THREE.PlaneGeometry(100,100, 2, 2)
const planeMesh = new THREE.Mesh(planeGeo, material)
planeMesh.castShadow=true
planeMesh.receiveShadow=true
planeMesh.position.set(0,-1,0)
planeMesh.rotation.x = -90 * (Math.PI / 180)
scene.add(planeMesh)

const planetGeo = new THREE.SphereGeometry(1, 16, 16)
const planetMesh = new THREE.Mesh(planetGeo, material)
planetMesh.position.set(1,1,-25)
scene.add(planetMesh)

//const light = new THREE.DirectionalLight(0xffffff, 1);
const planetLight = new THREE.SpotLight(0xffffff, 35, 15, Math.PI * 0.2, 0.2, 2)
planetLight.position.set(-5, 6, -20) // Adjust position as needed
planetLight.target.position.set(1,1,-25)
scene.add(planetLight.target)
planetLight.castShadow = true

// Configure shadow properties
planetLight.shadow.mapSize.width = 1024 // Resolution of the shadow map
planetLight.shadow.mapSize.height = 1024
planetLight.shadow.camera.near = 1   // Near clipping plane for shadows
planetLight.shadow.camera.far = 12    // Far clipping plane for shadows

scene.add(planetLight);

const planetLightHelper = new THREE.SpotLightHelper(planetLight)
scene.add(planetLightHelper)

const planetLightShadpwHelper = new THREE.CameraHelper(planetLight.shadow.camera)
scene.add(planetLightShadpwHelper)


//const light = new THREE.DirectionalLight(0xffffff, 1);
const light = new THREE.SpotLight(0xffffff, 10, 10, Math.PI * 0.3, 0.1, 2)
light.position.set(1, 2, 0) // Adjust position as needed
light.castShadow = true

// Configure shadow properties
light.shadow.mapSize.width = 1024 // Resolution of the shadow map
light.shadow.mapSize.height = 1024
light.shadow.camera.near = 1   // Near clipping plane for shadows
light.shadow.camera.far = 5     // Far clipping plane for shadows

scene.add(light);

const dirHelper = new THREE.DirectionalLightHelper(light, 1)
scene.add(dirHelper)

const shadowHelper = new THREE.CameraHelper(light.shadow.camera)
scene.add(shadowHelper)

//Camera 
const aspectRatio = { 
    width: 800, 
    height: 600, 
} 
const camera = new THREE.PerspectiveCamera(27, aspectRatio.width / aspectRatio.height) 
//position camera 
camera.position.z = 20 
camera.position.y = 3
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
renderer.setSize(aspectRatio.width, aspectRatio.height) 
renderer.shadowMap.enabled = true
renderer.physicallyCorrectLights = true
//render scene 

let time = Date.now() 
//animation 
//tick is basically an update function 
const tick = () =>{
    //current render frame time 
    const currentTime = Date.now()
    //difference between "last frame" (time)
    const deltaTime = currentTime - time
    // set time to current time to use in next frame
    time = currentTime
    //update objects 
    mesh.rotation.y += 0.01 
    mesh.rotation.x += 0.01 

   
    //render 
    renderer.render(scene, camera) 
    //loop 
    window.requestAnimationFrame(tick) 
} 
tick()
