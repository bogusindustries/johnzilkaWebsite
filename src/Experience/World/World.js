import Experience from '../Experience.js'
//import Environment from "./Environment.js"
//import Floor from "./Floor.js"
//import Fox from "./Fox.js"

export default class World{
    constructor(){
        console.log("World Class")
        this.experience = new Experience()
        this.scene = this.experience.scene
        this.resources = this.experience.resources

        // wait for resources to load
        // this.resources.on("ready", ()=>{
        //     console.log("resources are ready")
        //     this.floor = new Floor()
        //     this.fox = new Fox()
        //     this.environment = new Environment()
            
        // })
        this.resources.addEventListener("ready", (event) => {
            console.log(event.message)
            //this.resize()
        })
    }

    // update(){
    //     if(this.fox){
    //         this.fox.update()
    //     }
    // }
}