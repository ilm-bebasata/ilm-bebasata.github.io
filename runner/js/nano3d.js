// nano3d - محرك WebGL مصغر بلا أي اعتماديات خارجية (نسخة الألعاب: صناديق، خطوط، توهج، إخفاء)
(function(){
function m4mul(a,b){var o=new Float32Array(16);
 for(var c=0;c<4;c++)for(var r=0;r<4;r++){var s=0;
  for(var k=0;k<4;k++)s+=a[k*4+r]*b[c*4+k];o[c*4+r]=s;}return o;}
function m4persp(fov,asp,n,f){var t=1/Math.tan(fov/2),o=new Float32Array(16);
 o[0]=t/asp;o[5]=t;o[10]=(f+n)/(n-f);o[11]=-1;o[14]=2*f*n/(n-f);return o;}
function m4rotX(a){var c=Math.cos(a),s=Math.sin(a);return new Float32Array([1,0,0,0,0,c,s,0,0,-s,c,0,0,0,0,1]);}
function m4rotY(a){var c=Math.cos(a),s=Math.sin(a);return new Float32Array([c,0,-s,0,0,1,0,0,s,0,c,0,0,0,0,1]);}
function m4rotZ(a){var c=Math.cos(a),s=Math.sin(a);return new Float32Array([c,s,0,0,-s,c,0,0,0,0,1,0,0,0,0,1]);}
function m4tz(z){var o=new Float32Array(16);o[0]=o[5]=o[10]=o[15]=1;o[14]=z;return o;}
function m4t(x,y,z){var o=new Float32Array(16);o[0]=o[5]=o[10]=o[15]=1;o[12]=x;o[13]=y;o[14]=z;return o;}
function m4basis(x,y,z,px,py,pz,sx,sy,sz){
 return new Float32Array([x[0]*sx,x[1]*sx,x[2]*sx,0, y[0]*sy,y[1]*sy,y[2]*sy,0, z[0]*sz,z[1]*sz,z[2]*sz,0, px,py,pz,1]);}
function m4place(px,py,pz,sx,sy,sz){return m4basis([1,0,0],[0,1,0],[0,0,1],px,py,pz,sx,sy,sz);}
function norm3(v){var l=Math.hypot(v[0],v[1],v[2])||1;return [v[0]/l,v[1]/l,v[2]/l];}
function cross3(a,b){return [a[1]*b[2]-a[2]*b[1],a[2]*b[0]-a[0]*b[2],a[0]*b[1]-a[1]*b[0]];}

function sphereGeo(lat,lon){var p=[],n=[],ix=[];
 for(var i=0;i<=lat;i++){var th=i/lat*Math.PI,st=Math.sin(th),ct=Math.cos(th);
  for(var j=0;j<=lon;j++){var ph=j/lon*2*Math.PI,sp=Math.sin(ph),cp=Math.cos(ph);
   var x=cp*st,y=ct,z=sp*st;p.push(x,y,z);n.push(x,y,z);}}
 for(var i2=0;i2<lat;i2++)for(var j2=0;j2<lon;j2++){
  var a=i2*(lon+1)+j2,b=a+lon+1;ix.push(a,b,a+1,b,b+1,a+1);}
 return {pos:new Float32Array(p),nor:new Float32Array(n),idx:new Uint16Array(ix)};}
function cylGeo(seg){var p=[],n=[],ix=[];
 for(var i=0;i<=seg;i++){var a=i/seg*2*Math.PI,x=Math.cos(a),z=Math.sin(a);
  p.push(x,0.5,z, x,-0.5,z); n.push(x,0,z, x,0,z);}
 for(var j=0;j<seg;j++){var a2=j*2;ix.push(a2,a2+1,a2+2, a2+1,a2+3,a2+2);}
 return {pos:new Float32Array(p),nor:new Float32Array(n),idx:new Uint16Array(ix)};}
function boxGeo(){var p=[],n=[],ix=[],f=[[1,0,0],[-1,0,0],[0,1,0],[0,-1,0],[0,0,1],[0,0,-1]];
 f.forEach(function(d,fi){var u=Math.abs(d[0])?[0,1,0]:[1,0,0],v=cross3(d,u);
  var b=fi*4;
  [[-1,-1],[1,-1],[1,1],[-1,1]].forEach(function(s){
   p.push(d[0]+u[0]*s[0]+v[0]*s[1], d[1]+u[1]*s[0]+v[1]*s[1], d[2]+u[2]*s[0]+v[2]*s[1]);
   n.push(d[0],d[1],d[2]);});
  ix.push(b,b+1,b+2, b,b+2,b+3);});
 return {pos:new Float32Array(p),nor:new Float32Array(n),idx:new Uint16Array(ix)};}
function circlePts(seg){var p=[];for(var i=0;i<seg;i++){var a=i/seg*2*Math.PI;p.push(Math.cos(a),0,Math.sin(a));}
 return new Float32Array(p);}

var VS='attribute vec3 aPos;attribute vec3 aNor;uniform mat4 uProj,uView,uWorld,uModel;varying vec3 vN;void main(){mat4 m=uWorld*uModel;gl_Position=uProj*uView*m*vec4(aPos,1.0);vN=mat3(m[0].xyz,m[1].xyz,m[2].xyz)*aNor;}';
var FS='precision mediump float;varying vec3 vN;uniform vec3 uColor;uniform float uGlow;void main(){vec3 n=normalize(vN);vec3 l1=normalize(vec3(0.55,0.8,0.65));vec3 l2=normalize(vec3(-0.6,-0.35,-0.55));float d=max(dot(n,l1),0.0)*0.85+max(dot(n,l2),0.0)*0.30+0.45;d=mix(d,1.1,uGlow);vec3 h=normalize(l1+vec3(0.0,0.0,1.0));float sp=pow(max(dot(n,h),0.0),28.0)*0.4;gl_FragColor=vec4(uColor*d+vec3(sp)*(1.0-uGlow),1.0);}';
var LVS='attribute vec3 aPos;uniform mat4 uProj,uView,uWorld,uModel;void main(){gl_Position=uProj*uView*uWorld*uModel*vec4(aPos,1.0);}';
var LFS='precision mediump float;uniform vec3 uColor;void main(){gl_FragColor=vec4(uColor,1.0);}';

function compile(gl,vs,fs){function sh(t,s){var o=gl.createShader(t);gl.shaderSource(o,s);gl.compileShader(o);return o;}
 var p=gl.createProgram();gl.attachShader(p,sh(gl.VERTEX_SHADER,vs));gl.attachShader(p,sh(gl.FRAGMENT_SHADER,fs));gl.linkProgram(p);return p;}

window.N3=function(canvas){
 var gl=canvas.getContext('webgl',{alpha:true,antialias:true});
 if(!gl)return null;
 gl.enable(gl.DEPTH_TEST);gl.clearColor(0,0,0,0);
 var prog=compile(gl,VS,FS),lprog=compile(gl,LVS,LFS);
 gl.useProgram(prog);
 var U={},LU={};
 ['uProj','uView','uWorld','uModel','uColor','uGlow'].forEach(function(u){U[u]=gl.getUniformLocation(prog,u);});
 ['uProj','uView','uWorld','uModel','uColor'].forEach(function(u){LU[u]=gl.getUniformLocation(lprog,u);});
 var aPos=gl.getAttribLocation(prog,'aPos'),aNor=gl.getAttribLocation(prog,'aNor');
 var lPos=gl.getAttribLocation(lprog,'aPos');
 var sphereB,cylB,boxB;
 function buf(geo){var vb=gl.createBuffer();gl.bindBuffer(gl.ARRAY_BUFFER,vb);gl.bufferData(gl.ARRAY_BUFFER,geo.pos,gl.STATIC_DRAW);
  var nb=gl.createBuffer();gl.bindBuffer(gl.ARRAY_BUFFER,nb);gl.bufferData(gl.ARRAY_BUFFER,geo.nor,gl.STATIC_DRAW);
  var ib=gl.createBuffer();gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER,ib);gl.bufferData(gl.ELEMENT_ARRAY_BUFFER,geo.idx,gl.STATIC_DRAW);
  return {vb:vb,nb:nb,ib:ib,count:geo.idx.length};}
 sphereB=buf(sphereGeo(18,24));cylB=buf(cylGeo(12));boxB=buf(boxGeo());
 function lineBuf(pts){var vb=gl.createBuffer();gl.bindBuffer(gl.ARRAY_BUFFER,vb);gl.bufferData(gl.ARRAY_BUFFER,pts,gl.STATIC_DRAW);
  return {vb:vb,count:pts.length/3};}
 function node(kind,b,color,model){return {kind:kind,b:b,color:color,model:model,glow:0,hide:false};}
 var api={
  sphere:function(color,model){var n=node('mesh',sphereB,color,model);return n;},
  cylinder:function(color,model){return node('mesh',cylB,color,model);},
  box:function(color,model){return node('mesh',boxB,color,model);},
  ring:function(radius,color){var lb=lineBuf(circlePts(72));
   return node('line',lb,color,m4place(0,0,0,radius,1,radius));},
  loop:function(pts,color,model){return node('line',lineBuf(pts),color,model||m4place(0,0,0,1,1,1));},
  segs:function(pts,color,model){var n=node('line',lineBuf(pts),color,model||m4place(0,0,0,1,1,1));n.kind='segs';return n;},
  render:function(nodes,world,dist){
   var w=canvas.clientWidth,h=canvas.clientHeight;
   if(canvas.width!==Math.round(w*Math.min(devicePixelRatio||1,2))){
    var dpr=Math.min(devicePixelRatio||1,2);canvas.width=Math.round(w*dpr);canvas.height=Math.round(h*dpr);}
   gl.viewport(0,0,canvas.width,canvas.height);gl.clear(gl.COLOR_BUFFER_BIT|gl.DEPTH_BUFFER_BIT);
   var proj=m4persp(0.8,canvas.width/canvas.height,0.1,200),view=m4tz(-(dist||10));
   gl.useProgram(prog);
   gl.uniformMatrix4fv(U.uProj,false,proj);gl.uniformMatrix4fv(U.uView,false,view);gl.uniformMatrix4fv(U.uWorld,false,world);
   gl.enableVertexAttribArray(aPos);gl.enableVertexAttribArray(aNor);
   nodes.forEach(function(nd){
    if(nd.kind==='mesh'&&!nd.hide){
     gl.uniformMatrix4fv(U.uModel,false,nd.model);gl.uniform3fv(U.uColor,nd.color);gl.uniform1f(U.uGlow,nd.glow||0);
     gl.bindBuffer(gl.ARRAY_BUFFER,nd.b.vb);gl.vertexAttribPointer(aPos,3,gl.FLOAT,false,0,0);
     gl.bindBuffer(gl.ARRAY_BUFFER,nd.b.nb);gl.vertexAttribPointer(aNor,3,gl.FLOAT,false,0,0);
     gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER,nd.b.ib);
     gl.drawElements(gl.TRIANGLES,nd.b.count,gl.UNSIGNED_SHORT,0);}});
   gl.useProgram(lprog);
   gl.uniformMatrix4fv(LU.uProj,false,proj);gl.uniformMatrix4fv(LU.uView,false,view);gl.uniformMatrix4fv(LU.uWorld,false,world);
   gl.enableVertexAttribArray(lPos);
   nodes.forEach(function(nd){
    if((nd.kind==='line'||nd.kind==='segs')&&!nd.hide){
     gl.uniformMatrix4fv(LU.uModel,false,nd.model);gl.uniform3fv(LU.uColor,nd.color);
     gl.bindBuffer(gl.ARRAY_BUFFER,nd.b.vb);gl.vertexAttribPointer(lPos,3,gl.FLOAT,false,0,0);
     gl.drawArrays(nd.kind==='segs'?gl.LINES:gl.LINE_LOOP,0,nd.b.count);}});},
  m4mul:m4mul,m4rotX:m4rotX,m4rotY:m4rotY,m4rotZ:m4rotZ,m4basis:m4basis,m4place:m4place,m4t:m4t,m4tz:m4tz,
  norm3:norm3,cross3:cross3
 };
 return api;
};
})();
