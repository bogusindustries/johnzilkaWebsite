import * as THREE from "three"
import Sizes from "./Utils/Sizes.js"

let instance = null

export default class Experience{
    constructor(canvas){
        if(instance){
            return instance
        }
        instance = this

        this.canvas = canvas
        this.sizes = new Sizes()
        //time
        this.scene = new THREE.Scene()

        this.sizes.addEventListener("resize", function(event){
            console.log(event.message)
        })
    }
}

// const car = new Car();
// car.addEventListener( 'start', function ( event ) {
// 	alert( event.message );
// } );

// car.start();