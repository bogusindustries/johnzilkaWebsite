import { EventDispatcher } from "three"

export default class Time extends EventDispatcher{
    constructor(){
        super()
        console.log("Time Class")
        this.start = Date.now()
        this.current = this.start
        this.elapsed = 0
        this.delta = 16 //~16 milliseconds between 60fps prevents potential bug
        window.requestAnimationFrame(()=>{
            this.tick
        })
    }

    tick(){
        const currentTime = Date.now()
        this.delta = currentTime - this.current
        this.current = currentTime
        this.elapsed = this.current - this.start

        this.dispatchEvent({
            type: 'tick',
            message: 'dispatch tick event'
        })

        window.requestAnimationFrame(()=>{
            this.tick()
        })
    }
}