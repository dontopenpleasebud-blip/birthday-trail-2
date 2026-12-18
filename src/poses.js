// Shared atlas order for the GLB rig, rendered frames and studio.
export const poses={idle:3,walk:10,sad:5,jump:5,dive:6,clap:8,wave:6,listen:4,carry:4,whisper:7,secret:5,hug:8}
export const ease=x=>{x=Math.max(0,Math.min(1,x));return x*x*(3-2*x)}
