import * as T from 'three'

// Display-space lighting for the ruby. View-space normals keep the highlights
// independent of the turning shell. Refraction moves the light inside it.
export const vertex=`
varying vec3 nView;
varying vec3 localPoint;
void main(){
  nView=normalMatrix*normal;
  localPoint=position;
  gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);
}`
export const fragment=`
varying vec3 nView;
varying vec3 localPoint;
uniform float time;
float bell(float x){return exp(-x*x);}
float gleam(vec3 dir,vec3 light,float sharp){
  return pow(max(dot(dir,normalize(light)),0.),sharp);
}
void main(){
  vec3 n=normalize(nView),ray=vec3(0.,0.,-1.);
  vec3 r=reflect(ray,n);
  vec3 bent=refract(ray,n,.67);
  float f=clamp(n.z,0.,1.);
  float rim=pow(1.-f,2.);
  vec2 q=localPoint.xy+.57*bent.xy;
  float t=time*.71;
  float bloom=bell(length(q-vec2(.115*sin(t),-.18+.055*cos(t*1.31)))*2.);
  vec3 col=mix(vec3(.32,.006,.136),vec3(.98,.023,.21),smoothstep(.1,.99,f));
  col+=vec3(.11,.22,.19)*bloom*(.88+.12*cos(time*3.));
  col+=vec3(.23,.057,.153)*bell((length(q+vec2(.0,.11))-.39-.052*sin(5.*q.x+t))*10.);
  // A broad sky reflection and two softbox-shaped moving reflections.
  float sweep=r.x+.35*r.y+.68*sin(t);
  float soft=bell((r.y-.61)*4.8)*bell((r.x+.42)*1.27);
  float strip=bell(sweep*13.)*smoothstep(-.04,.65,r.y);
  col+=vec3(.56,.36,.51)*soft+vec3(.52,.57,.63)*strip;
  col+=vec3(1.,.94,.84)*gleam(r,vec3(-.51+.29*sin(t),.72,.22),55.);
  col+=vec3(.8,.54,.72)*gleam(r,vec3(.93,.26+.28*cos(t),-.16),74.);
  col+=vec3(.79,.34,.31)*gleam(r,vec3(.28*sin(t),-.98,-.38),12.);
  col+=vec3(.61,.26,.41)*bell((f-.27)*12.);
  float line=length(q-vec2(.06,-.04))-.205-.042*sin(7.*q.x+t);
  col+=vec3(.33,.074,.039)*bell(line*23.)*smoothstep(.2,.8,-r.y);
  vec2 core=q-vec2(.078*cos(t),-.137+.056*sin(t));
  col+=vec3(.54,.39,.18)*bell(length(core)*8.)*(.8+.2*sin(2.7*time));
  col+=vec3(.82,.88,1.)*gleam(r,vec3(-.41+.27*sin(t),.72,.27),240.);
  col=mix(col,vec3(1.,.83,.73),.81*rim);
  col+=vec3(.33,.13,.21)*bell((f-.11)*25.);
  gl_FragColor=vec4(col,.81+.16*rim+.03*bloom);
}`

export function mountRuby(mesh){
  // Write the glass silhouette into depth before opaque cards. This lets
  // the night sky show through without projecting the rear photos on it.
  const mask=new T.Mesh(mesh.geometry,new T.MeshBasicMaterial({colorWrite:false}))
  mask.renderOrder=-5
  mesh.add(mask)
  const clock={value:0}
  mesh.material=new T.ShaderMaterial({uniforms:{time:clock},vertexShader:vertex,
    fragmentShader:fragment,transparent:true,depthWrite:false})
  return clock
}
