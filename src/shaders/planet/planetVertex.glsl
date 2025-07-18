// Planet Photography Shader
uniform float uPositionFrequency;
uniform float uStrength;

attribute vec4 tangent;
varying vec2 vUv;
varying float vWobble;

float amplitude = 0.9;

#include ../includes/simplexNoise4d.glsl

float getWobble(vec3 position){
    
    
    return simplexNoise4d(vec4(
        position.x * (uPositionFrequency * 0.5),
        position.y * (uPositionFrequency * 5.0),
        position.z * uPositionFrequency,
        0.0
    )) * uStrength;
}

void main()
{
    vec3 biTangent = cross(normal, tangent.xyz);
    
    float shift = 0.01;
    vec3 positionA =  csm_Position + tangent.xyz * shift;
    vec3 positionB =  csm_Position + biTangent * shift;

    // float wobble = simplexNoise4d(vec4(
    //     csm_Position,
    //     0.0
    // ));
    float wobble = getWobble(csm_Position);
    csm_Position += wobble * normal;
    positionA += getWobble(positionA) * normal;
    positionB += getWobble(positionB) * normal;
    //csm_Position.y += sin(csm_Position.y * 10.0) * 0.5;
    

    // compute normals
    vec3 toA = normalize(positionA - csm_Position);
    vec3 toB = normalize(positionB - csm_Position);

    csm_Normal = cross(toA, toB);
    // Varyings
    vUv = uv;
    vWobble = wobble / uStrength;
}