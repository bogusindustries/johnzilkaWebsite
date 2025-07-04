uniform vec3 uColorA;
uniform vec3 uColorB;

varying vec2 vUv;
varying float vWobble;

#include ../includes/simplexNoise4d.glsl
void main()
{
    float colorMix = smoothstep(- 1.0, 1.0, vWobble);
    csm_DiffuseColor.rgb = mix(uColorA, uColorB, colorMix);
    //csm_DiffuseColor.rgb = vec3(1.0, 1.0, 1.0);
    //csm_DiffuseColor.rgb = vec3(vWobble);
    //csm_DiffuseColor.rgb = step(0.0, sin(vUv.y * 50.0));
    //csm_Metalness = step(0.0, sin(vUv.y * 50.0));
    //csm_Metalness = sin(simplexNoise4d(vec4(vUv.x, vUv.y, 0.0, 0.0)));
    
    
    //csm_DiffuseColor.rgb = vec3(step(0.0, sin(vUv.y * 50.0) + .9), step(0.0, sin(vUv.y * 50.0)), step(0.0, sin(vUv.y * 50.0)));
    // float strength = mod(vUv.y * 10.0, 1.0);
    // strength = step(0.8, strength);

    // csm_DiffuseColor.rgb = vec3(strength, strength, strength);
}