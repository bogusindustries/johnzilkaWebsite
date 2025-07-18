// Animation Moon - Edit

uniform vec3 uColorLow;
uniform vec3 uColorHigh;

uniform float uColorLowRoughness;
uniform float uColorHighRoughness;

varying vec2 vUv;
varying float vWobble;

#include ../includes/simplexNoise4d.glsl
void main()
{
    float colorMix = smoothstep(- 1.0, 1.0, vWobble);
    csm_DiffuseColor.rgb = mix(uColorLow, uColorHigh, colorMix);
    
    float roughness = mix(uColorLowRoughness, uColorHighRoughness, colorMix);
    csm_Roughness = roughness;
}