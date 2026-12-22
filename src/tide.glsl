// Linear camera coordinates. +Y is up and the pool lies in the XZ plane.
// The frame is in display space, including the original night sky.
precision highp float;
uniform float sec;
uniform vec2 size;
uniform sampler2D skyMap;
uniform sampler2D noiseMap;
out vec4 color;
const vec3 peach=vec3(1.,.57,.33);
const vec3 rose=vec3(1.,.27,.62);
const vec3 ice=vec3(.18,.87,1.);
const float lens=.76;

float ramp(float a,float b,float t){return smoothstep(a,b,t);}
float sq(float x){return x*x;}
float fall(float x){return exp(-x*x);}
mat2 turn(float a){float s=sin(a),c=cos(a);return mat2(c,s,-s,c);}
vec3 grain(vec2 p){return textureLod(noiseMap,p/256.,0.).rgb;}
float fbm(vec2 p){
  mat2 m=mat2(1.65,-1.27,1.27,1.65);
  float n=grain(p).r*.53;
  p=m*p+12.51;
  n+=grain(p).r*.26;
  p=m*p+13.21;
  n+=grain(p).r*.14;
  return n+grain(m*p).r*.07;
}
float stars(vec2 p){
  vec2 g=floor(p), f=fract(p)-.5;
  vec3 k=grain(g+.5);
  vec2 d=f-(k.rg-.5)*.72;
  float v=dot(d,d);
  return ramp(.71,.99,k.z)*(.64+.36*sin(sec*2.6+k.y*46.))*(exp(-v*680.)+exp(-v*110.)*.29);
}
vec3 sky(vec3 d){
  float a=atan(d.x,-d.z);
  float h=max(0.,d.y);
  vec2 q=vec2(a,h);
  vec3 light=textureLod(skyMap,vec2(.5+a*.37,.029+h*1.11),0.).rgb;
  light*=mix(vec3(.84,.61,.85),vec3(.52,.61,.99),ramp(.01,.54,h));
  light+=vec3(.14,.053,.27)*fall((h-.26)*3.5);
  light+=vec3(.73,.65,.81)*(stars(q*52.)+stars(q*126.)*.49)*ramp(.013,.27,h);
  light+=peach*.27*fall(h*10.);
  light+=rose*.36*fall(h*38.);
  // A luminous crescent and its pearly penumbra.
  vec2 m=q-vec2(.105,.193);
  float r=length(m);
  float moon=(1.-ramp(.054,.056,r))*ramp(.048,.050,length(m-vec2(.017,.02)));
  light+=vec3(1.,.88,.64)*moon*1.09+peach*(.12*fall(6.*r)+.36*fall(16.*r));
  return light;
}
vec3 pool(vec2 p,float t){
  // The dolly starts wide. The eye tips down while accelerating to
  // the envelope's point of contact, tangent to the vertical at entry.
  float e=pow(clamp((t-1.4)/1.45,0.,1.),1.75);
  vec3 eye=vec3(0.,1.5*(1.-e*e),3.78*sq(1.-e));
  float pitch=atan(1.5*(1.+e),max(.001,3.78*(1.-e)))-.1566*(1.-ramp(1.4,2.64,t));
  vec2 q=turn(.115*sin(3.14159*e))*p;
  vec3 d=normalize(vec3(q,-lens));
  d.yz=turn(-pitch)*d.yz;
  if(d.y>=0.)return sky(d);
  float depth=eye.y/max(-d.y,.0001);
  vec2 pt=eye.xz+depth*d.xz;
  float r=length(pt);
  // Cross currents at three scales change the reflected sky. Fade
  // fine normals at grazing angles instead of aliasing at the horizon.
  vec2 z=pt*vec2(1.5,2.6);
  vec2 wind=grain(z+vec2(.23,-.51)*t).rg-.5;
  vec2 micro=grain(5.7*z+wind*.76-vec2(.3,1.1)*t).gb-.5;
  vec2 cap=grain(z*17.+micro*1.2+vec2(.5,1.3)*t).br-.5;
  vec2 slope=(wind*.108+micro*.085+cap*.035)*vec2(.83,1.14)*ramp(.02,.19,-d.y);
  float a=max(0.,t-1.36);
  // Deep water gravity waves disperse after impact. Shorter ripples
  // trail the leading crest and break up in the prevailing current.
  float wave=r-a*1.78+.042*wind.y+.018*micro.r;
  float inner=r-a*1.12+.029*wind.x;
  float backwash=sin(inner*49.)*fall(inner*4.8)*exp(-a*1.6);
  float wake=fall(wave*3.85)+.46*fall((wave+.36)*4.9);
  float rings=sin(27.*wave-4.*wave*wave+.54*wind.x+.21*micro.y);
  float energy=ramp(0.,.09,a)*exp(-1.07*a);
  slope+=pt/max(.001,r)*(rings*wake+.57*backwash)*energy*.32;
  vec3 n=normalize(vec3(slope.x,1.,slope.y));
  vec3 reflected=reflect(d,n);
  reflected.y=abs(reflected.y);
  float glancing=pow(1.-max(0.,dot(n,-d)),3.);
  vec3 light=sky(reflected)*(.59+.35*glancing);
  light+=vec3(.012,.056,.173)+ice*.095*sq(.72+wind.x*.3+micro.y*.24);
  light+=vec3(.25,.063,.33)*exp(-r*.56);
  float h=reflect(d,n).y;
  float shine=reflect(d,n).x-.10;
  light+=peach*fall(shine*14.)*fall((h-.19)*4.)*(.28+1.45*ramp(.1,.43,cap.r+micro.r));
  light+=vec3(.95,.47,.94)*fall(wave*16.)*(.64+micro.x)*energy;
  light+=(peach+vec3(.1,.16,.43))*wake*energy*(.17+pow(abs(rings),6.)*(.94+.53*wind.x));
  light+=rose*fall(1.65*r)*ramp(.55,1.31,t)*(.31+.18*sin(32.*wave)*energy);
  light+=vec3(1.,.78,.49)*fall(r*5.)*fall(a*6.)*ramp(1.23,1.4,t)*1.44;
  light+=ice*fall(r*3.6)*ramp(2.12,2.86,t)*.32;
  float foam=fall((r-.76*a-.04*wind.x)*16.)*energy;
  light+=vec3(.88,.81,1.)*foam*(.31+1.8*max(0.,cap.x+micro.y));
  light+=ice*energy*.39*abs(backwash)*(.59+cap.y);
  light=mix(light,vec3(1.,.53,.66),.71*exp(-abs(d.y)*61.));
  return light;
}
vec3 plunge(vec2 p,float t){
  float travel=t-2.85;
  float space=ramp(3.32,4.98,t);
  float r=length(p);
  float bank=.27*sin(travel*1.38);
  vec2 s=turn(bank)*p;
  // Refracted light shafts. The light source slips behind the viewer
  // and the shafts dissolve into a violet nebula as depth increases.
  float v=.89-s.y+.22*travel;
  float u=(s.x-.11)/v;
  float shafts=fbm(vec2(u*14.+travel*.98,v*.7));
  shafts+=.26*grain(vec2(69.*u+travel,1.41*v)).r;
  float focus=fall((u+.22)*1.5);
  vec3 sea=mix(vec3(.035,.028,.203),vec3(.068,.41,.71),exp(-1.64*v)*1.15);
  sea+=ice*(.066+1.05*pow(shafts,3.))*exp(-v*1.37)*(.9+focus);
  sea+=vec3(.27,.056,.37)*fall(length(p+vec2(.31,.19))*2.86);
  vec2 path=s*vec2(2.65,4.43)/v+vec2(.07,t*1.54);
  float beams=abs(fbm(path+vec2(t*.18,.17))-fbm(path*1.22-vec2(.5,t*.22)));
  sea+=ice*.36*fall(beams*23.)*ramp(.1,.64,s.y)*exp(-.71*travel);
  // Tunnel coordinates advance along the viewing direction. Swirling
  // dust and lights at different depths move out from the vanishing point.
  float inv=1./(.064+r);
  vec2 rad=s*inv;
  float ang=atan(s.y,s.x);
  float phase=inv*1.4+travel*4.8;
  vec2 uv=turn(.22*phase+.29*travel)*rad*2.57-vec2(.13,.24)*phase;
  float dust=fbm(uv+grain(rad*5.+travel*.2).rg*.44);
  float filament=fbm(uv*2.82+.29*phase);
  vec3 spaceCol=vec3(.052,.019,.161);
  vec3 cloud=mix(vec3(.22,.38,1.),vec3(.98,.17,.68),.5+.48*sin(ang*2.+.21*phase));
  spaceCol+=cloud*pow(max(0.,dust*1.15+filament*.36-.36),2.)*(.74+.32*sin(phase*1.4));
  spaceCol+=peach*.48*ramp(.62,.86,dust)*ramp(.46,.75,filament);
  vec3 light=mix(sea,spaceCol,space);
  float intensity=ramp(3.08,4.82,t);
  light+=mix(ice,rose,space)*(.18+.25*intensity)*fall(r*5.);
  // Leave space in the middle for the ruby at the end of the tunnel.
  light+=peach*(.37*fall(18.*r)+.12*fall(6.*r))*intensity;
  light+=ice*.24*fall((r-.18-.026*sin(ang*5.+t*3.))*17.)*fall((t-3.47)*2.1)*dust;
  // Land in the same patch of sky that is behind the photo orbit.
  float aspect=size.x/size.y;
  vec2 bg=p/max(1.,aspect/1.5)/vec2(1.5,1.);
  vec3 night=textureLod(skyMap,.5+bg,0.).rgb;
  light=mix(light,night,ramp(4.63,5.51,t));
  return light;
}
// A cap of water on the lens magnifies the image inside it. Integrate
// the bend before shading the ray so we need only one full scene sample.
vec2 bead(vec2 p,float grid,float seed,float life,inout vec2 shine){
  float age=max(0.,sec-2.51);
  mat2 tilt=turn(seed*2.18);
  p=tilt*p;
  vec2 id=floor(p*grid+seed);
  vec3 k=grain(id+floor(seed*37.17)+.5);
  vec2 q=fract(p*grid+seed)-.5-(k.bg-.5)*.43;
  q=transpose(tilt)*q;
  q.y+=(age*age-.32)*(.024+.11*k.g);
  float wet=life*ramp(.0,.14,age-.29*k.b)*ramp(.52,.64,k.r);
  float radius=(.059+.164*sq(fract(k.r*17.9)))*wet;
  q.x*=1.+.08*sin(17.*q.y+seed);
  q.y*=.89+.09*k.g;
  float r=length(q);
  if(r>=radius||radius<.002)return vec2(0.);
  vec2 uv=q/radius;
  float z=sqrt(max(0.,1.-dot(uv,uv)));
  float mask=ramp(.03,.39,z)*wet;
  vec3 norm=vec3(uv,z);
  float sparkle=pow(max(0.,dot(norm,vec3(-.38,.55,.744))),46.);
  float edge=fall((z-.47)*6.);
  shine+=mask*vec2(.13+.35*edge,.71*sparkle+edge*(.21-.18*uv.y)+.32*fall((z-.68)*6.)*max(0.,-uv.y));
  return -mask*(q*.68+uv*.039)/grid;
}
void main(){
  vec2 p=(gl_FragCoord.xy-.5*size)/size.y;
  float t=sec;
  float side=length(p/vec2(max(1.,size.x/size.y),1.));
  vec2 glint=vec2(0.);
  if(t>2.51&&t<3.57){
    float wet=1.-ramp(2.92,3.57,t);
    vec2 ray=bead(p,6.3,4.19,wet,glint);
    ray+=bead(p,14.6,8.74,wet,glint);
    p+=ray;
  }
  float r=length(p);
  float jump=fall((t-2.85)*5.3);
  // The waterline crosses the lens bottom first, then breaks up into
  // blue shafts. Keep contrast throughout the crossing, even at night.
  float blendTime=t-.165*p.y;
  if(t>2.49&&t<3.22){
    float rim=fbm(p*9.+vec2(0.,t*1.54))-.5;
    blendTime+=.105*rim;
    p*=1.+jump*(.069*sin(r*28.-t*19.)+.15*rim);
  }
  float under=ramp(2.72,2.99,blendTime);
  vec3 c=vec3(0.);
  if(under<1.)c=pool(p,min(t,2.82));
  if(under>0.){
    vec3 water=plunge(p,max(t,2.8));
    c=under>=1.?water:mix(c,water,under);
  }
  c*=1.-ramp(.17,.89,side)*.47*(1.-ramp(4.74,5.4,t));
  vec3 veil=mix(vec3(.075,.37,.64),vec3(.27,.75,.85),fall(2.94*r));
  c=mix(c,veil,.55*jump);
  c+=ice*.16*fall(29.*(blendTime-2.85))*(.84+.16*cos(36.*r));
  c+=peach*fall(4.6*(t-4.99))*.18*fall(2.49*r);
  c=c*(1.-glint.x)+vec3(.78,.95,1.)*glint.y;
  // A soft shoulder rolls off sky and ripple highlights.
  vec3 hot=max(vec3(0.),c-.73);
  c=min(c,vec3(.73))+.27*hot/(hot+.27);
  c+=.009*(grain(gl_FragCoord.xy).r-.5);
  color=vec4(c,1.);
}
