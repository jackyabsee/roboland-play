import{r as e}from"./rolldown-runtime-BLXQ4ufn.js";import{c as t,n}from"./react-vendor-DTg9gJAK.js";import{c as r,s as i}from"./r3f-drei-BaPalU9A.js";import{Ct as a,n as o,p as s,t as c}from"./three-core-BX8Wv-ak.js";import{S as l}from"./audio-D1KngLmH.js";var u=e(t(),1),d=n(),f=`
varying vec3 vWorldDir;
void main() {
  vWorldDir = normalize(position);
  gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
}
`,p=`
varying vec3 vWorldDir;
uniform vec3 uZenith;
uniform vec3 uMidSky;
uniform vec3 uHorizon;
uniform vec3 uSunColor;
uniform vec3 uSunDir;

void main() {
  vec3 dir = normalize(vWorldDir + vec3(1e-5));
  vec3 sun = normalize(uSunDir + vec3(1e-5));
  float h = clamp(dir.y * 0.9 + 0.12, 0.0, 1.0);

  vec3 sky = mix(uHorizon, uMidSky, smoothstep(0.0, 0.34, h));
  sky = mix(sky, uZenith, pow(max(0.0001, h), 0.72));

  float mu = clamp(dot(dir, sun), 0.0, 1.0);
  float halo = pow(max(0.0001, mu), 7.5) * 0.24;
  float disc = smoothstep(0.9965, 0.9992, mu) * 0.85;
  sky += uSunColor * (halo + disc);

  gl_FragColor = vec4(sky, 1.0);
}
`,m=(0,u.memo)(function({sunPosition:e,skyColor:t=`#87cefa`,ultra:n=!0}){let r=e[0],o=e[1],c=e[2],l=(0,u.useMemo)(()=>{let e=new s(t),n=e.clone().lerp(new s(`#1d5ec4`),.55),i=new s(`#ffe5c4`).lerp(e,.35);return{uZenith:{value:n},uMidSky:{value:e},uHorizon:{value:i},uSunColor:{value:new s(`#fff3cf`)},uSunDir:{value:new a(r,o,c).normalize()}}},[t,r,o,c]),m=(0,u.useRef)([]);i(e=>{if(!n)return;let t=e.clock.elapsedTime;m.current.forEach((e,n)=>{if(!e)return;let r=e.material;r.opacity=.028+Math.sin(t*.45+n*1.3)*.012})});let g=(0,u.useMemo)(()=>new a(r,o,c).normalize(),[r,o,c]);return(0,d.jsxs)(`group`,{children:[(0,d.jsxs)(`mesh`,{frustumCulled:!1,children:[(0,d.jsx)(`sphereGeometry`,{args:[210,24,14]}),(0,d.jsx)(`shaderMaterial`,{side:1,depthWrite:!1,uniforms:l,vertexShader:f,fragmentShader:p})]}),(0,d.jsx)(h,{}),n&&[-14,-3,9,20].map((e,t)=>(0,d.jsxs)(`mesh`,{ref:e=>m.current[t]=e,position:[g.x*26+e*.55,15+t%2*3,g.z*26-e*.65],rotation:[.25,-.55,.42],children:[(0,d.jsx)(`planeGeometry`,{args:[7.5,42]}),(0,d.jsx)(`meshBasicMaterial`,{color:`#ffe9b0`,transparent:!0,opacity:.032,depthWrite:!1,blending:2,side:2})]},e))]})});function h(){let e=(0,u.useMemo)(()=>[{angle:-2.4,r:122,w:34,h:18,color:`#78a6d1`},{angle:-1.75,r:128,w:42,h:24,color:`#6d9ac7`},{angle:-.95,r:132,w:36,h:19,color:`#7aa7d2`},{angle:.45,r:136,w:40,h:22,color:`#74a1ce`},{angle:1.5,r:128,w:34,h:16,color:`#80add6`},{angle:2.35,r:126,w:38,h:20,color:`#76a4d0`}],[]);return(0,d.jsx)(`group`,{position:[0,-5.5,0],children:e.map((e,t)=>(0,d.jsxs)(`mesh`,{position:[Math.cos(e.angle)*e.r,e.h*.25,Math.sin(e.angle)*e.r],rotation:[0,-e.angle+Math.PI/2,0],scale:[e.w*.72,e.h*.62,e.w*.45],children:[(0,d.jsx)(`sphereGeometry`,{args:[1,14,10]}),(0,d.jsx)(`meshBasicMaterial`,{color:`#8cb8de`,transparent:!0,opacity:.26,depthWrite:!1})]},t))})}var g=new WeakMap,_=[16,28,14],v=(0,u.memo)(function({skyColor:e=`#87cefa`,groundColor:t=`#5c8a3a`,sunPosition:n=_,sunIntensity:i=1.55,envIntensity:a=.85,shadowExtent:s=34,castShadow:f=!0,fogNear:p,fogFar:h,atmosphere:v=!1}){let y=r(e=>e.gl),b=r(e=>e.scene),x=l(e=>e.settings.graphicsQuality??`ultra`)===`ultra`;(0,u.useEffect)(()=>{y.toneMapping=4,y.toneMappingExposure=1.08;let e=g.get(y);if(!e){let t=new o(y);t.compileEquirectangularShader();let n=new c;e=t.fromScene(n,.04).texture,g.set(y,e),n.dispose(),t.dispose()}b.environment=e,b.environmentIntensity=Math.min(1.2,a*1.12)},[y,b,a]);let S=x?[1024,1024]:[512,512];return(0,d.jsxs)(d.Fragment,{children:[(0,d.jsx)(`color`,{attach:`background`,args:[e]}),p!==void 0&&h!==void 0&&(0,d.jsx)(`fog`,{attach:`fog`,args:[e,p,h]}),v&&(0,d.jsx)(m,{sunPosition:n,skyColor:e,ultra:x}),(0,d.jsx)(`hemisphereLight`,{args:[`#e0f2ff`,t,.92]}),(0,d.jsx)(`directionalLight`,{color:`#fff3d6`,position:n,intensity:i*1.15,castShadow:f,"shadow-mapSize":S,"shadow-bias":-25e-5,"shadow-normalBias":.035,"shadow-camera-left":-s,"shadow-camera-right":s,"shadow-camera-top":s,"shadow-camera-bottom":-s,"shadow-camera-near":1,"shadow-camera-far":120}),(0,d.jsx)(`directionalLight`,{color:`#ffdba8`,position:[-n[0]*.75,n[1]*.45,-n[2]*.75],intensity:.42})]})});export{v as t};