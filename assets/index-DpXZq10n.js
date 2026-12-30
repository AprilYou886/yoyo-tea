import{C as da,V as B,M as pt,T as ht,Q as oo,S as on,a as W,R as fa,P as ha,b as de,I as pa,D as lo,c as Eo,d as At,e as yt,f as Mn,g as tt,h as Dt,E as Sn,i as qt,j as ce,k as _n,l as Ot,m as q,n as Ln,H as kn,o as no,p as O,q as Bt,A as ma,G as Me,r as Ye,s as Ft,B as ot,t as mt,u as va,v as ga,w as zo,L as ba,x as Pn,y as Nt,N as ya,z as wa,F as Re,J as Yt,K as fe,O as xa,U as zt,W as To,X as Ro,Y as be,Z as Ma,_ as Sa,$ as jo,a0 as Cn,a1 as _a,a2 as La,a3 as ka,a4 as Pa,a5 as Ca}from"./three-_lxpiBko.js";(function(){const o=document.createElement("link").relList;if(o&&o.supports&&o.supports("modulepreload"))return;for(const n of document.querySelectorAll('link[rel="modulepreload"]'))a(n);new MutationObserver(n=>{for(const r of n)if(r.type==="childList")for(const i of r.addedNodes)i.tagName==="LINK"&&i.rel==="modulepreload"&&a(i)}).observe(document,{childList:!0,subtree:!0});function t(n){const r={};return n.integrity&&(r.integrity=n.integrity),n.referrerPolicy&&(r.referrerPolicy=n.referrerPolicy),n.crossOrigin==="use-credentials"?r.credentials="include":n.crossOrigin==="anonymous"?r.credentials="omit":r.credentials="same-origin",r}function a(n){if(n.ep)return;n.ep=!0;const r=t(n);fetch(n.href,r)}})();const nn={type:"change"},Io={type:"start"},En={type:"end"},$t=new fa,an=new ha,Ea=Math.cos(70*de.DEG2RAD),ee=new B,se=2*Math.PI,U={NONE:-1,ROTATE:0,DOLLY:1,PAN:2,TOUCH_ROTATE:3,TOUCH_PAN:4,TOUCH_DOLLY_PAN:5,TOUCH_DOLLY_ROTATE:6},bo=1e-6;class za extends da{constructor(o,t=null){super(o,t),this.state=U.NONE,this.target=new B,this.cursor=new B,this.minDistance=0,this.maxDistance=1/0,this.minZoom=0,this.maxZoom=1/0,this.minTargetRadius=0,this.maxTargetRadius=1/0,this.minPolarAngle=0,this.maxPolarAngle=Math.PI,this.minAzimuthAngle=-1/0,this.maxAzimuthAngle=1/0,this.enableDamping=!1,this.dampingFactor=.05,this.enableZoom=!0,this.zoomSpeed=1,this.enableRotate=!0,this.rotateSpeed=1,this.keyRotateSpeed=1,this.enablePan=!0,this.panSpeed=1,this.screenSpacePanning=!0,this.keyPanSpeed=7,this.zoomToCursor=!1,this.autoRotate=!1,this.autoRotateSpeed=2,this.keys={LEFT:"ArrowLeft",UP:"ArrowUp",RIGHT:"ArrowRight",BOTTOM:"ArrowDown"},this.mouseButtons={LEFT:pt.ROTATE,MIDDLE:pt.DOLLY,RIGHT:pt.PAN},this.touches={ONE:ht.ROTATE,TWO:ht.DOLLY_PAN},this.target0=this.target.clone(),this.position0=this.object.position.clone(),this.zoom0=this.object.zoom,this._domElementKeyEvents=null,this._lastPosition=new B,this._lastQuaternion=new oo,this._lastTargetPosition=new B,this._quat=new oo().setFromUnitVectors(o.up,new B(0,1,0)),this._quatInverse=this._quat.clone().invert(),this._spherical=new on,this._sphericalDelta=new on,this._scale=1,this._panOffset=new B,this._rotateStart=new W,this._rotateEnd=new W,this._rotateDelta=new W,this._panStart=new W,this._panEnd=new W,this._panDelta=new W,this._dollyStart=new W,this._dollyEnd=new W,this._dollyDelta=new W,this._dollyDirection=new B,this._mouse=new W,this._performCursorZoom=!1,this._pointers=[],this._pointerPositions={},this._controlActive=!1,this._onPointerMove=Ra.bind(this),this._onPointerDown=Ta.bind(this),this._onPointerUp=ja.bind(this),this._onContextMenu=Fa.bind(this),this._onMouseWheel=Da.bind(this),this._onKeyDown=qa.bind(this),this._onTouchStart=Oa.bind(this),this._onTouchMove=Ba.bind(this),this._onMouseDown=Ia.bind(this),this._onMouseMove=Aa.bind(this),this._interceptControlDown=Na.bind(this),this._interceptControlUp=Ya.bind(this),this.domElement!==null&&this.connect(this.domElement),this.update()}connect(o){super.connect(o),this.domElement.addEventListener("pointerdown",this._onPointerDown),this.domElement.addEventListener("pointercancel",this._onPointerUp),this.domElement.addEventListener("contextmenu",this._onContextMenu),this.domElement.addEventListener("wheel",this._onMouseWheel,{passive:!1}),this.domElement.getRootNode().addEventListener("keydown",this._interceptControlDown,{passive:!0,capture:!0}),this.domElement.style.touchAction="none"}disconnect(){this.domElement.removeEventListener("pointerdown",this._onPointerDown),this.domElement.ownerDocument.removeEventListener("pointermove",this._onPointerMove),this.domElement.ownerDocument.removeEventListener("pointerup",this._onPointerUp),this.domElement.removeEventListener("pointercancel",this._onPointerUp),this.domElement.removeEventListener("wheel",this._onMouseWheel),this.domElement.removeEventListener("contextmenu",this._onContextMenu),this.stopListenToKeyEvents(),this.domElement.getRootNode().removeEventListener("keydown",this._interceptControlDown,{capture:!0}),this.domElement.style.touchAction="auto"}dispose(){this.disconnect()}getPolarAngle(){return this._spherical.phi}getAzimuthalAngle(){return this._spherical.theta}getDistance(){return this.object.position.distanceTo(this.target)}listenToKeyEvents(o){o.addEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=o}stopListenToKeyEvents(){this._domElementKeyEvents!==null&&(this._domElementKeyEvents.removeEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=null)}saveState(){this.target0.copy(this.target),this.position0.copy(this.object.position),this.zoom0=this.object.zoom}reset(){this.target.copy(this.target0),this.object.position.copy(this.position0),this.object.zoom=this.zoom0,this.object.updateProjectionMatrix(),this.dispatchEvent(nn),this.update(),this.state=U.NONE}update(o=null){const t=this.object.position;ee.copy(t).sub(this.target),ee.applyQuaternion(this._quat),this._spherical.setFromVector3(ee),this.autoRotate&&this.state===U.NONE&&this._rotateLeft(this._getAutoRotationAngle(o)),this.enableDamping?(this._spherical.theta+=this._sphericalDelta.theta*this.dampingFactor,this._spherical.phi+=this._sphericalDelta.phi*this.dampingFactor):(this._spherical.theta+=this._sphericalDelta.theta,this._spherical.phi+=this._sphericalDelta.phi);let a=this.minAzimuthAngle,n=this.maxAzimuthAngle;isFinite(a)&&isFinite(n)&&(a<-Math.PI?a+=se:a>Math.PI&&(a-=se),n<-Math.PI?n+=se:n>Math.PI&&(n-=se),a<=n?this._spherical.theta=Math.max(a,Math.min(n,this._spherical.theta)):this._spherical.theta=this._spherical.theta>(a+n)/2?Math.max(a,this._spherical.theta):Math.min(n,this._spherical.theta)),this._spherical.phi=Math.max(this.minPolarAngle,Math.min(this.maxPolarAngle,this._spherical.phi)),this._spherical.makeSafe(),this.enableDamping===!0?this.target.addScaledVector(this._panOffset,this.dampingFactor):this.target.add(this._panOffset),this.target.sub(this.cursor),this.target.clampLength(this.minTargetRadius,this.maxTargetRadius),this.target.add(this.cursor);let r=!1;if(this.zoomToCursor&&this._performCursorZoom||this.object.isOrthographicCamera)this._spherical.radius=this._clampDistance(this._spherical.radius);else{const i=this._spherical.radius;this._spherical.radius=this._clampDistance(this._spherical.radius*this._scale),r=i!=this._spherical.radius}if(ee.setFromSpherical(this._spherical),ee.applyQuaternion(this._quatInverse),t.copy(this.target).add(ee),this.object.lookAt(this.target),this.enableDamping===!0?(this._sphericalDelta.theta*=1-this.dampingFactor,this._sphericalDelta.phi*=1-this.dampingFactor,this._panOffset.multiplyScalar(1-this.dampingFactor)):(this._sphericalDelta.set(0,0,0),this._panOffset.set(0,0,0)),this.zoomToCursor&&this._performCursorZoom){let i=null;if(this.object.isPerspectiveCamera){const s=ee.length();i=this._clampDistance(s*this._scale);const l=s-i;this.object.position.addScaledVector(this._dollyDirection,l),this.object.updateMatrixWorld(),r=!!l}else if(this.object.isOrthographicCamera){const s=new B(this._mouse.x,this._mouse.y,0);s.unproject(this.object);const l=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),this.object.updateProjectionMatrix(),r=l!==this.object.zoom;const c=new B(this._mouse.x,this._mouse.y,0);c.unproject(this.object),this.object.position.sub(c).add(s),this.object.updateMatrixWorld(),i=ee.length()}else console.warn("WARNING: OrbitControls.js encountered an unknown camera type - zoom to cursor disabled."),this.zoomToCursor=!1;i!==null&&(this.screenSpacePanning?this.target.set(0,0,-1).transformDirection(this.object.matrix).multiplyScalar(i).add(this.object.position):($t.origin.copy(this.object.position),$t.direction.set(0,0,-1).transformDirection(this.object.matrix),Math.abs(this.object.up.dot($t.direction))<Ea?this.object.lookAt(this.target):(an.setFromNormalAndCoplanarPoint(this.object.up,this.target),$t.intersectPlane(an,this.target))))}else if(this.object.isOrthographicCamera){const i=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),i!==this.object.zoom&&(this.object.updateProjectionMatrix(),r=!0)}return this._scale=1,this._performCursorZoom=!1,r||this._lastPosition.distanceToSquared(this.object.position)>bo||8*(1-this._lastQuaternion.dot(this.object.quaternion))>bo||this._lastTargetPosition.distanceToSquared(this.target)>bo?(this.dispatchEvent(nn),this._lastPosition.copy(this.object.position),this._lastQuaternion.copy(this.object.quaternion),this._lastTargetPosition.copy(this.target),!0):!1}_getAutoRotationAngle(o){return o!==null?se/60*this.autoRotateSpeed*o:se/60/60*this.autoRotateSpeed}_getZoomScale(o){const t=Math.abs(o*.01);return Math.pow(.95,this.zoomSpeed*t)}_rotateLeft(o){this._sphericalDelta.theta-=o}_rotateUp(o){this._sphericalDelta.phi-=o}_panLeft(o,t){ee.setFromMatrixColumn(t,0),ee.multiplyScalar(-o),this._panOffset.add(ee)}_panUp(o,t){this.screenSpacePanning===!0?ee.setFromMatrixColumn(t,1):(ee.setFromMatrixColumn(t,0),ee.crossVectors(this.object.up,ee)),ee.multiplyScalar(o),this._panOffset.add(ee)}_pan(o,t){const a=this.domElement;if(this.object.isPerspectiveCamera){const n=this.object.position;ee.copy(n).sub(this.target);let r=ee.length();r*=Math.tan(this.object.fov/2*Math.PI/180),this._panLeft(2*o*r/a.clientHeight,this.object.matrix),this._panUp(2*t*r/a.clientHeight,this.object.matrix)}else this.object.isOrthographicCamera?(this._panLeft(o*(this.object.right-this.object.left)/this.object.zoom/a.clientWidth,this.object.matrix),this._panUp(t*(this.object.top-this.object.bottom)/this.object.zoom/a.clientHeight,this.object.matrix)):(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - pan disabled."),this.enablePan=!1)}_dollyOut(o){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale/=o:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_dollyIn(o){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale*=o:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_updateZoomParameters(o,t){if(!this.zoomToCursor)return;this._performCursorZoom=!0;const a=this.domElement.getBoundingClientRect(),n=o-a.left,r=t-a.top,i=a.width,s=a.height;this._mouse.x=n/i*2-1,this._mouse.y=-(r/s)*2+1,this._dollyDirection.set(this._mouse.x,this._mouse.y,1).unproject(this.object).sub(this.object.position).normalize()}_clampDistance(o){return Math.max(this.minDistance,Math.min(this.maxDistance,o))}_handleMouseDownRotate(o){this._rotateStart.set(o.clientX,o.clientY)}_handleMouseDownDolly(o){this._updateZoomParameters(o.clientX,o.clientX),this._dollyStart.set(o.clientX,o.clientY)}_handleMouseDownPan(o){this._panStart.set(o.clientX,o.clientY)}_handleMouseMoveRotate(o){this._rotateEnd.set(o.clientX,o.clientY),this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);const t=this.domElement;this._rotateLeft(se*this._rotateDelta.x/t.clientHeight),this._rotateUp(se*this._rotateDelta.y/t.clientHeight),this._rotateStart.copy(this._rotateEnd),this.update()}_handleMouseMoveDolly(o){this._dollyEnd.set(o.clientX,o.clientY),this._dollyDelta.subVectors(this._dollyEnd,this._dollyStart),this._dollyDelta.y>0?this._dollyOut(this._getZoomScale(this._dollyDelta.y)):this._dollyDelta.y<0&&this._dollyIn(this._getZoomScale(this._dollyDelta.y)),this._dollyStart.copy(this._dollyEnd),this.update()}_handleMouseMovePan(o){this._panEnd.set(o.clientX,o.clientY),this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd),this.update()}_handleMouseWheel(o){this._updateZoomParameters(o.clientX,o.clientY),o.deltaY<0?this._dollyIn(this._getZoomScale(o.deltaY)):o.deltaY>0&&this._dollyOut(this._getZoomScale(o.deltaY)),this.update()}_handleKeyDown(o){let t=!1;switch(o.code){case this.keys.UP:o.ctrlKey||o.metaKey||o.shiftKey?this.enableRotate&&this._rotateUp(se*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(0,this.keyPanSpeed),t=!0;break;case this.keys.BOTTOM:o.ctrlKey||o.metaKey||o.shiftKey?this.enableRotate&&this._rotateUp(-se*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(0,-this.keyPanSpeed),t=!0;break;case this.keys.LEFT:o.ctrlKey||o.metaKey||o.shiftKey?this.enableRotate&&this._rotateLeft(se*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(this.keyPanSpeed,0),t=!0;break;case this.keys.RIGHT:o.ctrlKey||o.metaKey||o.shiftKey?this.enableRotate&&this._rotateLeft(-se*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(-this.keyPanSpeed,0),t=!0;break}t&&(o.preventDefault(),this.update())}_handleTouchStartRotate(o){if(this._pointers.length===1)this._rotateStart.set(o.pageX,o.pageY);else{const t=this._getSecondPointerPosition(o),a=.5*(o.pageX+t.x),n=.5*(o.pageY+t.y);this._rotateStart.set(a,n)}}_handleTouchStartPan(o){if(this._pointers.length===1)this._panStart.set(o.pageX,o.pageY);else{const t=this._getSecondPointerPosition(o),a=.5*(o.pageX+t.x),n=.5*(o.pageY+t.y);this._panStart.set(a,n)}}_handleTouchStartDolly(o){const t=this._getSecondPointerPosition(o),a=o.pageX-t.x,n=o.pageY-t.y,r=Math.sqrt(a*a+n*n);this._dollyStart.set(0,r)}_handleTouchStartDollyPan(o){this.enableZoom&&this._handleTouchStartDolly(o),this.enablePan&&this._handleTouchStartPan(o)}_handleTouchStartDollyRotate(o){this.enableZoom&&this._handleTouchStartDolly(o),this.enableRotate&&this._handleTouchStartRotate(o)}_handleTouchMoveRotate(o){if(this._pointers.length==1)this._rotateEnd.set(o.pageX,o.pageY);else{const a=this._getSecondPointerPosition(o),n=.5*(o.pageX+a.x),r=.5*(o.pageY+a.y);this._rotateEnd.set(n,r)}this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);const t=this.domElement;this._rotateLeft(se*this._rotateDelta.x/t.clientHeight),this._rotateUp(se*this._rotateDelta.y/t.clientHeight),this._rotateStart.copy(this._rotateEnd)}_handleTouchMovePan(o){if(this._pointers.length===1)this._panEnd.set(o.pageX,o.pageY);else{const t=this._getSecondPointerPosition(o),a=.5*(o.pageX+t.x),n=.5*(o.pageY+t.y);this._panEnd.set(a,n)}this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd)}_handleTouchMoveDolly(o){const t=this._getSecondPointerPosition(o),a=o.pageX-t.x,n=o.pageY-t.y,r=Math.sqrt(a*a+n*n);this._dollyEnd.set(0,r),this._dollyDelta.set(0,Math.pow(this._dollyEnd.y/this._dollyStart.y,this.zoomSpeed)),this._dollyOut(this._dollyDelta.y),this._dollyStart.copy(this._dollyEnd);const i=(o.pageX+t.x)*.5,s=(o.pageY+t.y)*.5;this._updateZoomParameters(i,s)}_handleTouchMoveDollyPan(o){this.enableZoom&&this._handleTouchMoveDolly(o),this.enablePan&&this._handleTouchMovePan(o)}_handleTouchMoveDollyRotate(o){this.enableZoom&&this._handleTouchMoveDolly(o),this.enableRotate&&this._handleTouchMoveRotate(o)}_addPointer(o){this._pointers.push(o.pointerId)}_removePointer(o){delete this._pointerPositions[o.pointerId];for(let t=0;t<this._pointers.length;t++)if(this._pointers[t]==o.pointerId){this._pointers.splice(t,1);return}}_isTrackingPointer(o){for(let t=0;t<this._pointers.length;t++)if(this._pointers[t]==o.pointerId)return!0;return!1}_trackPointer(o){let t=this._pointerPositions[o.pointerId];t===void 0&&(t=new W,this._pointerPositions[o.pointerId]=t),t.set(o.pageX,o.pageY)}_getSecondPointerPosition(o){const t=o.pointerId===this._pointers[0]?this._pointers[1]:this._pointers[0];return this._pointerPositions[t]}_customWheelEvent(o){const t=o.deltaMode,a={clientX:o.clientX,clientY:o.clientY,deltaY:o.deltaY};switch(t){case 1:a.deltaY*=16;break;case 2:a.deltaY*=100;break}return o.ctrlKey&&!this._controlActive&&(a.deltaY*=10),a}}function Ta(e){this.enabled!==!1&&(this._pointers.length===0&&(this.domElement.setPointerCapture(e.pointerId),this.domElement.ownerDocument.addEventListener("pointermove",this._onPointerMove),this.domElement.ownerDocument.addEventListener("pointerup",this._onPointerUp)),!this._isTrackingPointer(e)&&(this._addPointer(e),e.pointerType==="touch"?this._onTouchStart(e):this._onMouseDown(e)))}function Ra(e){this.enabled!==!1&&(e.pointerType==="touch"?this._onTouchMove(e):this._onMouseMove(e))}function ja(e){switch(this._removePointer(e),this._pointers.length){case 0:this.domElement.releasePointerCapture(e.pointerId),this.domElement.ownerDocument.removeEventListener("pointermove",this._onPointerMove),this.domElement.ownerDocument.removeEventListener("pointerup",this._onPointerUp),this.dispatchEvent(En),this.state=U.NONE;break;case 1:const o=this._pointers[0],t=this._pointerPositions[o];this._onTouchStart({pointerId:o,pageX:t.x,pageY:t.y});break}}function Ia(e){let o;switch(e.button){case 0:o=this.mouseButtons.LEFT;break;case 1:o=this.mouseButtons.MIDDLE;break;case 2:o=this.mouseButtons.RIGHT;break;default:o=-1}switch(o){case pt.DOLLY:if(this.enableZoom===!1)return;this._handleMouseDownDolly(e),this.state=U.DOLLY;break;case pt.ROTATE:if(e.ctrlKey||e.metaKey||e.shiftKey){if(this.enablePan===!1)return;this._handleMouseDownPan(e),this.state=U.PAN}else{if(this.enableRotate===!1)return;this._handleMouseDownRotate(e),this.state=U.ROTATE}break;case pt.PAN:if(e.ctrlKey||e.metaKey||e.shiftKey){if(this.enableRotate===!1)return;this._handleMouseDownRotate(e),this.state=U.ROTATE}else{if(this.enablePan===!1)return;this._handleMouseDownPan(e),this.state=U.PAN}break;default:this.state=U.NONE}this.state!==U.NONE&&this.dispatchEvent(Io)}function Aa(e){switch(this.state){case U.ROTATE:if(this.enableRotate===!1)return;this._handleMouseMoveRotate(e);break;case U.DOLLY:if(this.enableZoom===!1)return;this._handleMouseMoveDolly(e);break;case U.PAN:if(this.enablePan===!1)return;this._handleMouseMovePan(e);break}}function Da(e){this.enabled===!1||this.enableZoom===!1||this.state!==U.NONE||(e.preventDefault(),this.dispatchEvent(Io),this._handleMouseWheel(this._customWheelEvent(e)),this.dispatchEvent(En))}function qa(e){this.enabled!==!1&&this._handleKeyDown(e)}function Oa(e){switch(this._trackPointer(e),this._pointers.length){case 1:switch(this.touches.ONE){case ht.ROTATE:if(this.enableRotate===!1)return;this._handleTouchStartRotate(e),this.state=U.TOUCH_ROTATE;break;case ht.PAN:if(this.enablePan===!1)return;this._handleTouchStartPan(e),this.state=U.TOUCH_PAN;break;default:this.state=U.NONE}break;case 2:switch(this.touches.TWO){case ht.DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchStartDollyPan(e),this.state=U.TOUCH_DOLLY_PAN;break;case ht.DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchStartDollyRotate(e),this.state=U.TOUCH_DOLLY_ROTATE;break;default:this.state=U.NONE}break;default:this.state=U.NONE}this.state!==U.NONE&&this.dispatchEvent(Io)}function Ba(e){switch(this._trackPointer(e),this.state){case U.TOUCH_ROTATE:if(this.enableRotate===!1)return;this._handleTouchMoveRotate(e),this.update();break;case U.TOUCH_PAN:if(this.enablePan===!1)return;this._handleTouchMovePan(e),this.update();break;case U.TOUCH_DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchMoveDollyPan(e),this.update();break;case U.TOUCH_DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchMoveDollyRotate(e),this.update();break;default:this.state=U.NONE}}function Fa(e){this.enabled!==!1&&e.preventDefault()}function Na(e){e.key==="Control"&&(this._controlActive=!0,this.domElement.getRootNode().addEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}function Ya(e){e.key==="Control"&&(this._controlActive=!1,this.domElement.getRootNode().removeEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}const co=Object.freeze({left:395,top:391,width:294,height:304});function Wa(e=co,o="jelly",t=.958){const a=o==="grain"?6:12,n=new Eo(t,t*e.height/e.width,o==="jelly"?14:a,o==="jelly"?22:a),r=n.attributes.position;for(let i=0;i<r.count;i++){const s=r.getX(i),l=r.getY(i);if(o!=="jelly"){const m=s*2/t,f=l*2*e.width/(t*e.height),v=Math.sqrt(Math.max(0,1-m*m-f*f));r.setZ(i,o==="paste"?.46*v-.12*f:.49*v);continue}const c=de.smoothstep(l,.155,.484),h=de.smoothstep(Math.abs(s),.342,.47),g=de.smoothstep(-l,.38,.49);r.setZ(i,.39-.71*c-.12*h-.14*g)}return n.computeBoundingSphere(),n}function Ua(e,o,t=co,a=!1){const n=new At({transparent:!0,depthWrite:!0,toneMapped:a});return n.onBeforeCompile=r=>{const{left:i,top:s,width:l,height:c}=t,h=typeof XHS_SIZES>"u"?null:XHS_SIZES[o.image.src.split("/").pop().split(".")[0]],{width:g,height:m}=h||o.image;r.uniforms.jellyImage={value:o},r.uniforms.photoRect={value:new yt(i/g,1-(s+c)/m,l/g,c/m)},r.vertexShader=r.vertexShader.replace("#include <common>",`#include <common>
        varying vec3 imageProjection;
        attribute float pieceRoll;
      `).replace("#include <project_vertex>",`
        mat4 localView=modelViewMatrix*instanceMatrix;
        vec3 centre=localView[3].xyz;
        float size=length(localView[0].xyz);
        float c=cos(pieceRoll),s=sin(pieceRoll);
        vec2 xy=mat2(c,s,-s,c)*position.xy*size;
        vec4 mvPosition=vec4(centre+vec3(xy,0.),1.);
        // Offset the surface along the eye ray. Its image footprint stays
        // identical while intersections use per-pixel depth, not a flat card.
        if(isOrthographic) mvPosition.z += position.z*size;
        else mvPosition.xyz *= (centre.z+position.z*size)/centre.z;
        gl_Position=projectionMatrix*mvPosition;
        imageProjection=vec3(uv,1.)*gl_Position.w;
      `).replace("vBBWorld = (modelMatrix * bbWP).xyz;","vBBWorld = cameraPosition + mvPosition.xyz * mat3(viewMatrix);"),r.fragmentShader=r.fragmentShader.replace("#include <common>",`#include <common>
        varying vec3 imageProjection;
        uniform sampler2D jellyImage;
        uniform vec4 photoRect;
      `).replace("#include <color_fragment>",`
        vec2 st=imageProjection.xy / imageProjection.z;
        vec4 foodPhoto=texture2D(jellyImage,photoRect.xy+photoRect.zw*st);
        if(foodPhoto.a<.08) discard;
        diffuseColor=foodPhoto;
      `),a&&(r.fragmentShader=r.fragmentShader.replace("#include <tonemapping_fragment>","").replace("return mix(tinted, bbShade(L.rgb, pin, bbEntryNormal(pin)), amt);",`
          vec3 drinkColour=bbShade(L.rgb,pin,bbEntryNormal(pin));
          #ifdef TONE_MAPPING
            drinkColour=toneMapping(drinkColour);
          #endif
          return mix(tinted,drinkColour,amt);`),r.fragmentShader=r.fragmentShader.replace("outgoingLight = bbLiquidApply(outgoingLight, vBBWorld);",`
        if(!isOrthographic){
          vec3 local=(uLqInv*vec4(vBBWorld,1.)).xyz;
          vec3 cam=(uLqInv*vec4(cameraPosition,1.)).xyz;
          float wall=bbR(local.y);
          vec2 lateral=normalize(vec2(cam.z,-cam.x));
          if(abs(dot(local.xz,lateral))>wall || local.y<uLqBottom-.002) discard;
          vec3 contact=local;
          contact.xz*=min(1.,(wall-.002)/max(.0001,length(local.xz)));
          contact.y=max(contact.y,uLqBottom+.0001);
          vec3 samplePoint=vBBWorld+(contact-local)*mat3(uLqInv);
          outgoingLight=bbLiquidApply(outgoingLight,samplePoint);
        }`))},e.decoratePearls(n,a?"yoyo-cup-projection-v15":"yoyo-jelly-projection-v14",{display:a})}function zn(e,o,t,a={}){const{rect:n=co,profile:r="jelly",width:i=.958,tiltRange:s=.91}=a,l=Wa(n,r,i),c=new pa(new Float32Array(t),1);c.setUsage(lo),l.setAttribute("pieceRoll",c);const h=Ua(e,o,n,a.insideCup);function g(m){for(const f of m){const v=(f.color-.5)*s,p=Math.max(0,1-f.age/.52);c.setX(f.slot,v+(f.color>.5?1:-1)*p*1.14)}c.needsUpdate=!0}return{geometry:l,material:h,orient:g}}const Ha=Object.freeze({height:17,topRadius:4.75,bottomRadius:3.3,floor:.15,maxFill:12.8}),Mt=600,xe=1/90;function Ga({cup:e=Ha}={}){const o=[],t=(e.topRadius-e.bottomRadius)/e.height;let a=1.1,n=0,r=137,i=!1,s=0;function l(){return r=Math.imul(r,1664525)+1013904223>>>0,r/4294967296}function c(v,p=0){if(i||o.length>=Mt)return i=!0,null;const y=(v==null?void 0:v.size)??1,d=Math.max(1,y**3);if(n+d>Mt)return i=!0,null;n+=d;const x=(.46+l()*.055)*y,u=l()*Math.PI*2,w=.6+l()*1.7;a=Math.max(a,1.04*y);const b={x:Math.cos(u)*w,y:e.height+2.3,z:Math.sin(u)*w},M={x:(l()-.5)*.5,y:-12,z:(l()-.5)*.5,lengthSquared(){return this.x*this.x+this.y*this.y+this.z*this.z}},S={x:0,y:0,z:0,w:1},k={body:{position:b,velocity:M,quaternion:S,interpolatedPosition:b,interpolatedQuaternion:S,sleepState:0},radius:x,item:v,support:p,color:l(),restTime:0,age:0,supported:!1,old:{...b}};return n>=Mt-.99999&&(i=!0),k.index=o.length,o.push(k),k}function h(v){var M;const{body:p,radius:y}=v,d=p.position,x=y*(((M=v.item)==null?void 0:M.edge)??1),u=Math.max(e.floor,v.support)+x;d.y<=u&&(d.y=u,v.supported=!0);const w=e.bottomRadius-.06+t*d.y-x*Math.sqrt(1+t*t),b=Math.hypot(d.x,d.z);b>w&&(d.x*=w/b,d.z*=w/b)}function g(){const v=o.filter(p=>p.body.sleepState!==2);if(v.length){for(const p of v){const{position:y,velocity:d}=p.body;p.old.x=y.x,p.old.y=y.y,p.old.z=y.z,p.supported=!1,p.age+=xe,d.y-=140*xe,y.x+=d.x*xe,y.y+=d.y*xe,y.z+=d.z*xe}for(let p=0;p<5;p++){const y=new Map;for(let d=0;d<o.length;d++){const x=o[d].body.position,u=Math.floor(x.x/a)+64*Math.floor(x.y/a)+4096*Math.floor(x.z/a);y.has(u)||y.set(u,[]),y.get(u).push(d)}for(const d of v){const x=d.body.position,u=Math.floor(x.x/a),w=Math.floor(x.y/a),b=Math.floor(x.z/a);for(let M=-1;M<=1;M++)for(let S=-1;S<=1;S++)for(let _=-1;_<=1;_++){const k=y.get(u+M+64*(w+S)+4096*(b+_));if(k)for(const L of k){const P=o[L],z=P.body.position,R=P.body.sleepState===2?0:1;if(R&&L<=d.index)continue;let I=x.x-z.x,C=x.y-z.y,j=x.z-z.z;const D=d.radius+P.radius,F=I*I+C*C+j*j;if(F>=D*D)continue;const H=Math.sqrt(F)||1e-4;F===0&&(I=1e-4,C=0,j=0);const V=I/H,Z=C/H,ne=j/H,Q=(D-H+1e-4)/(1+R);x.x+=V*Q,x.y+=Z*Q,x.z+=ne*Q,z.x-=V*Q*R,z.y-=Z*Q*R,z.z-=ne*Q*R,Z>.2&&R===0&&(d.supported=!0)}}}for(const d of v)h(d)}for(const p of v){const{position:y,velocity:d}=p.body,x=y.x-p.old.x,u=y.y-p.old.y,w=y.z-p.old.z;d.x=x/xe*.88,d.y=u/xe*.96,d.z=w/xe*.88;const b=Math.sqrt(x*x+u*u+w*w);p.restTime=p.supported&&b<.012?p.restTime+xe:0,(p.restTime>.25||p.supported&&p.age>3&&b<.025)&&(p.body.sleepState=2,d.x=d.y=d.z=0,y.y+p.radius>=e.maxFill&&(i=!0))}}}function m(v){for(s+=Math.min(v,.045);s>=xe;)g(),s-=xe}function f(){o.length=0,r=137,i=!1,s=0,n=0,a=1.1}return{pearls:o,spawn:c,step:m,reset:f,get full(){return i},get fraction(){return i?1:n/Mt}}}const ae=(e,o,t,a)=>({left:e,top:o,width:t,height:a}),Ka={"black-sugar-boba":{rect:ae(40,42,290,296),profile:"round",width:1.024,tiltRange:.56},"white-pearls":{rect:ae(40,82,1174,1140),profile:"round",width:1.01,tiltRange:.62},"coconut-jelly":{rect:ae(38,396,286,298)},"grass-jelly":{rect:co},pudding:{rect:ae(754,394,298,304)},"taro-balls":{variants:[ae(25,762,316,290),ae(386,758,314,296),ae(748,762,308,290)],profile:"round",width:1,tiltRange:1.8},"red-beans":{variants:[ae(1100,86,330,218),ae(1101,788,334,244)],profile:"round",width:1.15,tiltRange:2.8},"popping-boba":{rect:ae(397,44,292,290),profile:"round",width:1.04,tiltRange:.58},sago:{rect:ae(760,45,290,292),profile:"grain",width:1.04,tiltRange:.54},"taro-paste":{rect:ae(1086,380,354,322),profile:"paste",width:1.27,tiltRange:.48},mango:{sheet:"fruit",rect:ae(69,45,486,528),profile:"jelly",width:1.08,tiltRange:2.65},strawberry:{sheet:"fruit",rect:ae(692,43,492,538),profile:"round",width:1.06,tiltRange:4.6},blueberry:{sheet:"fruit",rect:ae(54,679,530,538),profile:"round",width:1.034,tiltRange:6.28},lemon:{sheet:"fruit",rect:ae(647,660,565,571),profile:"round",width:1.65,tiltRange:6.28}};async function Va(){const e=new Mn,[o,t,a]=await Promise.all(["toppings-v12","white-pearl-single-v11","fruit-in-cup-v1"].map(async n=>{const r=await e.loadAsync("./materials/"+n+".png");return r.colorSpace=tt,r}));return{atlas:o,white:t,fruit:a}}const $a=Array.from({length:7},(e,o)=>{const t=2.4*o,a=1-2*(o+.5)/7,n=Math.sqrt(1-a*a);return{offset:new B(n*Math.cos(t),a,n*Math.sin(t)).multiplyScalar(.31),radius:.19+o%3*.013}}),Za=(e,o)=>e.viewZ-o.viewZ||e.index-o.index;function Xa(e,o){const t=e.onBeforeCompile.bind(e),a=e.customProgramCacheKey();e.customProgramCacheKey=()=>a+"-"+o,e.onBeforeCompile=(n,r)=>{t(n,r),o==="mango"?n.fragmentShader=n.fragmentShader.replace("diffuseColor=foodPhoto;",`
          vec3 pulp=foodPhoto.rgb;
          foodPhoto.rgb=vec3(.25+.81*pulp.r,.072+.92*pow(pulp.g,.72),.004+.68*pulp.b);
          diffuseColor=foodPhoto;`).replace("return mix(tinted,drinkColour,amt);","return mix(drinkColour,colIn,.95*exp(-t*7.4));").replace("float hidden=1.-exp(-t*26.);","float hidden=1.-exp(-t*12.);"):n.fragmentShader=n.fragmentShader.replace("return mix(tinted,drinkColour,amt);",`
        float transmission=.82*exp(-t*3.25);
        vec3 lemon=colIn*vec3(1.,.86,.47)+vec3(.044,.018,.002);
        return mix(drinkColour,lemon,transmission);`)}}const Qa=[[-1.84,6.55,.26,.84],[1.75,10.05,-.23,.93],[.96,4.84,.33,1],[-.86,8.5,1.02,1.13]];function Ja(e,o,t){const a=Qa[e.index];if(!a)return!1;const{center:n,piece:r}=e,i=de.smoothstep(o,5,12)*de.smoothstep(o-n.y,-.5,1.5),s=e.float??0,l=de.damp(s,i,6,t);e.float=Math.abs(l-i)<.001?i:l;const c=e.float*Math.min(1,r.radius/e.originalRadius),[h,g,m,f]=a,v=g*Math.min(1,o/13.7),p=2.89+.097*v;e.scale*=1+c*(f-1);const y=Math.sqrt(p*p-h*h)-e.scale*.48-(1.12-m)*2.7;return n.x+=(h-n.x)*c,n.y+=(v-n.y)*c,n.z+=(y-n.z)*c,e.float!==i}function ei(e,o){const t=new Map,a=new Sn,n=new Dt;function r(l){var v;const c=l.item.id,h=Ka[c],g=((v=h.variants)==null?void 0:v[Math.floor(l.color*h.variants.length)])??h.rect,m=c==="sago";let f=t.get(g);if(!f){const p=Mt*(m?7:1),y=c==="white-pearls"?o.white:o[h.sheet??"atlas"],d=zn(e,y,p,{...h,rect:g,insideCup:!0}),x=new qt(d.geometry,d.material,p);x.name=c,e.finish&&(c==="mango"||c==="lemon")&&Xa(x.material,c),x.count=0,x.frustumCulled=!1,x.scale.setScalar(.1),x.renderOrder=2,x.instanceMatrix.setUsage(lo),e.addTopping(x),f={mesh:x,list:[],orient:d.orient,dirty:!0,lastView:new B},t.set(g,f)}for(let p=0;p<(m?7:1);p++){const y=m?$a[p]:null;f.list.push({piece:l,originalRadius:l.radius,grain:y,index:f.list.length,center:new B,color:y?(l.color+p*.37)%1:l.color,age:0,viewZ:0,slot:-1})}f.mesh.count=f.list.length,f.dirty=!0}function i(l,c,h=!1,g=0,m=0){if(l.length){c.updateMatrixWorld();for(const f of t.values()){const{mesh:v,list:p,lastView:y}=f;if(!p.length)continue;v.updateWorldMatrix(!0,!1);const d=v.modelViewMatrix.multiplyMatrices(c.matrixWorldInverse,v.matrixWorld).elements,x=e.finish&&v.name==="lemon";if(x&&f.lastLevel!==g&&(f.lastLevel=g,f.dirty=!0),!(!h&&!f.dirty&&y.x===d[2]&&y.y===d[6]&&y.z===d[10])){y.set(d[2],d[6],d[10]),f.dirty=!1;for(const u of p){const{piece:w,grain:b,center:M}=u,{body:S,color:_,age:k,radius:L}=w;S.sleepState!==2&&(f.dirty=!0),u.age=k;const P=L/.49;if(u.scale=P,b){const z=Math.min(1,k/.52);a.set(_*15+2*z,_*33-z,_*8+z),M.copy(b.offset).applyEuler(a).multiplyScalar(P).add(S.position),u.scale*=b.radius/.49}else M.copy(S.position);x&&Ja(u,g,m)&&(f.dirty=!0),u.viewZ=d[2]*M.x+d[6]*M.y+d[10]*M.z}p.sort(Za);for(let u=0;u<p.length;u++){const w=p[u];w.slot=u,n.makeScale(w.scale,w.scale,w.scale).setPosition(w.center),v.setMatrixAt(u,n)}v.instanceMatrix.needsUpdate=!0,f.orient(p)}}}}function s(){for(const{mesh:l,list:c}of t.values())l.count=0,c.length=0}return{add:r,update:i,reset:s}}const ti=Object.freeze({transmission:.84,roughness:.24,depth:.77});function oi(e=ti){const o=new ce({color:"#9d602e",metalness:0,roughness:e.roughness,transmission:e.transmission,thickness:1,ior:1.36,attenuationColor:"#985022",attenuationDistance:1.3-e.depth,specularIntensity:.24,clearcoat:.12,clearcoatRoughness:.22,envMapIntensity:.6});return o.onBeforeCompile=t=>{t.fragmentShader=t.fragmentShader.replace("#include <transmission_fragment>",_n.transmission_fragment.replace("material.thickness = thickness;","material.thickness = thickness * clamp(abs(dot(normal, normalize(vViewPosition))), 0.08, 1.0);"))},o.customProgramCacheKey=()=>"yoyo-gel-volume-study-v1",o}function ni(e,o){const t=new Ot;t.background=new q("#3e3931");function a(l,c,h,g,m,f){const v=new O(new Eo(c,h),new At({color:l,side:Bt}));v.position.set(g,m,f),v.lookAt(0,0,0),t.add(v)}a("#fff5df",3,5,-4,5,5),a("#7e7160",4,5,5,2,3),a("#c2a578",2,4,-3,1,-5);const n=new Ln(e),r=n.fromScene(t,.04);o.environment=r.texture,t.traverse(l=>{var c,h;(c=l.geometry)==null||c.dispose(),(h=l.material)==null||h.dispose()}),n.dispose(),o.add(new kn("#fff3dc","#493222",.7));const i=new no("#fff6e7",2);i.position.set(-3,6,5),o.add(i);const s=new no("#bd8d59",.35);return s.position.set(4,2,-3),o.add(s),r}const Zt=[{id:"black-sugar-boba",name:"黑糖珍珠",size:1,rate:34,portion:32},{id:"white-pearls",name:"白玉珍珠",size:.98,rate:34,portion:32,colors:["#fff3e4","#ffedcf"]},{id:"coconut-jelly",name:"椰果",size:1.14,rate:22,portion:20,edge:1.28},{id:"grass-jelly",name:"仙草",size:1.17,rate:21,portion:19,edge:1.28},{id:"pudding",name:"布丁",size:1.38,rate:14,portion:13,edge:1.22},{id:"taro-balls",name:"芋圆",size:1.14,rate:23,portion:21},{id:"red-beans",name:"红豆",size:.74,rate:53,portion:50},{id:"popping-boba",name:"爆爆珠",size:.89,rate:39,portion:36},{id:"sago",name:"西米露",size:.84,rate:39,portion:36},{id:"taro-paste",name:"芋泥",size:1.63,rate:9,portion:8}],qe=[{id:"mango",name:"芒果",size:1.54,edge:1.07,rate:12,portion:11,jam:{seed:4,dark:"#fc8502",fruit:"#ffb70d",light:"#ffdb54",gain:1.04,fleck:.14}},{id:"strawberry",name:"草莓",size:2.08,edge:1.03,rate:6,portion:5,jam:{seed:0,dark:"#71041a",fruit:"#de0024",light:"#ff7980",gain:.6,fleck:.24}},{id:"blueberry",name:"蓝莓",size:1.11,edge:1.01,rate:24,portion:22,jam:{seed:12,dark:"#240f31",fruit:"#741455",light:"#cb87b1",gain:.74,fleck:.14}},{id:"lemon",name:"柠檬",size:2.7,edge:1.62,rate:3,portion:3,juice:"#f5e795"}],Tn=new Set;let De=!1,Qe;function uo(e){const o=new Audio(e);return o.muted=De,Tn.add(o),o}function ai(e){return Qe||(Qe=e.createGain(),Qe.gain.value=De?0:1,Qe.connect(e.destination)),Qe}function ii(e){function o(){e.setAttribute("aria-pressed",String(!De)),e.dataset.tip=De?"开启音效":"关闭音效"}e.onclick=()=>{De=!De;for(const t of Tn)t.muted=De;Qe&&(Qe.gain.value=De?0:1),o()},o()}let ke;function Ao(e,o){let t,a,n=0;const r=new Set;function i(m){console.warn("音效加载失败 "+e,m)}function s(){return fetch(e).then(m=>{if(!m.ok)throw Error(m.statusText);return m.arrayBuffer()}).catch(m=>(i(m),null))}let l=s();function c(){if(window.AudioContext){try{ke??(ke=new AudioContext)}catch(m){i(m);return}ke.state!=="running"&&ke.resume().catch(i),!(t||a)&&(a=!0,l??(l=s()),l.then(m=>m&&ke.decodeAudioData(m)).then(m=>{t=m}).catch(i).finally(()=>{a=!1,l=null}))}}function h({variant:m,rate:f,gain:v,interval:p}){if(!t||ke.state!=="running"||ke.currentTime<n)return;n=ke.currentTime+p;const y=ke.createBufferSource(),d=ke.createGain();y.buffer=t,y.playbackRate.value=f,d.gain.value=v,y.connect(d).connect(ai(ke)),y.onended=()=>r.delete(y),r.add(y),y.start(0,m*o,o)}function g(){for(const m of r)m.stop();r.clear(),n=0}return{arm:c,play:h,clear:g}}function ri(e,o){const t=new Set;return{add(a){t.add(a)},clear(){t.clear()},update(a){for(const n of t){const r=a>e+.001&&n.body.position.y-n.radius<=a;!r&&!n.supported&&n.body.sleepState!==2||(t.delete(n),o(n,r))}}}}const si=.32,li=new Set(["grass-jelly","coconut-jelly","pudding","taro-paste","mango","strawberry","lemon"]);function ci(e,o){const{item:t,color:a,index:n}=e,r=Math.min(t.size,1.7),i=li.has(t.id),s=o&&i&&(r>1.3||a>.55),c=(s?6:o?3:0)+n%(s?2:3),h=(1.04-.38*(r-1)+(a-.5)*.19)*(i?.92:1),g=r<.9?.76:i?.92:1,m=(s?.145:.078)+(r-.7)*.032+a*.034;return{variant:c,rate:h,gain:g,interval:m}}function ui(e){const o=Ao("./sounds/topping-v32.mp3",si),t=ri(e,(n,r)=>o.play(ci(n,r)));function a(){t.clear(),o.clear()}return{arm:o.arm,add:t.add,update:t.update,clear:a}}const di=140,fi=8;function hi(e,o=di){let t=null,a=null;const n=()=>{const{event:i,target:s}=t;clearTimeout(t.timer),t=null,a=i.pointerId,s.dispatchEvent(new PointerEvent("pointerdown",{bubbles:!0,cancelable:!0,pointerId:i.pointerId,pointerType:"touch",isPrimary:i.isPrimary,button:0,buttons:1,clientX:i.clientX,clientY:i.clientY}))};function r(i){const s=performance.now()+i;t.timer=setTimeout(()=>{performance.now()-s>30?r(50):n()},i)}e.addEventListener("pointerdown",i=>{if(!i.isTrusted||i.pointerType!=="touch")return;const s=i.target.closest(".material");!s||getComputedStyle(s).touchAction!=="pan-y"||(i.stopPropagation(),!(t||a!==null)&&(t={event:i,target:s},r(o)))},!0),e.addEventListener("pointermove",i=>{(t==null?void 0:t.event.pointerId)===i.pointerId&&(Math.hypot(i.clientX-t.event.clientX,i.clientY-t.event.clientY)<=fi||(clearTimeout(t.timer),t=null))},!0),e.addEventListener("pointerup",i=>{(t==null?void 0:t.event.pointerId)===i.pointerId&&n(),a===i.pointerId&&(a=null)},!0),e.addEventListener("pointercancel",i=>{(t==null?void 0:t.event.pointerId)===i.pointerId&&(clearTimeout(t.timer),t=null),a===i.pointerId&&(a=null)},!0),e.addEventListener("touchmove",i=>{a!==null&&i.cancelable&&i.preventDefault()},{passive:!1})}const pi=[{id:"tea",side:"left",name:"茶底",items:["tea-black","tea-jasmine-green","tea-oolong"]},{id:"tea-ice",side:"left",name:"茶底与方冰",items:["tea-puer","tea-matcha","ice-cubes"]},{id:"milk",side:"left",name:"奶",items:["milk-fresh","milk-oat","milk-coconut"]},{id:"fruit",side:"left",name:"水果",items:qe.map(({id:e,name:o,juice:t})=>({name:o,forms:[{id:e,label:"果切"},t?{id:e+"-juice",label:"果汁"}:{id:e+"-jam",label:"果酱"}]}))},{id:"pearls",side:"right",name:"珍珠",items:["black-sugar-boba","white-pearls","popping-boba","sago"]},{id:"jelly",side:"right",name:"冻",items:["coconut-jelly","grass-jelly","pudding"]},{id:"taro",side:"right",name:"芋与豆",items:["taro-balls","taro-paste","red-beans"]},{id:"foam",side:"right",name:"奶盖",items:["foam-original","foam-cheese","foam-matcha","foam-cocoa"]}],ao=new Map;function mi(e,o=pi){ao.clear();for(const{id:t,side:a,name:n,items:r}of o){const i=document.createElement("div");i.className="shelf",i.dataset.shelf=t,i.setAttribute("role","group"),i.setAttribute("aria-label",n);for(const s of r){const l=document.createElement("div");l.className="slot",hi(l),s.forms?l.append(...vi(s)):ao.set(s,l),i.append(l)}e[a].append(i)}}function vi({name:e,forms:o}){const t=document.createElement("div");t.className="forms",t.setAttribute("role","group"),t.setAttribute("aria-label",e+"形态");const a=o.map(({id:i})=>{const s=document.createElement("div");return s.className="form",ao.set(i,s),s}),n=o.map(({label:i},s)=>{const l=document.createElement("button");return l.type="button",l.textContent=i,l.setAttribute("aria-label",e+i),l.onclick=()=>r(s),t.append(l),l});function r(i){t.style.setProperty("--at",i),a.forEach((s,l)=>{s.inert=l!==i}),n.forEach((s,l)=>s.setAttribute("aria-pressed",String(l===i)))}return r(0),[...a,t]}function Wt(e,o){const t=ao.get(e);if(!t)throw new Error(`station-layout.js 未安排食材位置：${e}`);t.replaceChildren(o)}function fo({name:e,vessel:o,photo:t,verb:a="添加"}){const n=document.createElement("button");n.type="button",n.className="material",n.dataset.vessel=o,n.setAttribute("aria-label",`长按${a}${e}`);const r=document.createElement("span"),i=new Image,s=document.createElement("span");return r.className="art",i.alt="",i.draggable=!1,i.src=`./materials/${t}.png`,r.append(i),s.className="name",s.textContent=e,n.append(r,s),n}function gi(e,o,t){const a=Ga({cup:e.pearlCup}),n=ei(e,o),r=ui(e.liquidCup.floor),i=new Map;let s=Zt[0],l=null,c=0,h=0;function g(){l&&i.get(s).classList.remove("pouring"),l=null,c=0}function m(x,u){if(a.full||l)return;r.arm();const w=i.get(x);u!==void 0&&w.setPointerCapture(u),s=x,l={pointerId:u},w.classList.add("pouring"),v(),c=0}for(const x of[...Zt,...qe]){const u=qe.includes(x),w=u?"fruit-"+x.id:x===Zt[0]?x.id:"topping-"+x.id,b=fo({name:x.name,vessel:u?"bowl":"jar",photo:w});b.dataset.topping=x.id,i.set(x,b),Wt(x.id,b),b.addEventListener("pointerdown",M=>{M.button===0&&(M.preventDefault(),m(x,M.pointerId))});for(const M of["pointerup","pointercancel","lostpointercapture"])b.addEventListener(M,S=>{(l==null?void 0:l.pointerId)===S.pointerId&&g()});b.addEventListener("contextmenu",M=>M.preventDefault()),b.addEventListener("keydown",M=>{[" ","Enter"].includes(M.key)&&(M.preventDefault(),M.repeat||m(x))}),b.addEventListener("keyup",M=>{s===x&&[" ","Enter"].includes(M.key)&&g()}),b.addEventListener("blur",()=>{s===x&&l&&g()})}function f(){g(),r.clear()}window.addEventListener("blur",f),window.addEventListener("pagehide",f),document.addEventListener("visibilitychange",()=>{document.hidden&&f()});function v(){const x=s.id==="mango"&&t?t.support-s.size*.54:0,u=a.spawn(s,x);u&&(n.add(u),r.add(u),qe.includes(s)&&h++,i.get(s).classList.add("added"))}function p(x,u,w,b){if(w){w.empty?n.reset():n.update(a.pearls,u,w.held,b,x);return}if(l){for(c+=x*s.rate;c>=1&&!a.full;)v(),c--;a.full&&g()}a.step(x),r.update(b),n.update(a.pearls,u,!1,b,x)}function y(){f(),s=Zt[0],h=0,a.reset(),n.reset();for(const x of i.values())x.classList.remove("added")}function d(x){const u=[...i.keys()];for(const w of x){const b=u.find(S=>S.id===w),M=a.spawn(b,w==="mango"?t.support-b.size*.54:0);if(!M)throw Error("小料份量有误");n.add(M),qe.includes(b)&&h++,a.step(Math.min(.045,1/b.rate))}if(x.length)for(let w=0;w<45;w++)a.step(.04)}return{restore:d,update:p,reset:y,stop:f,pieces:a.pearls,get fruitCount(){return h},get active(){return l?s:null}}}const Do=8,ve=1/120,bi=[[.2,1.55,1.04,.18],[1.65,-.86,1.08,-.28],[-1.62,-.68,1.03,.06],[1.74,1.54,1.01,.42],[-1.73,1.56,1.08,-.37],[-.44,-2,1.06,.32],[.07,.05,1.02,-.22],[1.95,-.18,1.04,-.09]];function yi(e,o=()=>{},t){const a=[],n=[];let r=0,i=0,s=0;const l=(e.topRadius-e.bottomRadius)/e.height;function c(){s=0;for(const d of a)d.asleep=!1}function h(){if(a.length>=Do)return!1;const d=a.length,[x,u,w,b]=bi[d];return a.push({x,z:u,y:e.height+1.7+d*.015,r:w,roll:b,i:d,age:0,vx:x*.68,vy:-11,vz:u*.68,wet:!1}),c(),!0}function g(d,x){const u=e.floor+1.03*d.r;x&&d.y<u&&d.vy<-6&&t("cup",d,-d.vy),d.y=Math.max(u,d.y);const w=e.bottomRadius+l*d.y-.12-1.21*d.r,b=Math.hypot(d.x,d.z);if(b>w){if(x){const M=(d.vx*d.x+d.vz*d.z)/b-l*d.vy;M>4&&t("cup",d,M)}d.x*=w/b,d.z*=w/b}}function m(d){if(!d||d.length===n.length)return;let x=0;for(const u of d)u.body.sleepState===2&&x++;if(x!==n.length){n.length=0;for(const u of d)u.body.sleepState===2&&n.push(u);n.sort((u,w)=>w.body.position.y+w.radius-(u.body.position.y+u.radius)),c()}}function f(d,x){let u=e.floor+1.03*d.r;for(const b of n){const M=b.body.position,S=d.r+b.radius;if(M.y+S<=u)break;const _=S**2-(d.x-M.x)**2-(d.z-M.z)**2;_>0&&(u=Math.max(u,M.y+Math.sqrt(_)))}const w=Math.min(u,e.height-1.46*d.r,d.oy+9*ve);d.y<w&&(x&&d.vy<-6&&t("bed",d,-d.vy),d.y=w,d.lifted=!0)}function v(d){if(!a.length||a[0].asleep)return;for(const u of a){u.age+=ve,u.lifted=!1,u.ox=u.x,u.oy=u.y,u.oz=u.z;const w=d-u.y;if(d>e.floor+.15&&w>-u.r){u.wet||(u.wet=!0,o(u.x,u.z),u.vy<-6&&(t==null||t("water",u,-u.vy)));const b=d-(.19+.07*Math.sin(4*u.i))*u.r;u.vy+=ve*(Math.min(210,(b-u.y)*148)-11*u.vy),u.vx*=.975,u.vz*=.975}else u.vy-=165*ve;u.x+=u.vx*ve,u.y+=u.vy*ve,u.z+=u.vz*ve}for(let u=0;u<6;u++){const w=u===0&&!!t;for(const b of a){for(let M=0;M<b.i;M++){const S=a[M];let _=b.x-S.x,k=b.y-S.y,L=b.z-S.z;const P=Math.hypot(_,k,L),z=1.025*(b.r+S.r)-P;if(z<=0)continue;if(w&&P>0){const I=((S.vx-b.vx)*_+(S.vy-b.vy)*k+(S.vz-b.vz)*L)/P;I>5&&t("ice",b,I)}const R=.5*z/(P||1);P||(_=1),b.x+=_*R,b.y+=k*R,b.z+=L*R,S.x-=_*R,S.y-=k*R,S.z-=L*R}g(b,w),n.length&&f(b,w)}}let x=!0;for(const u of a)u.vx=(u.x-u.ox)/ve*.974,u.vy=u.lifted?0:(u.y-u.oy)/ve*.987,u.vz=(u.z-u.oz)/ve*.974,(u.age<.75||u.lifted&&u.y-u.oy>.004||Math.hypot(u.vx,u.vy,u.vz)>(u.wet?.19:.33))&&(x=!1);if(s=x?s+ve:0,s>.16)for(const u of a)u.asleep=!0,u.vx=u.vy=u.vz=0}function p(d,x,u){for(m(u),Math.abs(x-i)>.001&&(c(),i=x),r+=Math.min(.1,d);r>=ve;)v(x),r-=ve}function y(){a.length=n.length=0,r=i=s=0}return{cubes:a,add:h,step:p,reset:y}}const yo=[[[439,696],[446,681],[533,652],[555,652],[650,684],[664,698],[662,754],[643,839],[627,856],[571,858],[458,839],[435,826],[435,770]],[[348,560],[350,548],[367,537],[480,493],[490,494],[515,530],[545,623],[545,636],[533,646],[430,689],[415,691],[389,674],[378,657]],[[651,832],[655,815],[668,808],[789,773],[802,775],[810,787],[835,915],[834,930],[826,936],[708,964],[696,963],[676,946],[667,922]],[[441,1017],[456,920],[474,890],[502,853],[557,860],[613,869],[645,884],[651,910],[643,993],[634,1013],[601,1043],[590,1047],[449,1033],[441,1027]]];function wi(e,o,t){const a=yo[t%yo.length],n=a.map(p=>p[0]),r=a.map(p=>p[1]),i=Math.min(...n)-3,s=Math.min(...r)-3,l=Math.max(...n)-i+3,c=Math.max(...r)-s+3,h=zn(e,o,1,{rect:{left:i,top:s,width:l,height:c},insideCup:!0,width:t%4===0?1.21:1.15}),g=h.material,m=g.onBeforeCompile,f=g.customProgramCacheKey();g.customProgramCacheKey=()=>f+"-ice-"+t%yo.length,g.depthTest=!1,g.depthWrite=!1;const v=a.map(([p,y],d)=>{const[x,u]=a[(d+1)%a.length],w=Math.hypot(x-p,u-y);return new B((y-u)/w,(x-p)/w,((p-i)*(u-y)-(y-s)*(x-p))/w)});return g.onBeforeCompile=(p,y)=>{m(p,y),p.uniforms.cutEdges={value:v},p.fragmentShader=p.fragmentShader.replace("uniform mat4 uLqInv;","float iceVisibility=1.; uniform mat4 uLqInv;").replace("return mix(tinted,drinkColour,amt);",`
        iceVisibility=exp(-t*(1.2+.115*L.w));
        return mix(colIn,tinted,.72);`).replace("outgoingLight=bbLiquidApply(outgoingLight,samplePoint);",`
        outgoingLight=bbLiquidApply(outgoingLight,samplePoint);
        diffuseColor.a*=iceVisibility;`).replace("uniform vec4 photoRect;",`uniform vec4 photoRect;
        uniform vec3 cutEdges[${v.length}];`).replace("diffuseColor=foodPhoto;",`
        vec2 px=vec2(st.x,1.-st.y)*vec2(${l}.0,${c}.0);
        float edge=1e3;
        for(int i=0;i<${v.length};i++) edge=min(edge,dot(cutEdges[i],vec3(px,1.)));
        if(edge < 0.) discard;
        float light=dot(foodPhoto.rgb,vec3(.21,.72,.07));
        float alpha=.46+.51*smoothstep(.045,.39,abs(light-.48));
        float border=1.-smoothstep(0.,6.,edge);
        foodPhoto.a=smoothstep(0.,max(1.,fwidth(edge)),edge)*max(alpha,border*.79);
        if(foodPhoto.a<.04) discard;
        diffuseColor=foodPhoto;`),e.finish&&(p.fragmentShader=p.fragmentShader.replace("1.2+.115*L.w",".94+.042*L.w").replace("return mix(colIn,tinted,.72);",`
          vec3 warm=colIn*vec3(1.,.90,.68);
          return mix(warm,drinkColour,1.-exp(-t*2.58));`).replace("diffuseColor=foodPhoto;",`
       // Use the photographed fissures for glints. Leave clear centres open.
       float glint=smoothstep(.56,.88,light);
       float crack=1.-smoothstep(.035,.32,light);
       float rim=border*smoothstep(.25,.74,light);
       float spark=max(glint,.67*rim);
       float low=1.-smoothstep(.15,.88,st.y);
       vec3 clear=vec3(.074,.05,.029)+pow(max(foodPhoto.rgb,vec3(0.)),vec3(1.34))*vec3(1.08,1.01,.93);
       clear=mix(clear,vec3(.98,.53,.155),low*.31*(1.-spark));
       foodPhoto.rgb=mix(clear,vec3(1.0,.998,.977),spark);
       foodPhoto.a=smoothstep(0.,max(1.,fwidth(edge)),edge)*min(1.,.42+.45*crack+.28*border+.81*spark);
       diffuseColor=foodPhoto;`))},h}function xi(e,o,{writeDepth:t=!1}={}){const a=new Dt,n=Array.from({length:Do},(c,h)=>{const{geometry:g,material:m}=wi(e,o,h);t&&(m.depthTest=!0,m.depthFunc=ma,m.depthWrite=!0);const f=new qt(g,m,1);return f.frustumCulled=!1,f.visible=!1,f.name="ice-"+h,f.scale.setScalar(.1),e.addTopping(f),f}),r=[1.12,1.08,1.16,1.03,1.07],i=[.3,.57,.38,-.21,.02];function s(c,h,g=0){h.updateMatrixWorld();const m=[];for(const[f,v]of n.entries()){const p=c[f];if(v.visible=!!p,!p)continue;v.updateWorldMatrix(!0,!1);const y=v.modelViewMatrix.multiplyMatrices(h.matrixWorldInverse,v.matrixWorld).elements;m.push({mesh:v,z:y[2]*p.x+y[6]*p.y+y[10]*p.z});const d=e.finish&&p.wet?de.smoothstep(g,1,4)*Math.min(1,p.age):0,x=2*p.r*(1+((r[f]??1)-1)*d);a.makeScale(x,x,x).setPosition(p.x,p.y+(i[f]??0)*d,p.z),v.setMatrixAt(0,a),v.instanceMatrix.needsUpdate=!0;const u=v.geometry.attributes.pieceRoll;u.setX(0,p.roll+(f%2?1:-1)*1.32*Math.max(0,1-p.age/.57)**2),u.needsUpdate=!0}m.sort((f,v)=>f.z-v.z).forEach(({mesh:f},v)=>{f.renderOrder=3+v*.2})}function l(){for(const c of n)c.visible=!1}return{update:s,hide:l}}function Mi(e,o,t){const a=e==="water"?4:e==="ice"?2:0,n=e==="bed",r=(n?.77:.94)+o.i*5%8*.016,s=Math.min(1,Math.sqrt(t/48))*(n?.55:e==="water"?1:e==="ice"?.84:.88);return{variant:a+o.i%2,rate:r,gain:s,interval:t<9?.035:.095}}function Si(){const e=Ao("./sounds/ice-v33.mp3",.4);let o=!1,t=null;function a(){o=!0,e.arm()}function n(s,l,c){if(!o)return;const h=Mi(s,l,c);(!t||h.gain>t.gain)&&(t=h)}function r(){t&&e.play(t),t=null}function i(){o=!1,t=null,e.clear()}return{arm:a,contact:n,flush:r,clear:i}}async function _i(e){const o=fo({name:"方冰",vessel:"jar",photo:"ice-cubes"});o.id="ice-jar",o.disabled=!0,Wt("ice-cubes",o);const t=await new Mn().loadAsync(o.querySelector("img").src);t.colorSpace=tt;const a=Si(),n=yi(e.pearlCup,e.iceRipple,a.contact),r=xi(e,t,{writeDepth:!0});let i=null,s=0;function l(){i=null,s=0,o.classList.remove("pouring")}function c(){const p=n.cubes.length,y=p===Do;o.classList.toggle("added",p>0),y&&l(),o.disabled=y}function h(){n.add()&&(a.arm(),c())}function g(p){i||o.disabled||(p!==void 0&&o.setPointerCapture(p),i={pointerId:p},s=.35,o.classList.add("pouring"),h())}o.addEventListener("pointerdown",p=>{p.button===0&&(p.preventDefault(),g(p.pointerId))});for(const p of["pointerup","pointercancel","lostpointercapture"])o.addEventListener(p,y=>{(i==null?void 0:i.pointerId)===y.pointerId&&l()});o.addEventListener("contextmenu",p=>p.preventDefault()),o.addEventListener("keydown",p=>{[" ","Enter"].includes(p.key)&&(p.preventDefault(),p.repeat||g())}),o.addEventListener("keyup",p=>{[" ","Enter"].includes(p.key)&&l()}),o.addEventListener("blur",l),o.addEventListener("click",p=>{!p.detail&&!i&&h()});function m(){l(),a.clear()}window.addEventListener("blur",m),window.addEventListener("pagehide",m),document.addEventListener("visibilitychange",()=>{document.hidden&&m()});function f(p,y,d,x,u){if(i&&(s-=p)<=0&&(s+=.35,h()),!!n.cubes.length){if(u!=null&&u.empty){r.hide();return}(!u||u.held)&&n.step(p,d,u?[]:x),a.flush(),r.update(n.cubes,y,d)}}function v(){m(),n.reset(),r.hide(),e.clearIceRipples(),c()}return c(),{restore(p,y,d){for(let x=0;x<p;x++)n.add();for(let x=0;x<19;x++)n.step(.08,y,d);c()},update:f,reset:v,stop:m,cubes:n.cubes,get active(){return!!i}}}const Pt=[{id:"original",name:"原味奶盖",color:"#fff3da"},{id:"cheese",name:"芝士奶盖",color:"#ffda8d"},{id:"matcha",name:"抹茶奶盖",color:"#bace7c"},{id:"cocoa",name:"可可奶盖",color:"#b17b5b"}],Rn=3.2,rn=.85,Li=1.72,ki=4.1;function Pi(){let e=null,o=!1,t=0,a=0;function n(c){return!Pt.includes(c)||o||t>=1||e&&e!==c?!1:(e=c,o=!0,t=Math.max(.045,t),!0)}function r(){o=!1}function i(c){!e||!(c>0)||(a=Math.min(rn,a+c),o&&(t=Math.min(1,t+c/Rn)),t>=1&&r())}function s(){e=null,a=t=0,r()}function l(c,h){const g=x=>h.rb+(h.rt-h.rb)*(Math.min(x,h.height)-h.floor)/(h.height-h.floor),m=Math.min(ki,h.height+Li-c),f=a/rn,v=e?1-.95*(1-f)**2:0,p=m*t,y=p*(.26+.06*v),d=c+p-y;return{level:c,coverage:v,height:p,rise:y,shoulder:d,peak:c+p,radius:g(d)*v,lowerRadius:g(c)*v}}return{begin:n,stop:r,step:i,reset:s,surface:l,get flavor(){return e},get pressing(){return o},get full(){return t>=1},get amount(){return t}}}function Ci({rack:e,flavor:o,amount:t,fill:a,pour:n,mount:r=(i,s)=>e.append(s)}){const i=Pi(),s=new Map,l=uo("./sounds/foam-v34.mp3");l.preload="auto",l.loop=!0;let c=null,h=null,g="";function m(){const d=i.flavor??h??Pt[0],x=i.full?100:Math.floor(100*i.amount),u=d.id+x+i.pressing+!!i.flavor;if(u!==g){g=u,o&&(o.textContent=d.name),t&&(t.textContent=x+"%"),a&&(a.style.width=x+"%");for(const[w,b]of s)b.disabled=i.full||!!i.flavor&&i.flavor!==w,b.classList.toggle("chosen",w===i.flavor),b.classList.toggle("pouring",i.pressing&&w===i.flavor);n&&(n.classList.toggle("pouring",i.pressing),n.disabled=i.full,n.textContent=i.full?"奶盖已满":"长按加奶盖")}}function f(){c&&l.pause(),c=null,i.stop(),m()}function v(d,x){function u(w){c||d.disabled||i.begin(x??i.flavor??Pt[0])&&(w!==void 0&&d.setPointerCapture(w),c={b:d,pointerId:w},l.error&&l.load(),l.play().catch(b=>{b.name!=="AbortError"&&console.warn("奶盖音效播放失败",b)}),m())}d.onpointerdown=w=>{w.button===0&&(w.preventDefault(),u(w.pointerId))},d.onpointerup=d.onpointercancel=d.onlostpointercapture=w=>{(c==null?void 0:c.pointerId)===w.pointerId&&f()},d.oncontextmenu=w=>w.preventDefault(),d.onkeydown=w=>{(w.key===" "||w.key==="Enter")&&(w.preventDefault(),w.repeat||u())},d.onkeyup=w=>{(c==null?void 0:c.b)===d&&(w.key===" "||w.key==="Enter")&&f()},d.onblur=()=>{(c==null?void 0:c.b)===d&&f()},d.onclick=w=>{!w.detail&&!c&&(u(),f())}}Pt.forEach((d,x)=>{const u=document.createElement("button");u.type="button",u.className="bottle",u.style.setProperty("--offset",x*100/3+"%"),u.setAttribute("aria-label","长按添加"+d.name),u.innerHTML="<i></i><span>"+d.name+"</span>",u.onpointerenter=()=>{h=d,m()},u.onpointerleave=()=>{h=null,m()},s.set(d,u),r(d,u),v(u,d)}),n&&v(n),window.addEventListener("blur",f),window.addEventListener("pagehide",f),document.addEventListener("visibilitychange",f);function p(){i.reset(),h=null,f(),l.currentTime=0}function y(d){i.step(d),c&&!i.pressing?f():m()}return m(),{state:i,update:y,reset:p,stop:f}}const ie=128,vt=56,io=12,jn=Array.from({length:ie},(e,o)=>{const t=2*Math.PI*o/ie;return{a:t,x:Math.cos(t),z:Math.sin(t)}});function Ei(){const e=new ot,o=[];for(let t=0;t<vt+io;t++)for(let a=0;a<ie;a++){const n=ie*t+a,r=ie*t+(a+1)%ie;o.push(n,r,n+ie,r,r+ie,n+ie)}return e.setIndex(o),e.setAttribute("position",new mt(new Float32Array((vt+io+1)*ie*3),3).setUsage(lo)),e}function zi(e){const o=e.attributes.position.count,t=new Float32Array(o),a=new Float32Array(o);for(let n=0;n<o;n++){const r=Math.min(1,Math.floor(n/ie)/vt),i=jn[n%ie].a,s=r*18.7-i+.6*Math.sin(2*i+3*r)+.65,l=4*r*(1-r);a[n]=.23*l*(Math.sin(s)-.25*Math.cos(2*s))+.25*(1-r*r),t[n]=l*(.5+.5*Math.sin(s))}e.setAttribute("fold",new mt(t,1)),e.userData.relief=a}const qo=e=>.25*Math.min(1,e);function Ti(e,o){const t=e.attributes.position,{level:a,radius:n,lowerRadius:r,shoulder:i,rise:s,height:l,coverage:c}=o,h=Math.min(.24,l*.33),g=qo(l)/.25;for(let f=0;f<=vt+io;f++){const v=Math.min(f/vt,1),p=Math.max(0,(f-vt)/io),y=Math.pow(v,10);for(let d=0;d<ie;d++){const{a:x,x:u,z:w}=jn[d],b=.55*Math.sin(x*3+.73)+.3*Math.sin(x*5-1.32)+.15*Math.sin(x*9),M=(n+(r-n)*p)*(f===0?1e-5:v)*(1+.042*(1-c)*b);let S;if(p){const _=a-.028-Math.min(.1,l*.2)*(.45+.47*b+.12*Math.sin(15*x)),k=i-h+s*.043*b;S=k+(_-k)*p}else{const _=v+.024*v*(1-v)*Math.sin(3*x+.45),k=_*18.7-x+.6*Math.sin(2*x+_*3)+.65,P=(Math.sin(k)*.76+.24*Math.sin(2*k-.85))*4*v*(1-v)*.155,z=.16*Math.exp(-_*_*51),R=.84*(1-v*v)+z+P+.043*b*v;S=i+s*Math.min(1,R)-h*(1-Math.sqrt(1-y))}e.userData.relief&&(S+=e.userData.relief[f*ie+d]*g),t.setXYZ(f*ie+d,u*M,S,w*M)}}t.needsUpdate=!0,e.computeVertexNormals();const m=e.attributes.normal;for(let f=0;f<ie;f++)m.setXYZ(f,0,1,0)}function Ri(e,o){const t=new ce({roughness:.49,clearcoat:.13,clearcoatRoughness:.36,envMapIntensity:.68,transparent:!0,opacity:1,depthWrite:!0,toneMapped:!1});return t.onBeforeCompile=a=>{a.vertexShader=a.vertexShader.replace("#include <common>",`#include <common>
varying vec3 vCream;`).replace("#include <begin_vertex>",`#include <begin_vertex>
vCream=position;`),a.fragmentShader=a.fragmentShader.replace("#include <common>",`
      #include <common>
      varying vec3 vCream;
      vec3 foamHash(vec3 p){
        p=fract(p*vec3(.1031,.11369,.13787));
        p+=dot(p,p.yzx+19.19);
        return fract((p.xxy+p.yzz)*p.zyx);
      }
      float pores(vec3 p){
        vec3 seed=foamHash(floor(p));
        vec3 q=fract(p)-.5-(seed-.5)*.42;
        float r=.116+pow(seed.y,4.)*.163;
        float aa=max(.015,min(.24,length(fwidth(p))*.26));
        float d=length(q);
        float shade=1.-smoothstep(r-aa,r+aa,d);
        float glint=1.-smoothstep(r*.54-aa,r*.54+aa,length(q+vec3(-.05,.08,.04)));
        return (.39*glint-.42*shade)*(1.-smoothstep(.10,.40,aa));
      }
    `).replace("#include <color_fragment>",`
      #include <color_fragment>
      float amount=pores(vCream*2.3)+.56*pores(vCream*6.8+.41);
      diffuseColor.rgb*=1.+amount+.068*(foamHash(floor(vCream*28.)).x-.5);
    `).replace("#include <opaque_fragment>",`
      // Preserve the bottle colours in the bright studio. Compress the
      // highlights locally so the cup's additive glaze still has headroom.
      vec3 light=totalDiffuse/max(diffuseColor.rgb,vec3(.001));
      vec3 ambient=.32+.61*light/(.66+light);
      vec3 n=normalize(normal*mat3(viewMatrix));
      float wrap=.5+.5*dot(n,normalize(vec3(-.55,.8,.4)));
      vec3 gloss=clamp(outgoingLight-totalDiffuse,0.,.24);
      outgoingLight=diffuseColor.rgb*ambient*(.79+.42*wrap)+gloss*.64;
      #include <opaque_fragment>
    `),e&&(a.uniforms.creamBase=o,a.vertexShader=`attribute float fold; varying float vFold;
`+a.vertexShader.replace("vCream=position;","vCream=position;vFold=fold;"),a.fragmentShader=`uniform float creamBase; varying float vFold;
`+a.fragmentShader.replace(".116+pow(seed.y,4.)*.163",".087+pow(seed.y,4.)*.102").replace("(.39*glint-.42*shade)","smoothstep(.48,.70,seed.z)*(.25*glint-.25*shade)").replace("+.56*pores","+.22*pores").replace("+.068*(foamHash","+.027*(foamHash").replace("outgoingLight=diffuseColor.rgb*ambient*(.79+.42*wrap)+gloss*.64;",`
     float foot=1.-smoothstep(.04,.49,vCream.y-creamBase);
     float fleck=pores(vCream*4.2+1.9);
     float facingSun=dot(n,normalize(vec3(-.68,.55,.50)));
     float shadow=smoothstep(-.18,.84,facingSun);
     float occlusion=1.-.24*foot-.18*max(0.,1.-vFold*1.65)*smoothstep(.08,.45,n.y);
     outgoingLight=diffuseColor.rgb*ambient*(.66+.64*shadow)*occlusion*(1.+.28*fleck)
       +gloss*.32+vec3(.055,.047,.03)*vFold;
     outgoingLight*=mix(vec3(1.),vec3(.92,.91,.79),foot);
        `))},t.customProgramCacheKey=()=>e?"cream-fine":"yoyo-foam-v18",t}function ji(e){const o=new Me;o.scale.setScalar(.1);const t={value:0},a=Ri(!!e.finish,t),n=new O(Ei(),a);e.finish&&zi(n.geometry),n.frustumCulled=!1,n.renderOrder=5,o.add(n);const r=new Ye({roughness:.42,transparent:!0,toneMapped:!1}),i=new O(new Ft(.27,.22,1,32,12),r);i.renderOrder=5.1,o.add(i),e.addTopping(o);let s=null,l="",c=0;function h(g,m,f){if(o.visible=!!g.flavor,!o.visible){l="",c=0;return}s!==g.flavor&&(s=g.flavor,a.color.set(s.color),r.color.copy(a.color).multiplyScalar(.65));const v=g.surface(m,e.liquidCup),p=[m,v.height,v.coverage].join("/");if(l!==p&&(Ti(n.geometry,v),t.value=m-.028-Math.min(.1,v.height*.2),l=p),c=g.pressing?Math.min(1,c+f*12):Math.max(0,c-f*9),i.visible=c>0,i.visible){const y=v.peak+(e.finish?qo(v.height):0)-.055,d=(e.liquidCup.height+12-y)*c;i.scale.set(c,d,c),i.position.set(0,y+d*.5,0)}}return{update:h}}/*! Boba Bar — Copyright (c) 2026 Techartist. MIT License.
 * Upstream a4bbb89dacb9a2ce4942df1815faadce17ca74a2.
 * Full license: /licenses/boba-bar-MIT.txt and THIRD_PARTY_NOTICES.md. */let Be=1234567;const Oo=()=>(Be=Be*16807%2147483647)/2147483647,A=(e,o)=>e+(o-e)*Oo();function Ii(e=512){Be=99173;const o=new Float32Array(e*e),t=(i,s,l,c)=>{const h=l*l,g=Math.floor(i-l),m=Math.ceil(i+l),f=Math.floor(s-l),v=Math.ceil(s+l);for(let p=f;p<=v;p++)for(let y=g;y<=m;y++){const d=y-i,x=p-s,u=d*d+x*x;if(u>=h)continue;const w=Math.sqrt(1-u/h)*l*c,b=(p+e)%e*e+(y+e)%e;w>o[b]&&(o[b]=w)}};for(let i=0;i<260;i++)t(A(0,e),A(0,e),A(1.6,3),.5);for(let i=0;i<110;i++)t(A(0,e),A(0,e),A(3.5,7),.5);for(let i=0;i<22;i++){const s=A(8,13);t(A(0,e),A(0,e),s,.45)}const a=new Uint8Array(e*e*4),n=(i,s)=>o[(s+e)%e*e+(i+e)%e];for(let i=0;i<e;i++)for(let s=0;s<e;s++){let l=(n(s-1,i)-n(s+1,i))*.9,c=(n(s,i+1)-n(s,i-1))*.9;const h=Math.hypot(l,c,1),g=(i*e+s)*4;a[g]=(l/h*.5+.5)*255,a[g+1]=(c/h*.5+.5)*255,a[g+2]=(1/h*.5+.5)*255,a[g+3]=Math.min(255,n(s,i)*60)}const r=new va(a,e,e,ga);return r.wrapS=r.wrapT=zo,r.generateMipmaps=!0,r.minFilter=ba,r.magFilter=Pn,r.anisotropy=8,r.needsUpdate=!0,r}function Ai(e=256){Be=4242;const o=document.createElement("canvas");o.width=o.height=e;const t=o.getContext("2d");t.fillStyle="#808080",t.fillRect(0,0,e,e);for(let n=0;n<2600;n++){const r=Math.floor(A(95,165));t.strokeStyle=`rgba(${r},${r},${r},${A(.15,.4)})`,t.lineWidth=A(.5,1.4);const i=A(0,e),s=A(0,e),l=A(0,Math.PI),c=A(3,14);t.beginPath(),t.moveTo(i,s),t.lineTo(i+Math.cos(l)*c,s+Math.sin(l)*c),t.stroke()}const a=new Nt(o);return a.wrapS=a.wrapT=zo,a.colorSpace=ya,a}const Ct='"SF Pro Rounded", ui-rounded, "Arial Rounded MT Bold", "Nunito", "Varela Round", system-ui, sans-serif';function He(e,o,t,a,n,r){e.beginPath(),e.moveTo(o+r,t),e.arcTo(o+a,t,o+a,t+n,r),e.arcTo(o+a,t+n,o,t+n,r),e.arcTo(o,t+n,o,t,r),e.arcTo(o,t,o+a,t,r),e.closePath()}function St(e,o,t,a,n,r,i=0){e.save(),e.font=`800 ${a}px ${Ct}`,e.textAlign="center",e.textBaseline="middle",e.fillStyle=n,e.fillText("boba bar",o,t),e.restore()}function In(e,o,t,a,n,r){for(let i=0;i<a;i++){const s=o+(i-(a-1)/2)*n*2.6;e.fillStyle=r,e.beginPath(),e.arc(s,t,n,0,Math.PI*2),e.fill(),e.fillStyle="rgba(255,255,255,0.55)",e.beginPath(),e.arc(s-n*.35,t-n*.35,n*.28,0,Math.PI*2),e.fill()}}function _t(e,o,t,a){const n=[[-.9,.15,.5],[-.4,-.2,.62],[.25,-.32,.7],[.85,.05,.52],[.2,.25,.55],[-.35,.3,.5]];e.beginPath();for(const[r,i,s]of n)e.moveTo(o+r*a+s*a,t+i*a),e.arc(o+r*a,t+i*a,s*a,0,Math.PI*2)}function An(e,o,t,a,n){e.save(),e.translate(o,t),e.rotate(n),e.strokeStyle="#4f7a2a",e.lineWidth=a*.09,e.lineCap="round",e.beginPath(),e.moveTo(-a*.42,a*.2),e.quadraticCurveTo(-a*.3,-a*.6,a*.12,-a*.95),e.stroke(),e.beginPath(),e.moveTo(a*.42,a*.28),e.quadraticCurveTo(a*.35,-a*.5,a*.12,-a*.95),e.stroke(),e.fillStyle="#5fa83a",e.beginPath(),e.ellipse(a*.38,-a*.95,a*.32,a*.14,-.4,0,Math.PI*2),e.fill();for(const[r,i]of[[-a*.45,a*.42],[a*.42,a*.5]]){const s=e.createRadialGradient(r-a*.12,i-a*.12,a*.05,r,i,a*.36);s.addColorStop(0,"#ff5a6e"),s.addColorStop(.6,"#e0182f"),s.addColorStop(1,"#b30c22"),e.fillStyle=s,e.beginPath(),e.arc(r,i,a*.34,0,Math.PI*2),e.fill(),e.fillStyle="rgba(255,255,255,0.7)",e.beginPath(),e.ellipse(r-a*.12,i-a*.12,a*.08,a*.05,-.6,0,Math.PI*2),e.fill()}e.restore()}function Di(e,o,t,a,n){e.save(),e.strokeStyle=n,e.fillStyle=n,e.lineWidth=a*.07,e.lineJoin="round",e.lineCap="round",e.beginPath(),e.moveTo(o-a*.42,t-a*.38),e.lineTo(o-a*.3,t+a*.55),e.lineTo(o+a*.3,t+a*.55),e.lineTo(o+a*.42,t-a*.38),e.closePath(),e.stroke(),e.beginPath(),e.moveTo(o-a*.5,t-a*.38),e.lineTo(o+a*.5,t-a*.38),e.stroke(),e.beginPath(),e.moveTo(o+a*.08,t-a*.38),e.lineTo(o+a*.24,t-a*.9),e.stroke();for(const[r,i]of[[-.14,.38],[.04,.42],[.18,.34],[-.05,.25],[.12,.2]])e.beginPath(),e.arc(o+r*a,t+i*a,a*.065,0,Math.PI*2),e.fill();e.restore()}function qi(e,o,t,a,n){for(let r=0;r<a;r++){const i=Oo()<.5?0:255;e.fillStyle=`rgba(${i},${i},${i},${A(.02,n)})`,e.fillRect(A(0,o),A(0,t),A(1,3),A(1,3))}}const Oi={gingham(e,o,t){e.fillStyle="#fffaf6",e.fillRect(0,0,o,t);const a=t/6.5;e.fillStyle="rgba(242, 128, 160, 0.42)";for(let i=0;i<o+a;i+=a*2)e.fillRect(i,0,a,t);for(let i=a*.25;i<t;i+=a*2)e.fillRect(0,i,o,a);e.fillStyle="rgba(255,255,255,0.22)";for(let i=a*.5;i<o;i+=a)e.fillRect(i,0,1.5,t);const n=t*1.55,r=t*.56;e.fillStyle="rgba(70,20,30,0.12)",He(e,o/2-n/2+4,t/2-r/2+6,n,r,r/2),e.fill(),e.fillStyle="#ffffff",He(e,o/2-n/2,t/2-r/2,n,r,r/2),e.fill(),e.strokeStyle="#ef7096",e.lineWidth=5,e.setLineDash([12,9]),He(e,o/2-n/2+12,t/2-r/2+12,n-24,r-24,r/2-12),e.stroke(),e.setLineDash([]),St(e,o/2,t/2-r*.06,r*.42,"#e04a77"),In(e,o/2,t/2+r*.27,5,r*.045,"#5a2e16")},clouds(e,o,t){const a=e.createLinearGradient(0,0,0,t);a.addColorStop(0,"#a9d8ff"),a.addColorStop(1,"#d4ecff"),e.fillStyle=a,e.fillRect(0,0,o,t),Be=777;const n=[];for(let r=0;r<13;r++)n.push([(r+A(.1,.6))*o/13,A(t*.22,t*.78),A(t*.13,t*.2)]);for(const[r,i,s]of n)Math.abs(r-o/2)<t*.95||(e.save(),e.fillStyle="#ffffff",_t(e,r,i,s),e.fill(),e.strokeStyle="#5d7fd6",e.lineWidth=t*.012,e.lineJoin="round",_t(e,r+3,i+2,s),e.stroke(),e.fillStyle="#5d7fd6",e.beginPath(),e.arc(r-s*.25,i+s*.02,s*.06,0,Math.PI*2),e.arc(r+s*.25,i+s*.02,s*.06,0,Math.PI*2),e.fill(),e.fillStyle="rgba(255,140,170,0.55)",e.beginPath(),e.arc(r-s*.48,i+s*.18,s*.09,0,Math.PI*2),e.arc(r+s*.48,i+s*.18,s*.09,0,Math.PI*2),e.fill(),e.restore());e.fillStyle="#ffffff";for(let r=0;r<70;r++){const i=A(0,o),s=A(0,t),l=A(2,6);Math.abs(i-o/2)<t*.9||(e.beginPath(),e.arc(i,s,l,0,Math.PI*2),e.fill())}e.fillStyle="#ffffff",_t(e,o/2,t*.52,t*.42),e.fill(),e.strokeStyle="#5d7fd6",e.lineWidth=t*.014,_t(e,o/2+4,t*.52+3,t*.42),e.stroke(),St(e,o/2,t*.53,t*.2,"#4c6fcf")},cherry(e,o,t){e.fillStyle="#fff3e4",e.fillRect(0,0,o,t),Be=31337,e.fillStyle="rgba(230, 60, 80, 0.16)";for(let i=0;i<o;i+=t/9)for(let s=i/(t/9)%2?t/18:0;s<t;s+=t/9)e.beginPath(),e.arc(i,s,t*.012,0,Math.PI*2),e.fill();const a=t*.5;for(let i=0;i<3;i++)for(let s=i%2*a*.5;s<o+a;s+=a){const l=s+A(-12,12),c=i*t*.38+t*.12+A(-8,8);Math.abs(l-o/2)<t*.85||An(e,l,c,t*.17,A(-.5,.5))}const n=t*1.4,r=t*.62;e.fillStyle="#e0233c",He(e,o/2-n/2,t/2-r/2,n,r,22),e.fill(),e.strokeStyle="#fff3e4",e.lineWidth=4,He(e,o/2-n/2+10,t/2-r/2+10,n-20,r-20,14),e.stroke(),St(e,o/2,t*.47,r*.36,"#fff3e4"),e.save(),e.font=`700 ${r*.12}px ${Ct}`,e.fillStyle="#ffd6dc",e.textAlign="center",e.fillText("FRESH  ·  FRUITY  ·  CHEWY",o/2,t*.7),e.restore()},kraft(e,o,t){e.fillStyle="#c4935d",e.fillRect(0,0,o,t),Be=2468;for(let c=0;c<9e3;c++){const h=Oo()<.55?`rgba(110,70,30,${A(.04,.14)})`:`rgba(240,210,170,${A(.04,.14)})`;e.strokeStyle=h,e.lineWidth=A(.6,1.6);const g=A(0,o),m=A(0,t),f=A(-.4,.4),v=A(4,22);e.beginPath(),e.moveTo(g,m),e.lineTo(g+Math.cos(f)*v,m+Math.sin(f)*v),e.stroke()}for(let c=0;c<900;c++)e.fillStyle=`rgba(60,35,15,${A(.15,.5)})`,e.fillRect(A(0,o),A(0,t),A(.8,2.4),A(.8,2.4));e.save(),e.font=`700 ${t*.07}px ${Ct}`,e.fillStyle="rgba(60,32,14,0.55)";const a="BROWN SUGAR  ·  FRESH MILK  ·  TAPIOCA  ·  ";for(let c=-100;c<o;c+=e.measureText(a).width)e.fillText(a,c,t*.12),e.fillText(a,c+90,t*.95);e.restore();const n=t*.36,r=o/2,i=t*.53;e.save(),e.translate(r,i),e.rotate(-.12),e.strokeStyle="#3d220f",e.fillStyle="#3d220f",e.lineWidth=t*.018,e.beginPath(),e.arc(0,0,n,0,Math.PI*2),e.stroke(),e.lineWidth=t*.008,e.beginPath(),e.arc(0,0,n*.68,0,Math.PI*2),e.stroke(),e.font=`800 ${t*.075}px ${Ct}`,e.textAlign="center",e.textBaseline="middle";const s="BOBA BAR  ★  HAND SHAKEN  ★  ",l=s.length;for(let c=0;c<l;c++)e.save(),e.rotate(c/l*Math.PI*2),e.translate(0,-n*.84),e.fillText(s[c],0,0),e.restore();Di(e,0,n*.02,n*.85,"#3d220f"),e.restore(),e.save(),e.globalCompositeOperation="destination-out";for(let c=0;c<700;c++){const h=A(0,Math.PI*2),g=A(0,n*1.1);e.fillStyle=`rgba(0,0,0,${A(.3,.9)})`,e.fillRect(r+Math.cos(h)*g,i+Math.sin(h)*g,A(1,4),A(1,3))}e.restore(),e.save(),e.globalCompositeOperation="destination-over",e.fillStyle="#c4935d",e.fillRect(0,0,o,t),e.restore()},stripe(e,o,t){const a=["#bfead6","#ffffff","#d9cdf6","#ffffff","#ffd6c2","#ffffff","#fff0b0","#ffffff","#ffd1df","#ffffff"],n=o/60;e.save();for(let s=-6;s<66;s++)e.fillStyle=a[(s%a.length+a.length)%a.length],e.beginPath(),e.moveTo(s*n,0),e.lineTo(s*n+n,0),e.lineTo(s*n+n-t*.35,t),e.lineTo(s*n-t*.35,t),e.closePath(),e.fill();e.restore();const r=t*1.35,i=t*.5;e.fillStyle="rgba(80,60,120,0.12)",He(e,o/2-r/2+4,t/2-i/2+6,r,i,i/2),e.fill(),e.fillStyle="#ffffff",He(e,o/2-r/2,t/2-i/2,r,i,i/2),e.fill(),St(e,o/2,t/2-i*.03,i*.46,"#7a62c9"),e.fillStyle="#ffffff",e.fillRect(0,0,o,t*.05),e.fillRect(0,t*.95,o,t*.05)}};function Bi(e,o,t){const a=document.createElement("canvas");a.width=o,a.height=t;const n=a.getContext("2d");return Oi[e](n,o,t),qi(n,o,t,Math.floor(o*t/300),.05),a}function Fi(e,o,t,a){const n=new Nt(Bi(e,o,t));return n.colorSpace=tt,n.anisotropy=a?Math.min(8,a.capabilities.getMaxAnisotropy()):4,n.wrapS=zo,n}function Ni(e,o,t=1024){const a=document.createElement("canvas");a.width=a.height=t;const n=a.getContext("2d"),r={gingham:["#fffaf6","#f2809f","#e04a77"],clouds:["#bfe1ff","#ffffff","#4c6fcf"],cherry:["#fff3e4","#e0233c","#e0233c"],kraft:["#f3e3cc","#7a4a24","#3d220f"],stripe:["#fdf6ff","#c9b8f2","#7a62c9"]},[i,s,l]=r[e]||r.gingham;if(n.fillStyle=i,n.fillRect(0,0,t,t),Be=5150,e==="cherry")for(let v=0;v<26;v++)An(n,A(0,t),A(0,t),t*.06,A(-.6,.6));else if(e==="clouds"){n.fillStyle="#ffffff";for(let v=0;v<16;v++)_t(n,A(0,t),A(0,t),t*A(.04,.07)),n.fill()}else if(e==="stripe"){const v=["#bfead6","#d9cdf6","#ffd6c2","#fff0b0","#ffd1df"];for(let p=0;p<24;p++)n.fillStyle=v[p%5],n.save(),n.translate(t/2,t/2),n.rotate(p/24*Math.PI*2),n.beginPath(),n.moveTo(0,0),n.arc(0,0,t,0,Math.PI/24),n.closePath(),n.fill(),n.restore()}else if(e==="kraft"){for(let v=0;v<40;v++)n.fillStyle=s,n.globalAlpha=.25,n.beginPath(),n.arc(A(0,t),A(0,t),t*A(.008,.02),0,Math.PI*2),n.fill();n.globalAlpha=1}else{const v=t/14;n.fillStyle="rgba(242, 128, 160, 0.38)";for(let p=0;p<t;p+=v*2)n.fillRect(p,0,v,t);for(let p=0;p<t;p+=v*2)n.fillRect(0,p,t,v)}const c=t*.27;n.fillStyle="#ffffff",n.beginPath(),n.arc(t/2,t/2,c,0,Math.PI*2),n.fill(),n.strokeStyle=l,n.lineWidth=t*.008,n.setLineDash([t*.02,t*.014]),n.beginPath(),n.arc(t/2,t/2,c*.9,0,Math.PI*2),n.stroke(),n.setLineDash([]),St(n,t/2,t/2-c*.12,c*.36,l),In(n,t/2,t/2+c*.32,5,c*.05,"#4a2612"),n.save(),n.translate(t/2,t/2),n.font=`800 ${t*.034}px ${Ct}`,n.fillStyle=l,n.textAlign="center",n.textBaseline="middle";const h="SHAKE ME  ·  POKE ME  ·  SIP ME  ·  ",g=2,m=h.length*g;for(let v=0;v<m;v++)n.save(),n.rotate(v/m*Math.PI*2),n.translate(0,-t*.43),n.fillText(h[v%h.length],0,0),n.restore();n.restore();const f=new Nt(a);return f.colorSpace=tt,f.anisotropy=o?Math.min(8,o.capabilities.getMaxAnisotropy()):4,f}/*! Boba Bar — Copyright (c) 2026 Techartist. MIT License.
 * Upstream a4bbb89dacb9a2ce4942df1815faadce17ca74a2.
 * Full license: /licenses/boba-bar-MIT.txt and THIRD_PARTY_NOTICES.md. */const Ge=()=>new B,N={uLqInv:{value:new Dt},uLqBottom:{value:.05},uLqLevel:{value:.05},uLqTilt:{value:new W},uLqR0:{value:.3},uLqK:{value:.1},uLqOn:{value:0},uLayerCol:{value:[Ge(),Ge(),Ge(),Ge()]},uLayerSig:{value:[40,40,40,40]},uLayerTop:{value:[0,0,0]},uLayerFe:{value:[.05,.04,.05]},uMix:{value:0},uSwirl:{value:0},uTime:{value:0},uCloudCol:{value:Ge()},uCloudAmt:{value:0},uCloudOrigin:{value:new W},uCloudAge:{value:0},uCloudSig:{value:60},uFoamBand:{value:0},uFoamCol:{value:Ge()},uBackCol:{value:Ge()},uKeyDir:{value:new B(-.5,.6,.62).normalize()}},je=`
vec3 bb_mod289(vec3 x){ return x - floor(x * (1.0 / 289.0)) * 289.0; }
vec4 bb_mod289(vec4 x){ return x - floor(x * (1.0 / 289.0)) * 289.0; }
vec4 bb_perm(vec4 x){ return bb_mod289(((x * 34.0) + 10.0) * x); }
vec4 bb_tis(vec4 r){ return 1.79284291400159 - 0.85373472095314 * r; }
float bb_snoise(vec3 v){
  const vec2 C = vec2(1.0/6.0, 1.0/3.0);
  const vec4 D = vec4(0.0, 0.5, 1.0, 2.0);
  vec3 i = floor(v + dot(v, C.yyy));
  vec3 x0 = v - i + dot(i, C.xxx);
  vec3 g = step(x0.yzx, x0.xyz);
  vec3 l = 1.0 - g;
  vec3 i1 = min(g.xyz, l.zxy);
  vec3 i2 = max(g.xyz, l.zxy);
  vec3 x1 = x0 - i1 + C.xxx;
  vec3 x2 = x0 - i2 + C.yyy;
  vec3 x3 = x0 - D.yyy;
  i = bb_mod289(i);
  vec4 p = bb_perm(bb_perm(bb_perm(i.z + vec4(0.0, i1.z, i2.z, 1.0)) + i.y + vec4(0.0, i1.y, i2.y, 1.0)) + i.x + vec4(0.0, i1.x, i2.x, 1.0));
  float n_ = 0.142857142857;
  vec3 ns = n_ * D.wyz - D.xzx;
  vec4 j = p - 49.0 * floor(p * ns.z * ns.z);
  vec4 x_ = floor(j * ns.z);
  vec4 y_ = floor(j - 7.0 * x_);
  vec4 x = x_ * ns.x + ns.yyyy;
  vec4 y = y_ * ns.x + ns.yyyy;
  vec4 h = 1.0 - abs(x) - abs(y);
  vec4 b0 = vec4(x.xy, y.xy);
  vec4 b1 = vec4(x.zw, y.zw);
  vec4 s0 = floor(b0) * 2.0 + 1.0;
  vec4 s1 = floor(b1) * 2.0 + 1.0;
  vec4 sh = -step(h, vec4(0.0));
  vec4 a0 = b0.xzyw + s0.xzyw * sh.xxyy;
  vec4 a1 = b1.xzyw + s1.xzyw * sh.zzww;
  vec3 p0 = vec3(a0.xy, h.x);
  vec3 p1 = vec3(a0.zw, h.y);
  vec3 p2 = vec3(a1.xy, h.z);
  vec3 p3 = vec3(a1.zw, h.w);
  vec4 norm = bb_tis(vec4(dot(p0,p0), dot(p1,p1), dot(p2,p2), dot(p3,p3)));
  p0 *= norm.x; p1 *= norm.y; p2 *= norm.z; p3 *= norm.w;
  vec4 m = max(0.5 - vec4(dot(x0,x0), dot(x1,x1), dot(x2,x2), dot(x3,x3)), 0.0);
  m = m * m;
  return 105.0 * dot(m * m, vec4(dot(p0,x0), dot(p1,x1), dot(p2,x2), dot(p3,x3)));
}
float bb_hash(float n){ return fract(sin(n * 127.1 + 311.7) * 43758.5453); }
`,Ut=`
uniform mat4 uLqInv;
uniform float uLqBottom, uLqLevel, uLqR0, uLqK, uLqOn;
uniform vec2 uLqTilt;
uniform vec3 uLayerCol[4];
uniform float uLayerSig[4];
uniform float uLayerTop[3];
uniform float uLayerFe[3];
uniform float uMix, uSwirl, uTime;
uniform vec3 uCloudCol, uBackCol, uKeyDir, uFoamCol;
uniform vec2 uCloudOrigin;
uniform float uCloudAmt, uCloudAge, uCloudSig, uFoamBand;

float bbTopY(vec2 xz){ return uLqLevel + dot(uLqTilt, xz); }
float bbR(float y){ return uLqR0 + uLqK * y; }

// distance along d (unit) from interior point p to the boundary of the liquid volume
float bbExit(vec3 p, vec3 d){
  float t = 1e3;
  float fp = p.y - bbTopY(p.xz);
  float fd = d.y - dot(uLqTilt, d.xz);
  if (fd > 1e-5) t = min(t, max(-fp / fd, 0.0));
  if (d.y < -1e-5) t = min(t, max((uLqBottom - p.y) / d.y, 0.0));
  float k = uLqK;
  float rp = uLqR0 + k * p.y;
  float A = d.x * d.x + d.z * d.z - k * k * d.y * d.y;
  float B = 2.0 * (p.x * d.x + p.z * d.z - k * rp * d.y);
  float C = p.x * p.x + p.z * p.z - rp * rp;
  if (abs(A) < 1e-6) A = 1e-6;
  float disc = B * B - 4.0 * A * C;
  if (disc > 0.0) {
    float s = sqrt(disc);
    float t1 = (-B - s) / (2.0 * A);
    float t2 = (-B + s) / (2.0 * A);
    float lo = min(t1, t2), hi = max(t1, t2);
    float tc = lo > 1e-4 ? lo : (hi > 1e-4 ? hi : 1e3);
    t = min(t, tc);
  }
  return t;
}

// albedo (scene-linear) + extinction at a point inside the drink
vec4 bbLayer(vec3 p){
  float h = p.y;
  float ang = atan(p.z, p.x);
  vec3 cq = vec3(cos(ang), h * 1.7, sin(ang));
  float sw = uSwirl;
  float n1 = bb_snoise(cq * 1.6 + vec3(0.0, -uTime * 0.07, uTime * 0.035));
  float n2 = bb_snoise(cq * 4.3 + vec3(uTime * 0.05, uTime * 0.02, -uTime * 0.04));
  float hh = h + n1 * (0.016 + 0.17 * sw) + n2 * (0.006 + 0.05 * sw)
           + sw * 0.11 * sin(ang * 2.0 + h * 10.0 - uTime * 4.0);
  vec3 col = uLayerCol[0];
  float sig = uLayerSig[0];
  for (int i = 1; i < 4; i++) {
    float fe = mix(uLayerFe[i - 1], 0.42, uMix);
    float f = smoothstep(uLayerTop[i - 1] - fe, uLayerTop[i - 1] + fe, hh);
    col = mix(col, uLayerCol[i], f);
    sig = mix(sig, uLayerSig[i], f);
  }
  if (uCloudAmt > 0.002) {
    // Follow the stream from impact, across the surface and down the wall.
    // Sample in cup space so the same curls appear on the surface and pearls.
    vec2 offset = p.xz - uCloudOrigin;
    float depth = max(0.0, bbTopY(p.xz) - h);
    float radius = length(offset);
    float age = uCloudAge;
    vec3 q = vec3(offset.x * 5.8, h * 3.5 + age * 1.05, offset.y * 5.8);
    float w = bb_snoise(q * 0.76 + vec3(0.0, -age * 0.22, 0.0));
    vec3 curl = q + vec3(w * 0.78, w * 0.42, -w * 0.64);
    float c = 0.7 * bb_snoise(curl) + 0.3 * bb_snoise(curl * 2.15 + w);
    float reach = age * 0.83 - radius * 0.55 - depth;
    float front = smoothstep(-0.06, 0.16, reach + (c * 0.32 + w * 0.14) * smoothstep(0.0, 0.55, age));
    float core = exp(-radius * radius / 0.022 - depth * 5.0);
    float folds = smoothstep(-0.36, 0.52, c + w * 0.18);
    float dens = max(core, front * (0.025 + 0.82 * folds * folds) * exp(-depth * 1.65)) * uCloudAmt;
    col = mix(col, uCloudCol, dens);
    sig = mix(sig, uCloudSig, dens);
  }
  if (uFoamBand > 0.002) {
    float fb = smoothstep(uLqLevel - 0.06, uLqLevel - 0.005, h + n2 * 0.012) * uFoamBand;
    col = mix(col, uFoamCol, fb);
    sig = mix(sig, 90.0, fb);
  }
  return vec4(col, sig);
}

vec3 bbShade(vec3 alb, vec3 pin, vec3 nIn){
  float wrap = dot(nIn, uKeyDir) * 0.5 + 0.5;
  float hN = clamp((pin.y - uLqBottom) / max(uLqLevel - uLqBottom, 0.05), 0.0, 1.0);
  float L = (0.60 + 0.46 * wrap) * (0.86 + 0.14 * hN);
  return alb * L;
}

vec3 bbEntryNormal(vec3 pin){
  if (abs(pin.y - bbTopY(pin.xz)) < 0.002) return vec3(0.0, 1.0, 0.0);
  vec2 r = normalize(pin.xz + 1e-6);
  return normalize(vec3(r.x, -uLqK, r.y));
}

vec3 bbTint(vec3 alb){
  float m = max(max(alb.r, alb.g), max(alb.b, 1e-4));
  return alb / m;
}

// colIn: shaded colour of an object at world position wp, as it would look in air.
vec3 bbLiquidApply(vec3 colIn, vec3 wp){
  if (uLqOn < 0.5) return colIn;
  vec3 p = (uLqInv * vec4(wp, 1.0)).xyz;
  float rp = bbR(p.y);
  if (p.y > bbTopY(p.xz) || p.y < uLqBottom - 0.02 || dot(p.xz, p.xz) > rp * rp) return colIn;
  vec3 c = (uLqInv * vec4(cameraPosition, 1.0)).xyz;
  vec3 d = normalize(c - p);
  float t = bbExit(p, d);
  vec3 pin = p + d * t;
  vec4 L = bbLayer(pin - d * min(t * 0.5, 0.02));
  float amt = 1.0 - exp(-L.w * t * 0.4);
  vec3 tinted = colIn * mix(vec3(1.0), bbTint(L.rgb), clamp(t * 5.0, 0.0, 1.0));
  return mix(tinted, bbShade(L.rgb, pin, bbEntryNormal(pin)), amt);
}
`;function Ee(e,o={}){const t=e.onBeforeCompile;e.onBeforeCompile=(n,r)=>{Object.assign(n.uniforms,N),n.vertexShader=n.vertexShader.replace("#include <common>",`#include <common>
varying vec3 vBBWorld;`).replace("#include <project_vertex>",`#include <project_vertex>
        vec4 bbWP = vec4(transformed, 1.0);
        #ifdef USE_BATCHING
          bbWP = batchingMatrix * bbWP;
        #endif
        #ifdef USE_INSTANCING
          bbWP = instanceMatrix * bbWP;
        #endif
        vBBWorld = (modelMatrix * bbWP).xyz;`),n.fragmentShader=n.fragmentShader.replace("#include <common>",`#include <common>
varying vec3 vBBWorld;
${je}
${Ut}`).replace("#include <opaque_fragment>",`outgoingLight = bbLiquidApply(outgoingLight, vBBWorld);
#include <opaque_fragment>`),o.patch&&o.patch(n),t&&t(n,r)};const a=o.key||"";return e.customProgramCacheKey=()=>"bbLiquid"+a,e}/*! Boba Bar — Copyright (c) 2026 Techartist. MIT License.
 * Upstream a4bbb89dacb9a2ce4942df1815faadce17ca74a2.
 * Full license: /licenses/boba-bar-MIT.txt and THIRD_PARTY_NOTICES.md. */const Yi=[{id:"clear",name:"Clear straw",color:"#ffffff"},{id:"pink",name:"Pastel pink straw",color:"#ff9fbd"},{id:"matcha",name:"Matcha green straw",color:"#8fcf86"},{id:"black",name:"Black straw",color:"#1a1a1c"}];/*! Boba Bar — Copyright (c) 2026 Techartist. MIT License.
 * Upstream a4bbb89dacb9a2ce4942df1815faadce17ca74a2.
 * Full license: /licenses/boba-bar-MIT.txt and THIRD_PARTY_NOTICES.md. */const E={H:1.6,rb:.3,rt:.455,wall:.007,floorIn:.048,sleeveY0:.6,sleeveY1:1.04,filmY:1.6+.0095,domeTop:1.6+.37,strawR:.06,strawL:2.3,strawTilt:.105,strawYaw:-.55},Tt=(E.rt-E.rb)/E.H,Dn=e=>e>.07&&e<.27?.0032*Math.pow(Math.sin((e-.07)/.2*Math.PI*4),2):0,gt=e=>E.rb+Tt*e+Dn(e),ft=e=>E.rb+Tt*e-E.wall+Dn(e),Rt=E.rb-E.wall-.004,jt=Tt;function Wi(){const e=[],o=(r,i)=>e.push(new W(Math.max(r,0),i));o(0,.03),o(.12,.028),o(.2,.021),o(.245,.011),o(.27,.003),o(.284,0),o(.296,.004);for(let r=.014;r<E.H-.012;r+=r>.05&&r<.3?.006:.04)o(gt(r),r);o(gt(E.H-.012),E.H-.012),o(gt(E.H-.012)-E.wall*.5,E.H-.006),o(ft(E.H-.012),E.H-.012);for(let r=E.H-.05;r>.075;r-=r>.05&&r<.3?.006:.04)o(ft(r),r);o(ft(.07),.07),o(ft(.06)-.008,.055),o(ft(.06)-.03,E.floorIn+.002),o(0,E.floorIn);const t=new Re(e,160,Math.PI,Math.PI*2),a=t.attributes.position,n=t.attributes.uv;for(let r=0;r<n.count;r++)n.setY(r,a.getY(r));return t}const Ui=`
  float bbStrip(float az, float el, float c, float w, float soft){
    float d = abs(mod(az - c + 3.14159265, 6.2831853) - 3.14159265);
    return smoothstep(w + soft, w, d) * smoothstep(-0.6, -0.3, el) * smoothstep(0.95, 0.72, el);
  }`;function qn(e,o,{glaze:t=!1,strips:a=1,edge:n=.8,direct:r=1}={}){e.onBeforeCompile=i=>{o&&Object.assign(i.uniforms,o),i.vertexShader=i.vertexShader.replace("#include <common>",`#include <common>
varying float vCupY;
varying vec3 vGW;`).replace("#include <begin_vertex>",`#include <begin_vertex>
vCupY = position.y;
vGW = (modelMatrix * vec4(transformed, 1.0)).xyz;`),i.fragmentShader=i.fragmentShader.replace("#include <common>",`#include <common>
varying float vCupY;
varying vec3 vGW;
${o?"uniform float uFill, uCold;":""}
${Ui}`),o&&(i.fragmentShader=i.fragmentShader.replace("#include <roughnessmap_fragment>",`#include <roughnessmap_fragment>
          float bbCond = smoothstep(uFill + 0.1, uFill - 0.04, vCupY) * smoothstep(0.0, 0.05, vCupY);
          float bbAmt = mix(0.06, 0.85, bbCond * uCold);`).replace("mapN.xy *= normalScale;","mapN.xy *= normalScale * bbAmt;")),t?i.fragmentShader=i.fragmentShader.replace("#include <opaque_fragment>",`
        outgoingLight -= reflectedLight.directSpecular * ${(1-r).toFixed(2)};
        {
          vec3 nW = normalize((vec4(normal, 0.0) * viewMatrix).xyz);
          vec3 vW = normalize(cameraPosition - vGW);
          vec3 R = reflect(-vW, nW);
          float ndv = clamp(abs(dot(nW, vW)), 0.0, 1.0);
          float F = 0.04 + 0.96 * pow(1.0 - ndv, 5.0);
          float az = atan(R.x, R.z);
          float hl = bbStrip(az, R.y, -1.05, 0.11, 0.05) * 15.0
                   + bbStrip(az, R.y, 1.95, 0.08, 0.05) * 11.0
                   + bbStrip(az, R.y, 0.72, 0.03, 0.02) * 7.0;
          outgoingLight += vec3(1.0, 0.99, 0.97) * hl * F * ${a.toFixed(2)};
          outgoingLight += vec3(0.92, 0.94, 0.97) * pow(1.0 - ndv, 3.0) * 0.1 * ${a.toFixed(2)};
        }
        #include <opaque_fragment>`):i.fragmentShader=i.fragmentShader.replace("#include <transmission_fragment>",`#include <transmission_fragment>
        float bbEdge = pow(1.0 - abs(dot(normal, normalize(vViewPosition))), 2.5);
        totalDiffuse = mix(totalDiffuse, totalDiffuse * vec3(0.78, 0.83, 0.88) + vec3(0.03, 0.035, 0.04), bbEdge * ${n.toFixed(2)});`)},e.customProgramCacheKey=()=>"cupShell"+(t?"G":"T")+(o?"U":"")+a+"_"+n+"_"+r}function wo(e,o,t=.5,a=1,n=1.2,r=1){const i=new ce({color:0,metalness:0,roughness:.03,ior:1.5,specularIntensity:1,envMapIntensity:n,normalMap:e,normalScale:new W(t,t),transparent:!0,blending:Ro,depthWrite:!1});return qn(i,o,{glaze:!0,strips:a,direct:r}),i}function xo(e,o,t=.5,a=.8){const n=new ce({color:16777215,metalness:0,roughness:0,transmission:1,thickness:.05,ior:1.5,specularIntensity:0,attenuationColor:new q("#eef6fb"),attenuationDistance:3,normalMap:e,normalScale:new W(t,t),depthWrite:!1});return qn(n,o,{edge:a}),n}function Hi(){const e=[],o=(m,f)=>e.push(new W(m,f)),t=E.H,a=E.rt;o(a+.02,t-.032),o(a+.024,t-.01),o(a+.023,t+.012),o(a+.014,t+.024),o(a-.01,t+.027),o(a-.028,t+.032);const n=a-.036,r=.335,i=t+.034;for(let m=1;m<=26;m++){const f=m/26,v=.075+(n-.075)*Math.pow(Math.cos(f*Math.PI/2),.78),p=i+r*Math.pow(Math.sin(f*Math.PI/2),1.25);o(v,p)}o(.072,i+r+.003),o(.07,i+r-.006);const s=.0055,l=[];for(let m=e.length-1;m>=0;m--){const f=e[Math.max(0,m-1)],v=e[Math.min(e.length-1,m+1)],p=v.x-f.x,y=v.y-f.y,d=Math.hypot(p,y)||1;l.push(new W(e[m].x-y/d*s,e[m].y+p/d*s))}const c=new Re(e.concat(l),128,Math.PI,Math.PI*2),h=c.attributes.position,g=c.attributes.uv;for(let m=0;m<g.count;m++)g.setY(m,h.getY(m));return c}function sn(e,o){const t=new Ft(e,e,o,40,24,!0);t.translate(0,o/2,0);const a=t.attributes.position;for(let n=0;n<a.count;n++){const r=a.getY(n),s=.085+a.getX(n)*1.15;r<.3&&a.setY(n,s+r/.3*(.3-s))}return t.computeVertexNormals(),t}function Gi(e,o,{showSleeve:t=!0}={}){const a=new Me;a.name="cupRig";const n=new Me;a.add(n);const r=Ii(512);r.repeat.set(3,1.1);const i={uFill:{value:1.3},uCold:{value:1}},s=Wi(),l=xo(r,i,.12),c=new O(s,l);c.renderOrder=0,n.add(c);const h=new wa(E.rt-E.wall*.5+.0035,.0125,20,200).rotateX(Math.PI/2).translate(0,E.H-.004,0),g=xo(null,null);g.thickness=.12;const m=new O(h,g);n.add(m);const f=new O(s,wo(r,i,.3));f.renderOrder=30,n.add(f);const v=new O(h,wo(null,null,.5,1.4));v.renderOrder=30,n.add(v);const p=new O(new Ft(E.rt+.05,E.rb+.05,E.H+.4,16).translate(0,(E.H+.4)/2,0),new At);p.visible=!1,n.add(p);const y=new Me;y.visible=t,n.add(y);const d=Ai();d.repeat.set(10,2);const x=2048,u=Math.round(2048*(E.sleeveY1-E.sleeveY0)/(2*Math.PI*gt((E.sleeveY0+E.sleeveY1)/2))),w={},b=T=>w[T]||(w[T]=Fi(T,x,u,e)),M={uMap2:{value:null},uWipe:{value:0}},S=new Ye({map:b("kraft"),roughness:.78,bumpMap:d,bumpScale:.5,envMapIntensity:.45});S.color.setScalar(.78),S.onBeforeCompile=T=>{Object.assign(T.uniforms,M),T.fragmentShader=T.fragmentShader.replace("#include <common>",`#include <common>
uniform sampler2D uMap2;
uniform float uWipe;`).replace("#include <map_fragment>",`
        vec4 sampledDiffuseColor = texture2D( map, vMapUv );
        if (uWipe > 0.0) {
          vec4 s2 = texture2D( uMap2, vMapUv );
          float edge = uWipe * 1.08 - 0.04;
          float m = smoothstep(edge + 0.004, edge - 0.004, vMapUv.x);
          sampledDiffuseColor = mix(sampledDiffuseColor, s2, m);
          sampledDiffuseColor.rgb *= 1.0 - 0.25 * exp(-pow((vMapUv.x - edge) / 0.01, 2.0)) * step(0.001, uWipe) * step(uWipe, 0.999);
        }
        diffuseColor *= sampledDiffuseColor;`)};const _=.0032,k=.0035,L=T=>E.rb+Tt*T+_,P=new Re([new W(L(E.sleeveY0)+k,E.sleeveY0),new W(L(E.sleeveY1)+k,E.sleeveY1)],160,Math.PI,Math.PI*2);y.add(new O(P,S));const z=new Ye({color:"#f3ead9",roughness:.9}),R=(T,G)=>new Re(G?[new W(L(T)+k,T),new W(L(T)-.001,T)]:[new W(L(T)-.001,T),new W(L(T)+k,T)],160,Math.PI,Math.PI*2);y.add(new O(R(E.sleeveY1,!0),z)),y.add(new O(R(E.sleeveY0,!1),z));let I="kraft";const C=new Me;n.add(C);const j={},D=T=>j[T]||(j[T]=Ni(T,e)),F={uDimple:{value:0},uPierce:{value:new W}},H=new ce({map:D("kraft"),roughness:.32,clearcoat:1,clearcoatRoughness:.035,specularIntensity:.6});H.onBeforeCompile=T=>{Object.assign(T.uniforms,F),T.vertexShader=T.vertexShader.replace("#include <common>",`#include <common>
uniform float uDimple;
uniform vec2 uPierce;`).replace("#include <begin_vertex>",`#include <begin_vertex>
        float bbR = length(position.xz - uPierce);
        transformed.y -= uDimple * exp(-bbR * bbR / 0.018);
        float bbE = length(position.xz) / ${(E.rt+.014).toFixed(4)};
        transformed.y -= smoothstep(0.93, 1.0, bbE) * 0.012;`)};const V=new Yt(E.rt+.014,128,0,Math.PI*2);{const re=E.rt+.014,Y=[],wt=[],rt=[];Y.push(0,0,0),wt.push(.5,.5);for(let J=1;J<=24;J++){const me=J/24*re;for(let st=0;st<128;st++){const lt=st/128*Math.PI*2;Y.push(Math.cos(lt)*me,0,-Math.sin(lt)*me),wt.push(.5+Math.cos(lt)*me/re*.5,.5+Math.sin(lt)*me/re*.5)}}for(let J=0;J<128;J++)rt.push(0,1+J,1+(J+1)%128);for(let J=1;J<24;J++)for(let me=0;me<128;me++){const st=1+(J-1)*128+me,lt=1+(J-1)*128+(me+1)%128,ua=1+J*128+me,tn=1+J*128+(me+1)%128;rt.push(st,ua,tn,st,tn,lt)}V.setIndex(rt),V.setAttribute("position",new fe(Y,3)),V.setAttribute("uv",new fe(wt,2)),V.deleteAttribute("normal"),V.computeVertexNormals()}const Z=new O(V,H);Z.position.y=E.filmY,C.add(Z);const ne=Hi(),Q=new Me,Le=new O(ne,xo(null,null,.5,.22));Le.material.thickness=.03,Le.renderOrder=0;const nt=new O(ne,wo(null,null,.5,.4,.05,0));nt.renderOrder=31,Q.add(Le,nt),C.add(Q);const ye={type:"film",y:0,on:!1},we=new Me;n.add(we);const aa=sn(E.strawR,E.strawL),ia=sn(E.strawR-.006,E.strawL),Ue={};for(const T of Yi)if(T.id==="clear")Ue.clear=[Ee(new ce({color:"#e9f1f6",roughness:.04,transmission:1,thickness:.06,ior:1.5,specularIntensity:1,envMapIntensity:1.6,side:xa}),{key:"strawC",patch(G){G.fragmentShader=G.fragmentShader.replace("#include <transmission_fragment>",`#include <transmission_fragment>
              float bbE = pow(1.0 - abs(dot(normal, normalize(vViewPosition))), 1.6);
              totalDiffuse = mix(totalDiffuse, totalDiffuse * vec3(0.55, 0.62, 0.68), bbE * 0.85);`)}}),Ee(new ce({color:"#ffffff",roughness:.05,transmission:1,thickness:.02,ior:1.45,specularIntensity:.6,side:zt}),{key:"strawCi"})];else{const G=new q(T.color);Ue[T.id]=[Ee(new ce({color:G,roughness:T.id==="black"?.12:.28,clearcoat:1,clearcoatRoughness:.06,sheen:T.id==="black"?0:.4,sheenColor:G,sheenRoughness:.5}),{key:"strawO"}),Ee(new ce({color:G.clone().multiplyScalar(.7),roughness:.4,side:zt}),{key:"strawOi"})]}const Ht=new O(aa,Ue.black[0]),po=new O(ia,Ue.black[1]);Ht.renderOrder=2,po.renderOrder=2;const Gt=new Me;Gt.add(Ht,po),we.add(Gt);const at={color:"black",lift:3,visible:!1},Kt=new B,Vt=T=>new B(0,T==="dome"?E.domeTop:E.filmY,0),mo=T=>(Vt(T).y-.065)/Math.cos(E.strawTilt),vo=matchMedia("(pointer: coarse)").matches||innerWidth<760?22:40,ra=new To(1,18,10,0,Math.PI*2,0,Math.PI/2),sa=new ce({color:16777215,roughness:0,transmission:1,thickness:.02,ior:1.33,specularIntensity:1,envMapIntensity:1.6}),it=new qt(ra,sa,vo);it.renderOrder=6,it.frustumCulled=!1,n.add(it);const Ko=[],Vo=(T,G)=>{const re=i.uFill.value;for(let Y=0;Y<20&&(T.a=Math.random()*Math.PI*2,T.y=.1+Math.random()*Math.max(.05,Math.min(re,E.H-.1)-.12),!(!y.visible||T.y<E.sleeveY0-.03||T.y>E.sleeveY1+.03));Y++);T.r=.007+Math.pow(Math.random(),2.2)*.016,T.v=0,T.wait=G?Math.random()*6:2+Math.random()*8,T.grow=G?1:0};for(let T=0;T<vo;T++){const G={};Vo(G,!0),Ko.push(G)}const $o=new Dt,Zo=new oo,Xo=new B,Qo=new B,Jo=new B,la=new B(0,1,0);let go=0;function ca(T,G){go+=((G?1:0)-go)*Math.min(1,T*1.5);for(let re=0;re<vo;re++){const Y=Ko[re];Y.grow=Math.min(1,Y.grow+T*.8),Y.wait>0?(Y.wait-=T,Y.r>.014&&(Y.r+=T*8e-4)):(Y.v=Math.min(.12+Y.r*4,Y.v+T*.25),Y.y-=Y.v*T,Math.random()<T*.6&&(Y.wait=Math.random()*1.2,Y.v=0));const wt=y.visible&&Y.y<E.sleeveY1+.02&&Y.y>E.sleeveY0-.02;(Y.y<.06||wt)&&Vo(Y,!1);const rt=gt(Y.y)+5e-4;Qo.set(Math.sin(Y.a)*rt,Y.y,Math.cos(Y.a)*rt),Jo.set(Math.sin(Y.a),-Tt,Math.cos(Y.a)).normalize(),Zo.setFromUnitVectors(la,Jo);const J=Y.r*Y.grow*go,me=Y.wait>0?1:1+Math.min(.5,Y.v*3);Xo.set(J,J*.42,J*me),$o.compose(Qo,Zo,Xo),it.setMatrixAt(re,$o)}it.instanceMatrix.needsUpdate=!0}const en={group:a,local:n,shell:c,glaze:f,rim:m,proxy:p,sleeve:y,lid:C,film:Z,dome:Q,strawRig:we,strawBody:Gt,drops:it,U:i,FU:F,lidState:ye,strawState:at,setFill(T){i.uFill.value=T},setSleeve(T){I=T,S.map=b(T),M.uWipe.value=0,S.needsUpdate=!1,H.map=D(T)},get sleeveId(){return I},beginSleeveWipe(T){M.uMap2.value=b(T),M.uWipe.value=1e-4},sleeveWipe(T){M.uWipe.value=Math.max(1e-4,T)},endSleeveWipe(T){I=T,S.map=b(T),M.uWipe.value=0,H.map=D(T)},preloadSleeves(T){for(const G of T)b(G),D(G)},setLidType(T){ye.type=T},setStrawColor(T){at.color=T,Ht.material=Ue[T][0],po.material=Ue[T][1],Ht.renderOrder=T==="clear"?4:2},strawDepth:mo,pierceFor:Vt,strawAxis:Kt,allStrawMaterials:()=>Object.values(Ue).flat(),update(T,{cold:G}){Z.visible=ye.on,Q.visible=ye.on,C.position.y=ye.y;const re=Vt(ye.type);we.position.copy(re),we.rotation.set(0,E.strawYaw,0),we.rotateZ(E.strawTilt),Gt.position.set(0,-mo(ye.type)+at.lift,0),we.visible=at.visible,Kt.set(0,1,0).applyQuaternion(we.quaternion),ca(T,G)},strawSegment(T,G){const re=Vt(ye.type),Y=-mo(ye.type)+at.lift;return T.copy(re).addScaledVector(Kt,Y+.05),G.copy(re).addScaledVector(Kt,Y+E.strawL),at.visible}};return en.setStrawColor("black"),en}const ln={slim:{diameter:9,wall:.18},wide:{diameter:E.strawR*200,wall:.6}},On={pink:"#f68da8",blue:"#79bdeb",white:"#f6f4f0"},Mo=.119,Ke=2.35,Ki=.078,Bn={dome:E.H+.42,film:E.filmY},Ie=.145;function Bo(e){return new Re(e.map(([o,t])=>new W(o,t)),112)}function cn({diameter:e,wall:o}){const t=e/200,a=t-o/100,n=[[t,0,1],[t,.14,1],[t,Ke-5e-4,1],[t-3e-4,Ke,1.1],[a+3e-4,Ke,1.05],[a,Ke-5e-4,.8],[a,Ke-.012,.5],[a,Ke-.048,.24],[a,Ke-.15,.09],[a,.14,.055],[a,0,.055],[t,0,.4]],r=Bo(n),i=r.attributes.position,s=new mt(new Float32Array(i.count*3),3);for(let l=0;l<i.count;l++){const c=n[l%n.length][2];s.setXYZ(l,c,c,c),i.getY(l)===0&&i.setY(l,(i.getX(l)+t)*.81)}return r.setAttribute("color",s),r}function Fo(e){const o=new B(Math.sin(Mo)*.92,Math.cos(Mo),Math.sin(Mo)*Math.sqrt(.15359999999999996)),t=new B(0,Bn[e],0),a=t.clone().addScaledVector(o,(Ki-t.y)/o.y);return{axis:o,entry:t,base:a}}function Vi(){const e=E.H,o=E.rt,t=Bn.dome,a=[[o+.056,e-.06],[o+.061,e-.058],[o+.061,e-.055],[o+.056,e-.052],[o+.052,e-.05,.003],[o+.049,e-.044,.006],[o+.038,e-.009,.006],[o+.037,e-.004,.003],[o+.038,e+.001],[o+.041,e+.005],[o+.041,e+.012],[o+.038,e+.017],[o+.034,e+.02],[o+.02,e+.021],[o+.016,e+.019],[o+.011,e+.02],[o+.006,e+.024],[o+.003,e+.03]],n=o+.003,r=Ie+.024,i=Math.acos(r/n);for(let m=1;m<=48;m++){const f=i*m/48;a.push([n*Math.cos(f),e+.03+.384*Math.sin(f)/Math.sin(i)])}a.push([Ie+.016,t-.003],[Ie+.01,t-.002],[Ie+.007,t],[Ie+.003,t],[Ie,t-.003],[Ie,t-.009]);const s=60,l=s*8,c=new Re(a.map(([m,f])=>new W(m,f)),l),h=c.attributes.position;for(let m=0;m<=l;m++){const f=2*Math.PI*m/l,v=(1-Math.cos(s*f))*.5;for(let p=0;p<a.length;p++){const[y,d,x]=a[p];if(!x)continue;const u=y-x*v;h.setXYZ(m*a.length+p,u*Math.sin(f),d,u*Math.cos(f))}}c.computeVertexNormals();const g=c.attributes.normal;for(let m=0;m<a.length;m++){const f=m+l*a.length,v=new B().fromBufferAttribute(g,m).add(new B().fromBufferAttribute(g,f)).normalize();for(const p of[m,f])g.setXYZ(p,v.x,v.y,v.z)}return c}function $i(){return new be({transparent:!0,depthWrite:!1,side:Bt,uniforms:{opening:{value:Ie}},vertexShader:`
      varying vec3 n,v; varying float radius;
      void main(){
        vec4 p=modelViewMatrix*vec4(position,1.);
        n=normalMatrix*normal; v=-p.xyz; radius=length(position.xz);
        gl_Position=projectionMatrix*p;
      }`,fragmentShader:`
      varying vec3 n,v; varying float radius;
      uniform float opening;
      void main(){
        vec3 N=normalize(n),V=normalize(v);
        vec3 R=reflect(-V,N);
        float edge=pow(1.-abs(dot(N,V)),3.);
        float a=atan(R.x,R.z);
        float strips=(1.-smoothstep(.085,.16,abs(a+1.05)))
          +.68*(1.-smoothstep(.012,.044,abs(a+1.34)))
          +.8*(1.-smoothstep(.03,.11,abs(a-1.95)))
          +.55*(1.-smoothstep(.01,.05,abs(a-.72)));
        float light=strips*(1.-smoothstep(.54,.98,abs(R.y)));
        float lip=1.-smoothstep(opening+.004,opening+.014,radius);
        float band=smoothstep(.458,.474,radius);
        float shine=.72*edge+.68*light+.42*lip;
        // Match the cup's clear white PET. Let the scene supply the colour.
        float alpha=min(.94,.06+.14*band+shine);
        if(!gl_FrontFacing) alpha*=.18+.46*max(lip,band);
        gl_FragColor=vec4(vec3(1.),alpha);
        #include <colorspace_fragment>
      }`})}function un(e){const o=E.H,t=E.rt;if(e==="film"){const n=new O(Bo([[t+.012,o-.004],[t+.012,o+.005],[t+.003,E.filmY],[t-.012,E.filmY],[.085,E.filmY],[.058,E.filmY-.001],[.035,E.filmY-.01]]),new ce({color:"#faf4e6",roughness:.38,clearcoat:.26,clearcoatRoughness:.25,transparent:!0,opacity:.84,side:Bt,depthWrite:!1}));return n.renderOrder=34,n}const a=new O(Vi(),$i());return a.renderOrder=34,a}function dn(e){const o=new Me,t={slim:cn(ln.slim),wide:cn(ln.wide)},a=new O(t.slim,Ee(new ce({vertexColors:!0,roughness:.36,clearcoat:.24,clearcoatRoughness:.22,ior:1.43,envMapIntensity:.63}),{key:"yoyo-satin-straw",patch:e.jam&&(c=>e.jam.patch(c,!1))}));a.renderOrder=2;const n=un("dome"),r=un("film");e.finish&&(n.material.fragmentShader=e.finish.dome);const i=r.geometry,s=Bo([[E.rt+.012,E.H-.004],[E.rt+.012,E.H+.005],[E.rt+.003,E.filmY],[E.rt-.012,E.filmY],[0,E.filmY]]);o.add(n,r,a),o.visible=!1,e.addTopping(o);function l({size:c="slim",color:h,lid:g}){if(o.visible=!!g,n.visible=g==="dome",r.visible=g==="film",a.visible=!!h&&!!g,r.geometry=a.visible?i:s,!a.visible)return;a.geometry=t[c],a.material.color.set(On[h]);const{axis:m,base:f}=Fo(g);a.position.copy(f),a.quaternion.setFromUnitVectors(new B(0,1,0),m)}return{set:l,tube:a}}function Zi(e,o,t,a,n,r){const i=_=>document.getElementById(_),s=document.querySelectorAll(".panel"),l=document.querySelector(".stage-bottom"),c=i("choose-lid"),h=i("lid-options"),g=i("straw-options"),m=h.querySelector('[data-lid="film"]'),f=Ao("./sounds/finish-v35.mp3",1);let v,p=null,y=!1,d=null;function x(_,k=!1){d=_,v.set({lid:p,color:_}),k||u(p==="film"?2:3),y=!0,g.hidden=!0,n(!0),r.prepare(v.tube,p)}function u(_){f.clear(),f.arm(),f.play({variant:_,rate:1,gain:1,interval:0})}window.addEventListener("pagehide",f.clear),window.addEventListener("blur",f.clear),document.addEventListener("visibilitychange",()=>{document.hidden&&f.clear()});function w(_){var k;for(const L of s)L.inert=_;l.hidden=_,(k=l.closest(".dock"))==null||k.classList.toggle("finishing",_),i("finish").hidden=!_,_&&a()}function b(){f.clear(),p=null,v.set({});const _=e.liquidCup,k=_.floor+o.height,L=t.surface(k,_);m.disabled=L.peak+(e.finish?qo(L.height):0)>_.height,h.hidden=!1,g.hidden=!0,(m.disabled?h.querySelector('[data-lid="dome"]'):m).focus({preventScroll:!0})}function M(){f.clear(),y&&(r.reset(),n(!1)),p=null,y=!1,v==null||v.set({}),l.hidden&&(w(!1),c.focus({preventScroll:!0}))}c.onclick=()=>{o.drink&&(f.arm(),v??(v=dn(e)),w(!0),b())},i("mix-more").onclick=M;for(const _ of h.querySelectorAll("[data-lid]"))_.onclick=()=>{p=_.dataset.lid,v.set({lid:p}),u(p==="film"?0:1),h.hidden=!0,g.hidden=!1,g.querySelector("[data-straw]").focus({preventScroll:!0})};for(const _ of g.querySelectorAll("[data-straw]")){const k=_.dataset.straw;_.style.setProperty("--tube",On[k]),_.onclick=()=>{!p||y||x(k)}}function S(){c.disabled!==!o.drink&&(c.disabled=!o.drink)}return{update:S,reset:M,get lid(){return p},get color(){return d},restore(_){v??(v=dn(e)),w(!0),p=_.lid,h.hidden=!0,x(_.color,!0)},get step(){return l.hidden?y?"enjoy":p?"straw":"lid":"mix"},get filmBlocked(){return m.disabled}}}const We=Object.freeze({floor:.15,height:17,rb:3.24,rt:4.69,limit:.8}),Fn=We.height-We.floor;(We.rt-We.rb)/Fn;function ro(e,o=We){const t=o.height-o.floor,a=(o.rt-o.rb)/t;e=Math.max(0,Math.min(t,e));const n=o.rb;return Math.PI*(n*n*e+n*a*e*e+a*a*e*e*e/3)}const Xi=ro(Fn);Xi*We.limit;function No(e,o=We){let t=0,a=o.height-o.floor;e=Math.max(0,Math.min(ro(a,o),e));for(let n=0;n<35;n++){const r=(t+a)/2;ro(r,o)<e?t=r:a=r}return(t+a)/2}function Qi(e=We){const o=ro(e.height-e.floor,e),t=o*e.limit;let a=0,n=0,r=0,i=0;const s=()=>a+r+n,l=()=>s()+i,c=()=>Math.min(t-l(),t-(e.jamReserve??0)-s());return{add(h,g){if(!Number.isFinite(g)||g<=0)return 0;const m=Math.min(g,Math.max(0,h==="jam"?t-l():c()));if(h==="tea")a+=m;else if(h==="milk")n+=m;else if(h==="juice")r+=m;else if(h==="jam")i+=m;else return 0;return m},reset(){a=n=r=i=0},limit:t,get tea(){return a},get milk(){return n},get juice(){return r},get jam(){return i},get base(){return a+r},get drink(){return s()},get total(){return l()},get full(){return l()>=t-1e-6},get drinkFull(){return c()<=1e-6},get milkRatio(){return s()?n/s():0},get height(){return No(l(),e)},get fraction(){return l()/o}}}const Ve=13/.7;function Ji(){let e=0,o=!1,t=0;function a(){return o||e>=Ve?!1:(o=!0,!0)}function n(){o=!1}function r(i){i>0&&(o&&(e=Math.min(Ve,e+i),e>=Ve-1e-8&&(e=Ve,n())),t=e===Ve?0:Math.max(0,Math.min(1,t+(o?i/.53:-i/.23))))}return{begin:a,stop:n,step:r,get remaining(){return 1-e/Ve},get elapsed(){return e},get held(){return o},get rise(){return t},get empty(){return e===Ve},level(i,s){return s.floor+No(i*this.remaining,s)}}}function er(e,o,t,a){const n=e.surface(t,a).height;return{get flavor(){return o.empty?null:e.flavor},surface(r,i){const s=e.surface(r,i),l=n*o.remaining,c=s.height?s.rise*l/s.height:0,h=r+l-c,g=i.rb+(i.rt-i.rb)*(Math.min(i.height,h)-i.floor)/(i.height-i.floor);return{...s,height:l,rise:c,shoulder:h,radius:g*s.coverage,peak:r+l}}}}function tr(e){const o=e.map(t=>t.r);return t=>{const a=Math.cbrt(t);e.forEach((n,r)=>n.r=o[r]*a)}}function or(e,o){const t=e.map(r=>({piece:r,origin:{...r.body.position},radius:r.radius})),a=r=>Math.hypot(r.x-o.x,r.z-o.z)-r.y*.62;t.sort((r,i)=>a(r.origin)-a(i.origin));const n=Math.min(1,Math.max(.05,3/t.length));return r=>{t.forEach(({piece:i,origin:s,radius:l},c)=>{const h=(1-n)*c/Math.max(1,t.length-1),g=Math.max(0,Math.min(1,(1-r-h)/n)),m=g*g*(3-2*g);for(const f of["x","y","z"])i.body.position[f]=s[f]+(o[f]-s[f])*m;i.radius=l*(1-m*m)})}}function nr({tube:e,lid:o,camera:t,button:a,sound:n,state:r,highlight:i}){var w,b;const s=Fo(o),l=s.entry.distanceTo(s.base);e.geometry.computeBoundingBox();const c=e.geometry.boundingBox.max.y,h=new B;function g(M,S,_){return h.set(0,M,0).applyMatrix4(e.matrixWorld).project(t),{x:(h.x+1)*S*.5,y:(1-h.y)*_*.5}}function m(){const{clientWidth:M,clientHeight:S}=a.parentElement,_=g(l,M,S),k=g(c,M,S),L=k.x-_.x,P=k.y-_.y;a.style.left=(_.x+k.x)*.5+"px",a.style.top=(_.y+k.y)*.5+"px",a.style.height=Math.hypot(L,P)+32+"px",a.style.transform="translate(-50%,-50%) rotate("+Math.atan2(-L,P)+"rad)"}let f=null,v=!1;function p(M){f!==null||!r.begin()||(f=M,a.setAttribute("aria-pressed","true"),M!=="key"&&a.setPointerCapture(M),n.play())}function y(){r.stop();const M=f;f=null,typeof M=="number"&&a.hasPointerCapture(M)&&a.releasePointerCapture(M),n.pause(),a.setAttribute("aria-pressed","false")}a.onpointerenter=M=>{v=M.pointerType!=="touch"},a.onpointerleave=()=>{v=!1},a.onpointerdown=M=>{M.button!==0||!M.isPrimary||(M.preventDefault(),p(M.pointerId))},a.onlostpointercapture=a.onpointercancel=a.onpointerup=M=>{f===M.pointerId&&y()},a.oncontextmenu=M=>M.preventDefault(),a.onkeydown=M=>{["Enter"," "].includes(M.key)&&(M.preventDefault(),M.repeat||p("key"))},a.onkeyup=M=>{f==="key"&&["Enter"," "].includes(M.key)&&y()},a.onblur=()=>{f==="key"&&y()};function d(){document.hidden&&y()}window.addEventListener("blur",y),window.addEventListener("pagehide",y),document.addEventListener("visibilitychange",d);const x=(b=(w=window.CSS)==null?void 0:w.supports)!=null&&b.call(w,"selector(:focus-visible)")?":focus-visible":":focus";function u(){r.empty&&f!==null&&y(),a.hidden||m(),i.value=!a.hidden&&!r.empty&&(v||r.held||a.matches(x))?1:0}return u.dispose=()=>{window.removeEventListener("blur",y),window.removeEventListener("pagehide",y),document.removeEventListener("visibilitychange",d),y(),i.value=0,a.onpointerenter=a.onpointerleave=a.onpointerdown=null,a.onlostpointercapture=a.onpointercancel=a.onpointerup=null,a.oncontextmenu=a.onkeydown=a.onkeyup=a.onblur=null},u}function ar(e,o){const t={value:0},a={value:0},n={value:0},r=e.material,i=r.onBeforeCompile;r.customProgramCacheKey=()=>"yoyo-sip-v26",r.onBeforeCompile=(h,g)=>{i(h,g),Object.assign(h.uniforms,{sipGlow:t,sipTime:a,sipFront:n,sipTint:{value:o}}),h.vertexShader=h.vertexShader.replace("#include <common>",`
      #include <common>
      varying vec3 sipPos;
    `).replace("#include <begin_vertex>",`
      #include <begin_vertex>
      sipPos=position;
    `),h.fragmentShader=h.fragmentShader.replace("#include <common>",`
      #include <common>
      varying vec3 sipPos;
      uniform float sipGlow,sipTime,sipFront;
      uniform vec3 sipTint;
    `).replace("outgoingLight = bbLiquidApply(outgoingLight, vBBWorld);",`
      float facing=clamp(abs(dot(normal,normalize(vViewPosition))),0.,1.);
      float window=smoothstep(.53,.77,facing);
      float meniscus=sipFront-.022*(1.-facing);
      float filled=1.-smoothstep(meniscus-.012,meniscus,sipPos.y);
      float distanceUp=sipPos.y-sipTime*1.53;
      float wave=.5+.5*sin(14.*distanceUp+sin(8.*distanceUp)+normal.x*.6);
      float cell=floor(distanceUp*3.6);
      float seed=fract(sin(cell*17.37+3.4)*413.136);
      vec2 offset=vec2(normal.x-.65*seed+.34,4.2*(fract(distanceUp*3.6)-.32-.3*seed));
      float bubble=length(offset);
      float glint=(1.-smoothstep(.06,.2+.18*seed,bubble))*.55;
      float edge=1.-smoothstep(.0,.024,abs(sipPos.y-meniscus+.014));
      vec3 tea=mix(sipTint*(.44+.38*wave),vec3(1.,.87,.69),glint+.35*edge);
      outgoingLight=mix(outgoingLight,tea,filled*window*.93);
      outgoingLight+=sipGlow*(.035+.14*pow(1.-facing,2.));
      outgoingLight = bbLiquidApply(outgoingLight, vBBWorld);
    `)},e.geometry.computeBoundingBox();const s=e.geometry.boundingBox.max.y,l=new B(0,1,0).applyQuaternion(e.quaternion),c=new O(new Yt(.0431,48).rotateX(-Math.PI/2),new Ye({color:o,roughness:.22}));return e.add(c),{highlight:t,update(h,g){const m=Math.max(0,(g/10-e.position.y)/l.y);n.value=h.rise?m+(s+.022-m)*h.rise:-1,a.value=h.elapsed,c.visible=n.value>s-.19,c.position.y=Math.min(s-.014,n.value)}}}function ir(e,o,t){const a=uo("./sounds/sip-v29.mp3");a.preload="auto";let n=!1,r=0;function i(){a.pause(),n&&(a.currentTime=r),n=!1}function s(h){(h==null?void 0:h.name)!=="AbortError"&&(i(),t.textContent=(h==null?void 0:h.name)==="NotAllowedError"?"音效播放受限":"音效加载失败")}function l(h=!1){n&&i(),a.error&&a.load(),t.textContent="",n=h,h&&(r=a.currentTime,a.currentTime=0),a.loop=!h,a.play().catch(s)}a.onended=()=>{n&&i()},a.onerror=s;function c(){i(),a.currentTime=0,t.textContent=""}return{play:l,pause:i,reset:c}}function rr(e,o,t,a){const n=w=>document.getElementById(w),r=n("sip-tools"),i=n("drink"),s=n("straw"),l=n("again");let c,h,g,m,f,v,p,y;function d(w,b){var M;h||(h=ar(w,t.color),(M=t.finish)==null||M.straw(w)),c??(c=ir(null,null,n("sound-error"))),g=Ji(),h.update(g,o.floor),r.hidden=i.hidden=!1,i.onclick=()=>{c.pause(),i.hidden=!0,s.hidden=!1,f=Fo(b).base.multiplyScalar(10),f.y+=.4,m=nr({tube:w,lid:b,camera:e,button:s,sound:c,state:g,highlight:h.highlight}),s.focus({preventScroll:!0})},i.focus({preventScroll:!0})}l&&(l.onclick=()=>n("reset").click());function x(){m==null||m.dispose(),c.reset(),r.hidden=s.hidden=!0,l&&(l.hidden=!0),g=m=v=p=y=null}function u(w,b,M){if(!m)return;if(!v){if(!g.held)return;v=er(a,g,t.state.height+o.floor,o),p=or(b??[],f),y=tr(M??[])}const S=g.remaining;return g.step(w),g.remaining!==S&&(p(g.remaining),y(g.remaining),g.empty&&(s.hidden=!0),g.empty&&l&&(l.hidden=!1,l.focus({preventScroll:!0}))),g}return{prepare:d,reset:x,step:u,get foam(){return v??a},get drinking(){return!!m},get remaining(){return(g==null?void 0:g.remaining)??1},get empty(){return!!(g!=null&&g.empty)},updateFlow(w){m&&h.update(g,w)},place(){m==null||m()}}}function sr(e=[{antialias:!0},{antialias:!1}],o=t=>new Ma(t)){let t;for(const a of e)try{return o(a)}catch(n){t=n}throw t}function lr(e,o,t,a=6e3){const n=o.textContent;let r;e.addEventListener("webglcontextlost",i=>{i.preventDefault(),clearTimeout(r),o.textContent="3D 画面中断，正在恢复…",o.hidden=!1,r=setTimeout(()=>{o.textContent=n},a)}),e.addEventListener("webglcontextrestored",()=>{t(),clearTimeout(r),o.textContent=n,o.hidden=!0})}const cr=`          // Keep the broad window and low bounce, without a uniform warm veil.
          vec3 sky=normalize(vec3(-.85,.48,.32));
          float daylight=smoothstep(.46,1.,dot(R,sky));
          float bounce=smoothstep(.48,1.,dot(R,normalize(vec3(.8,-.54,-.35))));
          float low=1.-smoothstep(.0,1.45,vCupY);
          float reflection=.022+1.45*daylight*(1.-.65*low)
             +.49*bounce*(.3+.7*low);
          outgoingLight=vec3(.75,.94,1.23)*reflection*F;
`,ur=`
varying vec3 n,v;
varying float radius;
uniform float opening;
void main(){
  vec3 N=normalize(n), V=normalize(v), R=reflect(-V,N);
  float facing=abs(dot(N,V));
  float grazing=pow(1.-clamp(facing,0.,1.),2.5);
  float band=smoothstep(.458,.472,radius);
  float hole=1.-smoothstep(opening+.003,opening+.013,radius);
  float rim=max(band,hole);
  // Soft sky above a darker horizon, with a broad pane to the left.
  float sky=smoothstep(-.15,.55,R.y);
  float pane=smoothstep(.79,.94,dot(R,normalize(vec3(-.87,.52,.17))));
  float glint=smoothstep(.965,.992,dot(R,normalize(vec3(-.87,.45,-.23))));
  float side=smoothstep(.89,.997,dot(R,normalize(vec3(.98,.24,-.52))));
  float arc=smoothstep(.92,.995,dot(R,normalize(vec3(-.96,.25,-.45))));
  float sill=smoothstep(.10,.17,R.y)*(1.-smoothstep(.66,.79,R.y));
  float spec=clamp(.34*pane*sill+.74*glint+.38*side+.45*arc,0.,1.);
  float horizon=exp(-abs(R.y+.13)*7.);
  float shade=.019+.27*grazing+.055*horizon+rim*(.11+.19*(1.-sky));
  float shine=spec+.06*sky+.33*rim*sky+.37*(1.-smoothstep(.0,.055,facing));
  vec3 tint=mix(vec3(.12,.086,.058),vec3(1.),smoothstep(.015,.36,shine));
  float alpha=clamp(shade+shine*.68,0.,.94);
  const float clarity=.48;
  // Only reduce the dark contribution on the dome. Preserve the V4 window,
  // edge reflections, pressed ribs and opening, including their original alpha.
  float mask=(1.-smoothstep(.02,.25,shine))*(1.-rim)*smoothstep(.04,.42,facing);
  alpha*=1.-clarity*mask;
  if(!gl_FrontFacing)alpha*=.17+.26*rim;
  gl_FragColor=vec4(tint,alpha);
  #include <colorspace_fragment>
}
`,fn=`// pin is the front intersection in cup coordinates, t the path through tea.
if (uMatcha > 0.) {
  float h = clamp((pin.y-uLqBottom)/(uLqLevel-uLqBottom),0.,1.);
  vec2 n = normalize(pin.xz);
  float chord = bbExit(pin-d*.002,-d)+.002;
  float depth = chord / (2.*bbR(pin.y));
  float key = max(0.,dot(n,vec2(-.84,.54)));
  float scatter = exp(-depth*3.8);
  float occlusion = 1.-.36*exp(-(1.-h)*29.)-.34*exp(-h*35.);
  float light = (.43+.99*key+.32*scatter+.15*h)*occlusion;
  vec3 tea = L.rgb * vec3(.97,1.01,.88);

  float cloud = bb_snoise(pin*vec3(6.,3.,5.));
  tea *= 1.+.035*cloud+.013*bb_snoise(pin*34.);
  {
    // Backtrace several depths through a rising plume and two sheared eddies.
    float cream=0., dense=0., veins=0.;
    for(int j=0;j<4;j++){
      float z=float(j);
      vec3 p=pin-d*(z*.015);
      vec2 uv=vec2(p.x/bbR(p.y),h*3.25);
      vec3 q=vec3(uv*vec2(1.45,.83),p.z*4.);
      float slow=bb_snoise(q+vec3(.8,1.,.2));
      float fine=bb_snoise(q*2.45+slow*.48);
      uv+=vec2(.11*slow+.035*fine,.12*fine+.09*slow);
      vec2 v=uv-vec2(-.31,1.46);
      float a=1.30*exp(-dot(v,v)*5.);
      uv+=mat2(cos(a)-1.,sin(a),-sin(a),cos(a)-1.)*v;
      v=uv-vec2(.43,1.06);
      a=-1.65*exp(-dot(v,v)*3.8);
      uv+=mat2(cos(a)-1.,sin(a),-sin(a),cos(a)-1.)*v;
      float y=uv.y/3.25;
      float x=uv.x+.13*sin(uv.y*3.4+.7)+.06*slow;
      float wisps=exp(-abs(x+.16+.11*sin(y*8.))*17.);
      float side=exp(-abs(x-.52+.22*sin(y*6.))*7.);
      float fold=exp(-abs(x-.24+.18*sin(y*7.))*15.);
      float base=smoothstep(.09,.36,y);
      float right=(side*.42+fold*.20)*base*(1.-smoothstep(.28,.91,y));
      float tendril=exp(-abs(x+.73-.08*sin(y*12.)+.035*fine)*22.)*smoothstep(.51,.72,y)*(1.-smoothstep(.77,.98,y));
      float lace=exp(-abs(x-.28-.15*slow)*11.)*smoothstep(.42,.74,y)*(1.-smoothstep(.73,.99,y));
      float wt=exp(-z*.75)*.555;
      cream+=wt*(.12*tendril+.14*lace+right+wisps*.19*base*(1.-smoothstep(.4,.77,y)));
      {
        // Draw the milk up along the wall. The fold carries darker tea
        // between two lighter sheets, with a different width at each height.
        float axis=uv.x+.52+.095*sin(8.*y+.5)+.065*slow;
        float bend=axis+.09*sin(13.*y+fine*.5);
        float lobe=exp(-pow(abs(y-.415)*5.4,2.));
        float spread=.069+.185*lobe;
        float veil=exp(-pow(abs(bend)/spread,2.));
        float edge=exp(-abs(axis-.18+.08*sin(y*10.))*16.);
        float channel=exp(-abs(axis+.04+.07*cos(y*11.))*18.);
        float tail=exp(-abs(x+.68+.11*sin(y*7.))*11.);
        float green=exp(-abs(x+.09-.15*slow)*4.4);
        float ribbon=exp(-abs(axis-.115+.08*sin(y*10.))*24.);
        float curved=x-.43+.22*sin(y*6.);
        float ridge=exp(-abs(curved+.10)*12.);
        float paleSide=exp(-abs(curved-.08)*5.8);
        float mask=smoothstep(.105,.29,y)*(1.-smoothstep(.58,.98,y));
        float sheets=(.49*veil*(1.-.72*channel)+.20*edge+.21*tail)*mask;
        cream+=wt*(sheets+mask*(.055*exp(-abs(x-.1)*2.)+.19*paleSide));
        veins+=wt*mask*(.57*green+.61*channel+.30*ribbon+.42*ridge+.17*(slow+.25*fine));
      }
      dense+=wt*(1.-smoothstep(.02,.32,mix(y,h,.52)+.045*slow));
    }
    tea=mix(tea,vec3(.026,.072,.006),.11+.86*dense);
    // Keep pigment in the intermediate mixtures. Only the milk-rich
    // core reaches pale pistachio, even on the brighter side of the cup.
    float m=clamp(cream*1.58,0.,1.);
    tea=mix(tea,vec3(.066,.115,.015),clamp(veins,0.,.65));
    vec3 mid=vec3(.304,.417,.087);
    vec3 pale=vec3(.49,.592,.198);
    vec3 rich=vec3(.80,.86,.48);
    vec3 blend=mix(mid,pale,smoothstep(.16,.65,m));
    blend=mix(blend,rich,smoothstep(.60,1.,m));
    tea=mix(tea,blend,1.-exp(-m*5.));

    tea*=1.-vec3(.38,.29,.56)*clamp(veins,0.,.82);
    tea*=1.+.016*bb_snoise(pin*94.);
  }
  vec3 diffuse = tea*light;
  diffuse += vec3(.16,.16,.075)*scatter*(.45+key);
  col = mix(col,mix(back,diffuse,amt),uMatcha);
}
`;function dr(e){const{points:o,segments:t}=e.parameters,a=o.length-1,n=e.index,r=n.array.slice();let i=0;for(let s=a-1;s>=0;s--)for(let l=0;l<t;l++){const c=6*(l*a+s);for(let h=0;h<6;h++)n.array[i++]=r[c+h]}n.needsUpdate=!0}const fr=`uniform float uSurface,uBottom;
varying vec3 p;
void main(){
  vec2 radial=normalize(p.xz+vec2(.000001));
  vec3 ring=vec3(radial.x,0.,radial.y);
  float ripple=.028*bb_snoise(ring*1.62+2.)+.012*bb_snoise(ring*3.9+.51)+.003*bb_snoise(ring*8.);
  float d=p.y-uSurface-ripple*smoothstep(.0,.09,uSurface-uBottom);
  float contact=1.-smoothstep(-.007,.008,d);
  float left=dot(radial,vec2(-.84,.54));
  float key=smoothstep(-.86,1.,left);
  float mass=bb_snoise(p*vec3(4.6,5.3,4.6)+.24);
  float fold=bb_snoise(p*vec3(10.,14.,10.)+.36*mass);
  float grain=bb_snoise(p*59.);
  float lip=exp(-abs(d+.012)*95.);
  float foot=exp(-abs(p.y-.044)*53.);
  vec3 deep=vec3(.89,.245,.003);
  vec3 sun=vec3(1.,.532,.016);
  float hue=clamp(.18+.55*key+.23*mass+.10*fold,0.,1.);
  vec3 puree=mix(deep,sun,hue);
  puree*=.97+.047*mass+.029*fold+.016*grain-.145*foot-.038*lip;
  puree+=vec3(.055,.045,.008)*key*lip;
  puree=mix(puree,vec3(1.,.66,.165),.09*smoothstep(-.036,.0,d));
  float opacity=contact*smoothstep(uBottom,uBottom+.003,p.y);
  if(opacity<.001) discard;
  gl_FragColor=vec4(puree,opacity);
  #include <colorspace_fragment>
}
`;function hr(e){const o=N.uLqBottom.value,t=.75,a=[];for(let s=0;s<=60;s++){const l=o+(t+.09-o)*s/60;a.push(new W(Rt+jt*l,l))}const n=new be({uniforms:{uSurface:{value:t},uBottom:{value:o}},transparent:!0,depthWrite:!0,toneMapped:!1,vertexShader:`varying vec3 p;
    void main(){p=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}`,fragmentShader:je+fr}),r=new O(new Re(a,192),n);r.renderOrder=28,r.visible=!1,e.parent.add(r);const i=new O(new Yt(1,96).rotateX(-Math.PI/2),new At({color:"#ffb523",toneMapped:!1}));return i.visible=!1,e.parent.add(i),(s,l)=>{if(r.visible=s>o*10+.005,i.visible=r.visible&&l-s<.02,!r.visible)return;const c=s/10;n.uniforms.uSurface.value=c,i.position.y=c+.001,i.scale.setScalar(Rt+jt*c)}}const pr=`
  // Retain the white straw and its open bore. A soft shadow follows the dome.
  float sideLight=exp(-pow(abs(normal.x+.55)*5.5,2.));
  float edgeSoft=smoothstep(.45,.95,abs(normal.x));
  float lipOcclusion=exp(-abs(sipPos.y-1.955)*48.);
  outgoingLight*=.68-.38*edgeSoft-.14*normal.x-.22*lipOcclusion;
  outgoingLight+=vec3(.93,.95,1.)*(sideLight*.80+.25*smoothstep(.88,.97,abs(normal.x)));
`;function So(e,o,t){const a=e.onBeforeCompile.bind(e),n=e.customProgramCacheKey();e.customProgramCacheKey=()=>n+"-"+o,e.onBeforeCompile=(r,i)=>{a(r,i),t(r)},e.needsUpdate=!0}function mr(e,o){const t={value:0};let a;e.traverse(i=>{var c;const s=i.material;if(!s)return;const l=s.customProgramCacheKey();l.startsWith("cupShellG")&&So(s,"daylight",h=>{const g=h.fragmentShader,m=g.indexOf("float az = atan(R.x");h.fragmentShader=g.slice(0,m)+cr+g.slice(g.indexOf("}",m))}),l.startsWith("cupShellTU")&&(a=i,dr(a.geometry),So(s,"pet",h=>{h.uniforms.uPhotoFade=o,h.fragmentShader=`uniform float uPhotoFade;
`+h.fragmentShader.replace("#include <tonemapping_fragment>",`
            #ifdef TONE_MAPPING
              float emptyCup=1.-smoothstep(.065,.11,uFill);
              float clearWall=max(emptyCup,smoothstep(uFill,uFill+.035,vCupY));
              gl_FragColor.rgb=mix(toneMapping(gl_FragColor.rgb),gl_FragColor.rgb,uPhotoFade*clearWall);
            #endif`).replace("#include <opaque_fragment>",`
          float side=1.-abs(dot(normal,normalize(vViewPosition)));
          float heel=1.-smoothstep(.01,.082,vCupY);
          outgoingLight*=1.-.24*side*side-.19*heel;
          outgoingLight+=vec3(.095,.082,.065)*exp(-abs(vCupY-.024)*140.);
          #include <opaque_fragment>`)})),(c=s.fragmentShader)!=null&&c.includes("vec3 col = mix(back, bbShade(L.rgb, pin, bbEntryNormal(pin)), amt);")&&(s.uniforms.uMatcha=t,s.fragmentShader=`uniform float uMatcha;
`+s.fragmentShader.replace("gl_FragColor = vec4(col, 1.0);",fn+`
gl_FragColor = vec4(col, 1.0);`))});const n=vr(a),r=hr(a);return{dome:ur,puree:r,update(i,s){t.value=i,n.material.uniforms.cold.value=de.smoothstep(s,1,6),n.visible=s>1},straw(i){So(i.material,"satin",s=>{s.uniforms.uMatcha=t;const l="outgoingLight = bbLiquidApply(outgoingLight, vBBWorld);";s.fragmentShader=`uniform float uMatcha;
`+s.fragmentShader.replace(l,pr+l).replace("return mix(tinted, bbShade(L.rgb, pin, bbEntryNormal(pin)), amt);","vec3 back=tinted; vec3 col=mix(tinted,bbShade(L.rgb,pin,bbEntryNormal(pin)),amt);"+fn+"return col;")})}}}function vr(e){const o=new O(e.geometry,new be({transparent:!0,depthWrite:!1,uniforms:{cold:{value:0}},vertexShader:`
     varying vec3 p;
     void main(){
       p=position;
       gl_Position=projectionMatrix*modelViewMatrix*vec4(position+normal*.0007,1.);
     }`,fragmentShader:`
     varying vec3 p;
     uniform float cold;
     vec3 hash3(vec2 cell){
       vec3 u=fract(vec3(cell.xyx)*vec3(.1031,.1030,.0973));
       u+=dot(u,u.yxz+33.33);
       return fract((u.xxy+u.yzz)*u.zyx);
     }
     vec2 bead(vec2 uv,float freq,float density){
       vec2 tile=uv*freq;
       vec3 seed=hash3(floor(tile));
       if(seed.z>density)return vec2(0.);
       float r=.075+.14*pow(seed.z/density,3.);
       vec2 q=(fract(tile)-.5-(seed.xy-.5)*(.95-2.*r))/r;
       q.y*=.98-.19*seed.x;
       q.x+=.08*q.y*q.y*(seed.y-.5);
       float l=length(q),aa=clamp(fwidth(l),.045,.58);
       float cover=1.-smoothstep(1.-aa,1.+aa,l);
       float glint=1.-smoothstep(.09,.34+aa*.55,length(q-vec2(-.36,.43)));
       float lens=exp(-dot(q-vec2(.21,-.52),q-vec2(.21,-.52))*6.);
       float dark=.06+.29*smoothstep(.38,1.,l)+.16*max(0.,q.y);
       return cover*vec2(min(1.,glint+.63*lens),dark);
     }
     void main(){
       vec2 uv=vec2(atan(p.x,p.z)*.39,p.y);
       float patchiness=sin(uv.x*22.+uv.y*8.)*sin(uv.y*15.-uv.x*4.);
       vec2 b=bead(uv+1.72,8.5,.26)+bead(uv+3.23,17.,.30+.16*patchiness)
             +.63*bead(uv,37.,.16+.11*patchiness);
       float fade=smoothstep(.055,.15,p.y)*(1.-smoothstep(1.28,1.52,p.y));
       float a=clamp(b.x+b.y*(1.-b.x),0.,1.);
       gl_FragColor=vec4(mix(vec3(.06,.047,.022),vec3(1.),clamp(b.x/max(a,.001),0.,1.)),a*fade*.81*cold);
       #include <colorspace_fragment>
     }`}));return o.renderOrder=35,e.parent.add(o),o}const Xt=new URL(""+new URL("frogs-B1S7D5gb.png",import.meta.url).href,import.meta.url),gr=new URL(""+new URL("puppy-_UEMfF9I.svg",import.meta.url).href,import.meta.url),br=new URL(""+new URL("kitty-CU4kjhO2.svg",import.meta.url).href,import.meta.url),yr=[{id:"puppy",name:"奶油小狗",file:gr,lining:"#fff1c9",core:"#d19656"},{id:"kitty",name:"蓝莓小猫",file:br,lining:"#eaf2ff",core:"#8397c4"},{id:"lounge",name:"奶蛙 · 悠哉",file:Xt,box:[23,108,509,324],path:`
    M26 375Q24 348 67 354Q81 355 94 333L135 291Q144 267 168 241C189 217 168 113 293 111
    Q381 109 402 177Q404 188 417 188C477 184 515 237 510 277Q524 288 509 311
    C504 320 538 359 526 388Q513 431 430 412L408 420Q296 434 176 420L104 409
    Q50 429 34 416Q24 405 35 393Q26 388 26 375Z
    M234 201C241 148 352 143 355 197Q354 205 343 198Q295 170 234 201Z`},{id:"blank",name:"奶蛙 · 放空",file:Xt,box:[579,107,515,326],path:`
    M581 320C582 270 632 229 670 215C702 219 682 195 712 154C754 88 889 96 914 173
    C924 200 919 218 939 236Q967 256 1003 306L1015 283C1029 258 1065 271 1057 310
    C1075 303 1095 315 1089 332C1069 395 1080 413 982 415L936 422
    Q820 434 711 422C630 423 581 393 581 320Z
    M748 206C749 144 874 141 872 199Q811 170 748 206Z`},{id:"flat",name:"奶蛙 · 趴平",file:Xt,box:[27,779,538,309],path:`
    M31 1051Q33 1033 78 1008L85 1005Q75 961 99 920Q104 915 88 908
    C64 879 97 859 141 877C156 881 158 898 154 912C187 879 162 786 283 783
    C430 780 380 902 438 934Q502 954 511 1013Q564 1036 562 1057Q560 1086 495 1070
    Q469 1083 407 1075L382 1083L287 1082L184 1073L89 1066Q26 1086 31 1051Z
    M230 871C237 820 353 820 348 872Q289 850 230 871Z`},{id:"laugh",name:"奶蛙 · 捧腹",file:Xt,box:[580,777,473,310],path:`
    M583 986Q581 931 636 900Q656 868 701 858C721 853 711 780 820 780
    Q897 779 915 845C905 820 925 809 948 825Q988 849 982 874L974 913L989 913
    C957 836 1098 916 1031 961L998 1001Q988 1061 935 1064L920 1075Q810 1087 708 1077
    C634 1101 582 1051 583 986Z
    M766 876C748 818 870 808 870 866Q805 858 777 876Q770 881 766 876Z`}];function wr(e,o){const t=document.createElement("canvas"),a=t.getContext("2d",{willReadFrequently:!0});if(e.box){const[n,r,i,s]=e.box;t.width=i,t.height=s,a.translate(-n,-r);const l=new Path2D(e.path);a.clip(l,"evenodd"),a.drawImage(o,0,0,1122,1402),a.strokeStyle="#fffaf2",a.lineWidth=13,a.lineJoin="round",a.stroke(l)}else t.width=1060,t.height=1200,a.drawImage(o,0,0,1060,1200);return t}function xr(){const e=new Map;return Promise.all(yr.map(async o=>{const t=o.file;if(!e.has(t)){const a=new Image;a.src=t,e.set(t,a.decode().then(()=>a))}return{...o,canvas:wr(o,await e.get(t))}}))}const Nn={pitch:.135,focus:1.25,distance:16},_o=.021,Lt=de.smoothstep,{PI:Fe,sin:Te,cos:et,sqrt:Mr}=Math,Sr={seat:1.17,halfWidth:.59,printLength:1.79,folds:[[0,0],[.44,0],[.7668,1.72],[1.1068,1.72],[1.4438,2.24],[2.0458,2.24],[2.2258,Fe/2],[2.3918,Fe/2]]},Et={seat:1.1,halfWidth:.47,printWidth:1.82,printLength:1.17,folds:[[0,0],[.465,0],[.725,1.72],[1.105,1.72],[1.305,2.22],[1.843,2.22],[1.953,Fe/2],[2.023,Fe/2]]},Yn=.17,Wn=.262,Ze=.092,$e=.155;function _r(e){const{seat:o,folds:t,halfWidth:a,printLength:n}=e,r=e===Et,i=t.at(-1)[0],s=gt(o)+.006,l=[];function c(f,v=0,p=!1){const y=r?0:Math.max(0,f-i+$e),d=a-$e+Mr(Math.max(0,$e**2-y*y)),x=(i-f)/n;l.push({s:f,left:v,right:d,cut:p,v:x})}for(let f=0;f<=48;f++){const v=f*Fe/96;c(s*Te(v),s*et(v),!0)}function h(f){const v=l.at(-1).s,p=Math.ceil((f-v)/(r?.012:.006));for(let y=1;y<=p;y++)c(v+(f-v)*y/p)}const g=i-Yn;for(const[f]of t.slice(1,-1))(r||f<g-Ze)&&h(f);r?h(i):m();function m(){h(g-Ze);for(let v=0;v<=48;v++){const p=v*Fe/48;c(g-Ze*et(p),Wn+Ze*Te(p),!0)}c(g+Ze);const f=Math.asin((g+Ze-i+$e)/$e);for(let v=1;v<=32;v++)c(i-$e+$e*Te(f+(Fe/2-f)*v/32))}for(let f=1;f<l.length;f++){const v=l[f],p=(l[f-1].s+v.s)/2,y=t.findIndex(([b])=>b>=p),[d,x]=t[y-1],[u,w]=t[y];v.angle=x+(w-x)*(p-d)/(u-d),v.step=v.s-l[f-1].s}return l}function Un(e,o,t){const a=Lt(o,.54,.86);let n=t-(t-.025)*Lt(o,.63,.94),r=0,i=0;for(const s of e){if(s.step){const l=Lt(s.s,.4,e.at(-1).s-.05),c=Lt(o,.15-.14*l,.68-.11*l),h=l*(.19*(1-a)+.12*Te(Fe*2*a));i=s.angle*(1-c)+h*c,n+=Te(i)*s.step,r+=et(i)*s.step}s.a=i,s.y=n,s.z=r}}function Lr(e,o){const{pitch:t,focus:a,distance:n}=Nn,r=Math.min(Et.printWidth,Et.printLength*o),i=r/o,s=-.035;Un(e,0,Et.seat);for(const l of[-1,1])for(const c of e){const h=c.y-_o/2*et(c.a)-a,g=l*(c.z+_o/2*Te(c.a)),m=n/(n-h*Te(t)-g*et(t)),f=(h*et(t)-g*Te(t))*m;c[l]={v:1-(f-s)/i,printHalf:r/(2*m)}}}function kr(e){const o=e?Et:Sr,{seat:t,halfWidth:a,printLength:n}=o,r=_r(o),i=[],s=[];function l(d,x,u,w,b){return s.push({row:d,x,side:u,sign:w,edge:b,rim:Math.abs(x)===d.right}),s.length-1}for(const d of[-1,1])for(const x of[-1,1]){let u=function(S,_,k,L,P=!1){d*x<0!==P?i.push(S,k,_,S,L,k):i.push(S,_,k,S,k,L)},w;for(const S of r){const _=(z,R,I=0)=>l(S,z*d,R,x,I),k=S.left,L=S.right,P=[_(k,1),_(L,1),_(k,-1),_(L,-1),_(L,1,1),_(L,-1,1),_(k,1,1),_(k,-1,1)];if(w){const z=w;S.step&&(u(z[0],z[1],P[1],P[0]),u(z[2],z[3],P[3],P[2],!0),u(z[4],P[4],P[5],z[5],!0)),(S.cut||!S.step)&&u(z[6],P[6],P[7],z[7])}w=P}const b=r.at(-1),M=(S,_)=>l(b,S*d,_,x,1);u(M(0,1),M(b.right,1),M(b.right,-1),M(0,-1))}const c=new ot,h=new mt(new Float32Array(s.length*3),3);c.setIndex(i),c.setAttribute("position",h.setUsage(lo)),c.setAttribute("edge",new fe(s.map(d=>d.edge),1));const g=new mt(new Float32Array(s.length*2),2);c.setAttribute("uv",g),c.setAttribute("face",new fe(s.map(d=>d.side),1));const m=new mt(new Float32Array(s.length),1);c.setAttribute("margin",m);const f=new be({defines:{FROG:e?1:0,SLOT_Y:Yn,SLOT_R:Ze,SLOT_HALF:Wn,PRINT_LENGTH:n},uniforms:{opacity:{value:1},art:{value:null},lining:{value:null},core:{value:null}},vertexShader:`
      attribute float edge,face,margin;
      varying vec3 n,p;
      varying vec2 sheet;
      varying float cut,outside,trim;
      void main(){
        trim=margin;
        cut=edge;
        outside=face;
        sheet=uv;
        p=position;
        n=mat3(modelMatrix)*normal;
        gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);
      }`,fragmentShader:`
      varying vec3 n,p;
      varying vec2 sheet;
      varying float cut,outside,trim;
      uniform vec3 lining,core;
      uniform sampler2D art;
      uniform float opacity;
      float hash(vec2 p){
        vec3 f=fract(p.xyx*.1031);
        f+=dot(f,f.yzx+33.33);
        return fract((f.x+f.y)*f.z);
      }
      float noise(vec2 p){
        vec2 i=floor(p),t=fract(p);
        t=t*t*(3.-2.*t);
        return mix(mix(hash(i),hash(i+vec2(1,0)),t.x),
                   mix(hash(i+vec2(0,1)),hash(i+1.),t.x),t.y);
      }
      void main(){
        vec3 N=normalize(n);
        float key=dot(N,normalize(vec3(-.46,.82,.68)));
        float contact=exp(-max(length(p.xz)-(.30+.097*min(1.6,p.y)),0.)*7.)
                     *(1.-smoothstep(1.64,2.08,p.y));
        vec4 ink=texture2D(art,sheet);
        vec3 printColor=mix(vec3(1.),ink.rgb,ink.a);
        #if FROG
          // Cut both faces at the white outline, without a band under it.
          if(sheet.y<0. || sheet.y>1. || ink.a<.5)discard;
        #endif
        vec3 paper=outside>0.?printColor:lining;
        float light=.69+.39*key-.07*p.x;
        // Distance in the unbent blank. The rolled lip catches the key light
        // on the lower side of the handle and falls into shadow above it.
        float fromTop=PRINT_LENGTH*(1.-sheet.y);
        vec2 slot=vec2(max(0.,abs(p.x)-SLOT_HALF),fromTop-SLOT_Y);
        float gap=length(slot)-SLOT_R;
        #if FROG
          gap=1.;
        #endif
        float ridge=1.-smoothstep(.002,.022,gap);
        float rim=min(fromTop,trim);
        light+=ridge*(.31*slot.y/SLOT_R-.16);
        light-=.14*exp(-max(gap,0.)*29.);
        light+=.16*(1.-smoothstep(.002,.016,rim));
        light-=.17*(1.-smoothstep(.0,.006,rim));
        light*=1.-.25*contact-.09*(1.-step(0.,outside));
        vec3 color=paper*light;
        // A thin white facing over a slightly darker dyed core.
        vec3 edgeColor=mix(core,lining,.13+.42*max(0.,N.y)+.49*smoothstep(.67,1.,abs(outside)));
        color=mix(color,edgeColor,cut);
        color=mix(color,core*.63,(1.-cut)*(1.-smoothstep(.001,.009,gap))*.85);
        gl_FragColor=vec4(color,opacity);
        #include <colorspace_fragment>
        vec2 mm=sheet*vec2(222.,240.);
        float mottling=noise(mm*.8)*.03+noise(mm*2.1)*.04;
        float fibre=noise(mm*vec2(2.8,6.4))*.044;
        gl_FragColor.rgb+=mottling+fibre-.057;
      }`});function v(d){f.uniforms.art.value=d.texture,f.uniforms.lining.value=d.lining,f.uniforms.core.value=d.core,e&&Lr(r,d.aspect);for(let x=0;x<s.length;x++){const u=s[x],w=Math.sign(u.x),b=e?u.row[u.sign]:u.row,M=e?b.printHalf:a*530/410;u.flatX=u.x;const S=e?b.v>1.01?a:M:u.row.right+d.extension(w,b.v)*a/410;u.rim&&(u.flatX=w*S),m.setX(x,S-Math.abs(u.flatX)),g.setXY(x,.5+u.flatX/(M*2),1-b.v)}m.needsUpdate=!0,g.needsUpdate=!0}const p=new O(c,f);p.frustumCulled=!1,p.renderOrder=60;function y(d){p.visible=d<.94,f.uniforms.opacity.value=1-Lt(d,.78,.94),f.transparent=d>.78,Un(r,d,t);for(let x=0;x<s.length;x++){const{row:u,flatX:w,side:b,sign:M}=s[x],S=b*_o/2;h.setXYZ(x,w,u.y-S*et(u.a),M*(u.z+S*Te(u.a)))}h.needsUpdate=!0,c.computeVertexNormals()}return{mesh:p,update:y,setPrint:v,dispose(){c.dispose(),f.dispose()}}}function Pr(e){const{canvas:o,box:t,lining:a="#fff5d8",core:n="#e4af55"}=e,r=new Nt(o);r.colorSpace=tt,r.anisotropy=4;const i={texture:r,lining:new q(a),core:new q(n)};if(t)return i.aspect=o.width/o.height,i;const{width:s,height:l}=o,c=o.getContext("2d").getImageData(0,0,s,l).data,h=[],g=[];for(let m=0;m<l;m++){const f=m*s*4+3;let v=0,p=s-1;for(;v<s/2&&c[f+v*4]<128;)v++;for(;p>s/2&&c[f+p*4]<128;)p--;h[m]=Math.max(0,120-v),g[m]=Math.max(0,p+1-s+120)}return i.extension=(m,f)=>{const v=m===1?g:h,p=Math.max(1,Math.min(l-2,Math.round(f*l)));return(v[p-1]+2*v[p]+v[p+1])/4},i}function Cr(e,o){const t=Pr(o),a=kr(!!o.box);return a.setPrint(t),a.update(0),e.add(a.mesh),{update:a.update,remove(){e.remove(a.mesh),a.dispose(),t.texture.dispose()}}}const X=e=>document.getElementById(e),Er=3400*.89*.94;function zr(e){const o=document.createElement("canvas");o.width=200,o.height=144,o.setAttribute("aria-hidden","true");const t=o.getContext("2d"),a=e.canvas;if(e.box){const n=200*a.height/a.width;t.drawImage(a,0,(144-n)/2,200,n)}else{t.scale(.12,.12),t.translate(303,0),t.beginPath(),t.moveTo(120,1200),t.lineTo(120,115),t.quadraticCurveTo(120,0,235,0),t.lineTo(825,0),t.quadraticCurveTo(940,0,940,115),t.lineTo(940,1200),t.closePath(),t.moveTo(345,52),t.arc(715,119,67,-Math.PI/2,Math.PI/2),t.arc(345,119,67,Math.PI/2,3*Math.PI/2),t.closePath();const n=new Path2D;n.rect(0,300,1060,760),t.save(),t.clip("evenodd"),t.drawImage(a,0,0),t.restore(),t.clip(n),t.drawImage(a,0,0)}return o}function Tr(e,o){const t=X("sleeves"),a=X("sleeve-list"),n=X("sleeve-action"),r=X("sleeve-back"),i=X("sleeve-title"),s=X("sleeve-note"),l=matchMedia("(prefers-reduced-motion:reduce)");let c,h,g,m=null,f=!1;const v=X("gift-editor"),p=X("gift-note"),y=X("share-wx"),d=X("send-error"),x=["今天辛苦啦，喝一口再忙吧。","想和你一起躺平，先从喝奶茶开始。","下次见面，换我请你喝真的！"];let u,w=null,b=0;const M={close:R,frame:I,receive:_,onSend:null,get active(){return!t.hidden}};X("phrase").onclick=()=>{p.value=x[b++%x.length]};function S(C){v.hidden=y.hidden=!C,d.hidden=!0,t.classList.toggle("writing",C)}y.onclick=async()=>{if(!(y.disabled||!h||m!==null)){y.disabled=!0,d.hidden=!0;try{await M.onSend(h.id,p.value.trim())}catch(C){d.textContent="暂时无法分享，请重试。",d.hidden=!1,console.warn(C)}finally{y.disabled=!1}}};async function _(C){w=C,await z();const j=c==null?void 0:c.find(D=>D.id===C.sleeve);if(!j)throw Error("杯套未能载入");k(j),a.hidden=r.hidden=!0,i.textContent="有人请你喝奶茶",s.textContent=C.note?"杯套里藏了一张小纸条":"猜猜今天是什么口味？",n.textContent="拆开看看",document.body.matches(":focus-within")&&document.activeElement.blur()}function k(C){g==null||g.remove(),g=Cr(e,C),h=C;for(const j of a.children)j.setAttribute("aria-pressed",j.dataset.sleeve===C.id);s.textContent=C.name,n.disabled=!1}function L(C){for(const j of C){const D=document.createElement("button");D.type="button",D.dataset.sleeve=j.id,D.setAttribute("aria-label",j.name),D.title=j.name,D.append(zr(j)),D.onclick=()=>{h!==j&&k(j)},a.append(D)}c=C}function P(){S(!1),f=!1,m=null,i.textContent="挑选杯套",r.textContent="返回",n.textContent="确认杯套",a.hidden=!1,h&&(g.update(0),s.textContent=h.name,a.querySelector("[aria-pressed=true]").focus({preventScroll:!0}))}async function z(){if(X("choices").hidden=!0,t.hidden=!1,document.body.classList.add("packing"),P(),o(),n.disabled=!0,s.textContent="正在加载杯套…",r.focus({preventScroll:!0}),!c)try{u??(u=xr().then(L)),await u}catch(C){u=null,t.hidden||(s.textContent="杯套加载失败",n.textContent="重新加载",n.disabled=!1),console.warn("杯套加载失败",C);return}!t.hidden&&!h&&!w&&k(c[0])}function R(){t.hidden||(t.hidden=!0,p.value="",S(!1),document.body.classList.remove("packing"),X("choices").hidden=!1,m=null,g==null||g.remove(),g=h=null,f=!1,o())}X("gift").onclick=z,r.onclick=()=>{if(f)return P();R(),X("gift").focus({preventScroll:!0})},n.onclick=()=>{if(w){m===null?(m=performance.now(),i.textContent="正在拆开…",s.textContent="",n.disabled=!0):m===1/0&&location.assign(location.pathname);return}if(!h)return z();f?m===null?(m=performance.now(),S(!1),n.textContent="重新包好",i.textContent="拆开预览"):(m=null,g.update(0),S(!0),n.textContent="预览拆开",i.textContent="已包装好"):(f=!0,S(!0),a.hidden=!0,i.textContent="已包装好",s.textContent=X("flavor-name").textContent+" · "+h.name,r.textContent="重选杯套",n.textContent="预览拆开")},document.addEventListener("keydown",C=>{!w&&!t.hidden&&C.key==="Escape"&&r.click()});function I(C){if(m===null||m===1/0)return;const j=l.matches?1:Math.min(1,Math.max(0,C-m)/Er);g.update(j*.94),j===1&&(m=1/0,w&&(i.textContent=X("flavor-name").textContent,s.textContent=w.note||"今天这杯，送给你。",n.disabled=!1,n.textContent="我也做一杯",d.hidden=!1,d.textContent="长按吸管，喝一口",X("drink").click(),document.activeElement===X("straw")&&X("straw").blur()))}return M.empty=()=>{w&&(d.textContent="喝完啦")},M}async function Rr(){const e=new Image,o=new Image;return e.src=new URL(""+new URL("blush-BegqH5Wa.jpg",import.meta.url).href,import.meta.url),o.src=new URL(""+new URL("stone-Bd3kKfA1.jpg",import.meta.url).href,import.meta.url),await Promise.all([e.decode(),o.decode()]),jr(e,o)}function jr(e,o){const t=document.createElement("canvas");t.width=e.naturalWidth,t.height=e.naturalHeight;const a=t.getContext("2d");a.drawImage(e,0,0);for(const i of[478,1016])a.drawImage(o,i,572,145,110,i,572,145,110);const n=a.getImageData(0,0,t.width,t.height),r=n.data;for(let i=0;i<t.height;i++)for(let s=0;s<t.width;s++){const l=(i*t.width+s)*4,c=r[l+1],h=Math.min(0,c-197),g=Math.max(0,c-197);r[l]=254+.4*h+.12*g,r[l+1]=242+.44*h+.2*g,r[l+2]=233+.45*h+.28*g}return a.putImageData(n,0,0),a.clip(new Path2D(`
    M490 665 C490 623 1146 623 1146 665 L1144 713
    C1110 750 544 751 492 716 Z`)),a.drawImage(o,0,0),t}function Ir(e,o){var i;const t=document.createElement("canvas");t.id="backdrop",t.setAttribute("aria-hidden","true"),document.querySelector(".machine").append(t);const a=new Nt(t);a.colorSpace=tt,a.generateMipmaps=!1,a.minFilter=Pn;const n=new yt;for(const{material:s}of e.children){if(!((i=s==null?void 0:s.uniforms)!=null&&i.uEnamel))continue;Object.assign(s.uniforms,{photo:{value:a},crop:{value:n},reveal:o}),s.vertexShader=`varying vec4 screenClip;
`+s.vertexShader.replace(/}\s*$/,"screenClip=gl_Position;}");const l=s.uniforms.uSteel?"*(1.-.38*core-.24*ring)":"";s.fragmentShader=`varying vec4 screenClip; uniform vec4 crop; uniform sampler2D photo; uniform float reveal;
`+s.fragmentShader.replace("#include <colorspace_fragment>",`
        vec2 uvPhoto=crop.xy+crop.zw*screenClip.xy/screenClip.w;
        gl_FragColor.rgb=mix(gl_FragColor.rgb,texture2D(photo,uvPhoto).rgb${l},reveal);
        #include <colorspace_fragment>`)}function r(s,l){const c=typeof XHS_BUILD<"u"&&XHS_BUILD?Math.min(devicePixelRatio,1.5,1024/Math.max(innerWidth,innerHeight)):Math.min(devicePixelRatio,2,2560/Math.max(innerWidth,innerHeight)),h=Math.round(innerWidth*c),g=Math.round(innerHeight*c);(t.width!==h||t.height!==g)&&(a.dispose(),t.width=h,t.height=g);const{width:m,height:f}=t,v=t.getContext("2d");if(!s){v.fillStyle="#fef2e9",v.fillRect(0,0,m,f),a.needsUpdate=!0;return}const p=Math.max(m/1636,Math.min(f/941,m/760)),y=Math.min(p*1.12,f/941),d=Math.round(m/2-818*p),x=Math.ceil(1672*p),u=Math.round(.703*f-112*y),w=Math.round(.703*f+98*y);if(v.drawImage(s,0,0,1672,550,d,0,x,u),m/f<1.35){const S=document.createElement("canvas");S.width=Math.round(Math.min(.65*m,.48*f)),S.height=u;const _=S.getContext("2d");_.drawImage(s,0,0,590,550,0,0,S.width,u),_.globalCompositeOperation="destination-in";const k=_.createRadialGradient(0,0,0,0,0,S.width);k.addColorStop(0,"#000"),k.addColorStop(1,"#0000"),_.scale(1,u/S.width),_.fillStyle=k,_.fillRect(0,0,S.width,S.width),v.globalAlpha=Math.min(.9,(1.35-m/f)*1.4),v.drawImage(S,0,0),v.globalAlpha=1}const b=Ar(v,s,m,f,d,x,u,w,y);l==null||l.place(b/c,y/c),v.drawImage(s,0,760,1672,181,d,w,x,f-w),v.save(),v.translate(m*.5,f*.703),v.scale(Math.min(f,m*1.9),Math.min(f,m*1.9)),v.rotate(-.04),v.scale(.095,.024);const M=v.createRadialGradient(.32,0,.1,.42,0,1);M.addColorStop(0,"rgba(67,31,8,.46)"),M.addColorStop(.65,"rgba(84,40,12,.24)"),M.addColorStop(1,"rgba(90,47,16,0)"),v.fillStyle=M,v.fillRect(-1,-1,3,2),v.restore(),a.needsUpdate=!0}return{layout:r,uv:n}}function Ar(e,o,t,a,n,r,i,s,l){const c=t/2,g=Math.min(a*.56,t*1.18)*.129,m=c-g,f=c+g,v=[[0,n],[490,m-120*l],[610,m],[1030,f],[1146,f+116*l],[1672,n+r]],p=document.createElement("canvas");p.width=t,p.height=s-i;const y=p.getContext("2d");for(let S=1;S<v.length;S++){const[_,k]=v[S-1],[L,P]=v[S];y.drawImage(o,_,550,L-_,210,Math.round(k),0,Math.round(P)-Math.round(k),p.height)}const d=document.createElement("canvas");d.width=p.width,d.height=p.height;const x=d.getContext("2d"),u=Math.round(v[1][1]),w=Math.round(v[4][1]);x.drawImage(o,490,550,656,210,u,0,w-u,d.height),x.globalCompositeOperation="destination-in";const b=x.createLinearGradient(0,0,0,d.height);b.addColorStop(119/210,"transparent"),b.addColorStop(132/210,"black"),x.fillStyle=b,x.fillRect(0,0,d.width,d.height),y.drawImage(d,0,0),e.drawImage(o,0,550,1672,210,n,i,r,p.height),y.globalCompositeOperation="destination-in";const M=y.createLinearGradient(0,0,0,p.height);return M.addColorStop(0,"transparent"),M.addColorStop(.14,"black"),M.addColorStop(.925,"black"),M.addColorStop(1,"transparent"),y.fillStyle=M,y.fillRect(0,0,t,p.height),e.drawImage(p,0,i),g}const Dr=[["strawberry","mango","blueberry","lemon"],["tea-matcha","milk-coconut","milk-oat"],["black-sugar-boba","pudding","white-pearls","coconut-jelly","grass-jelly","taro-balls","red-beans","popping-boba","sago","taro-paste"],["tea"],["milk-fresh","ice-cubes"]];function Hn(e){const o=new Set(e.map(a=>a==="lemon-juice"?"lemon":a==="foam-matcha"?"tea-matcha":a.startsWith("tea-")&&a!=="tea-matcha"?"tea":a));return Dr.flatMap(a=>a.filter(n=>o.has(n))).slice(0,2)}const Qt={strawberry:["草莓","Strawberry"],mango:["芒果","Mango"],blueberry:["蓝莓","Blueberry"],lemon:["柠檬","Lemon"],"tea-matcha":["抹茶","Matcha"],"milk-coconut":["椰奶","Coconut Milk"],"milk-fresh":["鲜奶","Milk"],"milk-oat":["燕麦奶","Oat Milk"],"tea-black":["红茶","Black Tea"],"tea-jasmine-green":["茉莉绿茶","Jasmine Tea"],"tea-puer":["普洱茶","Pu-erh"],"tea-oolong":["乌龙茶","Oolong"],"black-sugar-boba":["黑糖珍珠","Boba"],pudding:["布丁","Pudding"],"white-pearls":["白玉珍珠","White Pearl"],"coconut-jelly":["椰果","Coco Jelly"],"grass-jelly":["仙草","Grass Jelly"],"taro-balls":["芋圆","Taro Balls"],"red-beans":["红豆","Red Bean"],"popping-boba":["爆爆珠","Popping Boba"],sago:["西米","Sago"],"taro-paste":["芋泥","Taro"]};function qr(e){const[o,t]=Hn(e),a=e.find(l=>l.startsWith("tea-")),n=e.find(l=>l.startsWith("milk-")),r=[o,t].filter(l=>l&&Qt[l]&&!l.startsWith("milk-")&&l!=="tea-matcha"),i=a==="tea-matcha"||e.includes("foam-matcha")?"tea-matcha":a,s=r.map(l=>Qt[l]);return i&&n&&i!=="tea-matcha"?s.push(["奶茶","Milk Tea"]):(i&&s.push(Qt[i]),n&&s.push(Qt[n])),{name:s.map(l=>l[0]).join(""),title:s.slice(0,2).map(l=>l[1]).join(" ")}}const Or=[[["tea-black","milk-fresh","black-sugar-boba"],"黑糖珍珠奶茶","Pearl Milk Tea","#633319"],[["strawberry","milk-fresh"],"草莓鲜奶","Strawberry Milk","#852a3b"],[["tea-matcha","milk-fresh"],"抹茶奶绿","Matcha Latte","#34471c"],[["mango","milk-coconut"],"芒果椰奶","Mango Coco","#723814"],[["blueberry","tea-jasmine-green","milk-fresh"],"蓝莓奶茶","Blueberry Tea","#332e6a"],[["lemon","tea-oolong","ice-cubes"],"冰柠檬茶","Iced Lemon Tea","#643308"],[["strawberry","tea-matcha","milk-fresh"],"草莓抹茶鲜奶","Strawberry Matcha","#852a3b"]];function Br(e){const o=new Set(e.filter(t=>t!=="foam-original").map(t=>t==="lemon-juice"?"lemon":t));for(const[t,a,n,r]of Or)if(t.length===o.size&&t.every(i=>o.has(i)))return{name:a,title:n,ink:r};return{...qr(e),ink:"#852a3b"}}const Fr=[{id:"strawberry",file:new URL(""+new URL("strawberry-CQ0ZKj7G.png",import.meta.url).href,import.meta.url),side:-1,width:131,offset:56,base:7,foot:.934},{id:"tea-matcha",file:new URL(""+new URL("powder-BF9NW-dY.png",import.meta.url).href,import.meta.url),side:1,width:112,offset:52,base:5,foot:.93}],Nr={mango:[39,95,350,290,100],blueberry:[433,121,368,258,100],lemon:[831,101,390,278,119],"milk-coconut":[23,477,395,291,111],"milk-fresh":[448,463,364,317,101],tea:[814,484,411,255,116],"black-sugar-boba":[23,903,379,263,117],pudding:[413,857,388,326,88],"ice-cubes":[824,879,397,289,84]},Yr={"white-pearls":[27,122,382,252,96],"coconut-jelly":[440,117,367,248,97],"grass-jelly":[840,112,389,279,97],"taro-balls":[24,509,390,253,103],"red-beans":[420,523,410,232,101],"popping-boba":[836,507,394,250,98],sago:[25,911,385,237,109],"taro-paste":[440,908,371,236,100],"milk-oat":[837,935,393,192,105]};async function Wr(){const e=new Map;await Promise.all([[new URL(""+new URL("ingredients-CDp2lWNr.png",import.meta.url).href,import.meta.url),Nr],[new URL(""+new URL("toppings-C-Pro28V.png",import.meta.url).href,import.meta.url),Yr]].map(async([o,t])=>{const a=new Image;a.src=o,await a.decode();for(const[n,[r,i,s,l,c]]of Object.entries(t))e.set(n,{id:n,width:c,offset:Math.min(53,c*.46),base:6,foot:.965,render(){const h=document.createElement("canvas");return h.width=s,h.height=l,h.getContext("2d").drawImage(a,r,i,s,l,0,0,s,l),h}})}));for(const o of Fr){const t=new Image;t.src=o.file,await t.decode(),e.set(o.id,{...o,render:()=>t})}return o=>Ur(Hn(o).map((t,a)=>{const n=e.get(t);return{...n,side:a?1:-1,image:n.render()}}))}function Ur(e){const o=e.map(({image:r,...i})=>{const s=document.createElement("div");return s.className="garnish",s.dataset.ingredient=i.id,s.setAttribute("aria-hidden","true"),r instanceof HTMLImageElement&&(r.alt=""),s.append(r),{...i,layer:s,aspect:(r.naturalHeight||r.height)/(r.naturalWidth||r.width)}}),t=document.getElementById("result");for(const{layer:r}of o)t.prepend(r);const a=matchMedia("(prefers-reduced-motion:reduce)");function n(r=0){var i;for(const[s,{layer:l,side:c}]of o.entries()){for(const h of((i=l.getAnimations)==null?void 0:i.call(l))??[])h.cancel();a.matches||!l.animate||l.animate([{opacity:0,transform:"translate("+c*14+"%, -12%)"},{opacity:1,transform:"translate(0, 0)"}],{fill:"backwards",delay:r+s*165,duration:480,easing:"cubic-bezier(.2,.65,.23,1)"})}}return{reveal:n,remove(){for(const{layer:r}of o)r.remove()},place(r,i){for(const s of o){const l=s.width*i,c=s.side*(r+s.offset*i)-l/2,h=s.base*i-l*s.aspect*s.foot;Object.assign(s.layer.style,{width:l+"px",left:"calc(50% + "+c+"px)",top:"calc(70.3% + "+h+"px)"})}}}}const Ce=e=>document.getElementById(e),hn=e=>{const o=Math.max(0,Math.min(e,1));return o*o*(3-2*o)};function Hr(e,o){const t=document.querySelector(".stage"),a=document.querySelector(".bay"),n=Ce("result"),r=n.querySelector(".headline"),i=matchMedia("(prefers-reduced-motion:reduce)"),s={value:0},l=Ir(e,s),c=Tr(e,_);let h,g,m,f,v=null,p,y,d,x,u,w,b,M;const S=Rr().then(I=>{h=I,v!==null&&(g?k():_())}).catch(I=>console.warn("出品背景未能载入",I));Wr().then(I=>{g=I,v!==null&&k()}).catch(I=>console.warn("配料装饰未能载入",I));function _(){if(v===null)return;const I=a.getBoundingClientRect();if(p=t.clientWidth,y=t.clientHeight,c.active){const C=Math.min(innerHeight*.166,innerWidth*.319),{pitch:j,focus:D,distance:F}=Nn,H=D*Math.cos(j)*F/(F+D*Math.sin(j)),V=innerHeight*.703-H*C;t.style.transform="translate(-50%,calc(-50% - "+H*C+"px))",l.uv.set(.5,1-V/innerHeight,p/(2*innerWidth),y/(2*innerHeight)),o.aspect=p/y,o.fov=2*Math.atan(y/(2*C*F))*180/Math.PI,o.position.set(0,D+F*Math.sin(j),F*Math.cos(j)),o.lookAt(0,D,0),o.updateProjectionMatrix(),l.layout(h,m);return}d=I.top+I.height/2,x=Math.min(innerHeight*.56,innerWidth*1.18)/y,u=innerHeight*.703-y*x*.423-d,l.layout(h,m)}function k(){h&&(m=g(f),_(),m.reveal(Math.max(0,790-(performance.now()-v))))}function L(I,C){f=I;const{name:j,title:D,ink:F}=Br(I);Ce("flavor-name").textContent=j,Ce("flavor-title").textContent=D,document.body.style.setProperty("--letters",D.length),document.body.style.setProperty("--flavor",F),w=C.position.y,b=Math.hypot(C.position.x,C.position.z),M=o.fov,v=performance.now(),n.inert=!0,n.hidden=!1,document.body.classList.add("served"),window.scrollTo(0,0),h&&g?k():_()}function P(){v=null,s.value=0,t.style.transform="",document.body.classList.remove("served","sipping"),n.hidden=!0,Ce("choices").hidden=!1,c.close(),r.textContent="",m==null||m.remove(),m=null}function z(I){if(c.active){c.frame(I);return}const C=i.matches?1500:Math.max(0,I-v),j=hn((C-300)/800),D=C<300?Math.sin(C*Math.PI/150)*(1-C/300)*.055:0;s.value=hn((C-300)/570);const F=1+(x-1)*j;t.style.transform="translateY("+u*j+"px) scale("+F+")",l.uv.set(.5,1-(d+u*j)/innerHeight,p*F/(2*innerWidth),y*F/(2*innerHeight)),o.fov=M+(34-M)*j,o.position.set(0,w+(1.92-w)*j+D,b+(4.5-b)*j),o.lookAt(0,.98+.24*j+D,0),o.updateProjectionMatrix(),C>=1100&&n.inert&&(n.inert=!1,document.activeElement===document.body&&Ce("mine").focus({preventScroll:!0}))}Ce("mine").onclick=()=>{document.body.classList.add("sipping"),Ce("choices").hidden=!0,r.textContent="长按吸管，喝一口",Ce("drink").click()};function R(){if(c.active)return c.empty();r.textContent="喝完啦",Ce("reset").focus({preventScroll:!0})}return window.addEventListener("resize",_),{open:L,close:P,fit:_,frame:z,emptied:R,photoFade:s,picker:c,async receive(I){s.value=1,n.inert=!1,await Promise.all([S,c.receive(I)])},get packing(){return c.active}}}function Gr(){const e=matchMedia("(max-width:600px), (max-width:840px) and (orientation:portrait), (pointer:coarse) and (max-height:520px) and (orientation:landscape)"),o=[["茶底",["tea","tea-ice"]],["奶",["milk"]],["水果",["fruit"]],["小料",["pearls","jelly","taro"]],["奶盖",["foam"]]],t=document.querySelector("main"),a=t.querySelector(".machine"),n=t.querySelector(".dock"),r=n.querySelector(".stage-bottom"),i=r.querySelector("#choose-lid"),s=document.createElement("div");s.className="categories",s.setAttribute("role","group"),s.setAttribute("aria-label","食材分类");const l=t.querySelectorAll(".panel"),c=t.querySelectorAll(".shelf");function h(){var f;(f=t.querySelector(".show-name"))==null||f.classList.remove("show-name")}function g(f){var v;f.button===0&&(h(),(v=f.target.closest(".material:enabled"))==null||v.classList.add("show-name"))}for(const[f,v]of o){const p=document.createElement("button");p.type="button",p.textContent=f,p.onclick=()=>{h();for(const y of s.querySelectorAll(":scope > button"))y.setAttribute("aria-pressed",y===p);for(const y of c)y.hidden=!v.includes(y.dataset.shelf);for(const y of l)y.hidden=!y.querySelector(".shelf:not([hidden])"),y.classList.toggle("scrollable",!y.hidden&&f==="小料"),y.scrollTop=0},s.append(p)}function m(){const f=e.matches;if(document.documentElement.classList.toggle("mobile",f),i.classList.toggle("key",!f),i.classList.toggle("main",!f),f)a.after(n),n.prepend(s),s.append(r),t.addEventListener("pointerdown",g),document.querySelector("#reset").addEventListener("click",h),(s.querySelector("[aria-pressed=true]")??s.firstElementChild).click();else{t.removeEventListener("pointerdown",g),document.querySelector("#reset").removeEventListener("click",h),h(),n.prepend(r),s.remove(),a.append(n);for(const v of c)v.hidden=!1;for(const v of l)v.hidden=!1,v.classList.remove("scrollable")}}return e.matches&&m(),e.addEventListener?e.addEventListener("change",m):e.addListener(m),e}const Kr=2.6;function Vr(){let e=0,o=0,t=0,a=0,n=0,r=0;function i(){e=o=t=a=0,n=r=0}function s(l,c,h){if(!c.base||!c.milk)i();else if(h>0)t&&n<.01&&(o=0),o+=l,e=e*Math.exp(-l/1.25)+h,n=Math.min(1,e/32,n+h/32),r=n,t=0,a=e;else if(e>0){o+=l,t+=l;const m=Math.min(1,t/Kr),f=1-m*m*(3-2*m);e=a*f,n=r*f,(e<=0||m===1)&&i()}const g=c.drink;return{age:o,amount:n*Math.min(1,c.base/60),ratio:g?(c.milk-e)/(g-e):0}}return{update:s,reset:i,get pending(){return e}}}const Yo=[["tea-black","红茶","#7c3a12",["#c99466","#bc8550","#d6aa86"]],["tea-jasmine-green","茉莉绿茶","#b7ad45",["#dad29c","#cfbd7d","#e5dfb8"]],["tea-oolong","乌龙茶","#b5671a",["#dab07a","#cc9d5e","#e4c296"]],["tea-puer","普洱茶","#552312",["#ad7758","#9e6741","#c18e74"]],["tea-matcha","抹茶","#537326",["#a7bb72","#9aad59","#b9cc8e"]]].map(([e,o,t,a])=>({id:e,name:o,kind:"tea",vessel:"pitcher",color:new q(t),midpoints:a.map(n=>new q(n))})),bt=[["milk-fresh","鲜牛奶","#f0e8da"],["milk-oat","燕麦奶","#e3cdab"],["milk-coconut","椰奶","#f8f7f1"]].map(([e,o,t])=>({id:e,name:o,kind:"milk",vessel:"bottle",color:new q(t)})),Gn=qe.filter(e=>e.juice).map(({id:e,name:o,juice:t})=>{const a=new q(t);return{id:e+"-juice",name:o+"果汁",kind:"juice",vessel:"bowl",color:a,midpoints:bt.map(n=>a.clone().lerp(n.color,.5))}}),pn=[...Yo,...Gn],Jt=[...Yo,...bt,...Gn];function $r(e){const o=Qi(e),t=Vr(),a=new Map,n=new Float64Array(bt.length),r=new q,i=new q,s=new q,l=new q,c=new q,h=new q;let g;function m(y){return a.get(y)??0}function f(y){r.setRGB(0,0,0),i.setRGB(0,0,0),c.setRGB(0,0,0),s.setRGB(0,0,0);const d=o.milk-t.pending;for(const x of pn)m(x)&&r.add(h.copy(x.color).multiplyScalar(m(x)/o.base));bt.forEach((x,u)=>{if(!m(x)||(t.pending&&c.add(h.copy(x.color).multiplyScalar(n[u]/t.pending)),d<=0))return;const w=(m(x)-n[u])/d;i.add(h.copy(x.color).multiplyScalar(w));for(const b of pn)m(b)&&s.add(h.copy(b.midpoints[u]).multiplyScalar(w*m(b)/o.base))}),y<=.5?l.copy(r).lerp(s,y*2):l.copy(s).lerp(i,(y-.5)*2)}function v(y,d=null,x=0){const u=d?o.add(d.kind,x):0;u&&a.set(d,m(d)+u);const w=(d==null?void 0:d.kind)==="milk"?u:0,b=t.pending;if(!u&&!b&&g)return g;const M=t.update(y,o,w),S=b?(t.pending-w)/b:0;return bt.forEach((_,k)=>{n[k]=t.pending?n[k]*S+(d===_?w:0):0}),f(M.ratio),g={color:l,cloudColor:c,haze:M},g}function p(){a.clear(),n.fill(0),t.reset(),o.reset(),g=null}return{state:o,volume:m,update:v,reset:p}}const Ae=32.5,Zr=160,ge=4,Xr=104,Qr=390,Jr=.17,xt=1,Se=e=>Math.min(1,Math.max(0,e)),Je=e=>Se(e)**2*(3-2*Se(e));function es(e,o,t){const a=i=>.28*Se(i/t)+.72*Se(i/t)**2,n=a(e),r=a(e-o);return{head:n,tail:r,visible:n>r,contact:Je((e-t)/.105)*(1-Je((e-o-t)/.32))}}function ts(e,o){const t=[];let a=[],n=null,r=0;const i=L=>e.total-L.below-L.ml;function s(L){t.splice(t.indexOf(L),1),a.push(...L.parts)}const l=()=>t.find(L=>!L.floor);function c(L){const P=t.at(-1),z=P&&i(P)<xt;if(z&&(P.parts.at(-1).item===L||t.length===ge))return P;t.length===ge&&s(l());const R=e.total<xt,I={parts:[],below:e.total,ml:0,floor:R,onJam:!!z,seated:R||!!z&&P.seated,rest:0,settled:0,settledFrom:0,covered:0,strength:1};return t.push(I),I}function h(L){if(!(L>0))return;const P=n.layer??(n.layer=c(n.item)),z=e.add("jam",L);let R=P.parts.find(I=>I.item===n.item);R||P.parts.push(R={item:n.item,ml:0}),R.ml+=z,P.ml+=z,r+=z,P.rest=0,P.settledFrom=P.settled}const g=()=>Math.min(Zr-r,e.limit-e.total),m=()=>g()<1e-6,f=()=>Se((n.t-n.flight)/Math.max(1e-6,n.stop))*n.stop;function v(){n&&(y(),h((n.stop-n.landed)*Ae),n=null)}function p(L){return L!=null&&L.jam?(n==null?void 0:n.item)===L&&n.t<n.stop+n.flight?g()/Ae<=n.stop-n.landed?!1:(n.stop=n.landed+g()/Ae,n.pressing=!0,!0):(v(),m()?!1:(n={item:L,t:0,stop:g()/Ae,landed:0,layer:null,pressing:!0,flight:e.total<xt?.31:.205},!0)):!1}function y(){n!=null&&n.pressing&&(n.pressing=!1,n.stop=Math.min(n.stop,Math.max(Jr,n.t)))}function d(L){if(!(L>0))return;for(const z of t){z.rest+=L;const R=Math.sqrt(Se((z.ml/Ae-.15)/3.05));z.settled=z.settledFrom+(R-z.settledFrom)*Je(z.rest/.95),i(z)>=xt&&(z.covered+=L)}if(t.length===ge&&i(t.at(-1))>=xt){const z=l();z.strength-=L,z.strength<=0&&s(z)}if(!n)return;n.t+=L;const P=f();h((P-n.landed)*Ae),n.landed=P,n.t>=n.stop&&(n.pressing=!1),n.t>n.stop+n.flight+.33&&(n=null)}function x(){t.length=0,a=[],n=null,r=0}const u=L=>o.floor+No(L,o);function w(L,P=1){const z=Se(L.ml/Xr),R=Se((L.ml/Ae-.15)/3.05),I=Math.max(0,i(L)),C=u(L.below*P),j=u((L.below+L.ml)*P);return{top:j,depth:j-C,progress:z,streaks:(.8*R+.2*L.settled)*(L.onJam?.5:1),swirls:Math.sqrt(z)*Je(I/120)*(.82+.18*Je((L.covered-1.1)/2.25)),wet:Se(I/Qr),strength:Se(L.strength)*(L.seated?1:1-.08*Je(I/200))}}function b(){const L=a.map(P=>({...P}));for(const P of t){if(P.seated&&P.strength===1)continue;const z=1-Se(P.strength)*(1-.22*Je(i(P)/200));if(z>0)for(const{item:R,ml:I}of P.parts)L.push({item:R,ml:I*z})}return L}const M=()=>[...a,...t.flatMap(L=>L.parts)];function S(){const L=t[0];return L!=null&&L.floor&&L.parts.every(P=>P.item.id==="mango")?L:null}function _(){const L=z=>z.map(R=>({id:R.item.id,ml:R.ml})),P=new Map;for(const{item:z,ml:R}of a)P.set(z,(P.get(z)||0)+R);return{blended:L([...P].map(([z,R])=>({item:z,ml:R}))),layers:t.map(z=>({below:z.below,parts:L(z.parts)}))}}function k(L,P){x();function z(R){return R.map(({id:I,ml:C})=>{const j=P.find(F=>F.id===I),D=e.add("jam",C);return r+=D,{item:j,ml:D}})}a=z(L.blended);for(const R of L.layers){const I=z(R.parts),C=R.below,j=I.reduce((V,Z)=>V+Z.ml,0),D=t[t.length-1],F=C<1,H=!!D&&C-D.below-D.ml<1;t.push({parts:I,ml:j,below:C,floor:F,onJam:H,seated:F||H&&D.seated,rest:1,settled:0,settledFrom:0,covered:3,strength:1})}}return{snapshot:_,restore:k,mangoBase:S,layers:t,begin:p,release:y,flush:v,step:d,reset:x,shape:w,dissolved:b,all:M,above:i,get total(){return r},get full(){return m()},get drink(){return e.drink},get pouring(){return n!=null&&n.pressing?n.item:null},get stream(){return n?{item:n.item,...es(n.t,n.stop,n.flight)}:null}}}function os({pipeline:e,liquid:o,isReady:t,onStart:a}){const n=ts(o,e.liquidCup),r=new Map,i=uo("./sounds/foam-v34.mp3");i.preload="auto",i.loop=!0;let s=null,l=0;function c(){s&&(i.pause(),r.get(s.item).classList.remove("pouring"),s=null,n.release())}function h(w,b){if(!t()||s||(a(),!n.begin(w)))return;const M=r.get(w);b!==void 0&&M.setPointerCapture(b),s={item:w,pointerId:b},M.classList.add("pouring"),i.error&&i.load(),i.play().catch(S=>{S.name!=="AbortError"&&console.warn("果酱音效播放失败",S)})}for(const w of qe){if(!w.jam)continue;const b=fo({name:w.name+"果酱",vessel:"bowl",photo:"jam-"+w.id});b.dataset.jam=w.id,r.set(w,b),Wt(w.id+"-jam",b),b.addEventListener("pointerdown",M=>{M.button===0&&(M.preventDefault(),h(w,M.pointerId))});for(const M of["pointerup","pointercancel","lostpointercapture"])b.addEventListener(M,S=>{s&&s.pointerId===S.pointerId&&c()});b.addEventListener("contextmenu",M=>M.preventDefault()),b.addEventListener("keydown",M=>{[" ","Enter"].includes(M.key)&&(M.preventDefault(),M.repeat||h(w))}),b.addEventListener("keyup",M=>{(s==null?void 0:s.item)===w&&[" ","Enter"].includes(M.key)&&c()}),b.addEventListener("blur",()=>{(s==null?void 0:s.item)===w&&c()})}window.addEventListener("blur",c),window.addEventListener("pagehide",c),document.addEventListener("visibilitychange",()=>{document.hidden&&c()});const g=new q,m=new q,f=new q,v=new q("#ffdb54");function p(w,b=0){const{look:M}=u,S=n.dissolved(),_=n.all();if(g.copy(w.color),!o.drink)_.length&&M.mix(_,1,g).multiplyScalar(.6);else if(S.length){const L=S.reduce((P,z)=>P+z.ml,0);g.lerp(M.mix(S,2,f),Math.min(.5,1.8*L/(L+o.drink)))}const k=n.mangoBase();return k&&e.finish&&(!o.drink&&n.layers.length===1&&g.set("#ffad0a"),b&&g.lerp(v,.54*Math.min(1,k.ml/104)*b/o.drink)),m.copy(g),_.length&&m.lerp(M.mix(_,2,f),Math.min(.8,1.9*n.total/o.total)),{...w,color:g}}function y(w){l+=w,n.step(w),s&&!n.pouring&&c();const b=n.full;for(const[M,S]of r)S.disabled!==b&&(S.disabled=b),S.classList.toggle("added",n.all().some(_=>_.item===M))}function d(w,b){var S;const M=e.finish&&n.mangoBase();(S=e.finish)==null||S.puree(M?n.shape(M,b).top:0,w),e.jam.update(n,{remaining:b,level:w,time:l,opaqueBase:!!M})}function x(){c(),i.currentTime=0,n.reset()}const u={snapshot:n.snapshot,restore:w=>n.restore(w,qe),look:e.jam,step:y,draw:d,dress:p,reset:x,stop:c,color:m,clear(){c(),n.flush()},ingredients:()=>n.all().map(w=>w.item.id),get support(){const w=n.mangoBase();return w?n.shape(w).top:0},get total(){return n.total},get active(){return s==null?void 0:s.item}};return u}function ns({pipeline:e,isReady:o,mobile:t}){const a=e.liquidCup;let n=!1;const r=$r({...a,get jamReserve(){return!n&&(t!=null&&t.matches)?Ae:0}}),i=Yo.find(u=>u.id==="tea-matcha"),s=bt.find(u=>u.id==="milk-coconut"),{state:l}=r;let c=null,h=0,g;const m=[],f=uo("./sounds/pour-v31.mp3");f.preload="auto",f.loop=!0;const v=os({pipeline:e,liquid:l,isReady:o,onStart:p});function p(){c&&(f.pause(),c.button.classList.remove("pouring"),c=null)}function y(u,w,b){!o()||c||(v.clear(),!l.drinkFull&&(b!==void 0&&w.setPointerCapture(b),c={item:u,button:w,pointerId:b},w.classList.add("pouring"),f.error&&f.load(),f.play().catch(M=>{M.name!=="AbortError"&&console.warn("倒入音效播放失败",M)})))}for(const u of Jt){const w=fo({name:u.name,photo:u.id,verb:"倒入",vessel:u.vessel});w.dataset.pour=u.id,Wt(u.id,w),m.push(w),w.addEventListener("pointerdown",b=>{b.button===0&&(b.preventDefault(),y(u,w,b.pointerId))});for(const b of["pointerup","pointercancel","lostpointercapture"])w.addEventListener(b,M=>{(c==null?void 0:c.pointerId)===M.pointerId&&p()});w.addEventListener("contextmenu",b=>b.preventDefault()),w.addEventListener("keydown",b=>{[" ","Enter"].includes(b.key)&&(b.preventDefault(),b.repeat||y(u,w))});for(const b of["keyup","blur"])w.addEventListener(b,M=>{(c==null?void 0:c.button)===w&&c.pointerId===void 0&&(b==="blur"||[" ","Enter"].includes(M.key))&&p()})}window.addEventListener("blur",p),window.addEventListener("pagehide",p),document.addEventListener("visibilitychange",()=>{document.hidden&&p()});function d(u,w,b){var k;b||v.step(u);const M=c==null?void 0:c.item;g=v.dress(r.update(u,M,92*u),r.volume(s)),h=M?1:Math.max(0,h-u*.75);const S=b?b.level(l.total,a):l.height+a.floor,_=Math.min(1,l.milk/55,r.volume(i)/55);return(k=e.finish)==null||k.update(_*r.volume(i)/Math.max(1,l.base),S),e.updateLiquid({levelCm:S,appearance:g,flow:M,time:w*.001,agitation:h},u),v.draw(S,(b==null?void 0:b.remaining)??1),M&&(c.button.classList.add("added"),l.drinkFull&&p()),S}function x(){p(),f.currentTime=0,r.reset(),v.reset();for(const u of m)u.classList.remove("added");h=0,d(0,0)}return x(),{finish:e.finish,state:l,update:d,reset:x,jam:v,color:v.color,snapshot(){return{volumes:Jt.filter(u=>r.volume(u)>0).map(u=>[u.id,r.volume(u)]),jam:v.snapshot()}},restore(u){x(),n=!0;try{v.restore(u.jam);for(const{id:w,ml:b}of u.volumes)r.update(0,Jt.find(M=>M.id===w),b);r.update(4),d(0,0)}finally{n=!1}},ingredients(){return[...Jt.filter(u=>r.volume(u)>0).map(u=>u.id),...v.ingredients()]},stop(){p(),v.clear()},get active(){return(c==null?void 0:c.item)??(v.active&&{name:v.active.name+"果酱"})}}}/*! Boba Bar — Copyright (c) 2026 Techartist. MIT License.
 * Upstream a4bbb89dacb9a2ce4942df1815faadce17ca74a2.
 * Full license: /licenses/boba-bar-MIT.txt and THIRD_PARTY_NOTICES.md. */const as=1,is=[[.59719,.35458,.04823],[.076,.90834,.01566],[.0284,.13383,.83777]],rs=[[1.60475,-.53108,-.07367],[-.10208,1.10813,-.00605],[-.00327,-.07276,1.07602]],Kn=e=>{const[o,t,a]=e[0],[n,r,i]=e[1],[s,l,c]=e[2],h=r*c-i*l,g=-(n*c-i*s),m=n*l-r*s,f=o*h+t*g+a*m;return[[h/f,-(t*c-a*l)/f,(t*i-a*r)/f],[g/f,(o*c-a*s)/f,-(o*i-a*n)/f],[m/f,-(o*l-t*s)/f,(o*r-t*n)/f]]},ss=Kn(is),ls=Kn(rs),mn=(e,o)=>[0,1,2].map(t=>e[t][0]*o[0]+e[t][1]*o[1]+e[t][2]*o[2]);function cs(e){e=Math.min(Math.max(e,0),.985);const o=1-.983729*e,t=.0245786-.432951*e,a=-90537e-9-.238081*e;return(-t+Math.sqrt(t*t-4*o*a))/(2*o)}const eo=new q;function _e(e,o=new q){eo.set(e);const t=[Math.min(eo.r,.97),Math.min(eo.g,.97),Math.min(eo.b,.97)],a=mn(ls,t).map(cs),n=mn(ss,a).map(r=>Math.max(r,0)*.6/as);return o.setRGB(n[0],n[1],n[2],Sa)}/*! Boba Bar — Copyright (c) 2026 Techartist. MIT License.
 * Upstream a4bbb89dacb9a2ce4942df1815faadce17ca74a2.
 * Full license: /licenses/boba-bar-MIT.txt and THIRD_PARTY_NOTICES.md. */const te=128;function us(){const e=[],o=[],t=[];for(let l=0;l<=40;l++)for(let c=0;c<=te;c++){const h=c/te*Math.PI*2;e.push(0,0,0),o.push(h,l/40,0)}for(let l=0;l<40;l++)for(let c=0;c<te;c++){const h=l*(te+1)+c,g=h+1,m=h+te+1,f=m+1;t.push(h,f,g,h,m,f)}const n=e.length/3,r=10;e.push(0,0,0),o.push(0,0,1);for(let l=1;l<=r;l++)for(let c=0;c<=te;c++)e.push(0,0,0),o.push(c/te*Math.PI*2,0,1+l/r);for(let l=0;l<te;l++)t.push(n,n+1+l,n+1+l+1);for(let l=1;l<r;l++)for(let c=0;c<te;c++){const h=n+1+(l-1)*(te+1)+c,g=h+1,m=h+te+1,f=m+1;t.push(h,f,g,h,m,f)}const i=40*(te+1);for(let l=1;l<te-1;l++)t.push(i,i+l+1,i+l);const s=new ot;return s.setAttribute("position",new fe(e,3)),s.setAttribute("aP",new fe(o,3)),s.setIndex(t),s.boundingSphere=new jo(new B(0,.8,0),1.2),s}function ds(e=28){const o=[],t=[],a=[];o.push(0,0,0),t.push(0,0,0);for(let r=1;r<=e;r++)for(let i=0;i<=te;i++)o.push(0,0,0),t.push(i/te*Math.PI*2,Math.pow(r/e,.8),0);for(let r=0;r<te;r++)a.push(0,1+r+1,1+r);for(let r=1;r<e;r++)for(let i=0;i<te;i++){const s=1+(r-1)*(te+1)+i,l=s+1,c=s+te+1,h=c+1;a.push(s,h,c,s,l,h)}const n=new ot;return n.setAttribute("position",new fe(o,3)),n.setAttribute("aP",new fe(t,3)),n.setIndex(a),n.boundingSphere=new jo(new B(0,.8,0),1.2),n}const fs=`
  attribute vec3 aP;
  uniform float uLqBottom, uLqLevel, uLqR0, uLqK;
  uniform vec2 uLqTilt;
  varying vec3 vLocal;
  void main(){
    vec2 dir = vec2(cos(aP.x), sin(aP.x));
    vec3 p;
    if (aP.z > 0.5) { // bottom cap: aP.z = 1 + radial fraction
      float rr = (uLqR0 + uLqK * uLqBottom) * (aP.z - 1.0);
      p = vec3(dir.x * rr, uLqBottom, dir.y * rr);
    } else {
      float rTop = uLqR0 + uLqK * uLqLevel;
      float yTop = uLqLevel + dot(uLqTilt, dir * rTop);
      float y = mix(uLqBottom, yTop, aP.y);
      float r = uLqR0 + uLqK * y;
      p = vec3(dir.x * r, y, dir.y * r);
    }
    vLocal = p;
    gl_Position = projectionMatrix * modelViewMatrix * vec4(p, 1.0);
  }`,hs=`
  ${je}
  ${Ut}
  varying vec3 vLocal;
  void main(){
    vec3 p = vLocal;
    vec3 c = (uLqInv * vec4(cameraPosition, 1.0)).xyz;
    vec3 d = normalize(c - p);
    vec3 p0 = p + d * 0.01;
    float t = bbExit(p0, d) + 0.01;
    vec3 pin = p + d * t;
    vec4 L = bbLayer(pin - d * min(t * 0.5, 0.02));
    float amt = 1.0 - exp(-L.w * t);
    vec3 back = uBackCol * mix(vec3(1.0), bbTint(L.rgb) * 0.92, clamp(t * 3.0, 0.0, 1.0));
    // a little lensing glow in clear drinks
    back *= 1.0 + 0.25 * exp(-pow(length(p.xz) / max(bbR(p.y), 0.01), 2.0) * 2.0);
    vec3 col = mix(back, bbShade(L.rgb, pin, bbEntryNormal(pin)), amt);
    gl_FragColor = vec4(col, 1.0);
    #include <tonemapping_fragment>
    #include <colorspace_fragment>
  }`,ps=`
  attribute vec3 aP;
  uniform float uLqLevel, uLqR0, uLqK;
  uniform vec2 uLqTilt;
  varying vec3 vLocal;
  void main(){
    vec2 dir = vec2(cos(aP.x), sin(aP.x));
    float rTop = uLqR0 + uLqK * uLqLevel;
    vec2 xz = dir * rTop * aP.y;
    float y = uLqLevel + dot(uLqTilt, xz);
    y += smoothstep(0.9, 1.0, aP.y) * 0.006; // meniscus
    vec3 p = vec3(xz.x, y, xz.y);
    vLocal = p;
    gl_Position = projectionMatrix * modelViewMatrix * vec4(p, 1.0);
  }`,ms=`
  ${je}
  ${Ut}
  uniform vec4 uRip[8];
  uniform vec4 uPourHit; // xz, strength, radius
  varying vec3 vLocal;
  void main(){
    vec3 p = vLocal;
    vec3 c = (uLqInv * vec4(cameraPosition, 1.0)).xyz;
    vec3 v = normalize(c - p);
    vec3 d = -v;
    float t = bbExit(p + d * 0.004, d) + 0.004;
    vec4 L = bbLayer(p + d * min(t * 0.5, 0.02));
    float amt = 1.0 - exp(-L.w * t);
    vec3 back = uBackCol * bbTint(L.rgb) * 0.8;
    vec3 col = mix(back, bbShade(L.rgb, p, vec3(0.0, 1.0, 0.0)) * 0.9, amt);
    // surface normal: slosh tilt + ripples + pour churn
    vec3 n = normalize(vec3(-uLqTilt.x, 1.0, -uLqTilt.y));
    vec2 g = vec2(0.0);
    for (int i = 0; i < 8; i++) {
      vec4 r = uRip[i];
      float age = uTime - r.z;
      if (r.w <= 0.0 || age < 0.0 || age > 2.5) continue;
      vec2 q = p.xz - r.xy;
      float dd = length(q) + 1e-4;
      float front = age * 0.55;
      float env = exp(-age * 1.8) * smoothstep(front + 0.05, front - 0.05, dd) * r.w;
      g += (q / dd) * cos(dd * 70.0 - age * 22.0) * env * 0.35;
    }
    float churn = 0.0;
    if (uPourHit.z > 0.0) {
      vec2 q = p.xz - uPourHit.xy;
      churn = exp(-dot(q, q) / (uPourHit.w * uPourHit.w)) * uPourHit.z;
      g += vec2(bb_snoise(vec3(p.xz * 40.0, uTime * 6.0)), bb_snoise(vec3(p.zx * 40.0, uTime * 6.0 + 3.0))) * churn * 0.5;
      col = mix(col, col * 1.12 + 0.03, churn * 0.6);
    }
    g += vec2(bb_snoise(vec3(p.xz * 9.0, uTime * 0.4)), bb_snoise(vec3(p.zx * 9.0 + 5.0, uTime * 0.4))) * 0.02;
    n = normalize(n + vec3(g.x, 0.0, g.y));
    float fres = 0.02 + 0.98 * pow(1.0 - max(dot(n, v), 0.0), 5.0);
    vec3 r = reflect(-v, n);
    vec3 sky = mix(vec3(0.85, 0.83, 0.82), vec3(1.6), smoothstep(0.1, 0.9, r.y));
    col = mix(col, sky, clamp(fres, 0.0, 1.0) * 0.6);
    vec3 h = normalize(uKeyDir + v);
    col += vec3(1.0, 0.97, 0.94) * pow(max(dot(n, h), 0.0), 220.0) * 2.0;
    // soft edge band where it meets the wall
    float edgeT = length(p.xz) / bbR(p.y);
    col *= 1.0 - 0.12 * smoothstep(0.85, 1.0, edgeT);
    gl_FragColor = vec4(col, 1.0);
    #include <tonemapping_fragment>
    #include <colorspace_fragment>
  }`,vs=`
  ${je}
  ${Ut}
  uniform float uSyrupProg, uSyrupAmt, uSyrupTop;
  uniform vec3 uThin, uThick;
  varying vec3 vLocal;
  float bbStripes(vec3 p, out float thick){
    float ang = atan(p.z, p.x);
    float hN = clamp((p.y - uLqBottom) / (uSyrupTop - uLqBottom), 0.0, 1.0);
    vec3 cq = vec3(cos(ang), p.y * 0.8, sin(ang));
    // main tiger stripes: wavy, leaning, thin at the top and fat where the syrup collected
    float N = 8.0;
    float wob = bb_snoise(cq * 1.2 + 2.0) * 0.5 + bb_snoise(cq * 3.3 + 7.0) * 0.15;
    float x = (ang / 6.2831853 + 0.5) * N + wob + p.y * 0.55;
    float id = mod(floor(x), N);
    float f = fract(x) - 0.5;
    float wTop = 0.05 + 0.06 * bb_hash(id);
    float wBot = 0.27 + 0.15 * bb_hash(id + 1.0);
    float w = mix(wBot, wTop, pow(hN, 0.75)) * (1.0 + 0.4 * bb_snoise(cq * vec3(2.4, 7.0, 2.4) + 11.0));
    float startH = 0.8 + 0.17 * bb_hash(id + 3.0);
    float speed = 0.8 + 0.45 * bb_hash(id + 9.0);
    float front = startH - uSyrupProg * speed * 1.35;
    float growing = 1.0 - step(0.999, uSyrupProg);
    float bulb = smoothstep(0.07, 0.0, hN - front) * step(front, hN) * growing;
    w *= 1.0 + 0.9 * bulb;
    w *= smoothstep(startH + 0.02, startH - 0.14, hN);
    float vis = step(front, hN);
    float cov = smoothstep(w, w - 0.045, abs(f)) * vis;
    float th = clamp(1.0 - pow(abs(f) / max(w, 0.005), 2.0), 0.0, 1.0) * vis * smoothstep(0.0, 0.12, w);
    // thin drips between the stripes
    float x2 = (ang / 6.2831853 + 0.5) * 15.0 - p.y * 1.4 + bb_snoise(cq * 2.0 + 21.0) * 0.7;
    float f2 = fract(x2) - 0.5;
    float id2 = mod(floor(x2), 15.0);
    float w2 = 0.05 + 0.06 * bb_hash(id2 + 17.0);
    float st2 = 0.55 + 0.3 * bb_hash(id2 + 5.0);
    float fr2 = st2 - uSyrupProg * (0.7 + 0.4 * bb_hash(id2)) * 1.0;
    w2 *= smoothstep(st2 + 0.02, st2 - 0.1, hN) * (1.0 + 0.8 * smoothstep(0.05, 0.0, hN - fr2) * growing);
    float vis2 = step(fr2, hN) * step(0.4, bb_hash(id2 + 31.0));
    float cov2 = smoothstep(w2, w2 - 0.035, abs(f2)) * vis2;
    // pooled syrup at the bottom
    float pool = smoothstep(0.07 + 0.03 * bb_snoise(cq * 3.0), 0.02, hN) * clamp(uSyrupProg * 1.6 - 0.45, 0.0, 1.0) * 0.0;
    thick = max(max(th, cov2 * 0.4), pool);
    return max(max(cov, cov2), pool);
  }
  void main(){
    vec3 p = vLocal;
    float thick;
    float cov = bbStripes(p, thick) * uSyrupAmt;
    if (cov < 0.02) discard;
    vec3 c = (uLqInv * vec4(cameraPosition, 1.0)).xyz;
    vec3 v = normalize(c - p);
    // what is behind the syrup: the drink (seen from just inside the wall) or the far side
    vec3 behind = uBackCol * 0.95;
    vec2 rd = normalize(p.xz);
    vec3 n0 = normalize(vec3(rd.x, -uLqK, rd.y));
    if (uLqOn > 0.5 && p.y < bbTopY(p.xz)) {
      vec3 pin = vec3(rd.x * (bbR(p.y) - 0.006), p.y, rd.y * (bbR(p.y) - 0.006));
      vec3 d = -v;
      float t = bbExit(pin, d);
      vec4 L = bbLayer(pin + d * min(t * 0.5, 0.02));
      float amt = 1.0 - exp(-L.w * t);
      behind = mix(uBackCol * bbTint(L.rgb), bbShade(L.rgb, pin, n0), amt);
    }
    // bump from thickness for glossy ridges
    float th = clamp(thick, 0.0, 1.0);
    vec3 dpx = dFdx(p), dpy = dFdy(p);
    float dtx = dFdx(th), dty = dFdy(th);
    vec3 grad = dtx * dpx / max(dot(dpx, dpx), 1e-9) + dty * dpy / max(dot(dpy, dpy), 1e-9);
    vec3 bn = normalize(n0 - grad * 0.01);
    vec3 alb = mix(uThin, uThick, smoothstep(0.0, 0.85, th));
    float a = mix(0.5, 0.97, smoothstep(0.0, 0.6, th));
    float wrap = dot(bn, uKeyDir) * 0.5 + 0.5;
    vec3 lit = alb * (0.75 + 0.35 * wrap);
    vec3 col = mix(behind, lit, a * cov);
    vec3 h = normalize(uKeyDir + v);
    col += vec3(1.0, 0.92, 0.8) * pow(max(dot(bn, h), 0.0), 90.0) * 0.6 * cov;
    gl_FragColor = vec4(col, 1.0);
    #include <tonemapping_fragment>
    #include <colorspace_fragment>
  }`,gs=`
  varying vec3 vLocal;
  void main(){ vLocal = position; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }`,bs=`
  uniform vec3 uA, uB;      // top, bottom (world)
  uniform float uRad, uTime, uHead, uTail;
  varying vec3 vW; varying vec3 vN; varying float vY;
  void main(){
    float y = position.y; // 0 bottom .. 1 top
    vec3 axis = mix(uB, uA, y);
    float taper = mix(0.62, 1.0, pow(y, 0.6));
    float wob = sin(y * 26.0 - uTime * 22.0) * 0.12 + sin(y * 61.0 - uTime * 37.0) * 0.06;
    vec2 dir = normalize(position.xz + 1e-5);
    float r = uRad * taper * (1.0 + wob * 0.35);
    vec3 off = vec3(sin(y * 9.0 + uTime * 3.0), 0.0, cos(y * 7.0 + uTime * 2.6)) * 0.004 * (1.0 - y);
    vec3 w = axis + vec3(dir.x * r, 0.0, dir.y * r) + off;
    vW = w; vN = normalize(vec3(dir.x, 0.0, dir.y)); vY = y;
    gl_Position = projectionMatrix * viewMatrix * vec4(w, 1.0);
  }`,ys=`
  ${je}
  ${Ut}
  uniform vec3 uCol;
  uniform float uHead, uTail;
  uniform float uTime2;
  varying vec3 vW; varying vec3 vN; varying float vY;
  void main(){
    if (vY < uHead || vY > uTail) discard;
    vec3 v = normalize(cameraPosition - vW);
    float ndv = abs(dot(vN, v));
    float flow = bb_snoise(vec3(atan(vN.z, vN.x) * 2.0, vW.y * 9.0 + uTime2 * 14.0, 0.0));
    vec3 col = uCol * (0.82 + 0.22 * ndv + 0.07 * flow);
    float rim = pow(1.0 - ndv, 3.0);
    col = mix(col, vec3(1.35), rim * 0.35);
    vec3 h = normalize(normalize(vec3(-0.5, 0.6, 0.62)) + v);
    col += pow(max(dot(vN, h), 0.0), 60.0) * 0.8;
    col = bbLiquidApply(col, vW);
    gl_FragColor = vec4(col, 1.0);
    #include <tonemapping_fragment>
    #include <colorspace_fragment>
  }`;function ws(e){const o=e.local,t=new Me;o.add(t),N.uLqR0.value=Rt,N.uLqK.value=jt,N.uLqBottom.value=E.floorIn+.002,N.uLqLevel.value=N.uLqBottom.value;const a=new O(us(),new be({uniforms:N,vertexShader:fs,fragmentShader:hs,side:zt}));a.frustumCulled=!1,t.add(a);const n=Array.from({length:8},()=>new yt(0,0,-10,0)),r={...N,uRip:{value:n},uPourHit:{value:new yt(0,0,0,.06)}},i=new O(ds(),new be({uniforms:r,vertexShader:ps,fragmentShader:ms}));i.frustumCulled=!1,t.add(i);let s=0;const l={...N,uSyrupProg:{value:0},uSyrupAmt:{value:0},uSyrupTop:{value:E.H-.12},uThin:{value:new q},uThick:{value:new q}},c=[];for(let C=E.floorIn+.004;C<=E.H-.05;C+=.02)c.push(new W(ft(C)-.0018,C));const h=new Re(c.reverse(),160,Math.PI,Math.PI*2),g=new O(h,new be({uniforms:l,vertexShader:gs,fragmentShader:vs,side:Bt}));g.visible=!1,t.add(g);const m={uFoamBase:{value:1.3},uFoamProg:{value:0},uFoamThick:{value:.2},uLqR0:N.uLqR0,uLqK:N.uLqK,uT:N.uTime},f=(()=>{const F=[],H=[],V=[];for(let ne=0;ne<=46;ne++)for(let Q=0;Q<=128;Q++){const Le=Math.min(1,ne/40),nt=ne>40?(ne-40)/6:0;F.push(Le,Q/128*Math.PI*2,nt),H.push(0,0,0)}for(let ne=0;ne<46;ne++)for(let Q=0;Q<128;Q++){const Le=ne*129+Q,nt=Le+1,ye=Le+128+1,we=ye+1;V.push(Le,we,ye,Le,nt,we)}const Z=new ot;return Z.setAttribute("position",new fe(H,3)),Z.setAttribute("aP",new fe(F,3)),Z.setAttribute("normal",new fe(new Float32Array(H.length),3)),Z.setIndex(V),Z.boundingSphere=new jo(new B(0,1.3,0),.8),Z})(),v=new ce({color:_e("#e9d9b9"),roughness:.55,sheen:.5,sheenColor:new q("#fff4dc"),sheenRoughness:.5,clearcoat:.1,clearcoatRoughness:.4,envMapIntensity:.7});v.onBeforeCompile=C=>{Object.assign(C.uniforms,m),C.vertexShader=C.vertexShader.replace("#include <common>",`#include <common>
        attribute vec3 aP;
        uniform float uFoamBase, uFoamProg, uFoamThick, uLqR0, uLqK, uT;
        varying vec3 vFoamP;
        ${je}
        vec3 foamPos(float rn, float a, float sk){
          float prog = uFoamProg;
          float spread = mix(0.22, 1.0, smoothstep(0.0, 0.75, prog));
          float rWall = (uLqR0 + uLqK * uFoamBase) + 0.003;
          float R = rWall * spread;
          vec2 dir = vec2(cos(a), sin(a));
          float thick = uFoamThick * smoothstep(0.0, 0.55, prog);
          float dome = (1.0 - rn * rn) * (0.05 + 0.1 * (1.0 - spread));
          vec3 nq = vec3(dir * rn * 2.2, 0.0);
          float bumps = bb_snoise(nq + vec3(0.0, 0.0, 1.7)) * 0.016 + bb_snoise(nq * 3.1 + 4.0) * 0.006;
          float spiral = 0.5 + 0.5 * sin(rn * 26.0 + a * 1.0 + 1.5);
          float ridge = pow(spiral, 3.0) * 0.022 * smoothstep(1.0, 0.25, rn);
          float edgeRound = sqrt(max(0.0, 1.0 - pow(max(rn - 0.86, 0.0) / 0.14, 2.0)));
          float hTop = (thick * (0.72 + 0.28 * edgeRound) + dome * smoothstep(0.0, 0.4, prog) + (bumps + ridge) * smoothstep(0.1, 0.6, prog)) ;
          float y = uFoamBase + hTop;
          float r = R * rn;
          if (sk > 0.0) { y = mix(uFoamBase + hTop, uFoamBase - 0.035, sk); r = R; }
          return vec3(dir.x * r, y, dir.y * r);
        }`).replace("#include <beginnormal_vertex>",`
        vec3 fp = foamPos(aP.x, aP.y, aP.z);
        float e = 0.004;
        vec3 fr = aP.z > 0.0 ? foamPos(aP.x, aP.y, min(1.0, aP.z + 0.05)) - fp : foamPos(min(1.0, aP.x + e), aP.y, 0.0) - foamPos(max(0.0, aP.x - e), aP.y, 0.0);
        vec3 fa = foamPos(aP.x, aP.y + 0.02, aP.z) - foamPos(aP.x, aP.y - 0.02, aP.z);
        if (aP.x < 0.001 && aP.z == 0.0) { fa = vec3(0.0, 0.0, 1.0); fr = vec3(1.0, 0.0, 0.0); }
        vec3 objectNormal = normalize(cross(fa, fr));
        if (aP.z > 0.0) objectNormal = normalize(vec3(fp.x, 0.0, fp.z));`).replace("#include <begin_vertex>","vec3 transformed = fp; vFoamP = fp;"),C.fragmentShader=C.fragmentShader.replace("#include <common>",`#include <common>
varying vec3 vFoamP;
uniform float uT;
${je}`).replace("#include <normal_fragment_maps>",`#include <normal_fragment_maps>
        {
          vec3 q = vFoamP * 70.0;
          float n1 = bb_snoise(q) + 0.5 * bb_snoise(q * 2.7), n2 = bb_snoise(q + 17.0) + 0.5 * bb_snoise(q * 2.7 + 9.0);
          normal = normalize(normal + vec3(n1, n2 * 0.5, n2) * 0.32);
        }`).replace("#include <color_fragment>",`#include <color_fragment>
        diffuseColor.rgb *= 0.9 + 0.1 * bb_snoise(vFoamP * 140.0) + 0.06 * bb_snoise(vFoamP * 22.0);`)},v.customProgramCacheKey=()=>"bbFoam";const p=new O(f,v);p.frustumCulled=!1,p.visible=!1,t.add(p);const y={...N,uA:{value:new B},uB:{value:new B},uRad:{value:.03},uHead:{value:0},uTail:{value:1},uCol:{value:new q},uTime2:{value:0}},d=new Ft(1,1,1,28,80,!0).translate(0,.5,0),x=new O(d,new be({uniforms:y,vertexShader:bs,fragmentShader:ys}));x.frustumCulled=!1,x.visible=!1;const u=40,w=Ee(new ce({color:16777215,roughness:.12,clearcoat:1,clearcoatRoughness:.05}),{key:"splash"}),b=new qt(new To(1,12,8),w,u);b.frustumCulled=!1,b.count=0;const M=Array.from({length:u},()=>({p:new B,v:new B,life:0,r:0}));let S=0;const _=new Dt,k=new oo,L=new B,P={level:N.uLqBottom.value,pour:null,foamOn:!1},z=new B,R=new B;return{group:t,wall:a,top:i,syrup:g,foam:p,stream:x,splash:b,SY:l,FO:m,TU:r,state:P,get bottom(){return N.uLqBottom.value},addRipple(C,j,D=1){n[s].set(C,j,N.uTime.value,D),s=(s+1)%8},emitSplash(C,j,D=6,F=1){for(let H=0;H<D;H++){const V=M[S];S=(S+1)%u,V.p.copy(C);const Z=Math.random()*Math.PI*2,ne=(.35+Math.random()*.6)*F;V.v.set(Math.cos(Z)*ne*.6,(1.1+Math.random()*1.1)*F,Math.sin(Z)*ne*.6),V.life=.35+Math.random()*.4,V.r=.006+Math.random()*.012}w.color.copy(j)},setStream({on:C,x:j=.12,z:D=.04,color:F,radius:H=.03}){F&&y.uCol.value.copy(F),y.uRad.value=H,P.pour=P.pour||{x:j,z:D},P.pour.x=j,P.pour.z=D,x.visible=C},streamUniforms:y,update(C,j){N.uLqOn.value=P.level>N.uLqBottom.value+.012?1:0,N.uLqLevel.value=P.level,a.visible=i.visible=N.uLqOn.value>.5,y.uTime2.value+=C;let D=0;for(const F of M){if(F.life<=0)continue;F.life-=C,F.v.y-=9*C,F.p.addScaledVector(F.v,C);const H=Math.max(0,Math.min(1,F.life*5));L.setScalar(F.r*H),_.compose(F.p,k,L),b.setMatrixAt(D++,_)}b.count=D,b.instanceMatrix.needsUpdate=!0,x.visible&&P.pour?(z.set(P.pour.x,0,P.pour.z),R.copy(z).applyMatrix4(N.uLqInv.value),r.uPourHit.value.set(R.x,R.z,Math.min(1,y.uRad.value*30),.07)):r.uPourHit.value.z=Math.max(0,r.uPourHit.value.z-C*3)}}}class xs extends Ot{constructor(){super(),this.name="RoomEnvironment";const o=new Cn;o.deleteAttribute("uv");const t=new Ye({side:zt}),a=new Ye,n=new _a(16777215,900,28,2);n.position.set(.418,16.199,.3),this.add(n);const r=new O(o,t);r.position.set(-.757,13.219,.717),r.scale.set(31.713,28.305,28.591),this.add(r);const i=new qt(o,a,6),s=new La;s.position.set(-10.906,2.009,1.846),s.rotation.set(0,-.195,0),s.scale.set(2.328,7.905,4.651),s.updateMatrix(),i.setMatrixAt(0,s.matrix),s.position.set(-5.607,-.754,-.758),s.rotation.set(0,.994,0),s.scale.set(1.97,1.534,3.955),s.updateMatrix(),i.setMatrixAt(1,s.matrix),s.position.set(6.167,.857,7.803),s.rotation.set(0,.561,0),s.scale.set(3.927,6.285,3.687),s.updateMatrix(),i.setMatrixAt(2,s.matrix),s.position.set(-2.017,.018,6.124),s.rotation.set(0,.333,0),s.scale.set(2.002,4.566,2.064),s.updateMatrix(),i.setMatrixAt(3,s.matrix),s.position.set(2.291,-.756,-2.621),s.rotation.set(0,-.286,0),s.scale.set(1.546,1.552,1.496),s.updateMatrix(),i.setMatrixAt(4,s.matrix),s.position.set(-2.193,-.369,-5.547),s.rotation.set(0,.516,0),s.scale.set(3.875,3.487,2.986),s.updateMatrix(),i.setMatrixAt(5,s.matrix),this.add(i);const l=new O(o,ct(50));l.position.set(-16.116,14.37,8.208),l.scale.set(.1,2.428,2.739),this.add(l);const c=new O(o,ct(50));c.position.set(-16.109,18.021,-8.207),c.scale.set(.1,2.425,2.751),this.add(c);const h=new O(o,ct(17));h.position.set(14.904,12.198,-1.832),h.scale.set(.15,4.265,6.331),this.add(h);const g=new O(o,ct(43));g.position.set(-.462,8.89,14.52),g.scale.set(4.38,5.441,.088),this.add(g);const m=new O(o,ct(20));m.position.set(3.235,11.486,-12.541),m.scale.set(2.5,2,.1),this.add(m);const f=new O(o,ct(100));f.position.set(0,20,0),f.scale.set(1,.1,1),this.add(f)}dispose(){const o=new Set;this.traverse(t=>{t.isMesh&&(o.add(t.geometry),o.add(t.material))});for(const t of o)t.dispose()}}function ct(e){return new ka({color:0,emissive:16777215,emissiveIntensity:e})}/*! Boba Bar — Copyright (c) 2026 Techartist. MIT License.
 * Upstream a4bbb89dacb9a2ce4942df1815faadce17ca74a2.
 * Full license: /licenses/boba-bar-MIT.txt and THIRD_PARTY_NOTICES.md. */const vn=`
float bbDither(vec2 p){ return fract(sin(dot(p, vec2(12.9898, 78.233))) * 43758.5453) - 0.5; }
`;function gn(e,o){var b;const t=new Ln(e),a=new xs,n=M=>{const S=new At({color:16777215});return S.color.setScalar(M),S},r=new Cn,i=(M,S,_,k,L,P,z)=>{const R=new O(r,n(P));R.position.set(M,S,_),R.scale.set(k,L,.1),R.rotation.y=z,a.add(R)};i(-9.5,9,8.5,1.8,16,30,Math.atan2(9.5,-8.5)),i(10.5,9.5,-2.5,1.2,15,24,Math.atan2(-10.5,2.5)),i(6.5,8,11.5,.9,12,14,Math.atan2(-6.5,-11.5));const s=t.fromScene(a,.025).texture;o.environment=s,o.environmentIntensity=.75,o.environmentRotation=new Sn(0,.35,0),(b=a.dispose)==null||b.call(a);const l=new no(16774378,1.7);l.position.set(-2.6,4.2,3.4),o.add(l);const c=new no(16777215,1.1);c.position.set(3,3.2,-3.4),o.add(c);const h=new kn(16777215,15915208,.35);o.add(h);const g={uTop:{value:new q},uHorizon:{value:new q},uFloorNear:{value:new q},uCup:{value:new B},uLift:{value:0},uBaseR:{value:.3},uShadowDir:{value:new W(.55,-.83).normalize()},uShadowLen:{value:1.25},uShadowAmt:{value:1},uCaustic:{value:new q(1,.8,.6)},uCausticAmt:{value:0}},m=new O(new To(60,48,24),new be({side:zt,depthWrite:!1,uniforms:g,vertexShader:`
        varying vec3 vDir;
        void main(){ vDir = normalize(position); gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }`,fragmentShader:`
        uniform vec3 uTop, uHorizon, uFloorNear;
        varying vec3 vDir;
        ${vn}
        void main(){
          float e = vDir.y;
          vec3 col = mix(uHorizon, uTop, smoothstep(0.0, 0.5, e));
          float glow = exp(-pow(acos(clamp(dot(vDir, normalize(vec3(0.02, 0.06, -1.0))), -1.0, 1.0)) / 0.42, 2.0));
          float up = smoothstep(0.0, 0.25, e);
          col *= 1.0 + 0.16 * glow * up;
          col *= 1.0 - 0.10 * smoothstep(0.15, 0.9, abs(vDir.x)) * up;
          gl_FragColor = vec4(col, 1.0);
          #include <tonemapping_fragment>
          #include <colorspace_fragment>
          gl_FragColor.rgb += bbDither(gl_FragCoord.xy) / 255.0;
        }`}));m.renderOrder=-10,o.add(m);const f=new O(new Yt(60,96).rotateX(-Math.PI/2),new be({uniforms:g,vertexShader:`
        varying vec3 vW;
        void main(){ vec4 w = modelMatrix * vec4(position, 1.0); vW = w.xyz; gl_Position = projectionMatrix * viewMatrix * w; }`,fragmentShader:`
        uniform vec3 uTop, uHorizon, uFloorNear, uCup, uCaustic;
        uniform float uLift, uBaseR, uShadowLen, uShadowAmt, uCausticAmt;
        uniform vec2 uShadowDir;
        varying vec3 vW;
        ${vn}
        void main(){
          float r = length(vW.xz);
          vec3 col = mix(uFloorNear, uHorizon, smoothstep(1.0, 26.0, r));
          col *= 1.0 - 0.08 * smoothstep(2.0, 9.0, abs(vW.x)) * (1.0 - smoothstep(10.0, 26.0, r));
          float pool = exp(-dot(vW.xz - vec2(-0.3, -0.4), vW.xz - vec2(-0.3, -0.4)) / 7.0);
          col *= 1.0 + 0.08 * pool;
          // contact + cast shadow
          vec2 q = vW.xz - uCup.xz;
          float d = length(q);
          float h = uLift;
          float fade = 1.0 - smoothstep(0.0, 1.6, h);
          float core = 1.0 - smoothstep(uBaseR * 0.55, uBaseR * 1.18 + h * 0.9, d);
          float ring = exp(-pow((d - uBaseR * 0.97) / (0.03 + h * 0.4), 2.0));
          vec2 ld = uShadowDir;
          float al = dot(q, ld);
          float alc = clamp(al, 0.0, uShadowLen);
          float perp = length(q - ld * alc);
          float w = uBaseR * 1.05 + alc * 0.18 + h * 0.6;
          float castS = exp(-pow(perp / w, 2.0)) * (1.0 - 0.75 * alc / uShadowLen) * smoothstep(-0.25, 0.25, al + uBaseR * 0.5);
          float shadow = (core * 0.42 + ring * 0.3 + castS * 0.3) * fade * uShadowAmt;
          // light focused through the drink lands inside the cast shadow
          vec2 cc = q - ld * (uBaseR * 1.55);
          float caus = exp(-dot(cc, cc) / 0.07);
          float cring = exp(-pow((length(cc * vec2(1.0, 1.25)) - 0.17) / 0.04, 2.0));
          vec3 lit = col * (1.0 - shadow);
          lit += col * uCaustic * (caus * 0.45 + cring * 0.22) * uCausticAmt * fade;
          gl_FragColor = vec4(lit, 1.0);
          #include <tonemapping_fragment>
          #include <colorspace_fragment>
          gl_FragColor.rgb += bbDither(gl_FragCoord.xy) / 255.0;
        }`}));f.renderOrder=-9,o.add(f);const v={top:new q("#f7e3d2"),hor:new q("#f0cfb5"),near:new q("#f8dcc7")},p={top:new q,hor:new q,near:new q},y={top:new q,hor:new q,near:new q};let d=1,x=1;const u=(M,S)=>{const _=new q(M),k={};_.getHSL(k),S.hor.copy(_),S.top.setHSL(k.h,Math.min(1,k.s*1.12+.04),k.l*.86),S.near.copy(_).lerp(new q("#ffffff"),.16)},w=()=>{_e(v.top,g.uTop.value),_e(v.hor,g.uHorizon.value),_e(v.near,g.uFloorNear.value)};return u("#f6d5bd",v),w(),{uniforms:g,envTex:s,setBackdrop(M,S=1.2){p.top.copy(v.top),p.hor.copy(v.hor),p.near.copy(v.near),u(M,y),d=0,x=Math.max(.001,S)},update(M){if(d<1){d=Math.min(1,d+M/x);const S=d*d*(3-2*d);v.top.copy(p.top).lerp(y.top,S),v.hor.copy(p.hor).lerp(y.hor,S),v.near.copy(p.near).lerp(y.near,S),w()}},currentHorizon:()=>v.hor}}function Ms(e,o){const t=oi();t.attenuationDistance*=o;const a=new Ot;ni(e,a),t.envMap=a.environment;const n=a.children.find(s=>s.isHemisphereLight),r=a.children.filter(s=>s.isDirectionalLight),i=t.onBeforeCompile;return t.onBeforeCompile=s=>{i(s),s.uniforms.pearlDirections={value:r.map(l=>l.position.clone().normalize())},s.uniforms.pearlLightColors={value:r.map(l=>l.color.clone().multiplyScalar(l.intensity))},s.uniforms.pearlSky={value:n.color.clone().multiplyScalar(n.intensity)},s.uniforms.pearlGround={value:n.groundColor.clone().multiplyScalar(n.intensity)},s.fragmentShader=s.fragmentShader.replace("#include <common>",`#include <common>
        uniform vec3 pearlDirections[2], pearlLightColors[2], pearlSky, pearlGround;`).replace("#include <lights_fragment_begin>",`
        DirectionalLight pearlLights[2];
        pearlLights[0] = DirectionalLight(mat3(viewMatrix)*pearlDirections[0], pearlLightColors[0]);
        pearlLights[1] = DirectionalLight(mat3(viewMatrix)*pearlDirections[1], pearlLightColors[1]);
        HemisphereLight pearlHemi[1];
        pearlHemi[0] = HemisphereLight(viewMatrix[1].xyz,pearlSky,pearlGround);
        #define directionalLights pearlLights
        #define hemisphereLights pearlHemi
        #include <lights_fragment_begin>
        #undef directionalLights
        #undef hemisphereLights
      `)},t}function Ss(e){const o=e.material,t=o.onBeforeCompile,a=o.customProgramCacheKey(),n=_n.transmission_pars_fragment.replace("return textureBicubic( transmissionSamplerMap, fragCoord.xy, lod );","return textureLod( transmissionSamplerMap, fragCoord.xy, 0.0 );");o.onBeforeCompile=(r,i)=>{t(r,i),r.fragmentShader=r.fragmentShader.replace("#include <transmission_pars_fragment>",n)},o.customProgramCacheKey=()=>a+"-clear",o.needsUpdate=!0}const _s=.34,Ls=9,Lo=9,ks=1.5,Ps=`
  attribute float along;
  varying float vAlong; varying vec3 vPos; varying vec3 vN;
  void main(){
    vAlong=along; vPos=position; vN=normal;
    gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);
  }`,Cs=`
  uniform vec3 uEnamel;
  uniform float uHead;
  varying float vAlong; varying vec3 vPos; varying vec3 vN;
  float dither(vec2 p){return fract(sin(dot(p,vec2(12.9898,78.233)))*43758.5453)-.5;}
  void main(){
    // One soft key from the upper left, as on the material photographs.
    float side=dot(normalize(vN),normalize(vec3(.62,0.,.78)));
    float light=.80+.24*side;
    light*=mix(.80,1.,smoothstep(0.,.55,vPos.y));
    light*=mix(1.,.80,smoothstep(1.7,2.9,vPos.y));
    // Occlusion gathers in the two vertical corners.
    light*=1.-.10*exp(-pow((abs(vAlong)-1.)/.20,2.));
    if(vPos.z<-.7){
      light*=1.+.10*exp(-dot(vPos.xy-vec2(-.12,1.05),vPos.xy-vec2(-.12,1.05))/.55);
      vec2 h=(vPos.xy-vec2(.26,1.98))/vec2(.34,.30);
      light*=1.-.15*exp(-dot(h,h))*uHead;
    }
    gl_FragColor=vec4(uEnamel*light,1.);
    #include <tonemapping_fragment>
    #include <colorspace_fragment>
    gl_FragColor.rgb+=dither(gl_FragCoord.xy)/255.;
  }`,Es=`
  uniform vec3 uEnamel,uSteel,uSlot;
  uniform float uWide,uBaseR,uShadowLen;
  uniform vec2 uShadowDir;
  varying vec3 vW;
  float dither(vec2 p){return fract(sin(dot(p,vec2(12.9898,78.233)))*43758.5453)-.5;}
  float box(vec2 p,vec2 b,float r){vec2 q=abs(p)-b+r;return length(max(q,0.))+min(max(q.x,q.y),0.)-r;}
  float fillOf(float d,float aa){return 1.-smoothstep(-aa,aa,d);}
  void main(){
    vec2 p=vW.xz;
    float aa=max(.0015,length(fwidth(p))*.6);
    vec3 col=uEnamel*(.93-.20*smoothstep(-.55,-1.12,p.y)-.13*smoothstep(uWide-.34,uWide,abs(p.x)));
    vec2 tray=vec2(uWide*.80,.74);
    float edge=box(p,tray,.13);
    col*=1.-.30*exp(-max(edge,0.)/.035);
    float grain=.985+.03*fract(sin(floor(p.y*420.)*91.7)*437.5);
    float sheen=.90+.24*exp(-pow((p.x+.30*uWide+p.y*.35)/.42,2.));
    vec3 steel=uSteel*grain*sheen;
    // Three rows of rounded slots, leaving a plain rim around the tray.
    vec2 cell=vec2(.088,.44);
    vec2 q=vec2(mod(p.x+cell.x*.5,cell.x)-cell.x*.5,mod(p.y+cell.y*.5,cell.y)-cell.y*.5);
    float field=step(abs(p.x-q.x),tray.x-.10)*step(abs(p.y-q.y),tray.y-.24);
    float slot=box(q,vec2(.021,.175),.021);
    float lip=fillOf(slot-.007,aa)*field;
    steel=mix(steel,steel*1.16,lip);
    steel=mix(steel,uSlot,fillOf(slot,aa)*field);
    steel*=1.+.22*exp(-pow((edge+.012)/.010,2.));
    col=mix(col,steel,fillOf(edge,aa));
    // Contact and cast shadow, matching the direction used by the studio floor.
    float d=length(p);
    float core=1.-smoothstep(uBaseR*.55,uBaseR*1.18,d);
    float ring=exp(-pow((d-uBaseR*.97)/.03,2.));
    float al=dot(p,uShadowDir),alc=clamp(al,0.,uShadowLen);
    float drop=exp(-pow(length(p-uShadowDir*alc)/(uBaseR*1.05+alc*.18),2.))
      *(1.-.75*alc/uShadowLen)*smoothstep(-.25,.25,al+uBaseR*.5);
    col*=1.-(core*.36+ring*.30+drop*.32);
    gl_FragColor=vec4(col,1.);
    #include <tonemapping_fragment>
    #include <colorspace_fragment>
    gl_FragColor.rgb+=dither(gl_FragCoord.xy)/255.;
  }`;function zs(e){const o=[],t=_s,a=e-t,n=-1.15+t;o.push([-e,Lo,1,0,-2.6],[-e,n,1,0,-1.3]);for(let h=1;h<=16;h++){const g=Math.PI*.5*h/16;o.push([-a-t*Math.cos(g),n-t*Math.sin(g),Math.cos(g),Math.sin(g),-1.3+.6*h/16])}for(const[h,g,m,f,v]of[...o].reverse())o.push([-h,g,-m,f,-v]);const r=[],i=[],s=[],l=[];o.forEach(([h,g,m,f,v],p)=>{for(const y of[-.02,Ls])r.push(h,y,g),i.push(m,0,f),s.push(v);if(p){const y=2*p-2;l.push(y,y+2,y+1,y+1,y+2,y+3)}});const c=new ot;return c.setAttribute("position",new fe(r,3)),c.setAttribute("normal",new fe(i,3)),c.setAttribute("along",new fe(s,1)),c.setIndex(l),c}function Ts(){const e=new Me,o=r=>new Re(r.map(([i,s])=>new W(i,s)),96),t=new Ye({color:"#cdc7bc",metalness:1,roughness:.24,envMapIntensity:1.15}),a=new Ye({color:"#2a2724",metalness:.6,roughness:.6});e.add(new O(o([[.205,1.99],[.205,1.955],[.211,1.948],[.222,1.948],[.228,1.955],[.228,2.02],[.224,2.026],[.224,2.034],[.25,2.042],[.254,2.048],[.254,2.2],[.249,2.208],[.236,2.212],[.236,2.224],[.249,2.228],[.254,2.235],[.254,2.3],[.244,2.315],[.15,2.36],[.135,2.38],[.135,6]]),t));const n=new O(new Yt(.206,64).rotateX(Math.PI/2),a);return n.position.y=1.985,e.add(n),e}function Rs(e){e.local.traverse(o=>{if(!o.isMesh)return;const t=o.material,a=t.onBeforeCompile,n=t.customProgramCacheKey();if(!n.startsWith("cupShell"))return;const r=t.blending===Ro;r&&(t.opacity=.3),t.onBeforeCompile=(i,s)=>{a(i,s),i.fragmentShader=r?i.fragmentShader.replace("#include <opaque_fragment>",`
          outgoingLight*=mix(1.,.10,pow(1.-abs(dot(normal,normalize(vViewPosition))),1.4));
          #include <opaque_fragment>`):i.fragmentShader.replace("vec3(0.78, 0.83, 0.88) + vec3(0.03, 0.035, 0.04)","vec3(0.40, 0.385, 0.36)")},t.customProgramCacheKey=()=>n+"-bay",t.needsUpdate=!0})}function js(e,o){const t={value:_e("#e6ddcf")},a={value:1},n=new O(new ot,new be({side:Bt,uniforms:{uEnamel:t,uHead:a},vertexShader:Ps,fragmentShader:Cs}));n.renderOrder=-9;const r={value:1},i=new O(new Eo(12,Lo+2).rotateX(-Math.PI/2).translate(0,5e-4,Lo/2-1),new be({uniforms:{uEnamel:t,uSteel:{value:_e("#bdb5a7")},uSlot:{value:_e("#4a443c")},uWide:r,uBaseR:o.uniforms.uBaseR,uShadowDir:o.uniforms.uShadowDir,uShadowLen:o.uniforms.uShadowLen},vertexShader:`varying vec3 vW;
        void main(){vW=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}`,fragmentShader:Es}));i.renderOrder=-8;const s=Ts();e.add(n,i,s);let l=0;return{fit(c){Math.abs(c-r.value)<.005&&n.geometry.index||(r.value=c,n.geometry.dispose(),n.geometry=zs(c))},update(c,h,g=!1){s.visible=!g,n.scale.set(g?4:1,1,g?4:1),i.scale.z=g?3:1,l+=((h?1:0)-l)*(1-Math.exp(-c*6)),s.position.y=l*ks,a.value=1-l}}}const Is=`
  uniform int jamCount;
  uniform vec4 jamShape[${ge}];  // hanging, top, depth, seed
  uniform vec4 jamFlow[${ge}];   // progress, streaks, swirls, wet
  uniform vec4 jamBlend[${ge}];  // gain, fleck, strength, rests on jam
  uniform vec4 jamHits[${ge}];   // where it landed, where it was covered
  uniform vec3 jamDarks[${ge}], jamFruits[${ge}], jamLights[${ge}];
`,bn=Is+`
  float jamSeed;
  float jamCover; // how much of this point is solid jam
  float pulp(vec3 q){return bb_snoise(q+jamSeed);}
  float blendEdge(float d,float b,float k){
    float t=max(k-abs(d-b),0.)/k;
    return min(d,b)-.25*k*t*t;
  }
  // A broad shoulder feeds a curved ribbon. Its closed end contains a rounded
  // bead of pulp rather than fading into the milk at the thinnest point.
  float ribbon(float a,float y,float at,float reach,float width,float phase,float streaks){
    float drag=smoothstep(0.,1.,clamp(streaks*(1.26-reach)+.15*streaks*streaks,0.,1.));
    if(streaks>=.9999)drag=1.;
    reach*=mix(.035,1.,drag);
    width*=mix(.08,1.,sqrt(drag));
    float t=clamp(y/reach,0.,1.);
    float bend=.073*sin(t*5.2+phase)+.029*sin(t*9.+phase);
    float x=.8*sin(.5*(a-at-bend));
    float neck=width*(.50+1.53*pow(1.-t,2.6)+.08*sin(6.*t+phase));
    float band=length(vec2(x,max(0.,y-reach)))-neck;
    float bead=length(vec2(x,1.08*(y-reach)))-width*.69;
    return blendEdge(band,bead,.014);
  }
  vec3 jamLayer(vec3 base,vec3 p,bool lid,int i){
    vec4 shape=jamShape[i],flow=jamFlow[i],blend=jamBlend[i],hits=jamHits[i];
    bool last=shape.x>.5;
    float progress=flow.x,streaks=flow.y,swirls=flow.z,wet=flow.w;
    float clearMilk=smoothstep(0.,.10,wet);
    float h=last?shape.y-p.y:p.y-uLqBottom;
    float y=h-shape.z;
    if(y>.63)return base;
    if(last&&clearMilk==1.&&h<-.32)return base;
    jamSeed=shape.w;
    vec3 jamDark=jamDarks[i],jamFruit=jamFruits[i],jamLight=jamLights[i];
    vec2 radial=p.xz/max(.001,length(p.xz));
    float a=atan(radial.x,radial.y)+jamSeed*.14;
    vec3 q=vec3(p.x,h,p.z);
    float warp=pulp(q*vec3(4.7,3.6,4.7));
    float broad=pulp(q*vec3(7.2,3.5,7.2)+warp*.58);
    vec3 twist=q+vec3(.024*warp,.028*broad,.022*broad);
    float mid=pulp(twist*vec3(14.,last?7.:13.,14.)+broad*.31);
    float fine=pulp(twist*33.+mid*.28);
    float grain=pulp(q*85.+fine*.25);
    float edge=.066*broad+.034*mid+.014*fine;
    float dist=-1.,spread=1.;
    if(last){
      spread=smoothstep(0.,.25,progress);
      dist=y-edge*spread;
      float angle=a+.023*mid+.012*fine;
      float tail=ribbon(angle,y,.13,.324,.051,.4,streaks);
      tail=min(tail,ribbon(angle,y,-.68,.162,.038,2.,streaks));
      tail=min(tail,ribbon(angle,y,1.05,.218,.045,1.,streaks));
      tail=min(tail,ribbon(angle,y,2.15,.287,.053,3.,streaks));
      tail=min(tail,ribbon(angle,y,-2.65,.136,.048,2.,streaks));
      tail=min(tail,ribbon(angle,y,-1.57,.271,.042,4.,streaks));
      dist=blendEdge(dist-.028*spread,tail,.058*max(.08,spread));
    }
    if(!last||clearMilk>0.){
      // Dense, uneven mounds washed up the wall, with a few trapped fragments.
      float up=last?-h:y;
      float mash=pulp(twist*vec3(13.,8.,13.)+fine*.23);
      float crest=up-edge*swirls;
      crest-=.015+.108*smoothstep(.02,.68,mash+.17*mid);
      crest=blendEdge(crest,.055-.077*mid-.051*fine+max(0.,up-.126),.012);
      crest=mix(up,crest,swirls);
      dist=last?mix(dist,max(dist,crest),clearMilk):crest;
    }
    dist+=.004*grain;
    float core=1.-smoothstep(-.020,.009,dist);
    float wash=(1.-smoothstep(-.01,.095,dist+.013*mid))*.58;
    float veil=(1.-smoothstep(-.009,.033,dist+.009*fine))*.50;
    // Soft crushed fruit suspended in the gel. Keep the v2 exposure.
    float chunks=smoothstep(.10,.55,pulp(twist*19.+.31*fine));
    float richness=clamp(.40+.27*warp+.19*mid+.14*fine+.055*grain+.26*chunks,0.,1.);
    vec3 preserve=mix(jamDark,jamFruit,richness);
    float fleck=smoothstep(.58,.83,grain+.16*fine);
    preserve=mix(preserve,jamLight,fleck*blend.y);
    float key=dot(normalize(vec3(radial.x,.15,radial.y)),uKeyDir);
    float gain=blend.x;
    preserve*=gain*(.91+.17*key+.09*fine+.045*grain);
    // Slight self-shadow at the rounded lip with a thin wet glint.
    float lip=exp(-abs(dist+.008)*130.);
    preserve*=1.-.21*lip;
    preserve+=jamLight*.065*lip*smoothstep(.07,.50,fine+.22*mid);
    if(lid)preserve=preserve*1.04+base*(.008+.016*fleck);
    // The pale halo was tuned in milk. In darker tea it thins to the jam's own hue.
    float pale=smoothstep(.06,.42,dot(base,vec3(.21,.72,.07)));
    vec3 blush=mix(base,mix(jamFruit*gain,jamLight*sqrt(gain),pale),clamp(wash+veil,0.,1.)*(1.-.8*blend.w));
    // Liquid poured on top displaces the puree at the pour point first and then
    // washes fragments up the wall.
    float white=clearMilk>0.?1.-smoothstep(.52*clearMilk-.03,.52*clearMilk+.02,
      length(p.xz-hits.zw)+fine*.008):0.;
    if(!last){
      jamCover=max(jamCover,lid?1.-white:mix(1.,core,clearMilk));
      if(lid)return mix(preserve,base,white);
      return mix(preserve,mix(blush,preserve,core),clearMilk);
    }
    // A growing pool reaches the near wall before the back wall. Until then
    // the milk below the pool remains undyed.
    float coverage=sqrt(clamp(progress/.32,0.,1.));
    float path=length(p.xz-hits.xy)+.023*mid+.011*fine;
    float contact=1.-smoothstep(.54*coverage,.54*coverage+.032,path);
    float thin=1.-smoothstep(-.001,.014,dist);
    vec3 colour=lid?preserve:mix(mix(base,preserve,thin),mix(blush,preserve,core),spread);
    float laid=mix(contact,1.,coverage*coverage*coverage)*blend.z;
    jamCover=max(jamCover,laid*(lid?1.-white:core));
    colour=mix(base,colour,laid);
    return lid?mix(colour,base,white):colour;
  }
  // Every layer lies over the one below, so its streaks drape across it.
  vec3 jamColour(vec3 base,vec3 p,bool lid){
    jamCover=0.;
    for(int i=0;i<${ge};i++){
      if(i>=jamCount)break;
      base=jamLayer(base,p,lid,i);
    }
    return base;
  }
`,As=`
  #if !defined(JAM_DISPLAY) && defined(TONE_MAPPING)
  float jamUntone(float x){
    x=clamp(x,0.,.985);
    float a=1.-.983729*x,b=.0245786-.432951*x,c=-.000090537-.238081*x;
    return (-b+sqrt(b*b-4.*a*c))/(2.*a);
  }
  vec3 jamScene(vec3 c){
    c=inverse(mat3(1.60475,-.10208,-.00327,-.53108,1.10813,-.07276,-.07367,-.00605,1.07602))*c;
    c=vec3(jamUntone(c.r),jamUntone(c.g),jamUntone(c.b));
    return max(vec3(0.),inverse(mat3(.59719,.07600,.02840,.35458,.90834,.13383,.04823,.01566,.83777))*c)*.6;
  }
  #endif
  vec3 bbLiquidApply(vec3 colIn,vec3 wp){
    vec3 seen=bbLiquidOnly(colIn,wp);
    if(jamCount==0||uLqOn<.5)return seen;
    vec3 p=(uLqInv*vec4(wp,1.)).xyz;
    float rp=bbR(p.y);
    if(p.y>bbTopY(p.xz)||p.y<uLqBottom-.02||dot(p.xz,p.xz)>rp*rp)return seen;
    vec3 d=normalize((uLqInv*vec4(cameraPosition,1.)).xyz-p);
    float t=bbExit(p,d);
    vec3 pin=p+d*t;
    bool lid=abs(pin.y-bbTopY(pin.xz))<.002;
    float hidden=1.-exp(-t*26.);
    #if !defined(JAM_DISPLAY) && defined(TONE_MAPPING)
      vec3 jam=jamScene(jamColour(toneMapping(seen),pin,lid));
    #else
      vec3 jam=jamColour(seen,pin,lid);
    #endif
    // Where only jam lies in front, the milk's haze does not.
    return mix(mix(seen,colIn,jamCover),jam,hidden);
  }
`;function Ds(e,o,{x:t,z:a}){const n=()=>Array.from({length:ge},()=>new yt),r=()=>Array.from({length:ge},()=>new q),i={jamCount:{value:0},jamShape:{value:n()},jamFlow:{value:n()},jamBlend:{value:n()},jamHits:{value:n()},jamDarks:{value:r()},jamFruits:{value:r()},jamLights:{value:r()}},s={jamImpact:{value:0},jamHit:{value:new W},jamTime:{value:0}};let l=0;if(e.traverse(({material:d})=>{if(!(d!=null&&d.isShaderMaterial))return;const x=!!d.uniforms.uRip;!x&&d.uniforms!==N||(l++,d.uniforms={...d.uniforms,...i,...s},d.fragmentShader=d.fragmentShader.replace("void main(){",bn+`
void main(){`).replace("#include <tonemapping_fragment>",`#include <tonemapping_fragment>
        gl_FragColor.rgb=jamColour(gl_FragColor.rgb,${x?"p,true":"pin,false"});`),x&&(d.vertexShader=`uniform float jamImpact,jamTime; uniform vec2 jamHit;
`+d.vertexShader.replace("vec3 p = vec3(xz.x, y, xz.y);",`
        float d=length(xz-jamHit);
        float mound=.066*exp(-d*d*55.)+.013*sin(d*54.-jamTime*10.)*exp(-d*8.);
        y+=(1.-smoothstep(.72,1.,aP.y))*jamImpact*mound;
        vec3 p=vec3(xz.x,y,xz.y);`)))}),l!==2)throw Error("Liquid surfaces unavailable");const c={...s,head:{value:0},tail:{value:0},level:{value:0},at:{value:new W(t,a)},jamDark:{value:new q},jamFruit:{value:new q},gain:{value:1}},h=new O(new Ft(1,1,1,26,96,!0),new be({uniforms:c,vertexShader:`
    uniform float head,tail,level,jamTime;
    uniform vec2 at;
    varying vec3 norm;
    varying float along;
    void main(){
      float t=position.y+.5;
      float y=mix(tail,head,t);
      float age=(sqrt(.0784+2.88*y)-.28)/1.44;
      along=age*.31-jamTime;
      float phase=along*24.;
      vec2 dir=normalize(position.xz);
      float rad=.052*(1.-.30*age);
      rad*=1.+.16*sin(phase)+.073*sin(2.3*phase);
      float cap=clamp((head-y)*20.,0.,1.);
      float end=clamp((y-tail)*20.,0.,1.);
      if(head<.999)rad*=sqrt(cap*(2.-cap))*(1.+.36*exp(-cap*cap*2.));
      if(tail>0.)rad*=smoothstep(0.,.95,end)*mix(1.,.12,pow(tail,.72));
      vec2 off=vec2(.023*sin(phase*.48),.012*cos(phase*.57))*age;
      vec3 p=vec3(at.x+off.x+dir.x*rad,mix(2.32,level-.012,y),at.y+dir.y*rad+off.y);
      norm=vec3(dir.x,0.,dir.y);
      gl_Position=projectionMatrix*viewMatrix*vec4(p,1.);
    }`,fragmentShader:je+`
      uniform vec3 jamDark,jamFruit;
      uniform float gain;
      varying vec3 norm;
      varying float along;
      void main(){
        vec3 n=normalize(norm);
        float pulp=bb_snoise(vec3(n.xz*2.,along*26.));
        float key=dot(n,normalize(vec3(-.48,.0,.87)));
        vec3 c=mix(jamDark,jamFruit,.53+.26*pulp)*gain*(.84+.3*key);
        c+=vec3(.16,.103,.095)*pow(max(0.,key+.028*pulp),35.);
        gl_FragColor=vec4(c,1.);
        #include <colorspace_fragment>
      }`}));h.frustumCulled=!1,h.visible=!1,e.add(h);const g=new Map;function m(d){if(!g.has(d)){const{dark:x,fruit:u,light:w}=d.jam;g.set(d,[x,u,w].map(b=>new q(b)))}return g.get(d)}function f(d,x,u){u.setRGB(0,0,0);const w=d.reduce((b,M)=>b+M.ml,0);for(const{item:b,ml:M}of d){const S=m(b)[x],_=M/w;u.r+=S.r*_,u.g+=S.g*_,u.b+=S.b*_}return u}const v=new B;function p(d){return v.set(t,d,a).applyMatrix4(o.local.matrixWorld.clone().invert())}const y=new WeakMap;return{mix:f,patch(d,x){Object.assign(d.uniforms,i);const u="vec3 bbLiquidApply(vec3 colIn, vec3 wp){",w=d.fragmentShader.indexOf(u),b=d.fragmentShader.indexOf(`
}
`,w)+3;if(w<0||b<3)throw Error("Liquid function unavailable");d.fragmentShader=(x?`#define JAM_DISPLAY
`:"")+d.fragmentShader.slice(0,w)+u.replace("bbLiquidApply","bbLiquidOnly")+d.fragmentShader.slice(w+u.length,b)+bn+As+d.fragmentShader.slice(b)},update(d,{remaining:x,level:u,time:w,opaqueBase:b=!1}){const{stream:M}=d,S=b?d.layers.slice(1):d.layers;if(i.jamCount.value=S.length,S.forEach((k,L)=>{const P=d.shape(k,x),z=k.parts[0].item.jam;let R=y.get(k);if(!R){const{x:C,z:j}=p(u);y.set(k,R={at:new yt(C,j,C,j),covered:!1})}if(!R.covered&&P.wet>0){const{x:C,z:j}=p(u);R.at.z=C,R.at.w=j,R.covered=!0}i.jamHits.value[L].copy(R.at),i.jamShape.value[L].set(k.floor?0:1,P.top/10,P.depth/10,z.seed),i.jamFlow.value[L].set(P.progress,P.streaks,P.swirls,P.wet);const I=C=>k.parts.reduce((j,D)=>j+D.item.jam[C]*D.ml,0)/k.ml;i.jamBlend.value[L].set(I("gain"),I("fleck"),P.strength,k.onJam?1:0),f(k.parts,0,i.jamDarks.value[L]),f(k.parts,1,i.jamFruits.value[L]),f(k.parts,2,i.jamLights.value[L])}),s.jamTime.value=w,s.jamImpact.value=(M==null?void 0:M.contact)??0,h.visible=!!(M!=null&&M.visible),!M)return;const _=p(u);s.jamHit.value.set(_.x,_.z),c.head.value=M.head,c.tail.value=M.tail,c.level.value=u/10,c.gain.value=M.item.jam.gain,c.jamDark.value.copy(m(M.item)[0]),c.jamFruit.value.copy(m(M.item)[1])}}}function qs(e,o,{clearRefraction:t=!1,station:a=!1}={}){o.background=null;const n=gn(e,o);n.setBackdrop(a?"#d9cfbf":"#a9d6cf",.001),n.update(1);const r=a?js(o,n):null,i=Gi(e,o,{showSleeve:!1});o.add(i.group),t&&(e.transmissionResolutionScale=1,Ss(i.shell)),a&&Rs(i);const s=N.uKeyDir.value.clone(),l=ws(i);o.add(l.stream,l.splash);const c=l.bottom,h=Object.freeze({floor:c*10,height:E.H*10,rb:(Rt+jt*c)*10,rt:(Rt+jt*E.H)*10,limit:.8}),g=Object.freeze({height:E.H*10,topRadius:E.rt*10,bottomRadius:E.rb*10,floor:E.floorIn*10,maxFill:(E.H-.32)*10}),m=new q,f=new q,v=new q,p=-.11,y=0,d=a?Ds(o,i,{x:p,z:y}):null,x=new B;let u=!0;const w=[];return i.local.traverse(b=>{b.isMesh&&b.material.blending===Ro&&w.push(b)}),{liquidCup:h,pearlCup:g,set:r,jam:d,addTopping(b){i.local.add(b)},iceRipple(b,M){l.addRipple(b/10,M/10,.74)},clearIceRipples(){for(const b of l.TU.uRip.value)b.w=0},blackPearlMaterial(b){return Ee(Ms(e,b),{key:"yoyo-pearl-studio-v8"})},setYaw(b){i.group.rotation.y=b},decoratePearls(b,M="yoyo-approved-pearl-v1",{display:S=!1}={}){return d?Ee(b,{key:M+"-jam",patch:_=>d.patch(_,S)}):Ee(b,{key:M})},setGlazeEnabled(b){u=b},restoreReflections(){const b=new Ot;gn(e,b),o.environment=b.environment},setBackdrop(b){n.setBackdrop(b,.4)},updateLiquid({levelCm:b,appearance:M,flow:S,time:_,agitation:k},L){i.group.updateMatrixWorld(!0),N.uLqInv.value.copy(i.local.matrixWorld).invert(),N.uKeyDir.value.copy(s).transformDirection(N.uLqInv.value),N.uTime.value=_;const{color:P,cloudColor:z,haze:R}=M,I=Math.pow(R.ratio,.62);_e(P,v),S&&_e(S.color,m),R.amount&&(_e(z,f),N.uCloudCol.value.set(f.r,f.g,f.b));for(let j=0;j<4;j++)N.uLayerCol.value[j].set(v.r,v.g,v.b),N.uLayerSig.value[j]=de.lerp(10,48,I);N.uLayerTop.value.fill(b/10),N.uMix.value=1,N.uSwirl.value=k*.25,N.uCloudAmt.value=R.amount,N.uCloudAge.value=R.age,(S==null?void 0:S.kind)==="milk"&&(x.set(p,b/10,y).applyMatrix4(N.uLqInv.value),N.uCloudOrigin.value.set(x.x,x.z));const C=_e(n.currentHorizon());N.uBackCol.value.set(C.r,C.g,C.b),l.state.level=b/10,i.setFill(l.state.level),i.update(L,{cold:l.state.level>.3}),l.setStream({on:!!S,x:p,z:y,color:m,radius:(S==null?void 0:S.kind)==="milk"?.019:.011}),l.streamUniforms.uA.value.set(p,E.H+.38,y),l.streamUniforms.uB.value.set(p,b/10,y),l.streamUniforms.uHead.value=0,l.streamUniforms.uTail.value=1,l.update(L),n.update(L)},render(b){w.forEach(M=>{M.visible=u}),e.render(o,b)}}}const Vn=["tea-black","tea-jasmine-green","tea-oolong","tea-puer","tea-matcha","milk-fresh","milk-oat","milk-coconut","lemon-juice"],$n=["black-sugar-boba","white-pearls","coconut-jelly","grass-jelly","pudding","taro-balls","red-beans","popping-boba","sago","taro-paste","mango","strawberry","blueberry","lemon"],Zn=["puppy","kitty","lounge","blank","flat","laugh"],Xn=["film","dome"],Qn=["pink","blue","white"],Jn=["original","cheese","matcha","cocoa"],ko=["mango","strawberry","blueberry"];function Pe(e){if(!e)throw Error("这条奶茶链接不完整，请好友重新分享。")}function kt(e,o,t){return Pe(Number.isSafeInteger(e)&&e>=o&&e<=t),e}function ut(e,o){return e[kt(o,0,e.length-1)]}function dt(e,o,t){return Pe(Array.isArray(e)&&e.length>=o&&e.length<=t),e}const ea=e=>Math.max(1,Math.round(e*10)),yn=e=>e.map(({id:o,ml:t})=>[ko.indexOf(o),ea(t)]);function Os(e){const o=new TextEncoder().encode(JSON.stringify(e));return btoa(String.fromCharCode(...o)).replaceAll("+","-").replaceAll("/","_").replace(/=+$/,"")}function Bs({liquid:e,foam:o,pieces:t,ice:a,finish:n},r,i){const{volumes:s,jam:l}=e.snapshot(),c=t.map(g=>$n.indexOf(g.item.id).toString(16)).join(""),h=Os([1,Zn.indexOf(r),Xn.indexOf(n.lid),Qn.indexOf(n.color),s.map(([g,m])=>[Vn.indexOf(g),ea(m)]),c,a,o.flavor?[Jn.indexOf(o.flavor.id),Math.round(o.amount*1e3)]:null,yn(l.blended),l.layers.map(g=>[Math.round(g.below*10),yn(g.parts)]),i]);return ta(h,e.state.limit),h}function ta(e,o){Pe(typeof e=="string"&&e.length<=2048&&/^[a-zA-Z0-9_-]+$/.test(e));const t=Uint8Array.from(atob(e.replaceAll("-","+").replaceAll("_","/")),S=>S.charCodeAt(0)),a=JSON.parse(new TextDecoder("utf-8",{fatal:!0}).decode(t)),[n,r,i,s,l,c,h,g,m,f,v]=dt(a,11,11);Pe(n===1&&typeof v=="string"&&v.length<=28&&typeof c=="string"&&/^[0-9a-d]{0,600}$/.test(c));function p(S,_){const k=new Set;return dt(S,0,_.length).map(L=>{const[P,z]=dt(L,2,2);return Pe(!k.has(P)),k.add(P),{id:ut(_,P),ml:kt(z,1,1e4)/10}})}const y=p(l,Vn);Pe(y.length);const d=S=>S.reduce((_,k)=>_+k.ml,0),x=p(m,ko);let u=d(x);const w=dt(f,0,4).map(S=>{const[_,k]=dt(S,2,2),L=p(k,ko);return Pe(L.length),u+=d(L),{below:kt(_,0,1e4)/10,parts:L}}),b=u+d(y);Pe(u<=161&&b<=o+2);let M=0;for(const S of w)Pe(S.below>=M-.5),M=S.below+d(S.parts),Pe(M<=b+2);return g!==null&&dt(g,2,2),{sleeve:ut(Zn,r),lid:ut(Xn,i),color:ut(Qn,s),volumes:y,jam:{blended:x,layers:w},pieces:Array.from(c,S=>ut($n,parseInt(S,16))),ice:kt(h,0,8),foam:g&&{id:ut(Jn,g[0]),amount:kt(g[1],45,1e3)/1e3},note:v}}const le=e=>document.getElementById(e);function wn(e){return["localhost","0.0.0.0","[::1]"].includes(e.hostname)||e.hostname.startsWith("127.")}function Fs({serving:e,liquid:o,foam:t,finish:a,ready:n,cup:r}){const i=le("share-panel"),s=le("share-hint"),l=le("copy-gift"),c=le("gift-url"),h=le("send-link");let g;function m(){i.hidden=!0,le("result").inert=!1,le("share-wx").focus({preventScroll:!0})}le("close-share").onclick=m,document.querySelector("header").addEventListener("click",()=>{i.hidden||m()}),i.onclick=y=>{y.target===i&&m()},document.addEventListener("keydown",y=>{!i.hidden&&y.key==="Escape"&&(y.stopImmediatePropagation(),m())},!0),h.onclick=async()=>{try{await navigator.share({title:"有人请你喝奶茶",url:g.href}),s.textContent="可以再次分享，或返回查看这杯奶茶。"}catch(y){s.textContent=y.name==="AbortError"?"已取消分享。":"请复制链接，粘贴到微信聊天中。"}},l.onclick=async()=>{try{await navigator.clipboard.writeText(g.href),s.textContent=wn(g)?"已复制，仅供本机浏览器测试。":"已复制链接，粘贴到微信发给好友吧。"}catch{c.hidden=!1,c.focus(),c.select(),s.textContent="请长按下方链接复制。"}},e.picker.onSend=async(y,d)=>{const{ice:x,toppings:u}=await n,w=Bs({liquid:o,foam:t.state,pieces:u.pieces,ice:x.cubes.length,finish:a},y,d);g=new URL(location.pathname,location.origin),g.hash="gift="+w;const b=wn(g);le("view-gift").href=g.href,c.value=g.href,c.hidden=!0,s.textContent=b?"本机预览链接仅在这台电脑有效。上线后可发给微信好友。":"复制链接到微信聊天，好友点开就能拆杯套。",h.hidden=b||!navigator.share,h.hidden||(s.textContent="在系统分享面板选择微信好友，或复制链接到微信。"),l.textContent=b?"复制本机链接":"复制收礼链接",le("result").inert=!0,i.hidden=!1,(h.hidden?l:h).focus({preventScroll:!0})};const f=location.hash;if(window.addEventListener("hashchange",()=>{(f.startsWith("#gift=")||location.hash.startsWith("#gift="))&&location.reload()}),!f.startsWith("#gift="))return;const v=le("opening-gift");document.title="有人请你喝奶茶 · YOYO",document.body.classList.add("receiving"),le("reset").hidden=!0,v.hidden=!1,document.documentElement.classList.remove("gift-boot");async function p(){const y=ta(f.slice(6),o.state.limit),{ice:d,toppings:x}=await n;o.restore(y),y.foam&&(t.state.begin(Pt.find(u=>u.id===y.foam.id)),t.state.step((y.foam.amount-.045)*Rn),t.state.stop(),t.state.step(1)),x.restore(y.pieces),d.restore(y.ice,o.state.height+r.floor,x.pieces),a.restore(y),await e.receive(y),requestAnimationFrame(()=>requestAnimationFrame(()=>{v.hidden=!0}))}p().catch(y=>{console.warn("收礼失败",y),le("opening-text").textContent="这杯奶茶暂时打不开，请确认链接完整后重试。",le("make-new").hidden=!1})}function Ns(e,o,t,a,n){const r=e.domElement,i=document.querySelector("#boot"),s=document.body;let l=!1,c=!1,h=0,g=!1,m=0,f=0,v;function p(u){c=!0,e.setAnimationLoop(null),i.querySelector("span").textContent=u,s.classList.add("pending"),s.setAttribute("aria-busy","false"),i.hidden=!1}function y(u){if(c||l||document.hidden)return;const w=m?u-m:0;if(m=u,f=w>(g?350:48)?f+1:0,!g&&f>=14)g=!0,f=0,o.setGlazeEnabled(!1),e.transmissionResolutionScale=.65,d();else if(g&&f>=24)return p("设备暂时无法流畅显示杯子。请关闭其他应用后重新打开。");try{a(u),!c&&n()&&!i.hidden&&(i.hidden=!0,s.classList.remove("pending"),s.setAttribute("aria-busy","false"))}catch(b){console.error(b),p("杯子显示中断，请退出后重新打开。")}}function d(){const{clientWidth:u,clientHeight:w}=r.parentNode;if(!u||!w||c||l)return;const b=Math.min(devicePixelRatio,g?1:1.5,Math.sqrt((g?1e6:2e6)/(u*w)));e.getPixelRatio()!==b&&e.setPixelRatio(b),t()}function x(){m=f=0,e.setAnimationLoop(document.hidden||l||c?null:y)}e.debug.onShaderError=()=>p("设备无法绘制 3D 杯子，请使用支持 WebGL 2 的设备。"),r.addEventListener("webglcontextlost",u=>{if(u.preventDefault(),l=!0,x(),++h>1)return p("3D 画面多次中断，请退出后重新打开。");v=setTimeout(()=>p("画面恢复超时，请退出后重新打开。"),6e3)}),r.addEventListener("webglcontextrestored",()=>{clearTimeout(v),l=!1,d(),x()}),document.addEventListener("visibilitychange",x),window.addEventListener("resize",d),window.ResizeObserver&&new ResizeObserver(d).observe(r.parentNode),d(),x()}const Wo=typeof XHS_BUILD<"u"&&XHS_BUILD,Uo=document.getElementById("viewport");ii(document.getElementById("sound"));mi({left:document.getElementById("left-panel"),right:document.getElementById("right-panel")});const Ys=Gr(),Ho=new Ot,ue=new Pa(28,1,.1,200);let pe;try{pe=sr()}catch(e){throw document.documentElement.classList.remove("gift-boot"),document.getElementById("render-error").hidden=!1,e}pe.setPixelRatio(Math.min(devicePixelRatio,Wo?1.5:2));pe.toneMapping=Ca;pe.toneMappingExposure=1;pe.outputColorSpace=tt;Uo.append(pe.domElement);lr(pe.domElement,document.getElementById("render-error"),()=>he.restoreReflections());const ho=ue.clone(),$=new za(ho,pe.domElement);$.enableDamping=!0;$.enablePan=!1;$.minDistance=3;$.maxDistance=6.5;let so=!1;const Po={target:[0,.98,0],position:[0,1.68,4.5]};function Go(){const e=getComputedStyle(pe.domElement).touchAction==="pan-y",{target:o,position:t}=Po,a=Math.atan2(t[2],t[1]-o[1]);$.minPolarAngle=e?a:.5,$.maxPolarAngle=e?a:1.6}function Ws(){$.enableDamping=!1,$.update(),Go(),$.target.fromArray(Po.target),ho.position.fromArray(Po.position),$.update(),$.enableDamping=!0}Ws();const he=qs(pe,Ho,{clearRefraction:!0,station:!0}),ze=Hr(Ho,ue);he.finish=mr(Ho,ze.photoFade);const Us=!0,Ne=ns({pipeline:he,isReady:()=>Us,mobile:Ys}),Hs=ji(he),Oe=Ci({mount(e,o){o.classList.add("material"),o.dataset.vessel="squeeze";const t=document.createElement("span"),a=o.querySelector("span");t.className="art",a.className="name",t.append(o.querySelector("i")),o.prepend(t),Wt("foam-"+e.id,o)}});let K,oe,oa=!1;function na(e){oa=!0;const o=document.getElementById("load-error");o.textContent=e,o.hidden=!1}const Xe=rr(ue,he.liquidCup,Ne,Oe.state),It=Zi(he,Ne.state,Oe.state,()=>{Ne.stop(),Oe.stop(),oe==null||oe.stop(),K==null||K.stop()},e=>{if(so=e,e){$.saveState(),$.enableZoom=!1;const o=Ne.ingredients();for(const t of(K==null?void 0:K.pieces)??[])o.push(t.item.id);oe!=null&&oe.cubes.length&&o.push("ice-cubes"),Oe.state.flavor&&o.push("foam-"+Oe.state.flavor.id),ze.open(o,ho)}else ze.close(),$.enableZoom=!0,$.enableDamping=!1,$.update(),Go(),$.reset(),$.enableDamping=!0,Co()},Xe),Gs=_i(he).then(e=>{oe=e}).catch(e=>{na("方冰加载失败，请刷新重试。"),console.error(e)}),Ks=Va().then(e=>{K=gi(he,e,Ne.jam)}).catch(e=>{na("小料加载失败，请刷新重试。"),console.error(e)});if(!Wo){const e=Promise.all([Gs,Ks]).then(()=>!oe||!K?null:{ice:oe,toppings:K});Fs({serving:ze,liquid:Ne,foam:Oe,finish:It,ready:e,cup:he.liquidCup})}let to=0;document.addEventListener("visibilitychange",()=>{to=0});document.getElementById("reset").addEventListener("click",()=>{It.reset(),Oe.reset(),oe==null||oe.reset(),K==null||K.reset(),Ne.reset(),It.update()});function Co(){const{clientWidth:e,clientHeight:o}=Uo;if(!e||!o)return;if(Go(),pe.setSize(e,o,!1),ue.aspect=e/o,!so){const a=getComputedStyle(pe.domElement).touchAction==="pan-y",n=2*de.radToDeg(Math.atan(.135/ue.aspect));ue.fov=a?Math.max(28,n):ue.aspect<.7?34:30}ue.updateProjectionMatrix();const t=Math.tan(de.degToRad(15))*5.9*ue.aspect;he.set.fit(de.clamp(t*.8,.72,2.6)),so&&ze.fit()}function xn(e){const o=to?(e-to)/1e3:.016666666666666666;to=e;const t=Math.min(o,.045);if(!document.hidden){if($.update(),so)ze.frame(e);else{const{x:i,y:s,z:l}=ho.position;ue.position.set(0,s,Math.hypot(i,l)),ue.lookAt($.target)}he.setYaw(ze.packing?0:-$.getAzimuthalAngle());const a=Xe.empty,n=Xe.step(Math.min(o,.1),K==null?void 0:K.pieces,oe==null?void 0:oe.cubes);!a&&Xe.empty&&ze.emptied();const r=Ne.update(t,e,n);K==null||K.update(t,ue,n,r),oe==null||oe.update(t,ue,r,K==null?void 0:K.pieces,n),Oe.update(t),Hs.update(Xe.foam,r,t),It.update(),he.set.update(t,It.step!=="mix",ze.packing),Xe.updateFlow(r),he.render(ue),Xe.place()}}Wo?Ns(pe,he,Co,xn,()=>oa||oe&&K):(new ResizeObserver(Co).observe(Uo),pe.setAnimationLoop(xn));
