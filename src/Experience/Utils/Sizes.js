import { EventDispatcher } from "three";

export default class Sizes extends EventDispatcher{
    constructor(){
        super()

        this.width = window.innerWidth
        this.heigt = window.innerHeight
        this.pixelRatio = Math.min(window.devicePixelRatio, 2)

        this.resizeEvent = new Event("resize")

        window.addEventListener("resize", () =>{
            this.width = window.innerWidth
            this.height = window.innerHeight
            this.pixelRatio = Math.min(window.defvieOixelRatio, 2)

            this.dispatchEvent({
                type: 'resize',
                message: 'dispatch resize event'
            })
        })
    }
}

// import EventEmitter from './EventEmitter.js'
// export default class Sizes extends EventEmitter{
//     constructor(){
//         super()
    
//         //Setup
//         this.width = window.innerWidth
//         this.height = window.innerHeight
//         this.pixelRatio = Math.min(window.devicePixelRatio, 2)

//         //resize event
//         window.addEventListener("resize", () => {
//             this.width = window.innerWidth
//             this.height = window.innerHeight
//             this.pixelRatio = Math.min(window.devicePixelRatio, 2)

//             this.trigger('resize')
//         })
//     }
// }