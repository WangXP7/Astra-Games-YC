import{E as Fe,V as Re,M as re,H as qe,U as Ce,D as Pe,a as Ee,W as ve,b as le,B as Ie,F as xe,O as Oe,c as je,L as De,d as be,S as Me,e as ke,f as Ke,G as He,I as _e,g as we,h as Ve,i as We,s as Te}from"./index-aCVBUfvC.js";const{clamp:oe,damp:ge,degToRad:pe,radToDeg:Ge}=re,ne={current:{name:"Recenter",x:1.72,y:3.86,z:0,heading:0,angle:0,mm:24,focus:36},corner:{name:"Barnyard",x:-48.16,y:3.16,z:-115.5,heading:.036,angle:.187,mm:23,focus:900},porch:{name:"Porch",x:-43.21,y:3.453,z:-108,heading:1.899,angle:.044,mm:23,focus:5.4},field:{name:"Pasture",x:-28.4,y:2.9,z:-67,heading:-.068,angle:.197,mm:31,focus:47},grain:{name:"Wide",x:69,agl:1.69,z:2946,heading:.355,angle:.231,mm:12/Math.tan(pe(26.5)),focus:170},verge:{name:"Low",x:67,agl:1.31,z:2958,heading:.331,angle:.195,mm:12/Math.tan(pe(23)),focus:155}},ce=["grain","verge"],$e={field:{heading:-.054,angle:.232,mm:28},porch:{heading:1.642,angle:.025,mm:22},corner:{heading:-.085,angle:.224,mm:19.5},grain:{heading:.182,angle:.285},verge:{heading:.163,angle:.238}};function Ne(r){const{camera:M,land:x,weather:f,settings:n}=r,c=new Set,B=new Re,P={},t={spot:"corner",heading:0,angle:0,focal:24,target:24,focus:1/900,focusGoal:1/900,stop:2,ev:0,shutter:1/200,steady:!1,locked:!1,sensor:24,clock:0,hand:0,wind:0};let E,h,F,s=0;const v=()=>oe(25.4/M.aspect,24,42);function b(){const{x:i,y:m,z:o}=M.position,g=new Fe().setFromQuaternion(M.quaternion,"YXZ"),u=v()*.5/Math.tan(pe(M.fov)*.5),y=r.driver.mode==="chase"?10:r.driver.mode==="sonde"?12:r.driver.atWaterline?15:85;return{x:i,y:m,z:o,heading:-g.y,angle:g.x,roll:g.z,mm:u,focus:y}}function q(){if(M.aspect===E||t.spot==="current")return;E=M.aspect;const i=re.smoothstep(1-E,.035,.53),m=ne[t.spot],o=$e[t.spot];h||(t.heading=re.lerp(m.heading,o.heading,i),t.angle=re.lerp(m.angle,o.angle,i)),F||(t.target=t.focal=re.lerp(m.mm,o.mm??m.mm,i))}function w(i,m={}){const o={...ne[i],...m};B.set(o.x,o.y??x.heightAt(o.x,o.z)+o.agl,o.z),E=void 0,h="heading"in m||"angle"in m,F="mm"in m,t.spot=i,s=o.roll??0,t.angle=o.angle,t.heading=o.heading,t.focal=t.target=i==="current"?o.mm:oe(o.mm,18,180),t.focus=t.focusGoal=1/oe(o.focus,.36,12e3),t.hand=0,t.clock=0,p(0,0)}function k(i){t.focusGoal=1/oe(i,.36,12e3)}function T(i){F=!0,t.target=oe(i,Math.min(18,t.focal),Math.max(180,t.focal))}function R(i,m){h=!0;const o=t.sensor/(t.focal*Math.max(1,innerHeight));t.heading-=Math.atan(i*o)/Math.max(.46,Math.cos(t.angle)),t.angle=oe(t.angle+Math.atan(m*o),-1.12,1.38)}function p(i,m){q();const o=ee=>Number(c.has(ee)),g=o("ArrowRight")-o("ArrowLeft"),u=o("ArrowUp")-o("ArrowDown"),y=o("Equal")+o("NumpadAdd")-o("Minus")-o("NumpadSubtract"),z=o("BracketLeft")-o("BracketRight");(g||u)&&R(-g*innerHeight*.67*i,u*innerHeight*.67*i),y&&T(t.target*Math.exp(y*i*1.19)),z&&k(1/(Math.max(12e-5,t.focusGoal)*Math.exp(z*i*4.1))),t.focal=ge(t.focal,t.target,12,i),Math.abs(t.target-t.focal)<.002&&(t.focal=t.target),t.focus=ge(t.focus,t.focusGoal,11,i),Math.abs(t.focusGoal-t.focus)<2e-5&&(t.focus=t.focusGoal),t.sensor=v();const A=Ge(2*Math.atan(.5*t.sensor/t.focal));Math.abs(M.fov-A)>1e-4&&(M.fov=A,M.updateProjectionMatrix());const j=f.windAt(B.x,B.z,P,Math.max(1,B.y-x.heightAt(B.x,B.z)));t.wind=j.speed;const K=t.spot==="porch"&&x.porchIntact,S=t.steady||t.locked,H=1-.515*(f.sunset||0)-.145*(f.dusk||0)-.795*(f.night||0),Z=Math.max(.105,H*(1-.31*(j.rain||0))+1.7*(f.flash||0)),_=Math.min(1/58,(S?2.1:1.1)/t.focal);t.shutter=oe((t.stop*.5)**2*2**t.ev/(468*Z),1/2200,_);const N=S?.04:(.52+Math.min(1,j.speed*.012))*(K?.64:1);n.paused||(t.hand=ge(t.hand,N,7,i)),n.paused||(t.clock+=Math.min(i,m*2));const C=t.clock,W=t.hand,Y=Math.sin(C*1.63+.21),Q=.0021*Math.sin(C*1.8)+94e-5*Math.sin(3.4*C)+41e-5*Math.sin(8.5*C)+12e-5*Math.sin(31.7*C),X=.00172*Y+74e-5*Math.sin(5.21*C)+34e-5*Math.sin(11.3*C)+17e-5*Math.sin(33.11*C);M.position.copy(B),M.position.addScaledVector(M.up,.006*W*Y),M.rotation.set(t.angle+X*W,-t.heading+Q*W,s+W*(.0033*Math.sin(C*2.12)+.001*Math.sin(C*8.2)),"YXZ"),M.updateMatrixWorld()}return{state:t,place:w,keys:c,focus:k,drag:R,zoom:T,update:p,readPose:b}}const Ze=`
  varying vec2 tex;
  void main(){
    tex=position.xy*.5+.5;
    gl_Position=vec4(position.xy,0.,1.);
  }`,ze=`
  uniform sampler2D zbuf;
  uniform vec2 clipRange;
  float distanceInv(vec2 uv) {
    return mix(clipRange.x,clipRange.y,textureLod(zbuf,uv,0.).r);
  }
`,Ue=ze+`
  uniform vec2 target,plane;
  uniform sampler2D swirl,moment,skyMap;
  void main(){
    float d=1./max(.00001,distanceInv(target));
    // Transparent air does not write conventional depth. Read the actual
    // first scattering moment for the selected ray only. Convert slant
    // range to the same axial metres as the camera's focal plane.
    float ray=length(vec3((target*2.-1.)*plane,1.));
    float a=texture2D(swirl,target).a;
    if(a>.12){
      float funnel=12000.*texture2D(moment,target).r/(ray*a);
      if(funnel>.12)d=min(d,funnel);
    }else{
      float cloud=texture2D(skyMap,target).a;
      if(cloud>.002&&cloud<.96)d=min(d,12000.*cloud/ray);
    }
    float n=floor(clamp(log2(d*10.)/17.,0.,1.)*65534.+.5);
    gl_FragColor=vec4(floor(n/256.)/255.,mod(n,256.)/255.,0.,1.);
  }`,Xe=ze+`
  uniform sampler2D picture;
  uniform vec2 size;
  uniform float focus,power,maxBlur,gain,clock;
  varying vec2 tex;
  float hash(vec2 p){return fract(52.982*fract(dot(p,vec2(.06711,.00584))));}
  float blurAt(vec2 p){return clamp((focus-distanceInv(p))*power,-maxBlur,maxBlur);}
  vec3 image(vec2 p){
    vec3 c=textureLod(picture,p,0.).rgb;
    return clamp(c,vec3(.0),vec3(20.));
  }
  float value(vec3 c){
    return sqrt(max(.0,dot(c,vec3(.213,.715,.072))));
  }
  vec3 resolve(vec2 p,vec3 c){
    // Keep the edge decision in perceptual light. Comparing raw linear
    // samples alone misses almost all detail on the shadow side of a post.
    vec2 d=.82/size;
    vec3 ne=image(p+d);
    vec3 sw=image(p-d);
    vec3 nw=image(p+vec2(-d.x,d.y));
    vec3 se=image(p+vec2(d.x,-d.y));
    float m=value(c),a=value(ne),b=value(sw),f=value(nw),g=value(se);
    float lo=min(m,min(min(a,b),min(f,g)));
    float hi=max(m,max(max(a,b),max(f,g)));
    float range=hi-lo;
    vec3 mapped=c;
    if(range>=max(.016,.106*hi)){
      vec2 along=vec2((b+g)-(f+a),(f+b)-(a+g));
      float total=a+b+f+g;
      float scale=1./(min(abs(along.x),abs(along.y))+max(.012,total*.033));
      vec2 offset=clamp(along*scale,vec2(-5.),vec2(5.))/size;
      vec3 shortPair=(image(p-offset/6.)+image(p+offset/6.))*.5;
      vec3 wide=shortPair*.5+(image(p-offset*.5)+image(p+offset*.5))*.25;
      float mid=value(wide);
      vec3 edge=mid<lo||mid>hi?shortPair:wide;
      // When only a wire crosses this pixel, preserve a fine dark line
      // without turning every alternating sample into a missing segment.
      float isolated=smoothstep(.23,.96,abs(m-total*.25)/range);
      vec3 halfLight=(sqrt(ne)+sqrt(sw)+sqrt(nw)+sqrt(se))*.25;
      vec3 aa=mix(sqrt(mix(c,edge,.85)),mix(sqrt(c),halfLight,.46),isolated*.81);
      mapped=aa*aa;
    }
    return mapped;
  }
  vec3 expose(vec2 p) {
    vec3 centre=image(p);
    float circle=blurAt(p);
    float radius=abs(circle);
    vec3 mapped=centre;
    if(radius<.84){
      mapped=resolve(p,centre);
    }else{
      vec3 acc=centre;
      float weight=1.;
      float phi=6.283185*hash(floor(gl_FragCoord.xy*.51));
      vec2 d=vec2(cos(phi),sin(phi));
      // A Vogel disc with a reversed, small inner offset. In-focus surfaces
      // do not bleed over a background whose blur extends past their edge.
      for(int i=0;i<21;i++){
        float r=sqrt((float(i)+.44)/21.);
        vec2 tap=p+d*(r*radius)/size;
        float other=blurAt(tap);
        float keep=smoothstep(.04,.88,abs(other)-radius*r+.42);
        float w=circle>0. ? keep : mix(1.,keep,.35);
        vec3 sampleLight=image(tap);
        acc+=sampleLight*w;
        weight+=w;
        d=mat2(-.7373689,.6754903,-.6754903,-.7373689)*d;
      }
      mapped=mix(centre,acc/weight,smoothstep(.84,1.65,radius));
    }
    return mapped;
  }
  void main(){
    vec2 offset=tex-.5;
    float rr=dot(offset,offset);
    vec3 film=expose(tex)*gain*(1.-rr*(.069+.18*rr));
    gl_FragColor=vec4(max(film,vec3(.0)),1.);
    #include <tonemapping_fragment>
    #include <colorspace_fragment>
    float luma=dot(gl_FragColor.rgb,vec3(.21,.72,.07));
    gl_FragColor.rgb=mix(vec3(luma),gl_FragColor.rgb,.958);
    gl_FragColor.rgb+=vec3(.017,.019,.021)*(1.-smoothstep(.0,.42,luma));
    gl_FragColor.rgb+=.0048*(hash(gl_FragCoord.xy+clock*.031)-.5);
  }`;function Ye(r,M,x,f){const{camera:n,renderer:c,scene:B}=r;let P=!1,t=null;const E=c.extensions.has("EXT_color_buffer_float")?qe:Ce,h=new Pe(1,1,Ee),F=f.get("aa")==="1"?2:0,s=new ve(1,1,{type:E,depthTexture:h,samples:F});s.texture.name="Field camera · raw";const v=new ve(1,1,{depthBuffer:!1}),b=new le,q=new le,w={zbuf:{value:h},picture:{value:s.texture},size:{value:b},target:{value:q},clipRange:{value:new le(1/n.near,1/n.far)},swirl:{value:null},moment:{value:null},skyMap:{value:null},plane:{value:new le},power:{value:1},focus:{value:0},maxBlur:{value:16},gain:{value:1},clock:{value:0}},k=new Ie;k.setAttribute("position",new xe([-1,-1,0,3,-1,0,-1,3,0],3));const T=new Oe(-1,1,1,-1,0,1);function R(e,a,d){const I=new Me({name:a,uniforms:w,vertexShader:Ze,fragmentShader:e,depthTest:!1,depthWrite:!1,toneMapped:d}),O=new ke(k,I);O.frustumCulled=!1;const l=new Ke;return l.add(O),l}const p=R(Xe,"Photographic response",!0),i=R(Ue,"Spot rangefinder",!1),m=B.getObjectByName("Windshield refraction"),o=m?.material.uniforms,g=o?.image.value,u=m?.onBeforeRender,y=[];u&&r.truck.root.traverse(e=>{e.onBeforeRender===u&&y.push(e)});let z=-1;const A=new je(1,1);A.type=E,A.minFilter=A.magFilter=De,A.name="Cab · linear glass";function j(){if(z===c.info.render.frame)return;z=c.info.render.frame;const e=o.buffer.value;c.getDrawingBufferSize(e),(A.image.width!==e.x||A.image.height!==e.y)&&(A.dispose(),A.image.width=e.x,A.image.height=e.y,A.needsUpdate=!0),c.copyFramebufferToTexture(A)}const K=B.getObjectByName("Tripod filter"),S=K?.clone();S&&(S.layers.set(0),S.onBeforeRender=M.quad.onBeforeRender,p.add(S));const H=n.layers.mask;function Z(e,a){const d=r.truck.mirrors?.transfer;c.setRenderTarget(s);try{return d?.begin(e,s),a()}finally{d?.end(s),c.setRenderTarget(null)}}const _=c.compile.bind(c);c.compile=(e,a,...d)=>!P||e!==B||a!==n||c.getRenderTarget()!==null?_(e,a,...d):Z(!1,()=>_(e,a,...d));const N=c.render.bind(c);let C=!1,W;function Y(e,a,d){W={x:e,y:a,callback:d}}function Q(){const{x:e,y:a,callback:d}=W;C=!0,W=null,q.set(e,1-a);const I=n.projectionMatrix.elements;w.plane.value.set(1/I[0],1/I[5]),w.swirl.value=r.weather.columnTexture,w.moment.value=r.weather.columnRangeTexture,w.skyMap.value=r.weather.skyTexture,c.setRenderTarget(v),N(i,T),c.setRenderTarget(null);const O=new Uint8Array(4);c.readRenderTargetPixelsAsync(v,0,0,1,1,O).then(()=>{const L=.1*Math.pow(2,(O[0]*256+O[1])*17/65534);d(L)}).catch(()=>d(900)).finally(()=>{C=!1})}const X=new be,ee=new be;function U(e){if(!r.settings.paused||!r.driver.inCab)return t=null,!1;const{settings:a,controls:d,weather:I}=r,O=[b.x,b.y,I.time,I.flash,I.lightningId,I.night,I.sunset,I.dusk,d.mood,d.photo,d.flow,d.rain,d.quality,d.skyDetail,a.lights,e.shutter].join("/");return t===O&&X.equals(n.matrixWorld)&&ee.equals(n.projectionMatrix)?!0:(t=O,X.copy(n.matrixWorld),ee.copy(n.projectionMatrix),!1)}let te=!1;function G(){if(te||(te=!0,!r.ready||f.get("warm")==="0"||!c.extensions.has("KHR_parallel_shader_compile")))return;if(r.truck.mirrors?.transfer){c.compile(p,T);return}const e=new He;r.truck.root.traverseVisible(a=>{a.material&&a.layers.test(n.layers)&&e.children.push(a)}),c.setRenderTarget(s);try{c.compile(e,n,B)}finally{c.setRenderTarget(null)}c.compile(p,T)}function ie(e){if(P=e,W=null,t=null,e?(n.layers.disable(27),G()):(n.layers.mask=H,s.setSize(1,1),A.image.width>1&&(A.dispose(),A.image.width=A.image.height=1)),m){z=-1;for(const a of y)a.onBeforeRender=e?j:u;o.image.value=e?A:g}}return c.render=(e,a)=>{if(!P||e!==B||a!==n||c.getRenderTarget()!==null)return N(e,a);const d=x.state;c.getDrawingBufferSize(b);const I=r.driver.inCab?0:F;s.samples!==I&&(s.dispose(),s.samples=I),w.clipRange.value.set(1/n.near,1/n.far),s.setSize(b.x,b.y),U(d)||Z(!0,()=>N(e,a)),W&&!C&&Q();const O=d.focal;w.power.value=O*O*b.y/(2e3*d.stop*d.sensor*Math.max(.21,1-O*.001*d.focus)),w.focus.value=d.focus,w.maxBlur.value=Math.min(39,b.y*.018),w.gain.value=2**(d.ev-.69*r.weather.flash),w.clock.value=Math.floor(r.weather.time*20),S&&(S.visible=K.visible),N(p,T)},{focusAt:Y,source:s,u:w,enable:ie,response:p.children[0].material}}function Qe(r,M){const{scene:x,camera:f,weather:n}=r,c=Te(8131),B=new _e,P=[],t=[],E=30;for(let o=0;o<=E;o++){const g=o*2;P.push(-1,o/E,0,1,o/E,0),o&&t.push(g-2,g-1,g,g,g-1,g+1)}B.setIndex(t),B.setAttribute("position",new xe(P,3));const h=[],F=[];function s(o,g,u,y){for(let z=0;z<u;z++){const A=(z+.82*c())/u,j=z%13===2||z%29===17||z===u-2||!y&&z%18===6,K=re.lerp(o,g,A),S=y?y<0?-45.125:-30.875:K,H=y?K:-106.49,Z=y?6.748:4.44,_=j?.83+.17*c():.17+.6*c()**2,N=c();for(let C=0;C<(j?12:4);C++)h.push(S,Z,H,_),F.push(N,C===0?0:C===1?1:2,c(),c())}}s(-44.47,-31.54,117,!1),s(-120.32,-109.72,90,1),s(-120.32,-109.72,90,-1),B.setAttribute("source",new we(new Float32Array(h),4)),B.setAttribute("tag",new we(new Float32Array(F),4)),B.instanceCount=F.length/4;const v={clock:{value:0},wind:{value:new le},lights:{value:new Ve},heightPx:{value:0},cameraShutter:{value:.006},iris:{value:1},shelter:{value:1},release:{value:new Float32Array(7)}},b=new Me({name:"Bell · rain chains",transparent:!0,depthWrite:!0,side:We,forceSinglePass:!0,uniforms:v,vertexShader:`
      attribute vec4 source,tag;
      uniform float clock,heightPx,cameraShutter;
      uniform float release[7];
      uniform vec2 wind;
      uniform vec4 lights;
      varying vec4 vTex;
      varying vec3 vHue;
      void main() {
        bool edge=source.y>5.;
        float q=source.w;
        int bay=int(clamp((source.z+120.35)*.280374,0.,2.))+(source.x< -45.?0:3);
        float released=release[edge?bay:6];
        float live=lights.x;
        if(released>1.){
          gl_Position=vec4(2.,2.,2.,1.);
          return;
        }
        bool ribbon=tag.y==0.;
        bool cluster=tag.y==1.;
        float floorHeight=edge?1.50:1.76;
        float duration=sqrt(2.*(source.y-floorHeight+.026)/9.81)-.079;
        float cycle=(clock/duration+tag.z);
        float head=fract(cycle);
        float fraction=position.y;
        float span=(.003+cameraShutter*.93/duration)*(.63+.75*tag.w);
        float len=ribbon?1.:(cluster?.052+.081*tag.w:span);
        float t=ribbon?fraction:clamp(head-len*fraction,0.,1.);
        float seconds=t*duration;
        float phase=tag.x*163.1+clock*11.3-seconds*15.4;
        float bead=sin(phase*1.34+sin(phase*.5));
        float low=sin(phase*.4)+.37*sin(phase*.73);
        float broken=.78+.22*sin(phase*3.4+sin(phase*1.9));
        float tail=.16+q*q*(.53+.14*low);
        float stretch=ribbon?1.-smoothstep(.03+.072*q,tail,t):sin(fraction*3.14159);
        float width=.00156+q*q*.0127;
        if(!ribbon)width*=cluster?.92:.32+.49*tag.w;
        width*=stretch*live*(1.+.35*bead+.21*sin(phase*2.12))*broken;
        vec3 p=source.xyz;
        p.y-=seconds*(.79+4.905*seconds);
        float speed=seconds*seconds;
        bool west=source.x< -45.;
        vec2 flow=west?vec2(min(wind.x,3.6),wind.y):wind;
        vec2 lateral=edge?vec2(west?-.64:.32,.0):vec2(.0,.27);
        vec2 extra=tag.zw-.5;
        float split=ribbon?0.:cluster?.21:.79;
        p.xz+=seconds*lateral+speed*flow*vec2(.19,.104)*(1.-.43*q);
        p.xz+=seconds*extra*split+vec2(.023*bead,.041*low)*t;
        vec2 velocity=flow*vec2(.38,.208)*seconds*(1.-.43*q)+lateral+extra*split;
        vec3 dir=normalize(vec3(velocity.x,-.79-9.81*seconds,velocity.y));
        vec3 eye=mat3(viewMatrix)*(p-cameraPosition);
        float scale=max(.0001,-.5*projectionMatrix[1][1]*heightPx/min(-.001,eye.z));
        float thin=clamp(width*scale/.87,0.,1.);
        vec3 transverse=normalize(cross(dir,normalize(p-cameraPosition)));
        float radius=max(width,.87/scale);
        p+=transverse*radius*position.x;
        gl_Position=projectionMatrix*viewMatrix*vec4(p,1.);
        float fade=1.-smoothstep(.92,1.,t);
        float weight=(ribbon?.43:cluster?.37:.61)*thin*fade;
        if(ribbon)weight*=mix(1.,.68+.30*sin(phase*3.7)*broken,smoothstep(.071,.27,t));
        weight*=smoothstep(-.008,.032,seconds-released);
        vTex=vec4(position.x,sin(phase*1.15),weight,bead);
        float gray=(1.-lights.z*.88)*(.46+1.7*lights.w);
        float nearLamp=1.-smoothstep(.5,5.8,length(p-vec3(-36.74,3.86,-109.08)));
        vHue=vec3(.65,.80,1.07)*gray+nearLamp*lights.y*vec3(1.43,.77,.26);
      }`,fragmentShader:`
      varying vec4 vTex;
      varying vec3 vHue;
      void main() {
        float x=abs(vTex.x);
        float rim=smoothstep(.41,.88,x);
        float glitter=pow(max(0.,vTex.w*.56+vTex.y*.55),7.);
        float line=1.-smoothstep(.02,.24,abs(vTex.x-.39*vTex.y-.3));
        float aa=smoothstep(.17,.84,fwidth(vTex.x));
        float opacity=vTex.z*(.65+.31*rim+.19*glitter)*(1.-smoothstep(.61-.18*aa,1.,x));
        if(opacity<.025)discard;
        vec3 colour=vHue*mix(.18+.56*rim+.69*line+1.39*glitter,.56+.36*glitter,aa);
        gl_FragColor=vec4(colour,opacity);
        #include <tonemapping_fragment>
        #include <colorspace_fragment>
      }`}),q=new ke(B,b);q.name="Bell · roof runoff",q.frustumCulled=!1,q.renderOrder=43;const w=x.getObjectByName("Windblown rain"),k=w?.material,T=k?.clone();T&&(T.uniforms={...k.uniforms},T.uniforms.shelter=v.shelter,T.uniforms.cameraShutter=v.cameraShutter,T.uniforms.iris=v.iris,T.vertexShader=T.vertexShader.replace("uniform float uRain","uniform float shelter,cameraShutter,iris; uniform float uRain").replace(".005+.005*size","cameraShutter*(.81+.31*size)").replace(".0033*nearBlur*nearBlur",".0033*nearBlur*nearBlur*iris").replace("float weight=guard*","float weight=guard*clamp(sqrt(.006/cameraShutter),.72,1.48)*").replace("vec3 delta=world-uTruck;",`
        if(shelter>.2&&world.y<4.47&&abs(world.x+38.)<6.48&&world.z< -106.55&&world.z> -109.68)
          guard*=1.-shelter*(1.-smoothstep(-106.91,-106.55,world.z));
        vec3 delta=world-uTruck;`));const R={};let p=-1;function i(o){v.cameraShutter.value=M?.shutter??.006,v.iris.value=2/(M?.stop??2);const g=f.position,u=Math.hypot(g.x+38,g.z+109.5);v.shelter.value=Number(r.land.porchIntact);const y=r.land.houseGutterMask|v.shelter.value<<6,z=v.release.value,A=o-p;let j=!1;for(let S=0;S<7;S++)y&1<<S?z[S]=-.1:A<0||A>.42?z[S]=2:z[S]=Math.min(2,Math.max(0,z[S]+A)),z[S]<1&&(j=!0);if(p=o,q.visible=u<46&&j,!q.visible)return 0;n.windAt(-36,-108,R,3.5);const K=Math.min(1,R.rain*1.34);return q.visible=K>.02,v.lights.value.set(K,n.sunset+.7*n.night,n.night,n.flash),v.wind.value.set(Math.min(38,R.x),Math.max(-28,R.z)),v.clock.value=o,v.heightPx.value=r.renderer.domElement.height,K*(1-re.smoothstep(u,6,21))*Math.max(v.shelter.value,y?.78:0)}function m(o){w&&(w.material=o?T:k),o?x.add(q):q.removeFromParent(),q.visible=!1,p=-1}return m(!1),{mesh:q,update:i,enable:m}}function Je(r,M){const x=Te(1182);let f,n,c,B,P,t=-1/0,E=-1,h=!1;function F(){const w=M.recordingBus;if(!r.settings.audio||!w)return!1;if(w.context===f)return!0;f=w.context,n=f.createGain(),n.gain.value=.86,n.connect(w),c=f.createBuffer(1,Math.floor(f.sampleRate*.21),f.sampleRate);const k=c.getChannelData(0);for(let p=0;p<k.length;p++)k[p]=(x()+x()-1)*1.24;B=f.createBuffer(2,Math.floor(f.sampleRate*2.312),f.sampleRate);for(let p=0;p<2;p++){const i=B.getChannelData(p);let m=0,o=0,g=0,u=0;for(let y=0;y<i.length;y++)x()<.0052&&(m=x()**5,o=.8+x()*.16),m*=.994,g+=(x()-.5-g)*o,u+=(g-u)*.224,i[y]=(g*.67+u*.33)*(.09+m)}const T=f.createBiquadFilter();T.type="highpass",T.frequency.value=510,T.connect(n);const R=f.createBufferSource();return R.buffer=B,R.loop=!0,P=f.createGain(),P.gain.value=0,R.connect(P),P.connect(T),R.start(),h=!1,E=-1,!0}function s(w,k,T,R,p,i,m=1.35){const o=f.createGain(),g=f.createBiquadFilter(),u=f.createStereoPanner();u.pan.value=p,g.frequency.value=R,g.type=i,g.Q.value=m;const y=f.createBufferSource();y.buffer=c,y.playbackRate.value=.83+x()*.16,y.connect(g),g.connect(o),o.connect(u),u.connect(n);const z=f.currentTime+w;o.gain.setValueAtTime(1e-4,z),o.gain.exponentialRampToValueAtTime(k,z+.0018),o.gain.exponentialRampToValueAtTime(1e-4,z+T),y.start(z,Math.min(.013,x()*.024)),y.stop(z+T+.009),y.onended=()=>{y.disconnect(),g.disconnect(),o.disconnect(),u.disconnect()}}function v(w){F()&&(h&&(n.gain.setTargetAtTime(.86,f.currentTime,.003),h=!1),w==="shutter"?(s(0,.36,.046,2630,-.2,"highpass"),s(.006,.58,.116,490,-.15,"lowpass",4),s(.048,.25,.067,1700,.13,"bandpass"),s(.063,.33,.085,810,.19,"lowpass",3.7),s(.073,.12,.029,4020,.13,"highpass")):(s(0,.12,.027,1480,.11,"bandpass",2.8),s(.014,.065,.043,3200,.07,"bandpass",2.5)))}function b(w,k){if(!F()){n&&!h&&(n.gain.setTargetAtTime(1e-5,f.currentTime,.015),h=!0);return}const T=f.currentTime,R=r.settings.paused?0:w;if(h&&(n.gain.setTargetAtTime(.86,T,.03),h=!1),(Math.abs(R-E)>.004||R===0&&E!==0)&&(P.gain.setTargetAtTime(R*.52,T,.08),E=R),t-k>1&&(t=k),R<.025||k<t)return;const p=(.04+.28*x())*Math.sqrt(R),i=x()*1.88-.94,m=380+x()*1340;s(0,p,.13,m,i,"bandpass",3.1),s(.012,p*.55,.055,m*2.47,i*.89,"bandpass",1.8),t=k+.036+x()**1.6*.236/(R+.12)}function q(){f&&(P.gain.setTargetAtTime(0,f.currentTime,.025),n.gain.setTargetAtTime(1e-5,f.currentTime,.015),E=0,h=!0)}return{update:b,click:v,close:q}}const et={exit:'<path d="M20 12H4m7 7-7-7 7-7"/>',view:'<path d="M4 9V4h5m6 0h5v5M4 15v5h5m6 0h5v-5"/><circle cx="12" cy="12" r="3.25"/>',arrow:'<path d="m7.5 10 4.5 4 4.5-4"/>',pause:'<path d="M8.5 5v14M15.5 5v14" stroke-width="3"/>',play:'<path d="m7 4 12 8-12 8Z" fill="currentColor"/>',sound:'<path d="M3 9v6h4l5 4V5L7 9ZM16 8q4 4 0 8m3-11q6 7 0 14"/>',mute:'<path d="M3 9v6h4l5 4V5L7 9ZM16 9l5 6m-5 0 5-6"/>',bolt:'<path d="m14 2-2 8h7L9 22l2-8H5Z"/>',back:'<path d="M3 10a9 9 0 1 1 1.6 7M3 4v6h6"/>',sun:'<circle cx="12" cy="12" r="4"/><path d="M12 2v2m0 16v2M2 12h2m16 0h2M5 5l1.5 1.5m11 11L19 19M5 19l1.5-1.5m11-11L19 5"/>',lock:'<rect x="5" y="10" width="14" height="10" rx="2"/><path d="M8 10V7a4 4 0 0 1 8 0v3m-4 4v2"/>',hide:'<path d="M3 3l18 18M5 6q-2 2-3 6 8 10 15 5m-9-12Q17 2 22 12l-2 3"/><path d="M9 9a4 4 0 0 0 6 6"/>',left:'<path d="M5 12h14"/>',right:'<path d="M5 12h14M12 5v14"/>'},fe=r=>'<svg viewBox="0 0 24 24" aria-hidden="true">'+et[r]+"</svg>",$=(r,M,x="",f="")=>'<button type="button" data-command="'+r+'" title="'+M+'" aria-label="'+M+'">'+(x?fe(x):"")+f+"</button>",tt=["field","porch","corner"],me=["day","sunset","dusk","night"],de=[1.4,2,2.8,4,5.6,8,11,16];function at(r,M,x,f){const{state:n,rig:c,select:B,rewind:P,focusAt:t,strike:E}=r.bell,{settings:h,controls:F}=r,s=document.createElement("section");s.id="fieldCamera",s.setAttribute("aria-label","Field camera"),s.tabIndex=-1,s.innerHTML=`
    <div class="bell-top">
      <div class="bell-location">
        ${$("exit","Return to the chase (Esc)","exit")}
        <label><select aria-label="Location" title="Change location (V)" aria-keyshortcuts="V">
          <option value="current">My view</option>
          <option value="field">Bell Farm</option>
          <option value="grain">Grain Road</option>
        </select>${fe("arrow")}</label>
        <div class="bell-views" role="group" aria-label="Camera position"></div>
      </div>
      <div class="bell-utilities">
        ${$("sound","Toggle sound (M)","mute")}
        ${$("light","Change light (N)","sun","<span></span>")}
        ${$("strike","Trigger lightning and freeze the flash (B)","bolt")}
        ${$("rewind","Replay weather (R)","back")}
        ${$("pause","Pause weather (P)","pause")}
        ${$("hide","Hide controls (H) or tap to return","hide")}
      </div>
    </div>
    <div class="bell-bottom">
      <div class="bell-lens">
        <div class="bell-dials">
          <div class="bell-zoom">
            ${$("wide","Zoom out (−)","left")}
            <output aria-label="Focal length" aria-live="off"></output>
            ${$("tele","Zoom in (+)","right")}
          </div>
          ${$("stop","Aperture (A)")}
          <output aria-live="off" class="bell-speed" title="Automatic shutter speed for the rain" aria-label="Shutter speed"></output>
          ${$("ev","Exposure compensation (E)")}
        </div>
        <div class="bell-dials">
          ${$("af","Focus at the centre (F)","view","<span></span>")}
          ${$("steady","Steady camera (hold Shift)","lock","<span>Steady</span>")}
        </div>
      </div>
      <div class="bell-shutter">
        <span>Save photo</span>
        ${$("shutter","Save photo (C) or large photo (Shift+C)","","<i></i>")}
        <kbd>C</kbd>
      </div>
    </div>
    <div class="bell-guide">Drag to frame &nbsp;·&nbsp; Tap to focus &nbsp;·&nbsp; ${matchMedia("(pointer: coarse)").matches?"Pinch":"Scroll"} to zoom</div>
    <i class="bell-mark" hidden></i>
    <i class="bell-curtain"></i>`,s.hidden=!0,document.body.append(s);const v=e=>s.querySelector(e),b=e=>v('[data-command="'+e+'"]'),q=v("select"),w=v(".bell-views"),k=v(".bell-mark"),T=v(".bell-curtain"),R=b("af").querySelector("span"),p=b("light").querySelector("span"),i=v("output"),m=b("stop"),o=b("ev"),g=b("steady"),u=b("pause"),y=b("sound"),z=v(".bell-speed"),A=(e,a)=>{e.textContent!==a&&(e.textContent=a)};function j(e,a,d=e){e.textContent!==a&&(e.textContent=a,d.setAttribute("aria-label",d.title+", "+a))}function K(e,a){const d=String(!!a);e.getAttribute("aria-pressed")!==d&&e.setAttribute("aria-pressed",d)}function S(e){s.classList.toggle("clean",!e),s.querySelectorAll("button,select").forEach(a=>a.tabIndex=e?0:-1)}const H=()=>n.spot==="current"?["current"]:ce.includes(n.spot)?ce:tt;function Z(e,a=!1,d=!0){s.hidden=!e,document.documentElement.classList.toggle("photographing",e),q.querySelector("[value=current]").hidden=!a,c.keys.clear(),n.steady=!1,G.clear(),++Q,k.hidden=!0,e&&(S(d),W(),r.ready&&s.focus({preventScroll:!0}))}let _,N,C;function W(){if(_!==n.spot){const O=H();if(q.value=O[0],!_||!O.includes(_)){w.innerHTML=O.map((l,L)=>$(l,ne[l].name+" ("+(L+1)+")","",ne[l].name)).join("");for(const l of w.children)l.tabIndex=s.classList.contains("clean")?-1:0}for(const l of w.children)K(l,l.dataset.command===n.spot);_=n.spot}const e=F.sonde&&r.driver.sonde.altitude>1250;b("strike").hidden!==e&&(b("strike").hidden=e),N!==h.paused&&(u.innerHTML=fe(h.paused?"play":"pause"),u.title=h.paused?"Play weather (P)":"Pause weather (P)",u.setAttribute("aria-label",u.title),K(u,h.paused),N=h.paused),C!==h.audio&&(y.innerHTML=fe(h.audio?"sound":"mute"),K(y,h.audio),C=h.audio);const a=1/n.focus,d=a>=1e4?"∞":a>=1e3?(a*.001).toFixed(1)+" km":a.toFixed(a>=20?0:1)+" m";A(i,Math.round(n.focal)+" mm"),j(R,d,b("af")),j(m,"ƒ/"+n.stop.toFixed(n.stop<10?1:0));const I=n.shutter>.01?1:n.shutter>.003?5:20;A(z,"1/"+I*Math.round(1/(I*n.shutter))),j(o,(n.ev>0?"+":n.ev===0?"±":"")+n.ev.toFixed(1)+" EV"),j(p,F.mood,b("light")),K(g,n.locked||n.steady)}let Y,Q=0;function X(e=.5,a=.5){const d=++Q;k.hidden=!1,k.style.left=100*e+"%",k.style.top=100*a+"%",k.classList.remove("set"),t(e,a,()=>{d===Q&&(k.classList.add("set"),f?.click("focus"))}),clearTimeout(Y),Y=setTimeout(()=>{k.hidden=!0},880)}function ee(e=!1){window.dispatchEvent(new KeyboardEvent("keydown",{code:"F8",key:"F8",bubbles:!0,cancelable:!0,shiftKey:e}))}function U(e,a=!1){if(e==="exit")return r.bell.leave();e!=="sound"&&x.unlock(),Object.hasOwn(ne,e)&&(++Q,k.hidden=!0,B(e)),e==="rewind"&&P(),e==="hide"&&S(s.classList.contains("clean")),e==="pause"&&(h.paused=!h.paused),e==="sound"&&x.toggleAudio(),e==="light"&&(F.mood=me[(me.indexOf(F.mood)+1)%me.length]),e==="strike"&&!b("strike").hidden&&(E(),h.paused=!0),e==="shutter"&&ee(a),e==="af"&&X(),e==="steady"&&(n.locked=!n.locked),e==="stop"&&(n.stop=de[(de.indexOf(n.stop)+(a?de.length-1:1))%de.length]),e==="ev"&&(n.ev+=a?-.5:.5,n.ev>2&&(n.ev=-2),n.ev<-2&&(n.ev=2)),(e==="wide"||e==="tele")&&c.zoom(n.target*(e==="tele"?1.245:1/1.245)),W()}s.addEventListener("click",e=>{const a=e.target.closest("[data-command]");a&&U(a.dataset.command,e.shiftKey)}),q.addEventListener("change",()=>{U(q.value),q.blur()});const te={KeyP:"pause",Space:"pause",KeyH:"hide",KeyR:"rewind",KeyM:"sound",KeyB:"strike",KeyN:"light",KeyC:"shutter",KeyF:"af",KeyA:"stop",KeyE:"ev",KeyS:"steady"};window.addEventListener("keydown",e=>{if(s.hidden||e.altKey||e.metaKey||e.ctrlKey)return;const a=e.code;if(a==="F8"){e.repeat||(f?.click("shutter"),T.animate([{opacity:.55},{opacity:0}],{duration:118,easing:"ease-out"}));return}if(!(a==="F9"||a==="Tab"||/^F\d+$/.test(a))&&!(e.target.matches?.("select")&&/Arrow|Space|Enter|Escape/.test(a))&&!(e.target.matches?.("button:focus-visible")&&(a==="Enter"||a==="Space"))&&(e.stopImmediatePropagation(),e.preventDefault(),c.keys.add(a),!e.repeat)){if(a.startsWith("Shift")&&(n.steady=!0),a==="Escape"||a==="KeyK")return U("exit");if(a==="KeyV"){const d=r.bell.fromDrive?["current","field","grain"]:["field","grain"];U(d[(d.indexOf(q.value)+1)%d.length])}if(a.startsWith("Digit")){const d=H()[Number(a.slice(-1))-1];d&&U(d)}te[a]&&U(te[a],e.shiftKey)}},!0),window.addEventListener("keyup",e=>{c.keys.delete(e.code),e.code.startsWith("Shift")&&(n.steady=c.keys.has("ShiftLeft")||c.keys.has("ShiftRight"))},!0);const G=new Map;window.addEventListener("blur",()=>{n.steady=!1,c.keys.clear(),G.clear()});function ie(){const[e,a]=G.values();return Math.max(8,Math.hypot(e.x-a.x,e.y-a.y))}return s.addEventListener("pointerdown",e=>{if(!(e.target!==s||e.button!==0)&&(s.setPointerCapture(e.pointerId),G.set(e.pointerId,{x:e.clientX,y:e.clientY,drag:0}),G.size>1))for(const a of G.values())a.drag=1/0}),s.addEventListener("pointermove",e=>{const a=G.get(e.pointerId);if(!a)return;const d=G.size===2?ie():0,I=e.clientX-a.x,O=e.clientY-a.y;a.x=e.clientX,a.y=e.clientY,a.drag+=Math.abs(I)+Math.abs(O),d?c.zoom(n.target*ie()/d):a.drag>4&&c.drag(I,O)}),s.addEventListener("pointerup",e=>{const a=G.get(e.pointerId);G.delete(e.pointerId),!(!a||a.drag>6)&&(s.classList.contains("clean")?S(!0):X(e.clientX/innerWidth,e.clientY/innerHeight))}),s.addEventListener("lostpointercapture",e=>G.delete(e.pointerId)),s.addEventListener("wheel",e=>{e.preventDefault();const a=e.deltaY*(e.deltaMode===1?16:e.deltaMode===2?120:1);c.zoom(n.target*Math.exp(-Math.max(-.25,Math.min(.25,a*.0017))))},{passive:!1}),s.addEventListener("contextmenu",e=>e.preventDefault()),{update:W,show:S,tap:X,handle:U,activate:Z}}const he={bell:{spot:"field",time:28.4,mood:"sunset",rain:1.7,pace:.68,strike:34.5},grain:{spot:"grain",time:0,mood:"day",rain:1,pace:.8,strike:15.2}},ae=r=>r==="current"?"current":ce.includes(r)?"grain":"bell",se=(r,M,x)=>r.has(M)&&Number.isFinite(+r.get(M))?+r.get(M):x;function ot(r){const M=new URLSearchParams(r),x=r.get("site");if(x!=="bell"&&x!=="grainroad")return t=>ye(t,null,M);const f=r.get("spot"),n=f!=="current"&&Object.hasOwn(ne,f)?f:x==="grainroad"?"grain":"field";document.documentElement.dataset.fieldCamera=ae(n);const c=he[ae(n)],B=se(r,"time",se(r,"t",c.time)),P={hud:0,view:"tripod",tour:0,x:1.72,z:225,flow:0,lightning:0,prepare:0,time:B,mood:r.get("mood")||c.mood,rain:se(r,"rain",c.rain),rate:se(r,"rate",c.pace)};for(const[t,E]of Object.entries(P))r.set(t,String(E));return t=>ye(t,n,M,B)}function ye({app:r,grade:M,sound:x,actions:f,hud:n,seek:c,clock:B},P,t,E){const{driver:h,camera:F,settings:s,controls:v,weather:b,scene:q,sky:w,land:k,car:T}=r,R=document.title;let p=!1,i=null,m=null;const o=()=>p&&u.spot!=="current",g=Ne(r),{state:u}=g,y=t.get("optics")!=="0"?Ye(r,M,g,t):null,z=t.get("shelter")==="0"?null:Qe(r,u),A=Je(r,x),j=matchMedia("(prefers-reduced-motion: reduce)").matches,K=t.get("lightning")!=="0"&&!j;let S=1/0,H=null,Z=0;function _(l,L={}){!Object.hasOwn(ne,l)||l==="current"&&!i||(++Z,g.place(l,l==="current"?i.pose:L))}function N(l=void 0){if(u.spot==="current"){H=null,S=1/0,_("current"),c(l??i.time);return}const L=he[ae(u.spot)],D=l??(ae(P)===ae(u.spot)?E:L.time);H=null,S=K&&D<=L.strike?L.strike:1/0,c(D),u.clock=0,u.hand=0,g.update(0,0),z?.update(b.time)}function C(){Object.assign(v,i.controls),s.rate=i.rate,H=null,S=1/0,i.visited&&(c(i.time),i.visited=!1)}function W(l){if(!p||!Object.hasOwn(ne,l)||l==="current"&&!i)return;const L=ae(l),D=ae(u.spot);if(_(l),D!==L)if(l==="current")C(),s.paused=!0;else{i&&(i.visited=!0,D==="current"&&(s.paused=i.paused));const V=he[L];Object.assign(v,{sonde:!1,wind:1,phase:null,type:null,lightning:0,flow:0,mood:V.mood,rain:V.rain}),s.rate=V.pace,N()}}function Y(l,L=ce.includes(u.spot)?2400:695){if(v.sonde&&h.sonde.altitude>1250)return;const D=u.spot==="field"?.346:.245,V=Math.atan(u.sensor*F.aspect*D/u.focal);if(l??=u.heading+V*(u.spot==="corner"?-1:1),b.flash>.03)return;const J=F.position.x+Math.sin(l)*L,ue=F.position.z-Math.cos(l)*L;H=[J,k.heightAt(J,ue),ue],S=1/0,w.strike()}function Q(l,L,D){const V=++Z;y?.focusAt(l,L,J=>{V===Z&&(g.focus(J),D?.(J))})}const X={};for(const l of["mm","focus","x","z","y","angle","heading"])t.has(l)&&Number.isFinite(+t.get(l))&&(X[l]=+t.get(l));u.ev=Math.max(-2,Math.min(se(t,"ev",0),2)),u.stop=Math.max(1.4,Math.min(se(t,"stop",2),16)),u.locked=j||t.get("steady")==="1";const ee=r.bell={rig:g,state:u,optics:y,runoff:z,place:_,select:W,rewind:N,focusAt:Q,strike:Y,enter:G,leave:ie,get active(){return p},get fromDrive(){return!!i}},U=ee.panel=at(r,t,f,A);function te(){m=null,p=!0,s.tour=!1,n.clearKeys(),n.hide(!0),document.title="Field camera · Supercell",y?.enable(!0),z?.enable(!0),U.activate(!0,!!i,!!i||t.get("hud")!=="0")}function G(){if(p||!r.ready)return;const{mood:l,rain:L,wind:D,flow:V,lightning:J,type:ue,phase:Se,sonde:Ae}=v,{paused:Le,rate:Be}=s;i={pose:g.readPose(),hud:s.hud,paused:Le,rate:Be,time:B(),controls:{mood:l,rain:L,wind:D,flow:V,lightning:J,type:ue,phase:Se,sonde:Ae},visited:!1},s.paused=!0,_("current"),te()}function ie(){if(!p)return;++Z,H=null,S=1/0,p=!1,U.activate(!1),y?.enable(!1),z?.enable(!1),A.close(),document.title=R;let l=t.get("hud")!=="0";i?(u.spot==="current"&&!j?m={angle:F.quaternion.clone(),fov:F.fov,elapsed:0}:g.place("current",i.pose),C(),s.paused=i.paused,l=i.hud,i=null):(h.resetCar(),ce.includes(u.spot)&&(T.z=3030,T.y=k.heightAt(T.x,T.z)),h.setView("chase"),v.lightning=Math.max(0,Math.min(1,se(t,"lightning",.55))),s.rate=1,s.paused=t.get("paused")==="1"),n.clearKeys(),n.hide(!l),n.sync(),r.renderer.domElement.focus({preventScroll:!0})}const e=Object.getOwnPropertyDescriptor(h,"heading").get;Object.defineProperty(h,"heading",{get:()=>p?u.heading:e.call(h)});for(const[l,L]of Object.entries({mode:"tripod",atWaterline:!1,inCab:!1,driving:!1})){const D=Object.getOwnPropertyDescriptor(h,l).get;Object.defineProperty(h,l,{get:()=>o()?L:D.call(h)})}const a=h.windAtCamera;h.windAtCamera=l=>{if(!o())return a(l);const{x:L,y:D,z:V}=F.position;return b.windAt(L,V,l,Math.max(0,D-k.heightAt(L,V)))};const d=h.update;h.update=(l,L,D)=>{if(!p){if(d(l,L,D),m){const V=Math.min(1,(m.elapsed+=l)/.32),J=1-V*V*(3-2*V);F.quaternion.slerp(m.angle,J),F.fov+=(m.fov-F.fov)*J,F.updateProjectionMatrix(),F.updateMatrixWorld(),V===1&&(m=null)}return}g.update(l,L),D>=S&&Y(),U.update()};const I=w.update;w.update=(...l)=>{const L=I(...l);return H&&b.flashAge===0&&([b.lightningX,b.lightningY,b.lightningZ]=H,q.getObjectByName("Forked lightning")?.position.set(...H),H=null,I(0,l[1],F,v)),L};const O=k.update;if(k.update=(...l)=>{const L=O(...l);if(!p)return L;const D=z?.update(b.time)||0;return A.update(D,b.time),L},P){_(P,X);const l=he[ae(P)];S=K&&E<=l.strike?l.strike:1/0,te()}}export{ot as prepare};
