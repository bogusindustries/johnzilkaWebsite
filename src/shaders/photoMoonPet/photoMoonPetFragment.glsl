uniform vec3 uColorLow;
uniform vec3 uColorHigh;

varying vec2 vUv;
varying float vWobble;

#include ../includes/simplexNoise4d.glsl
//#include <packing>
void main()
{
    float colorMix = smoothstep(- 1.0, 1.0, vWobble);
    //float roughnessMix = smoothstep(- 1.0, 1.0, vWobble);
    csm_DiffuseColor.rgb = mix(uColorLow, uColorHigh, colorMix);
    //csm_Roughness = sin(simplexNoise4d(vec4(vUv.x, vUv.y, 0.0, 0.0)));
    //csm_Roughness = roughnessMix;
    //gl_FragColor = packDepthToRGBA(gl_FragCoord.z);
}