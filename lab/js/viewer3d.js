// محرك العرض ثلاثي الأبعاد المشترك (خفيف للموبايلات المتوسطة)
(function(){
var sphereGeoCache={};
function sphereGeo(r){var k=r.toFixed(3);if(!sphereGeoCache[k])sphereGeoCache[k]=new THREE.SphereGeometry(r,20,14);return sphereGeoCache[k];}

window.makeViewer=function(holder,opts){
 opts=opts||{};
 var W=holder.clientWidth,H=opts.height||360;
 var renderer=new THREE.WebGLRenderer({antialias:true,alpha:true});
 renderer.setPixelRatio(Math.min(window.devicePixelRatio||1,2));
 renderer.setSize(W,H);
 holder.appendChild(renderer.domElement);
 var scene=new THREE.Scene();
 var camera=new THREE.PerspectiveCamera(45,W/H,0.1,100);
 camera.position.set(0,0,opts.dist||6);
 scene.add(new THREE.AmbientLight(0xffffff,0.55));
 var d1=new THREE.DirectionalLight(0xffffff,0.9);d1.position.set(4,6,6);scene.add(d1);
 var d2=new THREE.DirectionalLight(0x88aaff,0.35);d2.position.set(-5,-3,-4);scene.add(d2);
 var group=new THREE.Group();scene.add(group);
 var autoRotate=opts.autoRotate!==false, running=true, tickCb=null;
 // تدوير بالسحب وتقريب بالعجلة والقرصة
 var pts={},pinch0=0,dist0=0,rot={x:0.35,y:0.5};
 function pd(e){pts[e.pointerId]={x:e.clientX,y:e.clientY};
  if(Object.keys(pts).length===2){var a=Object.values(pts);pinch0=Math.hypot(a[0].x-a[1].x,a[0].y-a[1].y);dist0=camera.position.z;}}
 function pm(e){if(!pts[e.pointerId])return;
  var keys=Object.keys(pts);
  if(keys.length===2){pts[e.pointerId]={x:e.clientX,y:e.clientY};
   var a=Object.values(pts);var p=Math.hypot(a[0].x-a[1].x,a[0].y-a[1].y);
   if(pinch0>0)camera.position.z=Math.max(2,Math.min(14,dist0*pinch0/p));return;}
  var dx=e.clientX-pts[e.pointerId].x,dy=e.clientY-pts[e.pointerId].y;
  pts[e.pointerId]={x:e.clientX,y:e.clientY};
  rot.y+=dx*0.008;rot.x+=dy*0.008;rot.x=Math.max(-1.5,Math.min(1.5,rot.x));}
 function pu(e){delete pts[e.pointerId];pinch0=0;}
 var el=renderer.domElement;
 el.addEventListener('pointerdown',pd);el.addEventListener('pointermove',pm);
 el.addEventListener('pointerup',pu);el.addEventListener('pointercancel',pu);el.addEventListener('pointerleave',pu);
 el.addEventListener('wheel',function(e){e.preventDefault();camera.position.z=Math.max(2,Math.min(14,camera.position.z+e.deltaY*0.005));},{passive:false});
 var last=0;
 function loop(t){if(!running)return;requestAnimationFrame(loop);
  if(t-last<1000/40&&opts.lowFps!==false){}last=t;
  if(autoRotate)rot.y+=0.006;
  group.rotation.x+= (rot.x-group.rotation.x)*0.15;
  group.rotation.y+= (rot.y-group.rotation.y)*0.15;
  if(tickCb)tickCb(t);
  renderer.render(scene,camera);}
 requestAnimationFrame(loop);
 return {
  setModel:function(g){while(group.children.length)group.remove(group.children[0]);group.add(g);},
  setAuto:function(v){autoRotate=v;},
  onTick:function(f){tickCb=f;},
  resize:function(){var w=holder.clientWidth;renderer.setSize(w,H);camera.aspect=w/H;camera.updateProjectionMatrix();},
  dispose:function(){running=false;if(el.parentNode)el.parentNode.removeChild(el);renderer.dispose();}
 };
};

// بناء مجسم جزيء من البيانات
window.buildMolecule=function(mol){
 var g=new THREE.Group();
 mol.atoms.forEach(function(a){
  var info=ELEMENT_INFO[a[0]];
  var m=new THREE.Mesh(sphereGeo(info.r*0.9),new THREE.MeshStandardMaterial({color:info.color,roughness:0.32,metalness:0.12}));
  m.position.set(a[1],a[2],a[3]);g.add(m);});
 var bondMat=new THREE.MeshStandardMaterial({color:0xb8c4d8,roughness:0.5,metalness:0.2});
 mol.bonds.forEach(function(b){
  var A=mol.atoms[b[0]],B=mol.atoms[b[1]],order=b[2];
  var va=new THREE.Vector3(A[1],A[2],A[3]),vb=new THREE.Vector3(B[1],B[2],B[3]);
  var dir=vb.clone().sub(va),len=dir.length();dir.normalize();
  var perp=new THREE.Vector3(0,1,0);
  if(Math.abs(dir.y)>0.9)perp.set(1,0,0);
  var off=new THREE.Vector3().crossVectors(dir,perp).normalize();
  var n=order,spread=order===2?0.16:order===3?0.20:0;
  for(var i=0;i<n;i++){
   var o=(i-(n-1)/2)*spread;
   var cyl=new THREE.Mesh(new THREE.CylinderGeometry(0.07,0.07,len,10),bondMat);
   cyl.position.copy(va).add(dir.clone().multiplyScalar(len/2)).add(off.clone().multiplyScalar(o));
   cyl.quaternion.setFromUnitVectors(new THREE.Vector3(0,1,0),dir);
   g.add(cyl);}});
 // توسيط وتصغير لملاءمة المشهد
 var box=new THREE.Box3().setFromObject(g),c=new THREE.Vector3();box.getCenter(c);
 var s=new THREE.Vector3();box.getSize(s);var maxDim=Math.max(s.x,s.y,s.z);
 var wrap=new THREE.Group();g.position.copy(c).multiplyScalar(-1);wrap.add(g);
 var sc=2.6/Math.max(maxDim,0.8);wrap.scale.setScalar(Math.min(sc,1.6));
 return wrap;
};

// بناء نموذج بور لذرة عنصر
window.buildAtom=function(atom){
 var g=new THREE.Group();
 var protons=atom.z,neutrons=Math.max(0,Math.round(parseFloat(atom.mass))-atom.z);
 var total=Math.min(protons+neutrons,26),shown=0;
 var pMat=new THREE.MeshStandardMaterial({color:0xff5a4e,roughness:0.4});
 var nMat=new THREE.MeshStandardMaterial({color:0xc9d2e0,roughness:0.4});
 for(var i=0;i<total;i++){
  var isP=i<protons;
  var phi=Math.acos(1-2*(i+0.5)/total),th=Math.PI*(1+Math.sqrt(5))*i;
  var rr=0.34;
  var m=new THREE.Mesh(sphereGeo(0.16),isP?pMat:nMat);
  m.position.set(rr*Math.sin(phi)*Math.cos(th),rr*Math.cos(phi)*0.6,rr*Math.sin(phi)*Math.sin(th));
  g.add(m);shown++;}
 var glow=new THREE.Mesh(sphereGeo(0.75),new THREE.MeshBasicMaterial({color:0xff7a3c,transparent:true,opacity:0.10}));
 g.add(glow);
 var electrons=[];
 var eMat=new THREE.MeshStandardMaterial({color:0x4fc3f7,emissive:0x1a5f9e,roughness:0.3});
 atom.shells.forEach(function(count,si){
  var R=1.35+si*0.8;
  var pts=[];for(var k=0;k<=64;k++){var a2=k/64*Math.PI*2;pts.push(new THREE.Vector3(Math.cos(a2)*R,0,Math.sin(a2)*R));}
  var ring=new THREE.Line(new THREE.BufferGeometry().setFromPoints(pts),new THREE.LineBasicMaterial({color:0x3a5a9e}));
  g.add(ring);
  for(var e=0;e<count;e++){
   var em=new THREE.Mesh(sphereGeo(0.11),eMat);g.add(em);
   electrons.push({mesh:em,R:R,phase:e/count*Math.PI*2,speed:0.9/(si+1)+0.25,shell:si});}});
 return {group:g,electrons:electrons};
};
})();
