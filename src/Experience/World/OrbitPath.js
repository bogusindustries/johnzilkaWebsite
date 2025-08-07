// for the circle fbx that represents the planet orbits
import * as THREE from "three"
import Experience from "../Experience"

export default class OrbitPath{
    constructor(){
        this.experience = new Experience()
        this.scene = this.experience.scene
        this.resources = this.experience.resources

        console.log("Orbit Path Model")
        this.resource = this.resources.items.orbitModel
        //console.log(this.resource)
        
        this.setMaterial()
        this.setModel()
        
    }

    setModel(){
        this.resource.traverse((child)=>{
            if(child instanceof THREE.Line){ // Nurbs Curve
                child.material = this.material
                this.model = child
                this.scene.add(this.model)
            }
        })
    }

    setMaterial(){
        this.material = new THREE.LineBasicMaterial({
            color: 0x555555,
            linewidth: 1
        })
    }
}