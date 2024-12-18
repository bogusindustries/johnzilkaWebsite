import * as THREE from "three"
import { GLTFLoader } from "three/examples/jsm/loaders/GLTFLoader.js"
import { FBXLoader } from "three/examples/jsm/loaders/FBXLoader.js"


export default class Resources extends THREE.EventDispatcher{
    constructor(sources){
        super()
        console.log("Resources Class")
        //options
        this.sources = sources
        
        //setup
        this.items = {}
        this.toLoad = this.sources.length
        this.loaded = 0

        //console.log(this.toLoad)

        this.setLoaders()
        this.startLoading()
    }

    setLoaders(){
        this.loaders = {}
        this.loaders.gltfLoader = new GLTFLoader()
        this.loaders.fbxLoader = new FBXLoader()
        this.loaders.textureLoader = new THREE.TextureLoader()
        this.loaders.cubeTextureLoader = new THREE.CubeTextureLoader()
    }

    startLoading(){
        for(const source of this.sources){
            if(source.type === "fbx"){
                this.loaders.fbxLoader.load(
                    source.path,
                    (file) => {
                        this.sourceLoaded(source, file)
                        // file.traverse((child)=>{
                        //     if(child instanceof THREE.Mesh){
                        //         console.log(child.name)
                        //         //this.sourceLoaded(source, file)
                        //     }
                        // })
                    },
                    () =>{
                        console.log("loading fbx resources class")
                    },
                    (e) =>{
                        console.log("fbx error")
                        console.log(e)
                    }
                )
            }
            else if(source.type === "gltfModel"){
                this.loaders.gltfLoader.load(
                    source.path,
                    (file) => {
                        console.log(file)
                    },
                    () =>{
                        console.log("loading gltf")
                    },
                    (e) =>{
                        console.log("gltf error")
                        console.log(e)
                    }
                )
            }
            else if(source.type === "texture"){
                this.loaders.textureLoader.load(
                    source.path,
                    (file) =>{
                        console.log(source, file)
                        this.sourceLoaded(source, file)
                    }
                )
            }
            else if(source.type === "cubeTexture"){
                this.loaders.cubeTextureLoader.load(
                    source.path,
                    (file) =>{
                        console.log(source, file)
                        this.sourceLoaded(source, file)
                    }
                )
            }
        }
    }

    sourceLoaded(source, file){
        this.items[source.name] = file
        this.loaded++
        console.log(this.toLoad)
        console.log(this.loaded)
        console.log(source.name)
        if(this.loaded === this.toLoad){
            //this.trigger('ready')
            this.dispatchEvent({
                type: 'ready',
                message: 'dispatch ready event'
            })
        }
    }
}