import{C as ga,V as Z,M as Pt,T as kt,Q as po,S as dn,a as te,R as ba,P as ya,b as Ce,I as wa,D as xo,c as Fo,d as $t,e as Rt,f as Rn,g as vt,h as Zt,E as zn,i as Xt,j as Pe,k as In,l as Qt,m as G,n as Dn,H as jn,o as mo,p as $,q as Jt,A as xa,G as je,r as nt,s as eo,B as gt,t as Ct,u as Ma,v as _a,w as No,L as La,x as Bn,y as to,N as Sa,z as ka,F as Ke,J as oo,K as Ee,O as Pa,U as Wt,W as Uo,X as Yo,Y as Ie,Z as Ca,_ as Ea,$ as Wo,a0 as qn,a1 as Ta,a2 as Aa,a3 as Ra,a4 as za,a5 as Ia}from"./three-_lxpiBko.js";(function(){const o=document.createElement("link").relList;if(o&&o.supports&&o.supports("modulepreload"))return;for(const n of document.querySelectorAll('link[rel="modulepreload"]'))a(n);new MutationObserver(n=>{for(const i of n)if(i.type==="childList")for(const r of i.addedNodes)r.tagName==="LINK"&&r.rel==="modulepreload"&&a(r)}).observe(document,{childList:!0,subtree:!0});function t(n){const i={};return n.integrity&&(i.integrity=n.integrity),n.referrerPolicy&&(i.referrerPolicy=n.referrerPolicy),n.crossOrigin==="use-credentials"?i.credentials="include":n.crossOrigin==="anonymous"?i.credentials="omit":i.credentials="same-origin",i}function a(n){if(n.ep)return;n.ep=!0;const i=t(n);fetch(n.href,i)}})();const hn={type:"change"},Ho={type:"start"},On={type:"end"},io=new ba,pn=new ya,Da=Math.cos(70*Ce.DEG2RAD),he=new Z,ke=2*Math.PI,re={NONE:-1,ROTATE:0,DOLLY:1,PAN:2,TOUCH_ROTATE:3,TOUCH_PAN:4,TOUCH_DOLLY_PAN:5,TOUCH_DOLLY_ROTATE:6},Po=1e-6;class ja extends ga{constructor(o,t=null){super(o,t),this.state=re.NONE,this.target=new Z,this.cursor=new Z,this.minDistance=0,this.maxDistance=1/0,this.minZoom=0,this.maxZoom=1/0,this.minTargetRadius=0,this.maxTargetRadius=1/0,this.minPolarAngle=0,this.maxPolarAngle=Math.PI,this.minAzimuthAngle=-1/0,this.maxAzimuthAngle=1/0,this.enableDamping=!1,this.dampingFactor=.05,this.enableZoom=!0,this.zoomSpeed=1,this.enableRotate=!0,this.rotateSpeed=1,this.keyRotateSpeed=1,this.enablePan=!0,this.panSpeed=1,this.screenSpacePanning=!0,this.keyPanSpeed=7,this.zoomToCursor=!1,this.autoRotate=!1,this.autoRotateSpeed=2,this.keys={LEFT:"ArrowLeft",UP:"ArrowUp",RIGHT:"ArrowRight",BOTTOM:"ArrowDown"},this.mouseButtons={LEFT:Pt.ROTATE,MIDDLE:Pt.DOLLY,RIGHT:Pt.PAN},this.touches={ONE:kt.ROTATE,TWO:kt.DOLLY_PAN},this.target0=this.target.clone(),this.position0=this.object.position.clone(),this.zoom0=this.object.zoom,this._domElementKeyEvents=null,this._lastPosition=new Z,this._lastQuaternion=new po,this._lastTargetPosition=new Z,this._quat=new po().setFromUnitVectors(o.up,new Z(0,1,0)),this._quatInverse=this._quat.clone().invert(),this._spherical=new dn,this._sphericalDelta=new dn,this._scale=1,this._panOffset=new Z,this._rotateStart=new te,this._rotateEnd=new te,this._rotateDelta=new te,this._panStart=new te,this._panEnd=new te,this._panDelta=new te,this._dollyStart=new te,this._dollyEnd=new te,this._dollyDelta=new te,this._dollyDirection=new Z,this._mouse=new te,this._performCursorZoom=!1,this._pointers=[],this._pointerPositions={},this._controlActive=!1,this._onPointerMove=qa.bind(this),this._onPointerDown=Ba.bind(this),this._onPointerUp=Oa.bind(this),this._onContextMenu=Ka.bind(this),this._onMouseWheel=Ua.bind(this),this._onKeyDown=Ya.bind(this),this._onTouchStart=Wa.bind(this),this._onTouchMove=Ha.bind(this),this._onMouseDown=Fa.bind(this),this._onMouseMove=Na.bind(this),this._interceptControlDown=Ga.bind(this),this._interceptControlUp=Va.bind(this),this.domElement!==null&&this.connect(this.domElement),this.update()}connect(o){super.connect(o),this.domElement.addEventListener("pointerdown",this._onPointerDown),this.domElement.addEventListener("pointercancel",this._onPointerUp),this.domElement.addEventListener("contextmenu",this._onContextMenu),this.domElement.addEventListener("wheel",this._onMouseWheel,{passive:!1}),this.domElement.getRootNode().addEventListener("keydown",this._interceptControlDown,{passive:!0,capture:!0}),this.domElement.style.touchAction="none"}disconnect(){this.domElement.removeEventListener("pointerdown",this._onPointerDown),this.domElement.ownerDocument.removeEventListener("pointermove",this._onPointerMove),this.domElement.ownerDocument.removeEventListener("pointerup",this._onPointerUp),this.domElement.removeEventListener("pointercancel",this._onPointerUp),this.domElement.removeEventListener("wheel",this._onMouseWheel),this.domElement.removeEventListener("contextmenu",this._onContextMenu),this.stopListenToKeyEvents(),this.domElement.getRootNode().removeEventListener("keydown",this._interceptControlDown,{capture:!0}),this.domElement.style.touchAction="auto"}dispose(){this.disconnect()}getPolarAngle(){return this._spherical.phi}getAzimuthalAngle(){return this._spherical.theta}getDistance(){return this.object.position.distanceTo(this.target)}listenToKeyEvents(o){o.addEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=o}stopListenToKeyEvents(){this._domElementKeyEvents!==null&&(this._domElementKeyEvents.removeEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=null)}saveState(){this.target0.copy(this.target),this.position0.copy(this.object.position),this.zoom0=this.object.zoom}reset(){this.target.copy(this.target0),this.object.position.copy(this.position0),this.object.zoom=this.zoom0,this.object.updateProjectionMatrix(),this.dispatchEvent(hn),this.update(),this.state=re.NONE}update(o=null){const t=this.object.position;he.copy(t).sub(this.target),he.applyQuaternion(this._quat),this._spherical.setFromVector3(he),this.autoRotate&&this.state===re.NONE&&this._rotateLeft(this._getAutoRotationAngle(o)),this.enableDamping?(this._spherical.theta+=this._sphericalDelta.theta*this.dampingFactor,this._spherical.phi+=this._sphericalDelta.phi*this.dampingFactor):(this._spherical.theta+=this._sphericalDelta.theta,this._spherical.phi+=this._sphericalDelta.phi);let a=this.minAzimuthAngle,n=this.maxAzimuthAngle;isFinite(a)&&isFinite(n)&&(a<-Math.PI?a+=ke:a>Math.PI&&(a-=ke),n<-Math.PI?n+=ke:n>Math.PI&&(n-=ke),a<=n?this._spherical.theta=Math.max(a,Math.min(n,this._spherical.theta)):this._spherical.theta=this._spherical.theta>(a+n)/2?Math.max(a,this._spherical.theta):Math.min(n,this._spherical.theta)),this._spherical.phi=Math.max(this.minPolarAngle,Math.min(this.maxPolarAngle,this._spherical.phi)),this._spherical.makeSafe(),this.enableDamping===!0?this.target.addScaledVector(this._panOffset,this.dampingFactor):this.target.add(this._panOffset),this.target.sub(this.cursor),this.target.clampLength(this.minTargetRadius,this.maxTargetRadius),this.target.add(this.cursor);let i=!1;if(this.zoomToCursor&&this._performCursorZoom||this.object.isOrthographicCamera)this._spherical.radius=this._clampDistance(this._spherical.radius);else{const r=this._spherical.radius;this._spherical.radius=this._clampDistance(this._spherical.radius*this._scale),i=r!=this._spherical.radius}if(he.setFromSpherical(this._spherical),he.applyQuaternion(this._quatInverse),t.copy(this.target).add(he),this.object.lookAt(this.target),this.enableDamping===!0?(this._sphericalDelta.theta*=1-this.dampingFactor,this._sphericalDelta.phi*=1-this.dampingFactor,this._panOffset.multiplyScalar(1-this.dampingFactor)):(this._sphericalDelta.set(0,0,0),this._panOffset.set(0,0,0)),this.zoomToCursor&&this._performCursorZoom){let r=null;if(this.object.isPerspectiveCamera){const s=he.length();r=this._clampDistance(s*this._scale);const l=s-r;this.object.position.addScaledVector(this._dollyDirection,l),this.object.updateMatrixWorld(),i=!!l}else if(this.object.isOrthographicCamera){const s=new Z(this._mouse.x,this._mouse.y,0);s.unproject(this.object);const l=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),this.object.updateProjectionMatrix(),i=l!==this.object.zoom;const c=new Z(this._mouse.x,this._mouse.y,0);c.unproject(this.object),this.object.position.sub(c).add(s),this.object.updateMatrixWorld(),r=he.length()}else console.warn("WARNING: OrbitControls.js encountered an unknown camera type - zoom to cursor disabled."),this.zoomToCursor=!1;r!==null&&(this.screenSpacePanning?this.target.set(0,0,-1).transformDirection(this.object.matrix).multiplyScalar(r).add(this.object.position):(io.origin.copy(this.object.position),io.direction.set(0,0,-1).transformDirection(this.object.matrix),Math.abs(this.object.up.dot(io.direction))<Da?this.object.lookAt(this.target):(pn.setFromNormalAndCoplanarPoint(this.object.up,this.target),io.intersectPlane(pn,this.target))))}else if(this.object.isOrthographicCamera){const r=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),r!==this.object.zoom&&(this.object.updateProjectionMatrix(),i=!0)}return this._scale=1,this._performCursorZoom=!1,i||this._lastPosition.distanceToSquared(this.object.position)>Po||8*(1-this._lastQuaternion.dot(this.object.quaternion))>Po||this._lastTargetPosition.distanceToSquared(this.target)>Po?(this.dispatchEvent(hn),this._lastPosition.copy(this.object.position),this._lastQuaternion.copy(this.object.quaternion),this._lastTargetPosition.copy(this.target),!0):!1}_getAutoRotationAngle(o){return o!==null?ke/60*this.autoRotateSpeed*o:ke/60/60*this.autoRotateSpeed}_getZoomScale(o){const t=Math.abs(o*.01);return Math.pow(.95,this.zoomSpeed*t)}_rotateLeft(o){this._sphericalDelta.theta-=o}_rotateUp(o){this._sphericalDelta.phi-=o}_panLeft(o,t){he.setFromMatrixColumn(t,0),he.multiplyScalar(-o),this._panOffset.add(he)}_panUp(o,t){this.screenSpacePanning===!0?he.setFromMatrixColumn(t,1):(he.setFromMatrixColumn(t,0),he.crossVectors(this.object.up,he)),he.multiplyScalar(o),this._panOffset.add(he)}_pan(o,t){const a=this.domElement;if(this.object.isPerspectiveCamera){const n=this.object.position;he.copy(n).sub(this.target);let i=he.length();i*=Math.tan(this.object.fov/2*Math.PI/180),this._panLeft(2*o*i/a.clientHeight,this.object.matrix),this._panUp(2*t*i/a.clientHeight,this.object.matrix)}else this.object.isOrthographicCamera?(this._panLeft(o*(this.object.right-this.object.left)/this.object.zoom/a.clientWidth,this.object.matrix),this._panUp(t*(this.object.top-this.object.bottom)/this.object.zoom/a.clientHeight,this.object.matrix)):(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - pan disabled."),this.enablePan=!1)}_dollyOut(o){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale/=o:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_dollyIn(o){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale*=o:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_updateZoomParameters(o,t){if(!this.zoomToCursor)return;this._performCursorZoom=!0;const a=this.domElement.getBoundingClientRect(),n=o-a.left,i=t-a.top,r=a.width,s=a.height;this._mouse.x=n/r*2-1,this._mouse.y=-(i/s)*2+1,this._dollyDirection.set(this._mouse.x,this._mouse.y,1).unproject(this.object).sub(this.object.position).normalize()}_clampDistance(o){return Math.max(this.minDistance,Math.min(this.maxDistance,o))}_handleMouseDownRotate(o){this._rotateStart.set(o.clientX,o.clientY)}_handleMouseDownDolly(o){this._updateZoomParameters(o.clientX,o.clientX),this._dollyStart.set(o.clientX,o.clientY)}_handleMouseDownPan(o){this._panStart.set(o.clientX,o.clientY)}_handleMouseMoveRotate(o){this._rotateEnd.set(o.clientX,o.clientY),this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);const t=this.domElement;this._rotateLeft(ke*this._rotateDelta.x/t.clientHeight),this._rotateUp(ke*this._rotateDelta.y/t.clientHeight),this._rotateStart.copy(this._rotateEnd),this.update()}_handleMouseMoveDolly(o){this._dollyEnd.set(o.clientX,o.clientY),this._dollyDelta.subVectors(this._dollyEnd,this._dollyStart),this._dollyDelta.y>0?this._dollyOut(this._getZoomScale(this._dollyDelta.y)):this._dollyDelta.y<0&&this._dollyIn(this._getZoomScale(this._dollyDelta.y)),this._dollyStart.copy(this._dollyEnd),this.update()}_handleMouseMovePan(o){this._panEnd.set(o.clientX,o.clientY),this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd),this.update()}_handleMouseWheel(o){this._updateZoomParameters(o.clientX,o.clientY),o.deltaY<0?this._dollyIn(this._getZoomScale(o.deltaY)):o.deltaY>0&&this._dollyOut(this._getZoomScale(o.deltaY)),this.update()}_handleKeyDown(o){let t=!1;switch(o.code){case this.keys.UP:o.ctrlKey||o.metaKey||o.shiftKey?this.enableRotate&&this._rotateUp(ke*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(0,this.keyPanSpeed),t=!0;break;case this.keys.BOTTOM:o.ctrlKey||o.metaKey||o.shiftKey?this.enableRotate&&this._rotateUp(-ke*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(0,-this.keyPanSpeed),t=!0;break;case this.keys.LEFT:o.ctrlKey||o.metaKey||o.shiftKey?this.enableRotate&&this._rotateLeft(ke*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(this.keyPanSpeed,0),t=!0;break;case this.keys.RIGHT:o.ctrlKey||o.metaKey||o.shiftKey?this.enableRotate&&this._rotateLeft(-ke*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(-this.keyPanSpeed,0),t=!0;break}t&&(o.preventDefault(),this.update())}_handleTouchStartRotate(o){if(this._pointers.length===1)this._rotateStart.set(o.pageX,o.pageY);else{const t=this._getSecondPointerPosition(o),a=.5*(o.pageX+t.x),n=.5*(o.pageY+t.y);this._rotateStart.set(a,n)}}_handleTouchStartPan(o){if(this._pointers.length===1)this._panStart.set(o.pageX,o.pageY);else{const t=this._getSecondPointerPosition(o),a=.5*(o.pageX+t.x),n=.5*(o.pageY+t.y);this._panStart.set(a,n)}}_handleTouchStartDolly(o){const t=this._getSecondPointerPosition(o),a=o.pageX-t.x,n=o.pageY-t.y,i=Math.sqrt(a*a+n*n);this._dollyStart.set(0,i)}_handleTouchStartDollyPan(o){this.enableZoom&&this._handleTouchStartDolly(o),this.enablePan&&this._handleTouchStartPan(o)}_handleTouchStartDollyRotate(o){this.enableZoom&&this._handleTouchStartDolly(o),this.enableRotate&&this._handleTouchStartRotate(o)}_handleTouchMoveRotate(o){if(this._pointers.length==1)this._rotateEnd.set(o.pageX,o.pageY);else{const a=this._getSecondPointerPosition(o),n=.5*(o.pageX+a.x),i=.5*(o.pageY+a.y);this._rotateEnd.set(n,i)}this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);const t=this.domElement;this._rotateLeft(ke*this._rotateDelta.x/t.clientHeight),this._rotateUp(ke*this._rotateDelta.y/t.clientHeight),this._rotateStart.copy(this._rotateEnd)}_handleTouchMovePan(o){if(this._pointers.length===1)this._panEnd.set(o.pageX,o.pageY);else{const t=this._getSecondPointerPosition(o),a=.5*(o.pageX+t.x),n=.5*(o.pageY+t.y);this._panEnd.set(a,n)}this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd)}_handleTouchMoveDolly(o){const t=this._getSecondPointerPosition(o),a=o.pageX-t.x,n=o.pageY-t.y,i=Math.sqrt(a*a+n*n);this._dollyEnd.set(0,i),this._dollyDelta.set(0,Math.pow(this._dollyEnd.y/this._dollyStart.y,this.zoomSpeed)),this._dollyOut(this._dollyDelta.y),this._dollyStart.copy(this._dollyEnd);const r=(o.pageX+t.x)*.5,s=(o.pageY+t.y)*.5;this._updateZoomParameters(r,s)}_handleTouchMoveDollyPan(o){this.enableZoom&&this._handleTouchMoveDolly(o),this.enablePan&&this._handleTouchMovePan(o)}_handleTouchMoveDollyRotate(o){this.enableZoom&&this._handleTouchMoveDolly(o),this.enableRotate&&this._handleTouchMoveRotate(o)}_addPointer(o){this._pointers.push(o.pointerId)}_removePointer(o){delete this._pointerPositions[o.pointerId];for(let t=0;t<this._pointers.length;t++)if(this._pointers[t]==o.pointerId){this._pointers.splice(t,1);return}}_isTrackingPointer(o){for(let t=0;t<this._pointers.length;t++)if(this._pointers[t]==o.pointerId)return!0;return!1}_trackPointer(o){let t=this._pointerPositions[o.pointerId];t===void 0&&(t=new te,this._pointerPositions[o.pointerId]=t),t.set(o.pageX,o.pageY)}_getSecondPointerPosition(o){const t=o.pointerId===this._pointers[0]?this._pointers[1]:this._pointers[0];return this._pointerPositions[t]}_customWheelEvent(o){const t=o.deltaMode,a={clientX:o.clientX,clientY:o.clientY,deltaY:o.deltaY};switch(t){case 1:a.deltaY*=16;break;case 2:a.deltaY*=100;break}return o.ctrlKey&&!this._controlActive&&(a.deltaY*=10),a}}function Ba(e){this.enabled!==!1&&(this._pointers.length===0&&(this.domElement.setPointerCapture(e.pointerId),this.domElement.ownerDocument.addEventListener("pointermove",this._onPointerMove),this.domElement.ownerDocument.addEventListener("pointerup",this._onPointerUp)),!this._isTrackingPointer(e)&&(this._addPointer(e),e.pointerType==="touch"?this._onTouchStart(e):this._onMouseDown(e)))}function qa(e){this.enabled!==!1&&(e.pointerType==="touch"?this._onTouchMove(e):this._onMouseMove(e))}function Oa(e){switch(this._removePointer(e),this._pointers.length){case 0:this.domElement.releasePointerCapture(e.pointerId),this.domElement.ownerDocument.removeEventListener("pointermove",this._onPointerMove),this.domElement.ownerDocument.removeEventListener("pointerup",this._onPointerUp),this.dispatchEvent(On),this.state=re.NONE;break;case 1:const o=this._pointers[0],t=this._pointerPositions[o];this._onTouchStart({pointerId:o,pageX:t.x,pageY:t.y});break}}function Fa(e){let o;switch(e.button){case 0:o=this.mouseButtons.LEFT;break;case 1:o=this.mouseButtons.MIDDLE;break;case 2:o=this.mouseButtons.RIGHT;break;default:o=-1}switch(o){case Pt.DOLLY:if(this.enableZoom===!1)return;this._handleMouseDownDolly(e),this.state=re.DOLLY;break;case Pt.ROTATE:if(e.ctrlKey||e.metaKey||e.shiftKey){if(this.enablePan===!1)return;this._handleMouseDownPan(e),this.state=re.PAN}else{if(this.enableRotate===!1)return;this._handleMouseDownRotate(e),this.state=re.ROTATE}break;case Pt.PAN:if(e.ctrlKey||e.metaKey||e.shiftKey){if(this.enableRotate===!1)return;this._handleMouseDownRotate(e),this.state=re.ROTATE}else{if(this.enablePan===!1)return;this._handleMouseDownPan(e),this.state=re.PAN}break;default:this.state=re.NONE}this.state!==re.NONE&&this.dispatchEvent(Ho)}function Na(e){switch(this.state){case re.ROTATE:if(this.enableRotate===!1)return;this._handleMouseMoveRotate(e);break;case re.DOLLY:if(this.enableZoom===!1)return;this._handleMouseMoveDolly(e);break;case re.PAN:if(this.enablePan===!1)return;this._handleMouseMovePan(e);break}}function Ua(e){this.enabled===!1||this.enableZoom===!1||this.state!==re.NONE||(e.preventDefault(),this.dispatchEvent(Ho),this._handleMouseWheel(this._customWheelEvent(e)),this.dispatchEvent(On))}function Ya(e){this.enabled!==!1&&this._handleKeyDown(e)}function Wa(e){switch(this._trackPointer(e),this._pointers.length){case 1:switch(this.touches.ONE){case kt.ROTATE:if(this.enableRotate===!1)return;this._handleTouchStartRotate(e),this.state=re.TOUCH_ROTATE;break;case kt.PAN:if(this.enablePan===!1)return;this._handleTouchStartPan(e),this.state=re.TOUCH_PAN;break;default:this.state=re.NONE}break;case 2:switch(this.touches.TWO){case kt.DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchStartDollyPan(e),this.state=re.TOUCH_DOLLY_PAN;break;case kt.DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchStartDollyRotate(e),this.state=re.TOUCH_DOLLY_ROTATE;break;default:this.state=re.NONE}break;default:this.state=re.NONE}this.state!==re.NONE&&this.dispatchEvent(Ho)}function Ha(e){switch(this._trackPointer(e),this.state){case re.TOUCH_ROTATE:if(this.enableRotate===!1)return;this._handleTouchMoveRotate(e),this.update();break;case re.TOUCH_PAN:if(this.enablePan===!1)return;this._handleTouchMovePan(e),this.update();break;case re.TOUCH_DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchMoveDollyPan(e),this.update();break;case re.TOUCH_DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchMoveDollyRotate(e),this.update();break;default:this.state=re.NONE}}function Ka(e){this.enabled!==!1&&e.preventDefault()}function Ga(e){e.key==="Control"&&(this._controlActive=!0,this.domElement.getRootNode().addEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}function Va(e){e.key==="Control"&&(this._controlActive=!1,this.domElement.getRootNode().removeEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}const Mo=Object.freeze({left:395,top:391,width:294,height:304});function $a(e=Mo,o="jelly",t=.958){const a=o==="grain"?6:12,n=new Fo(t,t*e.height/e.width,o==="jelly"?14:a,o==="jelly"?22:a),i=n.attributes.position;for(let r=0;r<i.count;r++){const s=i.getX(r),l=i.getY(r);if(o!=="jelly"){const p=s*2/t,h=l*2*e.width/(t*e.height),b=Math.sqrt(Math.max(0,1-p*p-h*h));i.setZ(r,o==="paste"?.46*b-.12*h:.49*b);continue}const c=Ce.smoothstep(l,.155,.484),g=Ce.smoothstep(Math.abs(s),.342,.47),v=Ce.smoothstep(-l,.38,.49);i.setZ(r,.39-.71*c-.12*g-.14*v)}return n.computeBoundingSphere(),n}function Za(e,o,t=Mo,a=!1){const n=new $t({transparent:!0,depthWrite:!0,toneMapped:a});return n.onBeforeCompile=i=>{const{left:r,top:s,width:l,height:c}=t,g=typeof XHS_SIZES>"u"?null:XHS_SIZES[o.image.src.split("/").pop().split(".")[0]],{width:v,height:p}=t.sourceSize||g||o.image;i.uniforms.jellyImage={value:o},i.uniforms.photoRect={value:new Rt(r/v,1-(s+c)/p,l/v,c/p)},i.vertexShader=i.vertexShader.replace("#include <common>",`#include <common>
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
      `).replace("vBBWorld = (modelMatrix * bbWP).xyz;","vBBWorld = cameraPosition + mvPosition.xyz * mat3(viewMatrix);"),i.fragmentShader=i.fragmentShader.replace("#include <common>",`#include <common>
        varying vec3 imageProjection;
        uniform sampler2D jellyImage;
        uniform vec4 photoRect;
      `).replace("#include <color_fragment>",`
        vec2 st=imageProjection.xy / imageProjection.z;
        vec4 foodPhoto=texture2D(jellyImage,photoRect.xy+photoRect.zw*st);
        if(foodPhoto.a<.08) discard;
        diffuseColor=foodPhoto;
      `),a&&(i.fragmentShader=i.fragmentShader.replace("#include <tonemapping_fragment>","").replace("return mix(tinted, bbShade(L.rgb, pin, bbEntryNormal(pin)), amt);",`
          vec3 drinkColour=bbShade(L.rgb,pin,bbEntryNormal(pin));
          #ifdef TONE_MAPPING
            drinkColour=toneMapping(drinkColour);
          #endif
          return mix(tinted,drinkColour,amt);`),i.fragmentShader=i.fragmentShader.replace("outgoingLight = bbLiquidApply(outgoingLight, vBBWorld);",`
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
        }`))},e.decoratePearls(n,a?"yoyo-cup-projection-v15":"yoyo-jelly-projection-v14",{display:a})}function Fn(e,o,t,a={}){const{rect:n=Mo,profile:i="jelly",width:r=.958,tiltRange:s=.91}=a,l=$a(n,i,r),c=new wa(new Float32Array(t),1);c.setUsage(xo),l.setAttribute("pieceRoll",c);const g=Za(e,o,n,a.insideCup);function v(p){for(const h of p){const b=(h.color-.5)*s,m=Math.max(0,1-h.age/.52);c.setX(h.slot,b+(h.color>.5?1:-1)*m*1.14)}c.needsUpdate=!0}return{geometry:l,material:g,orient:v}}const Xa=Object.freeze({height:17,topRadius:4.75,bottomRadius:3.3,floor:.15,maxFill:12.8}),jt=600,De=1/90;function Qa({cup:e=Xa}={}){const o=[],t=(e.topRadius-e.bottomRadius)/e.height;let a=1.1,n=0,i=137,r=!1,s=0;function l(){return i=Math.imul(i,1664525)+1013904223>>>0,i/4294967296}function c(b,m=0){if(r||o.length>=jt)return r=!0,null;const _=(b==null?void 0:b.size)??1,u=Math.max(1,_**3);if(n+u>jt)return r=!0,null;n+=u;const L=(.46+l()*.055)*_,f=l()*Math.PI*2,S=.6+l()*1.7;a=Math.max(a,1.04*_);const d={x:Math.cos(f)*S,y:e.height+2.3,z:Math.sin(f)*S},y={x:(l()-.5)*.5,y:-12,z:(l()-.5)*.5,lengthSquared(){return this.x*this.x+this.y*this.y+this.z*this.z}},x={x:0,y:0,z:0,w:1},k={body:{position:d,velocity:y,quaternion:x,interpolatedPosition:d,interpolatedQuaternion:x,sleepState:0},radius:L,item:b,support:m,color:l(),restTime:0,age:0,supported:!1,old:{...d}};return n>=jt-.99999&&(r=!0),k.index=o.length,o.push(k),k}function g(b){var y;const{body:m,radius:_}=b,u=m.position,L=_*(((y=b.item)==null?void 0:y.edge)??1),f=Math.max(e.floor,b.support)+L;u.y<=f&&(u.y=f,b.supported=!0);const S=e.bottomRadius-.06+t*u.y-L*Math.sqrt(1+t*t),d=Math.hypot(u.x,u.z);d>S&&(u.x*=S/d,u.z*=S/d)}function v(){const b=o.filter(m=>m.body.sleepState!==2);if(b.length){for(const m of b){const{position:_,velocity:u}=m.body;m.old.x=_.x,m.old.y=_.y,m.old.z=_.z,m.supported=!1,m.age+=De,u.y-=140*De,_.x+=u.x*De,_.y+=u.y*De,_.z+=u.z*De}for(let m=0;m<5;m++){const _=new Map;for(let u=0;u<o.length;u++){const L=o[u].body.position,f=Math.floor(L.x/a)+64*Math.floor(L.y/a)+4096*Math.floor(L.z/a);_.has(f)||_.set(f,[]),_.get(f).push(u)}for(const u of b){const L=u.body.position,f=Math.floor(L.x/a),S=Math.floor(L.y/a),d=Math.floor(L.z/a);for(let y=-1;y<=1;y++)for(let x=-1;x<=1;x++)for(let P=-1;P<=1;P++){const k=_.get(f+y+64*(S+x)+4096*(d+P));if(k)for(const C of k){const M=o[C],w=M.body.position,T=M.body.sleepState===2?0:1;if(T&&C<=u.index)continue;let R=L.x-w.x,E=L.y-w.y,z=L.z-w.z;const q=u.radius+M.radius,N=R*R+E*E+z*z;if(N>=q*q)continue;const H=Math.sqrt(N)||1e-4;N===0&&(R=1e-4,E=0,z=0);const X=R/H,J=E/H,oe=z/H,ne=(q-H+1e-4)/(1+T);L.x+=X*ne,L.y+=J*ne,L.z+=oe*ne,w.x-=X*ne*T,w.y-=J*ne*T,w.z-=oe*ne*T,J>.2&&T===0&&(u.supported=!0)}}}for(const u of b)g(u)}for(const m of b){const{position:_,velocity:u}=m.body,L=_.x-m.old.x,f=_.y-m.old.y,S=_.z-m.old.z;u.x=L/De*.88,u.y=f/De*.96,u.z=S/De*.88;const d=Math.sqrt(L*L+f*f+S*S);m.restTime=m.supported&&d<.012?m.restTime+De:0,(m.restTime>.25||m.supported&&m.age>3&&d<.025)&&(m.body.sleepState=2,u.x=u.y=u.z=0,_.y+m.radius>=e.maxFill&&(r=!0))}}}function p(b){for(s+=Math.min(b,.045);s>=De;)v(),s-=De}function h(){o.length=0,i=137,r=!1,s=0,n=0,a=1.1}return{pearls:o,spawn:c,step:p,reset:h,get full(){return r},get fraction(){return r?1:n/jt}}}const ye=(e,o,t,a)=>({left:e,top:o,width:t,height:a}),Ja={"black-sugar-boba":{rect:ye(40,42,290,296),profile:"round",width:1.024,tiltRange:.56},"white-pearls":{rect:ye(40,82,1174,1140),profile:"round",width:1.01,tiltRange:.62},"coconut-jelly":{rect:ye(38,396,286,298)},"grass-jelly":{rect:Mo},pudding:{rect:ye(754,394,298,304)},"taro-balls":{variants:[ye(25,762,316,290),ye(386,758,314,296),ye(748,762,308,290)],profile:"round",width:1,tiltRange:1.8},"red-beans":{variants:[ye(1100,86,330,218),ye(1101,788,334,244)],profile:"round",width:1.15,tiltRange:2.8},"popping-boba":{rect:ye(397,44,292,290),profile:"round",width:1.04,tiltRange:.58},sago:{rect:ye(760,45,290,292),profile:"grain",width:1.04,tiltRange:.54},"taro-paste":{rect:ye(1086,380,354,322),profile:"paste",width:1.27,tiltRange:.48},mango:{sheet:"fruit",rect:ye(69,45,486,528),profile:"jelly",width:1.08,tiltRange:2.65},strawberry:{sheet:"fruit",rect:ye(692,43,492,538),profile:"round",width:1.06,tiltRange:4.6},blueberry:{sheet:"fruit",rect:ye(54,679,530,538),profile:"round",width:1.034,tiltRange:6.28},lemon:{sheet:"fruit",rect:ye(647,660,565,571),profile:"round",width:1.65,tiltRange:6.28}};async function er(){const e=new Rn,[o,t,a]=await Promise.all(["toppings-v12","white-pearl-single-v11","fruit-in-cup-v1"].map(async n=>{const i=await e.loadAsync("./materials/"+n+".png");return i.colorSpace=vt,i}));return{atlas:o,white:t,fruit:a}}const tr=Array.from({length:7},(e,o)=>{const t=2.4*o,a=1-2*(o+.5)/7,n=Math.sqrt(1-a*a);return{offset:new Z(n*Math.cos(t),a,n*Math.sin(t)).multiplyScalar(.31),radius:.19+o%3*.013}}),or=(e,o)=>e.viewZ-o.viewZ||e.index-o.index;function nr(e,o){const t=e.onBeforeCompile.bind(e),a=e.customProgramCacheKey();e.customProgramCacheKey=()=>a+"-"+o,e.onBeforeCompile=(n,i)=>{t(n,i),o==="mango"?n.fragmentShader=n.fragmentShader.replace("diffuseColor=foodPhoto;",`
          vec3 pulp=foodPhoto.rgb;
          foodPhoto.rgb=vec3(.25+.81*pulp.r,.072+.92*pow(pulp.g,.72),.004+.68*pulp.b);
          diffuseColor=foodPhoto;`).replace("return mix(tinted,drinkColour,amt);","return mix(drinkColour,colIn,.95*exp(-t*7.4));").replace("float hidden=1.-exp(-t*26.);","float hidden=1.-exp(-t*12.);"):n.fragmentShader=n.fragmentShader.replace("return mix(tinted,drinkColour,amt);",`
        float transmission=.82*exp(-t*3.25);
        vec3 lemon=colIn*vec3(1.,.86,.47)+vec3(.044,.018,.002);
        return mix(drinkColour,lemon,transmission);`)}}const ar=[[-1.84,6.55,.26,.84],[1.75,10.05,-.23,.93],[.96,4.84,.33,1],[-.86,8.5,1.02,1.13]];function rr(e,o,t){const a=ar[e.index];if(!a)return!1;const{center:n,piece:i}=e,r=Ce.smoothstep(o,5,12)*Ce.smoothstep(o-n.y,-.5,1.5),s=e.float??0,l=Ce.damp(s,r,6,t);e.float=Math.abs(l-r)<.001?r:l;const c=e.float*Math.min(1,i.radius/e.originalRadius),[g,v,p,h]=a,b=v*Math.min(1,o/13.7),m=2.89+.097*b;e.scale*=1+c*(h-1);const _=Math.sqrt(m*m-g*g)-e.scale*.48-(1.12-p)*2.7;return n.x+=(g-n.x)*c,n.y+=(b-n.y)*c,n.z+=(_-n.z)*c,e.float!==r}function ir(e,o){const t=new Map,a=new zn,n=new Zt;function i(l){var b;const c=l.item.id,g=Ja[c],v=((b=g.variants)==null?void 0:b[Math.floor(l.color*g.variants.length)])??g.rect,p=c==="sago";let h=t.get(v);if(!h){const m=jt*(p?7:1),_=c==="white-pearls"?o.white:o[g.sheet??"atlas"],u=Fn(e,_,m,{...g,rect:v,insideCup:!0}),L=new Xt(u.geometry,u.material,m);L.name=c,e.finish&&(c==="mango"||c==="lemon")&&nr(L.material,c),L.count=0,L.frustumCulled=!1,L.scale.setScalar(.1),L.renderOrder=2,L.instanceMatrix.setUsage(xo),e.addTopping(L),h={mesh:L,list:[],orient:u.orient,dirty:!0,lastView:new Z},t.set(v,h)}for(let m=0;m<(p?7:1);m++){const _=p?tr[m]:null;h.list.push({piece:l,originalRadius:l.radius,grain:_,index:h.list.length,center:new Z,color:_?(l.color+m*.37)%1:l.color,age:0,viewZ:0,slot:-1})}h.mesh.count=h.list.length,h.dirty=!0}function r(l,c,g=!1,v=0,p=0){if(l.length){c.updateMatrixWorld();for(const h of t.values()){const{mesh:b,list:m,lastView:_}=h;if(!m.length)continue;b.updateWorldMatrix(!0,!1);const u=b.modelViewMatrix.multiplyMatrices(c.matrixWorldInverse,b.matrixWorld).elements,L=e.finish&&b.name==="lemon";if(L&&h.lastLevel!==v&&(h.lastLevel=v,h.dirty=!0),!(!g&&!h.dirty&&_.x===u[2]&&_.y===u[6]&&_.z===u[10])){_.set(u[2],u[6],u[10]),h.dirty=!1;for(const f of m){const{piece:S,grain:d,center:y}=f,{body:x,color:P,age:k,radius:C}=S;x.sleepState!==2&&(h.dirty=!0),f.age=k;const M=C/.49;if(f.scale=M,d){const w=Math.min(1,k/.52);a.set(P*15+2*w,P*33-w,P*8+w),y.copy(d.offset).applyEuler(a).multiplyScalar(M).add(x.position),f.scale*=d.radius/.49}else y.copy(x.position);L&&rr(f,v,p)&&(h.dirty=!0),f.viewZ=u[2]*y.x+u[6]*y.y+u[10]*y.z}m.sort(or);for(let f=0;f<m.length;f++){const S=m[f];S.slot=f,n.makeScale(S.scale,S.scale,S.scale).setPosition(S.center),b.setMatrixAt(f,n)}b.instanceMatrix.needsUpdate=!0,h.orient(m)}}}}function s(){for(const{mesh:l,list:c}of t.values())l.count=0,c.length=0}return{add:i,update:r,reset:s}}const sr=Object.freeze({transmission:.84,roughness:.24,depth:.77});function lr(e=sr){const o=new Pe({color:"#9d602e",metalness:0,roughness:e.roughness,transmission:e.transmission,thickness:1,ior:1.36,attenuationColor:"#985022",attenuationDistance:1.3-e.depth,specularIntensity:.24,clearcoat:.12,clearcoatRoughness:.22,envMapIntensity:.6});return o.onBeforeCompile=t=>{t.fragmentShader=t.fragmentShader.replace("#include <transmission_fragment>",In.transmission_fragment.replace("material.thickness = thickness;","material.thickness = thickness * clamp(abs(dot(normal, normalize(vViewPosition))), 0.08, 1.0);"))},o.customProgramCacheKey=()=>"yoyo-gel-volume-study-v1",o}function cr(e,o){const t=new Qt;t.background=new G("#3e3931");function a(l,c,g,v,p,h){const b=new $(new Fo(c,g),new $t({color:l,side:Jt}));b.position.set(v,p,h),b.lookAt(0,0,0),t.add(b)}a("#fff5df",3,5,-4,5,5),a("#7e7160",4,5,5,2,3),a("#c2a578",2,4,-3,1,-5);const n=new Dn(e),i=n.fromScene(t,.04);o.environment=i.texture,t.traverse(l=>{var c,g;(c=l.geometry)==null||c.dispose(),(g=l.material)==null||g.dispose()}),n.dispose(),o.add(new jn("#fff3dc","#493222",.7));const r=new mo("#fff6e7",2);r.position.set(-3,6,5),o.add(r);const s=new mo("#bd8d59",.35);return s.position.set(4,2,-3),o.add(s),i}const so=[{id:"black-sugar-boba",name:"黑糖珍珠",size:1,rate:34,portion:32},{id:"white-pearls",name:"白玉珍珠",size:.98,rate:34,portion:32,colors:["#fff3e4","#ffedcf"]},{id:"coconut-jelly",name:"椰果",size:1.14,rate:22,portion:20,edge:1.28},{id:"grass-jelly",name:"仙草",size:1.17,rate:21,portion:19,edge:1.28},{id:"pudding",name:"布丁",size:1.38,rate:14,portion:13,edge:1.22},{id:"taro-balls",name:"芋圆",size:1.14,rate:23,portion:21},{id:"red-beans",name:"红豆",size:.74,rate:53,portion:50},{id:"popping-boba",name:"爆爆珠",size:.89,rate:39,portion:36},{id:"sago",name:"西米露",size:.84,rate:39,portion:36},{id:"taro-paste",name:"芋泥",size:1.63,rate:9,portion:8}],Qe=[{id:"mango",name:"芒果",size:1.54,edge:1.07,rate:12,portion:11,jam:{seed:4,dark:"#fc8502",fruit:"#ffb70d",light:"#ffdb54",gain:1.04,fleck:.14}},{id:"strawberry",name:"草莓",size:2.08,edge:1.03,rate:6,portion:5,jam:{seed:0,dark:"#71041a",fruit:"#de0024",light:"#ff7980",gain:.6,fleck:.24}},{id:"blueberry",name:"蓝莓",size:1.11,edge:1.01,rate:24,portion:22,jam:{seed:12,dark:"#240f31",fruit:"#741455",light:"#cb87b1",gain:.74,fleck:.14}},{id:"lemon",name:"柠檬",size:2.7,edge:1.62,rate:3,portion:3,juice:"#f5e795"}],Nn=new Set;let Xe=!1,ht;function _o(e){const o=new Audio(e);return o.muted=Xe,Nn.add(o),o}function ur(e){return ht||(ht=e.createGain(),ht.gain.value=Xe?0:1,ht.connect(e.destination)),ht}function fr(e){function o(){e.setAttribute("aria-pressed",String(!Xe)),e.dataset.tip=Xe?"开启音效":"关闭音效"}e.onclick=()=>{Xe=!Xe;for(const t of Nn)t.muted=Xe;ht&&(ht.gain.value=Xe?0:1),o()},o()}let Oe;function Ko(e,o){let t,a,n=0;const i=new Set;function r(p){console.warn("音效加载失败 "+e,p)}function s(){return fetch(e).then(p=>{if(!p.ok)throw Error(p.statusText);return p.arrayBuffer()}).catch(p=>(r(p),null))}let l=s();function c(){if(window.AudioContext){try{Oe??(Oe=new AudioContext)}catch(p){r(p);return}Oe.state!=="running"&&Oe.resume().catch(r),!(t||a)&&(a=!0,l??(l=s()),l.then(p=>p&&Oe.decodeAudioData(p)).then(p=>{t=p}).catch(r).finally(()=>{a=!1,l=null}))}}function g({variant:p,rate:h,gain:b,interval:m}){if(!t||Oe.state!=="running"||Oe.currentTime<n)return;n=Oe.currentTime+m;const _=Oe.createBufferSource(),u=Oe.createGain();_.buffer=t,_.playbackRate.value=h,u.gain.value=b,_.connect(u).connect(ur(Oe)),_.onended=()=>i.delete(_),i.add(_),_.start(0,p*o,o)}function v(){for(const p of i)p.stop();i.clear(),n=0}return{arm:c,play:g,clear:v}}function dr(e,o){const t=new Set;return{add(a){t.add(a)},clear(){t.clear()},update(a){for(const n of t){const i=a>e+.001&&n.body.position.y-n.radius<=a;!i&&!n.supported&&n.body.sleepState!==2||(t.delete(n),o(n,i))}}}}const hr=.32,pr=new Set(["grass-jelly","coconut-jelly","pudding","taro-paste","mango","strawberry","lemon"]);function mr(e,o){const{item:t,color:a,index:n}=e,i=Math.min(t.size,1.7),r=pr.has(t.id),s=o&&r&&(i>1.3||a>.55),c=(s?6:o?3:0)+n%(s?2:3),g=(1.04-.38*(i-1)+(a-.5)*.19)*(r?.92:1),v=i<.9?.76:r?.92:1,p=(s?.145:.078)+(i-.7)*.032+a*.034;return{variant:c,rate:g,gain:v,interval:p}}function vr(e){const o=Ko("./sounds/topping-v32.mp3",hr),t=dr(e,(n,i)=>o.play(mr(n,i)));function a(){t.clear(),o.clear()}return{arm:o.arm,add:t.add,update:t.update,clear:a}}const gr=140,br=8;function yr(e,o=gr){let t=null,a=null;const n=()=>{const{event:r,target:s}=t;clearTimeout(t.timer),t=null,a=r.pointerId,s.dispatchEvent(new PointerEvent("pointerdown",{bubbles:!0,cancelable:!0,pointerId:r.pointerId,pointerType:"touch",isPrimary:r.isPrimary,button:0,buttons:1,clientX:r.clientX,clientY:r.clientY}))};function i(r){const s=performance.now()+r;t.timer=setTimeout(()=>{performance.now()-s>30?i(50):n()},r)}e.addEventListener("pointerdown",r=>{if(!r.isTrusted||r.pointerType!=="touch")return;const s=r.target.closest(".material");!s||getComputedStyle(s).touchAction!=="pan-y"||(r.stopPropagation(),!(t||a!==null)&&(t={event:r,target:s},i(o)))},!0),e.addEventListener("pointermove",r=>{(t==null?void 0:t.event.pointerId)===r.pointerId&&(Math.hypot(r.clientX-t.event.clientX,r.clientY-t.event.clientY)<=br||(clearTimeout(t.timer),t=null))},!0),e.addEventListener("pointerup",r=>{(t==null?void 0:t.event.pointerId)===r.pointerId&&n(),a===r.pointerId&&(a=null)},!0),e.addEventListener("pointercancel",r=>{(t==null?void 0:t.event.pointerId)===r.pointerId&&(clearTimeout(t.timer),t=null),a===r.pointerId&&(a=null)},!0),e.addEventListener("touchmove",r=>{a!==null&&r.cancelable&&r.preventDefault()},{passive:!1})}const wr=[{id:"tea",side:"left",name:"茶底",items:["tea-black","tea-jasmine-green","tea-oolong"]},{id:"tea-ice",side:"left",name:"茶底与方冰",items:["tea-puer","tea-matcha","ice-cubes"]},{id:"milk",side:"left",name:"奶",items:["milk-fresh","milk-oat","milk-coconut"]},{id:"fruit",side:"left",name:"水果",items:Qe.map(({id:e,name:o,juice:t})=>({name:o,forms:[{id:e,label:"果切"},t?{id:e+"-juice",label:"果汁"}:{id:e+"-jam",label:"果酱"}]}))},{id:"pearls",side:"right",name:"珍珠",items:["black-sugar-boba","white-pearls","popping-boba","sago"]},{id:"jelly",side:"right",name:"冻",items:["coconut-jelly","grass-jelly","pudding"]},{id:"taro",side:"right",name:"芋与豆",items:["taro-balls","taro-paste","red-beans"]},{id:"foam",side:"right",name:"奶盖",items:["foam-original","foam-cheese","foam-matcha","foam-cocoa"]}],vo=new Map;function xr(e,o=wr){vo.clear();for(const{id:t,side:a,name:n,items:i}of o){const r=document.createElement("div");r.className="shelf",r.dataset.shelf=t,r.setAttribute("role","group"),r.setAttribute("aria-label",n);for(const s of i){const l=document.createElement("div");l.className="slot",yr(l),s.forms?l.append(...Mr(s)):vo.set(s,l),r.append(l)}e[a].append(r)}}function Mr({name:e,forms:o}){const t=document.createElement("div");t.className="forms",t.setAttribute("role","group"),t.setAttribute("aria-label",e+"形态");const a=o.map(({id:r})=>{const s=document.createElement("div");return s.className="form",vo.set(r,s),s}),n=o.map(({label:r},s)=>{const l=document.createElement("button");return l.type="button",l.textContent=r,l.setAttribute("aria-label",e+r),l.onclick=()=>i(s),t.append(l),l});function i(r){t.style.setProperty("--at",r),a.forEach((s,l)=>{s.inert=l!==r}),n.forEach((s,l)=>s.setAttribute("aria-pressed",String(l===r)))}return i(0),[...a,t]}function no(e,o){const t=vo.get(e);if(!t)throw new Error(`station-layout.js 未安排食材位置：${e}`);t.replaceChildren(o)}function Lo({name:e,vessel:o,photo:t,verb:a="添加"}){const n=document.createElement("button");n.type="button",n.className="material",n.dataset.vessel=o,n.setAttribute("aria-label",`长按${a}${e}`);const i=document.createElement("span"),r=new Image,s=document.createElement("span");return i.className="art",r.alt="",r.draggable=!1,r.src=`./materials/${t}.png`,i.append(r),s.className="name",s.textContent=e,n.append(i,s),n}function _r(e,o,t){const a=Qa({cup:e.pearlCup}),n=ir(e,o),i=vr(e.liquidCup.floor),r=new Map;let s=so[0],l=null,c=0,g=0;function v(){l&&r.get(s).classList.remove("pouring"),l=null,c=0}function p(L,f){if(a.full||l)return;i.arm();const S=r.get(L);f!==void 0&&S.setPointerCapture(f),s=L,l={pointerId:f},S.classList.add("pouring"),b(),c=0}for(const L of[...so,...Qe]){const f=Qe.includes(L),S=f?"fruit-"+L.id:L===so[0]?L.id:"topping-"+L.id,d=Lo({name:L.name,vessel:f?"bowl":"jar",photo:S});d.dataset.topping=L.id,r.set(L,d),no(L.id,d),d.addEventListener("pointerdown",y=>{y.button===0&&(y.preventDefault(),p(L,y.pointerId))});for(const y of["pointerup","pointercancel","lostpointercapture"])d.addEventListener(y,x=>{(l==null?void 0:l.pointerId)===x.pointerId&&v()});d.addEventListener("contextmenu",y=>y.preventDefault()),d.addEventListener("keydown",y=>{[" ","Enter"].includes(y.key)&&(y.preventDefault(),y.repeat||p(L))}),d.addEventListener("keyup",y=>{s===L&&[" ","Enter"].includes(y.key)&&v()}),d.addEventListener("blur",()=>{s===L&&l&&v()})}function h(){v(),i.clear()}window.addEventListener("blur",h),window.addEventListener("pagehide",h),document.addEventListener("visibilitychange",()=>{document.hidden&&h()});function b(){const L=s.id==="mango"&&t?t.support-s.size*.54:0,f=a.spawn(s,L);f&&(n.add(f),i.add(f),Qe.includes(s)&&g++,r.get(s).classList.add("added"))}function m(L,f,S,d){if(S){S.empty?n.reset():n.update(a.pearls,f,S.held,d,L);return}if(l){for(c+=L*s.rate;c>=1&&!a.full;)b(),c--;a.full&&v()}a.step(L),i.update(d),n.update(a.pearls,f,!1,d,L)}function _(){h(),s=so[0],g=0,a.reset(),n.reset();for(const L of r.values())L.classList.remove("added")}function u(L){const f=[...r.keys()];for(const S of L){const d=f.find(x=>x.id===S),y=a.spawn(d,S==="mango"?t.support-d.size*.54:0);if(!y)throw Error("小料份量有误");n.add(y),Qe.includes(d)&&g++,a.step(Math.min(.045,1/d.rate))}if(L.length)for(let S=0;S<45;S++)a.step(.04)}return{restore:u,update:m,reset:_,stop:h,pieces:a.pearls,get fruitCount(){return g},get active(){return l?s:null}}}const Go=8,Re=1/120,Lr=[[.2,1.55,1.04,.18],[1.65,-.86,1.08,-.28],[-1.62,-.68,1.03,.06],[1.74,1.54,1.01,.42],[-1.73,1.56,1.08,-.37],[-.44,-2,1.06,.32],[.07,.05,1.02,-.22],[1.95,-.18,1.04,-.09]];function Sr(e,o=()=>{},t){const a=[],n=[];let i=0,r=0,s=0;const l=(e.topRadius-e.bottomRadius)/e.height;function c(){s=0;for(const u of a)u.asleep=!1}function g(){if(a.length>=Go)return!1;const u=a.length,[L,f,S,d]=Lr[u];return a.push({x:L,z:f,y:e.height+1.7+u*.015,r:S,roll:d,i:u,age:0,vx:L*.68,vy:-11,vz:f*.68,wet:!1}),c(),!0}function v(u,L){const f=e.floor+1.03*u.r;L&&u.y<f&&u.vy<-6&&t("cup",u,-u.vy),u.y=Math.max(f,u.y);const S=e.bottomRadius+l*u.y-.12-1.21*u.r,d=Math.hypot(u.x,u.z);if(d>S){if(L){const y=(u.vx*u.x+u.vz*u.z)/d-l*u.vy;y>4&&t("cup",u,y)}u.x*=S/d,u.z*=S/d}}function p(u){if(!u||u.length===n.length)return;let L=0;for(const f of u)f.body.sleepState===2&&L++;if(L!==n.length){n.length=0;for(const f of u)f.body.sleepState===2&&n.push(f);n.sort((f,S)=>S.body.position.y+S.radius-(f.body.position.y+f.radius)),c()}}function h(u,L){let f=e.floor+1.03*u.r;for(const d of n){const y=d.body.position,x=u.r+d.radius;if(y.y+x<=f)break;const P=x**2-(u.x-y.x)**2-(u.z-y.z)**2;P>0&&(f=Math.max(f,y.y+Math.sqrt(P)))}const S=Math.min(f,e.height-1.46*u.r,u.oy+9*Re);u.y<S&&(L&&u.vy<-6&&t("bed",u,-u.vy),u.y=S,u.lifted=!0)}function b(u){if(!a.length||a[0].asleep)return;for(const f of a){f.age+=Re,f.lifted=!1,f.ox=f.x,f.oy=f.y,f.oz=f.z;const S=u-f.y;if(u>e.floor+.15&&S>-f.r){f.wet||(f.wet=!0,o(f.x,f.z),f.vy<-6&&(t==null||t("water",f,-f.vy)));const d=u-(.19+.07*Math.sin(4*f.i))*f.r;f.vy+=Re*(Math.min(210,(d-f.y)*148)-11*f.vy),f.vx*=.975,f.vz*=.975}else f.vy-=165*Re;f.x+=f.vx*Re,f.y+=f.vy*Re,f.z+=f.vz*Re}for(let f=0;f<6;f++){const S=f===0&&!!t;for(const d of a){for(let y=0;y<d.i;y++){const x=a[y];let P=d.x-x.x,k=d.y-x.y,C=d.z-x.z;const M=Math.hypot(P,k,C),w=1.025*(d.r+x.r)-M;if(w<=0)continue;if(S&&M>0){const R=((x.vx-d.vx)*P+(x.vy-d.vy)*k+(x.vz-d.vz)*C)/M;R>5&&t("ice",d,R)}const T=.5*w/(M||1);M||(P=1),d.x+=P*T,d.y+=k*T,d.z+=C*T,x.x-=P*T,x.y-=k*T,x.z-=C*T}v(d,S),n.length&&h(d,S)}}let L=!0;for(const f of a)f.vx=(f.x-f.ox)/Re*.974,f.vy=f.lifted?0:(f.y-f.oy)/Re*.987,f.vz=(f.z-f.oz)/Re*.974,(f.age<.75||f.lifted&&f.y-f.oy>.004||Math.hypot(f.vx,f.vy,f.vz)>(f.wet?.19:.33))&&(L=!1);if(s=L?s+Re:0,s>.16)for(const f of a)f.asleep=!0,f.vx=f.vy=f.vz=0}function m(u,L,f){for(p(f),Math.abs(L-r)>.001&&(c(),r=L),i+=Math.min(.1,u);i>=Re;)b(L),i-=Re}function _(){a.length=n.length=0,i=r=s=0}return{cubes:a,add:g,step:m,reset:_}}const kr={width:1254,height:1254},Co=[[[439,696],[446,681],[533,652],[555,652],[650,684],[664,698],[662,754],[643,839],[627,856],[571,858],[458,839],[435,826],[435,770]],[[348,560],[350,548],[367,537],[480,493],[490,494],[515,530],[545,623],[545,636],[533,646],[430,689],[415,691],[389,674],[378,657]],[[651,832],[655,815],[668,808],[789,773],[802,775],[810,787],[835,915],[834,930],[826,936],[708,964],[696,963],[676,946],[667,922]],[[441,1017],[456,920],[474,890],[502,853],[557,860],[613,869],[645,884],[651,910],[643,993],[634,1013],[601,1043],[590,1047],[449,1033],[441,1027]]];function Pr(e,o,t){const a=Co[t%Co.length],n=a.map(m=>m[0]),i=a.map(m=>m[1]),r=Math.min(...n)-3,s=Math.min(...i)-3,l=Math.max(...n)-r+3,c=Math.max(...i)-s+3,g=Fn(e,o,1,{rect:{left:r,top:s,width:l,height:c,sourceSize:kr},insideCup:!0,width:t%4===0?1.21:1.15}),v=g.material,p=v.onBeforeCompile,h=v.customProgramCacheKey();v.customProgramCacheKey=()=>h+"-ice-"+t%Co.length,v.depthTest=!1,v.depthWrite=!1;const b=a.map(([m,_],u)=>{const[L,f]=a[(u+1)%a.length],S=Math.hypot(L-m,f-_);return new Z((_-f)/S,(L-m)/S,((m-r)*(f-_)-(_-s)*(L-m))/S)});return v.onBeforeCompile=(m,_)=>{p(m,_),m.uniforms.cutEdges={value:b},m.fragmentShader=m.fragmentShader.replace("uniform mat4 uLqInv;","float iceVisibility=1.; uniform mat4 uLqInv;").replace("return mix(tinted,drinkColour,amt);",`
        iceVisibility=exp(-t*(1.2+.115*L.w));
        return mix(colIn,tinted,.72);`).replace("outgoingLight=bbLiquidApply(outgoingLight,samplePoint);",`
        outgoingLight=bbLiquidApply(outgoingLight,samplePoint);
        diffuseColor.a*=iceVisibility;`).replace("uniform vec4 photoRect;",`uniform vec4 photoRect;
        uniform vec3 cutEdges[${b.length}];`).replace("diffuseColor=foodPhoto;",`
        vec2 px=vec2(st.x,1.-st.y)*vec2(${l}.0,${c}.0);
        float edge=1e3;
        for(int i=0;i<${b.length};i++) edge=min(edge,dot(cutEdges[i],vec3(px,1.)));
        if(edge < 0.) discard;
        float light=dot(foodPhoto.rgb,vec3(.21,.72,.07));
        float alpha=.46+.51*smoothstep(.045,.39,abs(light-.48));
        float border=1.-smoothstep(0.,6.,edge);
        foodPhoto.a=smoothstep(0.,max(1.,fwidth(edge)),edge)*max(alpha,border*.79);
        if(foodPhoto.a<.04) discard;
        diffuseColor=foodPhoto;`),e.finish&&(m.fragmentShader=m.fragmentShader.replace("1.2+.115*L.w",".94+.042*L.w").replace("return mix(colIn,tinted,.72);",`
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
       diffuseColor=foodPhoto;`))},g}function Cr(e,o,{writeDepth:t=!1}={}){const a=new Zt,n=Array.from({length:Go},(c,g)=>{const{geometry:v,material:p}=Pr(e,o,g);t&&(p.depthTest=!0,p.depthFunc=xa,p.depthWrite=!0);const h=new Xt(v,p,1);return h.frustumCulled=!1,h.visible=!1,h.name="ice-"+g,h.scale.setScalar(.1),e.addTopping(h),h}),i=[1.12,1.08,1.16,1.03,1.07],r=[.3,.57,.38,-.21,.02];function s(c,g,v=0){g.updateMatrixWorld();const p=[];for(const[h,b]of n.entries()){const m=c[h];if(b.visible=!!m,!m)continue;b.updateWorldMatrix(!0,!1);const _=b.modelViewMatrix.multiplyMatrices(g.matrixWorldInverse,b.matrixWorld).elements;p.push({mesh:b,z:_[2]*m.x+_[6]*m.y+_[10]*m.z});const u=e.finish&&m.wet?Ce.smoothstep(v,1,4)*Math.min(1,m.age):0,L=2*m.r*(1+((i[h]??1)-1)*u);a.makeScale(L,L,L).setPosition(m.x,m.y+(r[h]??0)*u,m.z),b.setMatrixAt(0,a),b.instanceMatrix.needsUpdate=!0;const f=b.geometry.attributes.pieceRoll;f.setX(0,m.roll+(h%2?1:-1)*1.32*Math.max(0,1-m.age/.57)**2),f.needsUpdate=!0}p.sort((h,b)=>h.z-b.z).forEach(({mesh:h},b)=>{h.renderOrder=3+b*.2})}function l(){for(const c of n)c.visible=!1}return{update:s,hide:l}}function Er(e,o,t){const a=e==="water"?4:e==="ice"?2:0,n=e==="bed",i=(n?.77:.94)+o.i*5%8*.016,s=Math.min(1,Math.sqrt(t/48))*(n?.55:e==="water"?1:e==="ice"?.84:.88);return{variant:a+o.i%2,rate:i,gain:s,interval:t<9?.035:.095}}function Tr(){const e=Ko("./sounds/ice-v33.mp3",.4);let o=!1,t=null;function a(){o=!0,e.arm()}function n(s,l,c){if(!o)return;const g=Er(s,l,c);(!t||g.gain>t.gain)&&(t=g)}function i(){t&&e.play(t),t=null}function r(){o=!1,t=null,e.clear()}return{arm:a,contact:n,flush:i,clear:r}}async function Ar(e){const o=Lo({name:"方冰",vessel:"jar",photo:"ice-cubes"});o.id="ice-jar",o.disabled=!0,no("ice-cubes",o);const t=await new Rn().loadAsync(o.querySelector("img").src);t.colorSpace=vt;const a=Tr(),n=Sr(e.pearlCup,e.iceRipple,a.contact),i=Cr(e,t,{writeDepth:!0});let r=null,s=0;function l(){r=null,s=0,o.classList.remove("pouring")}function c(){const m=n.cubes.length,_=m===Go;o.classList.toggle("added",m>0),_&&l(),o.disabled=_}function g(){n.add()&&(a.arm(),c())}function v(m){r||o.disabled||(m!==void 0&&o.setPointerCapture(m),r={pointerId:m},s=.35,o.classList.add("pouring"),g())}o.addEventListener("pointerdown",m=>{m.button===0&&(m.preventDefault(),v(m.pointerId))});for(const m of["pointerup","pointercancel","lostpointercapture"])o.addEventListener(m,_=>{(r==null?void 0:r.pointerId)===_.pointerId&&l()});o.addEventListener("contextmenu",m=>m.preventDefault()),o.addEventListener("keydown",m=>{[" ","Enter"].includes(m.key)&&(m.preventDefault(),m.repeat||v())}),o.addEventListener("keyup",m=>{[" ","Enter"].includes(m.key)&&l()}),o.addEventListener("blur",l),o.addEventListener("click",m=>{!m.detail&&!r&&g()});function p(){l(),a.clear()}window.addEventListener("blur",p),window.addEventListener("pagehide",p),document.addEventListener("visibilitychange",()=>{document.hidden&&p()});function h(m,_,u,L,f){if(r&&(s-=m)<=0&&(s+=.35,g()),!!n.cubes.length){if(f!=null&&f.empty){i.hide();return}(!f||f.held)&&n.step(m,u,f?[]:L),a.flush(),i.update(n.cubes,_,u)}}function b(){p(),n.reset(),i.hide(),e.clearIceRipples(),c()}return c(),{restore(m,_,u){for(let L=0;L<m;L++)n.add();for(let L=0;L<19;L++)n.step(.08,_,u);c()},update:h,reset:b,stop:p,cubes:n.cubes,get active(){return!!r}}}const Nt=[{id:"original",name:"原味奶盖",color:"#fff3da"},{id:"cheese",name:"芝士奶盖",color:"#ffda8d"},{id:"matcha",name:"抹茶奶盖",color:"#bace7c"},{id:"cocoa",name:"可可奶盖",color:"#b17b5b"}],Un=3.2,mn=.85,Rr=1.72,zr=4.1;function Ir(){let e=null,o=!1,t=0,a=0;function n(c){return!Nt.includes(c)||o||t>=1||e&&e!==c?!1:(e=c,o=!0,t=Math.max(.045,t),!0)}function i(){o=!1}function r(c){!e||!(c>0)||(a=Math.min(mn,a+c),o&&(t=Math.min(1,t+c/Un)),t>=1&&i())}function s(){e=null,a=t=0,i()}function l(c,g){const v=L=>g.rb+(g.rt-g.rb)*(Math.min(L,g.height)-g.floor)/(g.height-g.floor),p=Math.min(zr,g.height+Rr-c),h=a/mn,b=e?1-.95*(1-h)**2:0,m=p*t,_=m*(.26+.06*b),u=c+m-_;return{level:c,coverage:b,height:m,rise:_,shoulder:u,peak:c+m,radius:v(u)*b,lowerRadius:v(c)*b}}return{begin:n,stop:i,step:r,reset:s,surface:l,get flavor(){return e},get pressing(){return o},get full(){return t>=1},get amount(){return t}}}function Dr({rack:e,flavor:o,amount:t,fill:a,pour:n,mount:i=(r,s)=>e.append(s)}){const r=Ir(),s=new Map,l=_o("./sounds/foam-v34.mp3");l.preload="auto",l.loop=!0;let c=null,g=null,v="";function p(){const u=r.flavor??g??Nt[0],L=r.full?100:Math.floor(100*r.amount),f=u.id+L+r.pressing+!!r.flavor;if(f!==v){v=f,o&&(o.textContent=u.name),t&&(t.textContent=L+"%"),a&&(a.style.width=L+"%");for(const[S,d]of s)d.disabled=r.full||!!r.flavor&&r.flavor!==S,d.classList.toggle("chosen",S===r.flavor),d.classList.toggle("pouring",r.pressing&&S===r.flavor);n&&(n.classList.toggle("pouring",r.pressing),n.disabled=r.full,n.textContent=r.full?"奶盖已满":"长按加奶盖")}}function h(){c&&l.pause(),c=null,r.stop(),p()}function b(u,L){function f(S){c||u.disabled||r.begin(L??r.flavor??Nt[0])&&(S!==void 0&&u.setPointerCapture(S),c={b:u,pointerId:S},l.error&&l.load(),l.play().catch(d=>{d.name!=="AbortError"&&console.warn("奶盖音效播放失败",d)}),p())}u.onpointerdown=S=>{S.button===0&&(S.preventDefault(),f(S.pointerId))},u.onpointerup=u.onpointercancel=u.onlostpointercapture=S=>{(c==null?void 0:c.pointerId)===S.pointerId&&h()},u.oncontextmenu=S=>S.preventDefault(),u.onkeydown=S=>{(S.key===" "||S.key==="Enter")&&(S.preventDefault(),S.repeat||f())},u.onkeyup=S=>{(c==null?void 0:c.b)===u&&(S.key===" "||S.key==="Enter")&&h()},u.onblur=()=>{(c==null?void 0:c.b)===u&&h()},u.onclick=S=>{!S.detail&&!c&&(f(),h())}}Nt.forEach((u,L)=>{const f=document.createElement("button");f.type="button",f.className="bottle",f.style.setProperty("--offset",L*100/3+"%"),f.setAttribute("aria-label","长按添加"+u.name),f.innerHTML="<i></i><span>"+u.name+"</span>",f.onpointerenter=()=>{g=u,p()},f.onpointerleave=()=>{g=null,p()},s.set(u,f),i(u,f),b(f,u)}),n&&b(n),window.addEventListener("blur",h),window.addEventListener("pagehide",h),document.addEventListener("visibilitychange",h);function m(){r.reset(),g=null,h(),l.currentTime=0}function _(u){r.step(u),c&&!r.pressing?h():p()}return p(),{state:r,update:_,reset:m,stop:h}}const we=128,Et=56,go=12,Yn=Array.from({length:we},(e,o)=>{const t=2*Math.PI*o/we;return{a:t,x:Math.cos(t),z:Math.sin(t)}});function jr(){const e=new gt,o=[];for(let t=0;t<Et+go;t++)for(let a=0;a<we;a++){const n=we*t+a,i=we*t+(a+1)%we;o.push(n,i,n+we,i,i+we,n+we)}return e.setIndex(o),e.setAttribute("position",new Ct(new Float32Array((Et+go+1)*we*3),3).setUsage(xo)),e}function Br(e){const o=e.attributes.position.count,t=new Float32Array(o),a=new Float32Array(o);for(let n=0;n<o;n++){const i=Math.min(1,Math.floor(n/we)/Et),r=Yn[n%we].a,s=i*18.7-r+.6*Math.sin(2*r+3*i)+.65,l=4*i*(1-i);a[n]=.23*l*(Math.sin(s)-.25*Math.cos(2*s))+.25*(1-i*i),t[n]=l*(.5+.5*Math.sin(s))}e.setAttribute("fold",new Ct(t,1)),e.userData.relief=a}const Vo=e=>.25*Math.min(1,e);function qr(e,o){const t=e.attributes.position,{level:a,radius:n,lowerRadius:i,shoulder:r,rise:s,height:l,coverage:c}=o,g=Math.min(.24,l*.33),v=Vo(l)/.25;for(let h=0;h<=Et+go;h++){const b=Math.min(h/Et,1),m=Math.max(0,(h-Et)/go),_=Math.pow(b,10);for(let u=0;u<we;u++){const{a:L,x:f,z:S}=Yn[u],d=.55*Math.sin(L*3+.73)+.3*Math.sin(L*5-1.32)+.15*Math.sin(L*9),y=(n+(i-n)*m)*(h===0?1e-5:b)*(1+.042*(1-c)*d);let x;if(m){const P=a-.028-Math.min(.1,l*.2)*(.45+.47*d+.12*Math.sin(15*L)),k=r-g+s*.043*d;x=k+(P-k)*m}else{const P=b+.024*b*(1-b)*Math.sin(3*L+.45),k=P*18.7-L+.6*Math.sin(2*L+P*3)+.65,M=(Math.sin(k)*.76+.24*Math.sin(2*k-.85))*4*b*(1-b)*.155,w=.16*Math.exp(-P*P*51),T=.84*(1-b*b)+w+M+.043*d*b;x=r+s*Math.min(1,T)-g*(1-Math.sqrt(1-_))}e.userData.relief&&(x+=e.userData.relief[h*we+u]*v),t.setXYZ(h*we+u,f*y,x,S*y)}}t.needsUpdate=!0,e.computeVertexNormals();const p=e.attributes.normal;for(let h=0;h<we;h++)p.setXYZ(h,0,1,0)}function Or(e,o){const t=new Pe({roughness:.49,clearcoat:.13,clearcoatRoughness:.36,envMapIntensity:.68,transparent:!0,opacity:1,depthWrite:!0,toneMapped:!1});return t.onBeforeCompile=a=>{a.vertexShader=a.vertexShader.replace("#include <common>",`#include <common>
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
        `))},t.customProgramCacheKey=()=>e?"cream-fine":"yoyo-foam-v18",t}function Fr(e){const o=new je;o.scale.setScalar(.1);const t={value:0},a=Or(!!e.finish,t),n=new $(jr(),a);e.finish&&Br(n.geometry),n.frustumCulled=!1,n.renderOrder=5,o.add(n);const i=new nt({roughness:.42,transparent:!0,toneMapped:!1}),r=new $(new eo(.27,.22,1,32,12),i);r.renderOrder=5.1,o.add(r),e.addTopping(o);let s=null,l="",c=0;function g(v,p,h){if(o.visible=!!v.flavor,!o.visible){l="",c=0;return}s!==v.flavor&&(s=v.flavor,a.color.set(s.color),i.color.copy(a.color).multiplyScalar(.65));const b=v.surface(p,e.liquidCup),m=[p,b.height,b.coverage].join("/");if(l!==m&&(qr(n.geometry,b),t.value=p-.028-Math.min(.1,b.height*.2),l=m),c=v.pressing?Math.min(1,c+h*12):Math.max(0,c-h*9),r.visible=c>0,r.visible){const _=b.peak+(e.finish?Vo(b.height):0)-.055,u=(e.liquidCup.height+12-_)*c;r.scale.set(c,u,c),r.position.set(0,_+u*.5,0)}}return{update:g}}/*! Boba Bar — Copyright (c) 2026 Techartist. MIT License.
 * Upstream a4bbb89dacb9a2ce4942df1815faadce17ca74a2.
 * Full license: /licenses/boba-bar-MIT.txt and THIRD_PARTY_NOTICES.md. */let et=1234567;const $o=()=>(et=et*16807%2147483647)/2147483647,W=(e,o)=>e+(o-e)*$o();function Nr(e=512){et=99173;const o=new Float32Array(e*e),t=(r,s,l,c)=>{const g=l*l,v=Math.floor(r-l),p=Math.ceil(r+l),h=Math.floor(s-l),b=Math.ceil(s+l);for(let m=h;m<=b;m++)for(let _=v;_<=p;_++){const u=_-r,L=m-s,f=u*u+L*L;if(f>=g)continue;const S=Math.sqrt(1-f/g)*l*c,d=(m+e)%e*e+(_+e)%e;S>o[d]&&(o[d]=S)}};for(let r=0;r<260;r++)t(W(0,e),W(0,e),W(1.6,3),.5);for(let r=0;r<110;r++)t(W(0,e),W(0,e),W(3.5,7),.5);for(let r=0;r<22;r++){const s=W(8,13);t(W(0,e),W(0,e),s,.45)}const a=new Uint8Array(e*e*4),n=(r,s)=>o[(s+e)%e*e+(r+e)%e];for(let r=0;r<e;r++)for(let s=0;s<e;s++){let l=(n(s-1,r)-n(s+1,r))*.9,c=(n(s,r+1)-n(s,r-1))*.9;const g=Math.hypot(l,c,1),v=(r*e+s)*4;a[v]=(l/g*.5+.5)*255,a[v+1]=(c/g*.5+.5)*255,a[v+2]=(1/g*.5+.5)*255,a[v+3]=Math.min(255,n(s,r)*60)}const i=new Ma(a,e,e,_a);return i.wrapS=i.wrapT=No,i.generateMipmaps=!0,i.minFilter=La,i.magFilter=Bn,i.anisotropy=8,i.needsUpdate=!0,i}function Ur(e=256){et=4242;const o=document.createElement("canvas");o.width=o.height=e;const t=o.getContext("2d");t.fillStyle="#808080",t.fillRect(0,0,e,e);for(let n=0;n<2600;n++){const i=Math.floor(W(95,165));t.strokeStyle=`rgba(${i},${i},${i},${W(.15,.4)})`,t.lineWidth=W(.5,1.4);const r=W(0,e),s=W(0,e),l=W(0,Math.PI),c=W(3,14);t.beginPath(),t.moveTo(r,s),t.lineTo(r+Math.cos(l)*c,s+Math.sin(l)*c),t.stroke()}const a=new to(o);return a.wrapS=a.wrapT=No,a.colorSpace=Sa,a}const Ut='"SF Pro Rounded", ui-rounded, "Arial Rounded MT Bold", "Nunito", "Varela Round", system-ui, sans-serif';function it(e,o,t,a,n,i){e.beginPath(),e.moveTo(o+i,t),e.arcTo(o+a,t,o+a,t+n,i),e.arcTo(o+a,t+n,o,t+n,i),e.arcTo(o,t+n,o,t,i),e.arcTo(o,t,o+a,t,i),e.closePath()}function Bt(e,o,t,a,n,i,r=0){e.save(),e.font=`800 ${a}px ${Ut}`,e.textAlign="center",e.textBaseline="middle",e.fillStyle=n,e.fillText("boba bar",o,t),e.restore()}function Wn(e,o,t,a,n,i){for(let r=0;r<a;r++){const s=o+(r-(a-1)/2)*n*2.6;e.fillStyle=i,e.beginPath(),e.arc(s,t,n,0,Math.PI*2),e.fill(),e.fillStyle="rgba(255,255,255,0.55)",e.beginPath(),e.arc(s-n*.35,t-n*.35,n*.28,0,Math.PI*2),e.fill()}}function qt(e,o,t,a){const n=[[-.9,.15,.5],[-.4,-.2,.62],[.25,-.32,.7],[.85,.05,.52],[.2,.25,.55],[-.35,.3,.5]];e.beginPath();for(const[i,r,s]of n)e.moveTo(o+i*a+s*a,t+r*a),e.arc(o+i*a,t+r*a,s*a,0,Math.PI*2)}function Hn(e,o,t,a,n){e.save(),e.translate(o,t),e.rotate(n),e.strokeStyle="#4f7a2a",e.lineWidth=a*.09,e.lineCap="round",e.beginPath(),e.moveTo(-a*.42,a*.2),e.quadraticCurveTo(-a*.3,-a*.6,a*.12,-a*.95),e.stroke(),e.beginPath(),e.moveTo(a*.42,a*.28),e.quadraticCurveTo(a*.35,-a*.5,a*.12,-a*.95),e.stroke(),e.fillStyle="#5fa83a",e.beginPath(),e.ellipse(a*.38,-a*.95,a*.32,a*.14,-.4,0,Math.PI*2),e.fill();for(const[i,r]of[[-a*.45,a*.42],[a*.42,a*.5]]){const s=e.createRadialGradient(i-a*.12,r-a*.12,a*.05,i,r,a*.36);s.addColorStop(0,"#ff5a6e"),s.addColorStop(.6,"#e0182f"),s.addColorStop(1,"#b30c22"),e.fillStyle=s,e.beginPath(),e.arc(i,r,a*.34,0,Math.PI*2),e.fill(),e.fillStyle="rgba(255,255,255,0.7)",e.beginPath(),e.ellipse(i-a*.12,r-a*.12,a*.08,a*.05,-.6,0,Math.PI*2),e.fill()}e.restore()}function Yr(e,o,t,a,n){e.save(),e.strokeStyle=n,e.fillStyle=n,e.lineWidth=a*.07,e.lineJoin="round",e.lineCap="round",e.beginPath(),e.moveTo(o-a*.42,t-a*.38),e.lineTo(o-a*.3,t+a*.55),e.lineTo(o+a*.3,t+a*.55),e.lineTo(o+a*.42,t-a*.38),e.closePath(),e.stroke(),e.beginPath(),e.moveTo(o-a*.5,t-a*.38),e.lineTo(o+a*.5,t-a*.38),e.stroke(),e.beginPath(),e.moveTo(o+a*.08,t-a*.38),e.lineTo(o+a*.24,t-a*.9),e.stroke();for(const[i,r]of[[-.14,.38],[.04,.42],[.18,.34],[-.05,.25],[.12,.2]])e.beginPath(),e.arc(o+i*a,t+r*a,a*.065,0,Math.PI*2),e.fill();e.restore()}function Wr(e,o,t,a,n){for(let i=0;i<a;i++){const r=$o()<.5?0:255;e.fillStyle=`rgba(${r},${r},${r},${W(.02,n)})`,e.fillRect(W(0,o),W(0,t),W(1,3),W(1,3))}}const Hr={gingham(e,o,t){e.fillStyle="#fffaf6",e.fillRect(0,0,o,t);const a=t/6.5;e.fillStyle="rgba(242, 128, 160, 0.42)";for(let r=0;r<o+a;r+=a*2)e.fillRect(r,0,a,t);for(let r=a*.25;r<t;r+=a*2)e.fillRect(0,r,o,a);e.fillStyle="rgba(255,255,255,0.22)";for(let r=a*.5;r<o;r+=a)e.fillRect(r,0,1.5,t);const n=t*1.55,i=t*.56;e.fillStyle="rgba(70,20,30,0.12)",it(e,o/2-n/2+4,t/2-i/2+6,n,i,i/2),e.fill(),e.fillStyle="#ffffff",it(e,o/2-n/2,t/2-i/2,n,i,i/2),e.fill(),e.strokeStyle="#ef7096",e.lineWidth=5,e.setLineDash([12,9]),it(e,o/2-n/2+12,t/2-i/2+12,n-24,i-24,i/2-12),e.stroke(),e.setLineDash([]),Bt(e,o/2,t/2-i*.06,i*.42,"#e04a77"),Wn(e,o/2,t/2+i*.27,5,i*.045,"#5a2e16")},clouds(e,o,t){const a=e.createLinearGradient(0,0,0,t);a.addColorStop(0,"#a9d8ff"),a.addColorStop(1,"#d4ecff"),e.fillStyle=a,e.fillRect(0,0,o,t),et=777;const n=[];for(let i=0;i<13;i++)n.push([(i+W(.1,.6))*o/13,W(t*.22,t*.78),W(t*.13,t*.2)]);for(const[i,r,s]of n)Math.abs(i-o/2)<t*.95||(e.save(),e.fillStyle="#ffffff",qt(e,i,r,s),e.fill(),e.strokeStyle="#5d7fd6",e.lineWidth=t*.012,e.lineJoin="round",qt(e,i+3,r+2,s),e.stroke(),e.fillStyle="#5d7fd6",e.beginPath(),e.arc(i-s*.25,r+s*.02,s*.06,0,Math.PI*2),e.arc(i+s*.25,r+s*.02,s*.06,0,Math.PI*2),e.fill(),e.fillStyle="rgba(255,140,170,0.55)",e.beginPath(),e.arc(i-s*.48,r+s*.18,s*.09,0,Math.PI*2),e.arc(i+s*.48,r+s*.18,s*.09,0,Math.PI*2),e.fill(),e.restore());e.fillStyle="#ffffff";for(let i=0;i<70;i++){const r=W(0,o),s=W(0,t),l=W(2,6);Math.abs(r-o/2)<t*.9||(e.beginPath(),e.arc(r,s,l,0,Math.PI*2),e.fill())}e.fillStyle="#ffffff",qt(e,o/2,t*.52,t*.42),e.fill(),e.strokeStyle="#5d7fd6",e.lineWidth=t*.014,qt(e,o/2+4,t*.52+3,t*.42),e.stroke(),Bt(e,o/2,t*.53,t*.2,"#4c6fcf")},cherry(e,o,t){e.fillStyle="#fff3e4",e.fillRect(0,0,o,t),et=31337,e.fillStyle="rgba(230, 60, 80, 0.16)";for(let r=0;r<o;r+=t/9)for(let s=r/(t/9)%2?t/18:0;s<t;s+=t/9)e.beginPath(),e.arc(r,s,t*.012,0,Math.PI*2),e.fill();const a=t*.5;for(let r=0;r<3;r++)for(let s=r%2*a*.5;s<o+a;s+=a){const l=s+W(-12,12),c=r*t*.38+t*.12+W(-8,8);Math.abs(l-o/2)<t*.85||Hn(e,l,c,t*.17,W(-.5,.5))}const n=t*1.4,i=t*.62;e.fillStyle="#e0233c",it(e,o/2-n/2,t/2-i/2,n,i,22),e.fill(),e.strokeStyle="#fff3e4",e.lineWidth=4,it(e,o/2-n/2+10,t/2-i/2+10,n-20,i-20,14),e.stroke(),Bt(e,o/2,t*.47,i*.36,"#fff3e4"),e.save(),e.font=`700 ${i*.12}px ${Ut}`,e.fillStyle="#ffd6dc",e.textAlign="center",e.fillText("FRESH  ·  FRUITY  ·  CHEWY",o/2,t*.7),e.restore()},kraft(e,o,t){e.fillStyle="#c4935d",e.fillRect(0,0,o,t),et=2468;for(let c=0;c<9e3;c++){const g=$o()<.55?`rgba(110,70,30,${W(.04,.14)})`:`rgba(240,210,170,${W(.04,.14)})`;e.strokeStyle=g,e.lineWidth=W(.6,1.6);const v=W(0,o),p=W(0,t),h=W(-.4,.4),b=W(4,22);e.beginPath(),e.moveTo(v,p),e.lineTo(v+Math.cos(h)*b,p+Math.sin(h)*b),e.stroke()}for(let c=0;c<900;c++)e.fillStyle=`rgba(60,35,15,${W(.15,.5)})`,e.fillRect(W(0,o),W(0,t),W(.8,2.4),W(.8,2.4));e.save(),e.font=`700 ${t*.07}px ${Ut}`,e.fillStyle="rgba(60,32,14,0.55)";const a="BROWN SUGAR  ·  FRESH MILK  ·  TAPIOCA  ·  ";for(let c=-100;c<o;c+=e.measureText(a).width)e.fillText(a,c,t*.12),e.fillText(a,c+90,t*.95);e.restore();const n=t*.36,i=o/2,r=t*.53;e.save(),e.translate(i,r),e.rotate(-.12),e.strokeStyle="#3d220f",e.fillStyle="#3d220f",e.lineWidth=t*.018,e.beginPath(),e.arc(0,0,n,0,Math.PI*2),e.stroke(),e.lineWidth=t*.008,e.beginPath(),e.arc(0,0,n*.68,0,Math.PI*2),e.stroke(),e.font=`800 ${t*.075}px ${Ut}`,e.textAlign="center",e.textBaseline="middle";const s="BOBA BAR  ★  HAND SHAKEN  ★  ",l=s.length;for(let c=0;c<l;c++)e.save(),e.rotate(c/l*Math.PI*2),e.translate(0,-n*.84),e.fillText(s[c],0,0),e.restore();Yr(e,0,n*.02,n*.85,"#3d220f"),e.restore(),e.save(),e.globalCompositeOperation="destination-out";for(let c=0;c<700;c++){const g=W(0,Math.PI*2),v=W(0,n*1.1);e.fillStyle=`rgba(0,0,0,${W(.3,.9)})`,e.fillRect(i+Math.cos(g)*v,r+Math.sin(g)*v,W(1,4),W(1,3))}e.restore(),e.save(),e.globalCompositeOperation="destination-over",e.fillStyle="#c4935d",e.fillRect(0,0,o,t),e.restore()},stripe(e,o,t){const a=["#bfead6","#ffffff","#d9cdf6","#ffffff","#ffd6c2","#ffffff","#fff0b0","#ffffff","#ffd1df","#ffffff"],n=o/60;e.save();for(let s=-6;s<66;s++)e.fillStyle=a[(s%a.length+a.length)%a.length],e.beginPath(),e.moveTo(s*n,0),e.lineTo(s*n+n,0),e.lineTo(s*n+n-t*.35,t),e.lineTo(s*n-t*.35,t),e.closePath(),e.fill();e.restore();const i=t*1.35,r=t*.5;e.fillStyle="rgba(80,60,120,0.12)",it(e,o/2-i/2+4,t/2-r/2+6,i,r,r/2),e.fill(),e.fillStyle="#ffffff",it(e,o/2-i/2,t/2-r/2,i,r,r/2),e.fill(),Bt(e,o/2,t/2-r*.03,r*.46,"#7a62c9"),e.fillStyle="#ffffff",e.fillRect(0,0,o,t*.05),e.fillRect(0,t*.95,o,t*.05)}};function Kr(e,o,t){const a=document.createElement("canvas");a.width=o,a.height=t;const n=a.getContext("2d");return Hr[e](n,o,t),Wr(n,o,t,Math.floor(o*t/300),.05),a}function Gr(e,o,t,a){const n=new to(Kr(e,o,t));return n.colorSpace=vt,n.anisotropy=a?Math.min(8,a.capabilities.getMaxAnisotropy()):4,n.wrapS=No,n}function Vr(e,o,t=1024){const a=document.createElement("canvas");a.width=a.height=t;const n=a.getContext("2d"),i={gingham:["#fffaf6","#f2809f","#e04a77"],clouds:["#bfe1ff","#ffffff","#4c6fcf"],cherry:["#fff3e4","#e0233c","#e0233c"],kraft:["#f3e3cc","#7a4a24","#3d220f"],stripe:["#fdf6ff","#c9b8f2","#7a62c9"]},[r,s,l]=i[e]||i.gingham;if(n.fillStyle=r,n.fillRect(0,0,t,t),et=5150,e==="cherry")for(let b=0;b<26;b++)Hn(n,W(0,t),W(0,t),t*.06,W(-.6,.6));else if(e==="clouds"){n.fillStyle="#ffffff";for(let b=0;b<16;b++)qt(n,W(0,t),W(0,t),t*W(.04,.07)),n.fill()}else if(e==="stripe"){const b=["#bfead6","#d9cdf6","#ffd6c2","#fff0b0","#ffd1df"];for(let m=0;m<24;m++)n.fillStyle=b[m%5],n.save(),n.translate(t/2,t/2),n.rotate(m/24*Math.PI*2),n.beginPath(),n.moveTo(0,0),n.arc(0,0,t,0,Math.PI/24),n.closePath(),n.fill(),n.restore()}else if(e==="kraft"){for(let b=0;b<40;b++)n.fillStyle=s,n.globalAlpha=.25,n.beginPath(),n.arc(W(0,t),W(0,t),t*W(.008,.02),0,Math.PI*2),n.fill();n.globalAlpha=1}else{const b=t/14;n.fillStyle="rgba(242, 128, 160, 0.38)";for(let m=0;m<t;m+=b*2)n.fillRect(m,0,b,t);for(let m=0;m<t;m+=b*2)n.fillRect(0,m,t,b)}const c=t*.27;n.fillStyle="#ffffff",n.beginPath(),n.arc(t/2,t/2,c,0,Math.PI*2),n.fill(),n.strokeStyle=l,n.lineWidth=t*.008,n.setLineDash([t*.02,t*.014]),n.beginPath(),n.arc(t/2,t/2,c*.9,0,Math.PI*2),n.stroke(),n.setLineDash([]),Bt(n,t/2,t/2-c*.12,c*.36,l),Wn(n,t/2,t/2+c*.32,5,c*.05,"#4a2612"),n.save(),n.translate(t/2,t/2),n.font=`800 ${t*.034}px ${Ut}`,n.fillStyle=l,n.textAlign="center",n.textBaseline="middle";const g="SHAKE ME  ·  POKE ME  ·  SIP ME  ·  ",v=2,p=g.length*v;for(let b=0;b<p;b++)n.save(),n.rotate(b/p*Math.PI*2),n.translate(0,-t*.43),n.fillText(g[b%g.length],0,0),n.restore();n.restore();const h=new to(a);return h.colorSpace=vt,h.anisotropy=o?Math.min(8,o.capabilities.getMaxAnisotropy()):4,h}/*! Boba Bar — Copyright (c) 2026 Techartist. MIT License.
 * Upstream a4bbb89dacb9a2ce4942df1815faadce17ca74a2.
 * Full license: /licenses/boba-bar-MIT.txt and THIRD_PARTY_NOTICES.md. */const st=()=>new Z,Q={uLqInv:{value:new Zt},uLqBottom:{value:.05},uLqLevel:{value:.05},uLqTilt:{value:new te},uLqR0:{value:.3},uLqK:{value:.1},uLqOn:{value:0},uLayerCol:{value:[st(),st(),st(),st()]},uLayerSig:{value:[40,40,40,40]},uLayerTop:{value:[0,0,0]},uLayerFe:{value:[.05,.04,.05]},uMix:{value:0},uSwirl:{value:0},uTime:{value:0},uCloudCol:{value:st()},uCloudAmt:{value:0},uCloudOrigin:{value:new te},uCloudAge:{value:0},uCloudSig:{value:60},uFoamBand:{value:0},uFoamCol:{value:st()},uBackCol:{value:st()},uKeyDir:{value:new Z(-.5,.6,.62).normalize()}},Ge=`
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
`,ao=`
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
`;function We(e,o={}){const t=e.onBeforeCompile;e.onBeforeCompile=(n,i)=>{Object.assign(n.uniforms,Q),n.vertexShader=n.vertexShader.replace("#include <common>",`#include <common>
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
${Ge}
${ao}`).replace("#include <opaque_fragment>",`outgoingLight = bbLiquidApply(outgoingLight, vBBWorld);
#include <opaque_fragment>`),o.patch&&o.patch(n),t&&t(n,i)};const a=o.key||"";return e.customProgramCacheKey=()=>"bbLiquid"+a,e}/*! Boba Bar — Copyright (c) 2026 Techartist. MIT License.
 * Upstream a4bbb89dacb9a2ce4942df1815faadce17ca74a2.
 * Full license: /licenses/boba-bar-MIT.txt and THIRD_PARTY_NOTICES.md. */const $r=[{id:"clear",name:"Clear straw",color:"#ffffff"},{id:"pink",name:"Pastel pink straw",color:"#ff9fbd"},{id:"matcha",name:"Matcha green straw",color:"#8fcf86"},{id:"black",name:"Black straw",color:"#1a1a1c"}];/*! Boba Bar — Copyright (c) 2026 Techartist. MIT License.
 * Upstream a4bbb89dacb9a2ce4942df1815faadce17ca74a2.
 * Full license: /licenses/boba-bar-MIT.txt and THIRD_PARTY_NOTICES.md. */const O={H:1.6,rb:.3,rt:.455,wall:.007,floorIn:.048,sleeveY0:.6,sleeveY1:1.04,filmY:1.6+.0095,domeTop:1.6+.37,strawR:.06,strawL:2.3,strawTilt:.105,strawYaw:-.55},Ht=(O.rt-O.rb)/O.H,Kn=e=>e>.07&&e<.27?.0032*Math.pow(Math.sin((e-.07)/.2*Math.PI*4),2):0,Tt=e=>O.rb+Ht*e+Kn(e),St=e=>O.rb+Ht*e-O.wall+Kn(e),Kt=O.rb-O.wall-.004,Gt=Ht;function Zr(){const e=[],o=(i,r)=>e.push(new te(Math.max(i,0),r));o(0,.03),o(.12,.028),o(.2,.021),o(.245,.011),o(.27,.003),o(.284,0),o(.296,.004);for(let i=.014;i<O.H-.012;i+=i>.05&&i<.3?.006:.04)o(Tt(i),i);o(Tt(O.H-.012),O.H-.012),o(Tt(O.H-.012)-O.wall*.5,O.H-.006),o(St(O.H-.012),O.H-.012);for(let i=O.H-.05;i>.075;i-=i>.05&&i<.3?.006:.04)o(St(i),i);o(St(.07),.07),o(St(.06)-.008,.055),o(St(.06)-.03,O.floorIn+.002),o(0,O.floorIn);const t=new Ke(e,160,Math.PI,Math.PI*2),a=t.attributes.position,n=t.attributes.uv;for(let i=0;i<n.count;i++)n.setY(i,a.getY(i));return t}const Xr=`
  float bbStrip(float az, float el, float c, float w, float soft){
    float d = abs(mod(az - c + 3.14159265, 6.2831853) - 3.14159265);
    return smoothstep(w + soft, w, d) * smoothstep(-0.6, -0.3, el) * smoothstep(0.95, 0.72, el);
  }`;function Gn(e,o,{glaze:t=!1,strips:a=1,edge:n=.8,direct:i=1}={}){e.onBeforeCompile=r=>{o&&Object.assign(r.uniforms,o),r.vertexShader=r.vertexShader.replace("#include <common>",`#include <common>
varying float vCupY;
varying vec3 vGW;`).replace("#include <begin_vertex>",`#include <begin_vertex>
vCupY = position.y;
vGW = (modelMatrix * vec4(transformed, 1.0)).xyz;`),r.fragmentShader=r.fragmentShader.replace("#include <common>",`#include <common>
varying float vCupY;
varying vec3 vGW;
${o?"uniform float uFill, uCold;":""}
${Xr}`),o&&(r.fragmentShader=r.fragmentShader.replace("#include <roughnessmap_fragment>",`#include <roughnessmap_fragment>
          float bbCond = smoothstep(uFill + 0.1, uFill - 0.04, vCupY) * smoothstep(0.0, 0.05, vCupY);
          float bbAmt = mix(0.06, 0.85, bbCond * uCold);`).replace("mapN.xy *= normalScale;","mapN.xy *= normalScale * bbAmt;")),t?r.fragmentShader=r.fragmentShader.replace("#include <opaque_fragment>",`
        outgoingLight -= reflectedLight.directSpecular * ${(1-i).toFixed(2)};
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
        #include <opaque_fragment>`):r.fragmentShader=r.fragmentShader.replace("#include <transmission_fragment>",`#include <transmission_fragment>
        float bbEdge = pow(1.0 - abs(dot(normal, normalize(vViewPosition))), 2.5);
        totalDiffuse = mix(totalDiffuse, totalDiffuse * vec3(0.78, 0.83, 0.88) + vec3(0.03, 0.035, 0.04), bbEdge * ${n.toFixed(2)});`)},e.customProgramCacheKey=()=>"cupShell"+(t?"G":"T")+(o?"U":"")+a+"_"+n+"_"+i}function Eo(e,o,t=.5,a=1,n=1.2,i=1){const r=new Pe({color:0,metalness:0,roughness:.03,ior:1.5,specularIntensity:1,envMapIntensity:n,normalMap:e,normalScale:new te(t,t),transparent:!0,blending:Yo,depthWrite:!1});return Gn(r,o,{glaze:!0,strips:a,direct:i}),r}function To(e,o,t=.5,a=.8){const n=new Pe({color:16777215,metalness:0,roughness:0,transmission:1,thickness:.05,ior:1.5,specularIntensity:0,attenuationColor:new G("#eef6fb"),attenuationDistance:3,normalMap:e,normalScale:new te(t,t),depthWrite:!1});return Gn(n,o,{edge:a}),n}function Qr(){const e=[],o=(p,h)=>e.push(new te(p,h)),t=O.H,a=O.rt;o(a+.02,t-.032),o(a+.024,t-.01),o(a+.023,t+.012),o(a+.014,t+.024),o(a-.01,t+.027),o(a-.028,t+.032);const n=a-.036,i=.335,r=t+.034;for(let p=1;p<=26;p++){const h=p/26,b=.075+(n-.075)*Math.pow(Math.cos(h*Math.PI/2),.78),m=r+i*Math.pow(Math.sin(h*Math.PI/2),1.25);o(b,m)}o(.072,r+i+.003),o(.07,r+i-.006);const s=.0055,l=[];for(let p=e.length-1;p>=0;p--){const h=e[Math.max(0,p-1)],b=e[Math.min(e.length-1,p+1)],m=b.x-h.x,_=b.y-h.y,u=Math.hypot(m,_)||1;l.push(new te(e[p].x-_/u*s,e[p].y+m/u*s))}const c=new Ke(e.concat(l),128,Math.PI,Math.PI*2),g=c.attributes.position,v=c.attributes.uv;for(let p=0;p<v.count;p++)v.setY(p,g.getY(p));return c}function vn(e,o){const t=new eo(e,e,o,40,24,!0);t.translate(0,o/2,0);const a=t.attributes.position;for(let n=0;n<a.count;n++){const i=a.getY(n),s=.085+a.getX(n)*1.15;i<.3&&a.setY(n,s+i/.3*(.3-s))}return t.computeVertexNormals(),t}function Jr(e,o,{showSleeve:t=!0}={}){const a=new je;a.name="cupRig";const n=new je;a.add(n);const i=Nr(512);i.repeat.set(3,1.1);const r={uFill:{value:1.3},uCold:{value:1}},s=Zr(),l=To(i,r,.12),c=new $(s,l);c.renderOrder=0,n.add(c);const g=new ka(O.rt-O.wall*.5+.0035,.0125,20,200).rotateX(Math.PI/2).translate(0,O.H-.004,0),v=To(null,null);v.thickness=.12;const p=new $(g,v);n.add(p);const h=new $(s,Eo(i,r,.3));h.renderOrder=30,n.add(h);const b=new $(g,Eo(null,null,.5,1.4));b.renderOrder=30,n.add(b);const m=new $(new eo(O.rt+.05,O.rb+.05,O.H+.4,16).translate(0,(O.H+.4)/2,0),new $t);m.visible=!1,n.add(m);const _=new je;_.visible=t,n.add(_);const u=Ur();u.repeat.set(10,2);const L=2048,f=Math.round(2048*(O.sleeveY1-O.sleeveY0)/(2*Math.PI*Tt((O.sleeveY0+O.sleeveY1)/2))),S={},d=F=>S[F]||(S[F]=Gr(F,L,f,e)),y={uMap2:{value:null},uWipe:{value:0}},x=new nt({map:d("kraft"),roughness:.78,bumpMap:u,bumpScale:.5,envMapIntensity:.45});x.color.setScalar(.78),x.onBeforeCompile=F=>{Object.assign(F.uniforms,y),F.fragmentShader=F.fragmentShader.replace("#include <common>",`#include <common>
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
        diffuseColor *= sampledDiffuseColor;`)};const P=.0032,k=.0035,C=F=>O.rb+Ht*F+P,M=new Ke([new te(C(O.sleeveY0)+k,O.sleeveY0),new te(C(O.sleeveY1)+k,O.sleeveY1)],160,Math.PI,Math.PI*2);_.add(new $(M,x));const w=new nt({color:"#f3ead9",roughness:.9}),T=(F,ie)=>new Ke(ie?[new te(C(F)+k,F),new te(C(F)-.001,F)]:[new te(C(F)-.001,F),new te(C(F)+k,F)],160,Math.PI,Math.PI*2);_.add(new $(T(O.sleeveY1,!0),w)),_.add(new $(T(O.sleeveY0,!1),w));let R="kraft";const E=new je;n.add(E);const z={},q=F=>z[F]||(z[F]=Vr(F,e)),N={uDimple:{value:0},uPierce:{value:new te}},H=new Pe({map:q("kraft"),roughness:.32,clearcoat:1,clearcoatRoughness:.035,specularIntensity:.6});H.onBeforeCompile=F=>{Object.assign(F.uniforms,N),F.vertexShader=F.vertexShader.replace("#include <common>",`#include <common>
uniform float uDimple;
uniform vec2 uPierce;`).replace("#include <begin_vertex>",`#include <begin_vertex>
        float bbR = length(position.xz - uPierce);
        transformed.y -= uDimple * exp(-bbR * bbR / 0.018);
        float bbE = length(position.xz) / ${(O.rt+.014).toFixed(4)};
        transformed.y -= smoothstep(0.93, 1.0, bbE) * 0.012;`)};const X=new oo(O.rt+.014,128,0,Math.PI*2);{const xe=O.rt+.014,ee=[],It=[],yt=[];ee.push(0,0,0),It.push(.5,.5);for(let de=1;de<=24;de++){const Ae=de/24*xe;for(let wt=0;wt<128;wt++){const xt=wt/128*Math.PI*2;ee.push(Math.cos(xt)*Ae,0,-Math.sin(xt)*Ae),It.push(.5+Math.cos(xt)*Ae/xe*.5,.5+Math.sin(xt)*Ae/xe*.5)}}for(let de=0;de<128;de++)yt.push(0,1+de,1+(de+1)%128);for(let de=1;de<24;de++)for(let Ae=0;Ae<128;Ae++){const wt=1+(de-1)*128+Ae,xt=1+(de-1)*128+(Ae+1)%128,va=1+de*128+Ae,fn=1+de*128+(Ae+1)%128;yt.push(wt,va,fn,wt,fn,xt)}X.setIndex(yt),X.setAttribute("position",new Ee(ee,3)),X.setAttribute("uv",new Ee(It,2)),X.deleteAttribute("normal"),X.computeVertexNormals()}const J=new $(X,H);J.position.y=O.filmY,E.add(J);const oe=Qr(),ne=new je,ge=new $(oe,To(null,null,.5,.22));ge.material.thickness=.03,ge.renderOrder=0;const Ve=new $(oe,Eo(null,null,.5,.4,.05,0));Ve.renderOrder=31,ne.add(ge,Ve),E.add(ne);const fe={type:"film",y:0,on:!1},Te=new je;n.add(Te);const I=vn(O.strawR,O.strawL),D=vn(O.strawR-.006,O.strawL),A={};for(const F of $r)if(F.id==="clear")A.clear=[We(new Pe({color:"#e9f1f6",roughness:.04,transmission:1,thickness:.06,ior:1.5,specularIntensity:1,envMapIntensity:1.6,side:Pa}),{key:"strawC",patch(ie){ie.fragmentShader=ie.fragmentShader.replace("#include <transmission_fragment>",`#include <transmission_fragment>
              float bbE = pow(1.0 - abs(dot(normal, normalize(vViewPosition))), 1.6);
              totalDiffuse = mix(totalDiffuse, totalDiffuse * vec3(0.55, 0.62, 0.68), bbE * 0.85);`)}}),We(new Pe({color:"#ffffff",roughness:.05,transmission:1,thickness:.02,ior:1.45,specularIntensity:.6,side:Wt}),{key:"strawCi"})];else{const ie=new G(F.color);A[F.id]=[We(new Pe({color:ie,roughness:F.id==="black"?.12:.28,clearcoat:1,clearcoatRoughness:.06,sheen:F.id==="black"?0:.4,sheenColor:ie,sheenRoughness:.5}),{key:"strawO"}),We(new Pe({color:ie.clone().multiplyScalar(.7),roughness:.4,side:Wt}),{key:"strawOi"})]}const j=new $(I,A.black[0]),B=new $(D,A.black[1]);j.renderOrder=2,B.renderOrder=2;const U=new je;U.add(j,B),Te.add(U);const K={color:"black",lift:3,visible:!1},Y=new Z,ae=F=>new Z(0,F==="dome"?O.domeTop:O.filmY,0),le=F=>(ae(F).y-.065)/Math.cos(O.strawTilt),be=matchMedia("(pointer: coarse)").matches||innerWidth<760?22:40,Se=new Uo(1,18,10,0,Math.PI*2,0,Math.PI/2),ro=new Pe({color:16777215,roughness:0,transmission:1,thickness:.02,ior:1.33,specularIntensity:1,envMapIntensity:1.6}),Ye=new Xt(Se,ro,be);Ye.renderOrder=6,Ye.frustumCulled=!1,n.add(Ye);const zt=[],bt=(F,ie)=>{const xe=r.uFill.value;for(let ee=0;ee<20&&(F.a=Math.random()*Math.PI*2,F.y=.1+Math.random()*Math.max(.05,Math.min(xe,O.H-.1)-.12),!(!_.visible||F.y<O.sleeveY0-.03||F.y>O.sleeveY1+.03));ee++);F.r=.007+Math.pow(Math.random(),2.2)*.016,F.v=0,F.wait=ie?Math.random()*6:2+Math.random()*8,F.grow=ie?1:0};for(let F=0;F<be;F++){const ie={};bt(ie,!0),zt.push(ie)}const rt=new Zt,rn=new po,sn=new Z,ln=new Z,cn=new Z,pa=new Z(0,1,0);let ko=0;function ma(F,ie){ko+=((ie?1:0)-ko)*Math.min(1,F*1.5);for(let xe=0;xe<be;xe++){const ee=zt[xe];ee.grow=Math.min(1,ee.grow+F*.8),ee.wait>0?(ee.wait-=F,ee.r>.014&&(ee.r+=F*8e-4)):(ee.v=Math.min(.12+ee.r*4,ee.v+F*.25),ee.y-=ee.v*F,Math.random()<F*.6&&(ee.wait=Math.random()*1.2,ee.v=0));const It=_.visible&&ee.y<O.sleeveY1+.02&&ee.y>O.sleeveY0-.02;(ee.y<.06||It)&&bt(ee,!1);const yt=Tt(ee.y)+5e-4;ln.set(Math.sin(ee.a)*yt,ee.y,Math.cos(ee.a)*yt),cn.set(Math.sin(ee.a),-Ht,Math.cos(ee.a)).normalize(),rn.setFromUnitVectors(pa,cn);const de=ee.r*ee.grow*ko,Ae=ee.wait>0?1:1+Math.min(.5,ee.v*3);sn.set(de,de*.42,de*Ae),rt.compose(ln,rn,sn),Ye.setMatrixAt(xe,rt)}Ye.instanceMatrix.needsUpdate=!0}const un={group:a,local:n,shell:c,glaze:h,rim:p,proxy:m,sleeve:_,lid:E,film:J,dome:ne,strawRig:Te,strawBody:U,drops:Ye,U:r,FU:N,lidState:fe,strawState:K,setFill(F){r.uFill.value=F},setSleeve(F){R=F,x.map=d(F),y.uWipe.value=0,x.needsUpdate=!1,H.map=q(F)},get sleeveId(){return R},beginSleeveWipe(F){y.uMap2.value=d(F),y.uWipe.value=1e-4},sleeveWipe(F){y.uWipe.value=Math.max(1e-4,F)},endSleeveWipe(F){R=F,x.map=d(F),y.uWipe.value=0,H.map=q(F)},preloadSleeves(F){for(const ie of F)d(ie),q(ie)},setLidType(F){fe.type=F},setStrawColor(F){K.color=F,j.material=A[F][0],B.material=A[F][1],j.renderOrder=F==="clear"?4:2},strawDepth:le,pierceFor:ae,strawAxis:Y,allStrawMaterials:()=>Object.values(A).flat(),update(F,{cold:ie}){J.visible=fe.on,ne.visible=fe.on,E.position.y=fe.y;const xe=ae(fe.type);Te.position.copy(xe),Te.rotation.set(0,O.strawYaw,0),Te.rotateZ(O.strawTilt),U.position.set(0,-le(fe.type)+K.lift,0),Te.visible=K.visible,Y.set(0,1,0).applyQuaternion(Te.quaternion),ma(F,ie)},strawSegment(F,ie){const xe=ae(fe.type),ee=-le(fe.type)+K.lift;return F.copy(xe).addScaledVector(Y,ee+.05),ie.copy(xe).addScaledVector(Y,ee+O.strawL),K.visible}};return un.setStrawColor("black"),un}const gn={slim:{diameter:9,wall:.18},wide:{diameter:O.strawR*200,wall:.6}},Vn={pink:"#f68da8",blue:"#79bdeb",white:"#f6f4f0"},Ao=.119,lt=2.35,ei=.078,$n={dome:O.H+.42,film:O.filmY},$e=.145;function Zo(e){return new Ke(e.map(([o,t])=>new te(o,t)),112)}function bn({diameter:e,wall:o}){const t=e/200,a=t-o/100,n=[[t,0,1],[t,.14,1],[t,lt-5e-4,1],[t-3e-4,lt,1.1],[a+3e-4,lt,1.05],[a,lt-5e-4,.8],[a,lt-.012,.5],[a,lt-.048,.24],[a,lt-.15,.09],[a,.14,.055],[a,0,.055],[t,0,.4]],i=Zo(n),r=i.attributes.position,s=new Ct(new Float32Array(r.count*3),3);for(let l=0;l<r.count;l++){const c=n[l%n.length][2];s.setXYZ(l,c,c,c),r.getY(l)===0&&r.setY(l,(r.getX(l)+t)*.81)}return i.setAttribute("color",s),i}function Xo(e){const o=new Z(Math.sin(Ao)*.92,Math.cos(Ao),Math.sin(Ao)*Math.sqrt(.15359999999999996)),t=new Z(0,$n[e],0),a=t.clone().addScaledVector(o,(ei-t.y)/o.y);return{axis:o,entry:t,base:a}}function ti(){const e=O.H,o=O.rt,t=$n.dome,a=[[o+.056,e-.06],[o+.061,e-.058],[o+.061,e-.055],[o+.056,e-.052],[o+.052,e-.05,.003],[o+.049,e-.044,.006],[o+.038,e-.009,.006],[o+.037,e-.004,.003],[o+.038,e+.001],[o+.041,e+.005],[o+.041,e+.012],[o+.038,e+.017],[o+.034,e+.02],[o+.02,e+.021],[o+.016,e+.019],[o+.011,e+.02],[o+.006,e+.024],[o+.003,e+.03]],n=o+.003,i=$e+.024,r=Math.acos(i/n);for(let p=1;p<=48;p++){const h=r*p/48;a.push([n*Math.cos(h),e+.03+.384*Math.sin(h)/Math.sin(r)])}a.push([$e+.016,t-.003],[$e+.01,t-.002],[$e+.007,t],[$e+.003,t],[$e,t-.003],[$e,t-.009]);const s=60,l=s*8,c=new Ke(a.map(([p,h])=>new te(p,h)),l),g=c.attributes.position;for(let p=0;p<=l;p++){const h=2*Math.PI*p/l,b=(1-Math.cos(s*h))*.5;for(let m=0;m<a.length;m++){const[_,u,L]=a[m];if(!L)continue;const f=_-L*b;g.setXYZ(p*a.length+m,f*Math.sin(h),u,f*Math.cos(h))}}c.computeVertexNormals();const v=c.attributes.normal;for(let p=0;p<a.length;p++){const h=p+l*a.length,b=new Z().fromBufferAttribute(v,p).add(new Z().fromBufferAttribute(v,h)).normalize();for(const m of[p,h])v.setXYZ(m,b.x,b.y,b.z)}return c}function oi(){return new Ie({transparent:!0,depthWrite:!1,side:Jt,uniforms:{opening:{value:$e}},vertexShader:`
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
      }`})}function yn(e){const o=O.H,t=O.rt;if(e==="film"){const n=new $(Zo([[t+.012,o-.004],[t+.012,o+.005],[t+.003,O.filmY],[t-.012,O.filmY],[.085,O.filmY],[.058,O.filmY-.001],[.035,O.filmY-.01]]),new Pe({color:"#faf4e6",roughness:.38,clearcoat:.26,clearcoatRoughness:.25,transparent:!0,opacity:.84,side:Jt,depthWrite:!1}));return n.renderOrder=34,n}const a=new $(ti(),oi());return a.renderOrder=34,a}function wn(e){const o=new je,t={slim:bn(gn.slim),wide:bn(gn.wide)},a=new $(t.slim,We(new Pe({vertexColors:!0,roughness:.36,clearcoat:.24,clearcoatRoughness:.22,ior:1.43,envMapIntensity:.63}),{key:"yoyo-satin-straw",patch:e.jam&&(c=>e.jam.patch(c,!1))}));a.renderOrder=2;const n=yn("dome"),i=yn("film");e.finish&&(n.material.fragmentShader=e.finish.dome);const r=i.geometry,s=Zo([[O.rt+.012,O.H-.004],[O.rt+.012,O.H+.005],[O.rt+.003,O.filmY],[O.rt-.012,O.filmY],[0,O.filmY]]);o.add(n,i,a),o.visible=!1,e.addTopping(o);function l({size:c="slim",color:g,lid:v}){if(o.visible=!!v,n.visible=v==="dome",i.visible=v==="film",a.visible=!!g&&!!v,i.geometry=a.visible?r:s,!a.visible)return;a.geometry=t[c],a.material.color.set(Vn[g]);const{axis:p,base:h}=Xo(v);a.position.copy(h),a.quaternion.setFromUnitVectors(new Z(0,1,0),p)}return{set:l,tube:a}}function ni(e,o,t,a,n,i){const r=P=>document.getElementById(P),s=document.querySelectorAll(".panel"),l=document.querySelector(".stage-bottom"),c=r("choose-lid"),g=r("lid-options"),v=r("straw-options"),p=g.querySelector('[data-lid="film"]'),h=Ko("./sounds/finish-v35.mp3",1);let b,m=null,_=!1,u=null;function L(P,k=!1){u=P,b.set({lid:m,color:P}),k||f(m==="film"?2:3),_=!0,v.hidden=!0,n(!0),i.prepare(b.tube,m)}function f(P){h.clear(),h.arm(),h.play({variant:P,rate:1,gain:1,interval:0})}window.addEventListener("pagehide",h.clear),window.addEventListener("blur",h.clear),document.addEventListener("visibilitychange",()=>{document.hidden&&h.clear()});function S(P){var k;for(const C of s)C.inert=P;l.hidden=P,(k=l.closest(".dock"))==null||k.classList.toggle("finishing",P),r("finish").hidden=!P,P&&a()}function d(){h.clear(),m=null,b.set({});const P=e.liquidCup,k=P.floor+o.height,C=t.surface(k,P);p.disabled=C.peak+(e.finish?Vo(C.height):0)>P.height,g.hidden=!1,v.hidden=!0,(p.disabled?g.querySelector('[data-lid="dome"]'):p).focus({preventScroll:!0})}function y(){h.clear(),_&&(i.reset(),n(!1)),m=null,_=!1,b==null||b.set({}),l.hidden&&(S(!1),c.focus({preventScroll:!0}))}c.onclick=()=>{o.drink&&(h.arm(),b??(b=wn(e)),S(!0),d())},r("mix-more").onclick=y;for(const P of g.querySelectorAll("[data-lid]"))P.onclick=()=>{m=P.dataset.lid,b.set({lid:m}),f(m==="film"?0:1),g.hidden=!0,v.hidden=!1,v.querySelector("[data-straw]").focus({preventScroll:!0})};for(const P of v.querySelectorAll("[data-straw]")){const k=P.dataset.straw;P.style.setProperty("--tube",Vn[k]),P.onclick=()=>{!m||_||L(k)}}function x(){c.disabled!==!o.drink&&(c.disabled=!o.drink)}return{update:x,reset:y,get lid(){return m},get color(){return u},restore(P){b??(b=wn(e)),S(!0),m=P.lid,g.hidden=!0,L(P.color,!0)},get step(){return l.hidden?_?"enjoy":m?"straw":"lid":"mix"},get filmBlocked(){return p.disabled}}}const at=Object.freeze({floor:.15,height:17,rb:3.24,rt:4.69,limit:.8}),Zn=at.height-at.floor;(at.rt-at.rb)/Zn;function bo(e,o=at){const t=o.height-o.floor,a=(o.rt-o.rb)/t;e=Math.max(0,Math.min(t,e));const n=o.rb;return Math.PI*(n*n*e+n*a*e*e+a*a*e*e*e/3)}const ai=bo(Zn);ai*at.limit;function Qo(e,o=at){let t=0,a=o.height-o.floor;e=Math.max(0,Math.min(bo(a,o),e));for(let n=0;n<35;n++){const i=(t+a)/2;bo(i,o)<e?t=i:a=i}return(t+a)/2}function ri(e=at){const o=bo(e.height-e.floor,e),t=o*e.limit;let a=0,n=0,i=0,r=0;const s=()=>a+i+n,l=()=>s()+r,c=()=>Math.min(t-l(),t-(e.jamReserve??0)-s());return{add(g,v){if(!Number.isFinite(v)||v<=0)return 0;const p=Math.min(v,Math.max(0,g==="jam"?t-l():c()));if(g==="tea")a+=p;else if(g==="milk")n+=p;else if(g==="juice")i+=p;else if(g==="jam")r+=p;else return 0;return p},reset(){a=n=i=r=0},limit:t,get tea(){return a},get milk(){return n},get juice(){return i},get jam(){return r},get base(){return a+i},get drink(){return s()},get total(){return l()},get full(){return l()>=t-1e-6},get drinkFull(){return c()<=1e-6},get milkRatio(){return s()?n/s():0},get height(){return Qo(l(),e)},get fraction(){return l()/o}}}const ct=13/.7;function ii(){let e=0,o=!1,t=0;function a(){return o||e>=ct?!1:(o=!0,!0)}function n(){o=!1}function i(r){r>0&&(o&&(e=Math.min(ct,e+r),e>=ct-1e-8&&(e=ct,n())),t=e===ct?0:Math.max(0,Math.min(1,t+(o?r/.53:-r/.23))))}return{begin:a,stop:n,step:i,get remaining(){return 1-e/ct},get elapsed(){return e},get held(){return o},get rise(){return t},get empty(){return e===ct},level(r,s){return s.floor+Qo(r*this.remaining,s)}}}function si(e,o,t,a){const n=e.surface(t,a).height;return{get flavor(){return o.empty?null:e.flavor},surface(i,r){const s=e.surface(i,r),l=n*o.remaining,c=s.height?s.rise*l/s.height:0,g=i+l-c,v=r.rb+(r.rt-r.rb)*(Math.min(r.height,g)-r.floor)/(r.height-r.floor);return{...s,height:l,rise:c,shoulder:g,radius:v*s.coverage,peak:i+l}}}}function li(e){const o=e.map(t=>t.r);return t=>{const a=Math.cbrt(t);e.forEach((n,i)=>n.r=o[i]*a)}}function ci(e,o){const t=e.map(i=>({piece:i,origin:{...i.body.position},radius:i.radius})),a=i=>Math.hypot(i.x-o.x,i.z-o.z)-i.y*.62;t.sort((i,r)=>a(i.origin)-a(r.origin));const n=Math.min(1,Math.max(.05,3/t.length));return i=>{t.forEach(({piece:r,origin:s,radius:l},c)=>{const g=(1-n)*c/Math.max(1,t.length-1),v=Math.max(0,Math.min(1,(1-i-g)/n)),p=v*v*(3-2*v);for(const h of["x","y","z"])r.body.position[h]=s[h]+(o[h]-s[h])*p;r.radius=l*(1-p*p)})}}function ui({tube:e,lid:o,camera:t,button:a,sound:n,state:i,highlight:r}){var S,d;const s=Xo(o),l=s.entry.distanceTo(s.base);e.geometry.computeBoundingBox();const c=e.geometry.boundingBox.max.y,g=new Z;function v(y,x,P){return g.set(0,y,0).applyMatrix4(e.matrixWorld).project(t),{x:(g.x+1)*x*.5,y:(1-g.y)*P*.5}}function p(){const{clientWidth:y,clientHeight:x}=a.parentElement,P=v(l,y,x),k=v(c,y,x),C=k.x-P.x,M=k.y-P.y;a.style.left=(P.x+k.x)*.5+"px",a.style.top=(P.y+k.y)*.5+"px",a.style.height=Math.hypot(C,M)+32+"px",a.style.transform="translate(-50%,-50%) rotate("+Math.atan2(-C,M)+"rad)"}let h=null,b=!1;function m(y){h!==null||!i.begin()||(h=y,a.setAttribute("aria-pressed","true"),y!=="key"&&a.setPointerCapture(y),n.play())}function _(){i.stop();const y=h;h=null,typeof y=="number"&&a.hasPointerCapture(y)&&a.releasePointerCapture(y),n.pause(),a.setAttribute("aria-pressed","false")}a.onpointerenter=y=>{b=y.pointerType!=="touch"},a.onpointerleave=()=>{b=!1},a.onpointerdown=y=>{y.button!==0||!y.isPrimary||(y.preventDefault(),m(y.pointerId))},a.onlostpointercapture=a.onpointercancel=a.onpointerup=y=>{h===y.pointerId&&_()},a.oncontextmenu=y=>y.preventDefault(),a.onkeydown=y=>{["Enter"," "].includes(y.key)&&(y.preventDefault(),y.repeat||m("key"))},a.onkeyup=y=>{h==="key"&&["Enter"," "].includes(y.key)&&_()},a.onblur=()=>{h==="key"&&_()};function u(){document.hidden&&_()}window.addEventListener("blur",_),window.addEventListener("pagehide",_),document.addEventListener("visibilitychange",u);const L=(d=(S=window.CSS)==null?void 0:S.supports)!=null&&d.call(S,"selector(:focus-visible)")?":focus-visible":":focus";function f(){i.empty&&h!==null&&_(),a.hidden||p(),r.value=!a.hidden&&!i.empty&&(b||i.held||a.matches(L))?1:0}return f.dispose=()=>{window.removeEventListener("blur",_),window.removeEventListener("pagehide",_),document.removeEventListener("visibilitychange",u),_(),r.value=0,a.onpointerenter=a.onpointerleave=a.onpointerdown=null,a.onlostpointercapture=a.onpointercancel=a.onpointerup=null,a.oncontextmenu=a.onkeydown=a.onkeyup=a.onblur=null},f}function fi(e,o){const t={value:0},a={value:0},n={value:0},i=e.material,r=i.onBeforeCompile;i.customProgramCacheKey=()=>"yoyo-sip-v26",i.onBeforeCompile=(g,v)=>{r(g,v),Object.assign(g.uniforms,{sipGlow:t,sipTime:a,sipFront:n,sipTint:{value:o}}),g.vertexShader=g.vertexShader.replace("#include <common>",`
      #include <common>
      varying vec3 sipPos;
    `).replace("#include <begin_vertex>",`
      #include <begin_vertex>
      sipPos=position;
    `),g.fragmentShader=g.fragmentShader.replace("#include <common>",`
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
    `)},e.geometry.computeBoundingBox();const s=e.geometry.boundingBox.max.y,l=new Z(0,1,0).applyQuaternion(e.quaternion),c=new $(new oo(.0431,48).rotateX(-Math.PI/2),new nt({color:o,roughness:.22}));return e.add(c),{highlight:t,update(g,v){const p=Math.max(0,(v/10-e.position.y)/l.y);n.value=g.rise?p+(s+.022-p)*g.rise:-1,a.value=g.elapsed,c.visible=n.value>s-.19,c.position.y=Math.min(s-.014,n.value)}}}function di(e,o,t){const a=_o("./sounds/sip-v29.mp3");a.preload="auto";let n=!1,i=0;function r(){a.pause(),n&&(a.currentTime=i),n=!1}function s(g){(g==null?void 0:g.name)!=="AbortError"&&(r(),t.textContent=(g==null?void 0:g.name)==="NotAllowedError"?"音效播放受限":"音效加载失败")}function l(g=!1){n&&r(),a.error&&a.load(),t.textContent="",n=g,g&&(i=a.currentTime,a.currentTime=0),a.loop=!g,a.play().catch(s)}a.onended=()=>{n&&r()},a.onerror=s;function c(){r(),a.currentTime=0,t.textContent=""}return{play:l,pause:r,reset:c}}function hi(e,o,t,a){const n=S=>document.getElementById(S),i=n("sip-tools"),r=n("drink"),s=n("straw"),l=n("again");let c,g,v,p,h,b,m,_;function u(S,d){var y;g||(g=fi(S,t.color),(y=t.finish)==null||y.straw(S)),c??(c=di(null,null,n("sound-error"))),v=ii(),g.update(v,o.floor),i.hidden=r.hidden=!1,r.onclick=()=>{c.pause(),r.hidden=!0,s.hidden=!1,h=Xo(d).base.multiplyScalar(10),h.y+=.4,p=ui({tube:S,lid:d,camera:e,button:s,sound:c,state:v,highlight:g.highlight}),s.focus({preventScroll:!0})},r.focus({preventScroll:!0})}l&&(l.onclick=()=>n("reset").click());function L(){p==null||p.dispose(),c.reset(),i.hidden=s.hidden=!0,l&&(l.hidden=!0),v=p=b=m=_=null}function f(S,d,y){if(!p)return;if(!b){if(!v.held)return;b=si(a,v,t.state.height+o.floor,o),m=ci(d??[],h),_=li(y??[])}const x=v.remaining;return v.step(S),v.remaining!==x&&(m(v.remaining),_(v.remaining),v.empty&&(s.hidden=!0),v.empty&&l&&(l.hidden=!1,l.focus({preventScroll:!0}))),v}return{prepare:u,reset:L,step:f,get foam(){return b??a},get drinking(){return!!p},get remaining(){return(v==null?void 0:v.remaining)??1},get empty(){return!!(v!=null&&v.empty)},updateFlow(S){p&&g.update(v,S)},place(){p==null||p()}}}function pi(e=[{antialias:!0},{antialias:!1}],o=t=>new Ca(t)){let t;for(const a of e)try{return o(a)}catch(n){t=n}throw t}function mi(e,o,t,a=6e3){const n=o.textContent;let i;e.addEventListener("webglcontextlost",r=>{r.preventDefault(),clearTimeout(i),o.textContent="3D 画面中断，正在恢复…",o.hidden=!1,i=setTimeout(()=>{o.textContent=n},a)}),e.addEventListener("webglcontextrestored",()=>{t(),clearTimeout(i),o.textContent=n,o.hidden=!0})}const vi=`          // Keep the broad window and low bounce, without a uniform warm veil.
          vec3 sky=normalize(vec3(-.85,.48,.32));
          float daylight=smoothstep(.46,1.,dot(R,sky));
          float bounce=smoothstep(.48,1.,dot(R,normalize(vec3(.8,-.54,-.35))));
          float low=1.-smoothstep(.0,1.45,vCupY);
          float reflection=.022+1.45*daylight*(1.-.65*low)
             +.49*bounce*(.3+.7*low);
          outgoingLight=vec3(.75,.94,1.23)*reflection*F;
`,gi=`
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
`,xn=`// pin is the front intersection in cup coordinates, t the path through tea.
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
`;function bi(e){const{points:o,segments:t}=e.parameters,a=o.length-1,n=e.index,i=n.array.slice();let r=0;for(let s=a-1;s>=0;s--)for(let l=0;l<t;l++){const c=6*(l*a+s);for(let g=0;g<6;g++)n.array[r++]=i[c+g]}n.needsUpdate=!0}const yi=`uniform float uSurface,uBottom;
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
`;function wi(e){const o=Q.uLqBottom.value,t=.75,a=[];for(let s=0;s<=60;s++){const l=o+(t+.09-o)*s/60;a.push(new te(Kt+Gt*l,l))}const n=new Ie({uniforms:{uSurface:{value:t},uBottom:{value:o}},transparent:!0,depthWrite:!0,toneMapped:!1,vertexShader:`varying vec3 p;
    void main(){p=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}`,fragmentShader:Ge+yi}),i=new $(new Ke(a,192),n);i.renderOrder=28,i.visible=!1,e.parent.add(i);const r=new $(new oo(1,96).rotateX(-Math.PI/2),new $t({color:"#ffb523",toneMapped:!1}));return r.visible=!1,e.parent.add(r),(s,l)=>{if(i.visible=s>o*10+.005,r.visible=i.visible&&l-s<.02,!i.visible)return;const c=s/10;n.uniforms.uSurface.value=c,r.position.y=c+.001,r.scale.setScalar(Kt+Gt*c)}}const xi=`
  // Retain the white straw and its open bore. A soft shadow follows the dome.
  float sideLight=exp(-pow(abs(normal.x+.55)*5.5,2.));
  float edgeSoft=smoothstep(.45,.95,abs(normal.x));
  float lipOcclusion=exp(-abs(sipPos.y-1.955)*48.);
  outgoingLight*=.68-.38*edgeSoft-.14*normal.x-.22*lipOcclusion;
  outgoingLight+=vec3(.93,.95,1.)*(sideLight*.80+.25*smoothstep(.88,.97,abs(normal.x)));
`;function Ro(e,o,t){const a=e.onBeforeCompile.bind(e),n=e.customProgramCacheKey();e.customProgramCacheKey=()=>n+"-"+o,e.onBeforeCompile=(i,r)=>{a(i,r),t(i)},e.needsUpdate=!0}function Mi(e,o){const t={value:0};let a;e.traverse(r=>{var c;const s=r.material;if(!s)return;const l=s.customProgramCacheKey();l.startsWith("cupShellG")&&Ro(s,"daylight",g=>{const v=g.fragmentShader,p=v.indexOf("float az = atan(R.x");g.fragmentShader=v.slice(0,p)+vi+v.slice(v.indexOf("}",p))}),l.startsWith("cupShellTU")&&(a=r,bi(a.geometry),Ro(s,"pet",g=>{g.uniforms.uPhotoFade=o,g.fragmentShader=`uniform float uPhotoFade;
`+g.fragmentShader.replace("#include <tonemapping_fragment>",`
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
`+s.fragmentShader.replace("gl_FragColor = vec4(col, 1.0);",xn+`
gl_FragColor = vec4(col, 1.0);`))});const n=_i(a),i=wi(a);return{dome:gi,puree:i,update(r,s){t.value=r,n.material.uniforms.cold.value=Ce.smoothstep(s,1,6),n.visible=s>1},straw(r){Ro(r.material,"satin",s=>{s.uniforms.uMatcha=t;const l="outgoingLight = bbLiquidApply(outgoingLight, vBBWorld);";s.fragmentShader=`uniform float uMatcha;
`+s.fragmentShader.replace(l,xi+l).replace("return mix(tinted, bbShade(L.rgb, pin, bbEntryNormal(pin)), amt);","vec3 back=tinted; vec3 col=mix(tinted,bbShade(L.rgb,pin,bbEntryNormal(pin)),amt);"+xn+"return col;")})}}}function _i(e){const o=new $(e.geometry,new Ie({transparent:!0,depthWrite:!1,uniforms:{cold:{value:0}},vertexShader:`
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
     }`}));return o.renderOrder=35,e.parent.add(o),o}const Jo="亲手为你做了杯奶茶",Li=Jo+" · YOYO",lo=new URL(""+new URL("frogs-B1S7D5gb.png",import.meta.url).href,import.meta.url),Si=new URL(""+new URL("puppy-_UEMfF9I.svg",import.meta.url).href,import.meta.url),ki=new URL(""+new URL("kitty-CU4kjhO2.svg",import.meta.url).href,import.meta.url),Pi=[{id:"puppy",name:"奶油小狗",file:Si,lining:"#fff1c9",core:"#d19656"},{id:"kitty",name:"蓝莓小猫",file:ki,lining:"#eaf2ff",core:"#8397c4"},{id:"lounge",name:"奶蛙 · 悠哉",file:lo,box:[23,108,509,324],path:`
    M26 375Q24 348 67 354Q81 355 94 333L135 291Q144 267 168 241C189 217 168 113 293 111
    Q381 109 402 177Q404 188 417 188C477 184 515 237 510 277Q524 288 509 311
    C504 320 538 359 526 388Q513 431 430 412L408 420Q296 434 176 420L104 409
    Q50 429 34 416Q24 405 35 393Q26 388 26 375Z
    M234 201C241 148 352 143 355 197Q354 205 343 198Q295 170 234 201Z`},{id:"blank",name:"奶蛙 · 放空",file:lo,box:[579,107,515,326],path:`
    M581 320C582 270 632 229 670 215C702 219 682 195 712 154C754 88 889 96 914 173
    C924 200 919 218 939 236Q967 256 1003 306L1015 283C1029 258 1065 271 1057 310
    C1075 303 1095 315 1089 332C1069 395 1080 413 982 415L936 422
    Q820 434 711 422C630 423 581 393 581 320Z
    M748 206C749 144 874 141 872 199Q811 170 748 206Z`},{id:"flat",name:"奶蛙 · 趴平",file:lo,box:[27,779,538,309],path:`
    M31 1051Q33 1033 78 1008L85 1005Q75 961 99 920Q104 915 88 908
    C64 879 97 859 141 877C156 881 158 898 154 912C187 879 162 786 283 783
    C430 780 380 902 438 934Q502 954 511 1013Q564 1036 562 1057Q560 1086 495 1070
    Q469 1083 407 1075L382 1083L287 1082L184 1073L89 1066Q26 1086 31 1051Z
    M230 871C237 820 353 820 348 872Q289 850 230 871Z`},{id:"laugh",name:"奶蛙 · 捧腹",file:lo,box:[580,777,473,310],path:`
    M583 986Q581 931 636 900Q656 868 701 858C721 853 711 780 820 780
    Q897 779 915 845C905 820 925 809 948 825Q988 849 982 874L974 913L989 913
    C957 836 1098 916 1031 961L998 1001Q988 1061 935 1064L920 1075Q810 1087 708 1077
    C634 1101 582 1051 583 986Z
    M766 876C748 818 870 808 870 866Q805 858 777 876Q770 881 766 876Z`}];function Ci(e,o){const t=document.createElement("canvas"),a=t.getContext("2d",{willReadFrequently:!0});if(e.box){const[n,i,r,s]=e.box;t.width=r,t.height=s,a.translate(-n,-i);const l=new Path2D(e.path);a.clip(l,"evenodd"),a.drawImage(o,0,0,1122,1402),a.strokeStyle="#fffaf2",a.lineWidth=13,a.lineJoin="round",a.stroke(l)}else t.width=1060,t.height=1200,a.drawImage(o,0,0,1060,1200);return t}function Ei(){const e=new Map;return Promise.all(Pi.map(async o=>{const t=o.file;if(!e.has(t)){const a=new Image;a.src=t,e.set(t,a.decode().then(()=>a))}return{...o,canvas:Ci(o,await e.get(t))}}))}const Xn={pitch:.135,focus:1.25,distance:16},Do=.021,Ot=Ce.smoothstep,{PI:tt,sin:He,cos:mt,sqrt:Ti}=Math,Ai={seat:1.17,halfWidth:.59,printLength:1.79,folds:[[0,0],[.44,0],[.7668,1.72],[1.1068,1.72],[1.4438,2.24],[2.0458,2.24],[2.2258,tt/2],[2.3918,tt/2]]},Yt={seat:1.1,halfWidth:.47,printWidth:1.82,printLength:1.17,folds:[[0,0],[.465,0],[.725,1.72],[1.105,1.72],[1.305,2.22],[1.843,2.22],[1.953,tt/2],[2.023,tt/2]]},Qn=.17,Jn=.262,ft=.092,ut=.155;function Ri(e){const{seat:o,folds:t,halfWidth:a,printLength:n}=e,i=e===Yt,r=t.at(-1)[0],s=Tt(o)+.006,l=[];function c(h,b=0,m=!1){const _=i?0:Math.max(0,h-r+ut),u=a-ut+Ti(Math.max(0,ut**2-_*_)),L=(r-h)/n;l.push({s:h,left:b,right:u,cut:m,v:L})}for(let h=0;h<=48;h++){const b=h*tt/96;c(s*He(b),s*mt(b),!0)}function g(h){const b=l.at(-1).s,m=Math.ceil((h-b)/(i?.012:.006));for(let _=1;_<=m;_++)c(b+(h-b)*_/m)}const v=r-Qn;for(const[h]of t.slice(1,-1))(i||h<v-ft)&&g(h);i?g(r):p();function p(){g(v-ft);for(let b=0;b<=48;b++){const m=b*tt/48;c(v-ft*mt(m),Jn+ft*He(m),!0)}c(v+ft);const h=Math.asin((v+ft-r+ut)/ut);for(let b=1;b<=32;b++)c(r-ut+ut*He(h+(tt/2-h)*b/32))}for(let h=1;h<l.length;h++){const b=l[h],m=(l[h-1].s+b.s)/2,_=t.findIndex(([d])=>d>=m),[u,L]=t[_-1],[f,S]=t[_];b.angle=L+(S-L)*(m-u)/(f-u),b.step=b.s-l[h-1].s}return l}function ea(e,o,t){const a=Ot(o,.54,.86);let n=t-(t-.025)*Ot(o,.63,.94),i=0,r=0;for(const s of e){if(s.step){const l=Ot(s.s,.4,e.at(-1).s-.05),c=Ot(o,.15-.14*l,.68-.11*l),g=l*(.19*(1-a)+.12*He(tt*2*a));r=s.angle*(1-c)+g*c,n+=He(r)*s.step,i+=mt(r)*s.step}s.a=r,s.y=n,s.z=i}}function zi(e,o){const{pitch:t,focus:a,distance:n}=Xn,i=Math.min(Yt.printWidth,Yt.printLength*o),r=i/o,s=-.035;ea(e,0,Yt.seat);for(const l of[-1,1])for(const c of e){const g=c.y-Do/2*mt(c.a)-a,v=l*(c.z+Do/2*He(c.a)),p=n/(n-g*He(t)-v*mt(t)),h=(g*mt(t)-v*He(t))*p;c[l]={v:1-(h-s)/r,printHalf:i/(2*p)}}}function Ii(e){const o=e?Yt:Ai,{seat:t,halfWidth:a,printLength:n}=o,i=Ri(o),r=[],s=[];function l(u,L,f,S,d){return s.push({row:u,x:L,side:f,sign:S,edge:d,rim:Math.abs(L)===u.right}),s.length-1}for(const u of[-1,1])for(const L of[-1,1]){let f=function(x,P,k,C,M=!1){u*L<0!==M?r.push(x,k,P,x,C,k):r.push(x,P,k,x,k,C)},S;for(const x of i){const P=(w,T,R=0)=>l(x,w*u,T,L,R),k=x.left,C=x.right,M=[P(k,1),P(C,1),P(k,-1),P(C,-1),P(C,1,1),P(C,-1,1),P(k,1,1),P(k,-1,1)];if(S){const w=S;x.step&&(f(w[0],w[1],M[1],M[0]),f(w[2],w[3],M[3],M[2],!0),f(w[4],M[4],M[5],w[5],!0)),(x.cut||!x.step)&&f(w[6],M[6],M[7],w[7])}S=M}const d=i.at(-1),y=(x,P)=>l(d,x*u,P,L,1);f(y(0,1),y(d.right,1),y(d.right,-1),y(0,-1))}const c=new gt,g=new Ct(new Float32Array(s.length*3),3);c.setIndex(r),c.setAttribute("position",g.setUsage(xo)),c.setAttribute("edge",new Ee(s.map(u=>u.edge),1));const v=new Ct(new Float32Array(s.length*2),2);c.setAttribute("uv",v),c.setAttribute("face",new Ee(s.map(u=>u.side),1));const p=new Ct(new Float32Array(s.length),1);c.setAttribute("margin",p);const h=new Ie({transparent:!0,defines:{FROG:e?1:0,SLOT_Y:Qn,SLOT_R:ft,SLOT_HALF:Jn,PRINT_LENGTH:n},uniforms:{opacity:{value:1},art:{value:null},lining:{value:null},core:{value:null}},vertexShader:`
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
      }`});function b(u){h.uniforms.art.value=u.texture,h.uniforms.lining.value=u.lining,h.uniforms.core.value=u.core,e&&zi(i,u.aspect);for(let L=0;L<s.length;L++){const f=s[L],S=Math.sign(f.x),d=e?f.row[f.sign]:f.row,y=e?d.printHalf:a*530/410;f.flatX=f.x;const x=e?d.v>1.01?a:y:f.row.right+u.extension(S,d.v)*a/410;f.rim&&(f.flatX=S*x),p.setX(L,x-Math.abs(f.flatX)),v.setXY(L,.5+f.flatX/(y*2),1-d.v)}p.needsUpdate=!0,v.needsUpdate=!0}const m=new $(c,h);m.frustumCulled=!1,m.renderOrder=60;function _(u){m.visible=u<.94,h.uniforms.opacity.value=1-Ot(u,.78,.94),ea(i,u,t);for(let L=0;L<s.length;L++){const{row:f,flatX:S,side:d,sign:y}=s[L],x=d*Do/2;g.setXYZ(L,S,f.y-x*mt(f.a),y*(f.z+x*He(f.a)))}g.needsUpdate=!0,c.computeVertexNormals()}return{mesh:m,update:_,setPrint:b,dispose(){c.dispose(),h.dispose()}}}function Di(e){const{canvas:o,box:t,lining:a="#fff5d8",core:n="#e4af55"}=e,i=new to(o);i.colorSpace=vt,i.anisotropy=4;const r={texture:i,lining:new G(a),core:new G(n)};if(t)return r.aspect=o.width/o.height,r;const{width:s,height:l}=o,c=o.getContext("2d").getImageData(0,0,s,l).data,g=[],v=[];for(let p=0;p<l;p++){const h=p*s*4+3;let b=0,m=s-1;for(;b<s/2&&c[h+b*4]<128;)b++;for(;m>s/2&&c[h+m*4]<128;)m--;g[p]=Math.max(0,120-b),v[p]=Math.max(0,m+1-s+120)}return r.extension=(p,h)=>{const b=p===1?v:g,m=Math.max(1,Math.min(l-2,Math.round(h*l)));return(b[m-1]+2*b[m]+b[m+1])/4},r}function ji(e,o){const t=Di(o),a=Ii(!!o.box);return a.setPrint(t),a.update(0),e.add(a.mesh),{update:a.update,remove(){e.remove(a.mesh),a.dispose(),t.texture.dispose()}}}const pe=e=>document.getElementById(e),Bi=3400*.89*.94;function qi(e){const o=document.createElement("canvas");o.width=200,o.height=144,o.setAttribute("aria-hidden","true");const t=o.getContext("2d"),a=e.canvas;if(e.box){const n=200*a.height/a.width;t.drawImage(a,0,(144-n)/2,200,n)}else{t.scale(.12,.12),t.translate(303,0),t.beginPath(),t.moveTo(120,1200),t.lineTo(120,115),t.quadraticCurveTo(120,0,235,0),t.lineTo(825,0),t.quadraticCurveTo(940,0,940,115),t.lineTo(940,1200),t.closePath(),t.moveTo(345,52),t.arc(715,119,67,-Math.PI/2,Math.PI/2),t.arc(345,119,67,Math.PI/2,3*Math.PI/2),t.closePath();const n=new Path2D;n.rect(0,300,1060,760),t.save(),t.clip("evenodd"),t.drawImage(a,0,0),t.restore(),t.clip(n),t.drawImage(a,0,0)}return o}function Oi(e,o){const t=pe("sleeves"),a=pe("sleeve-list"),n=pe("sleeve-action"),i=pe("sleeve-back"),r=pe("sleeve-title"),s=pe("sleeve-note"),l=pe("sleeve-heading"),c=matchMedia("(prefers-reduced-motion:reduce)");let g,v,p,h=null,b=!1;const m=pe("gift-editor"),_=pe("gift-note"),u=pe("share-wx"),L=pe("send-error"),f=["今天辛苦啦，喝一口再忙吧。","想和你一起躺平，先从喝奶茶开始。","下次见面，换我请你喝真的！"];let S,d=null,y=0;const x={close:R,frame:E,receive:k,onSend:null,get active(){return!t.hidden}};pe("phrase").onclick=()=>{_.value=f[y++%f.length]};function P(z){m.hidden=u.hidden=!z,L.hidden=!0,t.classList.toggle("writing",z)}u.onclick=async()=>{if(!(u.disabled||!v||h!==null)){u.disabled=!0,L.hidden=!0;try{await x.onSend(v.id,_.value.trim())}catch(z){L.textContent="暂时无法分享，请重试。",L.hidden=!1,console.warn(z)}finally{u.disabled=!1}}};async function k(z){d=z,await T();const q=g==null?void 0:g.find(N=>N.id===z.sleeve);if(!q)throw Error("杯套未能载入");C(q),a.hidden=i.hidden=!0,r.textContent=Jo,s.textContent=z.note?"杯套里藏了一张小纸条":"",n.textContent="拆开看看",document.body.matches(":focus-within")&&document.activeElement.blur()}function C(z){p==null||p.remove(),p=ji(e,z),v=z;for(const q of a.children)q.setAttribute("aria-pressed",q.dataset.sleeve===z.id);s.textContent=z.name,n.disabled=!1}function M(z){for(const q of z){const N=document.createElement("button");N.type="button",N.dataset.sleeve=q.id,N.setAttribute("aria-label",q.name),N.title=q.name,N.append(qi(q)),N.onclick=()=>{v!==q&&C(q)},a.append(N)}g=z}function w(){P(!1),b=!1,h=null,l.hidden=!1,r.textContent="挑选杯套",i.textContent="返回",n.textContent="确认杯套",a.hidden=!1,v&&(p.update(0),s.textContent=v.name,a.querySelector("[aria-pressed=true]").focus({preventScroll:!0}))}async function T(){if(pe("choices").hidden=!0,t.hidden=!1,document.body.classList.add("packing"),w(),o(),n.disabled=!0,s.textContent="正在加载杯套…",i.focus({preventScroll:!0}),!g)try{S??(S=Ei().then(M)),await S}catch(z){S=null,t.hidden||(s.textContent="杯套加载失败",n.textContent="重新加载",n.disabled=!1),console.warn("杯套加载失败",z);return}!t.hidden&&!v&&!d&&C(g[0])}function R(){t.hidden||(t.hidden=!0,_.value="",P(!1),document.body.classList.remove("packing"),pe("choices").hidden=!1,h=null,p==null||p.remove(),p=v=null,b=!1,o())}pe("gift").onclick=T,i.onclick=()=>{if(b)return w();R(),pe("gift").focus({preventScroll:!0})},n.onclick=()=>{var z;if(d){h===null?(h=performance.now(),r.textContent="正在拆开…",s.textContent="",n.disabled=!0):h===1/0&&((z=x.restart)==null||z.call(x));return}if(!v)return T();b?h===null?(h=performance.now(),P(!1),n.textContent="重新包好",l.hidden=!1,r.textContent="拆开预览"):(h=null,p.update(0),P(!0),n.textContent="预览拆开",l.hidden=!0):(b=!0,P(!0),a.hidden=!0,l.hidden=!0,s.textContent=v.name,i.textContent="重选杯套",n.textContent="预览拆开")},document.addEventListener("keydown",z=>{!d&&!t.hidden&&z.key==="Escape"&&i.click()});function E(z){if(h===null||h===1/0)return;const q=c.matches?1:Math.min(1,Math.max(0,z-h)/Bi);p.update(q*.94),q===1&&(h=1/0,d&&(r.hidden=!0,t.setAttribute("aria-labelledby","flavor-name"),s.textContent=d.note||"今天这杯，送给你。",n.disabled=!1,n.textContent="我也做一杯",L.hidden=!1,L.textContent="长按吸管，喝一口",pe("drink").click(),document.activeElement===pe("straw")&&pe("straw").blur()))}return x.empty=()=>{d&&(L.textContent="喝完啦")},x}async function Fi(){const e=new Image,o=new Image;return e.src=new URL(""+new URL("blush-BegqH5Wa.jpg",import.meta.url).href,import.meta.url),o.src=new URL(""+new URL("stone-Bd3kKfA1.jpg",import.meta.url).href,import.meta.url),await Promise.all([e.decode(),o.decode()]),Ni(e,o)}function Ni(e,o){const t=document.createElement("canvas");t.width=e.naturalWidth,t.height=e.naturalHeight;const a=t.getContext("2d");a.drawImage(e,0,0);for(const r of[478,1016])a.drawImage(o,r,572,145,110,r,572,145,110);const n=a.getImageData(0,0,t.width,t.height),i=n.data;for(let r=0;r<t.height;r++)for(let s=0;s<t.width;s++){const l=(r*t.width+s)*4,c=i[l+1],g=Math.min(0,c-197),v=Math.max(0,c-197);i[l]=254+.4*g+.12*v,i[l+1]=242+.44*g+.2*v,i[l+2]=233+.45*g+.28*v}return a.putImageData(n,0,0),a.clip(new Path2D(`
    M490 665 C490 623 1146 623 1146 665 L1144 713
    C1110 750 544 751 492 716 Z`)),a.drawImage(o,0,0),t}function Ui(e,o){var r;const t=document.createElement("canvas");t.id="backdrop",t.setAttribute("aria-hidden","true"),document.querySelector(".machine").append(t);const a=new to(t);a.colorSpace=vt,a.generateMipmaps=!1,a.minFilter=Bn;const n=new Rt;for(const{material:s}of e.children){if(!((r=s==null?void 0:s.uniforms)!=null&&r.uEnamel))continue;Object.assign(s.uniforms,{photo:{value:a},crop:{value:n},reveal:o}),s.vertexShader=`varying vec4 screenClip;
`+s.vertexShader.replace(/}\s*$/,"screenClip=gl_Position;}");const l=s.uniforms.uSteel?"*(1.-.38*core-.24*ring)":"";s.fragmentShader=`varying vec4 screenClip; uniform vec4 crop; uniform sampler2D photo; uniform float reveal;
`+s.fragmentShader.replace("#include <colorspace_fragment>",`
        vec2 uvPhoto=crop.xy+crop.zw*screenClip.xy/screenClip.w;
        gl_FragColor.rgb=mix(gl_FragColor.rgb,texture2D(photo,uvPhoto).rgb${l},reveal);
        #include <colorspace_fragment>`)}function i(s,l,c=.703,g=0){const v=typeof XHS_BUILD<"u"&&XHS_BUILD?Math.min(devicePixelRatio,1.5,1024/Math.max(innerWidth,innerHeight)):Math.min(devicePixelRatio,2,2560/Math.max(innerWidth,innerHeight)),p=Math.round(innerWidth*v),h=Math.round(innerHeight*v);(t.width!==p||t.height!==h)&&(a.dispose(),t.width=p,t.height=h);const{width:b,height:m}=t,_=t.getContext("2d");if(!s){_.fillStyle="#fef2e9",_.fillRect(0,0,b,m),a.needsUpdate=!0;return}const u=Math.max(b/1636,Math.min(m/941,b/760)),L=Math.min(u*1.12,m/941),f=Math.round(b/2-818*u),S=Math.ceil(1672*u),d=Math.round(c*m-112*L),y=Math.round(c*m+98*L);if(_.drawImage(s,0,0,1672,550,f,0,S,d),b/m<1.35){const k=document.createElement("canvas");k.width=Math.round(Math.min(.65*b,.48*m)),k.height=d;const C=k.getContext("2d");C.drawImage(s,0,0,590,550,0,0,k.width,d),C.globalCompositeOperation="destination-in";const M=C.createRadialGradient(0,0,0,0,0,k.width);M.addColorStop(0,"#000"),M.addColorStop(1,"#0000"),C.scale(1,d/k.width),C.fillStyle=M,C.fillRect(0,0,k.width,k.width),_.globalAlpha=Math.min(.9,(1.35-b/m)*1.4),_.drawImage(k,0,0),_.globalAlpha=1}const x=Yi(_,s,b,m,f,S,d,y,L,g*v);l==null||l.place(x/v,L/v,c),_.drawImage(s,0,760,1672,181,f,y,S,m-y),_.save(),_.translate(b*.5,m*c),_.scale(Math.min(m,b*1.9),Math.min(m,b*1.9)),_.rotate(-.04),_.scale(.095,.024);const P=_.createRadialGradient(.32,0,.1,.42,0,1);P.addColorStop(0,"rgba(67,31,8,.46)"),P.addColorStop(.65,"rgba(84,40,12,.24)"),P.addColorStop(1,"rgba(90,47,16,0)"),_.fillStyle=P,_.fillRect(-1,-1,3,2),_.restore(),a.needsUpdate=!0}return{layout:i,uv:n}}function Yi(e,o,t,a,n,i,r,s,l,c){const g=t/2,v=Math.min(a*.56,t*1.18),p=Math.max(v*.129,c*.425),h=g-p,b=g+p,m=[[0,n],[490,h-120*l],[610,h],[1030,b],[1146,b+116*l],[1672,n+i]],_=document.createElement("canvas");_.width=t,_.height=s-r;const u=_.getContext("2d");for(let P=1;P<m.length;P++){const[k,C]=m[P-1],[M,w]=m[P];u.drawImage(o,k,550,M-k,210,Math.round(C),0,Math.round(w)-Math.round(C),_.height)}const L=document.createElement("canvas");L.width=_.width,L.height=_.height;const f=L.getContext("2d"),S=Math.round(m[1][1]),d=Math.round(m[4][1]);f.drawImage(o,490,550,656,210,S,0,d-S,L.height),f.globalCompositeOperation="destination-in";const y=f.createLinearGradient(0,0,0,L.height);y.addColorStop(119/210,"transparent"),y.addColorStop(132/210,"black"),f.fillStyle=y,f.fillRect(0,0,L.width,L.height),u.drawImage(L,0,0),e.drawImage(o,0,550,1672,210,n,r,i,_.height),u.globalCompositeOperation="destination-in";const x=u.createLinearGradient(0,0,0,_.height);return x.addColorStop(0,"transparent"),x.addColorStop(.14,"black"),x.addColorStop(.925,"black"),x.addColorStop(1,"transparent"),u.fillStyle=x,u.fillRect(0,0,t,_.height),e.drawImage(_,0,r),p}const Wi=[["strawberry","mango","blueberry","lemon"],["tea-matcha","milk-coconut","milk-oat"],["black-sugar-boba","pudding","white-pearls","coconut-jelly","grass-jelly","taro-balls","red-beans","popping-boba","sago","taro-paste"],["tea"],["milk-fresh","ice-cubes"]];function ta(e){const o=new Set(e.map(a=>a==="lemon-juice"?"lemon":a==="foam-matcha"?"tea-matcha":a.startsWith("tea-")&&a!=="tea-matcha"?"tea":a));return Wi.flatMap(a=>a.filter(n=>o.has(n))).slice(0,2)}const co={strawberry:["草莓","Strawberry"],mango:["芒果","Mango"],blueberry:["蓝莓","Blueberry"],lemon:["柠檬","Lemon"],"tea-matcha":["抹茶","Matcha"],"milk-coconut":["椰奶","Coconut Milk"],"milk-fresh":["鲜奶","Milk"],"milk-oat":["燕麦奶","Oat Milk"],"tea-black":["红茶","Black Tea"],"tea-jasmine-green":["茉莉绿茶","Jasmine Tea"],"tea-puer":["普洱茶","Pu-erh"],"tea-oolong":["乌龙茶","Oolong"],"black-sugar-boba":["黑糖珍珠","Boba"],pudding:["布丁","Pudding"],"white-pearls":["白玉珍珠","White Pearl"],"coconut-jelly":["椰果","Coco Jelly"],"grass-jelly":["仙草","Grass Jelly"],"taro-balls":["芋圆","Taro Balls"],"red-beans":["红豆","Red Bean"],"popping-boba":["爆爆珠","Popping Boba"],sago:["西米","Sago"],"taro-paste":["芋泥","Taro"]};function Hi(e){const[o,t]=ta(e),a=e.find(l=>l.startsWith("tea-")),n=e.find(l=>l.startsWith("milk-")),i=[o,t].filter(l=>l&&co[l]&&!l.startsWith("milk-")&&l!=="tea-matcha"),r=a==="tea-matcha"||e.includes("foam-matcha")?"tea-matcha":a,s=i.map(l=>co[l]);return r&&n&&r!=="tea-matcha"?s.push(["奶茶","Milk Tea"]):(r&&s.push(co[r]),n&&s.push(co[n])),{name:s.map(l=>l[0]).join(""),title:s.slice(0,2).map(l=>l[1]).join(" ")}}const Ki=[[["tea-black","milk-fresh","black-sugar-boba"],"黑糖珍珠奶茶","Pearl Milk Tea","#633319"],[["strawberry","milk-fresh"],"草莓鲜奶","Strawberry Milk","#852a3b"],[["tea-matcha","milk-fresh"],"抹茶奶绿","Matcha Latte","#34471c"],[["mango","milk-coconut"],"芒果椰奶","Mango Coco","#723814"],[["blueberry","tea-jasmine-green","milk-fresh"],"蓝莓奶茶","Blueberry Tea","#332e6a"],[["lemon","tea-oolong","ice-cubes"],"冰柠檬茶","Iced Lemon Tea","#643308"],[["strawberry","tea-matcha","milk-fresh"],"草莓抹茶鲜奶","Strawberry Matcha","#852a3b"]];function Gi(e){const o=new Set(e.filter(t=>t!=="foam-original").map(t=>t==="lemon-juice"?"lemon":t));for(const[t,a,n,i]of Ki)if(t.length===o.size&&t.every(r=>o.has(r)))return{name:a,title:n,ink:i};return{...Hi(e),ink:"#852a3b"}}const Vi=[{id:"strawberry",file:new URL(""+new URL("strawberry-CQ0ZKj7G.png",import.meta.url).href,import.meta.url),side:-1,width:131,offset:56,base:7,foot:.934},{id:"tea-matcha",file:new URL(""+new URL("powder-BF9NW-dY.png",import.meta.url).href,import.meta.url),side:1,width:112,offset:52,base:5,foot:.93}],$i={mango:[39,95,350,290,100],blueberry:[433,121,368,258,100],lemon:[831,101,390,278,119],"milk-coconut":[23,477,395,291,111],"milk-fresh":[448,463,364,317,101],tea:[814,484,411,255,116],"black-sugar-boba":[23,903,379,263,117],pudding:[413,857,388,326,88],"ice-cubes":[824,879,397,289,84]},Zi={"white-pearls":[27,122,382,252,96],"coconut-jelly":[440,117,367,248,97],"grass-jelly":[840,112,389,279,97],"taro-balls":[24,509,390,253,103],"red-beans":[420,523,410,232,101],"popping-boba":[836,507,394,250,98],sago:[25,911,385,237,109],"taro-paste":[440,908,371,236,100],"milk-oat":[837,935,393,192,105]};async function Xi(){const e=new Map;await Promise.all([[new URL(""+new URL("ingredients-CDp2lWNr.png",import.meta.url).href,import.meta.url),$i],[new URL(""+new URL("toppings-C-Pro28V.png",import.meta.url).href,import.meta.url),Zi]].map(async([o,t])=>{const a=new Image;a.src=o,await a.decode();for(const[n,[i,r,s,l,c]]of Object.entries(t))e.set(n,{id:n,width:c,offset:Math.min(53,c*.46),base:6,foot:.965,render(){const g=document.createElement("canvas");return g.width=s,g.height=l,g.getContext("2d").drawImage(a,i,r,s,l,0,0,s,l),g}})}));for(const o of Vi){const t=new Image;t.src=o.file,await t.decode(),e.set(o.id,{...o,render:()=>t})}return o=>Qi(ta(o).map((t,a)=>{const n=e.get(t);return{...n,side:a?1:-1,image:n.render()}}))}function Qi(e){const o=e.map(({image:i,...r})=>{const s=document.createElement("div");return s.className="garnish",s.dataset.ingredient=r.id,s.setAttribute("aria-hidden","true"),i instanceof HTMLImageElement&&(i.alt=""),s.append(i),{...r,layer:s,aspect:(i.naturalHeight||i.height)/(i.naturalWidth||i.width)}}),t=document.getElementById("result");for(const{layer:i}of o)t.prepend(i);const a=matchMedia("(prefers-reduced-motion:reduce)");function n(i=0){var r;for(const[s,{layer:l,side:c}]of o.entries()){for(const g of((r=l.getAnimations)==null?void 0:r.call(l))??[])g.cancel();a.matches||!l.animate||l.animate([{opacity:0,transform:"translate("+c*14+"%, -12%)"},{opacity:1,transform:"translate(0, 0)"}],{fill:"backwards",delay:i+s*165,duration:480,easing:"cubic-bezier(.2,.65,.23,1)"})}}return{reveal:n,remove(){for(const{layer:i}of o)i.remove()},place(i,r,s){for(const l of o){const c=l.width*r,g=l.side*(i+l.offset*r)-c/2,v=l.base*r-c*l.aspect*l.foot;Object.assign(l.layer.style,{width:c+"px",left:"calc(50% + "+g+"px)",top:"calc("+s*100+"% + "+v+"px)"})}}}}const Fe=e=>document.getElementById(e),Mn=e=>{const o=Math.max(0,Math.min(e,1));return o*o*(3-2*o)};function Ji(e,o){const t=document.querySelector(".stage"),a=document.querySelector(".bay"),n=Fe("result"),i=n.querySelector(".headline"),r=matchMedia("(prefers-reduced-motion:reduce)"),s={value:0},l=Ui(e,s),c=Oi(e,k);let g,v,p,h,b=null,m,_,u,L,f,S,d,y;const x=Fi().then(E=>{g=E,b!==null&&(v?C():k())}).catch(E=>console.warn("出品背景未能载入",E)),P=Xi().then(E=>{v=E,b!==null&&C()}).catch(E=>console.warn("配料装饰未能载入",E));function k(){if(b===null)return;const E=a.getBoundingClientRect();if(m=t.clientWidth,_=t.clientHeight,c.active){const z=Number(getComputedStyle(t).getPropertyValue("--gift-base")),q=z||.703,N=z?Math.min(innerHeight*.215,innerWidth*.44,(innerHeight*q-103)/2.82):Math.min(innerHeight*.166,innerWidth*.319),{pitch:H,focus:X,distance:J}=Xn,oe=X*Math.cos(H)*J/(J+X*Math.sin(H)),ne=innerHeight*q-oe*N;t.style.transform="translate(-50%,calc(-50% - "+oe*N+"px))",l.uv.set(.5,1-ne/innerHeight,m/(2*innerWidth),_/(2*innerHeight)),o.aspect=m/_,o.fov=2*Math.atan(_/(2*N*J))*180/Math.PI,o.position.set(0,X+J*Math.sin(H),J*Math.cos(H)),o.lookAt(0,X,0),o.updateProjectionMatrix(),l.layout(g,p,q,z?N:0);return}u=E.top+E.height/2,L=Math.min(innerHeight*.56,innerWidth*1.18)/_,f=innerHeight*.703-_*L*.423-u,l.layout(g,p)}function C(){g&&(p=v(h),k(),c.active||p.reveal(Math.max(0,790-(performance.now()-b))))}function M(E,z){h=E;const{name:q,title:N,ink:H}=Gi(E);Fe("flavor-name").textContent=q,Fe("flavor-title").textContent=N,Fe("flavor-name").style.setProperty("--name-letters",Math.max(1,q.length)),document.body.style.setProperty("--letters",N.length),document.body.style.setProperty("--flavor",H),S=z.position.y,d=Math.hypot(z.position.x,z.position.z),y=o.fov,b=performance.now(),n.inert=!0,n.hidden=!1,document.body.classList.add("served"),window.scrollTo(0,0),g&&v?C():k()}function w(){b=null,s.value=0,t.style.transform="",document.body.classList.remove("served","sipping"),n.hidden=!0,Fe("choices").hidden=!1,c.close(),i.textContent="",p==null||p.remove(),p=null}function T(E){if(c.active){c.frame(E);return}const z=r.matches?1500:Math.max(0,E-b),q=Mn((z-300)/800),N=z<300?Math.sin(z*Math.PI/150)*(1-z/300)*.055:0;s.value=Mn((z-300)/570);const H=1+(L-1)*q;t.style.transform="translateY("+f*q+"px) scale("+H+")",l.uv.set(.5,1-(u+f*q)/innerHeight,m*H/(2*innerWidth),_*H/(2*innerHeight)),o.fov=y+(34-y)*q,o.position.set(0,S+(1.92-S)*q+N,d+(4.5-d)*q),o.lookAt(0,.98+.24*q+N,0),o.updateProjectionMatrix(),z>=1100&&n.inert&&(n.inert=!1,document.activeElement===document.body&&Fe("mine").focus({preventScroll:!0}))}Fe("mine").onclick=()=>{document.body.classList.add("sipping"),Fe("choices").hidden=!0,i.textContent="长按吸管，喝一口",Fe("drink").click()};function R(){if(c.active)return c.empty();i.textContent="喝完啦",Fe("reset").focus({preventScroll:!0})}return window.addEventListener("resize",k),{open:M,close:w,fit:k,frame:T,emptied:R,photoFade:s,picker:c,async receive(E){s.value=1,n.inert=!1,await Promise.all([x,c.receive(E),Promise.race([P,new Promise(z=>setTimeout(z,2e3))])])},get packing(){return c.active}}}function es(){const e=matchMedia("(max-width:600px), (max-width:840px) and (orientation:portrait), (pointer:coarse) and (max-height:520px) and (orientation:landscape)"),o=[["茶底",["tea","tea-ice"]],["奶",["milk"]],["水果",["fruit"]],["小料",["pearls","jelly","taro"]],["奶盖",["foam"]]],t=document.querySelector("main"),a=t.querySelector(".machine"),n=t.querySelector(".dock"),i=n.querySelector(".stage-bottom"),r=i.querySelector("#choose-lid"),s=document.createElement("div");s.className="categories",s.setAttribute("role","group"),s.setAttribute("aria-label","食材分类");const l=t.querySelectorAll(".panel"),c=t.querySelectorAll(".shelf");function g(){var h;(h=t.querySelector(".show-name"))==null||h.classList.remove("show-name")}function v(h){var b;h.button===0&&(g(),(b=h.target.closest(".material:enabled"))==null||b.classList.add("show-name"))}for(const[h,b]of o){const m=document.createElement("button");m.type="button",m.textContent=h,m.onclick=()=>{g();for(const _ of s.querySelectorAll(":scope > button"))_.setAttribute("aria-pressed",_===m);for(const _ of c)_.hidden=!b.includes(_.dataset.shelf);for(const _ of l)_.hidden=!_.querySelector(".shelf:not([hidden])"),_.classList.toggle("scrollable",!_.hidden&&h==="小料"),_.scrollTop=0},s.append(m)}function p(){const h=e.matches;if(document.documentElement.classList.toggle("mobile",h),r.classList.toggle("key",!h),r.classList.toggle("main",!h),h)a.after(n),n.prepend(s),s.append(i),t.addEventListener("pointerdown",v),document.querySelector("#reset").addEventListener("click",g),(s.querySelector("[aria-pressed=true]")??s.firstElementChild).click();else{t.removeEventListener("pointerdown",v),document.querySelector("#reset").removeEventListener("click",g),g(),n.prepend(i),s.remove(),a.append(n);for(const b of c)b.hidden=!1;for(const b of l)b.hidden=!1,b.classList.remove("scrollable")}}return e.matches&&p(),e.addEventListener?e.addEventListener("change",p):e.addListener(p),e}const ts=2.6;function os(){let e=0,o=0,t=0,a=0,n=0,i=0;function r(){e=o=t=a=0,n=i=0}function s(l,c,g){if(!c.base||!c.milk)r();else if(g>0)t&&n<.01&&(o=0),o+=l,e=e*Math.exp(-l/1.25)+g,n=Math.min(1,e/32,n+g/32),i=n,t=0,a=e;else if(e>0){o+=l,t+=l;const p=Math.min(1,t/ts),h=1-p*p*(3-2*p);e=a*h,n=i*h,(e<=0||p===1)&&r()}const v=c.drink;return{age:o,amount:n*Math.min(1,c.base/60),ratio:v?(c.milk-e)/(v-e):0}}return{update:s,reset:r,get pending(){return e}}}const en=[["tea-black","红茶","#7c3a12",["#c99466","#bc8550","#d6aa86"]],["tea-jasmine-green","茉莉绿茶","#b7ad45",["#dad29c","#cfbd7d","#e5dfb8"]],["tea-oolong","乌龙茶","#b5671a",["#dab07a","#cc9d5e","#e4c296"]],["tea-puer","普洱茶","#552312",["#ad7758","#9e6741","#c18e74"]],["tea-matcha","抹茶","#537326",["#a7bb72","#9aad59","#b9cc8e"]]].map(([e,o,t,a])=>({id:e,name:o,kind:"tea",vessel:"pitcher",color:new G(t),midpoints:a.map(n=>new G(n))})),At=[["milk-fresh","鲜牛奶","#f0e8da"],["milk-oat","燕麦奶","#e3cdab"],["milk-coconut","椰奶","#f8f7f1"]].map(([e,o,t])=>({id:e,name:o,kind:"milk",vessel:"bottle",color:new G(t)})),oa=Qe.filter(e=>e.juice).map(({id:e,name:o,juice:t})=>{const a=new G(t);return{id:e+"-juice",name:o+"果汁",kind:"juice",vessel:"bowl",color:a,midpoints:At.map(n=>a.clone().lerp(n.color,.5))}}),_n=[...en,...oa],uo=[...en,...At,...oa];function ns(e){const o=ri(e),t=os(),a=new Map,n=new Float64Array(At.length),i=new G,r=new G,s=new G,l=new G,c=new G,g=new G;let v;function p(_){return a.get(_)??0}function h(_){i.setRGB(0,0,0),r.setRGB(0,0,0),c.setRGB(0,0,0),s.setRGB(0,0,0);const u=o.milk-t.pending;for(const L of _n)p(L)&&i.add(g.copy(L.color).multiplyScalar(p(L)/o.base));At.forEach((L,f)=>{if(!p(L)||(t.pending&&c.add(g.copy(L.color).multiplyScalar(n[f]/t.pending)),u<=0))return;const S=(p(L)-n[f])/u;r.add(g.copy(L.color).multiplyScalar(S));for(const d of _n)p(d)&&s.add(g.copy(d.midpoints[f]).multiplyScalar(S*p(d)/o.base))}),_<=.5?l.copy(i).lerp(s,_*2):l.copy(s).lerp(r,(_-.5)*2)}function b(_,u=null,L=0){const f=u?o.add(u.kind,L):0;f&&a.set(u,p(u)+f);const S=(u==null?void 0:u.kind)==="milk"?f:0,d=t.pending;if(!f&&!d&&v)return v;const y=t.update(_,o,S),x=d?(t.pending-S)/d:0;return At.forEach((P,k)=>{n[k]=t.pending?n[k]*x+(u===P?S:0):0}),h(y.ratio),v={color:l,cloudColor:c,haze:y},v}function m(){a.clear(),n.fill(0),t.reset(),o.reset(),v=null}return{state:o,volume:p,update:b,reset:m}}const Ze=32.5,as=160,ze=4,rs=104,is=390,ss=.17,Dt=1,Be=e=>Math.min(1,Math.max(0,e)),pt=e=>Be(e)**2*(3-2*Be(e));function ls(e,o,t){const a=r=>.28*Be(r/t)+.72*Be(r/t)**2,n=a(e),i=a(e-o);return{head:n,tail:i,visible:n>i,contact:pt((e-t)/.105)*(1-pt((e-o-t)/.32))}}function cs(e,o){const t=[];let a=[],n=null,i=0;const r=C=>e.total-C.below-C.ml;function s(C){t.splice(t.indexOf(C),1),a.push(...C.parts)}const l=()=>t.find(C=>!C.floor);function c(C){const M=t.at(-1),w=M&&r(M)<Dt;if(w&&(M.parts.at(-1).item===C||t.length===ze))return M;t.length===ze&&s(l());const T=e.total<Dt,R={parts:[],below:e.total,ml:0,floor:T,onJam:!!w,seated:T||!!w&&M.seated,rest:0,settled:0,settledFrom:0,covered:0,strength:1};return t.push(R),R}function g(C){if(!(C>0))return;const M=n.layer??(n.layer=c(n.item)),w=e.add("jam",C);let T=M.parts.find(R=>R.item===n.item);T||M.parts.push(T={item:n.item,ml:0}),T.ml+=w,M.ml+=w,i+=w,M.rest=0,M.settledFrom=M.settled}const v=()=>Math.min(as-i,e.limit-e.total),p=()=>v()<1e-6,h=()=>Be((n.t-n.flight)/Math.max(1e-6,n.stop))*n.stop;function b(){n&&(_(),g((n.stop-n.landed)*Ze),n=null)}function m(C){return C!=null&&C.jam?(n==null?void 0:n.item)===C&&n.t<n.stop+n.flight?v()/Ze<=n.stop-n.landed?!1:(n.stop=n.landed+v()/Ze,n.pressing=!0,!0):(b(),p()?!1:(n={item:C,t:0,stop:v()/Ze,landed:0,layer:null,pressing:!0,flight:e.total<Dt?.31:.205},!0)):!1}function _(){n!=null&&n.pressing&&(n.pressing=!1,n.stop=Math.min(n.stop,Math.max(ss,n.t)))}function u(C){if(!(C>0))return;for(const w of t){w.rest+=C;const T=Math.sqrt(Be((w.ml/Ze-.15)/3.05));w.settled=w.settledFrom+(T-w.settledFrom)*pt(w.rest/.95),r(w)>=Dt&&(w.covered+=C)}if(t.length===ze&&r(t.at(-1))>=Dt){const w=l();w.strength-=C,w.strength<=0&&s(w)}if(!n)return;n.t+=C;const M=h();g((M-n.landed)*Ze),n.landed=M,n.t>=n.stop&&(n.pressing=!1),n.t>n.stop+n.flight+.33&&(n=null)}function L(){t.length=0,a=[],n=null,i=0}const f=C=>o.floor+Qo(C,o);function S(C,M=1){const w=Be(C.ml/rs),T=Be((C.ml/Ze-.15)/3.05),R=Math.max(0,r(C)),E=f(C.below*M),z=f((C.below+C.ml)*M);return{top:z,depth:z-E,progress:w,streaks:(.8*T+.2*C.settled)*(C.onJam?.5:1),swirls:Math.sqrt(w)*pt(R/120)*(.82+.18*pt((C.covered-1.1)/2.25)),wet:Be(R/is),strength:Be(C.strength)*(C.seated?1:1-.08*pt(R/200))}}function d(){const C=a.map(M=>({...M}));for(const M of t){if(M.seated&&M.strength===1)continue;const w=1-Be(M.strength)*(1-.22*pt(r(M)/200));if(w>0)for(const{item:T,ml:R}of M.parts)C.push({item:T,ml:R*w})}return C}const y=()=>[...a,...t.flatMap(C=>C.parts)];function x(){const C=t[0];return C!=null&&C.floor&&C.parts.every(M=>M.item.id==="mango")?C:null}function P(){const C=w=>w.map(T=>({id:T.item.id,ml:T.ml})),M=new Map;for(const{item:w,ml:T}of a)M.set(w,(M.get(w)||0)+T);return{blended:C([...M].map(([w,T])=>({item:w,ml:T}))),layers:t.map(w=>({below:w.below,parts:C(w.parts)}))}}function k(C,M){L();function w(T){return T.map(({id:R,ml:E})=>{const z=M.find(N=>N.id===R),q=e.add("jam",E);return i+=q,{item:z,ml:q}})}a=w(C.blended);for(const T of C.layers){const R=w(T.parts),E=T.below,z=R.reduce((X,J)=>X+J.ml,0),q=t[t.length-1],N=E<1,H=!!q&&E-q.below-q.ml<1;t.push({parts:R,ml:z,below:E,floor:N,onJam:H,seated:N||H&&q.seated,rest:1,settled:0,settledFrom:0,covered:3,strength:1})}}return{snapshot:P,restore:k,mangoBase:x,layers:t,begin:m,release:_,flush:b,step:u,reset:L,shape:S,dissolved:d,all:y,above:r,get total(){return i},get full(){return p()},get drink(){return e.drink},get pouring(){return n!=null&&n.pressing?n.item:null},get stream(){return n?{item:n.item,...ls(n.t,n.stop,n.flight)}:null}}}function us({pipeline:e,liquid:o,isReady:t,onStart:a}){const n=cs(o,e.liquidCup),i=new Map,r=_o("./sounds/foam-v34.mp3");r.preload="auto",r.loop=!0;let s=null,l=0;function c(){s&&(r.pause(),i.get(s.item).classList.remove("pouring"),s=null,n.release())}function g(S,d){if(!t()||s||(a(),!n.begin(S)))return;const y=i.get(S);d!==void 0&&y.setPointerCapture(d),s={item:S,pointerId:d},y.classList.add("pouring"),r.error&&r.load(),r.play().catch(x=>{x.name!=="AbortError"&&console.warn("果酱音效播放失败",x)})}for(const S of Qe){if(!S.jam)continue;const d=Lo({name:S.name+"果酱",vessel:"bowl",photo:"jam-"+S.id});d.dataset.jam=S.id,i.set(S,d),no(S.id+"-jam",d),d.addEventListener("pointerdown",y=>{y.button===0&&(y.preventDefault(),g(S,y.pointerId))});for(const y of["pointerup","pointercancel","lostpointercapture"])d.addEventListener(y,x=>{s&&s.pointerId===x.pointerId&&c()});d.addEventListener("contextmenu",y=>y.preventDefault()),d.addEventListener("keydown",y=>{[" ","Enter"].includes(y.key)&&(y.preventDefault(),y.repeat||g(S))}),d.addEventListener("keyup",y=>{(s==null?void 0:s.item)===S&&[" ","Enter"].includes(y.key)&&c()}),d.addEventListener("blur",()=>{(s==null?void 0:s.item)===S&&c()})}window.addEventListener("blur",c),window.addEventListener("pagehide",c),document.addEventListener("visibilitychange",()=>{document.hidden&&c()});const v=new G,p=new G,h=new G,b=new G("#ffdb54");function m(S,d=0){const{look:y}=f,x=n.dissolved(),P=n.all();if(v.copy(S.color),!o.drink)P.length&&y.mix(P,1,v).multiplyScalar(.6);else if(x.length){const C=x.reduce((M,w)=>M+w.ml,0);v.lerp(y.mix(x,2,h),Math.min(.5,1.8*C/(C+o.drink)))}const k=n.mangoBase();return k&&e.finish&&(!o.drink&&n.layers.length===1&&v.set("#ffad0a"),d&&v.lerp(b,.54*Math.min(1,k.ml/104)*d/o.drink)),p.copy(v),P.length&&p.lerp(y.mix(P,2,h),Math.min(.8,1.9*n.total/o.total)),{...S,color:v}}function _(S){l+=S,n.step(S),s&&!n.pouring&&c();const d=n.full;for(const[y,x]of i)x.disabled!==d&&(x.disabled=d),x.classList.toggle("added",n.all().some(P=>P.item===y))}function u(S,d){var x;const y=e.finish&&n.mangoBase();(x=e.finish)==null||x.puree(y?n.shape(y,d).top:0,S),e.jam.update(n,{remaining:d,level:S,time:l,opaqueBase:!!y})}function L(){c(),r.currentTime=0,n.reset()}const f={snapshot:n.snapshot,restore:S=>n.restore(S,Qe),look:e.jam,step:_,draw:u,dress:m,reset:L,stop:c,color:p,clear(){c(),n.flush()},ingredients:()=>n.all().map(S=>S.item.id),get support(){const S=n.mangoBase();return S?n.shape(S).top:0},get total(){return n.total},get active(){return s==null?void 0:s.item}};return f}function fs({pipeline:e,isReady:o,mobile:t}){const a=e.liquidCup;let n=!1;const i=ns({...a,get jamReserve(){return!n&&(t!=null&&t.matches)?Ze:0}}),r=en.find(f=>f.id==="tea-matcha"),s=At.find(f=>f.id==="milk-coconut"),{state:l}=i;let c=null,g=0,v;const p=[],h=_o("./sounds/pour-v31.mp3");h.preload="auto",h.loop=!0;const b=us({pipeline:e,liquid:l,isReady:o,onStart:m});function m(){c&&(h.pause(),c.button.classList.remove("pouring"),c=null)}function _(f,S,d){!o()||c||(b.clear(),!l.drinkFull&&(d!==void 0&&S.setPointerCapture(d),c={item:f,button:S,pointerId:d},S.classList.add("pouring"),h.error&&h.load(),h.play().catch(y=>{y.name!=="AbortError"&&console.warn("倒入音效播放失败",y)})))}for(const f of uo){const S=Lo({name:f.name,photo:f.id,verb:"倒入",vessel:f.vessel});S.dataset.pour=f.id,no(f.id,S),p.push(S),S.addEventListener("pointerdown",d=>{d.button===0&&(d.preventDefault(),_(f,S,d.pointerId))});for(const d of["pointerup","pointercancel","lostpointercapture"])S.addEventListener(d,y=>{(c==null?void 0:c.pointerId)===y.pointerId&&m()});S.addEventListener("contextmenu",d=>d.preventDefault()),S.addEventListener("keydown",d=>{[" ","Enter"].includes(d.key)&&(d.preventDefault(),d.repeat||_(f,S))});for(const d of["keyup","blur"])S.addEventListener(d,y=>{(c==null?void 0:c.button)===S&&c.pointerId===void 0&&(d==="blur"||[" ","Enter"].includes(y.key))&&m()})}window.addEventListener("blur",m),window.addEventListener("pagehide",m),document.addEventListener("visibilitychange",()=>{document.hidden&&m()});function u(f,S,d){var k;d||b.step(f);const y=c==null?void 0:c.item;v=b.dress(i.update(f,y,92*f),i.volume(s)),g=y?1:Math.max(0,g-f*.75);const x=d?d.level(l.total,a):l.height+a.floor,P=Math.min(1,l.milk/55,i.volume(r)/55);return(k=e.finish)==null||k.update(P*i.volume(r)/Math.max(1,l.base),x),e.updateLiquid({levelCm:x,appearance:v,flow:y,time:S*.001,agitation:g},f),b.draw(x,(d==null?void 0:d.remaining)??1),y&&(c.button.classList.add("added"),l.drinkFull&&m()),x}function L(){m(),h.currentTime=0,i.reset(),b.reset();for(const f of p)f.classList.remove("added");g=0,u(0,0)}return L(),{finish:e.finish,state:l,update:u,reset:L,jam:b,color:b.color,snapshot(){return{volumes:uo.filter(f=>i.volume(f)>0).map(f=>[f.id,i.volume(f)]),jam:b.snapshot()}},restore(f){L(),n=!0;try{b.restore(f.jam);for(const{id:S,ml:d}of f.volumes)i.update(0,uo.find(y=>y.id===S),d);i.update(4),u(0,0)}finally{n=!1}},ingredients(){return[...uo.filter(f=>i.volume(f)>0).map(f=>f.id),...b.ingredients()]},stop(){m(),b.clear()},get active(){return(c==null?void 0:c.item)??(b.active&&{name:b.active.name+"果酱"})}}}/*! Boba Bar — Copyright (c) 2026 Techartist. MIT License.
 * Upstream a4bbb89dacb9a2ce4942df1815faadce17ca74a2.
 * Full license: /licenses/boba-bar-MIT.txt and THIRD_PARTY_NOTICES.md. */const ds=1,hs=[[.59719,.35458,.04823],[.076,.90834,.01566],[.0284,.13383,.83777]],ps=[[1.60475,-.53108,-.07367],[-.10208,1.10813,-.00605],[-.00327,-.07276,1.07602]],na=e=>{const[o,t,a]=e[0],[n,i,r]=e[1],[s,l,c]=e[2],g=i*c-r*l,v=-(n*c-r*s),p=n*l-i*s,h=o*g+t*v+a*p;return[[g/h,-(t*c-a*l)/h,(t*r-a*i)/h],[v/h,(o*c-a*s)/h,-(o*r-a*n)/h],[p/h,-(o*l-t*s)/h,(o*i-t*n)/h]]},ms=na(hs),vs=na(ps),Ln=(e,o)=>[0,1,2].map(t=>e[t][0]*o[0]+e[t][1]*o[1]+e[t][2]*o[2]);function gs(e){e=Math.min(Math.max(e,0),.985);const o=1-.983729*e,t=.0245786-.432951*e,a=-90537e-9-.238081*e;return(-t+Math.sqrt(t*t-4*o*a))/(2*o)}const fo=new G;function qe(e,o=new G){fo.set(e);const t=[Math.min(fo.r,.97),Math.min(fo.g,.97),Math.min(fo.b,.97)],a=Ln(vs,t).map(gs),n=Ln(ms,a).map(i=>Math.max(i,0)*.6/ds);return o.setRGB(n[0],n[1],n[2],Ea)}/*! Boba Bar — Copyright (c) 2026 Techartist. MIT License.
 * Upstream a4bbb89dacb9a2ce4942df1815faadce17ca74a2.
 * Full license: /licenses/boba-bar-MIT.txt and THIRD_PARTY_NOTICES.md. */const me=128;function bs(){const e=[],o=[],t=[];for(let l=0;l<=40;l++)for(let c=0;c<=me;c++){const g=c/me*Math.PI*2;e.push(0,0,0),o.push(g,l/40,0)}for(let l=0;l<40;l++)for(let c=0;c<me;c++){const g=l*(me+1)+c,v=g+1,p=g+me+1,h=p+1;t.push(g,h,v,g,p,h)}const n=e.length/3,i=10;e.push(0,0,0),o.push(0,0,1);for(let l=1;l<=i;l++)for(let c=0;c<=me;c++)e.push(0,0,0),o.push(c/me*Math.PI*2,0,1+l/i);for(let l=0;l<me;l++)t.push(n,n+1+l,n+1+l+1);for(let l=1;l<i;l++)for(let c=0;c<me;c++){const g=n+1+(l-1)*(me+1)+c,v=g+1,p=g+me+1,h=p+1;t.push(g,h,v,g,p,h)}const r=40*(me+1);for(let l=1;l<me-1;l++)t.push(r,r+l+1,r+l);const s=new gt;return s.setAttribute("position",new Ee(e,3)),s.setAttribute("aP",new Ee(o,3)),s.setIndex(t),s.boundingSphere=new Wo(new Z(0,.8,0),1.2),s}function ys(e=28){const o=[],t=[],a=[];o.push(0,0,0),t.push(0,0,0);for(let i=1;i<=e;i++)for(let r=0;r<=me;r++)o.push(0,0,0),t.push(r/me*Math.PI*2,Math.pow(i/e,.8),0);for(let i=0;i<me;i++)a.push(0,1+i+1,1+i);for(let i=1;i<e;i++)for(let r=0;r<me;r++){const s=1+(i-1)*(me+1)+r,l=s+1,c=s+me+1,g=c+1;a.push(s,g,c,s,l,g)}const n=new gt;return n.setAttribute("position",new Ee(o,3)),n.setAttribute("aP",new Ee(t,3)),n.setIndex(a),n.boundingSphere=new Wo(new Z(0,.8,0),1.2),n}const ws=`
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
  }`,xs=`
  ${Ge}
  ${ao}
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
  }`,Ms=`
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
  }`,_s=`
  ${Ge}
  ${ao}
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
  }`,Ls=`
  ${Ge}
  ${ao}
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
  }`,Ss=`
  varying vec3 vLocal;
  void main(){ vLocal = position; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }`,ks=`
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
  }`,Ps=`
  ${Ge}
  ${ao}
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
  }`;function Cs(e){const o=e.local,t=new je;o.add(t),Q.uLqR0.value=Kt,Q.uLqK.value=Gt,Q.uLqBottom.value=O.floorIn+.002,Q.uLqLevel.value=Q.uLqBottom.value;const a=new $(bs(),new Ie({uniforms:Q,vertexShader:ws,fragmentShader:xs,side:Wt}));a.frustumCulled=!1,t.add(a);const n=Array.from({length:8},()=>new Rt(0,0,-10,0)),i={...Q,uRip:{value:n},uPourHit:{value:new Rt(0,0,0,.06)}},r=new $(ys(),new Ie({uniforms:i,vertexShader:Ms,fragmentShader:_s}));r.frustumCulled=!1,t.add(r);let s=0;const l={...Q,uSyrupProg:{value:0},uSyrupAmt:{value:0},uSyrupTop:{value:O.H-.12},uThin:{value:new G},uThick:{value:new G}},c=[];for(let E=O.floorIn+.004;E<=O.H-.05;E+=.02)c.push(new te(St(E)-.0018,E));const g=new Ke(c.reverse(),160,Math.PI,Math.PI*2),v=new $(g,new Ie({uniforms:l,vertexShader:Ss,fragmentShader:Ls,side:Jt}));v.visible=!1,t.add(v);const p={uFoamBase:{value:1.3},uFoamProg:{value:0},uFoamThick:{value:.2},uLqR0:Q.uLqR0,uLqK:Q.uLqK,uT:Q.uTime},h=(()=>{const N=[],H=[],X=[];for(let oe=0;oe<=46;oe++)for(let ne=0;ne<=128;ne++){const ge=Math.min(1,oe/40),Ve=oe>40?(oe-40)/6:0;N.push(ge,ne/128*Math.PI*2,Ve),H.push(0,0,0)}for(let oe=0;oe<46;oe++)for(let ne=0;ne<128;ne++){const ge=oe*129+ne,Ve=ge+1,fe=ge+128+1,Te=fe+1;X.push(ge,Te,fe,ge,Ve,Te)}const J=new gt;return J.setAttribute("position",new Ee(H,3)),J.setAttribute("aP",new Ee(N,3)),J.setAttribute("normal",new Ee(new Float32Array(H.length),3)),J.setIndex(X),J.boundingSphere=new Wo(new Z(0,1.3,0),.8),J})(),b=new Pe({color:qe("#e9d9b9"),roughness:.55,sheen:.5,sheenColor:new G("#fff4dc"),sheenRoughness:.5,clearcoat:.1,clearcoatRoughness:.4,envMapIntensity:.7});b.onBeforeCompile=E=>{Object.assign(E.uniforms,p),E.vertexShader=E.vertexShader.replace("#include <common>",`#include <common>
        attribute vec3 aP;
        uniform float uFoamBase, uFoamProg, uFoamThick, uLqR0, uLqK, uT;
        varying vec3 vFoamP;
        ${Ge}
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
        if (aP.z > 0.0) objectNormal = normalize(vec3(fp.x, 0.0, fp.z));`).replace("#include <begin_vertex>","vec3 transformed = fp; vFoamP = fp;"),E.fragmentShader=E.fragmentShader.replace("#include <common>",`#include <common>
varying vec3 vFoamP;
uniform float uT;
${Ge}`).replace("#include <normal_fragment_maps>",`#include <normal_fragment_maps>
        {
          vec3 q = vFoamP * 70.0;
          float n1 = bb_snoise(q) + 0.5 * bb_snoise(q * 2.7), n2 = bb_snoise(q + 17.0) + 0.5 * bb_snoise(q * 2.7 + 9.0);
          normal = normalize(normal + vec3(n1, n2 * 0.5, n2) * 0.32);
        }`).replace("#include <color_fragment>",`#include <color_fragment>
        diffuseColor.rgb *= 0.9 + 0.1 * bb_snoise(vFoamP * 140.0) + 0.06 * bb_snoise(vFoamP * 22.0);`)},b.customProgramCacheKey=()=>"bbFoam";const m=new $(h,b);m.frustumCulled=!1,m.visible=!1,t.add(m);const _={...Q,uA:{value:new Z},uB:{value:new Z},uRad:{value:.03},uHead:{value:0},uTail:{value:1},uCol:{value:new G},uTime2:{value:0}},u=new eo(1,1,1,28,80,!0).translate(0,.5,0),L=new $(u,new Ie({uniforms:_,vertexShader:ks,fragmentShader:Ps}));L.frustumCulled=!1,L.visible=!1;const f=40,S=We(new Pe({color:16777215,roughness:.12,clearcoat:1,clearcoatRoughness:.05}),{key:"splash"}),d=new Xt(new Uo(1,12,8),S,f);d.frustumCulled=!1,d.count=0;const y=Array.from({length:f},()=>({p:new Z,v:new Z,life:0,r:0}));let x=0;const P=new Zt,k=new po,C=new Z,M={level:Q.uLqBottom.value,pour:null,foamOn:!1},w=new Z,T=new Z;return{group:t,wall:a,top:r,syrup:v,foam:m,stream:L,splash:d,SY:l,FO:p,TU:i,state:M,get bottom(){return Q.uLqBottom.value},addRipple(E,z,q=1){n[s].set(E,z,Q.uTime.value,q),s=(s+1)%8},emitSplash(E,z,q=6,N=1){for(let H=0;H<q;H++){const X=y[x];x=(x+1)%f,X.p.copy(E);const J=Math.random()*Math.PI*2,oe=(.35+Math.random()*.6)*N;X.v.set(Math.cos(J)*oe*.6,(1.1+Math.random()*1.1)*N,Math.sin(J)*oe*.6),X.life=.35+Math.random()*.4,X.r=.006+Math.random()*.012}S.color.copy(z)},setStream({on:E,x:z=.12,z:q=.04,color:N,radius:H=.03}){N&&_.uCol.value.copy(N),_.uRad.value=H,M.pour=M.pour||{x:z,z:q},M.pour.x=z,M.pour.z=q,L.visible=E},streamUniforms:_,update(E,z){Q.uLqOn.value=M.level>Q.uLqBottom.value+.012?1:0,Q.uLqLevel.value=M.level,a.visible=r.visible=Q.uLqOn.value>.5,_.uTime2.value+=E;let q=0;for(const N of y){if(N.life<=0)continue;N.life-=E,N.v.y-=9*E,N.p.addScaledVector(N.v,E);const H=Math.max(0,Math.min(1,N.life*5));C.setScalar(N.r*H),P.compose(N.p,k,C),d.setMatrixAt(q++,P)}d.count=q,d.instanceMatrix.needsUpdate=!0,L.visible&&M.pour?(w.set(M.pour.x,0,M.pour.z),T.copy(w).applyMatrix4(Q.uLqInv.value),i.uPourHit.value.set(T.x,T.z,Math.min(1,_.uRad.value*30),.07)):i.uPourHit.value.z=Math.max(0,i.uPourHit.value.z-E*3)}}}class Es extends Qt{constructor(){super(),this.name="RoomEnvironment";const o=new qn;o.deleteAttribute("uv");const t=new nt({side:Wt}),a=new nt,n=new Ta(16777215,900,28,2);n.position.set(.418,16.199,.3),this.add(n);const i=new $(o,t);i.position.set(-.757,13.219,.717),i.scale.set(31.713,28.305,28.591),this.add(i);const r=new Xt(o,a,6),s=new Aa;s.position.set(-10.906,2.009,1.846),s.rotation.set(0,-.195,0),s.scale.set(2.328,7.905,4.651),s.updateMatrix(),r.setMatrixAt(0,s.matrix),s.position.set(-5.607,-.754,-.758),s.rotation.set(0,.994,0),s.scale.set(1.97,1.534,3.955),s.updateMatrix(),r.setMatrixAt(1,s.matrix),s.position.set(6.167,.857,7.803),s.rotation.set(0,.561,0),s.scale.set(3.927,6.285,3.687),s.updateMatrix(),r.setMatrixAt(2,s.matrix),s.position.set(-2.017,.018,6.124),s.rotation.set(0,.333,0),s.scale.set(2.002,4.566,2.064),s.updateMatrix(),r.setMatrixAt(3,s.matrix),s.position.set(2.291,-.756,-2.621),s.rotation.set(0,-.286,0),s.scale.set(1.546,1.552,1.496),s.updateMatrix(),r.setMatrixAt(4,s.matrix),s.position.set(-2.193,-.369,-5.547),s.rotation.set(0,.516,0),s.scale.set(3.875,3.487,2.986),s.updateMatrix(),r.setMatrixAt(5,s.matrix),this.add(r);const l=new $(o,Mt(50));l.position.set(-16.116,14.37,8.208),l.scale.set(.1,2.428,2.739),this.add(l);const c=new $(o,Mt(50));c.position.set(-16.109,18.021,-8.207),c.scale.set(.1,2.425,2.751),this.add(c);const g=new $(o,Mt(17));g.position.set(14.904,12.198,-1.832),g.scale.set(.15,4.265,6.331),this.add(g);const v=new $(o,Mt(43));v.position.set(-.462,8.89,14.52),v.scale.set(4.38,5.441,.088),this.add(v);const p=new $(o,Mt(20));p.position.set(3.235,11.486,-12.541),p.scale.set(2.5,2,.1),this.add(p);const h=new $(o,Mt(100));h.position.set(0,20,0),h.scale.set(1,.1,1),this.add(h)}dispose(){const o=new Set;this.traverse(t=>{t.isMesh&&(o.add(t.geometry),o.add(t.material))});for(const t of o)t.dispose()}}function Mt(e){return new Ra({color:0,emissive:16777215,emissiveIntensity:e})}/*! Boba Bar — Copyright (c) 2026 Techartist. MIT License.
 * Upstream a4bbb89dacb9a2ce4942df1815faadce17ca74a2.
 * Full license: /licenses/boba-bar-MIT.txt and THIRD_PARTY_NOTICES.md. */const Sn=`
float bbDither(vec2 p){ return fract(sin(dot(p, vec2(12.9898, 78.233))) * 43758.5453) - 0.5; }
`;function kn(e,o){var d;const t=new Dn(e),a=new Es,n=y=>{const x=new $t({color:16777215});return x.color.setScalar(y),x},i=new qn,r=(y,x,P,k,C,M,w)=>{const T=new $(i,n(M));T.position.set(y,x,P),T.scale.set(k,C,.1),T.rotation.y=w,a.add(T)};r(-9.5,9,8.5,1.8,16,30,Math.atan2(9.5,-8.5)),r(10.5,9.5,-2.5,1.2,15,24,Math.atan2(-10.5,2.5)),r(6.5,8,11.5,.9,12,14,Math.atan2(-6.5,-11.5));const s=t.fromScene(a,.025).texture;o.environment=s,o.environmentIntensity=.75,o.environmentRotation=new zn(0,.35,0),(d=a.dispose)==null||d.call(a);const l=new mo(16774378,1.7);l.position.set(-2.6,4.2,3.4),o.add(l);const c=new mo(16777215,1.1);c.position.set(3,3.2,-3.4),o.add(c);const g=new jn(16777215,15915208,.35);o.add(g);const v={uTop:{value:new G},uHorizon:{value:new G},uFloorNear:{value:new G},uCup:{value:new Z},uLift:{value:0},uBaseR:{value:.3},uShadowDir:{value:new te(.55,-.83).normalize()},uShadowLen:{value:1.25},uShadowAmt:{value:1},uCaustic:{value:new G(1,.8,.6)},uCausticAmt:{value:0}},p=new $(new Uo(60,48,24),new Ie({side:Wt,depthWrite:!1,uniforms:v,vertexShader:`
        varying vec3 vDir;
        void main(){ vDir = normalize(position); gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }`,fragmentShader:`
        uniform vec3 uTop, uHorizon, uFloorNear;
        varying vec3 vDir;
        ${Sn}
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
        }`}));p.renderOrder=-10,o.add(p);const h=new $(new oo(60,96).rotateX(-Math.PI/2),new Ie({uniforms:v,vertexShader:`
        varying vec3 vW;
        void main(){ vec4 w = modelMatrix * vec4(position, 1.0); vW = w.xyz; gl_Position = projectionMatrix * viewMatrix * w; }`,fragmentShader:`
        uniform vec3 uTop, uHorizon, uFloorNear, uCup, uCaustic;
        uniform float uLift, uBaseR, uShadowLen, uShadowAmt, uCausticAmt;
        uniform vec2 uShadowDir;
        varying vec3 vW;
        ${Sn}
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
        }`}));h.renderOrder=-9,o.add(h);const b={top:new G("#f7e3d2"),hor:new G("#f0cfb5"),near:new G("#f8dcc7")},m={top:new G,hor:new G,near:new G},_={top:new G,hor:new G,near:new G};let u=1,L=1;const f=(y,x)=>{const P=new G(y),k={};P.getHSL(k),x.hor.copy(P),x.top.setHSL(k.h,Math.min(1,k.s*1.12+.04),k.l*.86),x.near.copy(P).lerp(new G("#ffffff"),.16)},S=()=>{qe(b.top,v.uTop.value),qe(b.hor,v.uHorizon.value),qe(b.near,v.uFloorNear.value)};return f("#f6d5bd",b),S(),{uniforms:v,envTex:s,setBackdrop(y,x=1.2){m.top.copy(b.top),m.hor.copy(b.hor),m.near.copy(b.near),f(y,_),u=0,L=Math.max(.001,x)},update(y){if(u<1){u=Math.min(1,u+y/L);const x=u*u*(3-2*u);b.top.copy(m.top).lerp(_.top,x),b.hor.copy(m.hor).lerp(_.hor,x),b.near.copy(m.near).lerp(_.near,x),S()}},currentHorizon:()=>b.hor}}function Ts(e,o){const t=lr();t.attenuationDistance*=o;const a=new Qt;cr(e,a),t.envMap=a.environment;const n=a.children.find(s=>s.isHemisphereLight),i=a.children.filter(s=>s.isDirectionalLight),r=t.onBeforeCompile;return t.onBeforeCompile=s=>{r(s),s.uniforms.pearlDirections={value:i.map(l=>l.position.clone().normalize())},s.uniforms.pearlLightColors={value:i.map(l=>l.color.clone().multiplyScalar(l.intensity))},s.uniforms.pearlSky={value:n.color.clone().multiplyScalar(n.intensity)},s.uniforms.pearlGround={value:n.groundColor.clone().multiplyScalar(n.intensity)},s.fragmentShader=s.fragmentShader.replace("#include <common>",`#include <common>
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
      `)},t}function As(e){const o=e.material,t=o.onBeforeCompile,a=o.customProgramCacheKey(),n=In.transmission_pars_fragment.replace("return textureBicubic( transmissionSamplerMap, fragCoord.xy, lod );","return textureLod( transmissionSamplerMap, fragCoord.xy, 0.0 );");o.onBeforeCompile=(i,r)=>{t(i,r),i.fragmentShader=i.fragmentShader.replace("#include <transmission_pars_fragment>",n)},o.customProgramCacheKey=()=>a+"-clear",o.needsUpdate=!0}const Rs=.34,zs=9,jo=9,Is=1.5,Ds=`
  attribute float along;
  varying float vAlong; varying vec3 vPos; varying vec3 vN;
  void main(){
    vAlong=along; vPos=position; vN=normal;
    gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);
  }`,js=`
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
  }`,Bs=`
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
  }`;function qs(e){const o=[],t=Rs,a=e-t,n=-1.15+t;o.push([-e,jo,1,0,-2.6],[-e,n,1,0,-1.3]);for(let g=1;g<=16;g++){const v=Math.PI*.5*g/16;o.push([-a-t*Math.cos(v),n-t*Math.sin(v),Math.cos(v),Math.sin(v),-1.3+.6*g/16])}for(const[g,v,p,h,b]of[...o].reverse())o.push([-g,v,-p,h,-b]);const i=[],r=[],s=[],l=[];o.forEach(([g,v,p,h,b],m)=>{for(const _ of[-.02,zs])i.push(g,_,v),r.push(p,0,h),s.push(b);if(m){const _=2*m-2;l.push(_,_+2,_+1,_+1,_+2,_+3)}});const c=new gt;return c.setAttribute("position",new Ee(i,3)),c.setAttribute("normal",new Ee(r,3)),c.setAttribute("along",new Ee(s,1)),c.setIndex(l),c}function Os(){const e=new je,o=i=>new Ke(i.map(([r,s])=>new te(r,s)),96),t=new nt({color:"#cdc7bc",metalness:1,roughness:.24,envMapIntensity:1.15}),a=new nt({color:"#2a2724",metalness:.6,roughness:.6});e.add(new $(o([[.205,1.99],[.205,1.955],[.211,1.948],[.222,1.948],[.228,1.955],[.228,2.02],[.224,2.026],[.224,2.034],[.25,2.042],[.254,2.048],[.254,2.2],[.249,2.208],[.236,2.212],[.236,2.224],[.249,2.228],[.254,2.235],[.254,2.3],[.244,2.315],[.15,2.36],[.135,2.38],[.135,6]]),t));const n=new $(new oo(.206,64).rotateX(Math.PI/2),a);return n.position.y=1.985,e.add(n),e}function Fs(e){e.local.traverse(o=>{if(!o.isMesh)return;const t=o.material,a=t.onBeforeCompile,n=t.customProgramCacheKey();if(!n.startsWith("cupShell"))return;const i=t.blending===Yo;i&&(t.opacity=.3),t.onBeforeCompile=(r,s)=>{a(r,s),r.fragmentShader=i?r.fragmentShader.replace("#include <opaque_fragment>",`
          outgoingLight*=mix(1.,.10,pow(1.-abs(dot(normal,normalize(vViewPosition))),1.4));
          #include <opaque_fragment>`):r.fragmentShader.replace("vec3(0.78, 0.83, 0.88) + vec3(0.03, 0.035, 0.04)","vec3(0.40, 0.385, 0.36)")},t.customProgramCacheKey=()=>n+"-bay",t.needsUpdate=!0})}function Ns(e,o){const t={value:qe("#e6ddcf")},a={value:1},n=new $(new gt,new Ie({side:Jt,uniforms:{uEnamel:t,uHead:a},vertexShader:Ds,fragmentShader:js}));n.renderOrder=-9;const i={value:1},r=new $(new Fo(12,jo+2).rotateX(-Math.PI/2).translate(0,5e-4,jo/2-1),new Ie({uniforms:{uEnamel:t,uSteel:{value:qe("#bdb5a7")},uSlot:{value:qe("#4a443c")},uWide:i,uBaseR:o.uniforms.uBaseR,uShadowDir:o.uniforms.uShadowDir,uShadowLen:o.uniforms.uShadowLen},vertexShader:`varying vec3 vW;
        void main(){vW=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}`,fragmentShader:Bs}));r.renderOrder=-8;const s=Os();e.add(n,r,s);let l=0;return{fit(c){Math.abs(c-i.value)<.005&&n.geometry.index||(i.value=c,n.geometry.dispose(),n.geometry=qs(c))},update(c,g,v=!1){s.visible=!v,n.scale.set(v?4:1,1,v?4:1),r.scale.z=v?3:1,l+=((g?1:0)-l)*(1-Math.exp(-c*6)),s.position.y=l*Is,a.value=1-l}}}const Us=`
  uniform int jamCount;
  uniform vec4 jamShape[${ze}];  // hanging, top, depth, seed
  uniform vec4 jamFlow[${ze}];   // progress, streaks, swirls, wet
  uniform vec4 jamBlend[${ze}];  // gain, fleck, strength, rests on jam
  uniform vec4 jamHits[${ze}];   // where it landed, where it was covered
  uniform vec3 jamDarks[${ze}], jamFruits[${ze}], jamLights[${ze}];
`,Pn=Us+`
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
    for(int i=0;i<${ze};i++){
      if(i>=jamCount)break;
      base=jamLayer(base,p,lid,i);
    }
    return base;
  }
`,Ys=`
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
`;function Ws(e,o,{x:t,z:a}){const n=()=>Array.from({length:ze},()=>new Rt),i=()=>Array.from({length:ze},()=>new G),r={jamCount:{value:0},jamShape:{value:n()},jamFlow:{value:n()},jamBlend:{value:n()},jamHits:{value:n()},jamDarks:{value:i()},jamFruits:{value:i()},jamLights:{value:i()}},s={jamImpact:{value:0},jamHit:{value:new te},jamTime:{value:0}};let l=0;if(e.traverse(({material:u})=>{if(!(u!=null&&u.isShaderMaterial))return;const L=!!u.uniforms.uRip;!L&&u.uniforms!==Q||(l++,u.uniforms={...u.uniforms,...r,...s},u.fragmentShader=u.fragmentShader.replace("void main(){",Pn+`
void main(){`).replace("#include <tonemapping_fragment>",`#include <tonemapping_fragment>
        gl_FragColor.rgb=jamColour(gl_FragColor.rgb,${L?"p,true":"pin,false"});`),L&&(u.vertexShader=`uniform float jamImpact,jamTime; uniform vec2 jamHit;
`+u.vertexShader.replace("vec3 p = vec3(xz.x, y, xz.y);",`
        float d=length(xz-jamHit);
        float mound=.066*exp(-d*d*55.)+.013*sin(d*54.-jamTime*10.)*exp(-d*8.);
        y+=(1.-smoothstep(.72,1.,aP.y))*jamImpact*mound;
        vec3 p=vec3(xz.x,y,xz.y);`)))}),l!==2)throw Error("Liquid surfaces unavailable");const c={...s,head:{value:0},tail:{value:0},level:{value:0},at:{value:new te(t,a)},jamDark:{value:new G},jamFruit:{value:new G},gain:{value:1}},g=new $(new eo(1,1,1,26,96,!0),new Ie({uniforms:c,vertexShader:`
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
    }`,fragmentShader:Ge+`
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
      }`}));g.frustumCulled=!1,g.visible=!1,e.add(g);const v=new Map;function p(u){if(!v.has(u)){const{dark:L,fruit:f,light:S}=u.jam;v.set(u,[L,f,S].map(d=>new G(d)))}return v.get(u)}function h(u,L,f){f.setRGB(0,0,0);const S=u.reduce((d,y)=>d+y.ml,0);for(const{item:d,ml:y}of u){const x=p(d)[L],P=y/S;f.r+=x.r*P,f.g+=x.g*P,f.b+=x.b*P}return f}const b=new Z;function m(u){return b.set(t,u,a).applyMatrix4(o.local.matrixWorld.clone().invert())}const _=new WeakMap;return{mix:h,patch(u,L){Object.assign(u.uniforms,r);const f="vec3 bbLiquidApply(vec3 colIn, vec3 wp){",S=u.fragmentShader.indexOf(f),d=u.fragmentShader.indexOf(`
}
`,S)+3;if(S<0||d<3)throw Error("Liquid function unavailable");u.fragmentShader=(L?`#define JAM_DISPLAY
`:"")+u.fragmentShader.slice(0,S)+f.replace("bbLiquidApply","bbLiquidOnly")+u.fragmentShader.slice(S+f.length,d)+Pn+Ys+u.fragmentShader.slice(d)},update(u,{remaining:L,level:f,time:S,opaqueBase:d=!1}){const{stream:y}=u,x=d?u.layers.slice(1):u.layers;if(r.jamCount.value=x.length,x.forEach((k,C)=>{const M=u.shape(k,L),w=k.parts[0].item.jam;let T=_.get(k);if(!T){const{x:E,z}=m(f);_.set(k,T={at:new Rt(E,z,E,z),covered:!1})}if(!T.covered&&M.wet>0){const{x:E,z}=m(f);T.at.z=E,T.at.w=z,T.covered=!0}r.jamHits.value[C].copy(T.at),r.jamShape.value[C].set(k.floor?0:1,M.top/10,M.depth/10,w.seed),r.jamFlow.value[C].set(M.progress,M.streaks,M.swirls,M.wet);const R=E=>k.parts.reduce((z,q)=>z+q.item.jam[E]*q.ml,0)/k.ml;r.jamBlend.value[C].set(R("gain"),R("fleck"),M.strength,k.onJam?1:0),h(k.parts,0,r.jamDarks.value[C]),h(k.parts,1,r.jamFruits.value[C]),h(k.parts,2,r.jamLights.value[C])}),s.jamTime.value=S,s.jamImpact.value=(y==null?void 0:y.contact)??0,g.visible=!!(y!=null&&y.visible),!y)return;const P=m(f);s.jamHit.value.set(P.x,P.z),c.head.value=y.head,c.tail.value=y.tail,c.level.value=f/10,c.gain.value=y.item.jam.gain,c.jamDark.value.copy(p(y.item)[0]),c.jamFruit.value.copy(p(y.item)[1])}}}function Hs(e,o,{clearRefraction:t=!1,station:a=!1}={}){o.background=null;const n=kn(e,o);n.setBackdrop(a?"#d9cfbf":"#a9d6cf",.001),n.update(1);const i=a?Ns(o,n):null,r=Jr(e,o,{showSleeve:!1});o.add(r.group),t&&(e.transmissionResolutionScale=1,As(r.shell)),a&&Fs(r);const s=Q.uKeyDir.value.clone(),l=Cs(r);o.add(l.stream,l.splash);const c=l.bottom,g=Object.freeze({floor:c*10,height:O.H*10,rb:(Kt+Gt*c)*10,rt:(Kt+Gt*O.H)*10,limit:.8}),v=Object.freeze({height:O.H*10,topRadius:O.rt*10,bottomRadius:O.rb*10,floor:O.floorIn*10,maxFill:(O.H-.32)*10}),p=new G,h=new G,b=new G,m=-.11,_=0,u=a?Ws(o,r,{x:m,z:_}):null,L=new Z;let f=!0;const S=[];return r.local.traverse(d=>{d.isMesh&&d.material.blending===Yo&&S.push(d)}),{liquidCup:g,pearlCup:v,set:i,jam:u,addTopping(d){r.local.add(d)},iceRipple(d,y){l.addRipple(d/10,y/10,.74)},clearIceRipples(){for(const d of l.TU.uRip.value)d.w=0},blackPearlMaterial(d){return We(Ts(e,d),{key:"yoyo-pearl-studio-v8"})},setYaw(d){r.group.rotation.y=d},decoratePearls(d,y="yoyo-approved-pearl-v1",{display:x=!1}={}){return u?We(d,{key:y+"-jam",patch:P=>u.patch(P,x)}):We(d,{key:y})},setGlazeEnabled(d){f=d},restoreReflections(){const d=new Qt;kn(e,d),o.environment=d.environment},setBackdrop(d){n.setBackdrop(d,.4)},updateLiquid({levelCm:d,appearance:y,flow:x,time:P,agitation:k},C){r.group.updateMatrixWorld(!0),Q.uLqInv.value.copy(r.local.matrixWorld).invert(),Q.uKeyDir.value.copy(s).transformDirection(Q.uLqInv.value),Q.uTime.value=P;const{color:M,cloudColor:w,haze:T}=y,R=Math.pow(T.ratio,.62);qe(M,b),x&&qe(x.color,p),T.amount&&(qe(w,h),Q.uCloudCol.value.set(h.r,h.g,h.b));for(let z=0;z<4;z++)Q.uLayerCol.value[z].set(b.r,b.g,b.b),Q.uLayerSig.value[z]=Ce.lerp(10,48,R);Q.uLayerTop.value.fill(d/10),Q.uMix.value=1,Q.uSwirl.value=k*.25,Q.uCloudAmt.value=T.amount,Q.uCloudAge.value=T.age,(x==null?void 0:x.kind)==="milk"&&(L.set(m,d/10,_).applyMatrix4(Q.uLqInv.value),Q.uCloudOrigin.value.set(L.x,L.z));const E=qe(n.currentHorizon());Q.uBackCol.value.set(E.r,E.g,E.b),l.state.level=d/10,r.setFill(l.state.level),r.update(C,{cold:l.state.level>.3}),l.setStream({on:!!x,x:m,z:_,color:p,radius:(x==null?void 0:x.kind)==="milk"?.019:.011}),l.streamUniforms.uA.value.set(m,O.H+.38,_),l.streamUniforms.uB.value.set(m,d/10,_),l.streamUniforms.uHead.value=0,l.streamUniforms.uTail.value=1,l.update(C),n.update(C)},render(d){S.forEach(y=>{y.visible=f}),e.render(o,d)}}}const yo=e=>document.getElementById(e),zo=()=>new Promise(e=>requestAnimationFrame(e));async function Ks(){var t,a,n,i,r;const e=(t=window.xhs)==null?void 0:t.miniTool;if(typeof(e==null?void 0:e.share)!="function")return null;let o=(n=(a=window.xhs.launchOptions)==null?void 0:a.miniToolEnv)==null?void 0:n.buildVersion;return!o&&typeof e.getLaunchOptions=="function"&&(o=(r=(i=await e.getLaunchOptions())==null?void 0:i.miniToolEnv)==null?void 0:r.buildVersion),/^[1-9]\d{6,}$/.test(o)&&Math.floor(Number(o)/1e3)>=9530?e:null}function Gs(e,o,t,a){const n=innerWidth,i=innerHeight,r=Math.min(2,1440/Math.max(n,i));e.width=Math.round(n*r),e.height=Math.round(i*r);const s=e.getContext("2d");s.scale(r,r),s.fillStyle="#fff3e8",s.fillRect(0,0,n,i),s.drawImage(yo("backdrop"),0,0,n,i);const l=o.getBoundingClientRect();t(),s.drawImage(o,l.left,l.top,l.width,l.height);const c=getComputedStyle(document.body).getPropertyValue("--flavor").trim();s.fillStyle=c||"#673119",s.textAlign="center",s.textBaseline="middle";const g=Math.min(n/390,i/800),v=(b,m,_)=>{s.font="600 "+m*g+"px sans-serif",s.fillText(b,n/2,i*_,.87*n)};v("Y O Y O   ·   手 作 奶 茶",14,.096),v("请你喝杯奶茶",30,.158),v(yo("flavor-name").textContent,17,.211);const p=Array.from(a||"今天这杯，送给你。"),h=p.length>15?Math.ceil(p.length/2):p.length;v(p.slice(0,h).join(""),19,.844),h<p.length&&v(p.slice(h).join(""),19,.891)}function Vs(e,o,t){const a=document.createElement("section");a.id="wx-poster",a.hidden=!0;const n=document.createElement("canvas");n.setAttribute("aria-label","送给好友的奶茶海报");const i=document.createElement("div"),r=document.createElement("p");r.setAttribute("role","status");const s=document.createElement("button"),l=document.createElement("button");s.textContent="返回编辑",l.textContent="分享海报",i.append(r,s,l),a.append(n,i),document.body.append(a),yo("share-wx").textContent="分享海报给微信好友";let c="",g=!1;function v(){Gs(n,o,t,c)}e.onSend=async(p,h)=>{c=h,yo("gift-note").blur(),await zo(),v(),a.hidden=!1,r.textContent="留言会显示在海报上，请在分享面板选择微信。",l.disabled=!0;let b;try{b=await Ks()}catch{}b||(r.textContent="请在小红书 9.53 及以上版本全屏打开后分享。"),l.disabled=!b},s.onclick=()=>{g||(a.hidden=!0,n.width=n.height=1)},window.addEventListener("resize",()=>{!a.hidden&&!g&&requestAnimationFrame(v)}),document.addEventListener("keydown",p=>{!a.hidden&&p.key==="Escape"&&(p.stopImmediatePropagation(),s.click())},!0),l.onclick=async()=>{if(!(g||l.disabled)){g=!0,i.hidden=!0,a.classList.add("sending");try{const p=n.toDataURL("image/jpeg",.91);await zo(),await zo(),await window.xhs.miniTool.share({type:"image",image_resource:p}),r.textContent="可以再次分享，或返回编辑。"}catch(p){r.textContent=Number(p.errCode)===15503?"今天分享次数已用完，明天再试吧。":Number(p.errCode)===15502?"请全屏打开小工具，关闭其他分享面板后重试。":"暂时无法分享，请稍后再试。"}finally{setTimeout(()=>{i.hidden=!1,a.classList.remove("sending"),g=!1},700)}}}}function $s(e){return e&&e.__esModule&&Object.prototype.hasOwnProperty.call(e,"default")?e.default:e}var Io={exports:{}},Cn;function Zs(){return Cn||(Cn=1,(function(e,o){var t=(function(){var a=function(d,y){var x=236,P=17,k=d,C=i[y],M=null,w=0,T=null,R=[],E={},z=function(I,D){w=k*4+17,M=(function(A){for(var j=new Array(A),B=0;B<A;B+=1){j[B]=new Array(A);for(var U=0;U<A;U+=1)j[B][U]=null}return j})(w),q(0,0),q(w-7,0),q(0,w-7),X(),H(),oe(I,D),k>=7&&J(I),T==null&&(T=Ve(k,C,R)),ne(T,D)},q=function(I,D){for(var A=-1;A<=7;A+=1)if(!(I+A<=-1||w<=I+A))for(var j=-1;j<=7;j+=1)D+j<=-1||w<=D+j||(0<=A&&A<=6&&(j==0||j==6)||0<=j&&j<=6&&(A==0||A==6)||2<=A&&A<=4&&2<=j&&j<=4?M[I+A][D+j]=!0:M[I+A][D+j]=!1)},N=function(){for(var I=0,D=0,A=0;A<8;A+=1){z(!0,A);var j=s.getLostPoint(E);(A==0||I>j)&&(I=j,D=A)}return D},H=function(){for(var I=8;I<w-8;I+=1)M[I][6]==null&&(M[I][6]=I%2==0);for(var D=8;D<w-8;D+=1)M[6][D]==null&&(M[6][D]=D%2==0)},X=function(){for(var I=s.getPatternPosition(k),D=0;D<I.length;D+=1)for(var A=0;A<I.length;A+=1){var j=I[D],B=I[A];if(M[j][B]==null)for(var U=-2;U<=2;U+=1)for(var K=-2;K<=2;K+=1)U==-2||U==2||K==-2||K==2||U==0&&K==0?M[j+U][B+K]=!0:M[j+U][B+K]=!1}},J=function(I){for(var D=s.getBCHTypeNumber(k),A=0;A<18;A+=1){var j=!I&&(D>>A&1)==1;M[Math.floor(A/3)][A%3+w-8-3]=j}for(var A=0;A<18;A+=1){var j=!I&&(D>>A&1)==1;M[A%3+w-8-3][Math.floor(A/3)]=j}},oe=function(I,D){for(var A=C<<3|D,j=s.getBCHTypeInfo(A),B=0;B<15;B+=1){var U=!I&&(j>>B&1)==1;B<6?M[B][8]=U:B<8?M[B+1][8]=U:M[w-15+B][8]=U}for(var B=0;B<15;B+=1){var U=!I&&(j>>B&1)==1;B<8?M[8][w-B-1]=U:B<9?M[8][15-B-1+1]=U:M[8][15-B-1]=U}M[w-8][8]=!I},ne=function(I,D){for(var A=-1,j=w-1,B=7,U=0,K=s.getMaskFunction(D),Y=w-1;Y>0;Y-=2)for(Y==6&&(Y-=1);;){for(var ae=0;ae<2;ae+=1)if(M[j][Y-ae]==null){var le=!1;U<I.length&&(le=(I[U]>>>B&1)==1);var V=K(j,Y-ae);V&&(le=!le),M[j][Y-ae]=le,B-=1,B==-1&&(U+=1,B=7)}if(j+=A,j<0||w<=j){j-=A,A=-A;break}}},ge=function(I,D){for(var A=0,j=0,B=0,U=new Array(D.length),K=new Array(D.length),Y=0;Y<D.length;Y+=1){var ae=D[Y].dataCount,le=D[Y].totalCount-ae;j=Math.max(j,ae),B=Math.max(B,le),U[Y]=new Array(ae);for(var V=0;V<U[Y].length;V+=1)U[Y][V]=255&I.getBuffer()[V+A];A+=ae;var be=s.getErrorCorrectPolynomial(le),Se=c(U[Y],be.getLength()-1),ro=Se.mod(be);K[Y]=new Array(be.getLength()-1);for(var V=0;V<K[Y].length;V+=1){var Ye=V+ro.getLength()-K[Y].length;K[Y][V]=Ye>=0?ro.getAt(Ye):0}}for(var zt=0,V=0;V<D.length;V+=1)zt+=D[V].totalCount;for(var bt=new Array(zt),rt=0,V=0;V<j;V+=1)for(var Y=0;Y<D.length;Y+=1)V<U[Y].length&&(bt[rt]=U[Y][V],rt+=1);for(var V=0;V<B;V+=1)for(var Y=0;Y<D.length;Y+=1)V<K[Y].length&&(bt[rt]=K[Y][V],rt+=1);return bt},Ve=function(I,D,A){for(var j=g.getRSBlocks(I,D),B=v(),U=0;U<A.length;U+=1){var K=A[U];B.put(K.getMode(),4),B.put(K.getLength(),s.getLengthInBits(K.getMode(),I)),K.write(B)}for(var Y=0,U=0;U<j.length;U+=1)Y+=j[U].dataCount;if(B.getLengthInBits()>Y*8)throw"code length overflow. ("+B.getLengthInBits()+">"+Y*8+")";for(B.getLengthInBits()+4<=Y*8&&B.put(0,4);B.getLengthInBits()%8!=0;)B.putBit(!1);for(;!(B.getLengthInBits()>=Y*8||(B.put(x,8),B.getLengthInBits()>=Y*8));)B.put(P,8);return ge(B,j)};E.addData=function(I,D){D=D||"Byte";var A=null;switch(D){case"Numeric":A=p(I);break;case"Alphanumeric":A=h(I);break;case"Byte":A=b(I);break;case"Kanji":A=m(I);break;default:throw"mode:"+D}R.push(A),T=null},E.isDark=function(I,D){if(I<0||w<=I||D<0||w<=D)throw I+","+D;return M[I][D]},E.getModuleCount=function(){return w},E.make=function(){if(k<1){for(var I=1;I<40;I++){for(var D=g.getRSBlocks(I,C),A=v(),j=0;j<R.length;j++){var B=R[j];A.put(B.getMode(),4),A.put(B.getLength(),s.getLengthInBits(B.getMode(),I)),B.write(A)}for(var U=0,j=0;j<D.length;j++)U+=D[j].dataCount;if(A.getLengthInBits()<=U*8)break}k=I}z(!1,N())},E.createTableTag=function(I,D){I=I||2,D=typeof D>"u"?I*4:D;var A="";A+='<table style="',A+=" border-width: 0px; border-style: none;",A+=" border-collapse: collapse;",A+=" padding: 0px; margin: "+D+"px;",A+='">',A+="<tbody>";for(var j=0;j<E.getModuleCount();j+=1){A+="<tr>";for(var B=0;B<E.getModuleCount();B+=1)A+='<td style="',A+=" border-width: 0px; border-style: none;",A+=" border-collapse: collapse;",A+=" padding: 0px; margin: 0px;",A+=" width: "+I+"px;",A+=" height: "+I+"px;",A+=" background-color: ",A+=E.isDark(j,B)?"#000000":"#ffffff",A+=";",A+='"/>';A+="</tr>"}return A+="</tbody>",A+="</table>",A},E.createSvgTag=function(I,D,A,j){var B={};typeof arguments[0]=="object"&&(B=arguments[0],I=B.cellSize,D=B.margin,A=B.alt,j=B.title),I=I||2,D=typeof D>"u"?I*4:D,A=typeof A=="string"?{text:A}:A||{},A.text=A.text||null,A.id=A.text?A.id||"qrcode-description":null,j=typeof j=="string"?{text:j}:j||{},j.text=j.text||null,j.id=j.text?j.id||"qrcode-title":null;var U=E.getModuleCount()*I+D*2,K,Y,ae,le,V="",be;for(be="l"+I+",0 0,"+I+" -"+I+",0 0,-"+I+"z ",V+='<svg version="1.1" xmlns="http://www.w3.org/2000/svg"',V+=B.scalable?"":' width="'+U+'px" height="'+U+'px"',V+=' viewBox="0 0 '+U+" "+U+'" ',V+=' preserveAspectRatio="xMinYMin meet"',V+=j.text||A.text?' role="img" aria-labelledby="'+fe([j.id,A.id].join(" ").trim())+'"':"",V+=">",V+=j.text?'<title id="'+fe(j.id)+'">'+fe(j.text)+"</title>":"",V+=A.text?'<description id="'+fe(A.id)+'">'+fe(A.text)+"</description>":"",V+='<rect width="100%" height="100%" fill="white" cx="0" cy="0"/>',V+='<path d="',ae=0;ae<E.getModuleCount();ae+=1)for(le=ae*I+D,K=0;K<E.getModuleCount();K+=1)E.isDark(ae,K)&&(Y=K*I+D,V+="M"+Y+","+le+be);return V+='" stroke="transparent" fill="black"/>',V+="</svg>",V},E.createDataURL=function(I,D){I=I||2,D=typeof D>"u"?I*4:D;var A=E.getModuleCount()*I+D*2,j=D,B=A-D;return S(A,A,function(U,K){if(j<=U&&U<B&&j<=K&&K<B){var Y=Math.floor((U-j)/I),ae=Math.floor((K-j)/I);return E.isDark(ae,Y)?0:1}else return 1})},E.createImgTag=function(I,D,A){I=I||2,D=typeof D>"u"?I*4:D;var j=E.getModuleCount()*I+D*2,B="";return B+="<img",B+=' src="',B+=E.createDataURL(I,D),B+='"',B+=' width="',B+=j,B+='"',B+=' height="',B+=j,B+='"',A&&(B+=' alt="',B+=fe(A),B+='"'),B+="/>",B};var fe=function(I){for(var D="",A=0;A<I.length;A+=1){var j=I.charAt(A);switch(j){case"<":D+="&lt;";break;case">":D+="&gt;";break;case"&":D+="&amp;";break;case'"':D+="&quot;";break;default:D+=j;break}}return D},Te=function(I){var D=1;I=typeof I>"u"?D*2:I;var A=E.getModuleCount()*D+I*2,j=I,B=A-I,U,K,Y,ae,le,V={"██":"█","█ ":"▀"," █":"▄","  ":" "},be={"██":"▀","█ ":"▀"," █":" ","  ":" "},Se="";for(U=0;U<A;U+=2){for(Y=Math.floor((U-j)/D),ae=Math.floor((U+1-j)/D),K=0;K<A;K+=1)le="█",j<=K&&K<B&&j<=U&&U<B&&E.isDark(Y,Math.floor((K-j)/D))&&(le=" "),j<=K&&K<B&&j<=U+1&&U+1<B&&E.isDark(ae,Math.floor((K-j)/D))?le+=" ":le+="█",Se+=I<1&&U+1>=B?be[le]:V[le];Se+=`
`}return A%2&&I>0?Se.substring(0,Se.length-A-1)+Array(A+1).join("▀"):Se.substring(0,Se.length-1)};return E.createASCII=function(I,D){if(I=I||1,I<2)return Te(D);I-=1,D=typeof D>"u"?I*2:D;var A=E.getModuleCount()*I+D*2,j=D,B=A-D,U,K,Y,ae,le=Array(I+1).join("██"),V=Array(I+1).join("  "),be="",Se="";for(U=0;U<A;U+=1){for(Y=Math.floor((U-j)/I),Se="",K=0;K<A;K+=1)ae=1,j<=K&&K<B&&j<=U&&U<B&&E.isDark(Y,Math.floor((K-j)/I))&&(ae=0),Se+=ae?le:V;for(Y=0;Y<I;Y+=1)be+=Se+`
`}return be.substring(0,be.length-1)},E.renderTo2dContext=function(I,D){D=D||2;for(var A=E.getModuleCount(),j=0;j<A;j++)for(var B=0;B<A;B++)I.fillStyle=E.isDark(j,B)?"black":"white",I.fillRect(j*D,B*D,D,D)},E};a.stringToBytesFuncs={default:function(d){for(var y=[],x=0;x<d.length;x+=1){var P=d.charCodeAt(x);y.push(P&255)}return y}},a.stringToBytes=a.stringToBytesFuncs.default,a.createStringToBytes=function(d,y){var x=(function(){for(var k=L(d),C=function(){var H=k.read();if(H==-1)throw"eof";return H},M=0,w={};;){var T=k.read();if(T==-1)break;var R=C(),E=C(),z=C(),q=String.fromCharCode(T<<8|R),N=E<<8|z;w[q]=N,M+=1}if(M!=y)throw M+" != "+y;return w})(),P=63;return function(k){for(var C=[],M=0;M<k.length;M+=1){var w=k.charCodeAt(M);if(w<128)C.push(w);else{var T=x[k.charAt(M)];typeof T=="number"?(T&255)==T?C.push(T):(C.push(T>>>8),C.push(T&255)):C.push(P)}}return C}};var n={MODE_NUMBER:1,MODE_ALPHA_NUM:2,MODE_8BIT_BYTE:4,MODE_KANJI:8},i={L:1,M:0,Q:3,H:2},r={PATTERN000:0,PATTERN001:1,PATTERN010:2,PATTERN011:3,PATTERN100:4,PATTERN101:5,PATTERN110:6,PATTERN111:7},s=(function(){var d=[[],[6,18],[6,22],[6,26],[6,30],[6,34],[6,22,38],[6,24,42],[6,26,46],[6,28,50],[6,30,54],[6,32,58],[6,34,62],[6,26,46,66],[6,26,48,70],[6,26,50,74],[6,30,54,78],[6,30,56,82],[6,30,58,86],[6,34,62,90],[6,28,50,72,94],[6,26,50,74,98],[6,30,54,78,102],[6,28,54,80,106],[6,32,58,84,110],[6,30,58,86,114],[6,34,62,90,118],[6,26,50,74,98,122],[6,30,54,78,102,126],[6,26,52,78,104,130],[6,30,56,82,108,134],[6,34,60,86,112,138],[6,30,58,86,114,142],[6,34,62,90,118,146],[6,30,54,78,102,126,150],[6,24,50,76,102,128,154],[6,28,54,80,106,132,158],[6,32,58,84,110,136,162],[6,26,54,82,110,138,166],[6,30,58,86,114,142,170]],y=1335,x=7973,P=21522,k={},C=function(M){for(var w=0;M!=0;)w+=1,M>>>=1;return w};return k.getBCHTypeInfo=function(M){for(var w=M<<10;C(w)-C(y)>=0;)w^=y<<C(w)-C(y);return(M<<10|w)^P},k.getBCHTypeNumber=function(M){for(var w=M<<12;C(w)-C(x)>=0;)w^=x<<C(w)-C(x);return M<<12|w},k.getPatternPosition=function(M){return d[M-1]},k.getMaskFunction=function(M){switch(M){case r.PATTERN000:return function(w,T){return(w+T)%2==0};case r.PATTERN001:return function(w,T){return w%2==0};case r.PATTERN010:return function(w,T){return T%3==0};case r.PATTERN011:return function(w,T){return(w+T)%3==0};case r.PATTERN100:return function(w,T){return(Math.floor(w/2)+Math.floor(T/3))%2==0};case r.PATTERN101:return function(w,T){return w*T%2+w*T%3==0};case r.PATTERN110:return function(w,T){return(w*T%2+w*T%3)%2==0};case r.PATTERN111:return function(w,T){return(w*T%3+(w+T)%2)%2==0};default:throw"bad maskPattern:"+M}},k.getErrorCorrectPolynomial=function(M){for(var w=c([1],0),T=0;T<M;T+=1)w=w.multiply(c([1,l.gexp(T)],0));return w},k.getLengthInBits=function(M,w){if(1<=w&&w<10)switch(M){case n.MODE_NUMBER:return 10;case n.MODE_ALPHA_NUM:return 9;case n.MODE_8BIT_BYTE:return 8;case n.MODE_KANJI:return 8;default:throw"mode:"+M}else if(w<27)switch(M){case n.MODE_NUMBER:return 12;case n.MODE_ALPHA_NUM:return 11;case n.MODE_8BIT_BYTE:return 16;case n.MODE_KANJI:return 10;default:throw"mode:"+M}else if(w<41)switch(M){case n.MODE_NUMBER:return 14;case n.MODE_ALPHA_NUM:return 13;case n.MODE_8BIT_BYTE:return 16;case n.MODE_KANJI:return 12;default:throw"mode:"+M}else throw"type:"+w},k.getLostPoint=function(M){for(var w=M.getModuleCount(),T=0,R=0;R<w;R+=1)for(var E=0;E<w;E+=1){for(var z=0,q=M.isDark(R,E),N=-1;N<=1;N+=1)if(!(R+N<0||w<=R+N))for(var H=-1;H<=1;H+=1)E+H<0||w<=E+H||N==0&&H==0||q==M.isDark(R+N,E+H)&&(z+=1);z>5&&(T+=3+z-5)}for(var R=0;R<w-1;R+=1)for(var E=0;E<w-1;E+=1){var X=0;M.isDark(R,E)&&(X+=1),M.isDark(R+1,E)&&(X+=1),M.isDark(R,E+1)&&(X+=1),M.isDark(R+1,E+1)&&(X+=1),(X==0||X==4)&&(T+=3)}for(var R=0;R<w;R+=1)for(var E=0;E<w-6;E+=1)M.isDark(R,E)&&!M.isDark(R,E+1)&&M.isDark(R,E+2)&&M.isDark(R,E+3)&&M.isDark(R,E+4)&&!M.isDark(R,E+5)&&M.isDark(R,E+6)&&(T+=40);for(var E=0;E<w;E+=1)for(var R=0;R<w-6;R+=1)M.isDark(R,E)&&!M.isDark(R+1,E)&&M.isDark(R+2,E)&&M.isDark(R+3,E)&&M.isDark(R+4,E)&&!M.isDark(R+5,E)&&M.isDark(R+6,E)&&(T+=40);for(var J=0,E=0;E<w;E+=1)for(var R=0;R<w;R+=1)M.isDark(R,E)&&(J+=1);var oe=Math.abs(100*J/w/w-50)/5;return T+=oe*10,T},k})(),l=(function(){for(var d=new Array(256),y=new Array(256),x=0;x<8;x+=1)d[x]=1<<x;for(var x=8;x<256;x+=1)d[x]=d[x-4]^d[x-5]^d[x-6]^d[x-8];for(var x=0;x<255;x+=1)y[d[x]]=x;var P={};return P.glog=function(k){if(k<1)throw"glog("+k+")";return y[k]},P.gexp=function(k){for(;k<0;)k+=255;for(;k>=256;)k-=255;return d[k]},P})();function c(d,y){if(typeof d.length>"u")throw d.length+"/"+y;var x=(function(){for(var k=0;k<d.length&&d[k]==0;)k+=1;for(var C=new Array(d.length-k+y),M=0;M<d.length-k;M+=1)C[M]=d[M+k];return C})(),P={};return P.getAt=function(k){return x[k]},P.getLength=function(){return x.length},P.multiply=function(k){for(var C=new Array(P.getLength()+k.getLength()-1),M=0;M<P.getLength();M+=1)for(var w=0;w<k.getLength();w+=1)C[M+w]^=l.gexp(l.glog(P.getAt(M))+l.glog(k.getAt(w)));return c(C,0)},P.mod=function(k){if(P.getLength()-k.getLength()<0)return P;for(var C=l.glog(P.getAt(0))-l.glog(k.getAt(0)),M=new Array(P.getLength()),w=0;w<P.getLength();w+=1)M[w]=P.getAt(w);for(var w=0;w<k.getLength();w+=1)M[w]^=l.gexp(l.glog(k.getAt(w))+C);return c(M,0).mod(k)},P}var g=(function(){var d=[[1,26,19],[1,26,16],[1,26,13],[1,26,9],[1,44,34],[1,44,28],[1,44,22],[1,44,16],[1,70,55],[1,70,44],[2,35,17],[2,35,13],[1,100,80],[2,50,32],[2,50,24],[4,25,9],[1,134,108],[2,67,43],[2,33,15,2,34,16],[2,33,11,2,34,12],[2,86,68],[4,43,27],[4,43,19],[4,43,15],[2,98,78],[4,49,31],[2,32,14,4,33,15],[4,39,13,1,40,14],[2,121,97],[2,60,38,2,61,39],[4,40,18,2,41,19],[4,40,14,2,41,15],[2,146,116],[3,58,36,2,59,37],[4,36,16,4,37,17],[4,36,12,4,37,13],[2,86,68,2,87,69],[4,69,43,1,70,44],[6,43,19,2,44,20],[6,43,15,2,44,16],[4,101,81],[1,80,50,4,81,51],[4,50,22,4,51,23],[3,36,12,8,37,13],[2,116,92,2,117,93],[6,58,36,2,59,37],[4,46,20,6,47,21],[7,42,14,4,43,15],[4,133,107],[8,59,37,1,60,38],[8,44,20,4,45,21],[12,33,11,4,34,12],[3,145,115,1,146,116],[4,64,40,5,65,41],[11,36,16,5,37,17],[11,36,12,5,37,13],[5,109,87,1,110,88],[5,65,41,5,66,42],[5,54,24,7,55,25],[11,36,12,7,37,13],[5,122,98,1,123,99],[7,73,45,3,74,46],[15,43,19,2,44,20],[3,45,15,13,46,16],[1,135,107,5,136,108],[10,74,46,1,75,47],[1,50,22,15,51,23],[2,42,14,17,43,15],[5,150,120,1,151,121],[9,69,43,4,70,44],[17,50,22,1,51,23],[2,42,14,19,43,15],[3,141,113,4,142,114],[3,70,44,11,71,45],[17,47,21,4,48,22],[9,39,13,16,40,14],[3,135,107,5,136,108],[3,67,41,13,68,42],[15,54,24,5,55,25],[15,43,15,10,44,16],[4,144,116,4,145,117],[17,68,42],[17,50,22,6,51,23],[19,46,16,6,47,17],[2,139,111,7,140,112],[17,74,46],[7,54,24,16,55,25],[34,37,13],[4,151,121,5,152,122],[4,75,47,14,76,48],[11,54,24,14,55,25],[16,45,15,14,46,16],[6,147,117,4,148,118],[6,73,45,14,74,46],[11,54,24,16,55,25],[30,46,16,2,47,17],[8,132,106,4,133,107],[8,75,47,13,76,48],[7,54,24,22,55,25],[22,45,15,13,46,16],[10,142,114,2,143,115],[19,74,46,4,75,47],[28,50,22,6,51,23],[33,46,16,4,47,17],[8,152,122,4,153,123],[22,73,45,3,74,46],[8,53,23,26,54,24],[12,45,15,28,46,16],[3,147,117,10,148,118],[3,73,45,23,74,46],[4,54,24,31,55,25],[11,45,15,31,46,16],[7,146,116,7,147,117],[21,73,45,7,74,46],[1,53,23,37,54,24],[19,45,15,26,46,16],[5,145,115,10,146,116],[19,75,47,10,76,48],[15,54,24,25,55,25],[23,45,15,25,46,16],[13,145,115,3,146,116],[2,74,46,29,75,47],[42,54,24,1,55,25],[23,45,15,28,46,16],[17,145,115],[10,74,46,23,75,47],[10,54,24,35,55,25],[19,45,15,35,46,16],[17,145,115,1,146,116],[14,74,46,21,75,47],[29,54,24,19,55,25],[11,45,15,46,46,16],[13,145,115,6,146,116],[14,74,46,23,75,47],[44,54,24,7,55,25],[59,46,16,1,47,17],[12,151,121,7,152,122],[12,75,47,26,76,48],[39,54,24,14,55,25],[22,45,15,41,46,16],[6,151,121,14,152,122],[6,75,47,34,76,48],[46,54,24,10,55,25],[2,45,15,64,46,16],[17,152,122,4,153,123],[29,74,46,14,75,47],[49,54,24,10,55,25],[24,45,15,46,46,16],[4,152,122,18,153,123],[13,74,46,32,75,47],[48,54,24,14,55,25],[42,45,15,32,46,16],[20,147,117,4,148,118],[40,75,47,7,76,48],[43,54,24,22,55,25],[10,45,15,67,46,16],[19,148,118,6,149,119],[18,75,47,31,76,48],[34,54,24,34,55,25],[20,45,15,61,46,16]],y=function(k,C){var M={};return M.totalCount=k,M.dataCount=C,M},x={},P=function(k,C){switch(C){case i.L:return d[(k-1)*4+0];case i.M:return d[(k-1)*4+1];case i.Q:return d[(k-1)*4+2];case i.H:return d[(k-1)*4+3];default:return}};return x.getRSBlocks=function(k,C){var M=P(k,C);if(typeof M>"u")throw"bad rs block @ typeNumber:"+k+"/errorCorrectionLevel:"+C;for(var w=M.length/3,T=[],R=0;R<w;R+=1)for(var E=M[R*3+0],z=M[R*3+1],q=M[R*3+2],N=0;N<E;N+=1)T.push(y(z,q));return T},x})(),v=function(){var d=[],y=0,x={};return x.getBuffer=function(){return d},x.getAt=function(P){var k=Math.floor(P/8);return(d[k]>>>7-P%8&1)==1},x.put=function(P,k){for(var C=0;C<k;C+=1)x.putBit((P>>>k-C-1&1)==1)},x.getLengthInBits=function(){return y},x.putBit=function(P){var k=Math.floor(y/8);d.length<=k&&d.push(0),P&&(d[k]|=128>>>y%8),y+=1},x},p=function(d){var y=n.MODE_NUMBER,x=d,P={};P.getMode=function(){return y},P.getLength=function(M){return x.length},P.write=function(M){for(var w=x,T=0;T+2<w.length;)M.put(k(w.substring(T,T+3)),10),T+=3;T<w.length&&(w.length-T==1?M.put(k(w.substring(T,T+1)),4):w.length-T==2&&M.put(k(w.substring(T,T+2)),7))};var k=function(M){for(var w=0,T=0;T<M.length;T+=1)w=w*10+C(M.charAt(T));return w},C=function(M){if("0"<=M&&M<="9")return M.charCodeAt(0)-48;throw"illegal char :"+M};return P},h=function(d){var y=n.MODE_ALPHA_NUM,x=d,P={};P.getMode=function(){return y},P.getLength=function(C){return x.length},P.write=function(C){for(var M=x,w=0;w+1<M.length;)C.put(k(M.charAt(w))*45+k(M.charAt(w+1)),11),w+=2;w<M.length&&C.put(k(M.charAt(w)),6)};var k=function(C){if("0"<=C&&C<="9")return C.charCodeAt(0)-48;if("A"<=C&&C<="Z")return C.charCodeAt(0)-65+10;switch(C){case" ":return 36;case"$":return 37;case"%":return 38;case"*":return 39;case"+":return 40;case"-":return 41;case".":return 42;case"/":return 43;case":":return 44;default:throw"illegal char :"+C}};return P},b=function(d){var y=n.MODE_8BIT_BYTE,x=a.stringToBytes(d),P={};return P.getMode=function(){return y},P.getLength=function(k){return x.length},P.write=function(k){for(var C=0;C<x.length;C+=1)k.put(x[C],8)},P},m=function(d){var y=n.MODE_KANJI,x=a.stringToBytesFuncs.SJIS;if(!x)throw"sjis not supported.";(function(C,M){var w=x(C);if(w.length!=2||(w[0]<<8|w[1])!=M)throw"sjis not supported."})("友",38726);var P=x(d),k={};return k.getMode=function(){return y},k.getLength=function(C){return~~(P.length/2)},k.write=function(C){for(var M=P,w=0;w+1<M.length;){var T=(255&M[w])<<8|255&M[w+1];if(33088<=T&&T<=40956)T-=33088;else if(57408<=T&&T<=60351)T-=49472;else throw"illegal char at "+(w+1)+"/"+T;T=(T>>>8&255)*192+(T&255),C.put(T,13),w+=2}if(w<M.length)throw"illegal char at "+(w+1)},k},_=function(){var d=[],y={};return y.writeByte=function(x){d.push(x&255)},y.writeShort=function(x){y.writeByte(x),y.writeByte(x>>>8)},y.writeBytes=function(x,P,k){P=P||0,k=k||x.length;for(var C=0;C<k;C+=1)y.writeByte(x[C+P])},y.writeString=function(x){for(var P=0;P<x.length;P+=1)y.writeByte(x.charCodeAt(P))},y.toByteArray=function(){return d},y.toString=function(){var x="";x+="[";for(var P=0;P<d.length;P+=1)P>0&&(x+=","),x+=d[P];return x+="]",x},y},u=function(){var d=0,y=0,x=0,P="",k={},C=function(w){P+=String.fromCharCode(M(w&63))},M=function(w){if(!(w<0)){if(w<26)return 65+w;if(w<52)return 97+(w-26);if(w<62)return 48+(w-52);if(w==62)return 43;if(w==63)return 47}throw"n:"+w};return k.writeByte=function(w){for(d=d<<8|w&255,y+=8,x+=1;y>=6;)C(d>>>y-6),y-=6},k.flush=function(){if(y>0&&(C(d<<6-y),d=0,y=0),x%3!=0)for(var w=3-x%3,T=0;T<w;T+=1)P+="="},k.toString=function(){return P},k},L=function(d){var y=d,x=0,P=0,k=0,C={};C.read=function(){for(;k<8;){if(x>=y.length){if(k==0)return-1;throw"unexpected end of file./"+k}var w=y.charAt(x);if(x+=1,w=="=")return k=0,-1;if(w.match(/^\s$/))continue;P=P<<6|M(w.charCodeAt(0)),k+=6}var T=P>>>k-8&255;return k-=8,T};var M=function(w){if(65<=w&&w<=90)return w-65;if(97<=w&&w<=122)return w-97+26;if(48<=w&&w<=57)return w-48+52;if(w==43)return 62;if(w==47)return 63;throw"c:"+w};return C},f=function(d,y){var x=d,P=y,k=new Array(d*y),C={};C.setPixel=function(R,E,z){k[E*x+R]=z},C.write=function(R){R.writeString("GIF87a"),R.writeShort(x),R.writeShort(P),R.writeByte(128),R.writeByte(0),R.writeByte(0),R.writeByte(0),R.writeByte(0),R.writeByte(0),R.writeByte(255),R.writeByte(255),R.writeByte(255),R.writeString(","),R.writeShort(0),R.writeShort(0),R.writeShort(x),R.writeShort(P),R.writeByte(0);var E=2,z=w(E);R.writeByte(E);for(var q=0;z.length-q>255;)R.writeByte(255),R.writeBytes(z,q,255),q+=255;R.writeByte(z.length-q),R.writeBytes(z,q,z.length-q),R.writeByte(0),R.writeString(";")};var M=function(R){var E=R,z=0,q=0,N={};return N.write=function(H,X){if(H>>>X)throw"length over";for(;z+X>=8;)E.writeByte(255&(H<<z|q)),X-=8-z,H>>>=8-z,q=0,z=0;q=H<<z|q,z=z+X},N.flush=function(){z>0&&E.writeByte(q)},N},w=function(R){for(var E=1<<R,z=(1<<R)+1,q=R+1,N=T(),H=0;H<E;H+=1)N.add(String.fromCharCode(H));N.add(String.fromCharCode(E)),N.add(String.fromCharCode(z));var X=_(),J=M(X);J.write(E,q);var oe=0,ne=String.fromCharCode(k[oe]);for(oe+=1;oe<k.length;){var ge=String.fromCharCode(k[oe]);oe+=1,N.contains(ne+ge)?ne=ne+ge:(J.write(N.indexOf(ne),q),N.size()<4095&&(N.size()==1<<q&&(q+=1),N.add(ne+ge)),ne=ge)}return J.write(N.indexOf(ne),q),J.write(z,q),J.flush(),X.toByteArray()},T=function(){var R={},E=0,z={};return z.add=function(q){if(z.contains(q))throw"dup key:"+q;R[q]=E,E+=1},z.size=function(){return E},z.indexOf=function(q){return R[q]},z.contains=function(q){return typeof R[q]<"u"},z};return C},S=function(d,y,x){for(var P=f(d,y),k=0;k<y;k+=1)for(var C=0;C<d;C+=1)P.setPixel(C,k,x(C,k));var M=_();P.write(M);for(var w=u(),T=M.toByteArray(),R=0;R<T.length;R+=1)w.writeByte(T[R]);return w.flush(),"data:image/gif;base64,"+w};return a})();(function(){t.stringToBytesFuncs["UTF-8"]=function(a){function n(i){for(var r=[],s=0;s<i.length;s++){var l=i.charCodeAt(s);l<128?r.push(l):l<2048?r.push(192|l>>6,128|l&63):l<55296||l>=57344?r.push(224|l>>12,128|l>>6&63,128|l&63):(s++,l=65536+((l&1023)<<10|i.charCodeAt(s)&1023),r.push(240|l>>18,128|l>>12&63,128|l>>6&63,128|l&63))}return r}return n(a)}})(),(function(a){e.exports=a()})(function(){return t})})(Io)),Io.exports}var Xs=Zs();const Qs=$s(Xs);function Js(e,o){const t=new URL("./gift-"+e+".html",location.href);return t.hash="gift="+o,t}const el=/MicroMessenger/i.test(navigator.userAgent),tl="yoyo:forward";function ol(e){try{sessionStorage.setItem(tl,e.hash)}catch{e.hash="send="+e.hash.slice(6)}location.assign(e.href)}function nl(e,o){const t=new URL("./forward.html",location.href);t.hash=e+"="+o;const a=Qs(0,"M");a.addData(t.href,"Byte"),a.make();const n=a.getModuleCount(),i=document.createElement("canvas"),r=8;i.width=i.height=(n+8)*r;const s=i.getContext("2d");s.fillStyle="#fff",s.fillRect(0,0,i.width,i.height),s.fillStyle="#261811";for(let l=0;l<n;l++)for(let c=0;c<n;c++)a.isDark(l,c)&&s.fillRect((c+4)*r,(l+4)*r,r,r);return i.toDataURL("image/png")}const aa=["tea-black","tea-jasmine-green","tea-oolong","tea-puer","tea-matcha","milk-fresh","milk-oat","milk-coconut","lemon-juice"],ra=["black-sugar-boba","white-pearls","coconut-jelly","grass-jelly","pudding","taro-balls","red-beans","popping-boba","sago","taro-paste","mango","strawberry","blueberry","lemon"],ia=["puppy","kitty","lounge","blank","flat","laugh"],sa=["film","dome"],la=["pink","blue","white"],ca=["original","cheese","matcha","cocoa"],Bo=["mango","strawberry","blueberry"];function Ne(e){if(!e)throw Error("这条奶茶链接不完整，请好友重新分享。")}function Ft(e,o,t){return Ne(Number.isSafeInteger(e)&&e>=o&&e<=t),e}function _t(e,o){return e[Ft(o,0,e.length-1)]}function Lt(e,o,t){return Ne(Array.isArray(e)&&e.length>=o&&e.length<=t),e}const ua=e=>Math.max(1,Math.round(e*10)),En=e=>e.map(({id:o,ml:t})=>[Bo.indexOf(o),ua(t)]);function al(e){const o=new TextEncoder().encode(JSON.stringify(e));return btoa(String.fromCharCode(...o)).replaceAll("+","-").replaceAll("/","_").replace(/=+$/,"")}function rl({liquid:e,foam:o,pieces:t,ice:a,finish:n},i,r){const{volumes:s,jam:l}=e.snapshot(),c=t.map(v=>ra.indexOf(v.item.id).toString(16)).join(""),g=al([1,ia.indexOf(i),sa.indexOf(n.lid),la.indexOf(n.color),s.map(([v,p])=>[aa.indexOf(v),ua(p)]),c,a,o.flavor?[ca.indexOf(o.flavor.id),Math.round(o.amount*1e3)]:null,En(l.blended),l.layers.map(v=>[Math.round(v.below*10),En(v.parts)]),r]);return fa(g,e.state.limit),g}function fa(e,o){Ne(typeof e=="string"&&e.length<=2048&&/^[a-zA-Z0-9_-]+$/.test(e));const t=Uint8Array.from(atob(e.replaceAll("-","+").replaceAll("_","/")),x=>x.charCodeAt(0)),a=JSON.parse(new TextDecoder("utf-8",{fatal:!0}).decode(t)),[n,i,r,s,l,c,g,v,p,h,b]=Lt(a,11,11);Ne(n===1&&typeof b=="string"&&b.length<=28&&typeof c=="string"&&/^[0-9a-d]{0,600}$/.test(c));function m(x,P){const k=new Set;return Lt(x,0,P.length).map(C=>{const[M,w]=Lt(C,2,2);return Ne(!k.has(M)),k.add(M),{id:_t(P,M),ml:Ft(w,1,1e4)/10}})}const _=m(l,aa);Ne(_.length);const u=x=>x.reduce((P,k)=>P+k.ml,0),L=m(p,Bo);let f=u(L);const S=Lt(h,0,4).map(x=>{const[P,k]=Lt(x,2,2),C=m(k,Bo);return Ne(C.length),f+=u(C),{below:Ft(P,0,1e4)/10,parts:C}}),d=f+u(_);Ne(f<=161&&d<=o+2);let y=0;for(const x of S)Ne(x.below>=y-.5),y=x.below+u(x.parts),Ne(y<=d+2);return v!==null&&Lt(v,2,2),{sleeve:_t(ia,i),lid:_t(sa,r),color:_t(la,s),volumes:_,jam:{blended:L,layers:S},pieces:Array.from(c,x=>_t(ra,parseInt(x,16))),ice:Ft(g,0,8),foam:v&&{id:_t(ca,v[0]),amount:Ft(v[1],45,1e3)/1e3},note:b}}const se=e=>document.getElementById(e);function Tn(e){return["localhost","0.0.0.0","[::1]"].includes(e.hostname)||e.hostname.startsWith("127.")}function il({serving:e,liquid:o,foam:t,finish:a,ready:n,cup:i}){const r=se("share-panel"),s=se("share-hint"),l=se("copy-gift"),c=se("gift-url"),g=se("send-link"),v=se("share-feedback");let p;function h(){r.hidden=!0,se("result").inert=!1,se("share-wx").focus({preventScroll:!0})}se("close-share").onclick=h,document.querySelector("header").addEventListener("click",()=>{r.hidden||h()}),r.onclick=u=>{u.target===r&&h()},document.addEventListener("keydown",u=>{!r.hidden&&u.key==="Escape"&&(u.stopImmediatePropagation(),h())},!0),g.onclick=async()=>{try{await navigator.share({title:Jo,url:p.href}),v.textContent="可以再次分享，或返回查看这杯奶茶。"}catch(u){v.textContent=u.name==="AbortError"?"已取消分享。":"请复制链接，粘贴到微信聊天中。"}},l.onclick=async()=>{try{await navigator.clipboard.writeText(p.href),v.textContent=Tn(p)?"已复制，仅供本机浏览器测试。":"已复制。粘贴到聊天会发出文字链接。"}catch{c.hidden=!1,c.focus(),c.select(),v.textContent="请长按下方链接复制。"}},e.picker.onSend=async(u,L)=>{const{ice:f,toppings:S}=await n,d=rl({liquid:o,foam:t.state,pieces:S.pieces,ice:f.cubes.length,finish:a},u,L);p=Js(u,d);const y=Tn(p);if(el&&!y)return ol(p);se("view-gift").href=p.href,c.value=p.href,c.hidden=!0,v.textContent="",g.hidden=y||!navigator.share,l.textContent=y?"复制本机链接":"复制链接";const x=se("gift-qr"),P=se("save-qr");x.hidden=P.hidden=!0;const k=/Android|iPhone|iPad|iPod/i.test(navigator.userAgent);if(se("share-title").textContent=y?"本机预览":"用微信发奶茶卡片",s.textContent=y?"此链接仅在本机有效。":"可以复制收礼链接发给朋友。",!y)try{P.href=x.src=nl(u,d),x.hidden=!1,P.hidden=!k,s.textContent=k?"保存分享码，用微信「扫一扫」从相册打开转发页，再点右上角「···」转发给朋友。":"请用自己的微信扫码进入转发页，再点右上角「···」转发给朋友。"}catch{v.textContent="二维码生成失败，可以复制链接。"}se("result").inert=!0,r.hidden=!1,(P.hidden?se("close-share"):P).focus({preventScroll:!0})},e.picker.restart=()=>location.assign(new URL("./",location.href).href);const b=location.hash;if(window.addEventListener("hashchange",()=>{(b.startsWith("#gift=")||location.hash.startsWith("#gift="))&&location.reload()}),!b.startsWith("#gift="))return;const m=se("opening-gift");document.title=Li,document.body.classList.add("receiving"),m.dataset.forwarding||document.body.classList.add("gift-recipient"),se("reset").hidden=!0,m.hidden=!1,document.documentElement.classList.remove("gift-boot");async function _(){const u=fa(b.slice(6),o.state.limit),{ice:L,toppings:f}=await n;o.restore(u),u.foam&&(t.state.begin(Nt.find(S=>S.id===u.foam.id)),t.state.step((u.foam.amount-.045)*Un),t.state.stop(),t.state.step(1)),f.restore(u.pieces),L.restore(u.ice,o.state.height+i.floor,f.pieces),a.restore(u),await e.receive(u),m.dataset.forwarding==="true"&&(se("sleeve-title").textContent="奶茶卡片准备好了",se("sleeve-heading").classList.add("forwarding"),se("sleeve-note").textContent="点右上角「···」选择「转发给朋友」 ↗",se("sleeve-action").disabled=!0,se("sleeve-tools").hidden=!0),requestAnimationFrame(()=>requestAnimationFrame(()=>{m.hidden=!0}))}_().catch(u=>{console.warn("收礼失败",u),se("opening-text").textContent="这杯奶茶暂时打不开，请确认链接完整后重试。",se("make-new").hidden=!1})}function sl(e,o,t,a,n){const i=e.domElement,r=document.querySelector("#boot"),s=document.body;let l=!1,c=!1,g=0,v=!1,p=0,h=0,b;function m(f){c=!0,e.setAnimationLoop(null),r.querySelector("span").textContent=f,s.classList.add("pending"),s.setAttribute("aria-busy","false"),r.hidden=!1}function _(f){if(c||l||document.hidden)return;const S=p?f-p:0;if(p=f,h=S>(v?350:48)?h+1:0,!v&&h>=14)v=!0,h=0,o.setGlazeEnabled(!1),e.transmissionResolutionScale=.65,u();else if(v&&h>=24)return m("设备暂时无法流畅显示杯子。请关闭其他应用后重新打开。");try{a(f),!c&&n()&&!r.hidden&&(r.hidden=!0,s.classList.remove("pending"),s.setAttribute("aria-busy","false"))}catch(d){console.error(d),m("杯子显示中断，请退出后重新打开。")}}function u(){const{clientWidth:f,clientHeight:S}=i.parentNode;if(!f||!S||c||l)return;const d=Math.min(devicePixelRatio,v?1:1.5,Math.sqrt((v?1e6:2e6)/(f*S)));e.getPixelRatio()!==d&&e.setPixelRatio(d),t()}function L(){p=h=0,e.setAnimationLoop(document.hidden||l||c?null:_)}e.debug.onShaderError=()=>m("设备无法绘制 3D 杯子，请使用支持 WebGL 2 的设备。"),i.addEventListener("webglcontextlost",f=>{if(f.preventDefault(),l=!0,L(),++g>1)return m("3D 画面多次中断，请退出后重新打开。");b=setTimeout(()=>m("画面恢复超时，请退出后重新打开。"),6e3)}),i.addEventListener("webglcontextrestored",()=>{clearTimeout(b),l=!1,u(),L()}),document.addEventListener("visibilitychange",L),window.addEventListener("resize",u),window.ResizeObserver&&new ResizeObserver(u).observe(i.parentNode),u(),L()}const tn=typeof XHS_BUILD<"u"&&XHS_BUILD,on=document.getElementById("viewport");fr(document.getElementById("sound"));xr({left:document.getElementById("left-panel"),right:document.getElementById("right-panel")});const ll=es(),nn=new Qt,Me=new za(28,1,.1,200);let Le;try{Le=pi()}catch(e){throw document.documentElement.classList.remove("gift-boot"),document.getElementById("render-error").hidden=!1,e}Le.setPixelRatio(Math.min(devicePixelRatio,tn?1.5:2));Le.toneMapping=Ia;Le.toneMappingExposure=1;Le.outputColorSpace=vt;on.append(Le.domElement);mi(Le.domElement,document.getElementById("render-error"),()=>_e.restoreReflections());const So=Me.clone(),ue=new ja(So,Le.domElement);ue.enableDamping=!0;ue.enablePan=!1;ue.minDistance=3;ue.maxDistance=6.5;let wo=!1;const qo={target:[0,.98,0],position:[0,1.68,4.5]};function an(){const e=getComputedStyle(Le.domElement).touchAction==="pan-y",{target:o,position:t}=qo,a=Math.atan2(t[2],t[1]-o[1]);ue.minPolarAngle=e?a:.5,ue.maxPolarAngle=e?a:1.6}function cl(){ue.enableDamping=!1,ue.update(),an(),ue.target.fromArray(qo.target),So.position.fromArray(qo.position),ue.update(),ue.enableDamping=!0}cl();const _e=Hs(Le,nn,{clearRefraction:!0,station:!0}),Ue=Ji(nn,Me);_e.finish=Mi(nn,Ue.photoFade);const ul=!0,ot=fs({pipeline:_e,isReady:()=>ul,mobile:ll}),fl=Fr(_e),Je=Dr({mount(e,o){o.classList.add("material"),o.dataset.vessel="squeeze";const t=document.createElement("span"),a=o.querySelector("span");t.className="art",a.className="name",t.append(o.querySelector("i")),o.prepend(t),no("foam-"+e.id,o)}});let ce,ve,da=!1;function ha(e){da=!0;const o=document.getElementById("load-error");o.textContent=e,o.hidden=!1}const dt=hi(Me,_e.liquidCup,ot,Je.state),Vt=ni(_e,ot.state,Je.state,()=>{ot.stop(),Je.stop(),ve==null||ve.stop(),ce==null||ce.stop()},e=>{if(wo=e,e){ue.saveState(),ue.enableZoom=!1;const o=ot.ingredients();for(const t of(ce==null?void 0:ce.pieces)??[])o.push(t.item.id);ve!=null&&ve.cubes.length&&o.push("ice-cubes"),Je.state.flavor&&o.push("foam-"+Je.state.flavor.id),Ue.open(o,So)}else Ue.close(),ue.enableZoom=!0,ue.enableDamping=!1,ue.update(),an(),ue.reset(),ue.enableDamping=!0,Oo()},dt),dl=Ar(_e).then(e=>{ve=e}).catch(e=>{ha("方冰加载失败，请刷新重试。"),console.error(e)}),hl=er().then(e=>{ce=_r(_e,e,ot.jam)}).catch(e=>{ha("小料加载失败，请刷新重试。"),console.error(e)});if(tn)Vs(Ue.picker,Le.domElement,()=>_e.render(Me));else{const e=Promise.all([dl,hl]).then(()=>!ve||!ce?null:{ice:ve,toppings:ce});il({serving:Ue,liquid:ot,foam:Je,finish:Vt,ready:e,cup:_e.liquidCup})}let ho=0;document.addEventListener("visibilitychange",()=>{ho=0});document.getElementById("reset").addEventListener("click",()=>{Vt.reset(),Je.reset(),ve==null||ve.reset(),ce==null||ce.reset(),ot.reset(),Vt.update()});function Oo(){const{clientWidth:e,clientHeight:o}=on;if(!e||!o)return;if(an(),Le.setSize(e,o,!1),Me.aspect=e/o,!wo){const a=getComputedStyle(Le.domElement).touchAction==="pan-y",n=2*Ce.radToDeg(Math.atan(.135/Me.aspect));Me.fov=a?Math.max(28,n):Me.aspect<.7?34:30}Me.updateProjectionMatrix();const t=Math.tan(Ce.degToRad(15))*5.9*Me.aspect;_e.set.fit(Ce.clamp(t*.8,.72,2.6)),wo&&Ue.fit()}function An(e){const o=ho?(e-ho)/1e3:.016666666666666666;ho=e;const t=Math.min(o,.045);if(!document.hidden){if(ue.update(),wo)Ue.frame(e);else{const{x:r,y:s,z:l}=So.position;Me.position.set(0,s,Math.hypot(r,l)),Me.lookAt(ue.target)}_e.setYaw(Ue.packing?0:-ue.getAzimuthalAngle());const a=dt.empty,n=dt.step(Math.min(o,.1),ce==null?void 0:ce.pieces,ve==null?void 0:ve.cubes);!a&&dt.empty&&Ue.emptied();const i=ot.update(t,e,n);ce==null||ce.update(t,Me,n,i),ve==null||ve.update(t,Me,i,ce==null?void 0:ce.pieces,n),Je.update(t),fl.update(dt.foam,i,t),Vt.update(),_e.set.update(t,Vt.step!=="mix",Ue.packing),dt.updateFlow(i),_e.render(Me),dt.place()}}tn?sl(Le,_e,Oo,An,()=>da||ve&&ce):(new ResizeObserver(Oo).observe(on),Le.setAnimationLoop(An));
