/* The 3D stage behind the portfolio: createStage(options), typed in stage.d.ts.
   The numbers are tuned by eye against the approved design. */
import * as T from 'three';
import { buildModels } from './models';

var ROOMS={car:'#FFC21A',can:'#4B3CC4',fiber:'#63C1EE',cyo:'#F0692F'};
var IDS=['car','can','fiber','cyo'];
var NIGHT={bg:'#221A45',moon:'#6F86FF',lamp:'#FFEBC4',pool:'#5E4E8E'};
var cl=function(v){return v<0?0:v>1?1:v;},ease=function(t){t=cl(t);return t*t*(3-2*t);},mix=function(a,b,t){return a+(b-a)*t;};
var out=function(t){t=cl(t);return 1-Math.pow(1-t,4);};
function spr(x){return {x:x,v:0,t:x};}
function step(s,w,dt,snap){if(snap){s.x=s.t;s.v=0;return s.x;}var d=s.x-s.t,e=Math.exp(-w*dt),b=s.v+w*d;s.x=s.t+(d+b*dt)*e;s.v=(s.v-w*b*dt)*e;return s.x;}
function still(s){return Math.abs(s.x-s.t)<.0006&&Math.abs(s.v)<.0006;}

export function createStage(o){
  var V=function(x,y,z){return new T.Vector3(x,y,z);},cv=o.canvas;
  var gl=new T.WebGLRenderer({canvas:cv,antialias:true,alpha:false,powerPreference:'high-performance'});
  gl.shadowMap.enabled=true;gl.shadowMap.type=T.VSMShadowMap;gl.toneMapping=T.NoToneMapping;gl.autoClear=false;
  var S=new T.Scene(),cam=new T.PerspectiveCamera(24,1,.5,200),W=0,H=0,narrow=false,reduced=!!o.reduced,dead=false,gone=false;
  var M=buildModels({ fonts: o.fonts });

  /* light: one small studio per room so each room tints its own object */
  var pm=new T.PMREMGenerator(gl),env={},col={};
  IDS.forEach(function(id){
    var es=new T.Scene(),room=new T.Color(ROOMS[id]),g=new T.SphereGeometry(10,32,16),c=[],p=g.attributes.position,k=new T.Color(),top=new T.Color('#fffaf2'),mid=room.clone().lerp(new T.Color('#fff'),{car:.5,can:.74,fiber:.7,cyo:.78}[id]),low=room.clone().multiplyScalar(.7);
    for(var i=0;i<p.count;i++){var h=p.getY(i)/10;k.copy(mid);if(h>0)k.lerp(top,h);else k.lerp(low,Math.min(1,-h*2));c.push(k.r,k.g,k.b);}
    g.setAttribute('color',new T.Float32BufferAttribute(c,3));es.add(new T.Mesh(g,new T.MeshBasicMaterial({vertexColors:true,side:T.BackSide})));
    [[6,5,4,7,4,3.2],[-6,3,5,2,5,2.2],[0,8,0,8,3,2],[0,1,-8,12,2,.15]].forEach(function(q){var m=new T.Mesh(new T.PlaneGeometry(q[3],q[4]),new T.MeshBasicMaterial({color:new T.Color(q[5],q[5],q[5]),side:T.DoubleSide}));m.position.set(q[0],q[1],q[2]);m.lookAt(0,0,0);es.add(m);});
    env[id]=pm.fromScene(es,.03).texture;es.traverse(function(m){if(m.geometry){m.geometry.dispose();m.material.dispose();}});
    col[id]={bg:room,shade:room.clone().multiplyScalar(.26),bounce:room.clone().lerp(new T.Color('#fff'),{car:.35,can:.6,fiber:.5,cyo:.7}[id])};
  });pm.dispose();
  S.environmentIntensity=.78;
  var hemi=new T.HemisphereLight('#ffffff','#ffffff',.5);S.add(hemi);
  var key=new T.DirectionalLight('#fffaf0',2);key.castShadow=true;key.shadow.mapSize.set(2048,2048);key.shadow.radius=4;key.shadow.blurSamples=14;key.shadow.bias=-.0005;S.add(key,key.target);
  var rim=new T.DirectionalLight('#ffffff',.8);rim.position.set(-7,4,-5);S.add(rim);
  var floorMat=new T.ShadowMaterial({opacity:.5}),floor=new T.Mesh(new T.PlaneGeometry(160,120),floorMat);floor.rotation.x=-Math.PI/2;floor.receiveShadow=true;S.add(floor);

  /* pictures */
  var tex={};Object.keys(o.textures).forEach(function(k){var d=o.textures[k],im=new Image(),t=new T.Texture(im);t.colorSpace=T.SRGBColorSpace;t.anisotropy=8;
    im.onload=function(){if(dead)return;var a=im.width/im.height,q=d.aspect||1;if(a>q){t.repeat.x=q/a;t.offset.x=(1-t.repeat.x)/2;}else{t.repeat.y=a/q;t.offset.y=(1-t.repeat.y)*(d.top?1:.5);}t.needsUpdate=true;if(gl.initTexture)gl.initTexture(t);wake();};im.src=d.src;tex[k]=t;});

  /* the four pieces */
  var car=M.car(),board=M.board(),phone=M.phone([tex.map,tex.signal,tex.colours,tex.loss]),photos=M.photos([tex.p0,tex.p1,tex.dog,tex.p3,tex.p4]);
  var P={
    car:{obj:car,yaw:-.62,s:1,lift:0},
    can:{obj:board,yaw:-.34,s:1.12,lift:.42},
    fiber:{obj:phone,yaw:-.36,s:1.22,lift:0},
    cyo:{obj:photos,yaw:-.22,s:1.42,lift:.38}
  };
  IDS.forEach(function(id){var p=P[id],bb;p.obj.updateMatrixWorld(true);bb=new T.Box3().setFromObject(id==='fiber'?phone.children[0]:p.obj);
    p.root=new T.Group();p.spin=new T.Group();p.spin.add(p.obj);p.root.add(p.spin);p.obj.position.set(id==='car'?-(bb.min.x+bb.max.x)/2:0,-bb.min.y,0);p.spin.scale.setScalar(p.s);p.high=(bb.max.y-bb.min.y)*p.s;
    p.cx=spr(.6);p.cy=spr(.5);p.ppu=spr(100);p.el=spr(.2);p.amt=spr(0);p.turn=spr(0);p.vel=0;p.fresh=true;S.add(p.root);});
  var carShift=car.position.x;

  /* night, in the hero only: two headlights on the nose, a floor that can catch their light, soft beams.
     All of it is made once and stays invisible by day, so the day costs and looks what it did. */
  var night={on:false,k:0},nk=0,warm=false,dark=false,blink=0,lamps=[];
  var bg=new T.Color(NIGHT.bg),moon=new T.Color(NIGHT.moon),white=new T.Color('#ffffff'),sun=new T.Color('#fffaf0'),tmp=new T.Color();
  var pool=new T.Mesh(floor.geometry,new T.MeshStandardMaterial({color:'#000000',roughness:1,blending:T.AdditiveBlending,transparent:true,depthWrite:false}));
  /* only the headlights light it: moon and sky would wash the night out */
  pool.material.onBeforeCompile=function(sh){sh.fragmentShader=sh.fragmentShader
    .replace('#include <lights_fragment_begin>',T.ShaderChunk.lights_fragment_begin.replace('getDirectionalLightInfo( directionalLight, directLight );','getDirectionalLightInfo( directionalLight, directLight );directLight.color*=0.;'))
    .replace('#include <lights_fragment_end>','#include <lights_fragment_end>\nreflectedLight.indirectDiffuse*=0.;reflectedLight.indirectSpecular*=0.;reflectedLight.directSpecular*=0.;');};
  pool.rotation.x=-Math.PI/2;pool.position.y=-.002;pool.renderOrder=-1;pool.receiveShadow=true;pool.visible=false;S.add(pool);
  var beamGeo=new T.ConeGeometry(1,1,40,1,true);beamGeo.translate(0,-.5,0);beamGeo.rotateZ(Math.PI/2);
  var beamMat=new T.ShaderMaterial({uniforms:{c:{value:new T.Color(NIGHT.lamp)},o:{value:0}},transparent:true,depthWrite:false,blending:T.AdditiveBlending,side:T.DoubleSide,
    vertexShader:'varying float d;varying vec3 n,v;void main(){d=uv.y;vec4 m=modelViewMatrix*vec4(position,1.);v=-m.xyz;n=normalMatrix*normal;gl_Position=projectionMatrix*m;}',
    fragmentShader:'uniform vec3 c;uniform float o;varying float d;varying vec3 n,v;void main(){float e=abs(dot(normalize(n),normalize(v)));gl_FragColor=vec4(c,o*pow(d,2.2)*e*e);\n#include <colorspace_fragment>\n}'});
  var lensGeo=new T.CircleGeometry(.075,24),lensMat=new T.MeshBasicMaterial({color:'#FFF6DC'});
  /* z on the nose, turn towards the name, half angle, strength. The far lamp is turned out so the name is lit at all. */
  [[-.25,1.02,.76,27],[.25,.02,.5,15]].forEach(function(q){
    var l=new T.SpotLight(NIGHT.lamp,0,0,q[2],.85,.8),at=V(1.86,.72,q[0]),dir=V(Math.cos(q[1]),-.055,-Math.sin(q[1])).normalize();
    l.position.copy(at);l.target.position.copy(at).add(dir);l.castShadow=true;l.shadow.mapSize.set(1024,1024);l.shadow.radius=5;l.shadow.blurSamples=12;l.shadow.bias=-.0004;l.shadow.camera.near=.2;l.shadow.camera.far=40;
    var beam=new T.Mesh(beamGeo,beamMat);beam.position.copy(at);beam.quaternion.setFromUnitVectors(V(1,0,0),V(Math.cos(q[1]*.4),-.055,-Math.sin(q[1]*.4)).normalize());beam.scale.set(4.6,.62,1.15);
    var lens=new T.Mesh(lensGeo,lensMat);lens.position.copy(at);lens.position.x-=.07;lens.rotation.y=Math.PI/2;
    var g=new T.Group();g.add(l,l.target,beam,lens);g.visible=false;car.userData.body.add(g);lamps.push({g:g,l:l,I:q[3],turn:q[1]});
  });

  /* hero: name, lane, cone, brake marks */
  var hero=new T.Group();S.add(hero);
  var name=M.letters('SAIF',.3,.05);hero.add(name.group);
  var cone=M.cone();hero.add(cone);
  var lane=new T.Group();hero.add(lane);
  var paint=new T.MeshBasicMaterial({color:'#FFFDF6',transparent:true}),rubber=new T.MeshBasicMaterial({color:'#3A2500',transparent:true,opacity:.5,depthWrite:false});
  function flat(m,w,d){var k=new T.Mesh(new T.PlaneGeometry(1,1),m);k.rotation.x=-Math.PI/2;k.scale.set(w,d,1);k.renderOrder=1;return k;}
  var skids=[flat(rubber,1,.2),flat(rubber,1,.2)],rule=flat(paint,1,.07),ticks=[];skids.forEach(function(k){k.position.y=.008;lane.add(k);});rule.position.y=.012;lane.add(rule);
  for(var i=0;i<8;i++){var t=flat(paint,.07,.34);t.position.y=.012;lane.add(t);ticks.push(t);}
  var numC=document.createElement('canvas');numC.width=768;numC.height=300;var numT=new T.CanvasTexture(numC);numT.colorSpace=T.SRGBColorSpace;numT.anisotropy=8;
  var numM=new T.MeshBasicMaterial({map:numT,transparent:true,depthWrite:false}),num=flat(numM,1,1);num.position.y=.012;lane.add(num);var shownNum='';
  function write(txt){if(txt===shownNum)return;shownNum=txt;var g=numC.getContext('2d');g.clearRect(0,0,768,300);g.fillStyle='#FFFDF6';g.font='900 320px '+o.fonts.big;g.textAlign='right';g.textBaseline='alphabetic';g.fillText(txt,756,262);numT.needsUpdate=true;}
  var ring=new T.Mesh(new T.RingGeometry(.34,.44,40),new T.MeshBasicMaterial({color:'#1C1300',transparent:true,opacity:0,depthWrite:false}));ring.rotation.x=-Math.PI/2;ring.position.y=.02;hero.add(ring);

  /* real scale: 30 km/h, 6.2 m */
  var METRE=1.4,MPS=8.333,DIST=6.2,NOSE=1.72,GAP=.75;
  var run={mode:'wait',s:0,v:0,cone:0,from:0,roll:0,fall:1,pop:0,next:null,flash:0,hit:0},pitch={x:0,v:0},HP={};
  function scale(){return METRE*HP.cs;}
  function stopAt(){return run.cone-(GAP+NOSE)*HP.cs;}
  function edge(){return (W/HP.ppu)*.5+3.4*HP.cs;}
  function launch(){var d=DIST*scale();run.from=stopAt()-d;run.s=Math.min(-edge(),run.from-1.2*HP.cs);run.v=MPS*scale();run.mode='drive';run.flash=0;}
  function settle(){run.from=stopAt()-DIST*scale();run.s=stopAt();run.v=0;run.mode='rest';run.fall=1;write('6.2 m');}
  /* a spot along the lane, as a share of the width the scene spans */
  function laneX(f){return (f-.5)*(narrow?Math.min(W/HP.ppu,6.7):18.2)/Math.cos(HP.az);}
  function dropAt(s){
    if(!W||dead)return;var lo=laneX(narrow?(night.on?.55:.62):.44),hi=laneX(narrow?.93:.83);s=Math.max(lo,Math.min(hi,s));
    if(reduced){run.cone=s;settle();wake();if(o.onStop)o.onStop();return;}
    var tail=run.s-1.6*HP.cs,front=run.s+(NOSE+GAP)*HP.cs,here=run.mode==='rest';
    if(here&&s>tail-.5&&s<front+.3)s=front+.3>hi?Math.max(lo,tail-.9):front+.3;
    run.cone=s;run.fall=0;run.hit=0;
    if(here)run.mode=s>run.s?'back':'away';else launch();
    wake();
  }
  var picks=[.70,.86,.56,.78],pi=0;
  function drive(dt){
    var a=Math.pow(MPS*scale(),2)/(2*DIST*scale()),ds=0,push=0;
    if(run.fall<1){run.fall=Math.min(1,run.fall+dt/.42);if(run.fall===1)run.hit=1;}
    run.hit*=Math.exp(-dt*9);
    if(run.mode==='drive'){ds=run.v*dt;if(run.s+ds>=run.from){run.mode='brake';}}
    if(run.mode==='brake'){push=-1;run.flash=1.6;run.v=Math.sqrt(Math.max(0,2*a*(stopAt()-run.s)));ds=Math.max(.0,run.v*dt);if(stopAt()-run.s<.012||run.s+ds>=stopAt()){ds=stopAt()-run.s;run.v=0;run.mode='rest';pitch.v+=1.1;if(o.onStop)o.onStop();}}
    else if(run.mode==='back'){run.v=Math.max(-15*HP.cs,run.v-26*HP.cs*dt);ds=run.v*dt;push=-.5;if(run.s+ds<-edge()){run.s=-edge();launch();ds=0;}}
    else if(run.mode==='away'){run.v=Math.min(16*HP.cs,run.v+22*HP.cs*dt);ds=run.v*dt;push=.7;if(run.s+ds>edge()){launch();ds=0;}}
    run.s+=ds;run.roll+=ds/(.447*HP.cs);run.flash=Math.max(0,run.flash-dt);
    var f=push*1.5-pitch.x*95-pitch.v*9;pitch.v+=f*dt;pitch.x+=pitch.v*dt;
    if(run.mode==='brake'||run.mode==='rest')write((Math.max(0,run.s-run.from)/scale()).toFixed(1)+' m');
  }
  function running(){return run.mode!=='rest'&&run.mode!=='wait'||run.fall<1||run.flash>0||run.hit>.01||Math.abs(pitch.v)>.004||Math.abs(pitch.x)>.001;}

  /* layouts: where the camera looks in each room */
  function heroPose(){
    if(narrow)HP={az:.3,el:.42,tx:0,ty:1.0,tz:0,cx:.5,cy:.345,ppu:Math.min(W/6.7,H/13.2),lh:2.62,lx:-.75,lz:-3.5,lr:.12,p:V(.0,0,2.35),yaw:-.22,cs:.92,sh:9};
    else{
      /* the text column starts 394px from the right edge: the car stops 20px short of it */
      var clear=W-394-20,ppu=Math.min(W/18.2,H/11.2,(clear-48)/11.4);
      HP={az:.24,el:.42,tx:0,ty:1.1,tz:.4,cx:Math.min(.5,(clear-4.35*ppu)/W),cy:.515,ppu:ppu,lh:5.1,lx:-3.55,lz:-3.5,lr:.05,p:V(-.3,0,3.75),yaw:-.17,cs:1.3,sh:15};
    }
  }
  function pose(id,page){
    var q={};
    if(narrow){q.cx=.5;q.cy=page?.60:.335;q.ppu={car:Math.min(W/4.3,H/7.6),can:Math.min(W/5.4,H/7.0),fiber:H/8.6,cyo:Math.min(W/4.0,H/7.6)}[id];q.el=.2;if(page)q.ppu*=1.0;}
    else{q.cx=page?.70:.69;q.cy=page?.53:.52;q.ppu={car:Math.min(H*.205,W*.13),can:Math.min(H*.2,W*.112),fiber:Math.min(H*.225,W*.135),cyo:Math.min(H*.215,W*.135)}[id];q.el={car:.2,can:.16,fiber:.13,cyo:.16}[id];}
    return q;
  }
  /* scroll layout from the page: [{room, top, height}] and the hero's length */
  var L={hero:1,list:[]},y=0,view='home',tr=null,last=[{room:'car',a:0,b:1}],amount=0,time=0,seen=true,raf=0,prev=0,hold=0;
  /* with the text under the model (narrow), a leaving model rides up with its text, or the text would slide over it */
  function layersNow(){
    if(view!=='home')return [{room:view,a:0,b:H}];
    var r=[];L.list.forEach(function(s){var a=Math.max(0,s.top-y),b=Math.min(H,s.top+s.height-y);if(s.room==='car')a=Math.max(0,-y);if(b>a)r.push({room:s.room,a:a,b:b,up:narrow?H-b:0});});
    if(!r.length)r=[{room:L.list.length?L.list[L.list.length-1].room:'car',a:0,b:H}];
    return r;
  }
  function local(id){var s=L.list.filter(function(q){return q.room===id;})[0];return s?(y-s.top)/Math.max(1,s.height-H):0;}

  /* taking things apart */
  var WHEN={skin:[0,.34],nose:[.06,.4],wheel:[.12,.5],lights:[.18,.56],frame:[.24,.66],'Main computer':[.22,.62],seat:[.36,.7],'steering wheel':[.38,.72],motor:[.44,.76],suspension:[.46,.76],Throttle:[.55,.88],Brakes:[.6,.93],Steering:[.66,1]};
  var TO={Throttle:[-1.15,1.50,2.1],Brakes:[.30,1.12,2.5],Steering:[1.70,1.62,1.7]};
  car.userData.parts.forEach(function(q){q.win=WHEN[q.name]||[0,1];if(TO[q.name])q.out.set.apply(q.out,TO[q.name]).sub(q.home);});
  car.userData.skin.children.forEach(function(k){k.userData.home=k.position.clone();});
  var v1=V(0,0,0);
  function open(id,a){
    if(id==='car'){car.userData.parts.forEach(function(q){var t=ease((a-q.win[0])/(q.win[1]-q.win[0]));q.obj.position.copy(q.home).addScaledVector(q.out,t);});
      var t=ease(a/.34);car.userData.skin.children.forEach(function(k){var h=k.userData.home;k.position.copy(h);k.position.z+=Math.sign(h.z)*t*1.15;});}
    else if(id==='can'){board.userData.parts.forEach(function(q){q.obj.position.copy(q.home).addScaledVector(q.out,ease(a));});board.userData.plates.forEach(function(k,i){var t=ease(a*1.5-.2-i*.12);k.visible=t>.01;k.scale.setScalar(Math.max(.01,t));});}
    else if(id==='fiber'){phone.userData.parts.forEach(function(q,i){var t=ease(a*1.15-(3-i)*.05);q.obj.position.copy(q.home).addScaledVector(q.out,t);q.obj.rotation.y=q.turn*t;});}
    else{photos.userData.prints.forEach(function(q){var t=ease(a);q.obj.position.copy(q.home).addScaledVector(q.out,t);q.obj.rotation.z=mix(q.rot,q.outRot,t);});}
  }
  function live(id){
    if(id==='can'){var x0=-2.0,x1=2.0;board.userData.packets.forEach(function(k){var u=((reduced?.12:time*.13)+k.userData.off)%1,a=P.can.amt.x,span=2.25;
        if(k.userData.bad){var q=u/.47;if(q<1){k.visible=true;k.position.set(mix(-span,-.36,q),-.18+.0*q,.42+.16*Math.sin(q*3.14)+.62*ease(a)*ease((q-.5)*2));k.rotation.set(0,0,0);k.scale.setScalar(ease(u*18));}
          else{var f=(u-.47)/.16;k.visible=f<1;k.position.set(-.36-f*.75,-.18+f*1.5-f*f*2.6,.46+.62*ease(a)+f*.9);k.rotation.set(f*4,f*3,f*5);k.scale.setScalar(1-ease((f-.55)/.45));}}
        else{k.visible=true;k.position.set(mix(-span,span,u),-.18,.42+.16*Math.sin(u*3.14*2)*Math.sign(.5-u)*.5+.62*ease(a)*Math.sin(u*3.14));k.rotation.set(0,0,0);k.scale.setScalar(Math.min(ease(u*18),ease((1-u)*18)));}});}
    else if(id==='fiber'){var fz=narrow?.22:1;phone.userData.fib.scale.z=fz;phone.userData.glow.forEach(function(k){var u=((reduced?.3:time*.22)+k.userData.off)%1;k.position.copy(k.userData.c.getPoint(u));k.position.y+=.02;k.position.z*=fz;k.scale.setScalar(ease(u*8)*ease((1-u)*6));});}
    else if(id==='cyo'){var g=photos.userData.glass,a=ease(P.cyo.amt.x),t=reduced?0:time*.6;g.position.set(mix(.42+Math.sin(t)*.10,.03,a),mix(-.12+Math.cos(t*.8)*.08,.16,a),mix(.62,.62,a));}
  }
  function show(id){IDS.forEach(function(k){P[k].root.visible=k===id;});}
  function place(id,layer){
    var p=P[id],page=view===id,q=pose(id,page),u=1,amt=0,yaw=p.yaw,bob=0;
    var w=local(id);
    if(page)amt=amount;else amt=ease((w-.12)/.7)*(narrow?{car:.33,can:.8,fiber:.0,cyo:.6}[id]:{car:.56,can:1,fiber:1,cyo:1}[id]);
    p.amt.t=amt;
    p.cx.t=q.cx+(narrow?0:{car:page?.035:0,can:0,fiber:page?.02:.025,cyo:page?-.02:.0}[id]*ease(p.amt.x));p.cy.t=q.cy;p.ppu.t=q.ppu*(1-{car:.34,can:.06,fiber:narrow?.42:page?.18:.12,cyo:narrow?.50:.44}[id]*ease(p.amt.x));p.el.t=q.el;
    var snap=p.fresh||reduced;p.fresh=false;
    step(p.amt,page?16:12,DT,snap);['cx','cy','ppu','el'].forEach(function(k){step(p[k],8,DT,snap);});if(p.late){p.late=0;if(!reduced)p.cy.x+=.55;}
    if(!drag){p.turn.x+=p.vel*DT;p.vel*=Math.exp(-3*DT);}
    if(!page)yaw+=(cl(w*.5+.5)-.5)*-.55;if(id==='can')yaw-=.42*ease(p.amt.x);
    if(id!=='car'&&!reduced)bob=Math.sin(time*1.1)*.035;
    if(id==='car'&&view==='home')u=ease(y/L.hero);
    /* night has left by a third of the way to the first room */
    nk=id!=='car'?0:view==='home'?ease(night.k)*(1-ease(u/.3)):0;
    open(id,p.amt.x);live(id);
    var ty=p.high/2+(id==='car'?0:p.lift);
    if(id==='car'){
      var cs=mix(HP.cs,1,u),dir=V(Math.cos(HP.yaw),0,-Math.sin(HP.yaw));
      p.root.position.copy(HP.p).addScaledVector(dir,run.s).multiplyScalar(1-u);p.root.scale.setScalar(cs);
      p.spin.rotation.y=mix(HP.yaw,yaw,u)+p.turn.x;
      car.userData.body.rotation.z=pitch.x*.55;car.userData.body.position.y=-Math.abs(pitch.x)*.1;
      car.userData.wheels.forEach(function(h){var g=h.userData.spin,s=h.userData.side;g.rotation.set(s*Math.PI/2,0,0);g.rotateY(-s*(run.roll+u*2.2));});
      hero.visible=u<.985;name.group.visible=u<.5;name.group.position.set(HP.lx,-ease(u*2.4)*HP.lh*3.2,HP.lz);name.group.rotation.y=HP.lr;name.group.scale.setScalar(HP.lh);
      var show_=1-cl(u*3);cone.visible=show_>.01&&run.mode!=='wait';cone.position.copy(HP.p).addScaledVector(dir,run.cone);var fy=(1-run.fall*run.fall)*7;cone.position.y=fy;var cc=HP.cs*1.12*show_,sq=run.hit*.22;cone.scale.set(cc*(1+sq),cc*(1-sq),cc*(1+sq));cone.rotation.y=.3;
      lane.position.copy(HP.p);lane.rotation.y=HP.yaw;
      var nose=run.s+NOSE*HP.cs,start=run.from+NOSE*HP.cs,len=(run.mode==='brake'||run.mode==='rest')?Math.max(0,nose-start):0,fade=lane.userData.f=mix(lane.userData.f||0,len>0?1:0,reduced?1:1-Math.exp(-DT*14));
      lane.visible=show_>.01&&len>0;var pf=1-cl(u*7);paint.opacity=numM.opacity=pf;rubber.opacity=.42*pf;
      var side=1.62*HP.cs;rule.scale.x=Math.max(.001,len);rule.position.set(start+len/2,.012,side);
      ticks.forEach(function(t,i){var d=i<7?i*scale():len;t.visible=i<7?d<=len:true;t.position.set(start+d,.012,side);t.scale.y=i<7?.26*HP.cs:.6*HP.cs;});
      skids.forEach(function(k,i){var tail=len-1.1*HP.cs;k.visible=tail>0;k.scale.x=Math.max(.001,tail);k.scale.y=.2*HP.cs;k.position.set(run.from-1.1*HP.cs+NOSE*0+tail/2,.008,(i?-1:1)*.78*HP.cs);});
      var nh=1.28*HP.cs;num.scale.set(nh*768/300,nh,1);var nz=side+nh*.62,nw=nh*768/300;
      /* lane position of the screen's left edge, so the number never runs off it */
      var left=(.5-HP.cx*W/HP.ppu-(HP.p.x+nz*Math.sin(HP.yaw)-HP.tx)*Math.cos(HP.az)+(HP.p.z+nz*Math.cos(HP.yaw)-HP.tz)*Math.sin(HP.az))/Math.cos(HP.yaw-HP.az);
      num.position.set(Math.min(nose,narrow?nose:Math.max(start+4.6*HP.cs,left+nw))-nw/2,.012,nz);
      paint.opacity*=1-.2*nk;numM.opacity*=1-(narrow&&H<800?.7:.2)*nk; /* short phones: the name sits on the number */ring.material.color.set(nk>.5?'#FFFDF6':'#1C1300');
      ring.material.opacity=ghost&&run.mode==='rest'?.5*show_:0;if(ghost)ring.position.copy(HP.p).addScaledVector(dir,ghost.s).setY(.02);
      /* camera: hero view blends into the room view */
      var e=u;C.az=mix(HP.az,0,e);C.el=mix(HP.el,p.el.x,e);C.t.set(mix(HP.tx,0,e),mix(HP.ty,ty,e),mix(HP.tz,0,e));C.cx=mix(HP.cx,p.cx.x,e);C.cy=mix(HP.cy,p.cy.x,e);C.ppu=mix(HP.ppu,p.ppu.x,e);C.sh=mix(HP.sh,7.5,e);
      /* 17 rad/s is 2.7 flashes a second: three is the safe limit */
      var amber=run.flash>0?(Math.sin(time*17)>0?2.6:.4):.7,blue=run.flash>0?(Math.sin(time*17)>0?.4:2.6):.7;
      /* at night they take turns, one a second, and never faster; steady with reduced motion */
      if(nk>0){var turn=Math.floor(performance.now()/1000)%2;amber=reduced?1.6:turn?2.4:.12;blue=reduced?1.6:turn?.12:2.4;}
      M.mt.amber.emissiveIntensity=amber;M.mt.blue.emissiveIntensity=blue;
    }else{
      hero.visible=false;p.root.position.set(0,p.lift+bob,0);p.spin.rotation.y=yaw+p.turn.x;
      C.az=0;C.el=p.el.x;C.t.set(0,ty,0);C.cx=p.cx.x;C.cy=p.cy.x;C.ppu=p.ppu.x;C.sh=7.5;
    }
  }
  var C={t:V(0,0,0)},DT=0,drag=null,ghost=null,tanH=Math.tan(12*Math.PI/180);
  function aim(){
    var d=H/(2*tanH*C.ppu);cam.aspect=W/H;cam.position.set(C.t.x+Math.sin(C.az)*Math.cos(C.el)*d,C.t.y+Math.sin(C.el)*d,C.t.z+Math.cos(C.az)*Math.cos(C.el)*d);cam.lookAt(C.t);
    cam.setViewOffset(W,H,(.5-C.cx)*W,(.5-C.cy)*H,W,H);cam.updateProjectionMatrix();cam.updateMatrixWorld();
    key.position.set(C.t.x+7,11,C.t.z+6);key.target.position.set(C.t.x,0,C.t.z);var s=key.shadow.camera;if(Math.abs(s.right-C.sh)>.05){s.left=-C.sh;s.right=C.sh;s.top=C.sh;s.bottom=-C.sh;s.near=.5;s.far=44;s.updateProjectionMatrix();}
  }
  function pass(l){
    var id=l.room,c=col[id];place(id,l);C.cy-=(l.up||0)/H;show(id);aim();
    S.environment=env[nk>.5?'can':id];hemi.groundColor.copy(c.bounce);floorMat.color.copy(c.shade);floorMat.opacity=id==='can'?.62:.46;
    lights_(nk);
    var a=Math.round(l.a),b=Math.round(l.b);gl.setScissorTest(true);gl.setScissor(0,H-b,W,b-a);gl.setClearColor(tmp.copy(c.bg).lerp(bg,nk),1);gl.clear();gl.render(S,cam);
    if(view===id)tags(id);
  }
  /* the night needs its own shaders: build them in the background once the car has parked, so neither the page's start nor the first press waits */
  function warmUp(){
    warm=true;if(dead)return;lamps.forEach(function(q){q.g.visible=true;});pool.visible=true;
    gl.compileAsync(S,cam).catch(function(){});lights_(0);
  }
  /* every pass sets these, because the rooms share them */
  function lights_(n){
    S.environmentIntensity=mix(.78,.2,n)*(1-.8*Math.max(0,1-Math.abs(n-.5)*4)); /* dips to hide the swap of environments */;hemi.intensity=mix(.5,.17,n);hemi.color.copy(white).lerp(moon,n);if(n)hemi.groundColor.lerp(bg,n);
    key.intensity=mix(2,.32,n);key.color.copy(sun).lerp(moon,n);rim.intensity=mix(.8,3.2,n);rim.color.copy(white).lerp(moon,n);
    if(n){floorMat.color.lerp(tmp.set('#06030F'),n);floorMat.opacity=mix(floorMat.opacity,.3,n);}
    pool.visible=n>0;pool.material.color.set(NIGHT.pool).multiplyScalar(n);
    lamps.forEach(function(q){q.g.visible=n>0;q.l.intensity=q.I*n*(narrow&&q===lamps[0]?.72:1);});beamMat.uniforms.o.value=.2*n;lensMat.color.set('#FFF6DC').multiplyScalar(n);
  }
  /* names of the parts, placed over the picture */
  var topRoom='car',topPast='calm';
  function tags(id){
    if(!o.tags)return;var list=TAGS[id]||[],els=o.tags.children,on=ease((P[id].amt.x-.72)/.2),put=[];
    for(var i=0;i<els.length;i++){var d=list[i],e=els[i];if(!d){e.style.opacity=0;continue;}if(e.textContent!==d.text)e.textContent=d.text;
      d.obj.getWorldPosition(v1);v1.y+=d.up;v1.project(cam);var x=(v1.x*.5+.5)*W,yy=(-v1.y*.5+.5)*H;var hw=e.offsetWidth/2+8;x=Math.max(hw,Math.min(W-hw,x));
      /* a label that would cover an earlier one moves above it */
      var eh=e.offsetHeight+4;for(var j=0;j<put.length;j++)if(Math.abs(x-put[j].x)<hw+put[j].hw-12&&Math.abs(yy-put[j].y)<eh-.5){yy=put[j].y-eh;j=-1;}
      put.push({x:x,y:yy,hw:hw});e.style.opacity=on;e.style.transform='translate('+x.toFixed(1)+'px,'+yy.toFixed(1)+'px) translate(-50%,-100%)';}
  }
  function byName(list,n){return list.filter(function(q){return q.name===n;})[0].obj;}
  var cp=car.userData.parts,bp=board.userData.parts,fp=phone.userData.parts,pp=photos.userData.prints;
  var TAGS={car:[['Main computer',.17],['Throttle',.22],['Brakes',.22],['Steering',.22]].map(function(q){return {text:q[0],obj:byName(cp,q[0]),up:q[1]};}),
    can:[['Unknown messages',.62],['Rule check',.50],['Pattern check, off by default',-.76],['Engine and brakes',.62]].map(function(q){return {text:q[0],obj:byName(bp,q[0]),up:q[1]};}),
    fiber:[['Loss tables',1.38],['Colour code',1.38],['Signal strength',1.38],['Plan on a map',1.38]].map(function(q){return {text:q[0],obj:byName(fp,q[0]),up:q[1]};}),
    cyo:[{text:'“dog on a beach”',obj:pp[2].obj,up:1.22}]};

  function frame(now){
    raf=0;if(dead||!W)return;DT=Math.min(.034,prev?(now-prev)/1000:.016);prev=now;time+=DT;
    if(run.mode==='wait'&&hold<=0){}else if(run.mode!=='wait')drive(DT);
    if(!warm&&view==='home'&&run.mode==='rest'){warm=true;setTimeout(warmUp,400);}
    night.k=reduced?+night.on:cl(night.k+(night.on?DT:-DT)/.9);
    var u=view==='home'?ease(y/L.hero):1,d=night.on&&ease(u/.3)<.3; /* the text flips where paper and ink read about equally well */if(d!==dark){dark=d;o.onDark(d);}
    /* at rest the loop sleeps: wake it once a second to swap the roof lights */
    clearTimeout(blink);if(night.on&&!reduced&&u<.3&&seen)blink=setTimeout(wake,1001-performance.now()%1000);
    var ls=layersNow();
    if(tr){tr.t+=DT/(tr.same?.7:.85);var k=reduced?1:ease(tr.t),me=ls[0],was=tr.from.filter(function(q){return q.room===me.room;})[0];
      if(k>=1)tr=null;else{var a=was?mix(was.a,0,k):H*(1-out(tr.t)),b=was?mix(was.b,H,k):H;ls=tr.from.filter(function(q){return q.room!==me.room;}).map(function(q){return q.a<a?{room:q.room,a:q.a,b:Math.min(q.b,a),up:q.up}:{room:q.room,a:Math.max(q.a,b),b:q.b,up:q.up};}).filter(function(q){return q.b>q.a;});ls.push({room:me.room,a:a,b:b});}}
    last=ls;gl.setScissorTest(false);
    var head=(ls.filter(function(q){return q.a<=46&&q.b>46;})[0]||ls[0]).room,past=view!=='home'?'calm':tr||ls.length>1||(y>36&&y<L.hero-36)?'busy':y>H*.5?'past':'calm';if(o.onTop&&(head!==topRoom||past!==topPast)){topRoom=head;topPast=past;o.onTop(head,past);}
    if(view==='home'&&o.tags)for(var i=0;i<o.tags.children.length;i++)o.tags.children[i].style.opacity=0;
    ls.forEach(pass);
    if(busy(ls))wake();
  }
  function busy(ls){
    if(!seen||document.hidden)return false;if(tr||drag||running()||night.k!==+night.on)return true;
    return ls.some(function(l){var p=P[l.room];return (l.room!=='car'&&!reduced&&time-act<5)||!still(p.amt)||!still(p.cx)||!still(p.cy)||Math.abs(p.ppu.x-p.ppu.t)>.05||Math.abs(p.ppu.v)>.05||Math.abs(p.vel)>.01;});
  }
  var act=0;function touch(){act=time;wake();}
  function wake(){if(!raf&&!dead&&W&&!document.hidden)raf=requestAnimationFrame(frame);}

  function size(){
    var w=o.stage.clientWidth,h=o.stage.clientHeight;if(!w||!h)return;var first=!W,was=W;W=w;H=h;narrow=w<=980;heroPose();
    /* on a phone the car stops almost under the name, so the far lamp turns further back to reach it */
    var far=lamps[0],a=far.turn+(narrow?.4:0);far.l.target.position.copy(far.l.position).add(V(Math.cos(a),-.055,-Math.sin(a)));
    gl.setPixelRatio(Math.min(window.devicePixelRatio||1,narrow?2:1.5));gl.setSize(w,h,false);IDS.forEach(function(k){P[k].fresh=true;});
    if(first&&!o.quiet)IDS.forEach(function(k){pass({room:k,a:h-1,b:h});P[k].fresh=true;}); /* warm up, so the first scroll does not stutter */
    if(first){run.cone=laneX(narrow?.86:.82);if(reduced||o.quiet)settle();else{launch();run.s-=2;}}
    else if(was!==W){run.cone=laneX(narrow?.86:.82);settle();}
    prev=0;wake();
  }
  var ro=new ResizeObserver(size);ro.observe(o.stage);
  var io=new IntersectionObserver(function(e){seen=e[e.length-1].isIntersecting;prev=0;wake();});io.observe(o.stage);
  function vis(){prev=0;wake();}document.addEventListener('visibilitychange',vis);
  function lost(e){e.preventDefault();dead=true;if(o.onLost)o.onLost();}cv.addEventListener('webglcontextlost',lost);

  function floorAt(px,py){ /* a point on the lane under the pointer */
    if(!W||dead||view!=='home'||y>H*.12)return null;var id='car';place(id);aim();var n=new T.Vector2(px/W*2-1,1-py/H*2),r=new T.Raycaster();r.setFromCamera(n,cam);if(r.ray.direction.y>-.02)return null;
    var k=-r.ray.origin.y/r.ray.direction.y,h=r.ray.at(k,V(0,0,0)).sub(HP.p),dir=V(Math.cos(HP.yaw),0,-Math.sin(HP.yaw)),s=h.dot(dir),off=h.clone().addScaledVector(dir,-s).z;
    if(off<-3.4*HP.cs||off>4*HP.cs)return null;return {s:s};}
  return {
    rooms:function(list,heroLen){L.list=list;L.hero=Math.max(1,heroLen);wake();},
    scroll:function(v){if(v!==y)act=time;y=v;if(ghost&&v>H*.12)ghost=null;wake();},
    view:function(v,cut){if(v===view)return;act=time;tr=cut||!W?null:{from:last.slice(),t:0};view=v;amount=0;if(cut&&P[v]&&W){P[v].fresh=true;P[v].late=1;}IDS.forEach(function(k){P[k].turn.x%=Math.PI*2;});if(v==='car')run.mode==='rest'||settle();prev=0;wake();},
    apart:function(a){amount=a;touch();},
    down:function(e){drag=view!=='home'?{x:e.offsetX,at:e.timeStamp}:null;},
    move:function(e){if(time-act>1)touch();if(drag){var d=e.offsetX-drag.x,p=P[view],dt=Math.max(8,e.timeStamp-drag.at)/1000;p.turn.x+=d*.0085;p.vel=d*.0085/dt*.6;p.vel=Math.max(-7,Math.min(7,p.vel));drag={x:e.offsetX,at:e.timeStamp};wake();}
      else if(e.pointerType==='mouse'&&view==='home'){var was=ghost;ghost=floorAt(e.offsetX,e.offsetY);cv.style.cursor=ghost?'pointer':'';if(ghost||was)wake();}},
    up:function(){drag=null;wake();},leave:function(){ghost=null;drag=null;wake();},
    tap:function(e){var h=floorAt(e.offsetX,e.offsetY);if(h){ghost=null;dropAt(h.s);return true;}return false;},
    drop:function(){var i=pi++%4;
      /* at night the car stops short of the end of the name, so its headlights stay on the letters */
      dropAt(laneX(night.on?(narrow?[.56,.64,.6,.68]:[.5,.56,.46,.6])[i]:narrow?[.92,.68,.84,.75][i]:picks[i]));},
    lights:function(on){night.on=on;act=time;prev=0;
      /* wide screens: a car parked past the name would light none of it, so it drives in again */
      if(on&&!narrow&&run.mode==='rest'&&run.cone>laneX(.66))dropAt(laneX(.5));
      wake();},
    turn:function(d){P[view]&&(P[view].vel=d*2.6);wake();},
    motion:function(r){reduced=r;wake();},
    info:function(){return {tri:gl.info.render.triangles,calls:gl.info.render.calls,mode:run.mode,W:W,H:H,view:view,y:y};},
    destroy:function(){if(gone)return;gone=true;dead=true;cancelAnimationFrame(raf);clearTimeout(blink);ro.disconnect();io.disconnect();document.removeEventListener('visibilitychange',vis);cv.removeEventListener('webglcontextlost',lost);S.traverse(function(m){if(m.geometry)m.geometry.dispose();var a=m.material;if(a){if(a.map)a.map.dispose();a.dispose();}});IDS.forEach(function(k){env[k].dispose();});Object.keys(tex).forEach(function(k){tex[k].dispose();});gl.dispose();}
  };
}
