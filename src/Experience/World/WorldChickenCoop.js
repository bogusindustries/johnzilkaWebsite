// Everything in the chicken coop scene: the model, the ground and the lights
import * as THREE from "three"
import Experience from "../Experience.js"

// The model is scaled to this height, so a replacement can be made in any units
const MODEL_HEIGHT = 3.5

export default class WorldChickenCoop{
    constructor(){
        this.experience = new Experience()
        this.scene = this.experience.scene
        this.resources = this.experience.resources
        this.camera = this.experience.camera.instance
        this.controls = this.experience.camera.controls

        this.setCamera()
        this.setLights()
        this.setGround()

        // Runs after everything in sourcesChickenCoop.js has loaded
        this.resources.addEventListener("ready", () => {
            this.setModel()
        })
    }

    setCamera(){
        // Orbit around the middle of the coop, not the ground
        this.controls.target.set(0, MODEL_HEIGHT / 2, 0)
        this.controls.rotateSpeed = 0.6
        this.controls.minDistance = 5
        this.controls.maxPolarAngle = Math.PI * 0.49 // Stay above the ground
        this.controls.update()
    }

    setLights(){
        this.scene.background = new THREE.Color(0x24292f) // Dark for the white page text, neutral so the blue coop stands out

        this.skyLight = new THREE.HemisphereLight(0xffffff, 0x6b7a4a, 1.5)
        this.scene.add(this.skyLight)

        this.sunLight = new THREE.DirectionalLight(0xfff1d6, 3)
        this.sunLight.position.set(5, 8, 6)
        this.sunLight.castShadow = true
        this.sunLight.shadow.mapSize.set(2048, 2048)
        this.sunLight.shadow.normalBias = 0.03
        this.scene.add(this.sunLight)
    }

    setGround(){
        this.ground = new THREE.Mesh(
            new THREE.CircleGeometry(1, 64),
            new THREE.MeshStandardMaterial({ color: 0x6f8f4e, roughness: 1 })
        )
        this.ground.rotation.x = -Math.PI / 2
        this.ground.receiveShadow = true
        this.scene.add(this.ground)
    }

    setModel(){
        // A .glb file loads as an object with a scene inside. An .fbx is the model itself.
        const file = this.resources.items.chickenCoopModel
        this.model = file.scene ?? file

        // Scale to MODEL_HEIGHT, then center it and rest it on the ground
        const box = new THREE.Box3().setFromObject(this.model)
        this.model.scale.multiplyScalar(MODEL_HEIGHT / (box.max.y - box.min.y))
        box.setFromObject(this.model)
        const center = box.getCenter(new THREE.Vector3())
        this.model.position.x -= center.x
        this.model.position.y -= box.min.y
        this.model.position.z -= center.z

        this.model.traverse((child) => {
            if(child.isMesh){
                child.castShadow = true
                child.receiveShadow = true
            }
        })
        this.scene.add(this.model)
        this.fitScene(box.getSize(new THREE.Vector3()))
    }

    // Match the camera, ground and shadows to the size of the model
    fitScene(size){
        const reach = Math.max(size.x, size.z) / 2
        const corner = Math.hypot(size.x, size.z) / 2

        this.ground.scale.setScalar(corner * 1.6)

        // Use the narrower of the two view angles, so it also fits on phones
        const halfHeight = THREE.MathUtils.degToRad(this.camera.fov / 2)
        const halfWidth = Math.atan(Math.tan(halfHeight) * this.camera.aspect)
        const distance = reach * 1.2 / Math.sin(Math.min(halfHeight, halfWidth))
        const target = this.controls.target
        this.camera.position.sub(target).setLength(distance).add(target)
        this.controls.maxDistance = distance * 1.5
        this.controls.update()

        const shadow = this.sunLight.shadow.camera
        shadow.left = shadow.bottom = -corner
        shadow.right = shadow.top = corner
        this.sunLight.position.setLength(corner * 2)
        shadow.far = corner * 4
        shadow.updateProjectionMatrix()
    }

    // Experience calls this every frame. Animation will go here later.
    update(){}
}
