export default [
    {
        name: "contactModels",
        type: "fbx",
        path: "models/Social_Media_Icons_v02.fbx"
    },
    {
        name: "orbitModel",
        type: "fbx",
        path: "models/nurbsCircle.fbx"
    },
    { 
        name: "cassini",
        type: "fbx",
        path: "models/Cassini.fbx"
    },
    {
        name: "foilNormalTexture",
        type: "texture",
        path: "textures/foil_n.png"
    },
    // {
    //     name: "dog",
    //     type: "fbx",
    //     path: "models/dogRun.fbx"
    // },
    // {
    //     name: "dogColorTexture",
    //     type: "texture",
    //     path: "textures/Labrador.jpg"
    // },
    {//environment sphere map
        name: "environmentMapTexture",
        type: "cubeTexture",
        path: [
            "planetMaps/Env_MilkyWay/px.png",
            "planetMaps/Env_MilkyWay/nx.png",
            "planetMaps/Env_MilkyWay/py.png",
            "planetMaps/Env_MilkyWay/ny.png",
            "planetMaps/Env_MilkyWay/pz.png",
            "planetMaps/Env_MilkyWay/nz.png",
        ]
    },
    {
        name: "environmentMapTextureStars",
        type: "cubeTexture",
        path: [
            "planetMaps/Env_Stars/px.png",
            "planetMaps/Env_Stars/nx.png",
            "planetMaps/Env_Stars/py.png",
            "planetMaps/Env_Stars/ny.png",
            "planetMaps/Env_Stars/pz.png",
            "planetMaps/Env_Stars/nz.png",
        ]
    },
    {
        name: "sunTexture",
        type: "texture",
        path: "planetMaps/sun_1k.jpg"
    },
]