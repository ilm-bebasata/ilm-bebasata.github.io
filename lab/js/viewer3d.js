// عارض ثلاثي الأبعاد مبني على nano3d (بدون مكتبات خارجية)
(function(){
function rgb(hex){return [((hex>>16)&255)/255,((hex>>8)&255)/255,(hex&255)/255];}

window.makeViewer=function(holder,opts){
 opts=opts||{};
 var H=opts.height||360;
 var canvas=document.createElement('canvas');
 canvas.style.cssText='display:block;width:100%;height:'+H+'px;touch-action:none';
 holder.appendChild(canvas);
 var gl=window.N3?N3(canvas):null;
 if(gl)window._n3fact=gl; // كل المجسمات تتبنى على نفس السياق
 var dist=opts.dist||6,autoRotate=opts.autoRotate!==false,running=true,tickCb=null;
 var rot={x:0.35,y:0.5},model={nodes:[]};
 var pts={},pinch0=0,dist0=0;
 function pd(e){pts[e.pointerId]={x:e.clientX,y:e.clientY};
  if(Object.keys(pts).length===2){var a=Object.values(pts);pinch0=Math.hypot(a[0].x-a[1].x,a[0].y-a[1].y);dist0=dist;}}
 function pm(e){if(!pts[e.pointerId])return;
  if(Object.keys(pts).length===2){pts[e.pointerId]={x:e.clientX,y:e.clientY};
   var a=Object.values(pts);var p=Math.hypot(a[0].x-a[1].x,a[0].y-a[1].y);
   if(pinch0>0)dist=Math.max(2,Math.min(16,dist0*pinch0/p));return;}
  var dx=e.clientX-pts[e.pointerId].x,dy=e.clientY-pts[e.pointerId].y;
  pts[e.pointerId]={x:e.clientX,y:e.clientY};
  rot.y+=dx*0.008;rot.x+=dy*0.008;rot.x=Math.max(-1.5,Math.min(1.5,rot.x));}
 function pu(e){delete pts[e.pointerId];pinch0=0;}
 canvas.addEventListener('pointerdown',pd);canvas.addEventListener('pointermove',pm);
 canvas.addEventListener('pointerup',pu);canvas.addEventListener('pointercancel',pu);canvas.addEventListener('pointerleave',pu);
 canvas.addEventListener('wheel',function(e){e.preventDefault();dist=Math.max(2,Math.min(16,dist+e.deltaY*0.005));},{passive:false});
 var cur={x:rot.x,y:rot.y};
 function loop(t){if(!running)return;requestAnimationFrame(loop);
  if(autoRotate)rot.y+=0.006;
  cur.x+=(rot.x-cur.x)*0.15;cur.y+=(rot.y-cur.y)*0.15;
  if(tickCb)tickCb(t);
  if(gl){var world=gl.m4mul(gl.m4rotX(cur.x),gl.m4rotY(cur.y));
   gl.render(model.nodes,world,canvas.clientWidth/H,dist);}}
 requestAnimationFrame(loop);
 return {
  setModel:function(m){model=m;},
  setAuto:function(v){autoRotate=v;},
  onTick:function(f){tickCb=f;},
  resize:function(){},
  dispose:function(){running=false;if(canvas.parentNode)canvas.parentNode.removeChild(canvas);}
 };
};

function bboxFit(points,atoms){
 var min=[1e9,1e9,1e9],max=[-1e9,-1e9,-1e9];
 points.forEach(function(p){for(var i=0;i<3;i++){min[i]=Math.min(min[i],p[i]);max[i]=Math.max(max[i],p[i]);}});
 var c=[(min[0]+max[0])/2,(min[1]+max[1])/2,(min[2]+max[2])/2];
 var size=Math.max(max[0]-min[0],max[1]-min[1],max[2]-min[2],0.8);
 var sc=Math.min(2.6/size,1.6);
 return {c:c,sc:sc};
}

window.buildMolecule=function(mol){
 var V=null,nodes=[];
 V=window._n3fact; // نفس سياق العارض الحي
 if(!V)return {nodes:[]};
 var pts=mol.atoms.map(function(a){return [a[1],a[2],a[3]];});
 var fit=bboxFit(pts);
 function T(p){return [(p[0]-fit.c[0])*fit.sc,(p[1]-fit.c[1])*fit.sc,(p[2]-fit.c[2])*fit.sc];}
 mol.atoms.forEach(function(a){
  var info=ELEMENT_INFO[a[0]],p=T([a[1],a[2],a[3]]);
  var r=info.r*0.9*fit.sc;
  nodes.push(V.sphere(rgb(info.color),V.m4basis([1,0,0],[0,1,0],[0,0,1],p[0],p[1],p[2],r,r,r)));});
 var bondCol=rgb(0xb8c4d8);
 mol.bonds.forEach(function(b){
  var A=mol.atoms[b[0]],B=mol.atoms[b[1]],order=b[2];
  var pa=T([A[1],A[2],A[3]]),pb=T([B[1],B[2],B[3]]);
  var d=[pb[0]-pa[0],pb[1]-pa[1],pb[2]-pa[2]];
  var len=Math.hypot(d[0],d[1],d[2]);var y=V.norm3(d);
  var x=Math.abs(y[1])>0.9?V.cross3([1,0,0],y):V.cross3([0,1,0],y);
  x=V.norm3(x);var z=V.cross3(x,y);
  var n=order,spread=order===2?0.16*fit.sc:order===3?0.20*fit.sc:0;
  for(var i=0;i<n;i++){
   var o=(i-(n-1)/2)*spread;
   var mid=[(pa[0]+pb[0])/2+x[0]*o,(pa[1]+pb[1])/2+x[1]*o,(pa[2]+pb[2])/2+x[2]*o];
   nodes.push(V.cylinder(bondCol,V.m4basis(x,y,z,mid[0],mid[1],mid[2],0.07*fit.sc,len,0.07*fit.sc)));}});
 return {nodes:nodes};
};

window.buildAtom=function(atom){
 var V=window._n3fact;
 if(!V)return {group:{nodes:[]},electrons:[]};
 var nodes=[];
 var protons=atom.z,neutrons=Math.max(0,Math.round(parseFloat(atom.mass))-atom.z);
 var total=Math.min(protons+neutrons,26);
 for(var i=0;i<total;i++){
  var isP=i<protons;
  var phi=Math.acos(1-2*(i+0.5)/total),th=Math.PI*(1+Math.sqrt(5))*i;
  var rr=0.34;
  nodes.push(V.sphere(rgb(isP?0xff5a4e:0xc9d2e0),
   V.m4basis([1,0,0],[0,1,0],[0,0,1],rr*Math.sin(phi)*Math.cos(th),rr*Math.cos(phi)*0.6,rr*Math.sin(phi)*Math.sin(th),0.16,0.16,0.16)));}
 var electrons=[];
 atom.shells.forEach(function(count,si){
  var R=1.35+si*0.8;
  nodes.push(V.ring(R,rgb(0x3a5a9e)));
  for(var e=0;e<count;e++){
   var node={r:R,phase:e/count*Math.PI*2,speed:0.9/(si+1)+0.25};
   var m={position:{x:0,y:0,z:0}};
   node.sphereNode=V.sphere(rgb(0x4fc3f7),V.m4basis([1,0,0],[0,1,0],[0,0,1],R,0,0,0.11,0.11,0.11));
   node.base=node.sphereNode.model;
   m.position.set=function(n){return function(x,y2,z2){
    n.sphereNode.model=V.m4basis([1,0,0],[0,1,0],[0,0,1],x,y2,z2,0.11,0.11,0.11);};}(node);
   node.mesh=m;
   nodes.push(node.sphereNode);
   electrons.push({mesh:node.mesh,R:node.r,phase:node.phase,speed:node.speed});}});
 return {group:{nodes:nodes},electrons:electrons};
};
})();
