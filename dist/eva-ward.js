(()=>{var vb=Object.create;var gd=Object.defineProperty;var hb=Object.getOwnPropertyDescriptor;var gb=Object.getOwnPropertyNames;var pb=Object.getPrototypeOf,yb=Object.prototype.hasOwnProperty;var vo=(e,t,a)=>()=>{if(a)throw a[0];try{return e&&(t=e(e=0)),t}catch(n){throw a=[n],n}};var Dt=(e,t)=>()=>{try{return t||e((t={exports:{}}).exports,t),t.exports}catch(a){throw t=0,a}};var bb=(e,t,a,n)=>{if(t&&typeof t=="object"||typeof t=="function")for(let l of gb(t))!yb.call(e,l)&&l!==a&&gd(e,l,{get:()=>t[l],enumerable:!(n=hb(t,l))||n.enumerable});return e};var ge=(e,t,a)=>(a=e!=null?vb(pb(e)):{},bb(t||!e||!e.__esModule?gd(a,"default",{value:e,enumerable:!0}):a,e));var Nd=Dt(C=>{"use strict";/**
 * @license React
 * react.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var po=Symbol.for("react.transitional.element"),xb=Symbol.for("react.portal"),Sb=Symbol.for("react.fragment"),wb=Symbol.for("react.strict_mode"),Eb=Symbol.for("react.profiler"),Tb=Symbol.for("react.consumer"),Ob=Symbol.for("react.context"),zb=Symbol.for("react.forward_ref"),Ab=Symbol.for("react.suspense"),Mb=Symbol.for("react.memo"),Sd=Symbol.for("react.lazy"),Nb=Symbol.for("react.activity"),_b=Symbol.for("react.view_transition"),pd=Symbol.iterator;function Cb(e){return e===null||typeof e!="object"?null:(e=pd&&e[pd]||e["@@iterator"],typeof e=="function"?e:null)}var wd={isMounted:function(){return!1},enqueueForceUpdate:function(){},enqueueReplaceState:function(){},enqueueSetState:function(){}},Ed=Object.assign,Td={};function An(e,t,a){this.props=e,this.context=t,this.refs=Td,this.updater=a||wd}An.prototype.isReactComponent={};An.prototype.setState=function(e,t){if(typeof e!="object"&&typeof e!="function"&&e!=null)throw Error("takes an object of state variables to update or a function which returns an object of state variables.");this.updater.enqueueSetState(this,e,t,"setState")};An.prototype.forceUpdate=function(e){this.updater.enqueueForceUpdate(this,e,"forceUpdate")};function Od(){}Od.prototype=An.prototype;function yo(e,t,a){this.props=e,this.context=t,this.refs=Td,this.updater=a||wd}var bo=yo.prototype=new Od;bo.constructor=yo;Ed(bo,An.prototype);bo.isPureReactComponent=!0;var yd=Array.isArray;function go(){}var P={H:null,A:null,T:null,S:null},zd=Object.prototype.hasOwnProperty;function xo(e,t,a){var n=a.ref;return{$$typeof:po,type:e,key:t,ref:n!==void 0?n:null,props:a}}function Db(e,t){return xo(e.type,t,e.props)}function So(e){return typeof e=="object"&&e!==null&&e.$$typeof===po}function kb(e){var t={"=":"=0",":":"=2"};return"$"+e.replace(/[=:]/g,function(a){return t[a]})}var bd=/\/+/g;function ho(e,t){return typeof e=="object"&&e!==null&&e.key!=null?kb(""+e.key):t.toString(36)}function Rb(e){switch(e.status){case"fulfilled":return e.value;case"rejected":throw e.reason;default:switch(typeof e.status=="string"?e.then(go,go):(e.status="pending",e.then(function(t){e.status==="pending"&&(e.status="fulfilled",e.value=t)},function(t){e.status==="pending"&&(e.status="rejected",e.reason=t)})),e.status){case"fulfilled":return e.value;case"rejected":throw e.reason}}throw e}function zn(e,t,a,n,l){var u=typeof e;(u==="undefined"||u==="boolean")&&(e=null);var i=!1;if(e===null)i=!0;else switch(u){case"bigint":case"string":case"number":i=!0;break;case"object":switch(e.$$typeof){case po:case xb:i=!0;break;case Sd:return i=e._init,zn(i(e._payload),t,a,n,l)}}if(i)return l=l(e),i=n===""?"."+ho(e,0):n,yd(l)?(a="",i!=null&&(a=i.replace(bd,"$&/")+"/"),zn(l,t,a,"",function(c){return c})):l!=null&&(So(l)&&(l=Db(l,a+(l.key==null||e&&e.key===l.key?"":(""+l.key).replace(bd,"$&/")+"/")+i)),t.push(l)),1;i=0;var r=n===""?".":n+":";if(yd(e))for(var o=0;o<e.length;o++)n=e[o],u=r+ho(n,o),i+=zn(n,t,a,u,l);else if(o=Cb(e),typeof o=="function")for(e=o.call(e),o=0;!(n=e.next()).done;)n=n.value,u=r+ho(n,o++),i+=zn(n,t,a,u,l);else if(u==="object"){if(typeof e.then=="function")return zn(Rb(e),t,a,n,l);throw t=String(e),Error("Objects are not valid as a React child (found: "+(t==="[object Object]"?"object with keys {"+Object.keys(e).join(", ")+"}":t)+"). If you meant to render a collection of children, use an array instead.")}return i}function $u(e,t,a){if(e==null)return e;var n=[],l=0;return zn(e,n,"","",function(u){return t.call(a,u,l++)}),n}function Ub(e){if(e._status===-1){var t=e._result,a=t();a.then(function(n){(e._status===0||e._status===-1)&&(e._status=1,e._result=n,a.status===void 0&&(a.status="fulfilled",a.value=n))},function(n){(e._status===0||e._status===-1)&&(e._status=2,e._result=n,a.status===void 0&&(a.status="rejected",a.reason=n))}),e._status===-1&&(e._status=0,e._result=a)}if(e._status===1)return e._result.default;throw e._result}var xd=typeof reportError=="function"?reportError:function(e){if(typeof window=="object"&&typeof window.ErrorEvent=="function"){var t=new window.ErrorEvent("error",{bubbles:!0,cancelable:!0,message:typeof e=="object"&&e!==null&&typeof e.message=="string"?String(e.message):String(e),error:e});if(!window.dispatchEvent(t))return}else if(typeof process=="object"&&typeof process.emit=="function"){process.emit("uncaughtException",e);return}console.error(e)};function Ad(e){var t=P.T,a={};a.types=t!==null?t.types:null,P.T=a;try{var n=e(),l=P.S;l!==null&&l(a,n),typeof n=="object"&&n!==null&&typeof n.then=="function"&&n.then(go,xd)}catch(u){xd(u)}finally{t!==null&&a.types!==null&&(t.types=a.types),P.T=t}}function Md(e){var t=P.T;if(t!==null){var a=t.types;a===null?t.types=[e]:a.indexOf(e)===-1&&a.push(e)}else Ad(Md.bind(null,e))}var Hb={map:$u,forEach:function(e,t,a){$u(e,function(){t.apply(this,arguments)},a)},count:function(e){var t=0;return $u(e,function(){t++}),t},toArray:function(e){return $u(e,function(t){return t})||[]},only:function(e){if(!So(e))throw Error("React.Children.only expected to receive a single React element child.");return e}};C.Activity=Nb;C.Children=Hb;C.Component=An;C.Fragment=Sb;C.Profiler=Eb;C.PureComponent=yo;C.StrictMode=wb;C.Suspense=Ab;C.ViewTransition=_b;C.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE=P;C.__COMPILER_RUNTIME={__proto__:null,c:function(e){return P.H.useMemoCache(e)}};C.addTransitionType=Md;C.cache=function(e){return function(){return e.apply(null,arguments)}};C.cacheSignal=function(){return null};C.cloneElement=function(e,t,a){if(e==null)throw Error("The argument must be a React element, but you passed "+e+".");var n=Ed({},e.props),l=e.key;if(t!=null)for(u in t.key!==void 0&&(l=""+t.key),t)!zd.call(t,u)||u==="key"||u==="__self"||u==="__source"||u==="ref"&&t.ref===void 0||(n[u]=t[u]);var u=arguments.length-2;if(u===1)n.children=a;else if(1<u){for(var i=Array(u),r=0;r<u;r++)i[r]=arguments[r+2];n.children=i}return xo(e.type,l,n)};C.createContext=function(e){return e={$$typeof:Ob,_currentValue:e,_currentValue2:e,_threadCount:0,Provider:null,Consumer:null},e.Provider=e,e.Consumer={$$typeof:Tb,_context:e},e};C.createElement=function(e,t,a){var n,l={},u=null;if(t!=null)for(n in t.key!==void 0&&(u=""+t.key),t)zd.call(t,n)&&n!=="key"&&n!=="__self"&&n!=="__source"&&(l[n]=t[n]);var i=arguments.length-2;if(i===1)l.children=a;else if(1<i){for(var r=Array(i),o=0;o<i;o++)r[o]=arguments[o+2];l.children=r}if(e&&e.defaultProps)for(n in i=e.defaultProps,i)l[n]===void 0&&(l[n]=i[n]);return xo(e,u,l)};C.createRef=function(){return{current:null}};C.forwardRef=function(e){return{$$typeof:zb,render:e}};C.isValidElement=So;C.lazy=function(e){return{$$typeof:Sd,_payload:{_status:-1,_result:e},_init:Ub}};C.memo=function(e,t){return{$$typeof:Mb,type:e,compare:t===void 0?null:t}};C.startTransition=Ad;C.unstable_useCacheRefresh=function(){return P.H.useCacheRefresh()};C.use=function(e){return P.H.use(e)};C.useActionState=function(e,t,a){return P.H.useActionState(e,t,a)};C.useCallback=function(e,t){return P.H.useCallback(e,t)};C.useContext=function(e){return P.H.useContext(e)};C.useDebugValue=function(){};C.useDeferredValue=function(e,t){return P.H.useDeferredValue(e,t)};C.useEffect=function(e,t){return P.H.useEffect(e,t)};C.useEffectEvent=function(e){return P.H.useEffectEvent(e)};C.useId=function(){return P.H.useId()};C.useImperativeHandle=function(e,t,a){return P.H.useImperativeHandle(e,t,a)};C.useInsertionEffect=function(e,t){return P.H.useInsertionEffect(e,t)};C.useLayoutEffect=function(e,t){return P.H.useLayoutEffect(e,t)};C.useMemo=function(e,t){return P.H.useMemo(e,t)};C.useOptimistic=function(e,t){return P.H.useOptimistic(e,t)};C.useReducer=function(e,t,a){return P.H.useReducer(e,t,a)};C.useRef=function(e){return P.H.useRef(e)};C.useState=function(e){return P.H.useState(e)};C.useSyncExternalStore=function(e,t,a){return P.H.useSyncExternalStore(e,t,a)};C.useTransition=function(){return P.H.useTransition()};C.version="19.3.1"});var It=Dt((Uw,_d)=>{"use strict";_d.exports=Nd()});var Ld=Dt(ne=>{"use strict";/**
 * @license React
 * scheduler.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */function Oo(e,t){var a=e.length;e.push(t);e:for(;0<a;){var n=a-1>>>1,l=e[n];if(0<Iu(l,t))e[n]=t,e[a]=l,a=n;else break e}}function kt(e){return e.length===0?null:e[0]}function ei(e){if(e.length===0)return null;var t=e[0],a=e.pop();if(a!==t){e[0]=a;e:for(var n=0,l=e.length,u=l>>>1;n<u;){var i=2*(n+1)-1,r=e[i],o=i+1,c=e[o];if(0>Iu(r,a))o<l&&0>Iu(c,r)?(e[n]=c,e[o]=a,n=o):(e[n]=r,e[i]=a,n=i);else if(o<l&&0>Iu(c,a))e[n]=c,e[o]=a,n=o;else break e}}return t}function Iu(e,t){var a=e.sortIndex-t.sortIndex;return a!==0?a:e.id-t.id}ne.unstable_now=void 0;typeof performance=="object"&&typeof performance.now=="function"?(Cd=performance,ne.unstable_now=function(){return Cd.now()}):(wo=Date,Dd=wo.now(),ne.unstable_now=function(){return wo.now()-Dd});var Cd,wo,Dd,Pt=[],ga=[],jb=1,dt=null,De=3,zo=!1,Al=!1,Ml=!1,Ao=!1,Ud=typeof setTimeout=="function"?setTimeout:null,Hd=typeof clearTimeout=="function"?clearTimeout:null,kd=typeof setImmediate<"u"?setImmediate:null;function Pu(e){for(var t=kt(ga);t!==null;){if(t.callback===null)ei(ga);else if(t.startTime<=e)ei(ga),t.sortIndex=t.expirationTime,Oo(Pt,t);else break;t=kt(ga)}}function Mo(e){if(Ml=!1,Pu(e),!Al)if(kt(Pt)!==null)Al=!0,Nn||(Nn=!0,Mn());else{var t=kt(ga);t!==null&&No(Mo,t.startTime-e)}}var Nn=!1,Nl=-1,jd=5,qd=-1;function Bd(){return Ao?!0:!(ne.unstable_now()-qd<jd)}function Eo(){if(Ao=!1,Nn){var e=ne.unstable_now();qd=e;var t=!0;try{e:{Al=!1,Ml&&(Ml=!1,Hd(Nl),Nl=-1),zo=!0;var a=De;try{t:{for(Pu(e),dt=kt(Pt);dt!==null&&!(dt.expirationTime>e&&Bd());){var n=dt.callback;if(typeof n=="function"){dt.callback=null,De=dt.priorityLevel;var l=n(dt.expirationTime<=e);if(e=ne.unstable_now(),typeof l=="function"){dt.callback=l,Pu(e),t=!0;break t}dt===kt(Pt)&&ei(Pt),Pu(e)}else ei(Pt);dt=kt(Pt)}if(dt!==null)t=!0;else{var u=kt(ga);u!==null&&No(Mo,u.startTime-e),t=!1}}break e}finally{dt=null,De=a,zo=!1}t=void 0}}finally{t?Mn():Nn=!1}}}var Mn;typeof kd=="function"?Mn=function(){kd(Eo)}:typeof MessageChannel<"u"?(To=new MessageChannel,Rd=To.port2,To.port1.onmessage=Eo,Mn=function(){Rd.postMessage(null)}):Mn=function(){Ud(Eo,0)};var To,Rd;function No(e,t){Nl=Ud(function(){e(ne.unstable_now())},t)}ne.unstable_IdlePriority=5;ne.unstable_ImmediatePriority=1;ne.unstable_LowPriority=4;ne.unstable_NormalPriority=3;ne.unstable_Profiling=null;ne.unstable_UserBlockingPriority=2;ne.unstable_cancelCallback=function(e){e.callback=null};ne.unstable_forceFrameRate=function(e){0>e||125<e?console.error("forceFrameRate takes a positive int between 0 and 125, forcing frame rates higher than 125 fps is not supported"):jd=0<e?Math.floor(1e3/e):5};ne.unstable_getCurrentPriorityLevel=function(){return De};ne.unstable_next=function(e){switch(De){case 1:case 2:case 3:var t=3;break;default:t=De}var a=De;De=t;try{return e()}finally{De=a}};ne.unstable_requestPaint=function(){Ao=!0};ne.unstable_runWithPriority=function(e,t){switch(e){case 1:case 2:case 3:case 4:case 5:break;default:e=3}var a=De;De=e;try{return t()}finally{De=a}};ne.unstable_scheduleCallback=function(e,t,a){var n=ne.unstable_now();switch(typeof a=="object"&&a!==null?(a=a.delay,a=typeof a=="number"&&0<a?n+a:n):a=n,e){case 1:var l=-1;break;case 2:l=250;break;case 5:l=1073741823;break;case 4:l=1e4;break;default:l=5e3}return l=a+l,e={id:jb++,callback:t,priorityLevel:e,startTime:a,expirationTime:l,sortIndex:-1},a>n?(e.sortIndex=a,Oo(ga,e),kt(Pt)===null&&e===kt(ga)&&(Ml?(Hd(Nl),Nl=-1):Ml=!0,No(Mo,a-n))):(e.sortIndex=l,Oo(Pt,e),Al||zo||(Al=!0,Nn||(Nn=!0,Mn()))),e};ne.unstable_shouldYield=Bd;ne.unstable_wrapCallback=function(e){var t=De;return function(){var a=De;De=t;try{return e.apply(this,arguments)}finally{De=a}}}});var Gd=Dt((jw,Yd)=>{"use strict";Yd.exports=Ld()});var Qd=Dt(ke=>{"use strict";/**
 * @license React
 * react-dom.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var qb=It();function Xd(e){var t="https://react.dev/errors/"+e;if(1<arguments.length){t+="?args[]="+encodeURIComponent(arguments[1]);for(var a=2;a<arguments.length;a++)t+="&args[]="+encodeURIComponent(arguments[a])}return"Minified React error #"+e+"; visit "+t+" for the full message or use the non-minified dev environment for full errors and additional helpful warnings."}function pa(){}var je={d:{f:pa,r:function(){throw Error(Xd(522))},D:pa,C:pa,L:pa,m:pa,X:pa,S:pa,M:pa},p:0,findDOMNode:null},Bb=Symbol.for("react.portal"),Lb=Symbol.for("react.recoverable"),Vd=Symbol.for("react.optimistic_key");function Yb(e,t,a){var n=3<arguments.length&&arguments[3]!==void 0?arguments[3]:null;return{$$typeof:Bb,key:n==null?null:n===Vd?Vd:""+n,children:e,containerInfo:t,implementation:a}}var _l=qb.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE;function ti(e,t){if(e==="font")return"";if(typeof t=="string")return t==="use-credentials"?t:""}ke.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE=je;ke.browser=function(e){return{$$typeof:Lb,_reason:e}};ke.createPortal=function(e,t){var a=2<arguments.length&&arguments[2]!==void 0?arguments[2]:null;if(!t||t.nodeType!==1&&t.nodeType!==9&&t.nodeType!==11)throw Error(Xd(299));return Yb(e,t,null,a)};ke.flushSync=function(e){var t=_l.T,a=je.p;try{if(_l.T=null,je.p=2,e)return e()}finally{_l.T=t,je.p=a,je.d.f()}};ke.preconnect=function(e,t){typeof e=="string"&&(t?(t=t.crossOrigin,t=typeof t=="string"?t==="use-credentials"?t:"":void 0):t=null,je.d.C(e,t))};ke.prefetchDNS=function(e){typeof e=="string"&&je.d.D(e)};ke.preinit=function(e,t){if(typeof e=="string"&&t&&typeof t.as=="string"){var a=t.as,n=ti(a,t.crossOrigin),l=typeof t.integrity=="string"?t.integrity:void 0,u=typeof t.fetchPriority=="string"?t.fetchPriority:void 0;a==="style"?je.d.S(e,typeof t.precedence=="string"?t.precedence:void 0,{crossOrigin:n,integrity:l,fetchPriority:u}):a==="script"&&je.d.X(e,{crossOrigin:n,integrity:l,fetchPriority:u,nonce:typeof t.nonce=="string"?t.nonce:void 0})}};ke.preinitModule=function(e,t){if(typeof e=="string")if(typeof t=="object"&&t!==null){if(t.as==null||t.as==="script"){var a=ti(t.as,t.crossOrigin);je.d.M(e,{crossOrigin:a,integrity:typeof t.integrity=="string"?t.integrity:void 0,nonce:typeof t.nonce=="string"?t.nonce:void 0,fetchPriority:typeof t.fetchPriority=="string"?t.fetchPriority:void 0})}}else t==null&&je.d.M(e)};ke.preload=function(e,t){if(typeof e=="string"&&typeof t=="object"&&t!==null&&typeof t.as=="string"){var a=t.as,n=ti(a,t.crossOrigin);je.d.L(e,a,{crossOrigin:n,integrity:typeof t.integrity=="string"?t.integrity:void 0,nonce:typeof t.nonce=="string"?t.nonce:void 0,type:typeof t.type=="string"?t.type:void 0,fetchPriority:typeof t.fetchPriority=="string"?t.fetchPriority:void 0,referrerPolicy:typeof t.referrerPolicy=="string"?t.referrerPolicy:void 0,imageSrcSet:typeof t.imageSrcSet=="string"?t.imageSrcSet:void 0,imageSizes:typeof t.imageSizes=="string"?t.imageSizes:void 0,media:typeof t.media=="string"?t.media:void 0})}};ke.preloadModule=function(e,t){if(typeof e=="string")if(t){var a=ti(t.as,t.crossOrigin);je.d.m(e,{as:typeof t.as=="string"&&t.as!=="script"?t.as:void 0,crossOrigin:a,integrity:typeof t.integrity=="string"?t.integrity:void 0,nonce:typeof t.nonce=="string"?t.nonce:void 0,fetchPriority:typeof t.fetchPriority=="string"?t.fetchPriority:void 0})}else je.d.m(e)};ke.requestFormReset=function(e){je.d.r(e)};ke.unstable_batchedUpdates=function(e,t){return e(t)};ke.useFormState=function(e,t,a){return _l.H.useFormState(e,t,a)};ke.useFormStatus=function(){return _l.H.useHostTransitionStatus()};ke.version="19.3.1"});var Jd=Dt((Bw,Kd)=>{"use strict";function Zd(){if(!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__>"u"||typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE!="function"))try{__REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(Zd)}catch(e){console.error(e)}}Zd(),Kd.exports=Qd()});var Rg=Dt(Hr=>{"use strict";/**
 * @license React
 * react-dom-client.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var be=Gd(),k0=It(),Gb=Jd();function S(e){var t="https://react.dev/errors/"+e;if(1<arguments.length){t+="?args[]="+encodeURIComponent(arguments[1]);for(var a=2;a<arguments.length;a++)t+="&args[]="+encodeURIComponent(arguments[a])}return"Minified React error #"+e+"; visit "+t+" for the full message or use the non-minified dev environment for full errors and additional helpful warnings."}function R0(e){return!(!e||e.nodeType!==1&&e.nodeType!==9&&e.nodeType!==11)}function pu(e){for(var t=e,a=t;a&&!a.alternate;)t=a,(t.flags&4098)!==0&&(e=t.return),a=t.return;for(;t.return;)t=t.return;return t.tag===3?e:null}function U0(e){if(e.tag===13){var t=e.memoizedState;if(t===null&&(e=e.alternate,e!==null&&(t=e.memoizedState)),t!==null)return t.dehydrated}return null}function H0(e){if(e.tag===31){var t=e.memoizedState;if(t===null&&(e=e.alternate,e!==null&&(t=e.memoizedState)),t!==null)return t.dehydrated}return null}function Fd(e){if(pu(e)!==e)throw Error(S(188))}function Vb(e){var t=e.alternate;if(!t){if(t=pu(e),t===null)throw Error(S(188));return t!==e?null:e}for(var a=e,n=t;;){var l=a.return;if(l===null)break;var u=l.alternate;if(u===null){if(n=l.return,n!==null){a=n;continue}break}if(l.child===u.child){for(u=l.child;u;){if(u===a)return Fd(l),e;if(u===n)return Fd(l),t;u=u.sibling}throw Error(S(188))}if(a.return!==n.return)a=l,n=u;else{for(var i=!1,r=l.child;r;){if(r===a){i=!0,a=l,n=u;break}if(r===n){i=!0,n=l,a=u;break}r=r.sibling}if(!i){for(r=u.child;r;){if(r===a){i=!0,a=u,n=l;break}if(r===n){i=!0,n=u,a=l;break}r=r.sibling}if(!i)throw Error(S(189))}}if(a.alternate!==n)throw Error(S(190))}if(a.tag!==3)throw Error(S(188));return a.stateNode.current===a?e:t}function j0(e){var t=e.tag;if(t===5||t===26||t===27||t===6)return e;for(e=e.child;e!==null;){if(t=j0(e),t!==null)return t;e=e.sibling}return null}function Fe(e,t,a,n,l,u){for(;e!==null;){if((e.tag===5||e.tag===27||e.tag===6)&&a(e,n,l,u)||(e.tag!==22||e.memoizedState===null)&&(t||e.tag!==5&&e.tag!==27)&&Fe(e.child,t,a,n,l,u))return!0;e=e.sibling}return!1}function pn(e){for(e=e.return;e!==null;){if(e.tag===3||e.tag===5||e.tag===27)return e;e=e.return}return null}function Wd(e){var t=!1;for(e=e.return;e!==null&&(e.tag===4&&(t=!0),!(e.tag===3||e.tag===5||e.tag===27));)e=e.return;return t}function q0(e){var t=[null,null],a=pn(e);return a===null||B0(t,e,a.child,{foundSelf:!1}),t}function B0(e,t,a,n){for(;a!==null;){if(a===t)n.foundSelf=!0;else if(a.tag===5||a.tag===27||a.tag===6){if(n.foundSelf)return e[1]=a,!0;e[0]=a}else if((a.tag!==22||a.memoizedState===null)&&B0(e,t,a.child,n))return!0;a=a.sibling}return!1}function ye(e){switch(e.tag){case 5:case 27:case 6:return e.stateNode;case 3:return e.stateNode.containerInfo;default:throw Error(S(559))}}var Hn=null,rc=null;function Xb(e,t,a){return e===a?!0:e===t?(Hn=e,!0):!1}function Qb(e,t,a){return e===a?(rc=e,!1):e===t?(rc!==null&&(Hn=e),!0):!1}function $d(e){if(e===null)return null;do e=e===null?null:e.return;while(e&&e.tag!==5&&e.tag!==27&&e.tag!==3);return e||null}function oc(e,t,a){for(var n=0,l=e;l;l=a(l))n++;l=0;for(var u=t;u;u=a(u))l++;for(;0<n-l;)e=a(e),n--;for(;0<l-n;)t=a(t),l--;for(;n--;){if(e===t||t!==null&&e===t.alternate)return e;e=a(e),t=a(t)}return null}var $=Object.assign,Zb=Symbol.for("react.element"),ai=Symbol.for("react.transitional.element"),jl=Symbol.for("react.portal"),jn=Symbol.for("react.fragment"),L0=Symbol.for("react.strict_mode"),cc=Symbol.for("react.profiler"),Y0=Symbol.for("react.consumer"),Bt=Symbol.for("react.context"),ys=Symbol.for("react.forward_ref"),sc=Symbol.for("react.suspense"),fc=Symbol.for("react.suspense_list"),bs=Symbol.for("react.memo"),Sa=Symbol.for("react.lazy"),dc=Symbol.for("react.activity"),Kb=Symbol.for("react.legacy_hidden"),Jb=Symbol.for("react.memo_cache_sentinel"),mc=Symbol.for("react.view_transition"),Fb=Symbol.for("react.recoverable"),Id=Symbol.iterator;function Cl(e){return e===null||typeof e!="object"?null:(e=Id&&e[Id]||e["@@iterator"],typeof e=="function"?e:null)}var Wb=Symbol.for("react.client.reference");function vc(e){if(e==null)return null;if(typeof e=="function")return e.$$typeof===Wb?null:e.displayName||e.name||null;if(typeof e=="string")return e;switch(e){case jn:return"Fragment";case cc:return"Profiler";case L0:return"StrictMode";case sc:return"Suspense";case fc:return"SuspenseList";case dc:return"Activity";case mc:return"ViewTransition"}if(typeof e=="object")switch(e.$$typeof){case jl:return"Portal";case Bt:return e.displayName||"Context";case Y0:return(e._context.displayName||"Context")+".Consumer";case ys:var t=e.render;return e=e.displayName,e||(e=t.displayName||t.name||"",e=e!==""?"ForwardRef("+e+")":"ForwardRef"),e;case bs:return t=e.displayName||null,t!==null?t:vc(e.type)||"Memo";case Sa:t=e._payload,e=e._init;try{return vc(e(t))}catch{}}return null}var ql=Array.isArray,N=k0.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE,G=Gb.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE,nn={pending:!1,data:null,method:null,action:null},hc=[],qn=-1;function Zt(e){return{current:e}}function Me(e){0>qn||(e.current=hc[qn],hc[qn]=null,qn--)}function ae(e,t){qn++,hc[qn]=e.current,e.current=t}var Vt=Zt(null),tu=Zt(null),_a=Zt(null),Gi=Zt(null);function Vi(e,t){switch(ae(_a,t),ae(tu,e),ae(Vt,null),t.nodeType){case 9:case 11:e=(e=t.documentElement)&&(e=e.namespaceURI)?d0(e):0;break;default:if(e=t.tagName,t=t.namespaceURI)t=d0(t),e=cg(t,e);else switch(e){case"svg":e=1;break;case"math":e=2;break;default:e=0}}Me(Vt),ae(Vt,e)}function ll(){Me(Vt),Me(tu),Me(_a)}function gc(e){var t=e.memoizedState;t!==null&&(vl._currentValue=t.memoizedState,ae(Gi,e)),t=Vt.current;var a=cg(t,e.type);t!==a&&(ae(tu,e),ae(Vt,a))}function Xi(e){tu.current===e&&(Me(Vt),Me(tu)),Gi.current===e&&(Me(Gi),vl._currentValue=nn)}var _o,Pd;function ba(e){if(_o===void 0)try{throw Error()}catch(a){var t=a.stack.trim().match(/\n( *(at )?)/);_o=t&&t[1]||"",Pd=-1<a.stack.indexOf(`
    at`)?" (<anonymous>)":-1<a.stack.indexOf("@")?"@unknown:0:0":""}return`
`+_o+e+Pd}var Co=!1;function Do(e,t){if(!e||Co)return"";Co=!0;var a=Error.prepareStackTrace;Error.prepareStackTrace=void 0;try{var n={DetermineComponentFrameRoot:function(){try{if(t){var h=function(){throw Error()};if(Object.defineProperty(h.prototype,"props",{set:function(){throw Error()}}),typeof Reflect=="object"&&Reflect.construct){try{Reflect.construct(h,[])}catch(p){var s=p}Reflect.construct(e,[],h)}else{try{h.call()}catch(p){s=p}h=!1;try{var m=Object.getOwnPropertyDescriptor(e.prototype,"props");Object.defineProperty(e.prototype,"props",{configurable:!0,set:function(){throw Error()}}),h=!0,new e}finally{h&&(m!==void 0?Object.defineProperty(e.prototype,"props",m):delete e.prototype.props)}}}else{try{throw Error()}catch(p){s=p}(h=e())&&typeof h.catch=="function"&&h.catch(function(){})}}catch(p){if(p&&s&&typeof p.stack=="string")return[p.stack,s.stack]}return[null,null]}};n.DetermineComponentFrameRoot.displayName="DetermineComponentFrameRoot";var l=Object.getOwnPropertyDescriptor(n.DetermineComponentFrameRoot,"name");l&&l.configurable&&Object.defineProperty(n.DetermineComponentFrameRoot,"name",{value:"DetermineComponentFrameRoot"});var u=n.DetermineComponentFrameRoot(),i=u[0],r=u[1];if(i&&r){var o=i.split(`
`),c=r.split(`
`);for(l=n=0;n<o.length&&!o[n].includes("DetermineComponentFrameRoot");)n++;for(;l<c.length&&!c[l].includes("DetermineComponentFrameRoot");)l++;if(n===o.length||l===c.length)for(n=o.length-1,l=c.length-1;1<=n&&0<=l&&o[n]!==c[l];)l--;for(;1<=n&&0<=l;n--,l--)if(o[n]!==c[l]){if(n!==1||l!==1)do if(n--,l--,0>l||o[n]!==c[l]){var f=`
`+o[n].replace(" at new "," at ");return e.displayName&&f.includes("<anonymous>")&&(f=f.replace("<anonymous>",e.displayName)),f}while(1<=n&&0<=l);break}}}finally{Co=!1,Error.prepareStackTrace=a}return(a=e?e.displayName||e.name:"")?ba(a):""}function $b(e,t){switch(e.tag){case 26:case 27:case 5:return ba(e.type);case 16:return ba("Lazy");case 13:return e.child!==t&&t!==null?ba("Suspense Fallback"):ba("Suspense");case 19:return ba("SuspenseList");case 0:case 15:return Do(e.type,!1);case 11:return Do(e.type.render,!1);case 1:return Do(e.type,!0);case 31:return ba("Activity");case 30:return ba("ViewTransition");default:return""}}function em(e){try{var t="",a=null;do t+=$b(e,a),a=e,e=e.return;while(e);return t}catch(n){return`
Error generating stack: `+n.message+`
`+n.stack}}var pc=Object.prototype.hasOwnProperty,xs=be.unstable_scheduleCallback,ko=be.unstable_cancelCallback,Ib=be.unstable_shouldYield,Pb=be.unstable_requestPaint,lt=be.unstable_now,e1=be.unstable_getCurrentPriorityLevel,G0=be.unstable_ImmediatePriority,V0=be.unstable_UserBlockingPriority,Qi=be.unstable_NormalPriority,t1=be.unstable_LowPriority,X0=be.unstable_IdlePriority,a1=be.log,n1=be.unstable_setDisableYieldValue,yu=null,ut=null;function Ta(e){if(typeof a1=="function"&&n1(e),ut&&typeof ut.setStrictMode=="function")try{ut.setStrictMode(yu,e)}catch{}}var it=Math.clz32?Math.clz32:i1,l1=Math.log,u1=Math.LN2;function i1(e){return e>>>=0,e===0?32:31-(l1(e)/u1|0)|0}var ni=256,li=262144,ui=4194304;function Ia(e){var t=e&42;if(t!==0)return t;switch(e&-e){case 1:return 1;case 2:return 2;case 4:return 4;case 8:return 8;case 16:return 16;case 32:return 32;case 64:return 64;case 128:return 128;case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:return e&-e;case 262144:case 524288:case 1048576:case 2097152:return e&3932160;case 4194304:case 8388608:case 16777216:case 33554432:return e&62914560;case 67108864:return 67108864;case 134217728:return 134217728;case 268435456:return 268435456;case 536870912:return 536870912;case 1073741824:return 0;default:return e}}function pr(e,t,a){var n=e.pendingLanes;if(n===0)return 0;var l=0,u=e.suspendedLanes,i=e.pingedLanes;e=e.warmLanes;var r=n&134217727;return r!==0?(n=r&~u,n!==0?l=Ia(n):(i&=r,i!==0?l=Ia(i):a||(a=r&~e,a!==0&&(l=Ia(a))))):(r=n&~u,r!==0?l=Ia(r):i!==0?l=Ia(i):a||(a=n&~e,a!==0&&(l=Ia(a)))),l===0?0:t!==0&&t!==l&&(t&u)===0&&(u=l&-l,a=t&-t,u>=a||u===32&&(a&4194048)!==0)?t:l}function bu(e,t){return(e.pendingLanes&~(e.suspendedLanes&~e.pingedLanes)&t)===0}function Q0(e,t){(t&8)!==0&&(t|=t&32);var a=e.entangledLanes;if(a!==0)for(e=e.entanglements,a&=t;0<a;){var n=31-it(a),l=1<<n;t|=e[n],a&=~l}return t}function r1(e,t){switch(e){case 1:case 2:case 4:case 8:case 64:return t+250;case 16:case 32:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:return t+5e3;case 4194304:case 8388608:case 16777216:case 33554432:return-1;case 67108864:case 134217728:case 268435456:case 536870912:case 1073741824:return-1;default:return-1}}function Z0(){var e=ui;return ui<<=1,(ui&62914560)===0&&(ui=4194304),e}function Ro(e){for(var t=[],a=0;31>a;a++)t.push(e);return t}function xu(e,t){e.pendingLanes|=t,t!==268435456&&(e.suspendedLanes=0,e.pingedLanes=0,e.warmLanes=0)}function o1(e,t,a,n,l,u){var i=e.pendingLanes;e.pendingLanes=a,e.suspendedLanes=0,e.pingedLanes=0,e.warmLanes=0,e.expiredLanes&=a,e.entangledLanes&=a,e.errorRecoveryDisabledLanes&=a,e.shellSuspendCounter=0;var r=e.entanglements,o=e.expirationTimes,c=e.hiddenUpdates;for(a=i&~a;0<a;){var f=31-it(a),h=1<<f;r[f]=0,o[f]=-1;var s=c[f];if(s!==null)for(c[f]=null,f=0;f<s.length;f++){var m=s[f];m!==null&&(m.lane&=-536870913)}a&=~h}n!==0&&K0(e,n,0),u!==0&&l===0&&e.tag!==0&&(e.suspendedLanes|=u&~(i&~t))}function K0(e,t,a){e.pendingLanes|=t,e.suspendedLanes&=~t;var n=31-it(t);e.entangledLanes|=t,e.entanglements[n]=e.entanglements[n]|1073741824|a&261930}function J0(e,t){var a=e.entangledLanes|=t;for(e=e.entanglements;a;){var n=31-it(a),l=1<<n;l&t|e[n]&t&&(e[n]|=t),a&=~l}}function F0(e,t){var a=t&-t;return a=(a&42)!==0?1:Ss(a),(a&(e.suspendedLanes|t))!==0?0:a}function Ss(e){switch(e){case 2:e=1;break;case 8:e=4;break;case 32:e=16;break;case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:case 4194304:case 8388608:case 16777216:case 33554432:e=128;break;case 268435456:e=134217728;break;default:e=0}return e}function ws(e){return e&=-e,2<e?8<e?(e&134217727)!==0?32:268435456:8:2}function W0(){var e=G.p;return e!==0?e:(e=window.event,e===void 0?32:Cg(e.type))}function tm(e,t){var a=G.p;try{return G.p=e,t()}finally{G.p=a}}var da=Math.random().toString(36).slice(2),ze="__reactFiber$"+da,We="__reactProps$"+da,pl="__reactContainer$"+da,am="__reactEvents$"+da,c1="__reactListeners$"+da,s1="__reactHandles$"+da,nm="__reactResources$"+da,Su="__reactMarker$"+da,Zi="__reactLoad$"+da;function yr(e){delete e[ze],delete e[We],delete e[c1],delete e[s1]}function tn(e){var t;if(t=e[ze])return t;for(var a=e.parentNode;a;){if(t=a[pl]||a[ze]){if(a=t.alternate,t.child!==null||a!==null&&a.child!==null)for(e=x0(e);e!==null;){if(a=e[ze])return a;e=x0(e)}return t}e=a,a=e.parentNode}return null}function yl(e){if(e=e[ze]||e[pl]){var t=e.tag;if(t===5||t===6||t===13||t===31||t===26||t===27||t===3)return e}return null}function Bl(e){var t=e.tag;if(t===5||t===26||t===27||t===6)return e.stateNode;throw Error(S(33))}function Jn(e){var t=e[nm];return t||(t=e[nm]={hoistableStyles:new Map,hoistableScripts:new Map}),t}function we(e){e[Su]=!0}function $0(e){e[Zi]=void 0}var I0=new Set,P0={};function yn(e,t){ul(e,t),ul(e+"Capture",t)}function ul(e,t){for(P0[e]=t,e=0;e<t.length;e++)I0.add(t[e])}var f1=RegExp("^[:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD][:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD\\-.0-9\\u00B7\\u0300-\\u036F\\u203F-\\u2040]*$"),lm={},um={};function d1(e){return pc.call(um,e)?!0:pc.call(lm,e)?!1:f1.test(e)?um[e]=!0:(lm[e]=!0,!1)}var L=!1;function im(){var e=L;return L=!1,e}function Ei(e,t,a){if(d1(t))if(a===null)e.removeAttribute(t);else{switch(typeof a){case"undefined":case"function":case"symbol":e.removeAttribute(t);return;case"boolean":var n=t.toLowerCase().slice(0,5);if(n!=="data-"&&n!=="aria-"){e.removeAttribute(t);return}}e.setAttribute(t,a)}}function ii(e,t,a){if(a===null)e.removeAttribute(t);else{switch(typeof a){case"undefined":case"function":case"symbol":case"boolean":e.removeAttribute(t);return}e.setAttribute(t,a)}}function ea(e,t,a,n){if(n===null)e.removeAttribute(a);else{switch(typeof n){case"undefined":case"function":case"symbol":case"boolean":e.removeAttribute(a);return}e.setAttributeNS(t,a,n)}}function et(e){switch(typeof e){case"bigint":case"boolean":case"number":case"string":case"undefined":return e;case"object":return e;default:return""}}function ev(e){var t=e.type;return(e=e.nodeName)&&e.toLowerCase()==="input"&&(t==="checkbox"||t==="radio")}function m1(e,t,a){var n=Object.getOwnPropertyDescriptor(e.constructor.prototype,t);if(!e.hasOwnProperty(t)&&typeof n<"u"&&typeof n.get=="function"&&typeof n.set=="function"){var l=n.get,u=n.set;return Object.defineProperty(e,t,{configurable:!0,get:function(){return l.call(this)},set:function(i){a=""+i,u.call(this,i)}}),Object.defineProperty(e,t,{enumerable:n.enumerable}),{getValue:function(){return a},setValue:function(i){a=""+i},stopTracking:function(){e._valueTracker=null,delete e[t]}}}}function yc(e){if(!e._valueTracker){var t=ev(e)?"checked":"value";e._valueTracker=m1(e,t,""+e[t])}}function tv(e){if(!e)return!1;var t=e._valueTracker;if(!t)return!0;var a=t.getValue(),n="";return e&&(n=ev(e)?e.checked?"true":"false":e.value),e=n,e!==a?(t.setValue(e),!0):!1}var v1=/[\n"\\]/g;function pt(e){return e.replace(v1,function(t){return"\\"+t.charCodeAt(0).toString(16)+" "})}function bc(e,t,a,n,l,u,i,r){e.name="",i!=null&&typeof i!="function"&&typeof i!="symbol"&&typeof i!="boolean"?e.type=i:e.removeAttribute("type"),t!=null?i==="number"?(t===0&&e.value===""||e.value!=t)&&(e.value=""+et(t)):e.value!==""+et(t)&&(e.value=""+et(t)):i!=="submit"&&i!=="reset"||e.removeAttribute("value"),t!=null?i==="number"&&e.value==t?Uo(e,et(e.value)):Uo(e,et(t)):a!=null?Uo(e,et(a)):n!=null&&e.removeAttribute("value"),l==null&&u!=null&&(e.defaultChecked=!!u),l!=null&&(e.checked=l&&typeof l!="function"&&typeof l!="symbol"),r!=null&&typeof r!="function"&&typeof r!="symbol"&&typeof r!="boolean"?e.name=""+et(r):e.removeAttribute("name")}function av(e,t,a,n,l,u,i,r){if(u!=null&&typeof u!="function"&&typeof u!="symbol"&&typeof u!="boolean"&&(e.type=u),t!=null||a!=null){if(!(u!=="submit"&&u!=="reset"||t!=null)){yc(e);return}a=a!=null?""+et(a):"",t=t!=null?""+et(t):a,r||t===e.value||(e.value=t),e.defaultValue=t}n=n??l,n=typeof n!="function"&&typeof n!="symbol"&&!!n,e.checked=r?e.checked:!!n,e.defaultChecked=!!n,i!=null&&typeof i!="function"&&typeof i!="symbol"&&typeof i!="boolean"&&(e.name=i),yc(e)}function Uo(e,t){e.defaultValue!==""+t&&(e.defaultValue=""+t)}function Fn(e,t,a,n){if(e=e.options,t){t={};for(var l=0;l<a.length;l++)t["$"+a[l]]=!0;for(a=0;a<e.length;a++)l=t.hasOwnProperty("$"+e[a].value),e[a].selected!==l&&(e[a].selected=l),l&&n&&(e[a].defaultSelected=!0)}else{for(a=""+et(a),t=null,l=0;l<e.length;l++){if(e[l].value===a){e[l].selected=!0,n&&(e[l].defaultSelected=!0);return}t!==null||e[l].disabled||(t=e[l])}t!==null&&(t.selected=!0)}}function nv(e,t,a){if(t!=null&&(t=""+et(t),t!==e.value&&(e.value=t),a==null)){e.defaultValue!==t&&(e.defaultValue=t);return}e.defaultValue=a!=null?""+et(a):""}function lv(e,t,a,n){if(t==null){if(n!=null){if(a!=null)throw Error(S(92));if(ql(n)){if(1<n.length)throw Error(S(93));n=n[0]}a=n}a==null&&(a=""),t=a}a=et(t),e.defaultValue=a,n=e.textContent,n===a&&n!==""&&n!==null&&(e.value=n),yc(e)}function il(e,t){if(t){var a=e.firstChild;if(a&&a===e.lastChild&&a.nodeType===3){a.nodeValue=t;return}}e.textContent=t}var h1=new Set("animationIterationCount aspectRatio borderImageOutset borderImageSlice borderImageWidth boxFlex boxFlexGroup boxOrdinalGroup columnCount columns flex flexGrow flexPositive flexShrink flexNegative flexOrder gridArea gridRow gridRowEnd gridRowSpan gridRowStart gridColumn gridColumnEnd gridColumnSpan gridColumnStart fontWeight lineClamp lineHeight opacity order orphans scale tabSize widows zIndex zoom fillOpacity floodOpacity stopOpacity strokeDasharray strokeDashoffset strokeMiterlimit strokeOpacity strokeWidth MozAnimationIterationCount MozBoxFlex MozBoxFlexGroup MozLineClamp msAnimationIterationCount msFlex msZoom msFlexGrow msFlexNegative msFlexOrder msFlexPositive msFlexShrink msGridColumn msGridColumnSpan msGridRow msGridRowSpan WebkitAnimationIterationCount WebkitBoxFlex WebKitBoxFlexGroup WebkitBoxOrdinalGroup WebkitColumnCount WebkitColumns WebkitFlex WebkitFlexGrow WebkitFlexPositive WebkitFlexShrink WebkitLineClamp".split(" "));function rm(e,t,a){var n=t.indexOf("--")===0;a==null||typeof a=="boolean"||a===""?n?e.setProperty(t,""):t==="float"?e.cssFloat="":e[t]="":n?e.setProperty(t,a):typeof a!="number"||a===0||h1.has(t)?t==="float"?e.cssFloat=a:e[t]=(""+a).trim():e[t]=a+"px"}function uv(e,t,a){if(t!=null&&typeof t!="object")throw Error(S(62));if(e=e.style,a!=null){for(var n in a)!a.hasOwnProperty(n)||t!=null&&t.hasOwnProperty(n)||(n.indexOf("--")===0?e.setProperty(n,""):n==="float"?e.cssFloat="":e[n]="",L=!0);for(var l in t)n=t[l],t.hasOwnProperty(l)&&a[l]!==n&&(rm(e,l,n),L=!0)}else for(var u in t)t.hasOwnProperty(u)&&rm(e,u,t[u])}function Es(e){if(e.indexOf("-")===-1)return!1;switch(e){case"annotation-xml":case"color-profile":case"font-face":case"font-face-src":case"font-face-uri":case"font-face-format":case"font-face-name":case"missing-glyph":return!1;default:return!0}}var g1=new Map([["acceptCharset","accept-charset"],["htmlFor","for"],["httpEquiv","http-equiv"],["crossOrigin","crossorigin"],["accentHeight","accent-height"],["alignmentBaseline","alignment-baseline"],["arabicForm","arabic-form"],["baselineShift","baseline-shift"],["capHeight","cap-height"],["clipPath","clip-path"],["clipRule","clip-rule"],["colorInterpolation","color-interpolation"],["colorInterpolationFilters","color-interpolation-filters"],["colorProfile","color-profile"],["colorRendering","color-rendering"],["dominantBaseline","dominant-baseline"],["enableBackground","enable-background"],["fillOpacity","fill-opacity"],["fillRule","fill-rule"],["floodColor","flood-color"],["floodOpacity","flood-opacity"],["fontFamily","font-family"],["fontSize","font-size"],["fontSizeAdjust","font-size-adjust"],["fontStretch","font-stretch"],["fontStyle","font-style"],["fontVariant","font-variant"],["fontWeight","font-weight"],["glyphName","glyph-name"],["glyphOrientationHorizontal","glyph-orientation-horizontal"],["glyphOrientationVertical","glyph-orientation-vertical"],["horizAdvX","horiz-adv-x"],["horizOriginX","horiz-origin-x"],["imageRendering","image-rendering"],["letterSpacing","letter-spacing"],["lightingColor","lighting-color"],["markerEnd","marker-end"],["markerMid","marker-mid"],["markerStart","marker-start"],["maskType","mask-type"],["overlinePosition","overline-position"],["overlineThickness","overline-thickness"],["paintOrder","paint-order"],["panose-1","panose-1"],["pointerEvents","pointer-events"],["renderingIntent","rendering-intent"],["shapeRendering","shape-rendering"],["stopColor","stop-color"],["stopOpacity","stop-opacity"],["strikethroughPosition","strikethrough-position"],["strikethroughThickness","strikethrough-thickness"],["strokeDasharray","stroke-dasharray"],["strokeDashoffset","stroke-dashoffset"],["strokeLinecap","stroke-linecap"],["strokeLinejoin","stroke-linejoin"],["strokeMiterlimit","stroke-miterlimit"],["strokeOpacity","stroke-opacity"],["strokeWidth","stroke-width"],["textAnchor","text-anchor"],["textDecoration","text-decoration"],["textRendering","text-rendering"],["transformOrigin","transform-origin"],["underlinePosition","underline-position"],["underlineThickness","underline-thickness"],["unicodeBidi","unicode-bidi"],["unicodeRange","unicode-range"],["unitsPerEm","units-per-em"],["vAlphabetic","v-alphabetic"],["vHanging","v-hanging"],["vIdeographic","v-ideographic"],["vMathematical","v-mathematical"],["vectorEffect","vector-effect"],["vertAdvY","vert-adv-y"],["vertOriginX","vert-origin-x"],["vertOriginY","vert-origin-y"],["wordSpacing","word-spacing"],["writingMode","writing-mode"],["xmlnsXlink","xmlns:xlink"],["xHeight","x-height"]]),p1=/^[\u0000-\u001F ]*j[\r\n\t]*a[\r\n\t]*v[\r\n\t]*a[\r\n\t]*s[\r\n\t]*c[\r\n\t]*r[\r\n\t]*i[\r\n\t]*p[\r\n\t]*t[\r\n\t]*:/i;function Ti(e){return p1.test(""+e)?"javascript:throw new Error('React has blocked a javascript: URL as a security precaution.')":e}function Lt(){}var xc=null;function Ts(e){return e=e.target||e.srcElement||window,e.correspondingUseElement&&(e=e.correspondingUseElement),e.nodeType===3?e.parentNode:e}var Bn=null,Wn=null;function om(e){var t=yl(e);if(t&&(e=t.stateNode)){var a=e[We]||null;e:switch(e=t.stateNode,t.type){case"input":if(bc(e,a.value,a.defaultValue,a.defaultValue,a.checked,a.defaultChecked,a.type,a.name),t=a.name,a.type==="radio"&&t!=null){for(a=e;a.parentNode;)a=a.parentNode;for(a=a.querySelectorAll('input[name="'+pt(""+t)+'"][type="radio"]'),t=0;t<a.length;t++){var n=a[t];if(n!==e&&n.form===e.form){var l=n[We]||null;if(!l)throw Error(S(90));bc(n,l.value,l.defaultValue,l.defaultValue,l.checked,l.defaultChecked,l.type,l.name)}}for(t=0;t<a.length;t++)n=a[t],n.form===e.form&&tv(n)}break e;case"textarea":nv(e,a.value,a.defaultValue);break e;case"select":t=a.value,t!=null&&Fn(e,!!a.multiple,t,!1)}}}var Ho=!1;function iv(e,t,a){if(Ho)return e(t,a);Ho=!0;try{var n=e(t);return n}finally{if(Ho=!1,(Bn!==null||Wn!==null)&&(Dr(),Bn&&(t=Bn,e=Wn,Wn=Bn=null,om(t),e)))for(t=0;t<e.length;t++)om(e[t])}}function au(e,t){var a=e.stateNode;if(a===null)return null;var n=a[We]||null;if(n===null)return null;a=n[t];e:switch(t){case"onClick":case"onClickCapture":case"onDoubleClick":case"onDoubleClickCapture":case"onMouseDown":case"onMouseDownCapture":case"onMouseMove":case"onMouseMoveCapture":case"onMouseUp":case"onMouseUpCapture":case"onMouseEnter":(n=!n.disabled)||(e=e.type,n=!(e==="button"||e==="input"||e==="select"||e==="textarea")),e=!n;break e;default:e=!1}if(e)return null;if(a&&typeof a!="function")throw Error(S(231,t,typeof a));return a}var ia=!(typeof window>"u"||typeof window.document>"u"||typeof window.document.createElement>"u"),Sc=!1;if(ia)try{_n={},Object.defineProperty(_n,"passive",{get:function(){Sc=!0}}),window.addEventListener("test",_n,_n),window.removeEventListener("test",_n,_n)}catch{Sc=!1}var _n,Oa=null,Os=null,Oi=null;function rv(){if(Oi)return Oi;var e,t=Os,a=t.length,n,l="value"in Oa?Oa.value:Oa.textContent,u=l.length;for(e=0;e<a&&t[e]===l[e];e++);var i=a-e;for(n=1;n<=i&&t[a-n]===l[u-n];n++);return Oi=l.slice(e,1<n?1-n:void 0)}function zi(e){var t=e.keyCode;return"charCode"in e?(e=e.charCode,e===0&&t===13&&(e=13)):e=t,e===10&&(e=13),32<=e||e===13?e:0}function ri(){return!0}function cm(){return!1}function Ye(e){function t(a,n,l,u,i){this._reactName=a,this._targetInst=l,this.type=n,this.nativeEvent=u,this.target=i,this.currentTarget=null;for(var r in e)e.hasOwnProperty(r)&&(a=e[r],this[r]=a?a(u):u[r]);return this.isDefaultPrevented=(u.defaultPrevented!=null?u.defaultPrevented:u.returnValue===!1)?ri:cm,this.isPropagationStopped=cm,this}return $(t.prototype,{preventDefault:function(){this.defaultPrevented=!0;var a=this.nativeEvent;a&&(a.preventDefault?a.preventDefault():typeof a.returnValue!="unknown"&&(a.returnValue=!1),this.isDefaultPrevented=ri)},stopPropagation:function(){var a=this.nativeEvent;a&&(a.stopPropagation?a.stopPropagation():typeof a.cancelBubble!="unknown"&&(a.cancelBubble=!0),this.isPropagationStopped=ri)},persist:function(){},isPersistent:ri}),t}var Qa={eventPhase:0,bubbles:0,cancelable:0,timeStamp:function(e){return e.timeStamp||Date.now()},defaultPrevented:0,isTrusted:0},br=Ye(Qa),wu=$({},Qa,{view:0,detail:0}),y1=Ye(wu),jo,qo,Dl,xr=$({},wu,{screenX:0,screenY:0,clientX:0,clientY:0,pageX:0,pageY:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,getModifierState:zs,button:0,buttons:0,relatedTarget:function(e){return e.relatedTarget===void 0?e.fromElement===e.srcElement?e.toElement:e.fromElement:e.relatedTarget},movementX:function(e){return"movementX"in e?e.movementX:(e!==Dl&&(Dl&&e.type==="mousemove"?(jo=e.screenX-Dl.screenX,qo=e.screenY-Dl.screenY):qo=jo=0,Dl=e),jo)},movementY:function(e){return"movementY"in e?e.movementY:qo}}),sm=Ye(xr),b1=$({},xr,{dataTransfer:0}),x1=Ye(b1),S1=$({},wu,{relatedTarget:0}),Bo=Ye(S1),w1=$({},Qa,{animationName:0,elapsedTime:0,pseudoElement:0}),E1=Ye(w1),T1=$({},Qa,{clipboardData:function(e){return"clipboardData"in e?e.clipboardData:window.clipboardData}}),O1=Ye(T1),z1=$({},Qa,{data:0}),fm=Ye(z1),A1={Esc:"Escape",Spacebar:" ",Left:"ArrowLeft",Up:"ArrowUp",Right:"ArrowRight",Down:"ArrowDown",Del:"Delete",Win:"OS",Menu:"ContextMenu",Apps:"ContextMenu",Scroll:"ScrollLock",MozPrintableKey:"Unidentified"},M1={8:"Backspace",9:"Tab",12:"Clear",13:"Enter",16:"Shift",17:"Control",18:"Alt",19:"Pause",20:"CapsLock",27:"Escape",32:" ",33:"PageUp",34:"PageDown",35:"End",36:"Home",37:"ArrowLeft",38:"ArrowUp",39:"ArrowRight",40:"ArrowDown",45:"Insert",46:"Delete",112:"F1",113:"F2",114:"F3",115:"F4",116:"F5",117:"F6",118:"F7",119:"F8",120:"F9",121:"F10",122:"F11",123:"F12",144:"NumLock",145:"ScrollLock",224:"Meta"},N1={Alt:"altKey",Control:"ctrlKey",Meta:"metaKey",Shift:"shiftKey"};function _1(e){var t=this.nativeEvent;return t.getModifierState?t.getModifierState(e):(e=N1[e])?!!t[e]:!1}function zs(){return _1}var C1=$({},wu,{key:function(e){if(e.key){var t=A1[e.key]||e.key;if(t!=="Unidentified")return t}return e.type==="keypress"?(e=zi(e),e===13?"Enter":String.fromCharCode(e)):e.type==="keydown"||e.type==="keyup"?M1[e.keyCode]||"Unidentified":""},code:0,location:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,repeat:0,locale:0,getModifierState:zs,charCode:function(e){return e.type==="keypress"?zi(e):0},keyCode:function(e){return e.type==="keydown"||e.type==="keyup"?e.keyCode:0},which:function(e){return e.type==="keypress"?zi(e):e.type==="keydown"||e.type==="keyup"?e.keyCode:0}}),D1=Ye(C1),k1=$({},xr,{pointerId:0,width:0,height:0,pressure:0,tangentialPressure:0,tiltX:0,tiltY:0,twist:0,pointerType:0,isPrimary:0}),dm=Ye(k1),R1=$({},Qa,{submitter:0}),U1=Ye(R1),H1=$({},wu,{touches:0,targetTouches:0,changedTouches:0,altKey:0,metaKey:0,ctrlKey:0,shiftKey:0,getModifierState:zs}),j1=Ye(H1),q1=$({},Qa,{propertyName:0,elapsedTime:0,pseudoElement:0}),B1=Ye(q1),L1=$({},xr,{deltaX:function(e){return"deltaX"in e?e.deltaX:"wheelDeltaX"in e?-e.wheelDeltaX:0},deltaY:function(e){return"deltaY"in e?e.deltaY:"wheelDeltaY"in e?-e.wheelDeltaY:"wheelDelta"in e?-e.wheelDelta:0},deltaZ:0,deltaMode:0}),Y1=Ye(L1),G1=$({},Qa,{newState:0,oldState:0,source:0}),V1=Ye(G1),X1=[9,13,27,32],As=ia&&"CompositionEvent"in window,Gl=null;ia&&"documentMode"in document&&(Gl=document.documentMode);var Q1=ia&&"TextEvent"in window&&!Gl,ov=ia&&(!As||Gl&&8<Gl&&11>=Gl),mm=" ",vm=!1;function cv(e,t){switch(e){case"keyup":return X1.indexOf(t.keyCode)!==-1;case"keydown":return t.keyCode!==229;case"keypress":case"mousedown":case"focusout":return!0;default:return!1}}function sv(e){return e=e.detail,typeof e=="object"&&"data"in e?e.data:null}var Ln=!1;function Z1(e,t){switch(e){case"compositionend":return sv(t);case"keypress":return t.which!==32?null:(vm=!0,mm);case"textInput":return e=t.data,e===mm&&vm?null:e;default:return null}}function K1(e,t){if(Ln)return e==="compositionend"||!As&&cv(e,t)?(e=rv(),Oi=Os=Oa=null,Ln=!1,e):null;switch(e){case"paste":return null;case"keypress":if(!(t.ctrlKey||t.altKey||t.metaKey)||t.ctrlKey&&t.altKey){if(t.char&&1<t.char.length)return t.char;if(t.which)return String.fromCharCode(t.which)}return null;case"compositionend":return ov&&t.locale!=="ko"?null:t.data;default:return null}}var J1={color:!0,date:!0,datetime:!0,"datetime-local":!0,email:!0,month:!0,number:!0,password:!0,range:!0,search:!0,tel:!0,text:!0,time:!0,url:!0,week:!0};function hm(e){var t=e&&e.nodeName&&e.nodeName.toLowerCase();return t==="input"?!!J1[e.type]:t==="textarea"}function fv(e,t,a,n){Bn?Wn?Wn.push(n):Wn=[n]:Bn=n,t=vr(t,"onChange"),0<t.length&&(a=new br("onChange","change",null,a,n),e.push({event:a,listeners:t}))}var Vl=null,nu=null;function F1(e){ig(e,0)}function Sr(e){var t=Bl(e);if(tv(t))return e}function gm(e,t){if(e==="change")return t}var dv=!1;ia&&(ia?(ci="oninput"in document,ci||(Lo=document.createElement("div"),Lo.setAttribute("oninput","return;"),ci=typeof Lo.oninput=="function"),oi=ci):oi=!1,dv=oi&&(!document.documentMode||9<document.documentMode));var oi,ci,Lo;function pm(){Vl&&(Vl.detachEvent("onpropertychange",mv),nu=Vl=null)}function mv(e){if(e.propertyName==="value"&&Sr(nu)){var t=[];fv(t,nu,e,Ts(e)),iv(F1,t)}}function W1(e,t,a){e==="focusin"?(pm(),Vl=t,nu=a,Vl.attachEvent("onpropertychange",mv)):e==="focusout"&&pm()}function $1(e){if(e==="selectionchange"||e==="keyup"||e==="keydown")return Sr(nu)}function I1(e,t){if(e==="click")return Sr(t)}function P1(e,t){if(e==="input"||e==="change")return Sr(t)}function ex(e,t){return e===t&&(e!==0||1/e===1/t)||e!==e&&t!==t}var ot=typeof Object.is=="function"?Object.is:ex;function lu(e,t){if(ot(e,t))return!0;if(typeof e!="object"||e===null||typeof t!="object"||t===null)return!1;var a=Object.keys(e),n=Object.keys(t);if(a.length!==n.length)return!1;for(n=0;n<a.length;n++){var l=a[n];if(!pc.call(t,l)||!ot(e[l],t[l]))return!1}return!0}function wc(e){if(e=e||(typeof document<"u"?document:void 0),typeof e>"u")return null;try{return e.activeElement||e.body}catch{return e.body}}function ym(e){for(;e&&e.firstChild;)e=e.firstChild;return e}function bm(e,t){var a=ym(e);e=0;for(var n;a;){if(a.nodeType===3){if(n=e+a.textContent.length,e<=t&&n>=t)return{node:a,offset:t-e};e=n}e:{for(;a;){if(a.nextSibling){a=a.nextSibling;break e}a=a.parentNode}a=void 0}a=ym(a)}}function vv(e,t){return e&&t?e===t?!0:e&&e.nodeType===3?!1:t&&t.nodeType===3?vv(e,t.parentNode):"contains"in e?e.contains(t):e.compareDocumentPosition?!!(e.compareDocumentPosition(t)&16):!1:!1}function hv(e){e=e!=null&&e.ownerDocument!=null&&e.ownerDocument.defaultView!=null?e.ownerDocument.defaultView:window;for(var t=wc(e.document);t instanceof e.HTMLIFrameElement;){try{var a=typeof t.contentWindow.location.href=="string"}catch{a=!1}if(a)e=t.contentWindow;else break;t=wc(e.document)}return t}function Ms(e){var t=e&&e.nodeName&&e.nodeName.toLowerCase();return t&&(t==="input"&&(e.type==="text"||e.type==="search"||e.type==="tel"||e.type==="url"||e.type==="password")||t==="textarea"||e.contentEditable==="true")}var tx=ia&&"documentMode"in document&&11>=document.documentMode,Yn=null,Ec=null,Xl=null,Tc=!1;function xm(e,t,a){var n=a.window===a?a.document:a.nodeType===9?a:a.ownerDocument;Tc||Yn==null||Yn!==wc(n)||(n=Yn,"selectionStart"in n&&Ms(n)?n={start:n.selectionStart,end:n.selectionEnd}:(n=(n.ownerDocument&&n.ownerDocument.defaultView||window).getSelection(),n={anchorNode:n.anchorNode,anchorOffset:n.anchorOffset,focusNode:n.focusNode,focusOffset:n.focusOffset}),Xl&&lu(Xl,n)||(Xl=n,n=vr(Ec,"onSelect"),0<n.length&&(t=new br("onSelect","select",null,t,a),e.push({event:t,listeners:n}),t.target=Yn)))}function Wa(e,t){var a={};return a[e.toLowerCase()]=t.toLowerCase(),a["Webkit"+e]="webkit"+t,a["Moz"+e]="moz"+t,a}var Gn={animationend:Wa("Animation","AnimationEnd"),animationiteration:Wa("Animation","AnimationIteration"),animationstart:Wa("Animation","AnimationStart"),transitionrun:Wa("Transition","TransitionRun"),transitionstart:Wa("Transition","TransitionStart"),transitioncancel:Wa("Transition","TransitionCancel"),transitionend:Wa("Transition","TransitionEnd")},Yo={},gv={};ia&&(gv=document.createElement("div").style,"AnimationEvent"in window||(delete Gn.animationend.animation,delete Gn.animationiteration.animation,delete Gn.animationstart.animation),"TransitionEvent"in window||delete Gn.transitionend.transition);function bn(e){if(Yo[e])return Yo[e];if(!Gn[e])return e;var t=Gn[e],a;for(a in t)if(t.hasOwnProperty(a)&&a in gv)return Yo[e]=t[a];return e}var pv=bn("animationend"),yv=bn("animationiteration"),bv=bn("animationstart"),ax=bn("transitionrun"),nx=bn("transitionstart"),lx=bn("transitioncancel"),xv=bn("transitionend"),Sv=new Map,Oc="abort auxClick beforeToggle cancel canPlay canPlayThrough click close contextMenu copy cut drag dragEnd dragEnter dragExit dragLeave dragOver dragStart drop durationChange emptied encrypted ended error fullscreenChange fullscreenError gotPointerCapture input invalid keyDown keyPress keyUp load loadedData loadedMetadata loadStart lostPointerCapture mouseDown mouseMove mouseOut mouseOver mouseUp paste pause play playing pointerCancel pointerDown pointerMove pointerOut pointerOver pointerUp progress rateChange reset resize seeked seeking stalled submit suspend timeUpdate touchCancel touchEnd touchStart volumeChange scroll toggle touchMove waiting wheel".split(" ");Oc.push("scrollEnd");function _t(e,t){Sv.set(e,t),yn(t,[e])}var ux=0;function ra(e,t){if(e.name!=null&&e.name!=="auto")return e.name;if(t.autoName!==null)return t.autoName;e=Nt.identifierPrefix;var a=ux++;return e="_"+e+"t_"+a.toString(32)+"_",t.autoName=e}function Sm(e){if(e==null||typeof e=="string")return e;var t=null,a=nl;if(a!==null)for(var n=0;n<a.length;n++){var l=e[a[n]];if(l!=null){if(l==="none")return"none";t=t==null?l:t+(" "+l)}}return t??e.default}function ma(e,t){return e=Sm(e),t=Sm(t),t==null?e==="auto"?null:e:t==="auto"?null:t}var Ki=typeof reportError=="function"?reportError:function(e){if(typeof window=="object"&&typeof window.ErrorEvent=="function"){var t=new window.ErrorEvent("error",{bubbles:!0,cancelable:!0,message:typeof e=="object"&&e!==null&&typeof e.message=="string"?String(e.message):String(e),error:e});if(!window.dispatchEvent(t))return}else if(typeof process=="object"&&typeof process.emit=="function"){process.emit("uncaughtException",e);return}console.error(e)},vt=[],Vn=0,Ns=0;function wr(){for(var e=Vn,t=Ns=Vn=0;t<e;){var a=vt[t];vt[t++]=null;var n=vt[t];vt[t++]=null;var l=vt[t];vt[t++]=null;var u=vt[t];if(vt[t++]=null,n!==null&&l!==null){var i=n.pending;i===null?l.next=l:(l.next=i.next,i.next=l),n.pending=l}u!==0&&wv(a,l,u)}}function Er(e,t,a,n){vt[Vn++]=e,vt[Vn++]=t,vt[Vn++]=a,vt[Vn++]=n,Ns|=n,e.lanes|=n,e=e.alternate,e!==null&&(e.lanes|=n)}function _s(e,t,a,n){return Er(e,t,a,n),Ji(e)}function xn(e,t){return Er(e,null,null,t),Ji(e)}function wv(e,t,a){e.lanes|=a;var n=e.alternate;n!==null&&(n.lanes|=a);for(var l=!1,u=e.return;u!==null;)u.childLanes|=a,n=u.alternate,n!==null&&(n.childLanes|=a),u.tag===22&&(e=u.stateNode,e===null||e._visibility&1||(l=!0)),e=u,u=u.return;return e.tag===3?(u=e.stateNode,l&&t!==null&&(l=31-it(a),e=u.hiddenUpdates,n=e[l],n===null?e[l]=[t]:n.push(t),t.lane=a|536870912),u):null}function Ji(e){if(50<eu)throw eu=0,Hi=null,Error(S(185));for(var t=e.return;t!==null;)e=t,t=e.return;return e.tag===3?e.stateNode:null}var Xn={};function ix(e,t,a,n){this.tag=e,this.key=a,this.sibling=this.child=this.return=this.stateNode=this.type=this.elementType=null,this.index=0,this.refCleanup=this.ref=null,this.pendingProps=t,this.dependencies=this.memoizedState=this.updateQueue=this.memoizedProps=null,this.mode=n,this.subtreeFlags=this.flags=0,this.deletions=null,this.childLanes=this.lanes=0,this.alternate=null}function Ke(e,t,a,n){return new ix(e,t,a,n)}function Cs(e){return e=e.prototype,!(!e||!e.isReactComponent)}function la(e,t){var a=e.alternate;return a===null?(a=Ke(e.tag,t,e.key,e.mode),a.elementType=e.elementType,a.type=e.type,a.stateNode=e.stateNode,a.alternate=e,e.alternate=a):(a.pendingProps=t,a.type=e.type,a.flags=0,a.subtreeFlags=0,a.deletions=null),a.flags=e.flags&1206910976,a.childLanes=e.childLanes,a.lanes=e.lanes,a.child=e.child,a.memoizedProps=e.memoizedProps,a.memoizedState=e.memoizedState,a.updateQueue=e.updateQueue,t=e.dependencies,a.dependencies=t===null?null:{lanes:t.lanes,firstContext:t.firstContext},a.sibling=e.sibling,a.index=e.index,a.ref=e.ref,a.refCleanup=e.refCleanup,a}function Ev(e,t){e.flags&=1206910978;var a=e.alternate;return a===null?(e.childLanes=0,e.lanes=t,e.child=null,e.subtreeFlags=0,e.memoizedProps=null,e.memoizedState=null,e.updateQueue=null,e.dependencies=null,e.stateNode=null):(e.childLanes=a.childLanes,e.lanes=a.lanes,e.child=a.child,e.subtreeFlags=0,e.deletions=null,e.memoizedProps=a.memoizedProps,e.memoizedState=a.memoizedState,e.updateQueue=a.updateQueue,e.type=a.type,t=a.dependencies,e.dependencies=t===null?null:{lanes:t.lanes,firstContext:t.firstContext}),e}function Ai(e,t,a,n,l,u){var i=0;if(n=e,typeof n=="function")Cs(n)&&(i=1);else if(typeof n=="string")i=D2(e,a,Vt.current)?26:e==="html"||e==="head"||e==="body"?27:5;else e:switch(n){case dc:return e=Ke(31,a,t,l),e.elementType=dc,e.lanes=u,e;case jn:return ln(a.children,l,u,t);case L0:i=8,l|=24;break;case cc:return e=Ke(12,a,t,l|2),e.elementType=cc,e.lanes=u,e;case sc:return e=Ke(13,a,t,l),e.elementType=sc,e.lanes=u,e;case fc:return e=Ke(19,a,t,l),e.elementType=fc,e.lanes=u,e;case Kb:case mc:return e=l|32,e=Ke(30,a,t,e),e.elementType=mc,e.lanes=u,e.stateNode={autoName:null,paired:null,clones:null,ref:null},e;default:if(typeof n=="object"&&n!==null)switch(n.$$typeof){case Bt:i=10;break e;case Y0:i=9;break e;case ys:i=11;break e;case bs:i=14;break e;case Sa:i=16,n=null;break e}i=29,a=Error(S(130,e===null?"null":typeof e,"")),n=null}return t=Ke(i,a,t,l),t.elementType=e,t.type=n,t.lanes=u,t}function ln(e,t,a,n){return e=Ke(7,e,n,t),e.lanes=a,e}function Go(e,t,a){return e=Ke(6,e,null,t),e.lanes=a,e}function Tv(e){var t=Ke(18,null,null,0);return t.stateNode=e,t}function Vo(e,t,a){return t=Ke(4,e.children!==null?e.children:[],e.key,t),t.lanes=a,t.stateNode={containerInfo:e.containerInfo,pendingChildren:null,implementation:e.implementation},t}var wm=new WeakMap;function yt(e,t){if(typeof e=="object"&&e!==null){var a=wm.get(e);return a!==void 0?a:(t={value:e,source:t,stack:em(t)},wm.set(e,t),t)}return{value:e,source:t,stack:em(t)}}var Qn=[],Zn=0,Fi=null,uu=0,ht=[],gt=0,La=null,Yt=1,Gt="";function aa(e,t){Qn[Zn++]=uu,Qn[Zn++]=Fi,Fi=e,uu=t}function Ov(e,t,a){ht[gt++]=Yt,ht[gt++]=Gt,ht[gt++]=La,La=e;var n=Yt;e=Gt;var l=32-it(n)-1;n&=~(1<<l),a+=1;var u=32-it(t)+l;if(30<u){var i=l-l%5;u=(n&(1<<i)-1).toString(32),n>>=i,l-=i,Yt=1<<32-it(t)+l|a<<l|n,Gt=u+e}else Yt=1<<u|a<<l|n,Gt=e}function Tr(e){e.return!==null&&(aa(e,1),Ov(e,1,0))}function Ds(e){for(;e===Fi;)Fi=Qn[--Zn],Qn[Zn]=null,uu=Qn[--Zn],Qn[Zn]=null;for(;e===La;)La=ht[--gt],ht[gt]=null,Gt=ht[--gt],ht[gt]=null,Yt=ht[--gt],ht[gt]=null}function zv(e,t){ht[gt++]=Yt,ht[gt++]=Gt,ht[gt++]=La,Yt=t.id,Gt=t.overflow,La=e}var Ee=null,te=null,k=!1,Ca=null,bt=!1,zc=Error(S(519));function Ya(e){var t=Error(S(418,1<arguments.length&&arguments[1]!==void 0&&arguments[1]?"text":"HTML",""));throw iu(yt(t,e)),zc}function Em(e){var t=e.stateNode,a=e.type,n=e.memoizedProps;switch(t[ze]=e,t[We]=n,a){case"dialog":R("cancel",t),R("close",t);break;case"iframe":case"object":case"embed":R("load",t);break;case"video":case"audio":for(a=0;a<su.length;a++)R(su[a],t);break;case"source":R("error",t);break;case"img":case"image":case"link":R("error",t),R("load",t);break;case"details":R("toggle",t);break;case"input":R("invalid",t),av(t,n.value,n.defaultValue,n.checked,n.defaultChecked,n.type,n.name,!0);break;case"select":R("invalid",t);break;case"textarea":R("invalid",t),lv(t,n.value,n.defaultValue,n.children)}a=n.children,typeof a!="string"&&typeof a!="number"&&typeof a!="bigint"||t.textContent===""+a||n.suppressHydrationWarning===!0||og(t.textContent,a)?(n.popover!=null&&(R("beforetoggle",t),R("toggle",t)),n.onScroll!=null&&R("scroll",t),n.onScrollEnd!=null&&R("scrollend",t),n.onClick!=null&&(t.onclick=Lt),t=!0):t=!1,t||Ya(e,!0)}function Wi(e){for(Ee=e.return;Ee;)switch(Ee.tag){case 5:case 31:case 13:bt=!1;return;case 27:case 3:bt=!0;return;default:Ee=Ee.return}}function Cn(e){if(e!==Ee)return!1;if(!k)return Wi(e),k=!0,!1;var t=e.tag,a;if((a=t!==3&&t!==27)&&((a=t===5)&&(a=e.type,a=!(a!=="form"&&a!=="button")||ss(e.type,e.memoizedProps)),a=!a),a&&te&&Ya(e),Wi(e),t===13){if(e=e.memoizedState,e=e!==null?e.dehydrated:null,!e)throw Error(S(317));te=b0(e)}else if(t===31){if(e=e.memoizedState,e=e!==null?e.dehydrated:null,!e)throw Error(S(317));te=b0(e)}else t===27?(t=te,Za(e.type)?(e=vs,vs=null,te=e):te=t):te=Ee?xt(e.stateNode.nextSibling):null;return!0}function cn(){te=Ee=null,k=!1}function Xo(){var e=Ca;return e!==null&&(Qe===null?Qe=e:Qe.push.apply(Qe,e),Ca=null),e}function iu(e){Ca===null?Ca=[e]:Ca.push(e)}var Ac=Zt(null),Sn=null,na=null;function za(e,t,a){ae(Ac,t._currentValue),t._currentValue=a}function ua(e){e._currentValue=Ac.current,Me(Ac)}function Mi(e,t,a){for(;e!==null;){var n=e.alternate;if((e.childLanes&t)!==t?(e.childLanes|=t,n!==null&&(n.childLanes|=t)):n!==null&&(n.childLanes&t)!==t&&(n.childLanes|=t),e===a)break;e=e.return}}function Mc(e,t,a,n){var l=e.child;for(l!==null&&(l.return=e);l!==null;){var u=l.dependencies;if(u!==null){var i=l.child;u=u.firstContext;e:for(;u!==null;){var r=u;u=l;for(var o=0;o<t.length;o++)if(r.context===t[o]){u.lanes|=a,r=u.alternate,r!==null&&(r.lanes|=a),Mi(u.return,a,e),n||(i=null);break e}u=r.next}}else if(l.tag===18){if(i=l.return,i===null)throw Error(S(341));i.lanes|=a,u=i.alternate,u!==null&&(u.lanes|=a),Mi(i,a,e),i=null}else l.tag===13&&l.memoizedState!==null&&l.memoizedState.dehydrated===null?(l.lanes|=a,i=l.alternate,i!==null&&(i.lanes|=a),Mi(l.return,a,e),i=l.child,i=i!==null?i.sibling:null):i=l.child;if(i!==null)i.return=l;else for(i=l;i!==null;){if(i===e){i=null;break}if(l=i.sibling,l!==null){l.return=i.return,i=l;break}i=i.return}l=i}}function sn(e,t,a,n){e=null;for(var l=t,u=!1;l!==null;){if(!u){if((l.flags&524288)!==0)u=!0;else if((l.flags&262144)!==0)break}if(l.tag===10){var i=l.alternate;if(i===null)throw Error(S(387));if(i=i.memoizedProps,i!==null){var r=l.type;ot(l.pendingProps.value,i.value)||(e!==null?e.push(r):e=[r])}}else if(l===Gi.current){if(i=l.alternate,i===null)throw Error(S(387));i.memoizedState.memoizedState!==l.memoizedState.memoizedState&&(e!==null?e.push(vl):e=[vl])}l=l.return}return e!==null&&Mc(t,e,a,n),t.flags|=262144,e!==null}function $i(e){for(e=e.firstContext;e!==null;){if(!ot(e.context._currentValue,e.memoizedValue))return!0;e=e.next}return!1}function fn(e){Sn=e,na=null,e=e.dependencies,e!==null&&(e.firstContext=null)}function Ae(e){return Av(Sn,e)}function si(e,t){return Sn===null&&fn(e),Av(e,t)}function Av(e,t){var a=t._currentValue;if(t={context:t,memoizedValue:a,next:null},na===null){if(e===null)throw Error(S(308));na=t,e.dependencies={lanes:0,firstContext:t},e.flags|=524288}else na=na.next=t;return a}var rx=typeof AbortController<"u"?AbortController:function(){var e=[],t=this.signal={aborted:!1,addEventListener:function(a,n){e.push(n)}};this.abort=function(){t.aborted=!0,e.forEach(function(a){return a()})}},ox=be.unstable_scheduleCallback,cx=be.unstable_NormalPriority,ve={$$typeof:Bt,Consumer:null,Provider:null,_currentValue:null,_currentValue2:null,_threadCount:0};function ks(){return{controller:new rx,data:new Map,refCount:0}}function Eu(e){e.refCount--,e.refCount===0&&ox(cx,function(){e.controller.abort()})}function Tm(e,t){if((e.pendingLanes&4194048)!==0){var a=e.transitionTypes;for(a===null&&(a=e.transitionTypes=[]),e=0;e<t.length;e++){var n=t[e];a.indexOf(n)===-1&&a.push(n)}}}var Ll=null;function sx(e){var t=e.transitionTypes;return e.transitionTypes=null,t}var Ql=null,Nc=0,dn=0,$n=null;function fx(e,t){if(Ql===null){var a=Ql=[];Nc=0,dn=of(),$n={status:"pending",value:void 0,then:function(n){a.push(n)}}}return Nc++,t.then(Om,Om),t}function Om(){if(--Nc===0&&(Ll=null,Ql!==null)){$n!==null&&($n.status="fulfilled");var e=Ql;Ql=null,dn=0,$n=null;for(var t=0;t<e.length;t++)(0,e[t])()}}function dx(e,t){var a=[],n={status:"pending",value:null,reason:null,then:function(l){a.push(l)}};return e.then(function(){n.status="fulfilled",n.value=t;for(var l=0;l<a.length;l++)(0,a[l])(t)},function(l){for(n.status="rejected",n.reason=l,l=0;l<a.length;l++)(0,a[l])(void 0)}),n}var zm=N.S;N.S=function(e,t){if(Qh=lt(),typeof t=="object"&&t!==null&&typeof t.then=="function"&&fx(e,t),Ll!==null)for(var a=fl;a!==null;)Tm(a,Ll),a=a.next;if(a=e.types,a!==null){for(var n=fl;n!==null;)Tm(n,a),n=n.next;if(dn!==0){n=Ll,n===null&&(n=Ll=[]);for(var l=0;l<a.length;l++){var u=a[l];n.indexOf(u)===-1&&n.push(u)}}}zm!==null&&zm(e,t)};var un=Zt(null);function Rs(){var e=un.current;return e!==null?e:W.pooledCache}function Ni(e,t){t===null?ae(un,un.current):ae(un,t.pool)}function Mv(){var e=Rs();return e===null?null:{parent:ve._currentValue,pool:e}}var bl=Error(S(460)),Us=Error(S(474)),Or=Error(S(542)),Ii={then:function(){}};function Am(e){return e=e.status,e==="fulfilled"||e==="rejected"}function Nv(e,t,a){switch(a=e[a],a===void 0?e.push(t):a!==t&&(t.then(Lt,Lt),t=a),t.status){case"fulfilled":return t.value;case"rejected":throw e=t.reason,Nm(e),e===void 0&&!("reason"in t)?Error(S(600)):e;default:if(typeof t.status=="string")t.then(Lt,Lt);else{if(e=W,e!==null&&100<e.shellSuspendCounter)throw Error(S(482));e=t,e.status="pending",e.then(function(n){if(t.status==="pending"){var l=t;l.status="fulfilled",l.value=n}},function(n){if(t.status==="pending"){var l=t;l.status="rejected",l.reason=n}})}switch(t.status){case"fulfilled":return t.value;case"rejected":throw e=t.reason,Nm(e),e}throw rn=t,bl}}function Pa(e){try{var t=e._init;return t(e._payload)}catch(a){throw a!==null&&typeof a=="object"&&typeof a.then=="function"?(rn=a,bl):a}}var rn=null;function Mm(){if(rn===null)throw Error(S(459));var e=rn;return rn=null,e}function Nm(e){if(e===bl||e===Or)throw Error(S(483))}var In=null,ru=0;function fi(e){var t=ru;return ru+=1,In===null&&(In=[]),Nv(In,e,t)}function ya(e,t){t=t.props.ref,e.ref=t!==void 0?t:null}function di(e,t){throw t.$$typeof===Zb?Error(S(525)):(e=Object.prototype.toString.call(t),Error(S(31,e==="[object Object]"?"object with keys {"+Object.keys(t).join(", ")+"}":e)))}function _v(e){function t(v,d){if(e){var g=v.deletions;g===null?(v.deletions=[d],v.flags|=16):g.push(d)}}function a(v,d){if(!e)return null;for(;d!==null;)t(v,d),d=d.sibling;return null}function n(v){for(var d=new Map;v!==null;)v.key===null?d.set(v.index,v):d.set(v.key,v),v=v.sibling;return d}function l(v,d){return v=la(v,d),v.index=0,v.sibling=null,v}function u(v,d,g){return v.index=g,e?(g=v.alternate,g!==null?(g=g.index,g<d?(v.flags|=2,d):g):(v.flags|=134217730,d)):(v.flags|=1048576,d)}function i(v){return e&&v.alternate===null&&(v.flags|=134217730),v}function r(v,d,g,b){return d===null||d.tag!==6?(d=Go(g,v.mode,b),d.return=v,d):(d=l(d,g),d.return=v,d)}function o(v,d,g,b){var w=g.type;return w===jn?(v=f(v,d,g.props.children,b,g.key),ya(v,g),v):d!==null&&(d.elementType===w||typeof w=="object"&&w!==null&&w.$$typeof===Sa&&Pa(w)===d.type)?(d=l(d,g.props),ya(d,g),d.return=v,d):(d=Ai(g.type,g.key,g.props,null,v.mode,b),ya(d,g),d.return=v,d)}function c(v,d,g,b){return d===null||d.tag!==4||d.stateNode.containerInfo!==g.containerInfo||d.stateNode.implementation!==g.implementation?(d=Vo(g,v.mode,b),d.return=v,d):(d=l(d,g.children||[]),d.return=v,d)}function f(v,d,g,b,w){return d===null||d.tag!==7?(d=ln(g,v.mode,b,w),d.return=v,d):(d=l(d,g),d.return=v,d)}function h(v,d,g){if(typeof d=="string"&&d!==""||typeof d=="number"||typeof d=="bigint")return d=Go(""+d,v.mode,g),d.return=v,d;if(typeof d=="object"&&d!==null){switch(d.$$typeof){case ai:return g=Ai(d.type,d.key,d.props,null,v.mode,g),ya(g,d),g.return=v,g;case jl:return d=Vo(d,v.mode,g),d.return=v,d;case Sa:return d=Pa(d),h(v,d,g)}if(ql(d)||Cl(d))return d=ln(d,v.mode,g,null),d.return=v,d;if(typeof d.then=="function")return h(v,fi(d),g);if(d.$$typeof===Bt)return h(v,si(v,d),g);di(v,d)}return null}function s(v,d,g,b){var w=d!==null?d.key:null;if(typeof g=="string"&&g!==""||typeof g=="number"||typeof g=="bigint")return w!==null?null:r(v,d,""+g,b);if(typeof g=="object"&&g!==null){switch(g.$$typeof){case ai:return g.key===w?o(v,d,g,b):null;case jl:return g.key===w?c(v,d,g,b):null;case Sa:return g=Pa(g),s(v,d,g,b)}if(ql(g)||Cl(g))return w!==null?null:f(v,d,g,b,null);if(typeof g.then=="function")return s(v,d,fi(g),b);if(g.$$typeof===Bt)return s(v,d,si(v,g),b);di(v,g)}return null}function m(v,d,g,b,w){if(typeof b=="string"&&b!==""||typeof b=="number"||typeof b=="bigint")return v=v.get(g)||null,r(d,v,""+b,w);if(typeof b=="object"&&b!==null){switch(b.$$typeof){case ai:return v=v.get(b.key===null?g:b.key)||null,o(d,v,b,w);case jl:return v=v.get(b.key===null?g:b.key)||null,c(d,v,b,w);case Sa:return b=Pa(b),m(v,d,g,b,w)}if(ql(b)||Cl(b))return v=v.get(g)||null,f(d,v,b,w,null);if(typeof b.then=="function")return m(v,d,g,fi(b),w);if(b.$$typeof===Bt)return m(v,d,g,si(d,b),w);di(d,b)}return null}function p(v,d,g,b){for(var w=null,A=null,T=d,O=d=0,H=null;T!==null&&O<g.length;O++){T.index>O?(H=T,T=null):H=T.sibling;var _=s(v,T,g[O],b);if(_===null){T===null&&(T=H);break}e&&T&&_.alternate===null&&t(v,T),d=u(_,d,O),A===null?w=_:A.sibling=_,A=_,T=H}if(O===g.length)return a(v,T),k&&aa(v,O),w;if(T===null){for(;O<g.length;O++)T=h(v,g[O],b),T!==null&&(d=u(T,d,O),A===null?w=T:A.sibling=T,A=T);return k&&aa(v,O),w}for(T=n(T);O<g.length;O++)H=m(T,v,O,g[O],b),H!==null&&(e&&(_=H.alternate,_!==null&&T.delete(_.key===null?O:_.key)),d=u(H,d,O),A===null?w=H:A.sibling=H,A=H);return e&&T.forEach(function(E){return t(v,E)}),k&&aa(v,O),w}function x(v,d,g,b){if(g==null)throw Error(S(151));for(var w=null,A=null,T=d,O=d=0,H=null,_=g.next();T!==null&&!_.done;O++,_=g.next()){T.index>O?(H=T,T=null):H=T.sibling;var E=s(v,T,_.value,b);if(E===null){T===null&&(T=H);break}e&&T&&E.alternate===null&&t(v,T),d=u(E,d,O),A===null?w=E:A.sibling=E,A=E,T=H}if(_.done)return a(v,T),k&&aa(v,O),w;if(T===null){for(;!_.done;O++,_=g.next())_=h(v,_.value,b),_!==null&&(d=u(_,d,O),A===null?w=_:A.sibling=_,A=_);return k&&aa(v,O),w}for(T=n(T);!_.done;O++,_=g.next())_=m(T,v,O,_.value,b),_!==null&&(e&&(H=_.alternate,H!==null&&T.delete(H.key===null?O:H.key)),d=u(_,d,O),A===null?w=_:A.sibling=_,A=_);return e&&T.forEach(function(M){return t(v,M)}),k&&aa(v,O),w}function y(v,d,g,b){if(typeof g=="object"&&g!==null&&g.type===jn&&g.key===null&&g.props.ref===void 0&&(g=g.props.children),typeof g=="object"&&g!==null){switch(g.$$typeof){case ai:e:{for(var w=g.key;d!==null;){if(d.key===w){if(w=g.type,w===jn){if(d.tag===7){a(v,d.sibling),b=l(d,g.props.children),ya(b,g),b.return=v,v=b;break e}}else if(d.elementType===w||typeof w=="object"&&w!==null&&w.$$typeof===Sa&&Pa(w)===d.type){a(v,d.sibling),b=l(d,g.props),ya(b,g),b.return=v,v=b;break e}a(v,d);break}else t(v,d);d=d.sibling}g.type===jn?(b=ln(g.props.children,v.mode,b,g.key),ya(b,g),b.return=v,v=b):(b=Ai(g.type,g.key,g.props,null,v.mode,b),ya(b,g),b.return=v,v=b)}return i(v);case jl:e:{for(w=g.key;d!==null;){if(d.key===w)if(d.tag===4&&d.stateNode.containerInfo===g.containerInfo&&d.stateNode.implementation===g.implementation){a(v,d.sibling),b=l(d,g.children||[]),b.return=v,v=b;break e}else{a(v,d);break}else t(v,d);d=d.sibling}b=Vo(g,v.mode,b),b.return=v,v=b}return i(v);case Sa:return g=Pa(g),y(v,d,g,b)}if(ql(g))return p(v,d,g,b);if(Cl(g)){if(w=Cl(g),typeof w!="function")throw Error(S(150));return g=w.call(g),x(v,d,g,b)}if(typeof g.then=="function")return y(v,d,fi(g),b);if(g.$$typeof===Bt)return y(v,d,si(v,g),b);di(v,g)}return typeof g=="string"&&g!==""||typeof g=="number"||typeof g=="bigint"?(g=""+g,d!==null&&d.tag===6?(a(v,d.sibling),b=l(d,g),b.return=v,v=b):(a(v,d),b=Go(g,v.mode,b),b.return=v,v=b),i(v)):a(v,d)}return function(v,d,g,b){try{ru=0;var w=y(v,d,g,b);return In=null,w}catch(T){if(T===bl||T===Or)throw T;var A=Ke(29,T,null,v.mode);return A.lanes=b,A.return=v,A}}}var mn=_v(!0),Cv=_v(!1),wa=!1;function Hs(e){e.updateQueue={baseState:e.memoizedState,firstBaseUpdate:null,lastBaseUpdate:null,shared:{pending:null,lanes:0,hiddenCallbacks:null},callbacks:null}}function _c(e,t){e=e.updateQueue,t.updateQueue===e&&(t.updateQueue={baseState:e.baseState,firstBaseUpdate:e.firstBaseUpdate,lastBaseUpdate:e.lastBaseUpdate,shared:e.shared,callbacks:null})}function Da(e){return{lane:e,tag:0,payload:null,callback:null,next:null}}function ka(e,t,a){var n=e.updateQueue;if(n===null)return null;if(n=n.shared,(Y&2)!==0){var l=n.pending;return l===null?t.next=t:(t.next=l.next,l.next=t),n.pending=t,t=Ji(e),wv(e,null,a),t}return Er(e,n,t,a),Ji(e)}function Zl(e,t,a){if(t=t.updateQueue,t!==null&&(t=t.shared,(a&4194048)!==0)){var n=t.lanes;n&=e.pendingLanes,a|=n,t.lanes=a,J0(e,a)}}function Qo(e,t){var a=e.updateQueue,n=e.alternate;if(n!==null&&(n=n.updateQueue,a===n)){var l=null,u=null;if(a=a.firstBaseUpdate,a!==null){do{var i={lane:a.lane,tag:a.tag,payload:a.payload,callback:null,next:null};u===null?l=u=i:u=u.next=i,a=a.next}while(a!==null);u===null?l=u=t:u=u.next=t}else l=u=t;a={baseState:n.baseState,firstBaseUpdate:l,lastBaseUpdate:u,shared:n.shared,callbacks:n.callbacks},e.updateQueue=a;return}e=a.lastBaseUpdate,e===null?a.firstBaseUpdate=t:e.next=t,a.lastBaseUpdate=t}var Cc=!1;function Kl(){if(Cc){var e=$n;if(e!==null)throw e}}function Jl(e,t,a,n){Cc=!1;var l=e.updateQueue;wa=!1;var u=l.firstBaseUpdate,i=l.lastBaseUpdate,r=l.shared.pending;if(r!==null){l.shared.pending=null;var o=r,c=o.next;o.next=null,i===null?u=c:i.next=c,i=o;var f=e.alternate;f!==null&&(f=f.updateQueue,r=f.lastBaseUpdate,r!==i&&(r===null?f.firstBaseUpdate=c:r.next=c,f.lastBaseUpdate=o))}if(u!==null){var h=l.baseState;i=0,f=c=o=null,r=u;do{var s=r.lane&-536870913,m=s!==r.lane;if(m?(q&s)===s:(n&s)===s){s!==0&&s===dn&&(Cc=!0),f!==null&&(f=f.next={lane:0,tag:r.tag,payload:r.payload,callback:null,next:null});e:{var p=e,x=r;s=t;var y=a;switch(x.tag){case 1:if(p=x.payload,typeof p=="function"){h=p.call(y,h,s);break e}h=p;break e;case 3:p.flags=p.flags&-65537|128;case 0:if(p=x.payload,s=typeof p=="function"?p.call(y,h,s):p,s==null)break e;h=$({},h,s);break e;case 2:wa=!0}}s=r.callback,s!==null&&(e.flags|=64,m&&(e.flags|=8192),m=l.callbacks,m===null?l.callbacks=[s]:m.push(s))}else m={lane:s,tag:r.tag,payload:r.payload,callback:r.callback,next:null},f===null?(c=f=m,o=h):f=f.next=m,i|=s;if(r=r.next,r===null){if(r=l.shared.pending,r===null)break;m=r,r=m.next,m.next=null,l.lastBaseUpdate=m,l.shared.pending=null}}while(!0);f===null&&(o=h),l.baseState=o,l.firstBaseUpdate=c,l.lastBaseUpdate=f,u===null&&(l.shared.lanes=0),Xa|=i,e.lanes=i,e.memoizedState=h}}function Dv(e,t){if(typeof e!="function")throw Error(S(191,e));e.call(t)}function kv(e,t){var a=e.callbacks;if(a!==null)for(e.callbacks=null,e=0;e<a.length;e++)Dv(a[e],t)}var Ga=Zt(null),Pi=Zt(0);function _m(e,t){e=fa,ae(Pi,e),ae(Ga,t),fa=e|t.baseLanes}function Dc(){ae(Pi,fa),ae(Ga,Ga.current)}function js(){fa=Pi.current,Me(Ga),Me(Pi)}var Ce=Zt(null),Re=null;function Ra(e){var t=e.alternate;ae(Ne,Ne.current&1),ae(Ce,e),Re===null&&(t===null||Ga.current!==null||t.memoizedState!==null)&&(Re=e)}function kc(e){ae(Ne,Ne.current),ae(Ce,e),Re===null&&(Re=e)}function Rv(e){e.tag===22?(ae(Ne,Ne.current),ae(Ce,e),Re===null&&(Re=e)):Ua()}function Ua(){ae(Ne,Ne.current),ae(Ce,Ce.current)}function tt(e){Me(Ce),Re===e&&(Re=null),Me(Ne)}var Ne=Zt(0);function ou(e,t){ae(Ce,Ce.current),ae(Ne,t)}function qs(e){Me(Ne),Me(Ce),Re===e&&(Re=null)}function er(e){for(var t=e;t!==null;){if(t.tag===13){var a=t.memoizedState;if(a!==null&&(a=a.dehydrated,a===null||ms(a)||df(a)))return t}else if(t.tag===19&&t.memoizedProps.revealOrder!=="independent"){if((t.flags&128)!==0)return t}else if(t.child!==null){t.child.return=t,t=t.child;continue}if(t===e)break;for(;t.sibling===null;){if(t.return===null||t.return===e)return null;t=t.return}t.sibling.return=t.return,t=t.sibling}return null}var oa=0,D=null,F=null,me=null,tr=!1,Pn=!1,vn=!1,ar=0,cu=0,el=null,mx=0;function re(){throw Error(S(321))}function Bs(e,t){if(t===null)return!1;for(var a=0;a<t.length&&a<e.length;a++)if(!ot(e[a],t[a]))return!1;return!0}function Ls(e,t,a,n,l,u){return oa=u,D=t,t.memoizedState=null,t.updateQueue=null,t.lanes=0,N.H=e===null||e.memoizedState===null?fh:dh,vn=!1,u=a(n,l),vn=!1,Pn&&(u=Hv(t,a,n,l)),Uv(e),u}function Uv(e){N.H=nr;var t=F!==null&&F.next!==null;if(oa=0,me=F=D=null,tr=!1,cu=0,el=null,t)throw Error(S(300));e===null||he||(e=e.dependencies,e!==null&&$i(e)&&(he=!0))}function Hv(e,t,a,n){D=e;var l=0;do{if(Pn&&(el=null),cu=0,Pn=!1,25<=l)throw Error(S(301));if(l+=1,me=F=null,e.updateQueue!=null){var u=e.updateQueue;u.lastEffect=null,u.events=null,u.stores=null,u.memoCache!=null&&(u.memoCache.index=0)}N.H=Sx,u=t(a,n)}while(Pn);return u}function vx(){var e=N.H,t=e.useState()[0];return t=typeof t.then=="function"?Tu(t):t,e=e.useState()[0],(F!==null?F.memoizedState:null)!==e&&(D.flags|=1024),t}function Ys(){var e=ar!==0;return ar=0,e}function Gs(e,t,a){t.updateQueue=e.updateQueue,t.flags&=-2053,e.lanes&=~a}function Vs(e){if(tr){for(e=e.memoizedState;e!==null;){var t=e.queue;t!==null&&(t.pending=null),e=e.next}tr=!1}oa=0,me=F=D=null,Pn=!1,cu=ar=0,el=null}function Le(){var e={memoizedState:null,baseState:null,baseQueue:null,queue:null,next:null};return me===null?D.memoizedState=me=e:me=me.next=e,me}function se(){if(F===null){var e=D.alternate;e=e!==null?e.memoizedState:null}else e=F.next;var t=me===null?D.memoizedState:me.next;if(t!==null)me=t,F=e;else{if(e===null)throw D.alternate===null?Error(S(467)):Error(S(310));F=e,e={memoizedState:F.memoizedState,baseState:F.baseState,baseQueue:F.baseQueue,queue:F.queue,next:null},me===null?D.memoizedState=me=e:me=me.next=e}return me}function zr(){return{lastEffect:null,events:null,stores:null,memoCache:null}}function Tu(e){var t=cu;return cu+=1,el===null&&(el=[]),e=Nv(el,e,t),t=D,(me===null?t.memoizedState:me.next)===null&&(t=t.alternate,N.H=t===null||t.memoizedState===null?fh:dh),e}function Ar(e){if(e!==null&&typeof e=="object"){if(typeof e.then=="function")return Tu(e);if(e.$$typeof===Fb)return;if(e.$$typeof===Bt)return Ae(e)}throw Error(S(438,String(e)))}function Xs(e){var t=null,a=D.updateQueue;if(a!==null&&(t=a.memoCache),t==null){var n=D.alternate;n!==null&&(n=n.updateQueue,n!==null&&(n=n.memoCache,n!=null&&(t={data:n.data.map(function(l){return l.slice()}),index:0})))}if(t==null&&(t={data:[],index:0}),a===null&&(a=zr(),D.updateQueue=a),a.memoCache=t,a=t.data[t.index],a===void 0)for(a=t.data[t.index]=Array(e),n=0;n<e;n++)a[n]=Jb;return t.index++,a}function ca(e,t){return typeof t=="function"?t(e):t}function _i(e){var t=se();return Qs(t,F,e)}function Qs(e,t,a){var n=e.queue;if(n===null)throw Error(S(311));n.lastRenderedReducer=a;var l=e.baseQueue,u=n.pending;if(u!==null){if(l!==null){var i=l.next;l.next=u.next,u.next=i}t.baseQueue=l=u,n.pending=null}if(u=e.baseState,l===null)e.memoizedState=u;else{t=l.next;var r=i=null,o=null,c=t,f=!1;do{var h=c.lane&-536870913;if(h!==c.lane?(q&h)===h:(oa&h)===h){var s=c.revertLane;if(s===0)o!==null&&(o=o.next={lane:0,revertLane:0,gesture:null,action:c.action,hasEagerState:c.hasEagerState,eagerState:c.eagerState,next:null}),h===dn&&(f=!0);else if((oa&s)===s){c=c.next,s===dn&&(f=!0);continue}else h={lane:0,revertLane:c.revertLane,gesture:null,action:c.action,hasEagerState:c.hasEagerState,eagerState:c.eagerState,next:null},o===null?(r=o=h,i=u):o=o.next=h,D.lanes|=s,Xa|=s;h=c.action,vn&&a(u,h),u=c.hasEagerState?c.eagerState:a(u,h)}else s={lane:h,revertLane:c.revertLane,gesture:c.gesture,action:c.action,hasEagerState:c.hasEagerState,eagerState:c.eagerState,next:null},o===null?(r=o=s,i=u):o=o.next=s,D.lanes|=h,Xa|=h;c=c.next}while(c!==null&&c!==t);if(o===null?i=u:o.next=r,!ot(u,e.memoizedState)&&(he=!0,f&&(a=$n,a!==null)))throw a;e.memoizedState=u,e.baseState=i,e.baseQueue=o,n.lastRenderedState=u}return l===null&&(n.lanes=0),[e.memoizedState,n.dispatch]}function Zo(e){var t=se(),a=t.queue;if(a===null)throw Error(S(311));a.lastRenderedReducer=e;var n=a.dispatch,l=a.pending,u=t.memoizedState;if(l!==null){a.pending=null;var i=l=l.next;do u=e(u,i.action),i=i.next;while(i!==l);ot(u,t.memoizedState)||(he=!0),t.memoizedState=u,t.baseQueue===null&&(t.baseState=u),a.lastRenderedState=u}return[u,n]}function jv(e,t,a){var n=D,l=se(),u=k;if(u){if(a===void 0)throw Error(S(407));a=a()}else a=t();var i=!ot((F||l).memoizedState,a);if(i&&(l.memoizedState=a,he=!0),l=l.queue,Zs(Lv.bind(null,n,l,e),[e]),e=l.getSnapshot!==t||i||me!==null&&(me.memoizedState.tag&1)!==0,rl(e?9:8,{destroy:void 0},Bv.bind(null,n,l,a,t),null),e){if(n.flags|=2048,W===null)throw Error(S(349));u||(oa&127)!==0||qv(n,t,a)}return a}function qv(e,t,a){e.flags|=16384,e={getSnapshot:t,value:a},t=D.updateQueue,t===null?(t=zr(),D.updateQueue=t,t.stores=[e]):(a=t.stores,a===null?t.stores=[e]:a.push(e))}function Bv(e,t,a,n){t.value=a,t.getSnapshot=n,Yv(t)&&Gv(e)}function Lv(e,t,a){return a(function(){Yv(t)&&Gv(e)})}function Yv(e){var t=e.getSnapshot;e=e.value;try{var a=t();return!ot(e,a)}catch{return!0}}function Gv(e){var t=xn(e,2);t!==null&&Je(t,e,2)}function Rc(e){var t=Le();if(typeof e=="function"){var a=e;if(e=a(),vn){Ta(!0);try{a()}finally{Ta(!1)}}}return t.memoizedState=t.baseState=e,t.queue={pending:null,lanes:0,dispatch:null,lastRenderedReducer:ca,lastRenderedState:e},t}function Vv(e,t,a,n){return e.baseState=a,Qs(e,F,typeof n=="function"?n:ca)}function hx(e,t,a,n,l){if(Nr(e))throw Error(S(485));if(e=t.action,e!==null){var u={payload:l,action:e,next:null,isTransition:!0,status:"pending",value:null,reason:null,listeners:[],then:function(i){u.listeners.push(i)}};N.T!==null?a(!0):u.isTransition=!1,n(u),a=t.pending,a===null?(u.next=t.pending=u,Xv(t,u)):(u.next=a.next,t.pending=a.next=u)}}function Xv(e,t){var a=t.action,n=t.payload,l=e.state;if(t.isTransition){var u=N.T,i={};i.types=u!==null?u.types:null,N.T=i;try{var r=a(l,n),o=N.S;o!==null&&o(i,r),Cm(e,t,r)}catch(c){Uc(e,t,c)}finally{u!==null&&i.types!==null&&(u.types=i.types),N.T=u}}else try{u=a(l,n),Cm(e,t,u)}catch(c){Uc(e,t,c)}}function Cm(e,t,a){a!==null&&typeof a=="object"&&typeof a.then=="function"?a.then(function(n){Dm(e,t,n)},function(n){return Uc(e,t,n)}):Dm(e,t,a)}function Dm(e,t,a){t.status="fulfilled",t.value=a,Qv(t),e.state=a,t=e.pending,t!==null&&(a=t.next,a===t?e.pending=null:(a=a.next,t.next=a,Xv(e,a)))}function Uc(e,t,a){var n=e.pending;if(e.pending=null,n!==null){n=n.next;do t.status="rejected",t.reason=a,Qv(t),t=t.next;while(t!==n)}e.action=null}function Qv(e){e=e.listeners;for(var t=0;t<e.length;t++)(0,e[t])()}function Zv(e,t){return t}function km(e,t){if(k){var a=W.formState;if(a!==null){e:{var n=D;if(k){if(te){t:{for(var l=te,u=bt;l.nodeType!==8;){if(!u){l=null;break t}if(l=xt(l.nextSibling),l===null){l=null;break t}}u=l.data,l=u==="F!"||u==="F"?l:null}if(l){te=xt(l.nextSibling),n=l.data==="F!";break e}}Ya(n)}n=!1}n&&(t=a[0])}}return a=Le(),a.memoizedState=a.baseState=t,n={pending:null,lanes:0,dispatch:null,lastRenderedReducer:Zv,lastRenderedState:t},a.queue=n,a=oh.bind(null,D,n),n.dispatch=a,n=Rc(!1),u=Ws.bind(null,D,!1,n.queue),n=Le(),l={state:t,dispatch:null,action:e,pending:null},n.queue=l,a=hx.bind(null,D,l,u,a),l.dispatch=a,n.memoizedState=e,[t,a,!1]}function Rm(e){var t=se();return Kv(t,F,e)}function Kv(e,t,a){if(t=Qs(e,t,Zv)[0],e=_i(ca)[0],typeof t=="object"&&t!==null&&typeof t.then=="function")try{var n=Tu(t)}catch(i){throw i===bl?Or:i}else n=t;t=se();var l=t.queue,u=l.dispatch;return a!==t.memoizedState&&(D.flags|=2048,rl(9,{destroy:void 0},gx.bind(null,l,a),null)),[n,u,e]}function gx(e,t){e.action=t}function Um(e){var t=se(),a=F;if(a!==null)return Kv(t,a,e);se(),t=t.memoizedState,a=se();var n=a.queue.dispatch;return a.memoizedState=e,[t,n,!1]}function rl(e,t,a,n){return e={tag:e,create:a,deps:n,inst:t,next:null},t=D.updateQueue,t===null&&(t=zr(),D.updateQueue=t),a=t.lastEffect,a===null?t.lastEffect=e.next=e:(n=a.next,a.next=e,e.next=n,t.lastEffect=e),e}function Jv(){return se().memoizedState}function Ci(e,t,a,n){var l=Le();D.flags|=e,l.memoizedState=rl(1|t,{destroy:void 0},a,n===void 0?null:n)}function Mr(e,t,a,n){var l=se();n=n===void 0?null:n;var u=l.memoizedState.inst;F!==null&&n!==null&&Bs(n,F.memoizedState.deps)?l.memoizedState=rl(t,u,a,n):(D.flags|=e,l.memoizedState=rl(1|t,u,a,n))}function Hm(e,t){Ci(8390656,8,e,t)}function Zs(e,t){Mr(2048,8,e,t)}function px(e){D.flags|=4;var t=D.updateQueue;if(t===null)t=zr(),D.updateQueue=t,t.events=[e];else{var a=t.events;a===null?t.events=[e]:a.push(e)}}function Fv(e){var t=se().memoizedState;return px({ref:t,nextImpl:e}),function(){if((Y&2)!==0)throw Error(S(440));return t.impl.apply(void 0,arguments)}}function Wv(e,t){return Mr(4,2,e,t)}function $v(e,t){return Mr(4,4,e,t)}function Iv(e,t){if(typeof t=="function"){e=e();var a=t(e);return function(){typeof a=="function"?a():t(null)}}if(t!=null)return e=e(),t.current=e,function(){t.current=null}}function Pv(e,t,a){a=a!=null?a.concat([e]):null,Mr(4,4,Iv.bind(null,t,e),a)}function Ks(){}function eh(e,t){var a=se();t=t===void 0?null:t;var n=a.memoizedState;return t!==null&&Bs(t,n[1])?n[0]:(a.memoizedState=[e,t],e)}function th(e,t){var a=se();t=t===void 0?null:t;var n=a.memoizedState;if(t!==null&&Bs(t,n[1]))return n[0];if(n=e(),vn){Ta(!0);try{e()}finally{Ta(!1)}}return a.memoizedState=[n,t],n}function Js(e,t,a){return a===void 0||(oa&1073741824)!==0&&(q&261930)===0?e.memoizedState=t:(e.memoizedState=a,e=Kh(),D.lanes|=e,Xa|=e,a)}function ah(e,t,a,n){return ot(a,t)?a:Ga.current!==null?(e=Js(e,a,n),ot(e,t)||(he=!0),e):(oa&106)===0||(oa&1073741824)!==0&&(q&261930)===0?(he=!0,e.memoizedState=a):(e=Kh(),D.lanes|=e,Xa|=e,t)}function nh(e,t,a,n,l){var u=G.p;G.p=u!==0&&8>u?u:8;var i=N.T,r={};r.types=i!==null?i.types:null,N.T=r,Ws(e,!1,t,a);try{var o=l(),c=N.S;if(c!==null&&c(r,o),o!==null&&typeof o=="object"&&typeof o.then=="function"){var f=dx(o,n);Fl(e,t,f,rt(e))}else Fl(e,t,n,rt(e))}catch(h){Fl(e,t,{then:function(){},status:"rejected",reason:h},rt())}finally{G.p=u,i!==null&&r.types!==null&&(i.types=r.types),N.T=i}}function yx(){}function Hc(e,t,a,n){if(e.tag!==5)throw Error(S(476));var l=lh(e).queue;nh(e,l,t,nn,a===null?yx:function(){return uh(e),a(n)})}function lh(e){var t=e.memoizedState;if(t!==null)return t;t={memoizedState:nn,baseState:nn,baseQueue:null,queue:{pending:null,lanes:0,dispatch:null,lastRenderedReducer:ca,lastRenderedState:nn},next:null};var a={};return t.next={memoizedState:a,baseState:a,baseQueue:null,queue:{pending:null,lanes:0,dispatch:null,lastRenderedReducer:ca,lastRenderedState:a},next:null},e.memoizedState=t,e=e.alternate,e!==null&&(e.memoizedState=t),t}function uh(e){var t=lh(e);t.next===null&&(t=e.alternate.memoizedState),Fl(e,t.next.queue,{},rt())}function Fs(){return Ae(vl)}function ih(){return se().memoizedState}function rh(){return se().memoizedState}function bx(e){for(var t=e.return;t!==null;){switch(t.tag){case 24:case 3:var a=rt();e=Da(a);var n=ka(t,e,a);n!==null&&(Je(n,t,a),Zl(n,t,a)),t={cache:ks()},e.payload=t;return}t=t.return}}function xx(e,t,a){var n=rt();a={lane:n,revertLane:0,gesture:null,action:a,hasEagerState:!1,eagerState:null,next:null},Nr(e)?ch(t,a):(a=_s(e,t,a,n),a!==null&&(Je(a,e,n),sh(a,t,n)))}function oh(e,t,a){var n=rt();Fl(e,t,a,n)}function Fl(e,t,a,n){var l={lane:n,revertLane:0,gesture:null,action:a,hasEagerState:!1,eagerState:null,next:null};if(Nr(e))ch(t,l);else{var u=e.alternate;if(e.lanes===0&&(u===null||u.lanes===0)&&(u=t.lastRenderedReducer,u!==null))try{var i=t.lastRenderedState,r=u(i,a);if(l.hasEagerState=!0,l.eagerState=r,ot(r,i))return Er(e,t,l,0),W===null&&wr(),!1}catch{}if(a=_s(e,t,l,n),a!==null)return Je(a,e,n),sh(a,t,n),!0}return!1}function Ws(e,t,a,n){if(n={lane:2,revertLane:of(),gesture:null,action:n,hasEagerState:!1,eagerState:null,next:null},Nr(e)){if(t)throw Error(S(479))}else t=_s(e,a,n,2),t!==null&&Je(t,e,2)}function Nr(e){var t=e.alternate;return e===D||t!==null&&t===D}function ch(e,t){Pn=tr=!0;var a=e.pending;a===null?t.next=t:(t.next=a.next,a.next=t),e.pending=t}function sh(e,t,a){if((a&4194048)!==0){var n=t.lanes;n&=e.pendingLanes,a|=n,t.lanes=a,J0(e,a)}}var nr={readContext:Ae,use:Ar,useCallback:re,useContext:re,useEffect:re,useImperativeHandle:re,useLayoutEffect:re,useInsertionEffect:re,useMemo:re,useReducer:re,useRef:re,useState:re,useDebugValue:re,useDeferredValue:re,useTransition:re,useSyncExternalStore:re,useId:re,useHostTransitionStatus:re,useFormState:re,useActionState:re,useOptimistic:re,useMemoCache:re,useCacheRefresh:re,useEffectEvent:re},fh={readContext:Ae,use:Ar,useCallback:function(e,t){return Le().memoizedState=[e,t===void 0?null:t],e},useContext:Ae,useEffect:Hm,useImperativeHandle:function(e,t,a){a=a!=null?a.concat([e]):null,Ci(4194308,4,Iv.bind(null,t,e),a)},useLayoutEffect:function(e,t){return Ci(4194308,4,e,t)},useInsertionEffect:function(e,t){Ci(4,2,e,t)},useMemo:function(e,t){var a=Le();t=t===void 0?null:t;var n=e();if(vn){Ta(!0);try{e()}finally{Ta(!1)}}return a.memoizedState=[n,t],n},useReducer:function(e,t,a){var n=Le();if(a!==void 0){var l=a(t);if(vn){Ta(!0);try{a(t)}finally{Ta(!1)}}}else l=t;return n.memoizedState=n.baseState=l,e={pending:null,lanes:0,dispatch:null,lastRenderedReducer:e,lastRenderedState:l},n.queue=e,e=e.dispatch=xx.bind(null,D,e),[n.memoizedState,e]},useRef:function(e){var t=Le();return e={current:e},t.memoizedState=e},useState:function(e){e=Rc(e);var t=e.queue,a=oh.bind(null,D,t);return t.dispatch=a,[e.memoizedState,a]},useDebugValue:Ks,useDeferredValue:function(e,t){var a=Le();return Js(a,e,t)},useTransition:function(){var e=Rc(!1);return e=nh.bind(null,D,e.queue,!0,!1),Le().memoizedState=e,[!1,e]},useSyncExternalStore:function(e,t,a){var n=D,l=Le();if(k){if(a===void 0)throw Error(S(407));a=a()}else{if(a=t(),W===null)throw Error(S(349));(q&127)!==0||qv(n,t,a)}l.memoizedState=a;var u={value:a,getSnapshot:t};return l.queue=u,Hm(Lv.bind(null,n,u,e),[e]),n.flags|=2048,rl(9,{destroy:void 0},Bv.bind(null,n,u,a,t),null),a},useId:function(){var e=Le(),t=W.identifierPrefix;if(k){var a=Gt,n=Yt;a=(n&~(1<<32-it(n)-1)).toString(32)+a,t="_"+t+"R_"+a,a=ar++,0<a&&(t+="H"+a.toString(32)),t+="_"}else a=mx++,t="_"+t+"r_"+a.toString(32)+"_";return e.memoizedState=t},useHostTransitionStatus:Fs,useFormState:km,useActionState:km,useOptimistic:function(e){var t=Le();t.memoizedState=t.baseState=e;var a={pending:null,lanes:0,dispatch:null,lastRenderedReducer:null,lastRenderedState:null};return t.queue=a,t=Ws.bind(null,D,!0,a),a.dispatch=t,[e,t]},useMemoCache:Xs,useCacheRefresh:function(){return Le().memoizedState=bx.bind(null,D)},useEffectEvent:function(e){var t=Le(),a={impl:e};return t.memoizedState=a,function(){if((Y&2)!==0)throw Error(S(440));return a.impl.apply(void 0,arguments)}}},dh={readContext:Ae,use:Ar,useCallback:eh,useContext:Ae,useEffect:Zs,useImperativeHandle:Pv,useInsertionEffect:Wv,useLayoutEffect:$v,useMemo:th,useReducer:_i,useRef:Jv,useState:function(){return _i(ca)},useDebugValue:Ks,useDeferredValue:function(e,t){var a=se();return ah(a,F.memoizedState,e,t)},useTransition:function(){var e=_i(ca)[0],t=se().memoizedState;return[typeof e=="boolean"?e:Tu(e),t]},useSyncExternalStore:jv,useId:ih,useHostTransitionStatus:Fs,useFormState:Rm,useActionState:Rm,useOptimistic:function(e,t){var a=se();return Vv(a,F,e,t)},useMemoCache:Xs,useCacheRefresh:rh,useEffectEvent:Fv},Sx={readContext:Ae,use:Ar,useCallback:eh,useContext:Ae,useEffect:Zs,useImperativeHandle:Pv,useInsertionEffect:Wv,useLayoutEffect:$v,useMemo:th,useReducer:Zo,useRef:Jv,useState:function(){return Zo(ca)},useDebugValue:Ks,useDeferredValue:function(e,t){var a=se();return F===null?Js(a,e,t):ah(a,F.memoizedState,e,t)},useTransition:function(){var e=Zo(ca)[0],t=se().memoizedState;return[typeof e=="boolean"?e:Tu(e),t]},useSyncExternalStore:jv,useId:ih,useHostTransitionStatus:Fs,useFormState:Um,useActionState:Um,useOptimistic:function(e,t){var a=se();return F!==null?Vv(a,F,e,t):(a.baseState=e,[e,a.queue.dispatch])},useMemoCache:Xs,useCacheRefresh:rh,useEffectEvent:Fv};function Ko(e,t,a,n){t=e.memoizedState,a=a(n,t),a=a==null?t:$({},t,a),e.memoizedState=a,e.lanes===0&&(e.updateQueue.baseState=a)}var jc={enqueueSetState:function(e,t,a){e=e._reactInternals;var n=rt(),l=Da(n);l.payload=t,a!=null&&(l.callback=a),t=ka(e,l,n),t!==null&&(Je(t,e,n),Zl(t,e,n))},enqueueReplaceState:function(e,t,a){e=e._reactInternals;var n=rt(),l=Da(n);l.tag=1,l.payload=t,a!=null&&(l.callback=a),t=ka(e,l,n),t!==null&&(Je(t,e,n),Zl(t,e,n))},enqueueForceUpdate:function(e,t){e=e._reactInternals;var a=rt(),n=Da(a);n.tag=2,t!=null&&(n.callback=t),t=ka(e,n,a),t!==null&&(Je(t,e,a),Zl(t,e,a))}};function jm(e,t,a,n,l,u,i){return e=e.stateNode,typeof e.shouldComponentUpdate=="function"?e.shouldComponentUpdate(n,u,i):t.prototype&&t.prototype.isPureReactComponent?!lu(a,n)||!lu(l,u):!0}function qm(e,t,a,n){e=t.state,typeof t.componentWillReceiveProps=="function"&&t.componentWillReceiveProps(a,n),typeof t.UNSAFE_componentWillReceiveProps=="function"&&t.UNSAFE_componentWillReceiveProps(a,n),t.state!==e&&jc.enqueueReplaceState(t,t.state,null)}function hn(e,t){var a=t;if("ref"in t){a={};for(var n in t)n!=="ref"&&(a[n]=t[n])}if(e=e.defaultProps){a===t&&(a=$({},a));for(var l in e)a[l]===void 0&&(a[l]=e[l])}return a}function mh(e){Ki(e)}function vh(e){console.error(e)}function hh(e){Ki(e)}function lr(e,t){try{var a=e.onUncaughtError;a(t.value,{componentStack:t.stack})}catch(n){setTimeout(function(){throw n})}}function Bm(e,t,a){try{var n=e.onCaughtError;n(a.value,{componentStack:a.stack,errorBoundary:t.tag===1?t.stateNode:null})}catch(l){setTimeout(function(){throw l})}}function qc(e,t,a){return a=Da(a),a.tag=3,a.payload={element:null},a.callback=function(){lr(e,t)},a}function gh(e){return e=Da(e),e.tag=3,e}function ph(e,t,a,n){var l=a.type.getDerivedStateFromError;if(typeof l=="function"){var u=n.value;e.payload=function(){return l(u)},e.callback=function(){Bm(t,a,n)}}var i=a.stateNode;i!==null&&typeof i.componentDidCatch=="function"&&(e.callback=function(){Bm(t,a,n),typeof l!="function"&&(Ha===null?Ha=new Set([this]):Ha.add(this));var r=n.stack;this.componentDidCatch(n.value,{componentStack:r!==null?r:""})})}function wx(e,t,a,n,l){if(a.flags|=32768,n!==null&&typeof n=="object"&&typeof n.then=="function"){if(t=a.alternate,t!==null&&sn(t,a,l,!0),a=Ce.current,a!==null){switch(a.tag){case 31:case 13:case 19:return Re===null?dr():a.alternate===null&&oe===0&&(oe=3),a.flags&=-257,a.flags|=65536,a.lanes=l,n===Ii?a.flags|=16384:(t=a.updateQueue,t===null?a.updateQueue=new Set([n]):t.add(n),ec(e,n,l)),!1;case 22:return a.flags|=65536,n===Ii?a.flags|=16384:(t=a.updateQueue,t===null?(t={transitions:null,markerInstances:null,retryQueue:new Set([n])},a.updateQueue=t):(a=t.retryQueue,a===null?t.retryQueue=new Set([n]):a.add(n)),ec(e,n,l)),!1}throw Error(S(435,a.tag))}return ec(e,n,l),dr(),!1}if(k)return t=Ce.current,t!==null?((t.flags&65536)===0&&(t.flags|=256),t.flags|=65536,t.lanes=l,n!==zc&&(e=Error(S(422),{cause:n}),iu(yt(e,a)))):(n!==zc&&(t=Error(S(423),{cause:n}),iu(yt(t,a))),e=e.current.alternate,e.flags|=65536,l&=-l,e.lanes|=l,n=yt(n,a),l=qc(e.stateNode,n,l),Qo(e,l),oe!==4&&(oe=2)),!1;var u=Error(S(520),{cause:n});if(u=yt(u,a),Pl===null?Pl=[u]:Pl.push(u),oe!==4&&(oe=2),t===null)return!0;n=yt(n,a),a=t;do{switch(a.tag){case 3:return a.flags|=65536,e=l&-l,a.lanes|=e,e=qc(a.stateNode,n,e),Qo(a,e),!1;case 1:if(t=a.type,u=a.stateNode,(a.flags&128)===0&&(typeof t.getDerivedStateFromError=="function"||u!==null&&typeof u.componentDidCatch=="function"&&(Ha===null||!Ha.has(u))))return a.flags|=65536,l&=-l,a.lanes|=l,l=gh(l),ph(l,e,a,n),Qo(a,l),!1;break;case 22:if(a.memoizedState!==null)return a.flags|=65536,!1}a=a.return}while(a!==null);return!1}var $s=Error(S(461)),he=!1;function pe(e,t,a,n){t.child=e===null?Cv(t,null,a,n):mn(t,e.child,a,n)}function Lm(e,t,a,n,l){a=a.render;var u=t.ref;if("ref"in n){var i={};for(var r in n)r!=="ref"&&(i[r]=n[r])}else i=n;return fn(t),n=Ls(e,t,a,i,u,l),r=Ys(),e!==null&&!he?(Gs(e,t,l),sa(e,t,l)):(k&&r&&Tr(t),t.flags|=1,pe(e,t,n,l),t.child)}function Ym(e,t,a,n,l){if(e===null){var u=a.type;return typeof u=="function"&&!Cs(u)&&u.defaultProps===void 0&&a.compare===null?(t.tag=15,t.type=u,yh(e,t,u,n,l)):(e=Ai(a.type,null,n,t,t.mode,l),e.ref=t.ref,e.return=t,t.child=e)}if(u=e.child,!Ps(e,l)){var i=u.memoizedProps;if(a=a.compare,a=a!==null?a:lu,a(i,n)&&e.ref===t.ref)return sa(e,t,l)}return t.flags|=1,e=la(u,n),e.ref=t.ref,e.return=t,t.child=e}function yh(e,t,a,n,l){if(e!==null){var u=e.memoizedProps;if(lu(u,n)&&e.ref===t.ref)if(he=!1,t.pendingProps=n=u,Ps(e,l))(e.flags&131072)!==0&&(he=!0);else return t.lanes=e.lanes,sa(e,t,l)}return Bc(e,t,a,n,l)}function bh(e,t,a,n){var l=n.children,u=e!==null?e.memoizedState:null;if(e===null&&t.stateNode===null&&(t.stateNode={_visibility:1,_pendingMarkers:null,_retryCache:null,_transitions:null}),n.mode==="hidden"){if((t.flags&128)!==0){if(u=u!==null?u.baseLanes|a:a,e!==null){for(n=t.child=e.child,l=0;n!==null;)l=l|n.lanes|n.childLanes,n=n.sibling;n=l&~u}else n=0,t.child=null;return Gm(e,t,u,a,n)}if((a&536870912)!==0)t.memoizedState={baseLanes:0,cachePool:null},e!==null&&Ni(t,u!==null?u.cachePool:null),u!==null?_m(t,u):Dc(),Rv(t);else return n=t.lanes=536870912,Gm(e,t,u!==null?u.baseLanes|a:a,a,n)}else u!==null?(Ni(t,u.cachePool),_m(t,u),Ua(),t.memoizedState=null):(e!==null&&Ni(t,null),Dc(),Ua());return pe(e,t,l,a),t.child}function Wl(e,t){return e!==null&&e.tag===22||t.stateNode!==null||(t.stateNode={_visibility:1,_pendingMarkers:null,_retryCache:null,_transitions:null}),t.sibling}function Gm(e,t,a,n,l){var u=Rs();return u=u===null?null:{parent:ve._currentValue,pool:u},t.memoizedState={baseLanes:a,cachePool:u},e!==null&&Ni(t,null),Dc(),Rv(t),e!==null&&sn(e,t,n,!0),t.childLanes=l,null}function Di(e,t){return t=_r({mode:t.mode,children:t.children},e.mode),t.ref=e.ref,e.child=t,t.return=e,t}function Vm(e,t,a){return mn(t,e.child,null,a),e=Di(t,t.pendingProps),e.flags|=2,tt(t),t.memoizedState=null,e}function Ex(e,t,a){var n=t.pendingProps,l=(t.flags&128)!==0;if(t.flags&=-129,e===null){if(k){if(n.mode==="hidden")return e=Di(t,n),t.lanes=536870912,e.memoizedState={baseLanes:0,cachePool:null},Wl(null,e);if(kc(t),(e=te)?(e=bg(e,bt),e=e!==null&&e.data==="&"?e:null,e!==null&&(t.memoizedState={dehydrated:e,treeContext:La!==null?{id:Yt,overflow:Gt}:null,retryLane:536870912,hydrationErrors:null},a=Tv(e),a.return=t,t.child=a,Ee=t,te=null)):e=null,e===null)throw Ya(t);return t.lanes=536870912,null}return Di(t,n)}var u=e.memoizedState;if(u!==null){var i=u.dehydrated;if(kc(t),l)if(t.flags&256)t.flags&=-257,t=Vm(e,t,a);else if(t.memoizedState!==null)t.child=e.child,t.flags|=128,t=null;else throw Error(S(558));else if(he||sn(e,t,a,!1),l=(a&e.childLanes)!==0,he||l){if(Ga.current===null){if(n=W,n!==null&&(i=F0(n,a),i!==0&&i!==u.retryLane))throw u.retryLane=i,xn(e,i),Je(n,e,i),$s;dr()}t=Vm(e,t,a)}else e=u.treeContext,te=xt(i.nextSibling),Ee=t,k=!0,Ca=null,bt=!1,e!==null&&zv(t,e),t=Di(t,n),t.flags|=134221824;return t}return e=la(e.child,{mode:n.mode,children:n.children}),e.ref=t.ref,t.child=e,e.return=t,e}function kn(e,t){var a=t.ref;if(a===null)e!==null&&e.ref!==null&&(t.flags|=4194816);else{if(typeof a!="function"&&typeof a!="object")throw Error(S(284));(e===null||e.ref!==a)&&(t.flags|=4194816)}}function Bc(e,t,a,n,l){return fn(t),a=Ls(e,t,a,n,void 0,l),n=Ys(),e!==null&&!he?(Gs(e,t,l),sa(e,t,l)):(k&&n&&Tr(t),t.flags|=1,pe(e,t,a,l),t.child)}function Xm(e,t,a,n,l,u){return fn(t),t.updateQueue=null,a=Hv(t,n,a,l),Uv(e),n=Ys(),e!==null&&!he?(Gs(e,t,u),sa(e,t,u)):(k&&n&&Tr(t),t.flags|=1,pe(e,t,a,u),t.child)}function Qm(e,t,a,n,l){if(fn(t),t.stateNode===null){var u=Xn,i=a.contextType;typeof i=="object"&&i!==null&&(u=Ae(i)),u=new a(n,u),t.memoizedState=u.state!==null&&u.state!==void 0?u.state:null,u.updater=jc,t.stateNode=u,u._reactInternals=t,u=t.stateNode,u.props=n,u.state=t.memoizedState,u.refs={},Hs(t),i=a.contextType,u.context=typeof i=="object"&&i!==null?Ae(i):Xn,u.state=t.memoizedState,i=a.getDerivedStateFromProps,typeof i=="function"&&(Ko(t,a,i,n),u.state=t.memoizedState),typeof a.getDerivedStateFromProps=="function"||typeof u.getSnapshotBeforeUpdate=="function"||typeof u.UNSAFE_componentWillMount!="function"&&typeof u.componentWillMount!="function"||(i=u.state,typeof u.componentWillMount=="function"&&u.componentWillMount(),typeof u.UNSAFE_componentWillMount=="function"&&u.UNSAFE_componentWillMount(),i!==u.state&&jc.enqueueReplaceState(u,u.state,null),Jl(t,n,u,l),Kl(),u.state=t.memoizedState),typeof u.componentDidMount=="function"&&(t.flags|=4194308),n=!0}else if(e===null){u=t.stateNode;var r=t.memoizedProps,o=hn(a,r);u.props=o;var c=u.context,f=a.contextType;i=Xn,typeof f=="object"&&f!==null&&(i=Ae(f));var h=a.getDerivedStateFromProps;f=typeof h=="function"||typeof u.getSnapshotBeforeUpdate=="function",r=t.pendingProps!==r,f||typeof u.UNSAFE_componentWillReceiveProps!="function"&&typeof u.componentWillReceiveProps!="function"||(r||c!==i)&&qm(t,u,n,i),wa=!1;var s=t.memoizedState;u.state=s,Jl(t,n,u,l),Kl(),c=t.memoizedState,r||s!==c||wa?(typeof h=="function"&&(Ko(t,a,h,n),c=t.memoizedState),(o=wa||jm(t,a,o,n,s,c,i))?(f||typeof u.UNSAFE_componentWillMount!="function"&&typeof u.componentWillMount!="function"||(typeof u.componentWillMount=="function"&&u.componentWillMount(),typeof u.UNSAFE_componentWillMount=="function"&&u.UNSAFE_componentWillMount()),typeof u.componentDidMount=="function"&&(t.flags|=4194308)):(typeof u.componentDidMount=="function"&&(t.flags|=4194308),t.memoizedProps=n,t.memoizedState=c),u.props=n,u.state=c,u.context=i,n=o):(typeof u.componentDidMount=="function"&&(t.flags|=4194308),n=!1)}else{u=t.stateNode,_c(e,t),i=t.memoizedProps,f=hn(a,i),u.props=f,h=t.pendingProps,s=u.context,c=a.contextType,o=Xn,typeof c=="object"&&c!==null&&(o=Ae(c)),r=a.getDerivedStateFromProps,(c=typeof r=="function"||typeof u.getSnapshotBeforeUpdate=="function")||typeof u.UNSAFE_componentWillReceiveProps!="function"&&typeof u.componentWillReceiveProps!="function"||(i!==h||s!==o)&&qm(t,u,n,o),wa=!1,s=t.memoizedState,u.state=s,Jl(t,n,u,l),Kl();var m=t.memoizedState;i!==h||s!==m||wa||e!==null&&e.dependencies!==null&&$i(e.dependencies)?(typeof r=="function"&&(Ko(t,a,r,n),m=t.memoizedState),(f=wa||jm(t,a,f,n,s,m,o)||e!==null&&e.dependencies!==null&&$i(e.dependencies))?(c||typeof u.UNSAFE_componentWillUpdate!="function"&&typeof u.componentWillUpdate!="function"||(typeof u.componentWillUpdate=="function"&&u.componentWillUpdate(n,m,o),typeof u.UNSAFE_componentWillUpdate=="function"&&u.UNSAFE_componentWillUpdate(n,m,o)),typeof u.componentDidUpdate=="function"&&(t.flags|=4),typeof u.getSnapshotBeforeUpdate=="function"&&(t.flags|=1024)):(typeof u.componentDidUpdate!="function"||i===e.memoizedProps&&s===e.memoizedState||(t.flags|=4),typeof u.getSnapshotBeforeUpdate!="function"||i===e.memoizedProps&&s===e.memoizedState||(t.flags|=1024),t.memoizedProps=n,t.memoizedState=m),u.props=n,u.state=m,u.context=o,n=f):(typeof u.componentDidUpdate!="function"||i===e.memoizedProps&&s===e.memoizedState||(t.flags|=4),typeof u.getSnapshotBeforeUpdate!="function"||i===e.memoizedProps&&s===e.memoizedState||(t.flags|=1024),n=!1)}return u=n,kn(e,t),n=(t.flags&128)!==0,u||n?(u=t.stateNode,a=n&&typeof a.getDerivedStateFromError!="function"?null:u.render(),t.flags|=1,e!==null&&n?(t.child=mn(t,e.child,null,l),t.child=mn(t,null,a,l)):pe(e,t,a,l),t.memoizedState=u.state,e=t.child):e=sa(e,t,l),e}function Zm(e,t,a,n){return cn(),t.flags|=256,pe(e,t,a,n),t.child}var Lc={dehydrated:null,treeContext:null,retryLane:0,hydrationErrors:null};function Yc(e){return{baseLanes:e,cachePool:Mv()}}function Gc(e,t,a){return e=e!==null?e.childLanes&~a:0,t&&(e|=nt),e}function xh(e,t,a){var n=t.pendingProps,l=!1,u=(t.flags&128)!==0,i;if((i=u)||(i=e!==null&&e.memoizedState===null?!1:(Ne.current&2)!==0),i&&(l=!0,t.flags&=-129),i=(t.flags&32)!==0,t.flags&=-33,e===null){if(k){if(l?Ra(t):Ua(),(e=te)?(e=bg(e,bt),e=e!==null&&e.data!=="&"?e:null,e!==null&&(t.memoizedState={dehydrated:e,treeContext:La!==null?{id:Yt,overflow:Gt}:null,retryLane:536870912,hydrationErrors:null},a=Tv(e),a.return=t,t.child=a,Ee=t,te=null)):e=null,e===null)throw Ya(t);return df(e)?t.lanes=32:t.lanes=536870912,null}return u=n.children,n=n.fallback,l?(Ua(),l=t.mode,u=_r({mode:"hidden",children:u},l),n=ln(n,l,a,null),u.return=t,n.return=t,u.sibling=n,t.child=u,n=t.child,n.memoizedState=Yc(a),n.childLanes=Gc(e,i,a),t.memoizedState=Lc,Wl(null,n)):(Ra(t),Is(t,u))}var r=e.memoizedState;if(r!==null){var o=r.dehydrated;if(o!==null)return Tx(e,t,u,i,n,o,r,a)}return l?(Ua(),l=n.fallback,u=t.mode,r=e.child,o=r.sibling,n=la(r,{mode:"hidden",children:n.children}),n.subtreeFlags=r.subtreeFlags&1206910976,o!==null?l=la(o,l):(l=ln(l,u,a,null),l.flags|=2),l.return=t,n.return=t,n.sibling=l,t.child=n,Wl(null,n),n=t.child,l=e.child.memoizedState,l===null?l=Yc(a):(u=l.cachePool,u!==null?(r=ve._currentValue,u=u.parent!==r?{parent:r,pool:r}:u):u=Mv(),l={baseLanes:l.baseLanes|a,cachePool:u}),n.memoizedState=l,n.childLanes=Gc(e,i,a),t.memoizedState=Lc,Wl(e.child,n)):(Ra(t),a=e.child,e=a.sibling,a=la(a,{mode:"visible",children:n.children}),a.return=t,a.sibling=null,e!==null&&(i=t.deletions,i===null?(t.deletions=[e],t.flags|=16):i.push(e)),t.child=a,t.memoizedState=null,a)}function Is(e,t){return t=_r({mode:"visible",children:t},e.mode),t.return=e,e.child=t}function _r(e,t){return e=Ke(22,e,null,t),e.lanes=0,e}function mi(e,t,a){return mn(t,e.child,null,a),e=Is(t,t.pendingProps.children),e.flags|=2,t.memoizedState=null,e}function Tx(e,t,a,n,l,u,i,r){if(a)return t.flags&256?(Ra(t),t.flags&=-257,mi(e,t,r)):t.memoizedState!==null?(Ua(),t.child=e.child,t.flags|=128,null):(Ua(),u=l.fallback,i=t.mode,l=_r({mode:"visible",children:l.children},i),u=ln(u,i,r,null),u.flags|=2,l.return=t,u.return=t,l.sibling=u,t.child=l,mn(t,e.child,null,r),l=t.child,l.memoizedState=Yc(r),l.childLanes=Gc(e,n,r),t.memoizedState=Lc,Wl(null,l));if(Ra(t),df(u)){if(n=u.nextSibling&&u.nextSibling.dataset,n)var o=n.dgst;return n=o,n!==""&&(l=Error(S(419)),l.stack="",l.digest=n,iu({value:l,source:null,stack:null})),mi(e,t,r)}if(he||sn(e,t,r,!1),n=(r&e.childLanes)!==0,he||n){if(Ga.current!==null)return mi(e,t,r);if(n=W,n!==null&&(l=F0(n,r),l!==0&&l!==i.retryLane))throw i.retryLane=l,xn(e,l),Je(n,e,l),$s;return ms(u)||dr(),mi(e,t,r)}return ms(u)?(t.flags|=192,t.child=e.child,null):(e=i.treeContext,te=xt(u.nextSibling),Ee=t,k=!0,Ca=null,bt=!1,e!==null&&zv(t,e),t=Is(t,l.children),t.flags|=134221824,t)}function Km(e,t,a){e.lanes|=t;var n=e.alternate;n!==null&&(n.lanes|=t),Mi(e.return,t,a)}function Jm(e){for(var t=null;e!==null;){var a=e.alternate;a!==null&&er(a)===null&&(t=e),e=e.sibling}return t}function vi(e,t,a,n,l,u){var i=e.memoizedState;i===null?e.memoizedState={isBackwards:t,rendering:null,renderingStartTime:0,last:n,tail:a,tailMode:l,treeForkCount:u}:(i.isBackwards=t,i.rendering=null,i.renderingStartTime=0,i.last=n,i.tail=a,i.tailMode=l,i.treeForkCount=u)}function Jo(e){var t=e.child;for(e.child=null;t!==null;){var a=t.sibling;t.sibling=e.child,e.child=t,t=a}}function Vc(e,t,a){var n=t.pendingProps,l=n.revealOrder,u=n.tail;n=n.children;var i=Ne.current;if(t.flags&128)return ou(t,i),null;var r=(i&2)!==0;if(r?(i=i&1|2,t.flags|=128):i&=1,ou(t,i),l==="backwards"&&e!==null?(Jo(e),pe(e,t,n,a),Jo(e)):pe(e,t,n,a),n=k?uu:0,!r&&e!==null&&(e.flags&128)!==0)e:for(e=t.child;e!==null;){if(e.tag===13)e.memoizedState!==null&&Km(e,a,t);else if(e.tag===19)Km(e,a,t);else if(e.child!==null){e.child.return=e,e=e.child;continue}if(e===t)break e;for(;e.sibling===null;){if(e.return===null||e.return===t)break e;e=e.return}e.sibling.return=e.return,e=e.sibling}switch(l){case"backwards":a=Jm(t.child),a===null?(l=t.child,t.child=null):(l=a.sibling,a.sibling=null,Jo(t)),vi(t,!0,l,null,u,n);break;case"unstable_legacy-backwards":for(a=null,l=t.child,t.child=null;l!==null;){if(e=l.alternate,e!==null&&er(e)===null){t.child=l;break}e=l.sibling,l.sibling=a,a=l,l=e}vi(t,!0,a,null,u,n);break;case"together":vi(t,!1,null,null,void 0,n);break;case"independent":t.memoizedState=null;break;default:a=Jm(t.child),a===null?(l=t.child,t.child=null):(l=a.sibling,a.sibling=null),vi(t,!1,l,a,u,n)}return t.child}function Fm(e,t,a){var n=t.pendingProps;return za(t,t.type,n.value),pe(e,t,n.children,a),t.child}function sa(e,t,a){if(e!==null&&(t.dependencies=e.dependencies),Xa|=t.lanes,(a&t.childLanes)===0)if(e!==null){if(sn(e,t,a,!1),(a&t.childLanes)===0)return null}else return null;if(e!==null&&t.child!==e.child)throw Error(S(153));if(t.child!==null){for(e=t.child,a=la(e,e.pendingProps),t.child=a,a.return=t;e.sibling!==null;)e=e.sibling,a=a.sibling=la(e,e.pendingProps),a.return=t;a.sibling=null}return t.child}function Ps(e,t){return(e.lanes&t)!==0?!0:(e=e.dependencies,!!(e!==null&&$i(e)))}function Ox(e,t,a){switch(t.tag){case 3:Vi(t,t.stateNode.containerInfo),za(t,ve,e.memoizedState.cache),cn();break;case 27:case 5:gc(t);break;case 4:Vi(t,t.stateNode.containerInfo);break;case 10:za(t,t.type,t.memoizedProps.value);break;case 31:if(t.memoizedState!==null)return t.flags|=128,kc(t),null;break;case 13:var n=t.memoizedState;if(n!==null){if(n.dehydrated!==null)return Ra(t),t.flags|=128,null;n=sn(e,t,a,!1);var l=t.child.childLanes;return n||(a&l)!==0?xh(e,t,a):(Ra(t),e=sa(e,t,a),e!==null?e.sibling:null)}Ra(t);break;case 19:if(t.flags&128)return Vc(e,t,a);if(l=(e.flags&128)!==0,n=(a&t.childLanes)!==0,n||(sn(e,t,a,!1),n=(a&t.childLanes)!==0),l){if(n)return Vc(e,t,a);t.flags|=128}if(l=t.memoizedState,l!==null&&(l.rendering=null,l.tail=null,l.lastEffect=null),ou(t,Ne.current),n)break;return null;case 22:return t.lanes=0,bh(e,t,a,t.pendingProps);case 24:za(t,ve,e.memoizedState.cache)}return sa(e,t,a)}function Sh(e,t,a){if(e!==null)if(e.memoizedProps!==t.pendingProps)he=!0;else{if(!Ps(e,a)&&(t.flags&128)===0)return he=!1,Ox(e,t,a);he=(e.flags&131072)!==0}else he=!1,k&&(t.flags&1048576)!==0&&Ov(t,uu,t.index);switch(t.lanes=0,t.tag){case 16:e:{var n=t.pendingProps;if(e=Pa(t.elementType),t.type=e,typeof e=="function")Cs(e)?(n=hn(e,n),t.tag=1,t=Qm(null,t,e,n,a)):(t.tag=0,t=Bc(null,t,e,n,a));else{if(e!=null){var l=e.$$typeof;if(l===ys){t.tag=11,t=Lm(null,t,e,n,a);break e}else if(l===bs){t.tag=14,t=Ym(null,t,e,n,a);break e}else if(l===Bt){t.tag=10,t.type=e,t=Fm(null,t,a);break e}}throw t=vc(e)||e,Error(S(306,t,""))}}return t;case 0:return Bc(e,t,t.type,t.pendingProps,a);case 1:return n=t.type,l=hn(n,t.pendingProps),Qm(e,t,n,l,a);case 3:e:{if(Vi(t,t.stateNode.containerInfo),e===null)throw Error(S(387));n=t.pendingProps;var u=t.memoizedState;l=u.element,_c(e,t),Jl(t,n,null,a);var i=t.memoizedState;if(n=i.cache,za(t,ve,n),n!==u.cache&&Mc(t,[ve],a,!0),Kl(),n=i.element,u.isDehydrated)if(u={element:n,isDehydrated:!1,cache:i.cache},t.updateQueue.baseState=u,t.memoizedState=u,t.flags&256){t=Zm(e,t,n,a);break e}else if(n!==l){l=yt(Error(S(424)),t),iu(l),t=Zm(e,t,n,a);break e}else for(e=t.stateNode.containerInfo,e.nodeType===9?e=e.body:e=e.nodeName==="HTML"?e.ownerDocument.body:e,te=xt(e.firstChild),Ee=t,k=!0,Ca=null,bt=!0,a=Cv(t,null,n,a),t.child=a;a;)a.flags=a.flags&-3|134221824,a=a.sibling;else{if(cn(),n===l){t=sa(e,t,a);break e}pe(e,t,n,a)}t=t.child}return t;case 26:return kn(e,t),e===null?(a=w0(t.type,null,t.pendingProps,null))?t.memoizedState=a:k||(t.stateNode=sg(t.type,t.pendingProps,_a.current,t)):t.memoizedState=w0(t.type,e.memoizedProps,t.pendingProps,e.memoizedState),null;case 27:return gc(t),e===null&&k&&(n=t.stateNode=xg(t.type,t.pendingProps,_a.current),Ee=t,bt=!0,l=te,Za(t.type)?(vs=l,te=xt(n.firstChild)):te=l),pe(e,t,t.pendingProps.children,a),kn(e,t),e===null&&(t.flags|=4194304),t.child;case 5:return e===null&&k&&((l=n=te)&&(n=p2(n,t.type,t.pendingProps,bt),n!==null?(t.stateNode=n,Ee=t,te=xt(n.firstChild),bt=!1,l=!0):l=!1),l||Ya(t)),gc(t),l=t.type,u=t.pendingProps,i=e!==null?e.memoizedProps:null,n=u.children,ss(l,u)?n=null:i!==null&&ss(l,i)&&(t.flags|=32),t.memoizedState!==null&&(l=Ls(e,t,vx,null,null,a),vl._currentValue=l),kn(e,t),pe(e,t,n,a),t.child;case 6:return e===null&&k&&((e=a=te)&&(a=y2(a,t.pendingProps,bt),a!==null?(t.stateNode=a,Ee=t,te=null,e=!0):e=!1),e||Ya(t)),null;case 13:return xh(e,t,a);case 4:return Vi(t,t.stateNode.containerInfo),n=t.pendingProps,e===null?t.child=mn(t,null,n,a):pe(e,t,n,a),t.child;case 11:return Lm(e,t,t.type,t.pendingProps,a);case 7:return n=t.pendingProps,kn(e,t),pe(e,t,n,a),t.child;case 8:return pe(e,t,t.pendingProps.children,a),t.child;case 12:return pe(e,t,t.pendingProps.children,a),t.child;case 10:return Fm(e,t,a);case 9:return l=t.type._context,n=t.pendingProps.children,fn(t),l=Ae(l),n=n(l),t.flags|=1,pe(e,t,n,a),t.child;case 14:return Ym(e,t,t.type,t.pendingProps,a);case 15:return yh(e,t,t.type,t.pendingProps,a);case 19:return Vc(e,t,a);case 31:return Ex(e,t,a);case 22:return bh(e,t,a,t.pendingProps);case 24:return fn(t),n=Ae(ve),e===null?(l=Rs(),l===null&&(l=W,u=ks(),l.pooledCache=u,u.refCount++,u!==null&&(l.pooledCacheLanes|=a),l=u),t.memoizedState={parent:n,cache:l},Hs(t),za(t,ve,l)):((e.lanes&a)!==0&&(_c(e,t),Jl(t,null,null,a),Kl()),l=e.memoizedState,u=t.memoizedState,l.parent!==n?(l={parent:n,cache:n},t.memoizedState=l,t.lanes===0&&(t.memoizedState=t.updateQueue.baseState=l),za(t,ve,n)):(n=u.cache,za(t,ve,n),n!==l.cache&&Mc(t,[ve],a,!0))),pe(e,t,t.pendingProps.children,a),t.child;case 30:return t.stateNode===null&&(t.stateNode={autoName:null,paired:null,clones:null,ref:null}),n=t.pendingProps,n.name!=null&&n.name!=="auto"?t.flags|=e===null?18882560:18874368:k&&Tr(t),e!==null&&e.memoizedProps.name!==n.name?t.flags|=4194816:kn(e,t),pe(e,t,n.children,a),t.child;case 29:throw t.pendingProps}throw Error(S(156,t.tag))}function ta(e){e.flags|=4}function Fo(e,t,a,n,l){var u;if((u=(e.mode&32)!==0)&&(u=a===null?O0(t,n):O0(t,n)&&(n.src!==a.src||n.srcSet!==a.srcSet)),u){if(e.flags|=16777216,(l&335544128)===l)if(e.stateNode.complete)e.flags|=8192;else if(Wh())e.flags|=8192;else throw rn=Ii,Us}else e.flags&=-16777217}function Wm(e,t){if(t.type!=="stylesheet"||(t.state.loading&4)!==0)e.flags&=-16777217;else if(e.flags|=16777216,!Tg(t))if(Wh())e.flags|=8192;else throw rn=Ii,Us}function hi(e,t){t!==null&&(e.flags|=4),e.flags&16384&&(t=e.tag!==22?Z0():536870912,e.lanes|=t,ol|=t)}function kl(e,t){if(!k)switch(e.tailMode){case"visible":break;case"collapsed":for(var a=e.tail,n=null;a!==null;)a.alternate!==null&&(n=a),a=a.sibling;n===null?t||e.tail===null?e.tail=null:e.tail.sibling=null:n.sibling=null;break;default:for(t=e.tail,a=null;t!==null;)t.alternate!==null&&(a=t),t=t.sibling;a===null?e.tail=null:a.sibling=null}}function ee(e){var t=e.alternate!==null&&e.alternate.child===e.child,a=0,n=0;if(t)for(var l=e.child;l!==null;)a|=l.lanes|l.childLanes,n|=l.subtreeFlags&1206910976,n|=l.flags&1206910976,l.return=e,l=l.sibling;else for(l=e.child;l!==null;)a|=l.lanes|l.childLanes,n|=l.subtreeFlags,n|=l.flags,l.return=e,l=l.sibling;return e.subtreeFlags|=n,e.childLanes=a,t}function zx(e,t,a){var n=t.pendingProps;switch(Ds(t),t.tag){case 16:case 15:case 0:case 11:case 7:case 8:case 12:case 9:case 14:return ee(t),null;case 1:return ee(t),null;case 3:return a=t.stateNode,n=null,e!==null&&(n=e.memoizedState.cache),t.memoizedState.cache!==n&&(t.flags|=2048),ua(ve),ll(),a.pendingContext&&(a.context=a.pendingContext,a.pendingContext=null),(e===null||e.child===null)&&(Cn(t)?ta(t):e===null||e.memoizedState.isDehydrated&&(t.flags&256)===0||(t.flags|=1024,Xo())),ee(t),null;case 26:var l=t.type,u=t.memoizedState;return e===null?(ta(t),u!==null?(ee(t),Wm(t,u)):(ee(t),Fo(t,l,null,n,a))):u?u!==e.memoizedState?(ta(t),ee(t),Wm(t,u)):(ee(t),t.flags&=-16777217):(e=e.memoizedProps,e!==n&&ta(t),ee(t),Fo(t,l,e,n,a)),null;case 27:if(Xi(t),a=_a.current,l=t.type,e!==null&&t.stateNode!=null)e.memoizedProps!==n&&ta(t);else{if(!n){if(t.stateNode===null)throw Error(S(166));return ee(t),t.subtreeFlags&=-33554433,null}e=Vt.current,Cn(t)?Em(t,e):(e=xg(l,n,a),t.stateNode=e,ta(t))}return ee(t),t.subtreeFlags&=-33554433,null;case 5:if(Xi(t),l=t.type,e!==null&&t.stateNode!=null)e.memoizedProps!==n&&ta(t);else{if(!n){if(t.stateNode===null)throw Error(S(166));return ee(t),t.subtreeFlags&=-33554433,null}if(u=Vt.current,Cn(t))Em(t,u);else{var i=du(_a.current);switch(u){case 1:u=i.createElementNS("http://www.w3.org/2000/svg",l);break;case 2:u=i.createElementNS("http://www.w3.org/1998/Math/MathML",l);break;default:switch(l){case"svg":u=i.createElementNS("http://www.w3.org/2000/svg",l);break;case"math":u=i.createElementNS("http://www.w3.org/1998/Math/MathML",l);break;case"script":u=i.createElement("div"),u.innerHTML="<script><\/script>",u=u.removeChild(u.firstChild);break;case"select":u=typeof n.is=="string"?i.createElement("select",{is:n.is}):i.createElement("select"),n.multiple?u.multiple=!0:n.size&&(u.size=n.size);break;default:u=typeof n.is=="string"?i.createElement(l,{is:n.is}):i.createElement(l)}}u[ze]=t,u[We]=n;e:for(i=t.child;i!==null;){if(i.tag===5||i.tag===6)u.appendChild(i.stateNode);else if(i.tag!==4&&i.tag!==27&&i.child!==null){i.child.return=i,i=i.child;continue}if(i===t)break e;for(;i.sibling===null;){if(i.return===null||i.return===t)break e;i=i.return}i.sibling.return=i.return,i=i.sibling}t.stateNode=u;e:switch(_e(u,l,n),l){case"button":case"input":case"select":case"textarea":n=!!n.autoFocus;break e;case"img":n=!0;break e;default:n=!1}n&&ta(t)}}return ee(t),t.subtreeFlags&=-33554433,Fo(t,t.type,e===null?null:e.memoizedProps,t.pendingProps,a),null;case 6:if(e&&t.stateNode!=null)e.memoizedProps!==n&&ta(t);else{if(typeof n!="string"&&t.stateNode===null)throw Error(S(166));if(e=_a.current,Cn(t)){if(e=t.stateNode,a=t.memoizedProps,n=null,l=Ee,l!==null)switch(l.tag){case 27:case 5:n=l.memoizedProps}e[ze]=t,e=!!(e.nodeValue===a||n!==null&&n.suppressHydrationWarning===!0||og(e.nodeValue,a)),e||Ya(t,!0)}else e=du(e).createTextNode(n),e[ze]=t,t.stateNode=e}return ee(t),null;case 31:if(a=t.memoizedState,e===null||e.memoizedState!==null){if(n=Cn(t),a!==null){if(e===null){if(!n)throw Error(S(318));if(e=t.memoizedState,e=e!==null?e.dehydrated:null,!e)throw Error(S(557));e[ze]=t}else cn(),(t.flags&128)===0&&(t.memoizedState=null),t.flags|=4;ee(t),e=!1}else a=Xo(),e!==null&&e.memoizedState!==null&&(e.memoizedState.hydrationErrors=a),e=!0;if(!e)return t.flags&256?(tt(t),t):(tt(t),null);if((t.flags&128)!==0)throw Error(S(558))}return ee(t),null;case 13:if(n=t.memoizedState,e===null||e.memoizedState!==null&&e.memoizedState.dehydrated!==null){if(l=Cn(t),n!==null&&n.dehydrated!==null){if(e===null){if(!l)throw Error(S(318));if(l=t.memoizedState,l=l!==null?l.dehydrated:null,!l)throw Error(S(317));l[ze]=t}else cn(),(t.flags&128)===0&&(t.memoizedState=null),t.flags|=4;ee(t),l=!1}else l=Xo(),e!==null&&e.memoizedState!==null&&(e.memoizedState.hydrationErrors=l),l=!0;if(!l)return t.flags&256?(tt(t),t):(tt(t),null)}return tt(t),(t.flags&128)!==0?(t.lanes=a,t):(a=n!==null,e=e!==null&&e.memoizedState!==null,a&&(n=t.child,l=null,n.alternate!==null&&n.alternate.memoizedState!==null&&n.alternate.memoizedState.cachePool!==null&&(l=n.alternate.memoizedState.cachePool.pool),u=null,n.memoizedState!==null&&n.memoizedState.cachePool!==null&&(u=n.memoizedState.cachePool.pool),u!==l&&(n.flags|=2048)),a!==e&&a&&(t.child.flags|=8192),hi(t,t.updateQueue),ee(t),null);case 4:return ll(),e===null&&cf(t.stateNode.containerInfo),t.flags|=67108864,ee(t),null;case 10:return ua(t.type),ee(t),null;case 19:if(qs(t),n=t.memoizedState,n===null)return ee(t),null;if(l=(t.flags&128)!==0,u=n.rendering,u===null)if(l)kl(n,!1);else{if(oe!==0||e!==null&&(e.flags&128)!==0)for(e=t.child;e!==null;){if(u=er(e),u!==null){for(t.flags|=128,kl(n,!1),e=u.updateQueue,t.updateQueue=e,hi(t,e),t.subtreeFlags=0,e=a,a=t.child;a!==null;)Ev(a,e),a=a.sibling;return ou(t,Ne.current&1|2),k&&aa(t,n.treeForkCount),t.child}e=e.sibling}n.tail!==null&&lt()>sr&&(t.flags|=128,l=!0,kl(n,!1),t.lanes=4194304)}else{if(!l)if(e=er(u),e!==null){if(t.flags|=128,l=!0,e=e.updateQueue,t.updateQueue=e,hi(t,e),kl(n,!0),n.tail===null&&n.tailMode!=="collapsed"&&n.tailMode!=="visible"&&!u.alternate&&!k)return ee(t),null}else 2*lt()-n.renderingStartTime>sr&&a!==536870912&&(t.flags|=128,l=!0,kl(n,!1),t.lanes=4194304);n.isBackwards?(u.sibling=t.child,t.child=u):(e=n.last,e!==null?e.sibling=u:t.child=u,n.last=u)}if(n.tail!==null){e=n.tail;e:{for(a=e;a!==null;){if(a.alternate!==null){a=!1;break e}a=a.sibling}a=!0}return n.rendering=e,n.tail=e.sibling,n.renderingStartTime=lt(),e.sibling=null,u=Ne.current,u=l?u&1|2:u&1,n.tailMode==="visible"||n.tailMode==="collapsed"||!a||k?ou(t,u):(a=u,ae(Ce,t),ae(Ne,a),Re===null&&(Re=t)),k&&aa(t,n.treeForkCount),e}return ee(t),null;case 22:case 23:return tt(t),js(),n=t.memoizedState!==null,e!==null?e.memoizedState!==null!==n&&(t.flags|=8192):n&&(t.flags|=8192),n?(a&536870912)!==0&&(t.flags&128)===0&&(ee(t),t.subtreeFlags&6&&(t.flags|=8192)):ee(t),a=t.updateQueue,a!==null&&hi(t,a.retryQueue),a=null,e!==null&&e.memoizedState!==null&&e.memoizedState.cachePool!==null&&(a=e.memoizedState.cachePool.pool),n=null,t.memoizedState!==null&&t.memoizedState.cachePool!==null&&(n=t.memoizedState.cachePool.pool),n!==a&&(t.flags|=2048),e!==null&&Me(un),null;case 24:return a=null,e!==null&&(a=e.memoizedState.cache),t.memoizedState.cache!==a&&(t.flags|=2048),ua(ve),ee(t),null;case 25:return null;case 30:return t.flags|=33554432,ee(t),null}throw Error(S(156,t.tag))}function Ax(e,t){switch(Ds(t),t.tag){case 1:return e=t.flags,e&65536?(t.flags=e&-65537|128,t):null;case 3:return ua(ve),ll(),e=t.flags,(e&65536)!==0&&(e&128)===0?(t.flags=e&-65537|128,t):null;case 26:case 27:case 5:return Xi(t),null;case 31:if(t.memoizedState!==null){if(tt(t),t.alternate===null)throw Error(S(340));cn()}return e=t.flags,e&65536?(t.flags=e&-65537|128,t):null;case 13:if(tt(t),e=t.memoizedState,e!==null&&e.dehydrated!==null){if(t.alternate===null)throw Error(S(340));cn()}return e=t.flags,e&65536?(t.flags=e&-65537|128,t):null;case 19:return qs(t),e=t.flags,e&65536?(t.flags=e&-65537|128,e=t.memoizedState,e!==null&&(e.rendering=null,e.tail=null),t.flags|=4,t):null;case 4:return ll(),null;case 10:return ua(t.type),null;case 22:case 23:return tt(t),js(),e!==null&&Me(un),e=t.flags,e&65536?(t.flags=e&-65537|128,t):null;case 24:return ua(ve),null;case 25:return null;default:return null}}function wh(e,t){switch(Ds(t),t.tag){case 3:ua(ve),ll();break;case 26:case 27:case 5:Xi(t);break;case 4:ll();break;case 31:t.memoizedState!==null&&tt(t);break;case 13:tt(t);break;case 19:qs(t);break;case 10:ua(t.type);break;case 22:case 23:tt(t),js(),e!==null&&Me(un);break;case 24:ua(ve)}}function Ou(e,t){try{var a=t.updateQueue,n=a!==null?a.lastEffect:null;if(n!==null){var l=n.next;a=l;do{if((a.tag&e)===e){n=void 0;var u=a.create,i=a.inst;n=u(),i.destroy=n}a=a.next}while(a!==l)}}catch(r){J(t,t.return,r)}}function Va(e,t,a){try{var n=t.updateQueue,l=n!==null?n.lastEffect:null;if(l!==null){var u=l.next;n=u;do{if((n.tag&e)===e){var i=n.inst,r=i.destroy;if(r!==void 0){i.destroy=void 0,l=t;var o=a,c=r;try{c()}catch(f){J(l,o,f)}}}n=n.next}while(n!==u)}}catch(f){J(t,t.return,f)}}function Eh(e){var t=e.updateQueue;if(t!==null){var a=e.stateNode;try{kv(t,a)}catch(n){J(e,e.return,n)}}}function Th(e,t,a){a.props=hn(e.type,e.memoizedProps),a.state=e.memoizedState;try{a.componentWillUnmount()}catch(n){J(e,t,n)}}function jt(e,t){try{var a=e.ref;if(a!==null){switch(e.tag){case 26:case 27:case 5:var n=e.stateNode;break;case 30:var l=e.stateNode,u=ra(e.memoizedProps,l);(l.ref===null||l.ref.name!==u)&&(l.ref=vg(u)),n=l.ref;break;case 7:if(e.stateNode===null){var i=new ct(e);Fe(e.child,!1,h2,i,void 0,void 0),e.stateNode=i}n=e.stateNode;break;default:n=e.stateNode}typeof a=="function"?e.refCleanup=a(n):a.current=n}}catch(r){J(e,t,r)}}function Oe(e,t){var a=e.ref,n=e.refCleanup;if(a!==null)if(typeof n=="function")try{n()}catch(l){J(e,t,l)}finally{e.refCleanup=null,e=e.alternate,e!=null&&(e.refCleanup=null)}else if(typeof a=="function")try{a(null)}catch(l){J(e,t,l)}else a.current=null}function ur(e,t){if((e.tag===5||e.tag===27||e.tag===6)&&e.alternate===null&&t!==null)for(var a=0;a<t.length;a++)yg(e.stateNode,t[a])}function $m(e){for(var t=e.return;t!==null&&(tf(t)&&yg(e.stateNode,t.stateNode),!ef(t));)t=t.return}function $l(e){for(var t=e.return;t!==null&&(tf(t)&&g2(e.stateNode,t.stateNode),!ef(t));)t=t.return}function ef(e){return e.tag===5||e.tag===3||e.tag===27}function tf(e){return e&&e.tag===7&&e.stateNode!==null}function Xc(e){var t=e.type,a=e.memoizedProps,n=e.stateNode;try{e:switch(t){case"button":case"input":case"select":case"textarea":a.autoFocus&&n.focus();break e;case"img":a.src?n.src=a.src:a.srcSet&&(n.srcset=a.srcSet)}}catch(l){J(e,e.return,l)}}function Wo(e,t,a){try{var n=e.stateNode;$x(n,e.type,a,t),n[We]=t}catch(l){J(e,e.return,l)}}function Oh(e){return e.tag===5||e.tag===3||e.tag===26||e.tag===27&&Za(e.type)||e.tag===4}function $o(e){e:for(;;){for(;e.sibling===null;){if(e.return===null||Oh(e.return))return null;e=e.return}for(e.sibling.return=e.return,e=e.sibling;e.tag!==5&&e.tag!==6&&e.tag!==18;){if(e.tag===27&&Za(e.type)||e.flags&2||e.child===null||e.tag===4)continue e;e.child.return=e,e=e.child}if(!(e.flags&2))return e.stateNode}}function Qc(e,t,a,n){var l=e.tag;if(l===5||l===6)l=e.stateNode,t?(a.nodeType===9?a.body:a.nodeName==="HTML"?a.ownerDocument.body:a).insertBefore(l,t):(t=a.nodeType===9?a.body:a.nodeName==="HTML"?a.ownerDocument.body:a,t.appendChild(l),a=a._reactRootContainer,a!=null||t.onclick!==null||(t.onclick=Lt)),ur(e,n),L=!0;else if(l!==4&&(l===27&&(ur(e,n),n=null,Za(e.type)&&(a=e.stateNode,t=null)),e=e.child,e!==null))for(Qc(e,t,a,n),e=e.sibling;e!==null;)Qc(e,t,a,n),e=e.sibling}function ir(e,t,a,n){var l=e.tag;if(l===5||l===6)l=e.stateNode,t?a.insertBefore(l,t):a.appendChild(l),ur(e,n),L=!0;else if(l!==4&&(l===27&&(ur(e,n),n=null,Za(e.type)&&(a=e.stateNode)),e=e.child,e!==null))for(ir(e,t,a,n),e=e.sibling;e!==null;)ir(e,t,a,n),e=e.sibling}function zh(e){var t=e.stateNode,a=e.memoizedProps;try{for(var n=e.type,l=t.attributes;l.length;)t.removeAttributeNode(l[0]);_e(t,n,a),t[ze]=e,t[We]=a}catch(u){J(e,e.return,u)}}var rr=!1,at=null;function Im(e){(e.tag===30||(e.subtreeFlags&33554432)!==0)&&(rr=!0)}var qt=null;function Pm(){var e=qt;return qt=null,e}var Ze=0;function xl(e,t,a,n,l){return Ze=0,Ah(e.child,t,a,n,l)}function Ah(e,t,a,n,l){for(var u=!1;e!==null;){if(e.tag===5){var i=e.stateNode;if(n!==null){var r=fs(i);n.push(r),r.view&&(u=!0)}else u||fs(i).view&&(u=!0);rr=!0,fg(i,Ze===0?t:t+"_"+Ze,a),Ze++}else(e.tag!==22||e.memoizedState===null)&&(e.tag===30&&l||Ah(e.child,t,a,n,l)&&(u=!0));e=e.sibling}return u}function Qt(e,t){for(;e!==null;)e.tag===5?dg(e.stateNode,e.memoizedProps):(e.tag!==22||e.memoizedState===null)&&(e.tag===30&&t||Qt(e.child,t)),e=e.sibling}function ki(e){if((e.subtreeFlags&18874368)!==0)for(e=e.child;e!==null;){if((e.tag!==22||e.memoizedState===null)&&(ki(e),e.tag===30&&(e.flags&18874368)!==0&&e.stateNode.paired)){var t=e.memoizedProps;if(t.name==null||t.name==="auto")throw Error(S(544));var a=t.name;t=ma(t.default,t.share),t!=="none"&&(xl(e,a,t,null,!1)||Qt(e.child,!1))}e=e.sibling}}function Zc(e,t){if(e.tag===30){var a=e.stateNode,n=e.memoizedProps,l=ra(n,a),u=ma(n.default,a.paired?n.share:n.enter);u!=="none"?xl(e,l,u,null,!1)?(ki(e),a.paired||t||cl(e,n.onEnter)):Qt(e.child,!1):ki(e)}else if((e.subtreeFlags&33554432)!==0)for(e=e.child;e!==null;)Zc(e,t),e=e.sibling;else ki(e)}function Kc(e){if(at!==null&&at.size!==0){var t=at;if((e.subtreeFlags&18874368)!==0)for(e=e.child;e!==null;){if(e.tag!==22||e.memoizedState===null){if(e.tag===30&&(e.flags&18874368)!==0){var a=e.memoizedProps,n=a.name;if(n!=null&&n!=="auto"){var l=t.get(n);if(l!==void 0){var u=ma(a.default,a.share);if(u!=="none"&&(xl(e,n,u,null,!1)?(u=e.stateNode,l.paired=u,u.paired=l,cl(e,a.onShare)):Qt(e.child,!1)),t.delete(n),t.size===0)break}}}Kc(e)}e=e.sibling}}}function Jc(e){if(e.tag===30){var t=e.memoizedProps,a=ra(t,e.stateNode),n=at!==null?at.get(a):void 0,l=ma(t.default,n!==void 0?t.share:t.exit);l!=="none"&&(xl(e,a,l,null,!1)?n!==void 0?(l=e.stateNode,n.paired=l,l.paired=n,at.delete(a),cl(e,t.onShare)):cl(e,t.onExit):Qt(e.child,!1)),at!==null&&Kc(e)}else if((e.subtreeFlags&33554432)!==0)for(e=e.child;e!==null;)Jc(e),e=e.sibling;else at!==null&&Kc(e)}function Mh(e){for(e=e.child;e!==null;){if(e.tag===30){var t=e.memoizedProps,a=ra(t,e.stateNode);t=ma(t.default,t.update),e.flags&=-5,t!=="none"&&xl(e,a,t,e.memoizedState=[],!1)}else(e.subtreeFlags&33554432)!==0&&Mh(e);e=e.sibling}}function Fc(e){if((e.subtreeFlags&18874368)!==0)for(e=e.child;e!==null;){if(e.tag!==22||e.memoizedState===null){if(e.tag===30&&(e.flags&18874368)!==0){var t=e.stateNode;t.paired!==null&&(t.paired=null,Qt(e.child,!1))}Fc(e)}e=e.sibling}}function Ri(e){if(e.tag===30)e.stateNode.paired=null,Qt(e.child,!1),Fc(e);else if((e.subtreeFlags&33554432)!==0)for(e=e.child;e!==null;)Ri(e),e=e.sibling;else Fc(e)}function Nh(e){for(e=e.child;e!==null;)e.tag===30?Qt(e.child,!1):(e.subtreeFlags&33554432)!==0&&Nh(e),e=e.sibling}function af(e,t,a,n,l,u,i){for(var r=!1;t!==null;){if(t.tag===5){var o=t.stateNode;if(u!==null&&Ze<u.length){var c=u[Ze],f=fs(o);(c.view||f.view)&&(r=!0);var h;if(h=(e.flags&4)===0)if(f.clip)h=!0;else{h=c.rect;var s=f.rect;h=h.y!==s.y||h.x!==s.x||h.height!==s.height||h.width!==s.width}h&&(e.flags|=4),f.abs?f=!c.abs:(c=c.rect,f=f.rect,f=c.height!==f.height||c.width!==f.width),f&&(e.flags|=32)}else e.flags|=32;(e.flags&4)!==0&&fg(o,Ze===0?a:a+"_"+Ze,l),r&&(e.flags&4)!==0||(qt===null&&(qt=[]),qt.push(o,Ze===0?n:n+"_"+Ze,t.memoizedProps)),Ze++}else(t.tag!==22||t.memoizedState===null)&&(t.tag===30&&i?e.flags|=t.flags&32:af(e,t.child,a,n,l,u,i)&&(r=!0));t=t.sibling}return r}function _h(e,t){for(e=e.child;e!==null;){if(e.tag===30){var a=e.memoizedProps,n=e.stateNode,l=ra(a,n),u=ma(a.default,a.update);if(t){n=n.clones;var i=n===null?null:n.map(n2)}else i=e.memoizedState,e.memoizedState=null;n=e;var r=e.child;Ze=0,l=af(n,r,l,l,u,i,!1),(e.flags&4)!==0&&l&&(t||cl(e,a.onUpdate))}else(e.subtreeFlags&33554432)!==0&&_h(e,t);e=e.sibling}}var xe=!1,V=!1,Rt=!1,Io=!1,e0=typeof WeakSet=="function"?WeakSet:Set,Se=null,Ut=!1,Yl=!1,or=!1,Wc=!1;function Mx(e,t,a){if(e=e.containerInfo,os=hl,e=hv(e),Ms(e)){if("selectionStart"in e)var n={start:e.selectionStart,end:e.selectionEnd};else e:{n=(n=e.ownerDocument)&&n.defaultView||window;var l=n.getSelection&&n.getSelection();if(l&&l.rangeCount!==0){n=l.anchorNode;var u=l.anchorOffset,i=l.focusNode;l=l.focusOffset;try{n.nodeType,i.nodeType}catch{n=null;break e}var r=0,o=-1,c=-1,f=0,h=0,s=e,m=null;t:for(;;){for(var p;s!==n||u!==0&&s.nodeType!==3||(o=r+u),s!==i||l!==0&&s.nodeType!==3||(c=r+l),s.nodeType===3&&(r+=s.nodeValue.length),(p=s.firstChild)!==null;)m=s,s=p;for(;;){if(s===e)break t;if(m===n&&++f===u&&(o=r),m===i&&++h===l&&(c=r),(p=s.nextSibling)!==null)break;s=m,m=s.parentNode}s=p}n=o===-1||c===-1?null:{start:o,end:c}}else n=null}n=n||{start:0,end:0}}else n=null;for(cs={focusedElem:e,selectionRange:n},hl=!1,a=(a&335544064)===a,Se=t,t=a?9270:1024;Se!==null;){if(e=Se,a&&(n=e.deletions,n!==null))for(u=0;u<n.length;u++)a&&Jc(n[u]);if(e.alternate===null&&(e.flags&2)!==0)a&&Im(e),gi(a);else{if(e.tag===22){if(n=e.alternate,e.memoizedState!==null){n!==null&&n.memoizedState===null&&a&&Jc(n),gi(a);continue}else if(n!==null&&n.memoizedState!==null){a&&Im(e),gi(a);continue}}n=e.child,(e.subtreeFlags&t)!==0&&n!==null?(n.return=e,Se=n):(a&&Mh(e),gi(a))}}at=null}function gi(e){for(;Se!==null;){var t=Se,a=e,n=t.alternate,l=t.flags;switch(t.tag){case 0:case 11:case 15:break;case 1:if((l&1024)!==0&&n!==null){a=void 0,l=n.memoizedProps,n=n.memoizedState;var u=t.stateNode;try{var i=hn(t.type,l);a=u.getSnapshotBeforeUpdate(i,n),u.__reactInternalSnapshotBeforeUpdate=a}catch(r){J(t,t.return,r)}}break;case 3:if((l&1024)!==0){if(n=t.stateNode.containerInfo,a=n.nodeType,a===9)ds(n);else if(a===1)switch(n.nodeName){case"HEAD":case"HTML":case"BODY":ds(n);break;default:n.textContent=""}}break;case 5:case 26:case 27:case 6:case 4:case 17:break;case 30:a&&n!==null&&(a=ra(n.memoizedProps,n.stateNode),l=t.memoizedProps,l=ma(l.default,l.update),l!=="none"&&xl(n,a,l,n.memoizedState=[],!0));break;default:if((l&1024)!==0)throw Error(S(163))}if(n=t.sibling,n!==null){n.return=t.return,Se=n;break}Se=t.return}}function Ch(e,t,a){var n=a.flags;switch(a.tag){case 0:case 11:case 15:Ht(e,a),n&4&&Ou(5,a);break;case 1:if(Ht(e,a),n&4)if(e=a.stateNode,t===null)try{e.componentDidMount()}catch(i){J(a,a.return,i)}else{var l=hn(a.type,t.memoizedProps);t=t.memoizedState;try{e.componentDidUpdate(l,t,e.__reactInternalSnapshotBeforeUpdate)}catch(i){J(a,a.return,i)}}n&64&&Eh(a),n&512&&jt(a,a.return);break;case 3:if(Ht(e,a),n&64&&(e=a.updateQueue,e!==null)){if(t=null,a.child!==null)switch(a.child.tag){case 27:case 5:t=a.child.stateNode;break;case 1:t=a.child.stateNode}try{kv(e,t)}catch(i){J(a,a.return,i)}}break;case 27:t===null&&n&4&&zh(a);case 26:case 5:Ht(e,a),t===null&&n&4&&Xc(a),n&512&&jt(a,a.return);break;case 12:Ht(e,a);break;case 31:Ht(e,a),n&4&&Uh(e,a);break;case 13:Ht(e,a),n&4&&Hh(e,a),n&64&&(e=a.memoizedState,e!==null&&(e=e.dehydrated,e!==null&&(a=Lx.bind(null,a),b2(e,a))));break;case 22:if(n=a.memoizedState!==null||xe,!n){var u=t!==null&&t.memoizedState!==null||V;t=xe,l=V,xe=n,(V=u)&&!l?(n=2,(a.subtreeFlags&8772)!==0&&(n|=1),zt(e,a,n)):Ht(e,a),xe=t,V=l}break;case 30:Ht(e,a),n&512&&jt(a,a.return);break;case 7:n&512&&jt(a,a.return);default:Ht(e,a)}}function $c(e,t){for(e=e.child;e!==null;)Dh(e,t),e=e.sibling}function Dh(e,t){switch(e.tag){case 5:case 26:try{var a=e.stateNode;if(t){var n=a.style;typeof n.setProperty=="function"?n.setProperty("display","none","important"):n.display="none"}else{var l=e.stateNode,u=e.memoizedProps.style,i=u!=null&&u.hasOwnProperty("display")?u.display:null;l.style.display=i==null||typeof i=="boolean"?"":(""+i).trim()}}catch(o){J(e,e.return,o)}Ic(e,t);break;case 6:try{e.stateNode.nodeValue=t?"":e.memoizedProps,L=!0}catch(o){J(e,e.return,o)}break;case 18:try{var r=e.stateNode;t?g0(r,!0):g0(e.stateNode,!1)}catch(o){J(e,e.return,o)}break;case 22:case 23:e.memoizedState===null&&$c(e,t);break;default:$c(e,t)}}function Ic(e,t){if(e.subtreeFlags&67108864)for(e=e.child;e!==null;){e:{var a=e,n=t;switch(a.tag){case 4:Dh(a,n);break e;case 22:a.memoizedState===null&&Ic(a,n);break e;default:Ic(a,n)}}e=e.sibling}}function kh(e){var t=e.alternate;t!==null&&(e.alternate=null,kh(t)),e.child=null,e.deletions=null,e.sibling=null,e.tag===5&&(t=e.stateNode,t!==null&&yr(t)),e.stateNode=null,e.return=null,e.dependencies=null,e.memoizedProps=null,e.memoizedState=null,e.pendingProps=null,e.stateNode=null,e.updateQueue=null}var le=null,Xe=!1;function Ot(e,t,a){for(a=a.child;a!==null;)Rh(e,t,a),a=a.sibling}function Rh(e,t,a){if(ut&&typeof ut.onCommitFiberUnmount=="function")try{ut.onCommitFiberUnmount(yu,a)}catch{}switch(a.tag){case 26:V||Oe(a,t),Ot(e,t,a),a.memoizedState?a.memoizedState.count--:a.stateNode&&!V&&(a=a.stateNode,a.parentNode.removeChild(a));break;case 27:V||Oe(a,t),$l(a);var n=le,l=Xe;Za(a.type)&&(le=a.stateNode,Xe=!1),Ot(e,t,a),Sg(a.stateNode,a.type,a.memoizedProps),le=n,Xe=l;break;case 5:V||Oe(a,t),$l(a);case 6:if(a.tag===6&&$l(a),n=le,l=Xe,le=null,Ot(e,t,a),le=n,Xe=l,le!==null)if(Xe)try{(le.nodeType===9?le.body:le.nodeName==="HTML"?le.ownerDocument.body:le).removeChild(a.stateNode),L=!0}catch(u){J(a,t,u)}else try{le.removeChild(a.stateNode),L=!0}catch(u){J(a,t,u)}break;case 18:le!==null&&(Xe?(e=le,h0(e.nodeType===9?e.body:e.nodeName==="HTML"?e.ownerDocument.body:e,a.stateNode),gl(e)):h0(le,a.stateNode));break;case 4:n=le,l=Xe,le=a.stateNode.containerInfo,Xe=!0,Ot(e,t,a),le=n,Xe=l;break;case 0:case 11:case 14:case 15:Va(2,a,t),V||Va(4,a,t),Ot(e,t,a);break;case 1:V||(Oe(a,t),n=a.stateNode,typeof n.componentWillUnmount=="function"&&Th(a,t,n)),Ot(e,t,a);break;case 21:Ot(e,t,a);break;case 22:V=(n=V)||a.memoizedState!==null,Ot(e,t,a),V=n;break;case 30:Oe(a,t),Ot(e,t,a);break;case 7:V||Oe(a,t),Ot(e,t,a);break;default:Ot(e,t,a)}}function Uh(e,t){if(t.memoizedState===null&&(e=t.alternate,e!==null&&(e=e.memoizedState,e!==null))){e=e.dehydrated;try{gl(e)}catch(a){J(t,t.return,a)}}}function Hh(e,t){if(t.memoizedState===null&&(e=t.alternate,e!==null&&(e=e.memoizedState,e!==null&&(e=e.dehydrated,e!==null))))try{gl(e)}catch(a){J(t,t.return,a)}}function Nx(e){switch(e.tag){case 31:case 13:case 19:var t=e.stateNode;return t===null&&(t=e.stateNode=new e0),t;case 22:return e=e.stateNode,t=e._retryCache,t===null&&(t=e._retryCache=new e0),t;default:throw Error(S(435,e.tag))}}function pi(e,t){var a=Nx(e);t.forEach(function(n){if(!a.has(n)){a.add(n);var l=Yx.bind(null,e,n);n.then(l,l)}})}function qe(e,t,a){var n=t.deletions;if(n!==null)for(var l=0;l<n.length;l++){var u=n[l],i=e,r=t,o=r;e:for(;o!==null;){switch(o.tag){case 27:if(Za(o.type)){le=o.stateNode,Xe=!1;break e}break;case 5:le=o.stateNode,Xe=!1;break e;case 3:case 4:le=o.stateNode.containerInfo,Xe=!0;break e}o=o.return}if(le===null)throw Error(S(160));Rh(i,r,u),le=null,Xe=!1,i=u.alternate,i!==null&&(i.return=null),u.return=null}if(t.subtreeFlags&13886)for(t=t.child;t!==null;)jh(t,e,a),t=t.sibling}var At=null;function jh(e,t,a){var n=e.alternate,l=e.flags;switch(e.tag){case 0:case 11:case 14:case 15:if(l&4&&(n=e.updateQueue,n=n!==null?n.events:null,n!==null))for(var u=0;u<n.length;u++){var i=n[u];i.ref.impl=i.nextImpl}qe(t,e,a),Be(e),l&4&&(Va(3,e,e.return),Ou(3,e),Va(5,e,e.return));break;case 1:qe(t,e,a),Be(e),l&512&&(V||n===null||Oe(n,n.return)),l&64&&xe&&(e=e.updateQueue,e!==null&&(t=e.callbacks,t!==null&&(a=e.shared.hiddenCallbacks,e.shared.hiddenCallbacks=a===null?t:a.concat(t))));break;case 26:if(u=At,qe(t,e,a),Be(e),l&512&&(V||n===null||Oe(n,n.return)),l&4)if(l=n!==null?n.memoizedState:null,a=e.memoizedState,n===null)if(a===null)if(e.stateNode===null)if(xe)e.stateNode=sg(e.type,e.memoizedProps,t.containerInfo,e);else{e:{t=e.type,a=e.memoizedProps,l=u.ownerDocument||u;t:switch(t){case"title":n=l.getElementsByTagName("title")[0],(!n||n[Su]||n[ze]||n.namespaceURI==="http://www.w3.org/2000/svg"||n.hasAttribute("itemprop"))&&(n=l.createElement(t),l.head.insertBefore(n,l.querySelector("head > title"))),_e(n,t,a),n[ze]=e,we(n),t=n;break e;case"link":if(u=T0("link","href",l).get(t+(a.href||""))){for(i=0;i<u.length;i++)if(n=u[i],n.getAttribute("href")===(a.href==null||a.href===""?null:a.href)&&n.getAttribute("rel")===(a.rel==null?null:a.rel)&&n.getAttribute("title")===(a.title==null?null:a.title)&&n.getAttribute("crossorigin")===(a.crossOrigin==null?null:a.crossOrigin)){u.splice(i,1);break t}}n=l.createElement(t),_e(n,t,a),l.head.appendChild(n);break;case"meta":if(u=T0("meta","content",l).get(t+(a.content||""))){for(i=0;i<u.length;i++)if(n=u[i],n.getAttribute("content")===(a.content==null?null:""+a.content)&&n.getAttribute("name")===(a.name==null?null:a.name)&&n.getAttribute("property")===(a.property==null?null:a.property)&&n.getAttribute("http-equiv")===(a.httpEquiv==null?null:a.httpEquiv)&&n.getAttribute("charset")===(a.charSet==null?null:a.charSet)){u.splice(i,1);break t}}n=l.createElement(t),_e(n,t,a),l.head.appendChild(n);break;default:throw Error(S(468,t))}n[ze]=e,we(n),t=n}e.stateNode=t}else xe||hs(u,e.type,e.stateNode);else e.stateNode=E0(u,a,e.memoizedProps);else l!==a?(l===null?(t=n.stateNode,t===null||V||t.parentNode.removeChild(t)):l.count--,a===null?xe||hs(u,e.type,e.stateNode):E0(u,a,e.memoizedProps)):a===null&&e.stateNode!==null&&Wo(e,e.memoizedProps,n.memoizedProps);break;case 27:qe(t,e,a),Be(e),l&512&&(V||n===null||Oe(n,n.return)),n!==null&&l&4&&Wo(e,e.memoizedProps,n.memoizedProps);break;case 5:if(u=Rt,Rt=!1,qe(t,e,a),Rt=u,Be(e),l&512&&(V||n===null||Oe(n,n.return)),e.flags&32){t=e.stateNode;try{il(t,""),L=!0}catch(f){J(e,e.return,f)}}l&4&&e.stateNode!=null&&(t=e.memoizedProps,Wo(e,t,n!==null?n.memoizedProps:t)),l&1024&&(Io=!0);break;case 6:if(qe(t,e,a),Be(e),l&4){if(e.stateNode===null)throw Error(S(162));t=e.memoizedProps,a=e.stateNode;try{a.nodeValue=t,L=!0}catch(f){J(e,e.return,f)}}break;case 3:if(L=!1,qi=null,u=At,At=mu(t.containerInfo),qe(t,e,a),At=u,Be(e),l&4&&n!==null&&n.memoizedState.isDehydrated)try{gl(t.containerInfo)}catch(f){J(e,e.return,f)}Io&&(Io=!1,qh(e)),L=!1;break;case 4:l=Rt,Rt=xe,n=im(),u=At,At=mu(e.stateNode.containerInfo),qe(t,e,a),Be(e),At=u,L&&Yl&&(or=!0),L=n,Rt=l;break;case 12:qe(t,e,a),Be(e);break;case 31:qe(t,e,a),Be(e),l&4&&(t=e.updateQueue,t!==null&&(e.updateQueue=null,pi(e,t)));break;case 13:qe(t,e,a),Be(e),e.child.flags&8192&&e.memoizedState!==null!=(n!==null&&n.memoizedState!==null)&&(Cr=lt()),l&4&&(t=e.updateQueue,t!==null&&(e.updateQueue=null,pi(e,t)));break;case 22:u=e.memoizedState!==null,i=n!==null&&n.memoizedState!==null;var r=xe,o=V,c=Rt;xe=r||u,Rt=c||u,V=o||i,qe(t,e,a),V=o,Rt=c,xe=r,Be(e),l&8192&&(t=e.stateNode,t._visibility=u?t._visibility&-2:t._visibility|1,!u||n===null||i||xe||V||(t=i||V,a=xe,n=V,xe=u||xe,V=t,xa(e,2),xe=a,V=n),!u&&Rt||$c(e,u)),l&4&&(t=e.updateQueue,t!==null&&(a=t.retryQueue,a!==null&&(t.retryQueue=null,pi(e,a))));break;case 19:qe(t,e,a),Be(e),l&4&&(t=e.updateQueue,t!==null&&(e.updateQueue=null,pi(e,t)));break;case 30:l&512&&(V||n===null||Oe(n,n.return)),l=im(),u=Yl,i=(a&335544064)===a,r=e.memoizedProps,Yl=i&&ma(r.default,r.update)!=="none",qe(t,e,a),Be(e),i&&n!==null&&L&&(e.flags|=4),Yl=u,L=l;break;case 21:break;case 7:l&512&&(V||n===null||Oe(n,n.return)),n&&n.stateNode!==null&&(n.stateNode._fragmentFiber=e);default:qe(t,e,a),Be(e)}}function Be(e){var t=e.flags;if(t&2){try{for(var a,n=e.return;n!==null;){if(Oh(n)){a=n;break}n=n.return}n=null;for(var l=e.return;l!==null;){if(tf(l)){var u=l.stateNode;n===null?n=[u]:n.push(u)}if(ef(l))break;l=l.return}var i=n;if(a==null)throw Error(S(160));switch(a.tag){case 27:var r=a.stateNode,o=$o(e);ir(e,o,r,i);break;case 5:var c=a.stateNode;a.flags&32&&(il(c,""),a.flags&=-33);var f=$o(e);ir(e,f,c,i);break;case 3:case 4:var h=a.stateNode.containerInfo,s=$o(e);Qc(e,s,h,i);break;default:throw Error(S(161))}}catch(m){J(e,e.return,m)}e.flags&=-3}t&4096&&(e.flags&=-4097)}function qh(e){if(e.subtreeFlags&1024)for(e=e.child;e!==null;){var t=e;qh(t),t.tag===5&&t.flags&1024&&(t=t.stateNode,hl=!0,t.reset(),hl=!1),e=e.sibling}}function Dn(e,t){if(t.subtreeFlags&9270)for(t=t.child;t!==null;)Bh(t,e),t=t.sibling;else _h(t,!1)}function Bh(e,t){var a=e.alternate;if(a===null)Zc(e,!1);else switch(e.tag){case 3:if(Wc=Ut=!1,Pm(),Dn(t,e),!Ut&&!or){if(e=qt,e!==null)for(var n=0;n<e.length;n+=3){a=e[n];var l=e[n+1];dg(a,e[n+2]),a=a.ownerDocument.documentElement,a!==null&&a.animate({opacity:[0,0],pointerEvents:["none","none"]},{duration:0,fill:"forwards",pseudoElement:"::view-transition-group("+l+")"})}e=t.containerInfo,e=e.nodeType===9?e.documentElement:e.ownerDocument.documentElement,e!==null&&e.style.viewTransitionName===""&&(e.style.viewTransitionName="none",e.animate({opacity:[0,0],pointerEvents:["none","none"]},{duration:0,fill:"forwards",pseudoElement:"::view-transition-group(root)"}),e.animate({width:[0,0],height:[0,0]},{duration:0,fill:"forwards",pseudoElement:"::view-transition"})),Wc=!0}qt=null;break;case 5:Dn(t,e);break;case 4:n=Ut,Ut=!1,Dn(t,e),Ut&&(or=!0),Ut=n;break;case 22:e.memoizedState===null&&(a.memoizedState!==null?Zc(e,!1):Dn(t,e));break;case 30:n=Ut,l=Pm(),Ut=!1,Dn(t,e),Ut&&(e.flags|=4);var u=e.memoizedProps,i=e.stateNode;t=ra(u,i),i=ra(a.memoizedProps,i);var r=ma(u.default,u.update);r==="none"?t=!1:(u=a.memoizedState,a.memoizedState=null,a=e.child,Ze=0,t=af(e,a,t,i,r,u,!0),Ze!==(u===null?0:u.length)&&(e.flags|=32)),(e.flags&4)!==0&&t?(cl(e,e.memoizedProps.onUpdate),qt=l):l!==null&&(l.push.apply(l,qt),qt=l),Ut=(e.flags&32)!==0?!0:n;break;default:Dn(t,e)}}function Ht(e,t){if(t.subtreeFlags&8772)for(t=t.child;t!==null;)Ch(e,t.alternate,t),t=t.sibling}function xa(e,t){for(e=e.child;e!==null;){var a=e,n=t;switch(a.tag){case 0:case 11:case 14:case 15:Va(4,a,a.return),xa(a,n);break;case 1:Oe(a,a.return);var l=a.stateNode;typeof l.componentWillUnmount=="function"&&Th(a,a.return,l),xa(a,n);break;case 27:(n&2)!==0&&Sg(a.stateNode,a.type,a.memoizedProps);case 5:Oe(a,a.return),a.tag!==5&&a.tag!==27||$l(a),xa(a,n);break;case 6:$l(a);break;case 26:Oe(a,a.return),l=a.stateNode,a.memoizedState!==null||l===null||V||l.parentNode.removeChild(l),xa(a,n);break;case 22:a.memoizedState===null&&xa(a,n);break;case 30:Oe(a,a.return),xa(a,n);break;case 7:Oe(a,a.return);default:xa(a,n)}e=e.sibling}}function zt(e,t,a){for(a=(t.subtreeFlags&8772)!==0?a:a&-2,t=t.child;t!==null;){var n=t.alternate,l=e,u=t,i=u.flags,r=(a&1)!==0;switch(u.tag){case 0:case 11:case 15:zt(l,u,a),Ou(4,u);break;case 1:if(zt(l,u,a),n=u,l=n.stateNode,typeof l.componentDidMount=="function")try{l.componentDidMount()}catch(f){J(n,n.return,f)}if(n=u,l=n.updateQueue,l!==null){var o=n.stateNode;try{var c=l.shared.hiddenCallbacks;if(c!==null)for(l.shared.hiddenCallbacks=null,l=0;l<c.length;l++)Dv(c[l],o)}catch(f){J(n,n.return,f)}}r&&i&64&&Eh(u),jt(u,u.return);break;case 27:(a&2)!==0&&zh(u);case 5:u.tag!==5&&u.tag!==27||$m(u),zt(l,u,a),r&&n===null&&i&4&&Xc(u),jt(u,u.return);break;case 6:$m(u);break;case 26:o=u.stateNode,u.memoizedState!==null||o===null||xe||hs(mu(o.ownerDocument),u.type,o),zt(l,u,a),r&&n===null&&i&4&&Xc(u),jt(u,u.return);break;case 12:zt(l,u,a);break;case 31:zt(l,u,a),r&&i&4&&Uh(l,u);break;case 13:zt(l,u,a),r&&i&4&&Hh(l,u);break;case 22:u.memoizedState===null&&zt(l,u,a),jt(u,u.return);break;case 30:zt(l,u,a),jt(u,u.return);break;case 7:jt(u,u.return);default:zt(l,u,a)}t=t.sibling}}function nf(e,t){var a=null;e!==null&&e.memoizedState!==null&&e.memoizedState.cachePool!==null&&(a=e.memoizedState.cachePool.pool),e=null,t.memoizedState!==null&&t.memoizedState.cachePool!==null&&(e=t.memoizedState.cachePool.pool),e!==a&&(e!=null&&e.refCount++,a!=null&&Eu(a))}function lf(e,t){e=null,t.alternate!==null&&(e=t.alternate.memoizedState.cache),t=t.memoizedState.cache,t!==e&&(t.refCount++,e!=null&&Eu(e))}function mt(e,t,a,n){var l=(a&335544064)===a;if(t.subtreeFlags&(l?10262:10256))for(t=t.child;t!==null;)Lh(e,t,a,n),t=t.sibling;else l&&Nh(t)}function Lh(e,t,a,n){var l=(a&335544064)===a;l&&t.alternate===null&&t.return!==null&&t.return.alternate!==null&&Ri(t);var u=t.flags;switch(t.tag){case 0:case 11:case 15:mt(e,t,a,n),u&2048&&Ou(9,t);break;case 1:mt(e,t,a,n);break;case 3:mt(e,t,a,n),l&&Wc&&(e=e.containerInfo,e=e.nodeType===9?e.body:e.nodeName==="HTML"?e.ownerDocument.body:e,e.style.viewTransitionName==="root"&&(e.style.viewTransitionName=""),e=e.ownerDocument.documentElement,e!==null&&e.style.viewTransitionName==="none"&&(e.style.viewTransitionName="")),u&2048&&(u=null,t.alternate!==null&&(u=t.alternate.memoizedState.cache),t=t.memoizedState.cache,t!==u&&(t.refCount++,u!=null&&Eu(u)));break;case 12:if(u&2048){mt(e,t,a,n),u=t.stateNode;try{var i=t.memoizedProps,r=i.id,o=i.onPostCommit;typeof o=="function"&&o(r,t.alternate===null?"mount":"update",u.passiveEffectDuration,-0)}catch(c){J(t,t.return,c)}}else mt(e,t,a,n);break;case 31:mt(e,t,a,n);break;case 13:mt(e,t,a,n);break;case 23:break;case 22:i=t.stateNode,r=t.alternate,t.memoizedState!==null?(l&&r!==null&&r.memoizedState===null&&Ri(r),i._visibility&2?mt(e,t,a,n):Il(e,t)):(l&&r!==null&&r.memoizedState!==null&&Ri(t),i._visibility&2?mt(e,t,a,n):(i._visibility|=2,Rn(e,t,a,n,(t.subtreeFlags&10256)!==0||!1))),u&2048&&nf(r,t);break;case 24:mt(e,t,a,n),u&2048&&lf(t.alternate,t);break;case 30:l&&(u=t.alternate,u!==null&&(Qt(u.child,!0),Qt(t.child,!0))),mt(e,t,a,n);break;default:mt(e,t,a,n)}}function Rn(e,t,a,n,l){for(l=l&&((t.subtreeFlags&10256)!==0||!1),t=t.child;t!==null;){var u=e,i=t,r=a,o=n,c=i.flags;switch(i.tag){case 0:case 11:case 15:Rn(u,i,r,o,l),Ou(8,i);break;case 23:break;case 22:var f=i.stateNode;i.memoizedState!==null?f._visibility&2?Rn(u,i,r,o,l):Il(u,i):(f._visibility|=2,Rn(u,i,r,o,l)),l&&c&2048&&nf(i.alternate,i);break;case 24:Rn(u,i,r,o,l),l&&c&2048&&lf(i.alternate,i);break;default:Rn(u,i,r,o,l)}t=t.sibling}}function Il(e,t){if(t.subtreeFlags&10256)for(t=t.child;t!==null;){var a=e,n=t,l=n.flags;switch(n.tag){case 22:Il(a,n),l&2048&&nf(n.alternate,n);break;case 24:Il(a,n),l&2048&&lf(n.alternate,n);break;default:Il(a,n)}t=t.sibling}}var en=8192;function $a(e,t,a){if(e.subtreeFlags&en)for(e=e.child;e!==null;)Yh(e,t,a),e=e.sibling}function Yh(e,t,a){switch(e.tag){case 26:$a(e,t,a),e.flags&en&&(e.memoizedState!==null?k2(a,At,e.memoizedState,e.memoizedProps):(e=e.stateNode,(t&335544128)===t&&z0(a,e)));break;case 5:$a(e,t,a),e.flags&en&&(e=e.stateNode,(t&335544128)===t&&z0(a,e));break;case 3:case 4:var n=At;At=mu(e.stateNode.containerInfo),$a(e,t,a),At=n;break;case 22:e.memoizedState===null&&(n=e.alternate,n!==null&&n.memoizedState!==null?(n=en,en=16777216,$a(e,t,a),en=n):$a(e,t,a));break;case 30:if((e.flags&en)!==0&&(n=e.memoizedProps.name,n!=null&&n!=="auto")){var l=e.stateNode;l.paired=null,at===null&&(at=new Map),at.set(n,l)}$a(e,t,a);break;default:$a(e,t,a)}}function Gh(e){var t=e.alternate;if(t!==null&&(e=t.child,e!==null)){t.child=null;do t=e.sibling,e.sibling=null,e=t;while(e!==null)}}function Rl(e){var t=e.deletions;if((e.flags&16)!==0){if(t!==null)for(var a=0;a<t.length;a++){var n=t[a];Se=n,Xh(n,e)}Gh(e)}if(e.subtreeFlags&10256)for(e=e.child;e!==null;)Vh(e),e=e.sibling}function Vh(e){switch(e.tag){case 0:case 11:case 15:Rl(e),e.flags&2048&&Va(9,e,e.return);break;case 3:Rl(e);break;case 12:Rl(e);break;case 22:var t=e.stateNode;e.memoizedState!==null&&t._visibility&2&&(e.return===null||e.return.tag!==13)?(t._visibility&=-3,Ui(e)):Rl(e);break;default:Rl(e)}}function Ui(e){var t=e.deletions;if((e.flags&16)!==0){if(t!==null)for(var a=0;a<t.length;a++){var n=t[a];Se=n,Xh(n,e)}Gh(e)}for(e=e.child;e!==null;){switch(t=e,t.tag){case 0:case 11:case 15:Va(8,t,t.return),Ui(t);break;case 22:a=t.stateNode,a._visibility&2&&(a._visibility&=-3,Ui(t));break;default:Ui(t)}e=e.sibling}}function Xh(e,t){for(;Se!==null;){var a=Se;switch(a.tag){case 0:case 11:case 15:Va(8,a,t);break;case 23:case 22:if(a.memoizedState!==null&&a.memoizedState.cachePool!==null){var n=a.memoizedState.cachePool.pool;n!=null&&n.refCount++}break;case 24:Eu(a.memoizedState.cache)}if(n=a.child,n!==null)n.return=a,Se=n;else e:for(a=e;Se!==null;){n=Se;var l=n.sibling,u=n.return;if(kh(n),n===a){Se=null;break e}if(l!==null){l.return=u,Se=l;break e}Se=u}}}var _x={getCacheForType:function(e){var t=Ae(ve),a=t.data.get(e);return a===void 0&&(a=e(),t.data.set(e,a)),a},cacheSignal:function(){return Ae(ve).controller.signal}},Cx=typeof WeakMap=="function"?WeakMap:Map,Y=0,W=null,U=null,q=0,Z=0,Pe=null,Aa=!1,Sl=!1,uf=!1,fa=0,oe=0,Xa=0,on=0,cr=0,nt=0,ol=0,Pl=null,Qe=null,Pc=!1,Cr=0,Qh=0,sr=1/0,fr=null,Ha=null,ie=0,Nt=null,gn=null,Xt=0,es=0,ts=null,Zh=null,tl=null,al=null,nl=null,eu=0,Hi=null;function rt(){return(Y&2)!==0&&q!==0?q&-q:N.T!==null?of():W0()}function Kh(){if(nt===0)if((q&536870912)===0||k){var e=li;li<<=1,(li&3932160)===0&&(li=262144),nt=e}else nt=536870912;return e=Ce.current,e!==null&&(e.flags|=32),nt}function cl(e,t){if(t!=null){var a=e.stateNode,n=a.ref;n===null&&(n=a.ref=vg(ra(e.memoizedProps,a))),al===null&&(al=[]),al.push(t.bind(null,n))}}function Je(e,t,a){(e===W&&(Z===2||Z===9)||e.cancelPendingCommit!==null)&&(sl(e,0),Ma(e,q,nt,!1)),xu(e,a),((Y&2)===0||e!==W)&&(e===W&&((Y&2)===0&&(on|=a),oe===4&&Ma(e,q,nt,!1)),Kt(e))}function Jh(e,t,a){if((Y&6)!==0)throw Error(S(327));var n=!a&&(t&127)===0&&(t&e.expiredLanes)===0||bu(e,t),l=n?Rx(e,t):Po(e,t,!0),u=n;do{if(l===0){Sl&&!n&&Ma(e,t,0,!1);break}else{if(a=e.current.alternate,u&&!Dx(a)){l=Po(e,t,!1),u=!1;continue}if(l===2){if(u=t,e.errorRecoveryDisabledLanes&u)var i=0;else i=e.pendingLanes&-536870913,i=i!==0?i:i&536870912?536870912:0;if(i!==0){t=i;e:{var r=e;l=Pl;var o=r.current.memoizedState.isDehydrated;if(o&&(sl(r,i).flags|=256),i=Po(r,i,!1),i!==2&&i!==6){if(uf&&!o){r.errorRecoveryDisabledLanes|=u,on|=u,l=4;break e}u=Qe,Qe=l,u!==null&&(Qe===null?Qe=u:Qe.push.apply(Qe,u))}l=i}if(u=!1,l!==2)continue}}if(l===1){sl(e,0),Ma(e,t,0,!0);break}e:{switch(n=e,u=l,u){case 0:case 1:throw Error(S(345));case 4:if((t&4194048)!==t&&(t&62914560)!==t)break;case 6:Ma(n,t,nt,!Aa);break e;case 2:Qe=null;break;case 3:case 5:break;default:throw Error(S(329))}if((t&62914560)===t&&(l=Cr+300-lt(),10<l)){if(Ma(n,t,nt,!Aa),pr(n,0,!0)!==0)break e;Xt=t,n.timeoutHandle=sf(t0.bind(null,n,a,Qe,fr,Pc,t,nt,on,ol,Aa,u,"Throttled",-0,0),l);break e}t0(n,a,Qe,fr,Pc,t,nt,on,ol,Aa,u,null,-0,0)}}break}while(!0);Kt(e)}function t0(e,t,a,n,l,u,i,r,o,c,f,h,s,m){e.timeoutHandle=-1;var p=t.subtreeFlags,x=(u&335544064)===u;if(h=null,(x||p&8192||(p&16785408)===16785408)&&(h={stylesheets:null,count:0,imgCount:0,imgBytes:0,suspenseyImages:[],waitingForImages:!0,waitingForViewTransition:!1,unsuspend:Lt},at=null,Yh(t,u,h),x&&(p=h,x=e.containerInfo,x=(x.nodeType===9?x:x.ownerDocument).__reactViewTransition,x!=null&&(p.count++,p.waitingForViewTransition=!0,p=vu.bind(p),x.finished.then(p,p))),p=(u&62914560)===u?Cr-lt():(u&4194048)===u?Qh-lt():0,p=R2(h,p),p!==null)){Xt=u,e.cancelPendingCommit=p(n0.bind(null,e,t,u,a,n,l,i,r,o,c,f,h,null,s,m)),Ma(e,u,i,!c);return}n0(e,t,u,a,n,l,i,r,o,c,f,h)}function Dx(e){for(var t=e;;){var a=t.tag;if((a===0||a===11||a===15)&&t.flags&16384&&(a=t.updateQueue,a!==null&&(a=a.stores,a!==null)))for(var n=0;n<a.length;n++){var l=a[n],u=l.getSnapshot;l=l.value;try{if(!ot(u(),l))return!1}catch{return!1}}if(a=t.child,t.subtreeFlags&16384&&a!==null)a.return=t,t=a;else{if(t===e)break;for(;t.sibling===null;){if(t.return===null||t.return===e)return!0;t=t.return}t.sibling.return=t.return,t=t.sibling}}return!0}function Ma(e,t,a,n){t=Q0(e,t),t&=~cr,t&=~on,e.suspendedLanes|=t,e.pingedLanes&=~t,n&&(e.warmLanes|=t),n=e.expirationTimes;for(var l=t;0<l;){var u=31-it(l),i=1<<u;n[u]=-1,l&=~i}a!==0&&K0(e,a,t)}function Dr(){return(Y&6)===0?(zu(0,!1),!1):!0}function rf(){if(U!==null){if(Z===0)var e=U.return;else e=U,na=Sn=null,Vs(e),In=null,ru=0,e=U;for(;e!==null;)wh(e.alternate,e),e=e.return;U=null}}function sl(e,t){var a=e.timeoutHandle;return a!==-1&&(e.timeoutHandle=-1,e2(a)),a=e.cancelPendingCommit,a!==null&&(e.cancelPendingCommit=null,a()),Xt=0,rf(),W=e,U=a=la(e.current,null),q=t,Z=0,Pe=null,Aa=!1,Sl=bu(e,t),uf=!1,ol=nt=cr=on=Xa=oe=0,Qe=Pl=null,Pc=!1,fa=Q0(e,t),wr(),a}function Fh(e,t){D=null,N.H=nr,t===bl||t===Or?(t=Mm(),Z=3):t===Us?(t=Mm(),Z=4):Z=t===$s?8:t!==null&&typeof t=="object"&&typeof t.then=="function"?6:1,Pe=t,U===null&&(oe=1,lr(e,yt(t,e.current)))}function Wh(){var e=Ce.current;return e===null?!0:(q&4194048)===q?Re===null:(q&62914560)===q||(q&536870912)!==0?e===Re:!1}function $h(){var e=N.H;return N.H=nr,e===null?nr:e}function Ih(){var e=N.A;return N.A=_x,e}function dr(){oe=4,Aa||(q&4194048)!==q&&Ce.current!==null||(Sl=!0),(Xa&134217727)===0&&(on&134217727)===0||W===null||Ma(W,q,nt,!1)}function Po(e,t,a){var n=Y;Y|=2;var l=$h(),u=Ih();(W!==e||q!==t)&&(fr=null,sl(e,t)),t=!1;var i=oe;e:do try{if(Z!==0&&U!==null){var r=U,o=Pe;switch(Z){case 8:rf(),i=6;break e;case 3:case 2:case 9:case 6:Ce.current===null&&(t=!0);var c=Z;if(Z=0,Pe=null,Kn(e,r,o,c),a&&Sl){i=0;break e}break;default:c=Z,Z=0,Pe=null,Kn(e,r,o,c)}}kx(),i=oe;break}catch(f){Fh(e,f)}while(!0);return t&&e.shellSuspendCounter++,na=Sn=null,Y=n,N.H=l,N.A=u,U===null&&(W=null,q=0,wr()),i}function kx(){for(;U!==null;)Ph(U)}function Rx(e,t){var a=Y;Y|=2;var n=$h(),l=Ih();W!==e||q!==t?(fr=null,sr=lt()+500,sl(e,t)):Sl=bu(e,t);e:do try{if(Z!==0&&U!==null){t=U;var u=Pe;t:switch(Z){case 1:Z=0,Pe=null,Kn(e,t,u,1);break;case 2:case 9:if(Am(u)){Z=0,Pe=null,a0(t);break}t=function(){Z!==2&&Z!==9||W!==e||(Z=7),Kt(e)},u.then(t,t);break e;case 3:Z=7;break e;case 4:Z=5;break e;case 7:Am(u)?(Z=0,Pe=null,a0(t)):(Z=0,Pe=null,Kn(e,t,u,7));break;case 5:var i=null;switch(U.tag){case 26:i=U.memoizedState;case 5:case 27:var r=U;if(i?Tg(i):r.stateNode.complete){Z=0,Pe=null;var o=r.sibling;if(o!==null)U=o;else{var c=r.return;c!==null?(U=c,kr(c)):U=null}break t}}Z=0,Pe=null,Kn(e,t,u,5);break;case 6:Z=0,Pe=null,Kn(e,t,u,6);break;case 8:rf(),oe=6;break e;default:throw Error(S(462))}}Ux();break}catch(f){Fh(e,f)}while(!0);return na=Sn=null,N.H=n,N.A=l,Y=a,U!==null?0:(W=null,q=0,wr(),oe)}function Ux(){for(;U!==null&&!Ib();)Ph(U)}function Ph(e){var t=Sh(e.alternate,e,fa);e.memoizedProps=e.pendingProps,t===null?kr(e):U=t}function a0(e){var t=e,a=t.alternate;switch(t.tag){case 15:case 0:t=Xm(a,t,t.pendingProps,t.type,void 0,q);break;case 11:t=Xm(a,t,t.pendingProps,t.type.render,t.ref,q);break;case 5:Vs(t);var n=t;n===Ee&&(k?(Wi(n),n.tag===5&&n.stateNode!=null&&(te=n.stateNode)):(Wi(n),k=!0));default:wh(a,t),t=U=Ev(t,fa),t=Sh(a,t,fa)}e.memoizedProps=e.pendingProps,t===null?kr(e):U=t}function Kn(e,t,a,n){na=Sn=null,Vs(t),In=null,ru=0;var l=t.return;try{if(wx(e,l,t,a,q)){oe=1,lr(e,yt(a,e.current)),U=null;return}}catch(u){if(l!==null)throw U=l,u;oe=1,lr(e,yt(a,e.current)),U=null;return}t.flags&32768?(k||n===1?e=!0:Sl||(q&536870912)!==0?e=!1:(Aa=e=!0,(n===2||n===9||n===3||n===6)&&(n=Ce.current,n!==null&&n.tag===13&&(n.flags|=16384))),eg(t,e)):kr(t)}function kr(e){var t=e;do{if((t.flags&32768)!==0){eg(t,Aa);return}e=t.return;var a=zx(t.alternate,t,fa);if(a!==null){U=a;return}if(t=t.sibling,t!==null){U=t;return}U=t=e}while(t!==null);oe===0&&(oe=5)}function eg(e,t){do{var a=Ax(e.alternate,e);if(a!==null){a.flags&=32767,U=a;return}if(a=e.return,a!==null&&(a.flags|=32768,a.subtreeFlags=0,a.deletions=null),!t&&(e=e.sibling,e!==null)){U=e;return}U=e=a}while(e!==null);oe=6,U=null}function n0(e,t,a,n,l,u,i,r,o,c,f,h){e.cancelPendingCommit=null;do Rr();while(ie!==0);if((Y&6)!==0)throw Error(S(327));if(t!==null){if(t===e.current)throw Error(S(177));e===W&&(U=W=null,q=0),gn=t,Nt=e,Xt=a,ts=l,Zh=n,Hx(e,t,a,i,r,o,h)}}function Hx(e,t,a,n,l,u,i){var r=t.lanes|t.childLanes;if(es=r,r|=Ns,o1(e,a,r,n,l,u),al=null,(a&335544064)===a?(nl=sx(e),n=10262):(nl=null,n=10256),(t.subtreeFlags&n)!==0||(t.flags&n)!==0?(e.callbackNode=null,e.callbackPriority=0,Gx(Qi,function(){return us(),null})):(e.callbackNode=null,e.callbackPriority=0),rr=!1,n=(t.flags&13878)!==0,(t.subtreeFlags&13878)!==0||n){n=N.T,N.T=null,l=G.p,G.p=2,u=Y,Y|=4;try{Mx(e,t,a)}finally{Y=u,G.p=l,N.T=n}}ie=1,rr?tl=i2(i,e.containerInfo,nl,as,ns,qx,ls,us,jx,null,null):(as(),ns(),ls())}function jx(e){if(ie!==0){var t=Nt.onRecoverableError;t(e,{componentStack:null})}}function qx(){ie===3&&(ie=0,Bh(gn,Nt),ie=4)}function as(){if(ie===1){ie=0;var e=Nt,t=gn,a=Xt,n=(t.flags&13878)!==0;if((t.subtreeFlags&13878)!==0||n){n=N.T,N.T=null;var l=G.p;G.p=2;var u=Y;Y|=4;try{Yl=or=!1,jh(t,e,a),a=cs;var i=hv(e.containerInfo),r=a.focusedElem,o=a.selectionRange;if(i!==r&&r&&r.ownerDocument&&vv(r.ownerDocument.documentElement,r)){if(o!==null&&Ms(r)){var c=o.start,f=o.end;if(f===void 0&&(f=c),"selectionStart"in r)r.selectionStart=c,r.selectionEnd=Math.min(f,r.value.length);else{var h=r.ownerDocument||document,s=h&&h.defaultView||window;if(s.getSelection){var m=s.getSelection(),p=r.textContent.length,x=Math.min(o.start,p),y=o.end===void 0?x:Math.min(o.end,p);!m.extend&&x>y&&(i=y,y=x,x=i);var v=bm(r,x),d=bm(r,y);if(v&&d&&(m.rangeCount!==1||m.anchorNode!==v.node||m.anchorOffset!==v.offset||m.focusNode!==d.node||m.focusOffset!==d.offset)){var g=h.createRange();g.setStart(v.node,v.offset),m.removeAllRanges(),x>y?(m.addRange(g),m.extend(d.node,d.offset)):(g.setEnd(d.node,d.offset),m.addRange(g))}}}}for(h=[],m=r;m=m.parentNode;)m.nodeType===1&&h.push({element:m,left:m.scrollLeft,top:m.scrollTop});for(typeof r.focus=="function"&&r.focus(),r=0;r<h.length;r++){var b=h[r];b.element.scrollLeft=b.left,b.element.scrollTop=b.top}}hl=!!os,cs=os=null}finally{Y=u,G.p=l,N.T=n}}e.current=t,ie=2}}function ns(){if(ie===2){ie=0;var e=Nt,t=gn,a=(t.flags&8772)!==0;if((t.subtreeFlags&8772)!==0||a){a=N.T,N.T=null;var n=G.p;G.p=2;var l=Y;Y|=4;try{Ch(e,t.alternate,t)}finally{Y=l,G.p=n,N.T=a}}ie=3}}function ls(){if(ie===4||ie===3){ie=0;var e=tl;tl=null,Pb();var t=Nt,a=gn,n=Xt,l=Zh,u=(n&335544064)===n?10262:10256;if((a.subtreeFlags&u)!==0||(a.flags&u)!==0?ie=5:(ie=0,gn=Nt=null,tg(t,t.pendingLanes)),u=t.pendingLanes,u===0&&(Ha=null),ws(n),a=a.stateNode,ut&&typeof ut.onCommitFiberRoot=="function")try{ut.onCommitFiberRoot(yu,a,void 0,(a.current.flags&128)===128)}catch{}if(l!==null){a=N.T,u=G.p,G.p=2,N.T=null;try{for(var i=t.onRecoverableError,r=0;r<l.length;r++){var o=l[r];i(o.value,{componentStack:o.stack})}}finally{N.T=a,G.p=u}}if(l=al,i=nl,nl=null,l!==null&&(al=null,i===null&&(i=[]),e!==null))for(o=0;o<l.length;o++)a=(0,l[o])(i),a!==void 0&&e.finished.finally(a);(Xt&3)!==0&&Rr(),Kt(t),u=t.pendingLanes,(n&261930)!==0&&(u&42)!==0?t===Hi?eu++:(eu=0,Hi=t):(eu=0,Hi=null),zu(0,!1)}}function tg(e,t){(e.pooledCacheLanes&=t)===0&&(t=e.pooledCache,t!=null&&(e.pooledCache=null,Eu(t)))}function Rr(){return tl!==null&&(tl.skipTransition(),tl=null),as(),ns(),ls(),us()}function us(){if(ie!==5)return!1;var e=Nt,t=es;es=0;var a=ws(Xt),n=N.T,l=G.p;try{G.p=32>a?32:a,N.T=null,a=ts,ts=null;var u=Nt,i=Xt;if(ie=0,gn=Nt=null,Xt=0,(Y&6)!==0)throw Error(S(331));var r=Y;if(Y|=4,Vh(u.current),Lh(u,u.current,i,a),Y=r,zu(0,!1),ut&&typeof ut.onPostCommitFiberRoot=="function")try{ut.onPostCommitFiberRoot(yu,u)}catch{}return!0}finally{G.p=l,N.T=n,tg(e,t)}}function l0(e,t,a){t=yt(a,t),t=qc(e.stateNode,t,2),e=ka(e,t,2),e!==null&&(xu(e,2),Kt(e))}function J(e,t,a){if(e.tag===3)l0(e,e,a);else for(;t!==null;){if(t.tag===3){l0(t,e,a);break}else if(t.tag===1){var n=t.stateNode;if(typeof t.type.getDerivedStateFromError=="function"||typeof n.componentDidCatch=="function"&&(Ha===null||!Ha.has(n))){e=yt(a,e),a=gh(2),n=ka(t,a,2),n!==null&&(ph(a,n,t,e),xu(n,2),Kt(n));break}}t=t.return}}function ec(e,t,a){var n=e.pingCache;if(n===null){n=e.pingCache=new Cx;var l=new Set;n.set(t,l)}else l=n.get(t),l===void 0&&(l=new Set,n.set(t,l));l.has(a)||(uf=!0,l.add(a),e=Bx.bind(null,e,t,a),t.then(e,e))}function Bx(e,t,a){var n=e.pingCache;n!==null&&n.delete(t),e.pingedLanes|=e.suspendedLanes&a,e.warmLanes&=~a,W===e&&(q&a)===a&&((oe===4||oe===3&&(q&62914560)===q&&300>lt()-Cr)&&(Y&2)===0?sl(e,0):cr|=a,ol===q&&(ol=0)),Kt(e)}function ag(e,t){t===0&&(t=Z0()),e=xn(e,t),e!==null&&(xu(e,t),Kt(e))}function Lx(e){var t=e.memoizedState,a=0;t!==null&&(a=t.retryLane),ag(e,a)}function Yx(e,t){var a=0;switch(e.tag){case 31:case 13:var n=e.stateNode,l=e.memoizedState;l!==null&&(a=l.retryLane);break;case 19:n=e.stateNode;break;case 22:n=e.stateNode._retryCache;break;default:throw Error(S(314))}n!==null&&n.delete(t),ag(e,a)}function Gx(e,t){return xs(e,t)}var fl=null,Un=null,is=!1,mr=!1,tc=!1,Na=0;function Kt(e){e!==Un&&e.next===null&&(Un===null?fl=Un=e:Un=Un.next=e),mr=!0,is||(is=!0,Xx())}function zu(e,t){if(!tc&&mr){tc=!0;do for(var a=!1,n=fl;n!==null;){if(!t)if(e!==0){var l=n.pendingLanes;if(l===0)var u=0;else{var i=n.suspendedLanes,r=n.pingedLanes;u=(1<<31-it(42|e)+1)-1,u&=l&~(i&~r),u=u&201326741?u&201326741|1:u?u|2:0}u!==0&&(a=!0,u0(n,u))}else u=q,u=pr(n,n===W?u:0,n.cancelPendingCommit!==null||n.timeoutHandle!==-1),(u&3)===0||bu(n,u)||(a=!0,u0(n,u));n=n.next}while(a);tc=!1}}function Vx(){ng()}function ng(){mr=is=!1;var e=0;Na!==0&&Px()&&(e=Na);for(var t=lt(),a=null,n=fl;n!==null;){var l=n.next,u=lg(n,t);u===0?(n.next=null,a===null?fl=l:a.next=l,l===null&&(Un=a)):(a=n,(e!==0||(u&3)!==0)&&(mr=!0)),n=l}ie!==0&&ie!==5||zu(e,!1),Na!==0&&(Na=0)}function lg(e,t){for(var a=e.suspendedLanes,n=e.pingedLanes,l=e.expirationTimes,u=e.pendingLanes&-62914561;0<u;){var i=31-it(u),r=1<<i,o=l[i];o===-1?((r&a)===0||(r&n)!==0)&&(l[i]=r1(r,t)):o<=t&&(e.expiredLanes|=r),u&=~r}if(t=W,a=q,a=pr(e,e===t?a:0,e.cancelPendingCommit!==null||e.timeoutHandle!==-1),n=e.callbackNode,a===0||e===t&&(Z===2||Z===9)||e.cancelPendingCommit!==null)return n!==null&&n!==null&&ko(n),e.callbackNode=null,e.callbackPriority=0;if((a&3)===0||bu(e,a)){if(t=a&-a,t===e.callbackPriority)return t;switch(n!==null&&ko(n),ws(a)){case 2:case 8:a=V0;break;case 32:a=Qi;break;case 268435456:a=X0;break;default:a=Qi}return n=ug.bind(null,e),a=xs(a,n),e.callbackPriority=t,e.callbackNode=a,t}return n!==null&&n!==null&&ko(n),e.callbackPriority=2,e.callbackNode=null,2}function ug(e,t){if(ie!==0&&ie!==5)return e.callbackNode=null,e.callbackPriority=0,null;var a=e.callbackNode;if(Rr()&&e.callbackNode!==a)return null;var n=q;return n=pr(e,e===W?n:0,e.cancelPendingCommit!==null||e.timeoutHandle!==-1),n===0?null:(Jh(e,n,t),lg(e,lt()),e.callbackNode!=null&&e.callbackNode===a?ug.bind(null,e):null)}function u0(e,t){if(Rr())return null;Jh(e,t,!0)}function Xx(){t2(function(){(Y&6)!==0?xs(G0,Vx):ng()})}function of(){if(Na===0){var e=dn;e===0&&(e=ni,ni<<=1,(ni&261888)===0&&(ni=256)),Na=e}return Na}function i0(e){return e==null||typeof e=="symbol"||typeof e=="boolean"?null:typeof e=="function"?e:Ti(e)}function Qx(e,t,a,n,l){if(t==="submit"&&a&&a.stateNode===l){var u=i0((l[We]||null).action),i=n.submitter;i&&(t=(t=i[We]||null)?i0(t.formAction):i.getAttribute("formAction"),t!==null&&(u=t,i=null));var r=new br("action","action",null,n,l);e.push({event:r,listeners:[{instance:null,listener:function(){if(n.defaultPrevented){if(Na!==0){var o=new FormData(l,i);Hc(a,{pending:!0,data:o,method:l.method,action:u},null,o)}}else typeof u=="function"&&(r.preventDefault(),o=new FormData(l,i),Hc(a,{pending:!0,data:o,method:l.method,action:u},u,o))},currentTarget:l}]})}}for(yi=0;yi<Oc.length;yi++)bi=Oc[yi],r0=bi.toLowerCase(),o0=bi[0].toUpperCase()+bi.slice(1),_t(r0,"on"+o0);var bi,r0,o0,yi;_t(pv,"onAnimationEnd");_t(yv,"onAnimationIteration");_t(bv,"onAnimationStart");_t("dblclick","onDoubleClick");_t("focusin","onFocus");_t("focusout","onBlur");_t(ax,"onTransitionRun");_t(nx,"onTransitionStart");_t(lx,"onTransitionCancel");_t(xv,"onTransitionEnd");ul("onMouseEnter",["mouseout","mouseover"]);ul("onMouseLeave",["mouseout","mouseover"]);ul("onPointerEnter",["pointerout","pointerover"]);ul("onPointerLeave",["pointerout","pointerover"]);yn("onChange","change click focusin focusout input keydown keyup selectionchange".split(" "));yn("onSelect","focusout contextmenu dragend focusin keydown keyup mousedown mouseup selectionchange".split(" "));yn("onBeforeInput",["compositionend","keypress","textInput","paste"]);yn("onCompositionEnd","compositionend focusout keydown keypress keyup mousedown".split(" "));yn("onCompositionStart","compositionstart focusout keydown keypress keyup mousedown".split(" "));yn("onCompositionUpdate","compositionupdate focusout keydown keypress keyup mousedown".split(" "));var su="abort canplay canplaythrough durationchange emptied encrypted ended error loadeddata loadedmetadata loadstart pause play playing progress ratechange resize seeked seeking stalled suspend timeupdate volumechange waiting".split(" "),Zx=new Set("beforetoggle cancel close invalid load scroll scrollend toggle".split(" ").concat(su));function ig(e,t){t=(t&4)!==0;for(var a=0;a<e.length;a++){var n=e[a],l=n.event;n=n.listeners;e:{var u=void 0;if(t)for(var i=n.length-1;0<=i;i--){var r=n[i],o=r.instance,c=r.currentTarget;if(r=r.listener,o!==u&&l.isPropagationStopped())break e;u=r,l.currentTarget=c;try{u(l)}catch(f){Ki(f)}l.currentTarget=null,u=o}else for(i=0;i<n.length;i++){if(r=n[i],o=r.instance,c=r.currentTarget,r=r.listener,o!==u&&l.isPropagationStopped())break e;u=r,l.currentTarget=c;try{u(l)}catch(f){Ki(f)}l.currentTarget=null,u=o}}}}function R(e,t){var a=t[am];a===void 0&&(a=t[am]=new Set);var n=e+"__bubble";a.has(n)||(rg(t,e,2,!1),a.add(n))}function ac(e,t,a){var n=0;t&&(n|=4),rg(a,e,n,t)}var xi="_reactListening"+Math.random().toString(36).slice(2);function cf(e){if(!e[xi]){e[xi]=!0,I0.forEach(function(a){a!=="selectionchange"&&(Zx.has(a)||ac(a,!1,e),ac(a,!0,e))});var t=e.nodeType===9?e:e.ownerDocument;t===null||t[xi]||(t[xi]=!0,ac("selectionchange",!1,t))}}function rg(e,t,a,n){switch(Cg(t)){case 2:var l=q2;break;case 8:l=B2;break;default:l=gf}a=l.bind(null,t,a,e),l=void 0,!Sc||t!=="touchstart"&&t!=="touchmove"&&t!=="wheel"||(l=!0),n?l!==void 0?e.addEventListener(t,a,{capture:!0,passive:l}):e.addEventListener(t,a,!0):l!==void 0?e.addEventListener(t,a,{passive:l}):e.addEventListener(t,a,!1)}function nc(e,t,a,n,l){var u=n;if((t&1)===0&&(t&2)===0&&n!==null)e:for(;;){if(n===null)return;var i=n.tag;if(i===3||i===4){var r=n.stateNode.containerInfo;if(r===l)break;if(i===4)for(i=n.return;i!==null;){var o=i.tag;if((o===3||o===4)&&i.stateNode.containerInfo===l)return;i=i.return}for(;r!==null;){if(i=tn(r),i===null)return;if(o=i.tag,o===5||o===6||o===26||o===27){n=u=i;continue e}r=r.parentNode}}n=n.return}iv(function(){var c=u,f=Ts(a),h=[];e:{var s=Sv.get(e);if(s!==void 0){var m=br,p=e;switch(e){case"keypress":if(zi(a)===0)break e;case"keydown":case"keyup":m=D1;break;case"focusin":p="focus",m=Bo;break;case"focusout":p="blur",m=Bo;break;case"beforeblur":case"afterblur":m=Bo;break;case"click":if(a.button===2)break e;case"auxclick":case"dblclick":case"mousedown":case"mousemove":case"mouseup":case"mouseout":case"mouseover":case"contextmenu":m=sm;break;case"drag":case"dragend":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"dragstart":case"drop":m=x1;break;case"touchcancel":case"touchend":case"touchmove":case"touchstart":m=j1;break;case pv:case yv:case bv:m=E1;break;case xv:m=B1;break;case"scroll":case"scrollend":m=y1;break;case"wheel":m=Y1;break;case"copy":case"cut":case"paste":m=O1;break;case"gotpointercapture":case"lostpointercapture":case"pointercancel":case"pointerdown":case"pointermove":case"pointerout":case"pointerover":case"pointerup":m=dm;break;case"submit":m=U1;break;case"toggle":case"beforetoggle":m=V1}var x=(t&4)!==0,y=!x&&(e==="scroll"||e==="scrollend"),v=x?s!==null?s+"Capture":null:s;x=[];for(var d=c,g;d!==null;){var b=d;if(g=b.stateNode,b=b.tag,b!==5&&b!==26&&b!==27||g===null||v===null||(b=au(d,v),b!=null&&x.push(fu(d,b,g))),y)break;d=d.return}0<x.length&&(s=new m(s,p,null,a,f),h.push({event:s,listeners:x}))}}if((t&7)===0){e:{if(m=e==="mouseover"||e==="pointerover",s=e==="mouseout"||e==="pointerout",m&&a!==xc&&(p=a.relatedTarget||a.fromElement)&&(tn(p)||p[pl]))break e;(s||m)&&(p=f.window===f?f:(m=f.ownerDocument)?m.defaultView||m.parentWindow:window,s?(m=a.relatedTarget||a.toElement,s=c,m=m?tn(m):null,m!==null&&(y=pu(m),x=m.tag,m!==y||x!==5&&x!==27&&x!==6)&&(m=null)):(s=null,m=c),s!==m&&(x=sm,b="onMouseLeave",v="onMouseEnter",d="mouse",(e==="pointerout"||e==="pointerover")&&(x=dm,b="onPointerLeave",v="onPointerEnter",d="pointer"),y=s==null?p:Bl(s),g=m==null?p:Bl(m),p=new x(b,d+"leave",s,a,f),p.target=y,p.relatedTarget=g,b=null,tn(f)===c&&(x=new x(v,d+"enter",m,a,f),x.target=g,x.relatedTarget=y,b=x),y=b,x=s&&m?oc(s,m,Kx):null,s!==null&&c0(h,p,s,x,!1),m!==null&&y!==null&&c0(h,y,m,x,!0)))}e:{if(s=c?Bl(c):window,m=s.nodeName&&s.nodeName.toLowerCase(),m==="select"||m==="input"&&s.type==="file")var w=gm;else if(hm(s))if(dv)w=P1;else{w=$1;var A=W1}else m=s.nodeName,!m||m.toLowerCase()!=="input"||s.type!=="checkbox"&&s.type!=="radio"?c&&Es(c.elementType)&&(w=gm):w=I1;if(w&&(w=w(e,c))){fv(h,w,a,f);break e}A&&A(e,s,c)}switch(A=c?Bl(c):window,e){case"focusin":(hm(A)||A.contentEditable==="true")&&(Yn=A,Ec=c,Xl=null);break;case"focusout":Xl=Ec=Yn=null;break;case"mousedown":Tc=!0;break;case"contextmenu":case"mouseup":case"dragend":Tc=!1,xm(h,a,f);break;case"selectionchange":if(tx)break;case"keydown":case"keyup":xm(h,a,f)}var T;if(As)e:{switch(e){case"compositionstart":var O="onCompositionStart";break e;case"compositionend":O="onCompositionEnd";break e;case"compositionupdate":O="onCompositionUpdate";break e}O=void 0}else Ln?cv(e,a)&&(O="onCompositionEnd"):e==="keydown"&&a.keyCode===229&&(O="onCompositionStart");O&&(ov&&a.locale!=="ko"&&(Ln||O!=="onCompositionStart"?O==="onCompositionEnd"&&Ln&&(T=rv()):(Oa=f,Os="value"in Oa?Oa.value:Oa.textContent,Ln=!0)),A=vr(c,O),0<A.length&&(O=new fm(O,e,null,a,f),h.push({event:O,listeners:A}),T?O.data=T:(T=sv(a),T!==null&&(O.data=T)))),(T=Q1?Z1(e,a):K1(e,a))&&(O=vr(c,"onBeforeInput"),0<O.length&&(A=new fm("onBeforeInput","beforeinput",null,a,f),h.push({event:A,listeners:O}),A.data=T)),Qx(h,e,c,a,f)}ig(h,t)})}function fu(e,t,a){return{instance:e,listener:t,currentTarget:a}}function vr(e,t){for(var a=t+"Capture",n=[];e!==null;){var l=e,u=l.stateNode;if(l=l.tag,l!==5&&l!==26&&l!==27||u===null||(l=au(e,a),l!=null&&n.unshift(fu(e,l,u)),l=au(e,t),l!=null&&n.push(fu(e,l,u))),e.tag===3)return n;e=e.return}return[]}function Kx(e){if(e===null)return null;do e=e.return;while(e&&e.tag!==5&&e.tag!==27);return e||null}function c0(e,t,a,n,l){for(var u=t._reactName,i=[];a!==null&&a!==n;){var r=a,o=r.alternate,c=r.stateNode;if(r=r.tag,o!==null&&o===n)break;r!==5&&r!==26&&r!==27||c===null||(o=c,l?(c=au(a,u),c!=null&&i.unshift(fu(a,c,o))):l||(c=au(a,u),c!=null&&i.push(fu(a,c,o)))),a=a.return}i.length!==0&&e.push({event:t,listeners:i})}var Jx=/\r\n?/g,Fx=/\u0000|\uFFFD/g;function s0(e){return(typeof e=="string"?e:""+e).replace(Jx,`
`).replace(Fx,"")}function og(e,t){return t=s0(t),s0(e)===t}function K(e,t,a,n,l,u){switch(a){case"children":if(typeof n=="string")t==="body"||t==="textarea"&&n===""||il(e,n);else if(typeof n=="number"||typeof n=="bigint")t!=="body"&&il(e,""+n);else return;break;case"className":ii(e,"class",n);break;case"tabIndex":ii(e,"tabindex",n);break;case"dir":case"role":case"viewBox":case"width":case"height":ii(e,a,n);break;case"style":uv(e,n,u);return;case"data":if(t!=="object"){ii(e,"data",n);break}case"src":case"href":if(n===""&&(t!=="a"||a!=="href")){e.removeAttribute(a);break}if(n==null||typeof n=="function"||typeof n=="symbol"||typeof n=="boolean"){e.removeAttribute(a);break}n=Ti(n),e.setAttribute(a,n);break;case"action":case"formAction":if(typeof n=="function"){e.setAttribute(a,"javascript:throw new Error('A React form was unexpectedly submitted. If you called form.submit() manually, consider using form.requestSubmit() instead. If you\\'re trying to use event.stopPropagation() in a submit event handler, consider also calling event.preventDefault().')");break}else typeof u=="function"&&(a==="formAction"?(t!=="input"&&K(e,t,"name",l.name,l,null),K(e,t,"formEncType",l.formEncType,l,null),K(e,t,"formMethod",l.formMethod,l,null),K(e,t,"formTarget",l.formTarget,l,null)):(K(e,t,"encType",l.encType,l,null),K(e,t,"method",l.method,l,null),K(e,t,"target",l.target,l,null)));if(n==null||typeof n=="symbol"||typeof n=="boolean"){e.removeAttribute(a);break}n=Ti(n),e.setAttribute(a,n);break;case"onClick":n!=null&&(e.onclick=Lt);return;case"onScroll":n!=null&&R("scroll",e);return;case"onScrollEnd":n!=null&&R("scrollend",e);return;case"dangerouslySetInnerHTML":if(n!=null){if(typeof n!="object"||!("__html"in n))throw Error(S(61));if(a=n.__html,a!=null){if(l.children!=null)throw Error(S(60));u?.__html!==a&&(e.innerHTML=a)}}break;case"multiple":e.multiple=n&&typeof n!="function"&&typeof n!="symbol";break;case"muted":e.muted=n&&typeof n!="function"&&typeof n!="symbol";break;case"suppressContentEditableWarning":case"suppressHydrationWarning":case"defaultValue":case"defaultChecked":case"innerHTML":case"ref":break;case"autoFocus":break;case"xlinkHref":if(n==null||typeof n=="function"||typeof n=="boolean"||typeof n=="symbol"){e.removeAttribute("xlink:href");break}a=Ti(n),e.setAttributeNS("http://www.w3.org/1999/xlink","xlink:href",a);break;case"contentEditable":case"spellCheck":case"draggable":case"value":case"autoReverse":case"externalResourcesRequired":case"focusable":case"preserveAlpha":n!=null&&typeof n!="function"&&typeof n!="symbol"?e.setAttribute(a,n):e.removeAttribute(a);break;case"inert":case"allowFullScreen":case"async":case"autoPlay":case"controls":case"credentialless":case"default":case"defer":case"disabled":case"disablePictureInPicture":case"disableRemotePlayback":case"formNoValidate":case"hidden":case"loop":case"noModule":case"noValidate":case"open":case"playsInline":case"readOnly":case"required":case"reversed":case"scoped":case"seamless":case"itemScope":n&&typeof n!="function"&&typeof n!="symbol"?e.setAttribute(a,""):e.removeAttribute(a);break;case"capture":case"download":n===!0?e.setAttribute(a,""):n!==!1&&n!=null&&typeof n!="function"&&typeof n!="symbol"?e.setAttribute(a,n):e.removeAttribute(a);break;case"cols":case"rows":case"size":case"span":n!=null&&typeof n!="function"&&typeof n!="symbol"&&!isNaN(n)&&1<=n?e.setAttribute(a,n):e.removeAttribute(a);break;case"rowSpan":case"start":n==null||typeof n=="function"||typeof n=="symbol"||isNaN(n)?e.removeAttribute(a):e.setAttribute(a,n);break;case"popover":R("beforetoggle",e),R("toggle",e),Ei(e,"popover",n);break;case"xlinkActuate":ea(e,"http://www.w3.org/1999/xlink","xlink:actuate",n);break;case"xlinkArcrole":ea(e,"http://www.w3.org/1999/xlink","xlink:arcrole",n);break;case"xlinkRole":ea(e,"http://www.w3.org/1999/xlink","xlink:role",n);break;case"xlinkShow":ea(e,"http://www.w3.org/1999/xlink","xlink:show",n);break;case"xlinkTitle":ea(e,"http://www.w3.org/1999/xlink","xlink:title",n);break;case"xlinkType":ea(e,"http://www.w3.org/1999/xlink","xlink:type",n);break;case"xmlBase":ea(e,"http://www.w3.org/XML/1998/namespace","xml:base",n);break;case"xmlLang":ea(e,"http://www.w3.org/XML/1998/namespace","xml:lang",n);break;case"xmlSpace":ea(e,"http://www.w3.org/XML/1998/namespace","xml:space",n);break;case"is":Ei(e,"is",n);break;case"innerText":case"textContent":return;default:if(!(2<a.length)||a[0]!=="o"&&a[0]!=="O"||a[1]!=="n"&&a[1]!=="N")a=g1.get(a)||a,Ei(e,a,n);else return}L=!0}function rs(e,t,a,n,l,u){switch(a){case"style":uv(e,n,u);return;case"dangerouslySetInnerHTML":if(n!=null){if(typeof n!="object"||!("__html"in n))throw Error(S(61));if(a=n.__html,a!=null){if(l.children!=null)throw Error(S(60));u?.__html!==a&&(e.innerHTML=a)}}break;case"children":if(typeof n=="string")il(e,n);else if(typeof n=="number"||typeof n=="bigint")il(e,""+n);else return;break;case"onScroll":n!=null&&R("scroll",e);return;case"onScrollEnd":n!=null&&R("scrollend",e);return;case"onClick":n!=null&&(e.onclick=Lt);return;case"suppressContentEditableWarning":case"suppressHydrationWarning":case"innerHTML":case"ref":return;case"innerText":case"textContent":return;default:if(!P0.hasOwnProperty(a))e:{if(a[0]==="o"&&a[1]==="n"&&(l=a.endsWith("Capture"),u=a.slice(2,l?a.length-7:void 0),t=e[We]||null,t=t!=null?t[a]:null,typeof t=="function"&&e.removeEventListener(u,t,l),typeof n=="function")){typeof t!="function"&&t!==null&&(a in e?e[a]=null:e.hasAttribute(a)&&e.removeAttribute(a)),e.addEventListener(u,n,l);break e}L=!0,a in e?e[a]=n:n===!0?e.setAttribute(a,""):Ei(e,a,n)}return}L=!0}function _e(e,t,a){switch(t){case"div":case"span":case"svg":case"path":case"a":case"g":case"p":case"li":break;case"img":R("error",e),R("load",e);var n=!1,l=!1,u;for(u in a)if(a.hasOwnProperty(u)){var i=a[u];if(i!=null)switch(u){case"src":n=!0;break;case"srcSet":l=!0;break;case"children":case"dangerouslySetInnerHTML":throw Error(S(137,t));default:K(e,t,u,i,a,null)}}l&&K(e,t,"srcSet",a.srcSet,a,null),n&&K(e,t,"src",a.src,a,null);return;case"input":R("invalid",e);var r=u=i=l=null,o=null,c=null;for(n in a)if(a.hasOwnProperty(n)){var f=a[n];if(f!=null)switch(n){case"name":l=f;break;case"type":i=f;break;case"checked":o=f;break;case"defaultChecked":c=f;break;case"value":u=f;break;case"defaultValue":r=f;break;case"children":case"dangerouslySetInnerHTML":if(f!=null)throw Error(S(137,t));break;default:K(e,t,n,f,a,null)}}av(e,u,r,o,c,i,l,!1);return;case"select":R("invalid",e),n=i=u=null;for(l in a)if(a.hasOwnProperty(l)&&(r=a[l],r!=null))switch(l){case"value":u=r;break;case"defaultValue":i=r;break;case"multiple":n=r;default:K(e,t,l,r,a,null)}t=u,a=i,e.multiple=!!n,t!=null?Fn(e,!!n,t,!1):a!=null&&Fn(e,!!n,a,!0);return;case"textarea":R("invalid",e),u=l=n=null;for(i in a)if(a.hasOwnProperty(i)&&(r=a[i],r!=null))switch(i){case"value":n=r;break;case"defaultValue":l=r;break;case"children":u=r;break;case"dangerouslySetInnerHTML":if(r!=null)throw Error(S(91));break;default:K(e,t,i,r,a,null)}lv(e,n,l,u);return;case"option":for(o in a)a.hasOwnProperty(o)&&(n=a[o],n!=null)&&(o==="selected"?e.selected=n&&typeof n!="function"&&typeof n!="symbol":K(e,t,o,n,a,null));return;case"dialog":R("beforetoggle",e),R("toggle",e),R("cancel",e),R("close",e);break;case"iframe":case"object":R("load",e);break;case"video":case"audio":for(n=0;n<su.length;n++)R(su[n],e);break;case"image":R("error",e),R("load",e);break;case"details":R("toggle",e);break;case"embed":case"source":case"link":R("error",e),R("load",e);case"area":case"base":case"br":case"col":case"hr":case"keygen":case"meta":case"param":case"track":case"wbr":case"menuitem":for(c in a)if(a.hasOwnProperty(c)&&(n=a[c],n!=null))switch(c){case"children":case"dangerouslySetInnerHTML":throw Error(S(137,t));default:K(e,t,c,n,a,null)}return;default:if(Es(t)){for(f in a)a.hasOwnProperty(f)&&(n=a[f],n!==void 0&&rs(e,t,f,n,a,void 0));return}}for(r in a)a.hasOwnProperty(r)&&(n=a[r],n!=null&&K(e,t,r,n,a,null))}var Wx={};function $x(e,t,a,n){switch(t){case"div":case"span":case"svg":case"path":case"a":case"g":case"p":case"li":break;case"input":var l=null,u=null,i=null,r=null,o=null,c=null,f=null;for(m in a){var h=a[m];if(a.hasOwnProperty(m)&&h!=null)switch(m){case"checked":break;case"value":break;case"defaultValue":o=h;default:n.hasOwnProperty(m)||K(e,t,m,null,n,h)}}for(var s in n){var m=n[s];if(h=a[s],n.hasOwnProperty(s)&&(m!=null||h!=null))switch(s){case"type":m!==h&&(L=!0),u=m;break;case"name":m!==h&&(L=!0),l=m;break;case"checked":m!==h&&(L=!0),c=m;break;case"defaultChecked":m!==h&&(L=!0),f=m;break;case"value":m!==h&&(L=!0),i=m;break;case"defaultValue":m!==h&&(L=!0),r=m;break;case"children":case"dangerouslySetInnerHTML":if(m!=null)throw Error(S(137,t));break;default:m!==h&&K(e,t,s,m,n,h)}}bc(e,i,r,o,c,f,u,l);return;case"select":m=i=r=s=null;for(u in a)if(o=a[u],a.hasOwnProperty(u)&&o!=null)switch(u){case"value":break;case"multiple":m=o;default:n.hasOwnProperty(u)||K(e,t,u,null,n,o)}for(l in n)if(u=n[l],o=a[l],n.hasOwnProperty(l)&&(u!=null||o!=null))switch(l){case"value":u!==o&&(L=!0),s=u;break;case"defaultValue":u!==o&&(L=!0),r=u;break;case"multiple":u!==o&&(L=!0),i=u;default:u!==o&&K(e,t,l,u,n,o)}t=r,a=i,n=m,s!=null?Fn(e,!!a,s,!1):!!n!=!!a&&(t!=null?Fn(e,!!a,t,!0):Fn(e,!!a,a?[]:"",!1));return;case"textarea":m=s=null;for(r in a)if(l=a[r],a.hasOwnProperty(r)&&l!=null&&!n.hasOwnProperty(r))switch(r){case"value":break;case"children":break;default:K(e,t,r,null,n,l)}for(i in n)if(l=n[i],u=a[i],n.hasOwnProperty(i)&&(l!=null||u!=null))switch(i){case"value":l!==u&&(L=!0),s=l;break;case"defaultValue":l!==u&&(L=!0),m=l;break;case"children":break;case"dangerouslySetInnerHTML":if(l!=null)throw Error(S(91));break;default:l!==u&&K(e,t,i,l,n,u)}nv(e,s,m);return;case"option":for(var p in a)s=a[p],a.hasOwnProperty(p)&&s!=null&&!n.hasOwnProperty(p)&&(p==="selected"?e.selected=!1:K(e,t,p,null,n,s));for(o in n)s=n[o],m=a[o],n.hasOwnProperty(o)&&s!==m&&(s!=null||m!=null)&&(o==="selected"?(s!==m&&(L=!0),e.selected=s&&typeof s!="function"&&typeof s!="symbol"):K(e,t,o,s,n,m));return;case"img":case"link":case"area":case"base":case"br":case"col":case"embed":case"hr":case"keygen":case"meta":case"param":case"source":case"track":case"wbr":case"menuitem":for(var x in a)s=a[x],a.hasOwnProperty(x)&&s!=null&&!n.hasOwnProperty(x)&&K(e,t,x,null,n,s);for(c in n)if(s=n[c],m=a[c],n.hasOwnProperty(c)&&s!==m&&(s!=null||m!=null))switch(c){case"children":case"dangerouslySetInnerHTML":if(s!=null)throw Error(S(137,t));break;default:K(e,t,c,s,n,m)}return;default:if(Es(t)){for(var y in a)s=a[y],a.hasOwnProperty(y)&&s!==void 0&&!n.hasOwnProperty(y)&&rs(e,t,y,void 0,n,s);for(f in n)s=n[f],m=a[f],!n.hasOwnProperty(f)||s===m||s===void 0&&m===void 0||rs(e,t,f,s,n,m);return}}for(var v in a)s=a[v],a.hasOwnProperty(v)&&s!=null&&!n.hasOwnProperty(v)&&K(e,t,v,null,n,s);for(h in n)s=n[h],m=a[h],!n.hasOwnProperty(h)||s===m||s==null&&m==null||K(e,t,h,s,n,m)}function f0(e){switch(e){case"css":case"script":case"font":case"img":case"image":case"input":case"link":return!0;default:return!1}}function Ix(){if(typeof performance.getEntriesByType=="function"){for(var e=0,t=0,a=performance.getEntriesByType("resource"),n=0;n<a.length;n++){var l=a[n],u=l.transferSize,i=l.initiatorType,r=l.duration;if(u&&r&&f0(i)){for(i=0,r=l.responseEnd,n+=1;n<a.length;n++){var o=a[n],c=o.startTime;if(c>r)break;var f=o.transferSize,h=o.initiatorType;f&&f0(h)&&(o=o.responseEnd,i+=f*(o<r?1:(r-c)/(o-c)))}if(--n,t+=8*(u+i)/(l.duration/1e3),e++,10<e)break}}if(0<e)return t/e/1e6}return navigator.connection&&(e=navigator.connection.downlink,typeof e=="number")?e:5}var os=null,cs=null;function du(e){return e.nodeType===9?e:e.ownerDocument}function d0(e){switch(e){case"http://www.w3.org/2000/svg":return 1;case"http://www.w3.org/1998/Math/MathML":return 2;default:return 0}}function cg(e,t){if(e===0)switch(t){case"svg":return 1;case"math":return 2;default:return 0}return e===1&&t==="foreignObject"?0:e}function sg(e,t,a,n){return a=du(a).createElement(e),a[ze]=n,a[We]=t,_e(a,e,t),we(a),a}function ss(e,t){return e==="textarea"||e==="noscript"||typeof t.children=="string"||typeof t.children=="number"||typeof t.children=="bigint"||typeof t.dangerouslySetInnerHTML=="object"&&t.dangerouslySetInnerHTML!==null&&t.dangerouslySetInnerHTML.__html!=null}var lc=null;function Px(){var e=window.event;return e&&e.type==="popstate"?e===lc?!1:(lc=e,!0):(lc=null,!1)}var sf=typeof setTimeout=="function"?setTimeout:void 0,e2=typeof clearTimeout=="function"?clearTimeout:void 0,m0=typeof Promise=="function"?Promise:void 0,v0=typeof requestAnimationFrame=="function"?requestAnimationFrame:sf,t2=typeof queueMicrotask=="function"?queueMicrotask:typeof m0<"u"?function(e){return m0.resolve(null).then(e).catch(a2)}:sf;function a2(e){setTimeout(function(){throw e})}function Za(e){return e==="head"}function h0(e,t){var a=t,n=0;do{var l=a.nextSibling;if(e.removeChild(a),l&&l.nodeType===8)if(a=l.data,a==="/$"||a==="/&"){if(n===0){e.removeChild(l),gl(t);return}n--}else if(a==="$"||a==="$?"||a==="$~"||a==="$!"||a==="&")n++;else if(a==="html")ic(e.ownerDocument.documentElement);else if(a==="head"){a=e.ownerDocument.head,ic(a);for(var u=a.firstChild;u;){var i=u.nextSibling,r=u.nodeName;u[Su]||r==="SCRIPT"||r==="STYLE"||r==="LINK"&&u.rel.toLowerCase()==="stylesheet"||a.removeChild(u),u=i}}else a==="body"&&ic(e.ownerDocument.body);a=l}while(a);gl(t)}function g0(e,t){var a=e;e=0;do{var n=a.nextSibling;if(a.nodeType===1?t?(a._stashedDisplay=a.style.display,a.style.display="none"):(a.style.display=a._stashedDisplay||"",a.getAttribute("style")===""&&a.removeAttribute("style")):a.nodeType===3&&(t?(a._stashedText=a.nodeValue,a.nodeValue=""):a.nodeValue=a._stashedText||""),n&&n.nodeType===8)if(a=n.data,a==="/$"){if(e===0)break;e--}else a!=="$"&&a!=="$?"&&a!=="$~"&&a!=="$!"||e++;a=n}while(a)}function fg(e,t,a){if(t=CSS.escape(t)!==t?"r-"+btoa(t).replace(/=/g,""):t,e.style.viewTransitionName=t,a!=null&&(e.style.viewTransitionClass=a),a=getComputedStyle(e),a.display==="inline"){if(t=e.getClientRects(),t.length===1)var n=1;else for(var l=n=0;l<t.length;l++){var u=t[l];0<u.width&&0<u.height&&n++}n===1&&(e=e.style,e.display=t.length===1?"inline-block":"block",e.marginTop="-"+a.paddingTop,e.marginBottom="-"+a.paddingBottom)}}function dg(e,t){e=e.style,t=t.style;var a=t!=null?t.hasOwnProperty("viewTransitionName")?t.viewTransitionName:t.hasOwnProperty("view-transition-name")?t["view-transition-name"]:null:null;e.viewTransitionName=a==null||typeof a=="boolean"?"":(""+a).trim(),a=t!=null?t.hasOwnProperty("viewTransitionClass")?t.viewTransitionClass:t.hasOwnProperty("view-transition-class")?t["view-transition-class"]:null:null,e.viewTransitionClass=a==null||typeof a=="boolean"?"":(""+a).trim(),e.display==="inline-block"&&(t==null?e.display=e.margin="":(a=t.display,e.display=a==null||typeof a=="boolean"?"":a,a=t.margin,a!=null?e.margin=a:(a=t.hasOwnProperty("marginTop")?t.marginTop:t["margin-top"],e.marginTop=a==null||typeof a=="boolean"?"":a,t=t.hasOwnProperty("marginBottom")?t.marginBottom:t["margin-bottom"],e.marginBottom=t==null||typeof t=="boolean"?"":t)))}function mg(e,t,a){return a=a.ownerDocument.defaultView,{rect:e,abs:t.position==="absolute"||t.position==="fixed",clip:t.clipPath!=="none"||t.overflow!=="visible"||t.filter!=="none"||t.mask!=="none"||t.mask!=="none"||t.borderRadius!=="0px",view:0<=e.bottom&&0<=e.right&&e.top<=a.innerHeight&&e.left<=a.innerWidth}}function fs(e){var t=e.getBoundingClientRect(),a=getComputedStyle(e);return mg(t,a,e)}function n2(e){var t=e.getBoundingClientRect();t=new DOMRect(t.x+2e4,t.y+2e4,t.width,t.height);var a=getComputedStyle(e);return mg(t,a,e)}function l2(e){return e.documentElement.clientHeight}function u2(e){this.addEventListener("load",e),this.addEventListener("error",e)}function i2(e,t,a,n,l,u,i,r,o){var c=t.nodeType===9?t:t.ownerDocument;try{var f=c.startViewTransition({update:function(){var s=c.defaultView,m=s.navigation&&s.navigation.transition,p=c.fonts.status;n();var x=[];if(p==="loaded"&&(l2(c),c.fonts.status==="loading"&&x.push(c.fonts.ready)),p=x.length,e!==null)for(var y=e.suspenseyImages,v=0,d=0;d<y.length;d++){var g=y[d];if(!g.complete){var b=g.getBoundingClientRect();if(0<b.bottom&&0<b.right&&b.top<s.innerHeight&&b.left<s.innerWidth){if(v+=Og(g),v>Bi){x.length=p;break}g=new Promise(u2.bind(g)),x.push(g)}}}if(0<x.length)return s=Promise.race([Promise.all(x),new Promise(function(w){return setTimeout(w,500)})]).then(l,l),(m?Promise.allSettled([m.finished,s]):s).then(u,u);if(l(),m)return m.finished.then(u,u);u()},types:a});c.__reactViewTransition=f;var h=[];return f.ready.then(function(){for(var s=c.documentElement.getAnimations({subtree:!0}),m=0;m<s.length;m++){var p=s[m],x=p.effect,y=x.pseudoElement;if(y!=null&&y.startsWith("::view-transition")){h.push(p),p=x.getKeyframes();for(var v=y=void 0,d=!0,g=0;g<p.length;g++){var b=p[g],w=b.width;if(y===void 0)y=w;else if(y!==w){d=!1;break}if(w=b.height,v===void 0)v=w;else if(v!==w){d=!1;break}delete b.width,delete b.height,b.transform==="none"&&delete b.transform}d&&y!==void 0&&v!==void 0&&(x.setKeyframes(p),d=getComputedStyle(x.target,x.pseudoElement),d.width!==y||d.height!==v)&&(d=p[0],d.width=y,d.height=v,d=p[p.length-1],d.width=y,d.height=v,x.setKeyframes(p))}}i()},function(s){c.__reactViewTransition===f&&(c.__reactViewTransition=null);try{typeof s=="object"&&s!==null&&s.name==="InvalidStateError"&&(s.message==="View transition was skipped because document visibility state is hidden."||s.message==="Skipping view transition because document visibility state has become hidden."||s.message==="Skipping view transition because viewport size changed."||s.message==="Transition was aborted because of invalid state")&&(s=null),s!==null&&o(s)}finally{n(),l(),i()}}),f.finished.finally(function(){for(var s=0;s<h.length;s++)h[s].cancel();c.__reactViewTransition===f&&(c.__reactViewTransition=null),r()}),f}catch{return n(),l(),i(),null}}function an(e,t){this._scope=document.documentElement,this._selector="::view-transition-"+e+"("+t+")"}an.prototype.animate=function(e,t){return t=typeof t=="number"?{duration:t}:$({},t),t.pseudoElement=this._selector,this._scope.animate(e,t)};an.prototype.getAnimations=function(){for(var e=this._scope,t=this._selector,a=e.getAnimations({subtree:!0}),n=[],l=0;l<a.length;l++){var u=a[l].effect;u!==null&&u.target===e&&u.pseudoElement===t&&n.push(a[l])}return n};an.prototype.getComputedStyle=function(){return getComputedStyle(this._scope,this._selector)};function vg(e){return{name:e,group:new an("group",e),imagePair:new an("image-pair",e),old:new an("old",e),new:new an("new",e)}}function ct(e){this._fragmentFiber=e,this._observers=this._eventListeners=null}ct.prototype.addEventListener=function(e,t,a){var n=null,l=null;if(!(a!=null&&typeof a!="boolean"&&(n=a.signal||null,n!==null&&n.aborted))){this._eventListeners===null&&(this._eventListeners=[]);var u=this._eventListeners;if(hg(u,e,t,a)===-1){var i=this,r=t;a!=null&&typeof a!="boolean"&&a.once===!0&&(r=function(o){i.removeEventListener(e,t,a),typeof t=="function"?t.call(this,o):t.handleEvent(o)}),n!==null&&(l=i.removeEventListener.bind(i,e,t,a),n.addEventListener("abort",l,{once:!0}),l=n.removeEventListener.bind(n,"abort",l)),n=dl(a),u.push({type:e,listener:t,optionsOrUseCapture:a,attachedListener:r,cleanup:l}),Fe(this._fragmentFiber.child,!1,r2,e,r,n)}this._eventListeners=u}};function r2(e,t,a,n){return ye(e).addEventListener(t,a,n),!1}ct.prototype.removeEventListener=function(e,t,a){var n=this._eventListeners;if(n!==null&&(t=hg(n,e,t,a),t!==-1)){var l=n[t];a=l.attachedListener;var u=l.cleanup;l=dl(l.optionsOrUseCapture),Fe(this._fragmentFiber.child,!1,o2,e,a,l),n.splice(t,1),u!==null&&u()}};function o2(e,t,a,n){return ye(e).removeEventListener(t,a,n),!1}function dl(e){return e!=null&&typeof e!="boolean"&&(e.once===!0||e.signal instanceof AbortSignal)?{capture:e.capture,passive:e.passive}:e}function p0(e){return e==null?"c=0":typeof e=="boolean"?"c="+(e?"1":"0"):"c="+(e.capture?"1":"0")}function hg(e,t,a,n){if(e.length===0)return-1;n=p0(n);for(var l=0;l<e.length;l++){var u=e[l];if(u.type===t&&u.listener===a&&p0(u.optionsOrUseCapture)===n)return l}return-1}ct.prototype.dispatchEvent=function(e){var t=pn(this._fragmentFiber);if(t===null)return!0;t=ye(t);var a=this._eventListeners;if(a!==null&&0<a.length||!e.bubbles){var n=t.nodeType===9?t.createComment(""):document.createTextNode("");if(a)for(var l=0;l<a.length;l++){var u=a[l];n.addEventListener(u.type,u.attachedListener,dl(u.optionsOrUseCapture))}if(t.appendChild(n),e=n.dispatchEvent(e),a)for(l=0;l<a.length;l++)u=a[l],n.removeEventListener(u.type,u.attachedListener,dl(u.optionsOrUseCapture));return t.removeChild(n),e}return t.dispatchEvent(e)};ct.prototype.focus=function(e){Fe(this._fragmentFiber.child,!0,gg,e,void 0,void 0)};function gg(e,t){return e.tag===6?!1:(e=ye(e),x2(e,t))}ct.prototype.focusLast=function(e){var t=[];Fe(this._fragmentFiber.child,!0,ff,t,void 0,void 0);for(var a=t.length-1;0<=a&&!gg(t[a],e);a--);};function ff(e,t){return t.push(e),!1}ct.prototype.blur=function(){var e=pn(this._fragmentFiber);e!==null&&(e=ye(e),e=du(e).activeElement,e!==null&&Fe(this._fragmentFiber.child,!1,c2,e,void 0,void 0))};function c2(e,t){return e.tag===6?!1:(e=ye(e),e===t||e.contains(t)?(t.blur(),!0):!1)}ct.prototype.observeUsing=function(e){this._observers===null&&(this._observers=new Set),this._observers.add(e),Fe(this._fragmentFiber.child,!1,s2,e,void 0,void 0)};function s2(e,t){return e.tag===6||(e=ye(e),t.observe(e)),!1}ct.prototype.unobserveUsing=function(e){var t=this._observers;if(t!==null&&t.has(e)){t.delete(e),Fe(this._fragmentFiber.child,!1,f2,e,void 0,void 0);for(var a=t=0;a<Mt.length;a++){var n=Mt[a];n.fragmentInstance===this&&n.observer===e?e.unobserve(n.instance):Mt[t++]=n}Mt.length=t}};function f2(e,t){return e.tag===6||(e=ye(e),t.unobserve(e)),!1}var Mt=[],uc=!1;function d2(e,t,a){Mt.push({fragmentInstance:e,observer:t,instance:a}),uc||(uc=!0,S2(function(){uc=!1;var n=Mt;Mt=[];for(var l=0;l<n.length;l++){var u=n[l];u.observer.unobserve(u.instance)}}))}ct.prototype.getClientRects=function(){var e=[];return Fe(this._fragmentFiber.child,!1,m2,e,void 0,void 0),e};function m2(e,t){if(e.tag===6){e=e.stateNode;var a=e.ownerDocument.createRange();a.selectNodeContents(e),t.push.apply(t,a.getClientRects())}else e=ye(e),t.push.apply(t,e.getClientRects());return!1}ct.prototype.getRootNode=function(e){var t=pn(this._fragmentFiber);return t===null?this:ye(t).getRootNode(e)};ct.prototype.compareDocumentPosition=function(e){var t=pn(this._fragmentFiber);if(t===null)return Node.DOCUMENT_POSITION_DISCONNECTED;var a=[];Fe(this._fragmentFiber.child,!1,ff,a,void 0,void 0);var n=ye(t);if(a.length===0){if(a=n,Wd(this._fragmentFiber)){e:{for(t=this._fragmentFiber.return;t!==null;){if(t.tag===4){t=t.stateNode.containerInfo;break e}if(t.tag===3||t.tag===5||t.tag===27)break;t=t.return}t=null}t!=null&&(a=t)}t=this._fragmentFiber;var l=n=a.compareDocumentPosition(e);return a===e?l=Node.DOCUMENT_POSITION_CONTAINS:n&Node.DOCUMENT_POSITION_CONTAINED_BY&&(a=q0(t)[1],a===null?l=Node.DOCUMENT_POSITION_PRECEDING:(e=ye(a).compareDocumentPosition(e),l=e===0||e&Node.DOCUMENT_POSITION_FOLLOWING?Node.DOCUMENT_POSITION_FOLLOWING:Node.DOCUMENT_POSITION_PRECEDING)),l|=Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC}t=ye(a[0]),l=ye(a[a.length-1]);var u=Wd(this._fragmentFiber)?t.parentElement:n;if(u==null)return Node.DOCUMENT_POSITION_DISCONNECTED;n=u.compareDocumentPosition(t)&Node.DOCUMENT_POSITION_CONTAINED_BY,u=u.compareDocumentPosition(l)&Node.DOCUMENT_POSITION_CONTAINED_BY;var i=t.compareDocumentPosition(e),r=l.compareDocumentPosition(e),o=i&Node.DOCUMENT_POSITION_CONTAINED_BY||r&Node.DOCUMENT_POSITION_CONTAINED_BY;return r=n&&u&&i&Node.DOCUMENT_POSITION_FOLLOWING&&r&Node.DOCUMENT_POSITION_PRECEDING,t=n&&t===e||u&&l===e||o||r?Node.DOCUMENT_POSITION_CONTAINED_BY:!n&&t===e||!u&&l===e?Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC:i,t&Node.DOCUMENT_POSITION_DISCONNECTED||t&Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC||v2(t,this._fragmentFiber,a[0],a[a.length-1],e)?t:Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC};function v2(e,t,a,n,l){var u=tn(l);if(e&Node.DOCUMENT_POSITION_CONTAINED_BY){if(a=!!u)e:{for(;u!==null;){if(u.tag===7&&(u===t||u.alternate===t)){a=!0;break e}u=u.return}a=!1}return a}if(e&Node.DOCUMENT_POSITION_CONTAINS){if(u===null)return u=l.ownerDocument,l===u||l===u.documentElement||l===u.body;e:{for(u=t,t=pn(t);u!==null;){if(!(u.tag!==5&&u.tag!==3&&u.tag!==27||u!==t&&u.alternate!==t)){u=!0;break e}u=u.return}u=!1}return u}return e&Node.DOCUMENT_POSITION_PRECEDING?((t=!!u)&&!(t=u===a)&&(t=oc(a,u,$d),t===null?t=!1:(Fe(t,!0,Xb,u,a),u=Hn,Hn=null,t=u!==null)),t):e&Node.DOCUMENT_POSITION_FOLLOWING?((t=!!u)&&!(t=u===n)&&(t=oc(n,u,$d),t===null?t=!1:(Fe(t,!0,Qb,u,n),u=Hn,rc=Hn=null,t=u!==null)),t):!1}function y0(e,t){var a=e.ownerDocument.createRange();a.selectNodeContents(e),e=a.getBoundingClientRect(),window.scrollTo(window.scrollX+e.left,t?window.scrollY+e.top:window.scrollY+e.bottom-window.innerHeight)}ct.prototype.scrollIntoView=function(e){if(typeof e=="object")throw Error(S(566));var t=[];Fe(this._fragmentFiber.child,!1,ff,t,void 0,void 0);var a=e!==!1;if(t.length===0){var n=q0(this._fragmentFiber);if(n=a?n[1]||n[0]||pn(this._fragmentFiber):n[0]||n[1],n===null)return;if(n.tag===6){e=ye(n),y0(e,a);return}if(n=ye(n),n.nodeType!==9){if(n.nodeType===11){a="host"in n?n.host:null,a!==null&&a.scrollIntoView(e);return}n.scrollIntoView(e)}}for(n=a?t.length-1:0;n!==(a?-1:t.length);){var l=t[n];l.tag===6?(l=ye(l),y0(l,a)):ye(l).scrollIntoView(e),n+=a?-1:1}};function h2(e,t){return e=ye(e),pg(e,t),!1}function pg(e,t){e.reactFragments==null&&(e.reactFragments=new Set),e.reactFragments.add(t)}function yg(e,t){var a=t._eventListeners;if(a!==null)for(var n=0;n<a.length;n++){var l=a[n];e.addEventListener(l.type,l.attachedListener,dl(l.optionsOrUseCapture))}e.nodeType!==3&&(a=t._observers,a!==null&&a.forEach(function(u){for(var i=0,r=0;r<Mt.length;r++){var o=Mt[r];(o.fragmentInstance!==t||o.observer!==u||o.instance!==e)&&(Mt[i++]=o)}Mt.length=i,u.observe(e)}),pg(e,t))}function g2(e,t){var a=t._eventListeners;if(a!==null)for(var n=0;n<a.length;n++){var l=a[n];e.removeEventListener(l.type,l.attachedListener,dl(l.optionsOrUseCapture))}e.nodeType!==3&&(a=t._observers,a!==null&&a.forEach(function(u){typeof u.rootMargin=="string"?d2(t,u,e):u.unobserve(e)}),e.reactFragments!=null&&e.reactFragments.delete(t))}function ds(e){var t=e.firstChild;for(t&&t.nodeType===10&&(t=t.nextSibling);t;){var a=t;switch(t=t.nextSibling,a.nodeName){case"HTML":case"HEAD":case"BODY":ds(a),yr(a);continue;case"SCRIPT":case"STYLE":continue;case"LINK":if(a.rel.toLowerCase()==="stylesheet")continue}e.removeChild(a)}}function p2(e,t,a,n){for(;e.nodeType===1;){var l=a;if(e.nodeName.toLowerCase()!==t.toLowerCase()){if(!n&&(e.nodeName!=="INPUT"||e.type!=="hidden"))break}else if(n){if(!e[Su])switch(t){case"meta":if(!e.hasAttribute("itemprop"))break;return e;case"link":if(u=e.getAttribute("rel"),u==="stylesheet"&&e.hasAttribute("data-precedence"))break;if(u!==l.rel||e.getAttribute("href")!==(l.href==null||l.href===""?null:l.href)||e.getAttribute("crossorigin")!==(l.crossOrigin==null?null:l.crossOrigin)||e.getAttribute("title")!==(l.title==null?null:l.title))break;return e;case"style":if(e.hasAttribute("data-precedence"))break;return e;case"script":if(u=e.getAttribute("src"),(u!==(l.src==null?null:l.src)||e.getAttribute("type")!==(l.type==null?null:l.type)||e.getAttribute("crossorigin")!==(l.crossOrigin==null?null:l.crossOrigin))&&u&&e.hasAttribute("async")&&!e.hasAttribute("itemprop"))break;return e;default:return e}}else if(t==="input"&&e.type==="hidden"){var u=l.name==null?null:""+l.name;if(l.type==="hidden"&&e.getAttribute("name")===u)return e}else return e;if(e=xt(e.nextSibling),e===null)break}return null}function y2(e,t,a){if(t==="")return null;for(;e.nodeType!==3;)if((e.nodeType!==1||e.nodeName!=="INPUT"||e.type!=="hidden")&&!a||(e=xt(e.nextSibling),e===null))return null;return e}function bg(e,t){for(;e.nodeType!==8;)if((e.nodeType!==1||e.nodeName!=="INPUT"||e.type!=="hidden")&&!t||(e=xt(e.nextSibling),e===null))return null;return e}function ms(e){return e.data==="$?"||e.data==="$~"}function df(e){return e.data==="$!"||e.data==="$?"&&e.ownerDocument.readyState!=="loading"}function b2(e,t){var a=e.ownerDocument;if(e.data==="$~")e._reactRetry=t;else if(e.data!=="$?"||a.readyState!=="loading")t();else{var n=function(){t(),a.removeEventListener("DOMContentLoaded",n)};a.addEventListener("DOMContentLoaded",n),e._reactRetry=n}}function xt(e){for(;e!=null;e=e.nextSibling){var t=e.nodeType;if(t===1||t===3)break;if(t===8){if(t=e.data,t==="$"||t==="$!"||t==="$?"||t==="$~"||t==="&"||t==="F!"||t==="F")break;if(t==="/$"||t==="/&")return null}}return e}var vs=null;function b0(e){e=e.nextSibling;for(var t=0;e;){if(e.nodeType===8){var a=e.data;if(a==="/$"||a==="/&"){if(t===0)return xt(e.nextSibling);t--}else a!=="$"&&a!=="$!"&&a!=="$?"&&a!=="$~"&&a!=="&"||t++}e=e.nextSibling}return null}function x0(e){e=e.previousSibling;for(var t=0;e;){if(e.nodeType===8){var a=e.data;if(a==="$"||a==="$!"||a==="$?"||a==="$~"||a==="&"){if(t===0)return e;t--}else a!=="/$"&&a!=="/&"||t++}e=e.previousSibling}return null}function x2(e,t){function a(){n=!0}if(e.ownerDocument.activeElement===e)return!0;var n=!1;try{e.ownerDocument.addEventListener("focus",a,!0),(e.focus||HTMLElement.prototype.focus).call(e,t)}finally{e.ownerDocument.removeEventListener("focus",a,!0)}return n}function S2(e){v0(function(){v0(function(t){return e(t)})})}function xg(e,t,a){switch(t=du(a),e){case"html":if(e=t.documentElement,!e)throw Error(S(452));return e;case"head":if(e=t.head,!e)throw Error(S(453));return e;case"body":if(e=t.body,!e)throw Error(S(454));return e;default:throw Error(S(451))}}function Sg(e,t,a){for(var n in a){var l=a[n];a.hasOwnProperty(n)&&l!=null&&K(e,t,n,null,Wx,l)}a.dangerouslySetInnerHTML!=null&&(e.textContent=""),e.onclick===Lt&&(e.onclick=null),yr(e)}function ic(e){for(var t=e.attributes;t.length;)e.removeAttributeNode(t[0]);yr(e)}var St=new Map,S0=new Set;function mu(e){if(typeof e.getRootNode=="function"){var t=e.getRootNode();if(t.nodeType===9||t.nodeType===11)return t}return e.nodeType===9?e:e.ownerDocument}var va=G.d;G.d={f:w2,r:E2,D:T2,C:O2,L:z2,m:A2,X:N2,S:M2,M:_2};function w2(){var e=va.f(),t=Dr();return e||t}function E2(e){var t=yl(e);t!==null&&t.tag===5&&t.type==="form"?uh(t):va.r(e)}var wl=typeof document>"u"?null:document;function wg(e,t,a){var n=wl;if(n&&typeof t=="string"&&t){var l=pt(t);l='link[rel="'+e+'"][href="'+l+'"]',typeof a=="string"&&(l+='[crossorigin="'+a+'"]'),S0.has(l)||(S0.add(l),e={rel:e,crossOrigin:a,href:t},n.querySelector(l)===null&&(t=n.createElement("link"),_e(t,"link",e),we(t),n.head.appendChild(t)))}}function T2(e){va.D(e),wg("dns-prefetch",e,null)}function O2(e,t){va.C(e,t),wg("preconnect",e,t)}function z2(e,t,a){va.L(e,t,a);var n=wl;if(n&&e&&t){var l='link[rel="preload"][as="'+pt(t)+'"]';t==="image"&&a&&a.imageSrcSet?(l+='[imagesrcset="'+pt(a.imageSrcSet)+'"]',typeof a.imageSizes=="string"&&(l+='[imagesizes="'+pt(a.imageSizes)+'"]')):l+='[href="'+pt(e)+'"]';var u=l;switch(t){case"style":u=ml(e);break;case"script":u=El(e)}if(!(St.has(u)||(e=$({rel:"preload",href:t==="image"&&a&&a.imageSrcSet?void 0:e,as:t},a),St.set(u,e),n.querySelector(l)!==null||t==="style"&&n.querySelector(Au(u))||t==="script"&&n.querySelector(Mu(u))))){var i=n.createElement("link");_e(i,"link",e),t==="style"&&(i[Zi]=!0,i.onload=i.onerror=function(){$0(i)}),we(i),n.head.appendChild(i)}}}function A2(e,t){va.m(e,t);var a=wl;if(a&&e){var n=t&&typeof t.as=="string"?t.as:"script",l='link[rel="modulepreload"][as="'+pt(n)+'"][href="'+pt(e)+'"]',u=l;switch(n){case"audioworklet":case"paintworklet":case"serviceworker":case"sharedworker":case"worker":case"script":u=El(e)}if(!St.has(u)&&(e=$({rel:"modulepreload",href:e},t),St.set(u,e),a.querySelector(l)===null)){switch(n){case"audioworklet":case"paintworklet":case"serviceworker":case"sharedworker":case"worker":case"script":if(a.querySelector(Mu(u)))return}n=a.createElement("link"),_e(n,"link",e),we(n),a.head.appendChild(n)}}}function M2(e,t,a){va.S(e,t,a);var n=wl;if(n&&e){var l=Jn(n).hoistableStyles,u=ml(e);t=t||"default";var i=l.get(u);if(!i){var r={loading:0,preload:null};if(i=n.querySelector(Au(u)))r.loading=5;else{e=$({rel:"stylesheet",href:e,"data-precedence":t},a),(a=St.get(u))&&mf(e,a);var o=i=n.createElement("link");we(o),_e(o,"link",e),o._p=new Promise(function(c,f){o.onload=c,o.onerror=f}),o.addEventListener("load",function(){r.loading|=1}),o.addEventListener("error",function(){r.loading|=2}),r.loading|=4,ji(i,t,n)}i={type:"stylesheet",instance:i,count:1,state:r},l.set(u,i)}}}function N2(e,t){va.X(e,t);var a=wl;if(a&&e){var n=Jn(a).hoistableScripts,l=El(e),u=n.get(l);u||(u=a.querySelector(Mu(l)),u||(e=$({src:e,async:!0},t),(t=St.get(l))&&vf(e,t),u=a.createElement("script"),we(u),_e(u,"link",e),a.head.appendChild(u)),u={type:"script",instance:u,count:1,state:null},n.set(l,u))}}function _2(e,t){va.M(e,t);var a=wl;if(a&&e){var n=Jn(a).hoistableScripts,l=El(e),u=n.get(l);u||(u=a.querySelector(Mu(l)),u||(e=$({src:e,async:!0,type:"module"},t),(t=St.get(l))&&vf(e,t),u=a.createElement("script"),we(u),_e(u,"link",e),a.head.appendChild(u)),u={type:"script",instance:u,count:1,state:null},n.set(l,u))}}function w0(e,t,a,n){var l=(l=_a.current)?mu(l):null;if(!l)throw Error(S(446));switch(e){case"meta":case"title":return null;case"style":return typeof a.precedence=="string"&&typeof a.href=="string"?(a=ml(a.href),t=Jn(l).hoistableStyles,n=t.get(a),n||(n={type:"style",instance:null,count:0,state:null},t.set(a,n)),n):{type:"void",instance:null,count:0,state:null};case"link":if(a.rel==="stylesheet"&&typeof a.href=="string"&&typeof a.precedence=="string"){e=ml(a.href);var u=Jn(l).hoistableStyles,i=u.get(e);if(i||(l=l.ownerDocument||l,i={type:"stylesheet",instance:null,count:0,state:{loading:0,preload:null}},u.set(e,i),(u=l.querySelector(Au(e)))?u._p||(i.instance=u,i.state.loading=5):(u=St.get(e),u||(u={rel:"preload",as:"style",href:a.href,crossOrigin:a.crossOrigin,integrity:a.integrity,media:a.media,hrefLang:a.hrefLang,referrerPolicy:a.referrerPolicy},St.set(e,u)),C2(l,e,u,i.state))),t&&n===null)throw Error(S(528,""));return i}if(t&&n!==null)throw Error(S(529,""));return null;case"script":return t=a.async,a=a.src,typeof a=="string"&&t&&typeof t!="function"&&typeof t!="symbol"?(a=El(a),t=Jn(l).hoistableScripts,n=t.get(a),n||(n={type:"script",instance:null,count:0,state:null},t.set(a,n)),n):{type:"void",instance:null,count:0,state:null};default:throw Error(S(444,e))}}function ml(e){return'href="'+pt(e)+'"'}function Au(e){return'link[rel="stylesheet"]['+e+"]"}function Eg(e){return $({},e,{"data-precedence":e.precedence,precedence:null})}function C2(e,t,a,n){if(t=e.querySelector('link[rel="preload"][as="style"]['+t+"]")){if(t[Zi]!==!0){n.loading=1;return}}else t=e.createElement("link"),t[Zi]=!0,t.onload=t.onerror=$0.bind(null,t),_e(t,"link",a),we(t),e.head.appendChild(t);n.preload=t,t.addEventListener("load",function(){return n.loading|=1}),t.addEventListener("error",function(){return n.loading|=2})}function El(e){return'[src="'+pt(e)+'"]'}function Mu(e){return"script[async]"+e}function E0(e,t,a){if(t.count++,t.instance===null)switch(t.type){case"style":var n=e.querySelector('style[data-href~="'+pt(a.href)+'"]');if(n)return t.instance=n,we(n),n;var l=$({},a,{"data-href":a.href,"data-precedence":a.precedence,href:null,precedence:null});return n=(e.ownerDocument||e).createElement("style"),we(n),_e(n,"style",l),ji(n,a.precedence,e),t.instance=n;case"stylesheet":l=ml(a.href);var u=e.querySelector(Au(l));if(u)return t.state.loading|=4,t.instance=u,we(u),u;n=Eg(a),(l=St.get(l))&&mf(n,l),u=(e.ownerDocument||e).createElement("link"),we(u);var i=u;return i._p=new Promise(function(r,o){i.onload=r,i.onerror=o}),_e(u,"link",n),t.state.loading|=4,ji(u,a.precedence,e),t.instance=u;case"script":return u=El(a.src),(l=e.querySelector(Mu(u)))?(t.instance=l,we(l),l):(n=a,(l=St.get(u))&&(n=$({},a),vf(n,l)),e=e.ownerDocument||e,l=e.createElement("script"),we(l),_e(l,"link",n),e.head.appendChild(l),t.instance=l);case"void":return null;default:throw Error(S(443,t.type))}else t.type==="stylesheet"&&(t.state.loading&4)===0&&(n=t.instance,t.state.loading|=4,ji(n,a.precedence,e));return t.instance}function ji(e,t,a){for(var n=a.querySelectorAll('link[rel="stylesheet"][data-precedence],style[data-precedence]'),l=n.length?n[n.length-1]:null,u=l,i=0;i<n.length;i++){var r=n[i];if(r.dataset.precedence===t)u=r;else if(u!==l)break}u?u.parentNode.insertBefore(e,u.nextSibling):(t=a.nodeType===9?a.head:a,t.insertBefore(e,t.firstChild))}function mf(e,t){e.crossOrigin==null&&(e.crossOrigin=t.crossOrigin),e.referrerPolicy==null&&(e.referrerPolicy=t.referrerPolicy),e.title==null&&(e.title=t.title)}function vf(e,t){e.crossOrigin==null&&(e.crossOrigin=t.crossOrigin),e.referrerPolicy==null&&(e.referrerPolicy=t.referrerPolicy),e.integrity==null&&(e.integrity=t.integrity)}var qi=null;function T0(e,t,a){if(qi===null){var n=new Map,l=qi=new Map;l.set(a,n)}else l=qi,n=l.get(a),n||(n=new Map,l.set(a,n));if(n.has(e))return n;for(n.set(e,null),a=a.getElementsByTagName(e),l=0;l<a.length;l++){var u=a[l];if(!(u[Su]||u[ze]||e==="link"&&u.getAttribute("rel")==="stylesheet")&&u.namespaceURI!=="http://www.w3.org/2000/svg"){var i=u.getAttribute(t)||"";i=e+i;var r=n.get(i);r?r.push(u):n.set(i,[u])}}return n}function hs(e,t,a){e=e.ownerDocument||e,e.head.insertBefore(a,t==="title"?e.querySelector("head > title"):null)}function D2(e,t,a){if(a===1||t.itemProp!=null)return!1;switch(e){case"meta":case"title":return!0;case"style":if(typeof t.precedence!="string"||typeof t.href!="string"||t.href==="")break;return!0;case"link":if(typeof t.rel!="string"||typeof t.href!="string"||t.href===""||t.onLoad||t.onError)break;return t.rel==="stylesheet"?(e=t.disabled,typeof t.precedence=="string"&&e==null):!0;case"script":if(t.async&&typeof t.async!="function"&&typeof t.async!="symbol"&&!t.onLoad&&!t.onError&&t.src&&typeof t.src=="string")return!0}return!1}function O0(e,t){return e==="img"&&t.src!=null&&t.src!==""&&t.onLoad==null&&t.loading!=="lazy"}function Tg(e){return!(e.type==="stylesheet"&&(e.state.loading&3)===0)}function Og(e){return(e.width||100)*(e.height||100)*(typeof devicePixelRatio=="number"?devicePixelRatio:1)*.25}function z0(e,t){typeof t.decode=="function"&&(e.imgCount++,t.complete||(e.imgBytes+=Og(t),e.suspenseyImages.push(t)),e=U2.bind(e),t.decode().then(e,e))}function k2(e,t,a,n){if(a.type==="stylesheet"&&(typeof n.media!="string"||matchMedia(n.media).matches!==!1)&&(a.state.loading&4)===0){if(a.instance===null){var l=ml(n.href),u=t.querySelector(Au(l));if(u){t=u._p,t!==null&&typeof t=="object"&&typeof t.then=="function"&&(e.count++,e=vu.bind(e),t.then(e,e)),a.state.loading|=4,a.instance=u,we(u);return}u=t.ownerDocument||t,n=Eg(n),(l=St.get(l))&&mf(n,l),u=u.createElement("link"),we(u);var i=u;i._p=new Promise(function(r,o){i.onload=r,i.onerror=o}),_e(u,"link",n),a.instance=u}e.stylesheets===null&&(e.stylesheets=new Map),e.stylesheets.set(a,t),(t=a.state.preload)&&(a.state.loading&3)===0&&(e.count++,a=vu.bind(e),t.addEventListener("load",a),t.addEventListener("error",a))}}var Bi=0;function R2(e,t){return e.stylesheets&&e.count===0&&Li(e,e.stylesheets),0<e.count||0<e.imgCount?function(a){var n=setTimeout(function(){if(e.stylesheets&&Li(e,e.stylesheets),e.unsuspend){var u=e.unsuspend;e.unsuspend=null,u()}},6e4+t);0<e.imgBytes&&Bi===0&&(Bi=62500*Ix());var l=setTimeout(function(){if(e.waitingForImages=!1,e.count===0&&(e.stylesheets&&Li(e,e.stylesheets),e.unsuspend)){var u=e.unsuspend;e.unsuspend=null,u()}},(e.imgBytes>Bi?50:800)+t);return e.unsuspend=a,function(){e.unsuspend=null,clearTimeout(n),clearTimeout(l)}}:null}function zg(e){if(e.count===0&&(e.imgCount===0||!e.waitingForImages)){if(e.stylesheets)Li(e,e.stylesheets);else if(e.unsuspend){var t=e.unsuspend;e.unsuspend=null,t()}}}function vu(){this.count--,zg(this)}function U2(){this.imgCount--,zg(this)}var hr=null;function Li(e,t){e.stylesheets=null,e.unsuspend!==null&&(e.count++,hr=new Map,t.forEach(H2,e),hr=null,vu.call(e))}function H2(e,t){if(!(t.state.loading&4)){var a=hr.get(e);if(a)var n=a.get(null);else{a=new Map,hr.set(e,a);for(var l=e.querySelectorAll("link[data-precedence],style[data-precedence]"),u=0;u<l.length;u++){var i=l[u];(i.nodeName==="LINK"||i.getAttribute("media")!=="not all")&&(a.set(i.dataset.precedence,i),n=i)}n&&a.set(null,n)}l=t.instance,i=l.getAttribute("data-precedence"),u=a.get(i)||n,u===n&&a.set(null,l),a.set(i,l),this.count++,n=vu.bind(this),l.addEventListener("load",n),l.addEventListener("error",n),u?u.parentNode.insertBefore(l,u.nextSibling):(e=e.nodeType===9?e.head:e,e.insertBefore(l,e.firstChild)),t.state.loading|=4}}var vl={$$typeof:Bt,Provider:null,Consumer:null,_currentValue:nn,_currentValue2:nn,_threadCount:0};function j2(e,t,a,n,l,u,i,r,o){this.tag=1,this.containerInfo=e,this.pingCache=this.current=this.pendingChildren=null,this.timeoutHandle=-1,this.callbackNode=this.next=this.pendingContext=this.context=this.cancelPendingCommit=null,this.callbackPriority=0,this.expirationTimes=Ro(-1),this.entangledLanes=this.shellSuspendCounter=this.errorRecoveryDisabledLanes=this.expiredLanes=this.warmLanes=this.pingedLanes=this.suspendedLanes=this.pendingLanes=0,this.entanglements=Ro(0),this.hiddenUpdates=Ro(null),this.identifierPrefix=n,this.onUncaughtError=l,this.onCaughtError=u,this.onRecoverableError=i,this.pooledCache=null,this.pooledCacheLanes=0,this.formState=o,this.transitionTypes=null,this.incompleteTransitions=new Map}function Ag(e,t,a,n,l,u,i,r,o,c,f,h){return e=new j2(e,t,a,i,o,c,f,h,r),t=1,u===!0&&(t|=24),u=Ke(3,null,null,t),e.current=u,u.stateNode=e,t=ks(),t.refCount++,e.pooledCache=t,t.refCount++,u.memoizedState={element:n,isDehydrated:a,cache:t},Hs(u),e}function Mg(e){return e?(e=Xn,e):Xn}function Ng(e,t,a,n,l,u){l=Mg(l),n.context===null?n.context=l:n.pendingContext=l,n=Da(t),n.payload={element:a},u=u===void 0?null:u,u!==null&&(n.callback=u),a=ka(e,n,t),a!==null&&(Je(a,e,t),Zl(a,e,t))}function A0(e,t){if(e=e.memoizedState,e!==null&&e.dehydrated!==null){var a=e.retryLane;e.retryLane=a!==0&&a<t?a:t}}function hf(e,t){A0(e,t),(e=e.alternate)&&A0(e,t)}function _g(e){if(e.tag===13||e.tag===31){var t=xn(e,67108864);t!==null&&Je(t,e,67108864),hf(e,67108864)}}function M0(e){if(e.tag===13||e.tag===31){var t=rt();t=Ss(t);var a=xn(e,t);a!==null&&Je(a,e,t),hf(e,t)}}var hl=!0;function q2(e,t,a,n){var l=N.T;N.T=null;var u=G.p;try{G.p=2,gf(e,t,a,n)}finally{G.p=u,N.T=l}}function B2(e,t,a,n){var l=N.T;N.T=null;var u=G.p;try{G.p=8,gf(e,t,a,n)}finally{G.p=u,N.T=l}}function gf(e,t,a,n){if(hl){var l=gs(n);if(l===null)nc(e,t,n,gr,a),N0(e,n);else if(Y2(l,e,t,a,n))n.stopPropagation();else if(N0(e,n),t&4&&-1<L2.indexOf(e)){for(;l!==null;){var u=yl(l);if(u!==null)switch(u.tag){case 3:if(u=u.stateNode,u.current.memoizedState.isDehydrated){var i=Ia(u.pendingLanes);if(i!==0){var r=u;for(r.pendingLanes|=2,r.entangledLanes|=2;i;){var o=1<<31-it(i);r.entanglements[1]|=o,i&=~o}Kt(u),(Y&6)===0&&(sr=lt()+500,zu(0,!1))}}break;case 31:case 13:r=xn(u,2),r!==null&&Je(r,u,2),Dr(),hf(u,2)}if(u=gs(n),u===null&&nc(e,t,n,gr,a),u===l)break;l=u}l!==null&&n.stopPropagation()}else nc(e,t,n,null,a)}}function gs(e){return e=Ts(e),pf(e)}var gr=null;function pf(e){if(gr=null,e=tn(e),e!==null){var t=pu(e);if(t===null)e=null;else{var a=t.tag;if(a===13){if(e=U0(t),e!==null)return e;e=null}else if(a===31){if(e=H0(t),e!==null)return e;e=null}else if(a===3){if(t.stateNode.current.memoizedState.isDehydrated)return t.tag===3?t.stateNode.containerInfo:null;e=null}else t!==e&&(e=null)}}return gr=e,null}function Cg(e){switch(e){case"beforetoggle":case"cancel":case"click":case"close":case"contextmenu":case"copy":case"cut":case"auxclick":case"dblclick":case"dragend":case"dragstart":case"drop":case"focusin":case"focusout":case"input":case"invalid":case"keydown":case"keypress":case"keyup":case"mousedown":case"mouseup":case"paste":case"pause":case"play":case"pointercancel":case"pointerdown":case"pointerup":case"ratechange":case"reset":case"seeked":case"submit":case"toggle":case"touchcancel":case"touchend":case"touchstart":case"volumechange":case"change":case"selectionchange":case"textInput":case"compositionstart":case"compositionend":case"compositionupdate":case"beforeblur":case"afterblur":case"beforeinput":case"blur":case"fullscreenchange":case"fullscreenerror":case"focus":case"hashchange":case"popstate":case"select":case"selectstart":return 2;case"drag":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"mousemove":case"mouseout":case"mouseover":case"pointermove":case"pointerout":case"pointerover":case"resize":case"scroll":case"touchmove":case"wheel":case"mouseenter":case"mouseleave":case"pointerenter":case"pointerleave":return 8;case"message":switch(e1()){case G0:return 2;case V0:return 8;case Qi:case t1:return 32;case X0:return 268435456;default:return 32}default:return 32}}var ps=!1,ja=null,qa=null,Ba=null,hu=new Map,gu=new Map,Ea=[],L2="mousedown mouseup touchcancel touchend touchstart auxclick dblclick pointercancel pointerdown pointerup dragend dragstart drop compositionend compositionstart keydown keypress keyup input textInput copy cut paste click change contextmenu reset".split(" ");function N0(e,t){switch(e){case"focusin":case"focusout":ja=null;break;case"dragenter":case"dragleave":qa=null;break;case"mouseover":case"mouseout":Ba=null;break;case"pointerover":case"pointerout":hu.delete(t.pointerId);break;case"gotpointercapture":case"lostpointercapture":gu.delete(t.pointerId)}}function Ul(e,t,a,n,l,u){return e===null||e.nativeEvent!==u?(e={blockedOn:t,domEventName:a,eventSystemFlags:n,nativeEvent:u,targetContainers:[l]},t!==null&&(t=yl(t),t!==null&&_g(t)),e):(e.eventSystemFlags|=n,t=e.targetContainers,l!==null&&t.indexOf(l)===-1&&t.push(l),e)}function Y2(e,t,a,n,l){switch(t){case"focusin":return ja=Ul(ja,e,t,a,n,l),!0;case"dragenter":return qa=Ul(qa,e,t,a,n,l),!0;case"mouseover":return Ba=Ul(Ba,e,t,a,n,l),!0;case"pointerover":var u=l.pointerId;return hu.set(u,Ul(hu.get(u)||null,e,t,a,n,l)),!0;case"gotpointercapture":return u=l.pointerId,gu.set(u,Ul(gu.get(u)||null,e,t,a,n,l)),!0}return!1}function Dg(e){var t=tn(e.target);if(t!==null){var a=pu(t);if(a!==null){if(t=a.tag,t===13){if(t=U0(a),t!==null){e.blockedOn=t,tm(e.priority,function(){M0(a)});return}}else if(t===31){if(t=H0(a),t!==null){e.blockedOn=t,tm(e.priority,function(){M0(a)});return}}else if(t===3&&a.stateNode.current.memoizedState.isDehydrated){e.blockedOn=a.tag===3?a.stateNode.containerInfo:null;return}}}e.blockedOn=null}function Yi(e){if(e.blockedOn!==null)return!1;for(var t=e.targetContainers;0<t.length;){var a=gs(e.nativeEvent);if(a===null){a=e.nativeEvent;var n=new a.constructor(a.type,a);xc=n,a.target.dispatchEvent(n),xc=null}else return t=yl(a),t!==null&&_g(t),e.blockedOn=a,!1;t.shift()}return!0}function _0(e,t,a){Yi(e)&&a.delete(t)}function G2(){ps=!1,ja!==null&&Yi(ja)&&(ja=null),qa!==null&&Yi(qa)&&(qa=null),Ba!==null&&Yi(Ba)&&(Ba=null),hu.forEach(_0),gu.forEach(_0)}function Si(e,t){e.blockedOn===t&&(e.blockedOn=null,ps||(ps=!0,be.unstable_scheduleCallback(be.unstable_NormalPriority,G2)))}var wi=null;function C0(e){wi!==e&&(wi=e,be.unstable_scheduleCallback(be.unstable_NormalPriority,function(){wi===e&&(wi=null);for(var t=0;t<e.length;t+=3){var a=e[t],n=e[t+1],l=e[t+2];if(typeof n!="function"){if(pf(n||a)===null)continue;break}var u=yl(a);u!==null&&(e.splice(t,3),t-=3,Hc(u,{pending:!0,data:l,method:a.method,action:n},n,l))}}))}function gl(e){function t(o){return Si(o,e)}ja!==null&&Si(ja,e),qa!==null&&Si(qa,e),Ba!==null&&Si(Ba,e),hu.forEach(t),gu.forEach(t);for(var a=0;a<Ea.length;a++){var n=Ea[a];n.blockedOn===e&&(n.blockedOn=null)}for(;0<Ea.length&&(a=Ea[0],a.blockedOn===null);)Dg(a),a.blockedOn===null&&Ea.shift();if(a=(e.ownerDocument||e).$$reactFormReplay,a!=null)for(n=0;n<a.length;n+=3){var l=a[n],u=a[n+1],i=l[We]||null;if(typeof u=="function")i||C0(a);else if(i){var r=null;if(u&&u.hasAttribute("formAction")){if(l=u,i=u[We]||null)r=i.formAction;else if(pf(l)!==null)continue}else r=i.action;typeof r=="function"?a[n+1]=r:(a.splice(n,3),n-=3),C0(a)}}}function kg(){function e(u){u.canIntercept&&u.info==="react-transition"&&u.intercept({handler:function(){return new Promise(function(i){return l=i})},focusReset:"manual",scroll:"manual"})}function t(){l!==null&&(l(),l=null),n||setTimeout(a,20)}function a(){if(!n&&!navigation.transition){var u=navigation.currentEntry;u&&u.url!=null&&navigation.navigate(u.url,{state:u.getState(),info:"react-transition",history:"replace"})}}if(typeof navigation=="object"){var n=!1,l=null;return navigation.addEventListener("navigate",e),navigation.addEventListener("navigatesuccess",t),navigation.addEventListener("navigateerror",t),setTimeout(a,100),function(){n=!0,navigation.removeEventListener("navigate",e),navigation.removeEventListener("navigatesuccess",t),navigation.removeEventListener("navigateerror",t),l!==null&&(l(),l=null)}}}function yf(e){this._internalRoot=e}Ur.prototype.render=yf.prototype.render=function(e){var t=this._internalRoot;if(t===null)throw Error(S(409));var a=t.current,n=rt();Ng(a,n,e,t,null,null)};Ur.prototype.unmount=yf.prototype.unmount=function(){var e=this._internalRoot;if(e!==null){this._internalRoot=null;var t=e.containerInfo;Ng(e.current,2,null,e,null,null),Dr(),t[pl]=null}};function Ur(e){this._internalRoot=e}Ur.prototype.unstable_scheduleHydration=function(e){if(e){var t=W0();e={blockedOn:null,target:e,priority:t};for(var a=0;a<Ea.length&&t!==0&&t<Ea[a].priority;a++);Ea.splice(a,0,e),a===0&&Dg(e)}};var D0=k0.version;if(D0!=="19.3.1")throw Error(S(527,D0,"19.3.1"));G.findDOMNode=function(e){var t=e._reactInternals;if(t===void 0)throw typeof e.render=="function"?Error(S(188)):(e=Object.keys(e).join(","),Error(S(268,e)));return e=Vb(t),e=e!==null?j0(e):null,e=e===null?null:e.stateNode,e};var V2={bundleType:0,version:"19.3.1",rendererPackageName:"react-dom",currentDispatcherRef:N,reconcilerVersion:"19.3.1"};if(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__<"u"&&(Hl=__REACT_DEVTOOLS_GLOBAL_HOOK__,!Hl.isDisabled&&Hl.supportsFiber))try{yu=Hl.inject(V2),ut=Hl}catch{}var Hl;Hr.createRoot=function(e,t){if(!R0(e))throw Error(S(299));var a=!1,n="",l=mh,u=vh,i=hh;return t!=null&&(t.unstable_strictMode===!0&&(a=!0),t.identifierPrefix!==void 0&&(n=t.identifierPrefix),t.onUncaughtError!==void 0&&(l=t.onUncaughtError),t.onCaughtError!==void 0&&(u=t.onCaughtError),t.onRecoverableError!==void 0&&(i=t.onRecoverableError)),t=Ag(e,1,!1,null,null,a,n,null,l,u,i,kg),e[pl]=t.current,cf(e),new yf(t)};Hr.hydrateRoot=function(e,t,a){if(!R0(e))throw Error(S(299));var n=!1,l="",u=mh,i=vh,r=hh,o=null;return a!=null&&(a.unstable_strictMode===!0&&(n=!0),a.identifierPrefix!==void 0&&(l=a.identifierPrefix),a.onUncaughtError!==void 0&&(u=a.onUncaughtError),a.onCaughtError!==void 0&&(i=a.onCaughtError),a.onRecoverableError!==void 0&&(r=a.onRecoverableError),a.formState!==void 0&&(o=a.formState)),t=Ag(e,1,!0,t,a??null,n,l,o,u,i,r,kg),t.context=Mg(null),a=t.current,n=rt(),n=Ss(n),l=Da(n),l.callback=null,ka(a,l,n),a=n,t.current.lanes=a,xu(t,a),Kt(t),e[pl]=t.current,cf(e),new Ur(t)};Hr.version="19.3.1"});var jg=Dt((Yw,Hg)=>{"use strict";function Ug(){if(!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__>"u"||typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE!="function"))try{__REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(Ug)}catch(e){console.error(e)}}Ug(),Hg.exports=Rg()});function wp(e){if(_f.has(e))return _f.get(e);let t;for(let n=e;n&&!t;n=n.defaultView?.frameElement?.ownerDocument)t=n.head?.querySelector('meta[property="csp-nonce"]');let a=t?t.nonce||t.getAttribute("nonce")||"":null;return _f.set(e,a),a}function uS(e,t,a){if(!e.head)return;let n=e.defaultView;wp(e)===""&&n&&"adoptedStyleSheets"in e?rS(e,n,t,a):iS(e,t,a)}function iS(e,t,a){let n=e.getElementById(t);if(n){if(Cf.get(n)===a)return;n.textContent!==a&&(n.textContent=a),Cf.set(n,a);return}let l=e.createElement("style");l.id=t;let u=wp(e);u&&(l.nonce=u),l.textContent=a,Cf.set(l,a);let i=e.head.querySelectorAll(':scope > style[id^="ui-sdk-"]');i.length?i[i.length-1].after(l):e.head.prepend(l)}function rS(e,t,a,n){let l=Sp().get(e);l||Sp().set(e,l=new Map);let u=l.get(a);u||l.set(a,u={sheet:new t.CSSStyleSheet,css:""}),u.css!==n&&(u.sheet.replaceSync(n),u.css=n),e.adoptedStyleSheets.includes(u.sheet)||(e.adoptedStyleSheets=[...e.adoptedStyleSheets,u.sheet])}function Ep(e){uS(e,"ui-sdk-hidden",oS)}var Sp,_f,Cf,oS,Tp=vo(()=>{Sp=()=>globalThis[Symbol.for("ui-sdk.styles@1")]??=new WeakMap,_f=new WeakMap;Cf=new WeakMap;oS='@layer ui-sdk { :where([data-slot][hidden]:not([hidden="until-found"])) { display: none !important } }'});function Op(e,t,a,n){return e.addEventListener(t,a,n),()=>e.removeEventListener(t,a,n)}function zp(e){let t="nativeEvent"in e?e.nativeEvent:e;return t.isComposing===!0||t.keyCode===229}var Ap=vo(()=>{});function Qf(e){return!!e&&LS&&getComputedStyle(e).direction==="rtl"}var LS,iy=vo(()=>{LS=typeof window<"u"&&typeof document<"u"});var Ny=Dt(io=>{"use strict";/**
 * @license React
 * react-jsx-runtime.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var aw=Symbol.for("react.transitional.element"),nw=Symbol.for("react.fragment");function My(e,t,a){var n=null;if(a!==void 0&&(n=""+a),t.key!==void 0&&(n=""+t.key),"key"in t){a={};for(var l in t)l!=="key"&&(a[l]=t[l])}else a=t;return t=a.ref,{$$typeof:aw,type:e,key:n,ref:t!==void 0?t:null,props:a}}io.Fragment=nw;io.jsx=My;io.jsxs=My});var st=Dt((K3,_y)=>{"use strict";_y.exports=Ny()});var zl=ge(It()),db=ge(jg());var qg=(e,t)=>e==="horizontal"||e==="vertical"?e:t;function Bg(e,t,a){if(t==="both")return bf(e,a)??(e==="Home"?"first":e==="End"?"last":void 0);let n=t==="vertical"?"ArrowDown":a?"ArrowLeft":"ArrowRight",l=t==="vertical"?"ArrowUp":a?"ArrowRight":"ArrowLeft";if(e===n)return 1;if(e===l)return-1;if(e==="Home")return"first";if(e==="End")return"last"}function bf(e,t){if(e==="ArrowDown"||e===(t?"ArrowLeft":"ArrowRight"))return 1;if(e==="ArrowUp"||e===(t?"ArrowRight":"ArrowLeft"))return-1}function Lg(e,t=null){let a=null,n=null,l=null;for(let u=0;u<e.length;u++){let i=e[u];if(i.focusable){if(t!==null&&i.key===t)return t;a===null&&(a=i.key),i.disabled||(n===null&&(n=i.key),l===null&&i.preferred&&(l=i.key))}}return l??n??a}function jr(e,t,a,n){if(t==="first")return 0;if(t==="last")return a-1;let l=e+t;return n?(l%a+a)%a:Math.max(0,Math.min(a-1,l))}var X2=4,Gg=(e,t)=>!!(e.compareDocumentPosition(t)&X2),xf=(e,t)=>Gg(e,t)?-1:1,Q2=16,Yg=32;function Sf(e){let t=e.length;if(t<=1)return e;let a=e[0].el.parentNode;if(a){let l=!0,u=!0;for(let i=1;i<t;i++){let r=e[i].el;if(r.parentNode!==a){l=!1;break}u&&e[i-1].el.nextElementSibling!==r&&(u=!1)}if(l){if(u)return e;if("firstElementChild"in a){let i=new Map;for(let c=0;c<t;c++)i.set(e[c].el,e[c]);let r=[],o=t*Yg;for(let c=a.firstElementChild;c&&o--;c=c.nextElementSibling){let f=i.get(c);if(f&&r.push(f)===t)return r}}}}let n=t<Q2?null:a;for(;n;){let l=!0;for(let u=0;u<t;u++)if(!n.contains(e[u].el)){l=!1;break}if(l)break;n=n.parentNode}if(n){let l=new Map;for(let o=0;o<t;o++)l.set(e[o].el,e[o]);let u=[],i=e[0].el.ownerDocument.createTreeWalker(n,1),r=t*Yg;for(let o=n;o&&r--;o=i.nextNode()){let c=l.get(o);if(c&&u.push(c)===t)return u}}return e.sort((l,u)=>xf(l.el,u.el))}function Vg(){let e=new Map,t,a=[],n=!1,l,u=new Set,i=f=>e.get(f.key)===f;function r(f,h){l??=new MutationObserver(()=>t=void 0);let s=h[h.length-1]?.el;for(let{el:m}of f)for(let p=m.parentNode;p&&!u.has(p)&&(u.add(p),l.observe(p,{childList:!0}),!p.contains(s));p=p.parentNode);}function o(){let f=[];for(let s of e.values())s.el.isConnected&&f.push(s);let h=Sf(f);return h.length<e.size?h:(typeof MutationObserver<"u"&&(l?.disconnect(),u.clear(),r(h,h)),t=h)}function c(f){let h=a.filter(i);if(h.some(m=>!m.el.isConnected))return;let s=f.filter(i);if(!(h.length*Math.log2(s.length+2)>s.length)){for(let m of h){let p=0,x=s.length;for(;p<x;){let y=p+x>>1;Gg(s[y].el,m.el)?p=y+1:x=y}s.splice(p,0,m)}return l&&r(h,s),s}}return{list(){return l?.takeRecords().length&&(t=void 0),t&&(a.length||n)&&(t=c(t)),a=[],n=!1,t??o()},add(f){return t&&e.has(f.key)&&(n=!0),e.set(f.key,f),t&&a.push(f),()=>{i(f)&&(e.delete(f.key),n=!0,e.size||(l?.disconnect(),u.clear(),t=void 0))}},get:f=>e.get(f),size:()=>e.size}}var Xg=e=>e.isTrusted;function Qg(e){let t=e.ownerDocument;return t.defaultView?t:globalThis.document??t}function Zg(e,t){setTimeout(()=>{e.defaultPrevented||t()})}var Z2=new Set;function Kg(e){for(let t=e;t;t=t.parentElement)if(Z2.has(t))return!0;return!1}function Jg(e,t){return e!==void 0&&t===void 0}var Tf=new WeakMap;function Nu(e){return e?Tf.get(e)?.internals:void 0}var wf=new Map;function Ig(e){if(typeof document>"u")return"";if(!wf.has(e)){let t=e==="select"?document.createElement("select"):Object.assign(document.createElement("input"),{type:e});t.name="message",t.required=!0,wf.set(e,t.validationMessage)}return wf.get(e)}var K2=new Set(["text","search","url","tel","email","password","date","month","week","time","datetime-local","number"]),J2=new WeakSet;var F2=e=>Array.from(e.getRootNode().querySelectorAll("button, input[type=submit], input[type=image]")).find(t=>t.form===e&&(t.type==="submit"||t.type==="image")),W2=e=>e.filter(t=>t instanceof HTMLInputElement&&K2.has(t.type));function Pg(e){if(!e)return;let t=F2(e);if(t){t.disabled||t.click();return}W2(Array.from(e.elements)).filter(a=>!J2.has(a)).length<=1&&e.requestSubmit()}function ep(e,t=["input","change"]){!e||Kg(e)||queueMicrotask(()=>{e.isConnected&&(t.includes("input")&&e.dispatchEvent(new Event("input",{bubbles:!0,composed:!0})),t.includes("change")&&e.dispatchEvent(new Event("change",{bubbles:!0})))})}var tp="position:absolute;width:1px;height:1px;margin:-1px;padding:0;border:0;overflow:hidden;clip-path:inset(50%);white-space:nowrap;opacity:0;pointer-events:none",Ef=new WeakMap;function $2(e,t){let a=Qg(e),n=Ef.get(a);if(!n){let u=new Set,i=r=>{for(let o of u)r.target===o.input.form&&Zg(r,o.run)};a.addEventListener("reset",i,!0),n={entries:u,listen:i},Ef.set(a,n)}let l={input:e,run:t};return n.entries.add(l),()=>{n.entries.delete(l),n.entries.size||(a.removeEventListener("reset",n.listen,!0),Ef.delete(a))}}function I2(e,t){let a=$2(e,()=>{t.reset(),t.write()}),n=()=>t.focus();e.addEventListener("focus",n);let l=P2(e,t.disabled);return()=>{a(),e.removeEventListener("focus",n),l()}}var Fg=new WeakMap;function P2(e,t){let a,n,l=!0,u=()=>{let r=null,o=!1;for(let c=e.parentElement;c;c=c.parentElement)c instanceof HTMLFieldSetElement&&(r=c,!o&&c.disabled&&(c.querySelector(":scope > legend")?.contains(e)||(o=!0)));if(r&&typeof MutationObserver<"u"){n??=new MutationObserver(u),n.disconnect();for(let c=e.parentElement;c&&(n.observe(c,{childList:!0,attributeFilter:["disabled"]}),c!==r);c=c.parentElement);}else n?.disconnect();o!==a&&t(a=o)},i=()=>{l&&(u(),Fg.set(e,u))};return e.isConnected?i():queueMicrotask(i),()=>{l=!1,n?.disconnect(),Fg.delete(e)}}var Jt=e=>e.disabled||e.formDisabled;function ap(e,t){let a=()=>{let u=t.checked();e.checked!==u&&(e.checked=u);let i=t.indeterminate?.()??!1;e.indeterminate!==i&&(e.indeterminate=i)};a();let n=[t.subscribe(a),I2(e,{...t,write:a})],l=u=>{let i=t.control?.();!i||Wg(i)||(u.preventDefault(),t.focus(),t.activate?.(u))};return e.addEventListener("click",l),n.push(()=>e.removeEventListener("click",l)),queueMicrotask(()=>{let u=t.control?.();u&&!Wg(u)&&n.push(zf(u,()=>Of(e)))}),()=>n.forEach(u=>u())}function np(e,t){let a=Tf.get(e);return a?a.bind(e,a.internals,t):()=>{}}var eS=globalThis[Symbol.for("ui-sdk.label-ids@1")]??={count:0};function Wg(e){return e instanceof HTMLButtonElement||e instanceof HTMLInputElement||e instanceof HTMLSelectElement||e instanceof HTMLTextAreaElement||e instanceof HTMLMeterElement||e instanceof HTMLOutputElement||e instanceof HTMLProgressElement||Tf.has(e)}function lp(e,t=e){return Nu(e)?zf(t,()=>Of(e),e):()=>{}}var $g='fieldset, [data-slot="field-set"]';function up(e){return zf(e,()=>{let t=Nu(e)?Of(e):[],a=e.parentElement?.closest($g);return t.length||!a||e instanceof HTMLFieldSetElement?t:[...a.querySelectorAll(':scope > legend, [data-slot="field-legend"]')].filter(n=>n.closest($g)===a&&!n.contains(e))})}function Of(e){let t=[],a=e.closest("label");return a?.control===e&&t.push(a),e.id&&e.getRootNode().querySelectorAll(`label[for="${CSS.escape(e.id)}"]`).forEach(l=>{l!==a&&l.control===e&&t.push(l)}),t.sort(xf)}function zf(e,t,a=e){let n,l=()=>{let u=e.getAttribute("aria-labelledby");if(u!==null&&u!==n)return;if(e.hasAttribute("aria-label")){n!==void 0&&e.removeAttribute("aria-labelledby"),n=void 0;return}let i=t();for(let o of i)o.id||(o.id=`ui-sdk-native-label-${++eS.count}`);let r=i.map(o=>o.id).join(" ");if(!r){n!==void 0&&e.removeAttribute("aria-labelledby"),n=void 0;return}n=r,u!==r&&e.setAttribute("aria-labelledby",r)};return queueMicrotask(l),a.addEventListener("focusin",l),()=>a.removeEventListener("focusin",l)}var X=!1;function ip(e,t){return e}var rp=()=>!1;var Cu=new WeakMap,Ka,qr=!1,op=0;function sp(e){op++;try{e()}finally{op--}}function fp(e){let t=Ka,a={starts:[]};Ka=a;let n;try{n=e()}finally{Ka=t}return Cu.set(n,a),t?t.starts.push(()=>(_u(n),()=>Du(n))):!qr&&typeof document<"u"&&_u(n),n}function Af(e){let t=qr;qr=!0;try{return e()}finally{qr=t}}function Br(e){Ka?Ka.starts.push(e):X&&void 0}function dp(e,t){let a=Ka,n={starts:[]};Ka=n;try{t()}finally{Ka=a}let l=Cu.get(e);if(l){l.starts.push(...n.starts);for(let u of l.stops?n.starts:[]){let i=u();i&&l.stops.push(i)}}}function _u(e){let t=Cu.get(e);if(!t||t.stops)return;let a=t.stops=[];for(let n of t.starts){let l=n();l&&a.push(l)}}function Du(e){let t=Cu.get(e),a=t?.stops;a&&(t.stops=void 0,a.forEach(n=>n()))}function mp(e){Du(e),Cu.delete(e)}var tS=Symbol.for("ui-sdk.controller.attach"),aS=Symbol.for("ui-sdk.controller.detach");function vp(e,t){e?.[tS]?.(t)}function hp(e,t){e?.[aS]?.(t)}function gp(e,t){let a=e.options().controller,n=!1;Br(()=>(n=!0,vp(a,t),()=>{n=!1,hp(a,t)})),e.onOptions(({controller:l})=>{l!==a&&(hp(a,t),a=l,n&&vp(l,t))})}function pp(e,t){if(e==null)return"";if(t)return t(e);if(typeof e=="string")return e;if(typeof e=="object"){let a=e.value??e.id;if(a!=null&&typeof a!="object")return String(a)}return String(e)}var Lr=new WeakMap;function nS(e,t){let a=Lr.get(e);a||Lr.set(e,a=[]),a.push(t)}function yp(e,t,a){nS(e.store,{from:"options",keys:t,derive:a})}function bp(e,t,a,n){let l=Lr.get(e);if(!l)return a;let u=a??{},i=!a,r=!!a;for(let o=0;o<l.length;o++){let c=l[o];if(!a&&c.from==="state")continue;let f=r?{...n,...u}:n,h=c.from==="state"?e.view(f,()=>c.derive(f)):c.derive(u,n,t);if(!(!h&&c.from==="options")){i||(u={...u},i=!0);for(let s=0;s<c.keys.length;s++){let m=c.keys[s];h&&m in h?(u[m]=h[m],r=!0):c.from==="state"&&(u[m]=f[m],r=!0)}}}return r?u:void 0}var xp=e=>Lr.has(e);var lS=new Set(["image-load","image-error","imperative","item-removed","unmount","reset","restore","timeout","resize","page-hide"]),Ja;function Mf(e,t){if(Ja==="agent")return Ja;if(lS.has(e))return"programmatic";if(t){let a=t();return a==="programmatic"&&Ja?Ja:a}return Ja??"programmatic"}function ku(e,t){let a=Ja;Ja=e;try{return t()}finally{Ja=a}}function Nf(e,t,a=!0){if(!a)return{...e,source:t};let n=!1;return{...e,source:t,cancel:()=>{n=!0},get canceled(){return n}}}var Yr=new Set,Ru=!1;function Gr(e){Yr.add(e),Ru||(Ru=!0,queueMicrotask(Uu))}function Uu(){Ru=!1;try{for(let e of Yr)Yr.delete(e),e()}finally{Yr.size&&!Ru&&(Ru=!0,queueMicrotask(Uu))}}Tp();Ap();var Vr=new WeakSet;function $e(e,t){return Object.is(e,t)?!0:!Array.isArray(e)||!Array.isArray(t)||e.length!==t.length||Vr.has(e)||Vr.has(t)?!1:e.every((a,n)=>Object.is(a,t[n]))}var Mp=e=>{if(typeof e!="object"||e===null)return!1;let t=Object.getPrototypeOf(e);return t===Object.prototype||t===null};function Xr(e,t){return Df(e,t,void 0)}function Df(e,t,a){if(Object.is(e,t))return!0;let n=Array.isArray(e)&&Array.isArray(t);if(!n&&!(Mp(e)&&Mp(t)))return!1;if(a){for(let u=0;u<a.length;u+=2)if(a[u]===e&&a[u+1]===t)return!0}let l=a??[];l.push(e,t);try{if(n){let o=e,c=t;if(o.length!==c.length||Vr.has(o)||Vr.has(c))return!1;for(let f=0;f<o.length;f++)if(!Df(o[f],c[f],l))return!1;return!0}let u=e,i=t,r=Object.keys(u);if(r.length!==Object.keys(i).length)return!1;for(let o of r)if(!(o in i)||!Df(u[o],i[o],l))return!1;return!0}finally{l.length-=2}}function Np(e,t){let a=e,n,l,u=!1,i,r=new Set,o=new Map,c,f={state:e,renders:0,writes:0,touch:()=>m([],a,!1,!1),skipping:o},h={get(){return i??s()},set(p,x=!1){if(n&&!x&&!u){let g=s();if(g!==a){let b={...g};for(let w in p)delete b[w];h.set(b,!0)}}let y;for(let g in p)$e(a[g],p[g])||(y??=[]).push(g);if(!y)return;let v=a;a={...a,...p},f.state=a;let d=t.length>0;if(d){for(let g=0;g<y.length;g++)if(!t.includes(y[g])){d=!1;break}}m(y,v,d,x)},subscribe(p){return r.add(p),()=>{r.delete(p)}},setFanout(p){c=p},follow(p){n=p},view(p,x){let y=i;i=p;try{return x()}finally{i=y}}};function s(){if(!n||u)return a;u=!0;let p;try{p=n(a)}finally{u=!1}if(!p)return a;if(l?.state===a&&l.over===p)return l.result;let x=a;for(let y in p)if(!$e(a[y],p[y])){x={...a,...p};break}return l={state:a,over:p,result:x},x}function m(p,x,y,v){y||f.renders++,v||f.writes++;for(let d of r)d(y,v,p);for(let[d,g]of o){let b=!p.length;if(!b){for(let w=0;w<p.length;w++)if(!Object.hasOwn(d,p[w])){b=!0;break}}if(b)for(let w of g)w(y,v,p)}c?.(p,x,y,v)}return wn.set(h,f),h}var wn=new WeakMap;function Qr(e,t,a){return cS(wn.get(e).skipping,t,a)}function cS(e,t,a){let n=e.get(t);return n||e.set(t,n=new Set),n.add(a),()=>{n.delete(a),!n.size&&e.get(t)===n&&e.delete(t)}}var Hu=e=>wn.get(e).state;var Zr=e=>wn.get(e).renders,_p=(e,t)=>{wn.set(e,wn.get(t))},Cp=e=>wn.get(e).touch();var Kr=e=>typeof e=="object"&&e!==null&&!Array.isArray(e),Dp=new WeakMap;function sS(e){let t=Dp.get(e);if(t)return t;let a={selectors:new Map,selecting:new Map};return Dp.set(e,a),e.setFanout((n,l,u,i)=>{let r=e.get(),o=n,c,f=h=>{let s=c?.get(String(h));if(typeof s=="function")s(u,i,o);else if(s)for(let m of s)m(u,i,o)};for(let h=0;h<n.length;h++){let s=n[h],m=a.selecting.get(s);if(!m)continue;c=a.selectors.get(s);let p=l[s];for(let[x,{naming:y}]of m)if(x(p,r[s],f)===!0)for(let v of y)v(u,i,o)}}),a}function fS(e){return typeof e=="string"?`s${e.length}:${e}`:typeof e=="number"?`n:${e}`:typeof e=="boolean"?e?"t":"f":e===null?"0":e===void 0?"u":`o:${String(e)}`}function Rp(e){let t=Object.entries(e).filter(([,i])=>Kr(i)||typeof i=="function"||i.length>0),a=(i,r)=>Kr(i)?i.values(r):typeof i=="function"?i(r):i,n=i=>{let r=e[i];return Kr(r)?r.moved:kf},l=i=>{let r=`${i.length}:`;for(let o=0;o<i.length;o++)o&&(r+=","),r+=fS(i[o]);return r},u=t.length?t.every(([,i])=>Array.isArray(i))?t.map(([i,r])=>`${String(i)}=${l(r)}`).join("|"):void 0:"";return{reading(i,r,o){let c=Object.hasOwn(e,o)?e[o]:void 0;return c===void 0||Kr(c)?void 0:typeof c=="function"?c(Ft(i,r)):c},selection(i,r){if(u!==void 0)return u;let o=Ft(i,r),c="";for(let f=0;f<t.length;f++){let[h,s]=t[f];f&&(c+="|"),c+=`${String(h)}=${l(a(s,o))}`}return c},subscribe(i,r,o){let{store:c}=i,f=Qr(c,e,r);if(!t.length)return f;let h=sS(c),s=Ft(i,o),m=[];for(let x=0;x<t.length;x++){let[y,v]=t[x],d=a(v,s),g=n(y);m.push([y,d,g]);for(let b=0;b<d.length;b++)dS(h,y,d[b],r,g);g!==kf&&Up(h,y,g,r)}let p=!0;return()=>{if(p){p=!1,f();for(let x=0;x<m.length;x++){let[y,v,d]=m[x];for(let g=0;g<v.length;g++)mS(h,y,v[g],r,d);d!==kf&&Hp(h,y,d,r)}}}}}}function dS(e,t,a,n,l){Up(e,t,l);let u=e.selectors.get(t);u||e.selectors.set(t,u=new Map);let i=String(a),r=u.get(i);r?typeof r=="function"?r!==n&&u.set(i,new Set([r,n])):r.add(n):u.set(i,n)}function mS(e,t,a,n,l){let u=e.selectors.get(t),i=String(a),r=u?.get(i);r===n?u.delete(i):typeof r=="object"&&(r.delete(n),r.size||u.delete(i)),u&&!u.size&&e.selectors.delete(t),Hp(e,t,l)}function Up({selecting:e},t,a,n){let l=e.get(t);l||e.set(t,l=new Map);let u=l.get(a);u||l.set(a,u={held:0,naming:new Set}),u.held++,n&&u.naming.add(n)}function Hp({selecting:e},t,a,n){let l=e.get(t),u=l?.get(a);!l||!u||(n&&u.naming.delete(n),!--u.held&&(l.delete(a),l.size||e.delete(t)))}function kf(e,t,a){if(e==null?e=kp(t,e):t==null&&(t=kp(e,t)),Rf(e)&&Rf(t)){for(let u in e)(!Object.hasOwn(t,u)||!Object.is(e[u],t[u]))&&a(u);for(let u in t)Object.hasOwn(e,u)||a(u);return}if(!Array.isArray(e)||!Array.isArray(t)){a(e),a(t);return}let n=0,l=0;for(;n<e.length&&e[n]===t[n];)n++;for(;l<e.length-n&&l<t.length-n&&e[e.length-1-l]===t[t.length-1-l];)l++;for(let u=n;u<e.length-l;u++)a(e[u]);for(let u=n;u<t.length-l;u++)a(t[u])}var Rf=e=>!!e&&Object.getPrototypeOf(e)===Object.prototype,vS=[],hS={},kp=(e,t)=>Array.isArray(e)?vS:Rf(e)?hS:t;var gS=Object.freeze({}),y4=Object.freeze({}),pS=Object.freeze({}),Uf=Symbol(),Ol=e=>e.owner,Wt=e=>Ol(e).slots[e.slot],Yp=class{slot;key;mapKey;id;store;props;el=void 0;owner;leases=0;constructor(e,t,a,n,l,u,i){this.slot=e,this.key=t,this.mapKey=a,this.id=n,this.store=l,this.props=u,this.owner=i}get api(){return this.owner.api}},yS=class{id;key;props;[Uf];constructor(e,t){this.id=e.id,this.key=e.key,this.props=t,this[Uf]=e}get api(){return Qp(this[Uf])}},bS=class{el;id;key;props;store;#e;constructor(e,t){this.el=e.el,this.id=e.id,this.key=e.key,this.props=t,this.store=e.store,this.#e=e}get api(){return Qp(this.#e)}};function Ft(e,t){let a=e;if(a.owner.sleeping)return new yS(a,t);let n=a.view;if(n&&n.props===t&&n.api===e.api)return n;let l={id:e.id,key:e.key,props:t,api:e.api};return t===e.props&&(a.view=l),l}var jp=(e,t=e.props)=>Ol(e).sleeping?new bS(e,t):{el:e.el,id:e.id,key:e.key,props:t,store:e.store,api:e.api};function Gp(e){e.dropped&&!e.owner.parts.has(e.mapKey)&&(Fr(e),e.dropped=!1),e.leases++;let t=!0;return()=>{if(!t||(t=!1,--e.leases))return;let{owner:a}=e;a.released?a.released.push(e):(a.released=[e],queueMicrotask(()=>Xp(a)))}}function Vp(e){let{owner:t}=e;t.released?t.released.push(e):(t.released=[e],queueMicrotask(()=>Xp(t)))}function Xp(e){let t=e.released;if(t){e.released=void 0;for(let a=0;a<t.length;a++){let n=t[a];if(!n.leases&&e.parts.get(n.mapKey)===n){e.parts.delete(n.mapKey);let l=e.keyed.get(n.slot);l===n?e.keyed.delete(n.slot):l instanceof Map&&l.get(n.key)===n&&l.delete(n.key),n.dropped=!0}}}}function Hf(e){let{parts:t}=e;if(e.unordered){e.unordered=!1;let a=0,n=!0;for(let l of t.values()){if(l.rank<a){n=!1;break}a=l.rank}if(!n){let l=[...t.values()].sort((u,i)=>u.rank-i.rank);t.clear();for(let u of l)t.set(u.mapKey,u)}}return t}function Fr(e){let{owner:t}=e,{parts:a,keyed:n}=t;e.rank=++t.rank,a.set(e.mapKey,e);let l=n.get(e.slot);if(!l)n.set(e.slot,e);else if(l instanceof Map)l.set(e.key,e);else if(l.key===e.key)n.set(e.slot,e);else{let u=new Map;u.set(l.key,l),u.set(e.key,e),n.set(e.slot,u)}}function Bu(e,t=e.props,a=e.store.get()){let n=Ol(e),l=n.slots[e.slot],u=l.role,i=l.attrs||typeof u=="function"||X&&l.live?Ft(e,t):void 0,r=l.attrs?.(a,i),o=typeof u=="function"?u(a,i):u;if(X&&(e.slot,n.label,e.id,l.live?.read(a,i),void 0),r){let s=qu.get(l);s===void 0?qu.set(l,("hidden"in r?Vf:0)|("id"in r?ju:0)):!(s&ju)&&"id"in r&&qu.set(l,s|ju)}let c=t.id;e.made=c===void 0||r?.id!==c?r?.id??null:void 0;let f=n.slotNames[e.slot]??(n.slotNames[e.slot]=e.slot==="root"?n.name:`${n.name}-${e.slot}`),h=u===void 0?{"data-slot":f,...r}:{"data-slot":f,role:o,...r};return u!==void 0&&(h.role=o),TS(e,h)}var xS=new Set(["aria-label","aria-labelledby","aria-description","title","autocomplete","autocapitalize","autocorrect","spellcheck","inputmode","enterkeyhint"]);function jf(e,t){let a;for(let n in e)e[n]!==void 0&&xS.has(n)&&t(n)&&((a??={...e})[n]=void 0);return a??e}var qf=e=>typeof e=="string"&&e.split(/\s+/).every(t=>t.startsWith("ui-sdk-"));function Wr(e,t=e.props,a=e.store.get()){let n=Wt(e).state;return n?n(a,Ft(e,t)):gS}function $r(e,t=e.props,a=e.store.get()){let n=Wt(e).present;return n?n(a,Ft(e,t)):!0}var Bf=e=>Wt(e).direct?.names,Lf=(e,t=e.props)=>Wt(e).selects?.selection(e,t)??"";var SS={};function Yf(e,t,a=e.props){let n=Wt(e).selects,l=Gp(e),u=n?n.subscribe(e,t,a):Qr(e.store,SS,t);return()=>{l(),u()}}function Ir(e){let t=e,a=Wt(e);if(t.handlersFor===a&&t.handlers)return t.handlers;let{on:n,press:l}=a;if(!n&&typeof l!="function")return t.handlersFor=a,t.handlers=pS;let u={};for(let i in n){let r=n[i];u[i]=o=>{o.defaultPrevented||_S(o)||r(o,jp(e))}}return typeof l=="function"&&!u.click&&(u.click=i=>{i.defaultPrevented||(t.owner.sleeping?.wake(),l(jp(e),i))}),t.handlersFor=a,t.handlers=u}function Pr(e,t){e.props!==t&&(e.props=t,Gf(e))}function Gf(e){e.propsListeners?.forEach(t=>t())}function Qp(e){return Ol(e).sleeping?.wake(),e.api}function Zp(e,t){let a=e.propsListeners??=new Set;return a.add(t),()=>{a.delete(t)}}var Vf=1,ju=2,qu=new WeakMap,qp=new WeakMap;function wS(e){let t=qp.get(e);return t||(t=new Set(e),qp.set(e,t)),t}function ES(e){let t=Wt(e),a=qu.get(t);if(a===void 0){let n=t.attrs?.(e.store.get(),Ft(e,e.props));a=n?("hidden"in n?Vf:0)|("id"in n?ju:0):0,qu.set(t,a)}return a}function Kp(e,t,a={by:"core"}){let n=e,{owner:l}=n,u=e.el?n:l.parts.get(n.mapKey);u?!e.el&&u===n&&n.rank!==l.rank&&(n.rank=++l.rank,l.unordered=!0):Fr(n);let i=Wt(e);if(X){Jp(e,e.el,t);let{focus:s}=i;typeof s=="function"&&s(e.store.get(),Ft(e,e.props)),e.slot,l.label,e.id}let r={};e.el=t,n.binding=r;let o=[Gp(n)],c=ES(e);if(c&Vf&&Ep(t.ownerDocument),(a.by==="core"||a.attaches!=="all")&&(i.on||typeof i.press=="function")){let s=a.by==="framework"&&a.attaches!=="all"?wS(a.attaches):void 0,m=a.by==="core";if(s){for(let p in i.on)if(!s.has(p)){m=!0;break}!m&&typeof i.press=="function"&&!s.has("click")&&(m=!0)}if(m){let p=Ir(e);for(let x in p)(!s||!s.has(x))&&o.push(Op(t,x,p[x]))}}i.live&&o.push(i.live.attach(e,t)),a.by==="framework"&&i.direct&&o.push(i.direct.attach(e,t));let f=i.asleep?.(t,e);f&&o.push(f);let{sleeping:h}=l;if(h&&i.bind){let s=()=>{let m=i.bind?.(t,e);m&&o.push(m)};h.binds.add(s),o.push(()=>h.binds.delete(s))}else if(i.bind){let s=i.bind(t,e);s&&o.push(s)}return c&ju&&typeof MutationObserver<"u"&&o.push(zS(n,t)),()=>{for(let s=0;s<o.length;s++)o[s]();n.binding===r&&(e.el=n.binding=void 0,n.own!==void 0&&Jr(n))}}function Jp(e,t,a){!e.key||!t||t===a||queueMicrotask(()=>{if(e.el!==a||!t.isConnected||!a.isConnected)return;let{parts:n,label:l}=Ol(e);for(let u of n.values())if(u.el===t)return;`${e.slot}${e.key}`,e.id})}function eo(e,t){let a=e;if(a.ref)return a.ref;let n=null,l=()=>{};return a.ref=u=>{u!==n&&(X&&u&&Jp(e,n,u),l(),n=u,l=u?Kp(e,u,t):()=>{})}}var Bp=["aria-activedescendant","aria-controls","aria-describedby","aria-details","aria-errormessage","aria-flowto","aria-labelledby","aria-owns","for","headers"],Fp=e=>Wt(e).attrs?.(e.store.get(),Ft(e,{...e.props,id:void 0})).id;function TS(e,t){let{owner:a}=e;if(!a.named?.size||!Bp.some(u=>t[u]))return t;let n=OS(a,e.store);if(!n.size)return t;let l={...t};for(let u of Bp){let i=l[u];i&&(l[u]=i.split(" ").map(r=>n.get(r)??r).join(" "))}return l}function OS(e,t){let a=Zr(t);if(e.aliases?.version===a)return e.aliases.map;let n=new Map;for(let l of e.named){let u=Fp(l);u!==void 0&&u!==l.own&&n.set(u,l.own)}return e.aliases={version:a,map:n},n}function zS(e,t){let a=Wp(t);(e.own!==void 0||a&&a!==e.made)&&Jr(e);let n=En.get(t);n?n instanceof Set?n.add(e):n!==e&&En.set(t,new Set([n,e])):(En.set(t,e),MS().observe(t,AS)),Lp++;let l=!0;return()=>{if(!l)return;l=!1;let u=En.get(t);u===e?En.delete(t):u instanceof Set&&(u.delete(e),u.size||En.delete(t)),!--Lp&&Tl&&(Tl.disconnect(),Tl=void 0)}}var AS={attributeFilter:["id"]},En=new WeakMap,Tl,Lp=0;function MS(){return Tl||(Tl=new MutationObserver(e=>{for(let{target:t}of e){let a=En.get(t);if(a instanceof Set)for(let n of a)Jr(n);else a&&Jr(a)}})),Tl}function Jr(e){let{owner:t}=e;t.unread||(t.unread=new Set,Gr(()=>NS(t,e.store))),t.unread.add(e)}function NS(e,t){let a=e.unread;e.unread=void 0;let n=e.renamed===!0;e.renamed=void 0;for(let l of a)n=$p(l,l.el&&Wp(l.el))||n;n&&Cp(t)}function Wp(e){let t=e.id;return t&&typeof t=="object"?e.getAttribute("id"):t}function to(e,t){e.el||typeof t!="string"||!Wt(e).attrs||$p(e,t)&&(Ol(e).renamed=!0)}function $p(e,t){let a=Fp(e),n=t&&t!==a?t:void 0;if(n===e.own)return!1;let{owner:l}=e;return e.own=n,l.named??=new Set,n===void 0?l.named.delete(e):l.named.add(e),l.aliases=void 0,a!==void 0}function _S(e){return(e.type==="keydown"||e.type==="keyup")&&(typeof e.key!="string"||zp(e))}var Yu={},Lu=new Set,CS=new WeakMap;function Ip(e,t,a,n){Br(()=>{let l,u,i;if(Yu.add)l=Yu.add(e,t,a,n);else if(typeof document<"u"&&(Lu.add(u=new WeakRef(e)),i={parts:t,definition:a,options:n},CS.set(e,i),Lu.size%1e3===0))for(let r of Lu)r.deref()||Lu.delete(r);return()=>{(l??i?.unwatch)?.(),l=void 0,i&&(i.unwatch=void 0),u&&(Lu.delete(u),u=void 0)}})}function ty(e){let t=e.slots(o=>o),a=Object.values(t).some(o=>Object.values(o.props??{}).some(c=>(typeof c=="object"?c.kind:c)==="key")),n=e.name,l=e.label??n,u={};for(let o in t)u[o]=o==="root"?n:`${n}-${o}`;X&&void 0;let i=o=>{let c=o,f=o.id,h=e.state(c),s=e.sync?.(c),m=s?{...h,...s}:h,p=Np(m,e.live??RS),x,y,v=X?{component:l,id:f}:void 0,d=X?(e.controlled??["open","value","checked"]).filter(z=>z in p.get()):Pp,g=X&&e.options&&"form"in e.options?d.filter(z=>z==="value"||z==="checked"):Pp;X&&void 0;let b=X?ip(t,v):t,w;function A(z){w?.has(z)||(w||(w=new Set,T.slots=Object.create(b)),w.add(z),Object.assign(T.slots,z.slots),Q(),z.extend?.(I))}let T={name:n,label:l,slots:b,slotNames:u,parts:new Map,keyed:new Map,rank:0},{parts:O}=T;function H(z={}){return z.id??(z.value==null?"":String(z.value))}let _;function E(z,j={},ce=!1){let de=H(j),Ge=T.keyed.get(z),Te=Ge instanceof Map?Ge.get(de):Ge?.key===de?Ge:void 0;if(Te){if(ce)return Te}else{let Ve=`${z}:${de}`;Te=T.sleeping?new Yp(z,de,Ve,f,p,j,T):{slot:z,key:de,mapKey:Ve,id:f,api:I,store:p,props:j,el:void 0,owner:T,leases:0},Fr(Te),ce&&Vp(Te)}return Te.props=j,Gf(Te),Te}function M(z,j){if(j===void 0){for(let de of Hf(T).values())if(de.slot===z&&de.el?.isConnected)return de.el;return}let ce=O.get(`${z}:${j}`)?.el;return ce?.isConnected?ce:void 0}let ue={id:f,label:l,store:p,options:()=>c,onOptions:z=>{(y??=[]).push(z)},onDestroy:z=>{(x??=[]).push(z)},parts:()=>Hf(T).values(),element:M,props:(z,j="")=>{let ce=_?.[z];return ce&&H(ce)===j?ce:O.get(`${z}:${j}`)?.props}},I;function fe(){if(I=e.api(ue),a){let z=I.internal??={};z.keyOf??=j=>pp(j)}if(T.api=I,gp(ue,I),X)for(let z of e.agent?.actions??[])typeof I[z]!="function"&&(`${z}`,void 0)}let $t=!1;function Q(){let{sleeping:z}=T;if(!(!z||$t)){$t=!0,dp(ha,fe),T.sleeping=void 0;for(let j of[...z.binds])j()}}e.asleep?.(c)?T.sleeping={wake:Q,binds:new Set}:fe();let Ue=!1,He=!1,ft=!1,Tt=(z,j)=>bp(p,z,e.sync?.(z),j),ha={types:void 0,name:n,id:f,get:p.get,subscribe:p.subscribe,get api(){return Q(),I},part:E,use:A,preview(z){let j=Tt({...z,id:f},p.get()),ce=p.get();for(let de in j)if(!$e(ce[de],j[de]))return{...ce,...j}},get derives(){return xp(p)},view(z,j,ce){let de=_;_=ce;try{return p.view(z,j)}finally{_=de}},setOptions(z){let j=Hu(p),ce=z.id===f?z:{...z,id:f},de=X&&He?Tt(ce,j):void 0;c=ce,X&&void 0,T.sleeping&&!e.asleep(c)&&Q();let Ge=Tt(c,j);if(X&&de){let Ve=kS(de,Ge,j);Ve.length&&({...v},void 0)}let Te;Ue=!0;try{if(y)for(let mb of y)Te=mb(c,Ge)??Te;let Ve=Hu(p)===j?Ge:Tt(c,Hu(p));Ve&&ku(Te,()=>p.set(Ve,!0))}finally{Ue=!1}},startState:z=>e.state({...z,id:f}),follow(z){He=!0;let j,ce,de=(Ge=Hu(p),Te)=>{if(Te)return Tt({...Te,id:f},Ge);if(ft)return ce;let Ve=z();return(j?.options!==Ve||j.state!==Ge)&&(j={options:Ve,state:Ge},ce=Tt({...Ve,id:f},Ge)),ce};return p.follow(de),X&&p.subscribe((Ge,Te,Ve)=>{Ue&&!Te&&!rp()&&({...v,keys:[...Ve]},void 0)}),de},destroy(){ft||(ft=!0,mp(ha),x&&sp(()=>{for(let z=0;z<x.length;z++)x[z]()}),X&&({...v},void 0))}};return _p(ha,p),Ip(ha,O,e,ue.options),X&&({...v},void 0),ha},r=o=>fp(()=>i(o));return Object.defineProperty(r,"name",{value:n}),Object.assign(r,{options:e.options,slots:t})}function kS(e,t,a){let n=e,l=t??{},u=a;return[...new Set([...Object.keys(n),...Object.keys(l)])].filter(r=>!$e(r in n?n[r]:u[r],r in l?l[r]:u[r]))}var RS=[],Pp=[],ey=new WeakMap;function ao(e){let t=ey.get(e);if(!t){let{options:a,slots:n={}}=e;t={options:{debug:"boolean",...a},slots:Object.fromEntries(Object.entries(n).map(([l,u])=>[l,u.props??{}]))},ey.set(e,t)}return t}var Fa=e=>Zr(e);var US=e=>e.transform!=="none"||e.translate!=="none"||e.scale!=="none"||e.rotate!=="none";function HS(e,t){for(let a=e;a&&a!==t;){if(a!==e&&(a.scrollLeft||a.scrollTop)||US(getComputedStyle(a)))return!0;a=a.parentElement}return!1}function jS(e,t){let a={x:e.offsetLeft+t.clientLeft,y:e.offsetTop+t.clientTop};if(t===e.ownerDocument.body||HS(e,t))return a;let n=e.getBoundingClientRect(),l=t.getBoundingClientRect(),u=Xf(t),i=(n.left-l.left)*u.width/l.width+t.scrollLeft,r=(n.top-l.top)*u.height/l.height+t.scrollTop;return{x:Math.abs(i-a.x)<1?i:a.x,y:Math.abs(r-a.y)<1?r:a.y}}function ay(e){let t=0,a=0;for(let n=e;n;n=n.offsetParent){let l=n.offsetParent;if(!l){t+=n.offsetLeft,a+=n.offsetTop;continue}let u=jS(n,l);t+=u.x,a+=u.y}return{x:t,y:a}}function Xf(e){let t=getComputedStyle(e),a=(...i)=>i.reduce((r,o)=>r+(parseFloat(t.getPropertyValue(o))||0),0),n=t.boxSizing!=="border-box",l=parseFloat(t.width)+(n?a("padding-left","padding-right","border-left-width","border-right-width"):0),u=parseFloat(t.height)+(n?a("padding-top","padding-bottom","border-top-width","border-bottom-width"):0);return{width:Number.isFinite(l)?l:e.offsetWidth,height:Number.isFinite(u)?u:e.offsetHeight}}function qS(e){let t=getComputedStyle(e),a=Xf(e),n=(u,i)=>(parseFloat(t.getPropertyValue(u))||0)+(parseFloat(t.getPropertyValue(i))||0),l=(u,i,r,o)=>{let c=u-i;return Math.abs(c-o)<1?c:c-Math.max(0,r-o-Math.round(i))};return{width:e.scrollWidth>e.clientWidth?e.scrollWidth:l(a.width,n("border-left-width","border-right-width"),e.offsetWidth,e.clientWidth),height:e.scrollHeight>e.clientHeight?e.scrollHeight:l(a.height,n("border-top-width","border-bottom-width"),e.offsetHeight,e.clientHeight)}}function ny(e,t){let a=ay(e),n=ay(t),l=a.x-n.x-t.clientLeft,u=a.y-n.y-t.clientTop,{width:i,height:r}=Xf(e),o=qS(t);return{left:l,top:u,width:i,height:r,right:o.width-(l+i),bottom:o.height-(u+r)}}function BS(e){let t,a,n=r=>{r!==t&&(t=r,e.onChange())},l=r=>{if(r.pointerType==="touch"||!e.enabled())return;let o=e.itemOf(r.target);o&&!o.matches('[disabled], [aria-disabled="true"]')&&n(o)},u=()=>n(void 0),i=()=>{a?.removeEventListener("pointerover",l),a?.removeEventListener("pointerleave",u),a=void 0};return{hovered:()=>e.enabled()&&t&&a?.contains(t)?t:void 0,listen(){let r=e.list()??void 0;r!==a&&(i(),t=void 0,r?.addEventListener("pointerover",l),r?.addEventListener("pointerleave",u),a=r)},stop:i}}function ly(e){let t=()=>{let f=e.list();if(f?.checkVisibility?.()===!1)return;let h=a.hovered()??e.active();e.write(h&&f?ny(h,f):void 0)},a=BS({list:e.list,itemOf:f=>{let h=f.closest(e.itemSelector);return h&&e.list()?.contains(h)?h:void 0},enabled:e.followHover,onChange:t}),n=typeof ResizeObserver>"u"?void 0:new ResizeObserver(t),l=new Set,u=()=>{let f=e.list(),h=new Set(f?[f,...f.querySelectorAll(e.itemSelector)]:[]);for(let s of l)h.has(s)||(l.delete(s),n?.unobserve(s));for(let s of h)l.has(s)||(l.add(s),n?.observe(s));a.listen(),t()},i=e.subscribe(u),r=typeof MutationObserver>"u"?void 0:new MutationObserver(t),o=e.list(),c=o&&(o.ownerDocument.documentElement??globalThis.document?.documentElement);return c&&r?.observe(c,{attributeFilter:["dir"],subtree:!0}),queueMicrotask(u),()=>{i(),n?.disconnect(),r?.disconnect(),a.stop()}}function uy(e,t,a){if(!e||!t)return"none";let[n,l]=a==="vertical"?[e.top,t.top]:[e.left,t.left];return l===n?"none":a==="vertical"?l>n?"down":"up":l>n?"right":"left"}iy();var ry=new WeakMap;function YS(){let e;return(t,a)=>(e===void 0&&a&&(e=t),e===t)}function oy(e,t){let{store:a}=e,n=t.key,l=t.remember??!0,u=Vg(),i=YS(),r=null,o=!1,c=E=>{o=!0,a.set({[n]:E}),o=!1},f=null,h=null,s=()=>t.orientation?.()??"vertical",m=E=>t.disabled?.(E)??!1,p=E=>t.focusable?.(E)??!0,x=E=>t.preferred?.(E)??!1;function y(E=x){let M=u.list();if(!M.length||f&&!M.some(({part:fe})=>fe.key===f.key&&p(fe)))return;let ue=M.map(({part:fe})=>({key:fe.key,disabled:m(fe),focusable:p(fe),preferred:E(fe)})),I=l?r:M.find(({el:fe})=>fe===h)?.part.key??null;return Lg(ue,I)}function v(){let E=y();E!==void 0&&c(E)}let d=!1,g=!1;function b(E){g||=E,!d&&(d=!0,Gr(()=>{d=!1,v(),T(),g&&t.onItemsChange?.(),g=!1}))}function w(E,M){let ue=f={key:E,from:M},I=r;l&&(r=E),c(E),setTimeout(()=>{T(),f===ue&&(f=null,r===E&&(r=I),b(!1))})}let A=E=>(E.focus(),E.ownerDocument.activeElement===E);function T(){if(!f)return;let E=u.list().find(({part:I})=>I.key===f.key);if(!E||!p(E.part))return;let M=E.el.ownerDocument.activeElement;(!(M===f.from||M===null||M===E.el.ownerDocument.body)||A(E.el))&&(f=null)}let O=a.get()[n];e.onDestroy(a.subscribe(()=>{let E=O;O=a.get()[n],O===null&&E!==null&&!o&&(r=null),O===E&&u.size()&&b(!1)}));function H(){return u.list().filter(({part:E})=>p(E)).map(({part:E,el:M})=>({key:E.key,props:E.props,el:M}))}let _={bind(E,M){let ue=u.add({key:M.key,el:E,part:M});if(f?.left&&f.from===E){let Q=f.key;f.key=M.key,r===Q&&(r=M.key),a.get()[n]===Q&&c(M.key),E.ownerDocument.activeElement===E&&(h=E)}let I=()=>{h=E,l&&_.remember(M.key)},fe=()=>{h===E&&(h=null,l||b(!1))};E.addEventListener("focus",I),E.addEventListener("blur",fe),ry.set(E,()=>{let Q=y()??a.get()[n];return u.list().find(Ue=>Ue.part.key===Q)?.el});let $t;if(t.disabled||t.preferred){let Q=m(M),Ue=x(M);$t=Zp(M,()=>{let He=m(M),ft=x(M);He===Q&&ft===Ue||(Q=He,Ue=ft,b(!1))})}return b(!0),()=>{$t?.(),E.removeEventListener("focus",I),E.removeEventListener("blur",fe),ry.delete(E);let Q=E.ownerDocument,Ue=!!Q&&(Q.activeElement===E||h===E&&Q.activeElement===Q.body);if(h===E&&(h=null),ue(),Ue&&!f&&a.get()[n]===M.key){let He=f={key:M.key,from:E,left:!0};setTimeout(()=>{f===He&&(f=null,b(!1))})}b(!0)}},tabIndex(E,M){let ue=E[n]??null;if(ue!==null)return ue===M.key?"0":"-1";let I=t.claims?t.claims(E,M):!m(M)&&p(M);return i(M.key,I)?"0":"-1"},keydown(E,M){if(E.defaultPrevented||E.altKey)return;if(!t.move){if(E.ctrlKey||E.metaKey)return;let Q=E.key,Ue=s(),He;if(Q==="Home"?He="first":Q==="End"?He="last":Q==="ArrowDown"?Ue!=="horizontal"&&(He=1):Q==="ArrowUp"?Ue!=="horizontal"&&(He=-1):(Q==="ArrowLeft"||Q==="ArrowRight")&&Ue!=="vertical"&&(He=Bg(Q,Ue,Qf(M))),He===void 0)return;let ft=t.focusable?H():u.list(),Tt=-1;for(let j=0;j<ft.length;j++)if(ft[j].el===M){Tt=j;break}if(Tt===-1)return;let ha=ft[Tt],z=ft[jr(Tt,He,ft.length,t.loop?.()??!1)];return z?(E.preventDefault(),z!==ha&&!A(z.el)&&w(z.key,M),{key:z.key,from:ha.key,shift:E.shiftKey}):void 0}let ue=H(),I=ue.find(Q=>Q.el===M);if(!I)return;let fe=t.move(E,{from:I,items:ue,rtl:Qf(M)});if(fe===void 0)return;E.preventDefault();let $t=ue.find(Q=>Q.key===fe);return(!$t||$t!==I&&!A($t.el))&&w(fe,M),{key:fe,from:I.key,shift:E.shiftKey}},items:H,focus(E){if(E!==void 0){let ue=u.list().find(({part:I})=>I.key===E);if(ue&&p(ue.part)&&A(ue.el))return;w(E,typeof document>"u"?null:document.activeElement);return}let M=u.list();(M.find(ue=>ue.key===O)??M[0])?.el.focus()},remember(E){l&&(r=E,c(E))},check:v,stopFor:E=>u.list().some(({part:M})=>E(M))?y(E):void 0};return _}var Jf="pointer",Zf=!1,cy=!1;var Ff=!1,Gu="mouse",Kf=!1,GS=()=>Kf=!1,no=null,VS=()=>no=null;function dy(e){e.key!=="Enter"&&e.key!==" "||(no=e.target,setTimeout(VS))}function XS(e){dy(e),Ff=!1;let t=e.metaKey||e.ctrlKey||e.altKey||/^(Meta|Control|Alt|Shift)$/.test(e.key);(e.key==="Tab"||!t)&&(Jf="keyboard")}function sy(e){if(Jf="pointer",Ff=!1,!("pointerType"in e)){Kf||(Gu="touch");return}Kf=!0,setTimeout(GS);let t=e.pointerType;Gu=hy(e)?"virtual":t==="touch"||t==="pen"?t:"mouse"}function my(){Zf||typeof document>"u"||(Zf=!0,document.addEventListener("keydown",XS,!0),document.addEventListener("keyup",dy,!0),document.addEventListener("pointerdown",sy,!0),document.addEventListener("touchstart",sy,{capture:!0,passive:!0}),window.addEventListener("blur",e=>{e.target===window&&(Ff=!0)}))}function vy(){Zf||cy||(cy=!0,queueMicrotask(my))}function hy(e){return e.type==="pointermove"?!1:e.width===0&&e.height===0&&e.pressure===0?!0:e.pointerType==="mouse"&&e.width===1&&e.height===1&&e.pressure===0&&e.detail===0}function QS(e){return e.detail>0?Gu:!!no&&no.contains(e.target)?"keyboard":"virtual"}var fy=()=>Jf==="keyboard"?"keyboard":Gu;function gy(e){if(my(),!e)return fy();if(!Xg(e))return"programmatic";if(e.type.startsWith("key"))return"keyboard";if(e.type.startsWith("touch"))return"touch";if(e.type==="click")return QS(e);let t=e.pointerType;return t==="mouse"||t==="touch"||t==="pen"?hy(e)?"virtual":t:"button"in e?Gu:fy()}var ZS=e=>`${e[0].toUpperCase()}${e.slice(1)}`,py=(e,t)=>`on${ZS(e)}${t}`;function KS(e,t,a,n,l){X&&e.options().debug&&console.debug(`[ui-sdk] ${e.label}#${e.id} ${t}: ${String(a)} (${n}, ${l})`)}function yy(e,t){let{store:a,options:n}=e,l=new Map,u=new Map,i=new Map;return e.onOptions((r,o)=>{if(X&&void 0,!o)return;let c;for(let[f,h]of l)f in o&&($e(o[f],h.value)&&(c=h.source),l.delete(f));return c}),X&&e.onDestroy(()=>void 0),(r,o,c)=>{if(i.has(r)&&$e(i.get(r),o))return!1;let f=(u.get(r)??0)+1;u.set(r,f);let h=a.get()[r];if($e(h,o))return!1;let{reason:s,event:m}=c,p=Nf(c,c.source??t(s,m));X&&(e.label,e.id,void 0),KS(e,r,o,s,p.source);let x=n(),y=x[r]!==void 0,v=i.has(r),d=i.get(r);i.set(r,o);try{ku(p.source,()=>{let g=py(r,"Change"),b=x[g];if(typeof b=="function"){let A=X&&!!m?.defaultPrevented;b(o,p),X&&(e.label,e.id,void 0)}let w=u.get(r)!==f;!p.canceled&&!y&&!w&&a.set({[r]:o})})}finally{v?i.set(r,d):i.delete(r)}return X&&(e.label,e.id,p.source,p.canceled,void 0),p.canceled?(Yu.cancel?.(e.id,r,p.source),!1):(Yu.change?.(e.id,r,o,p,h),y&&(l.set(r,{value:o,source:p.source}),X&&(e.label,e.id,p.source,void 0)),!0)}}var JS=(e,t)=>Mf(e,t&&(()=>gy(t)));function FS(){return vy(),JS}function by(e,t=FS()){return yy(e,t)}function Wf(e,t){let a=[...e.parts()].filter(n=>n.slot===t&&!!n.el?.isConnected);return Sf(a).map(({el:n,key:l,props:u})=>({el:n,key:l,props:u}))}function xy(e,t={}){let a=e.value!==void 0?e.value:e.defaultValue??null;return{value:a,initial:a,disabled:!!e.disabled,readOnly:!!e.readOnly,required:!!e.required,name:e.name,form:e.form,formDisabled:!1,stop:null,exiting:[],...t}}function Sy(e){return{disabled:!!e.disabled,readOnly:!!e.readOnly,required:!!e.required,name:e.name,form:e.form,...e.defaultValue===void 0?{}:{initial:e.defaultValue},...e.value===void 0?{}:{value:e.value}}}var $f=e=>e instanceof HTMLButtonElement;function WS(e,t={group:"group",item:"root"}){let{id:a,store:n,options:l,element:u,props:i}=e,r=by(e),o=!1,c=y=>!y.props?.disabled&&!Jt(n.get()),f=oy(e,{slot:t.item,key:"stop",remember:!1,disabled:y=>!c(y),focusable:c,preferred:y=>n.get().value===y.key,claims:(y,v)=>(y.value??v.key)===v.key,move(y,{from:v,items:d,rtl:g}){if(y.shiftKey)return;let b=bf(y.key,g);if(b!==void 0)return d[jr(d.indexOf(v),b,d.length,l().loop??!0)].key}}),h=(y,v,d)=>[...d.filter(g=>g!==v),...y!==null&&m(y)&&!d.includes(y)?[y]:[]];yp(e,["exiting","stop"],(y,v)=>{if(!("value"in y)||y.value===v.value)return;let d=y.value??null,g=f.stopFor(b=>b.key===d);return{exiting:h(v.value,d,v.exiting),...g!==void 0&&{stop:g}}});let s=n.get().value;n.subscribe(()=>{let{value:y,exiting:v}=n.get();if(y===s)return;let d=s;s=y,o=!0,n.set({exiting:h(d,y,v)}),f.check()});let m=y=>!!u("indicator",y)?.isConnected,p=()=>{let y=u(t.group);if(Nu(y))return y;let{value:v}=n.get();return v===null?void 0:u("input",v)},x={id:a,getValue:()=>n.get().value,isChanged:()=>o,setValue(y,{reason:v="imperative",event:d}={}){let g={reason:v,event:d},b=n.get();if(Jt(b)||b.readOnly||y!==null&&i(t.item,y)?.disabled)return!1;let w=r("value",y,g);return w&&v!=="restore"&&ep(p()),w},focus:()=>f.focus(),form:()=>Nu(u(t.group))?.form??Wf(e,"input")[0]?.el?.form??null,internal:{check:(y,v)=>x.setValue(y,v),reset(){Jg(l().value,l().defaultValue)||r("value",n.get().initial,{reason:"reset"})},restore(y){r("value",y||null,{reason:"restore"})},setFormDisabled(y){n.set({formDisabled:y})},finishExit(y){n.set({exiting:n.get().exiting.filter(v=>v!==y)})},roving:f,group:()=>u(t.group),radio:y=>u(t.item,y),itemProps:y=>i(t.item,y)??{},anchor:()=>(f.items()[0]??Wf(e,t.item)[0])?.el,onKeyDown(y,v){if(y.altKey||y.ctrlKey||y.metaKey)return;if(y.key==="Enter"){y.preventDefault(),y.repeat||Pg(x.form());return}if(y.key===" "){$f(v)||y.preventDefault();return}let d=f.keydown(y,v);d&&d.key!==d.from&&!n.get().readOnly&&x.setValue(d.key,{reason:"list-navigation",event:y})}}};return x}var wy=WS;function Vu(e,t,a){return{checked:e.value===t,disabled:!!a.disabled||Jt(e),readOnly:e.readOnly,required:e.required}}function Ey(e,t,a){let{checked:n,disabled:l}=Vu(e,t,a);return{"data-checked":n?"":void 0,"data-unchecked":n?void 0:"","data-disabled":l?"":void 0,"data-readonly":e.readOnly?"":void 0,"data-required":e.required?"":void 0}}function $S(e,t,a){let n=np(e,{value:()=>a.get().value,state:()=>a.get().value??"",restore:t.internal.restore,valueMissing:()=>a.get().required&&a.get().value===null,message:()=>Ig("radio"),anchor:t.internal.anchor,focus:t.focus,reset:t.internal.reset,disabled:t.internal.setFormDisabled,subscribe:a.subscribe}),l=f=>{f.target===e&&t.focus()},u=null,i=f=>{u=Jt(a.get())?f.target?.closest?.("label")??null:null},r=f=>{let h=u;u=null;let s=f.target;h?.control===s&&s!==e&&s.blur()},o=e.ownerDocument;e.addEventListener("click",l),e.addEventListener("focusin",r),o.addEventListener("pointerdown",i,!0);let c=up(e);return()=>{c(),n(),e.removeEventListener("click",l),e.removeEventListener("focusin",r),o.removeEventListener("pointerdown",i,!0)}}var IS=e=>({"aria-orientation":e.orientation,"data-orientation":e.orientation,"aria-required":e.required?"true":void 0,"aria-readonly":e.readOnly?"true":void 0,"aria-disabled":Jt(e)?"true":void 0,"data-disabled":Jt(e)?"":void 0,"data-readonly":e.readOnly?"":void 0,"data-required":e.required?"":void 0});function Ty(e,t,a=()=>({})){return{group:e({role:"radiogroup",keys:{none:"Focus stays on a radio, whose keydown handles them."},state:t,attrs:IS,bind:(n,{api:l,store:u})=>$S(n,l,u)}),item:e({role:"radio",focus:"roving",keys:["ArrowUp","ArrowDown","ArrowLeft","ArrowRight","Enter"," "],props:{value:"string",disabled:"boolean"},selects:Rp({value:({key:n})=>[n,null],stop:({key:n})=>[n,null],exiting:[]}),state:(n,{key:l,props:u})=>Vu(n,l,u),attrs:(n,{key:l,props:u,api:i})=>{let{checked:r,disabled:o}=Vu(n,l,u);return{type:"button","aria-checked":String(r),disabled:u.disabled?"":void 0,"aria-disabled":o?"true":void 0,tabindex:o?u.disabled?void 0:"-1":i.internal.roving.tabIndex(n,{key:l,props:u}),...Ey(n,l,u),...a(n,l,i)}},press({api:n,key:l,props:u},i){i?.preventDefault(),!u.disabled&&n.internal.check(l,{reason:"item-press",event:i})},on:{mousedown:(n,{store:l,key:u,props:i})=>{Vu(l.get(),u,i).disabled&&n.preventDefault()},keydown:(n,{api:l,el:u})=>l.internal.onKeyDown(n,u),keyup:(n,{api:l,el:u,key:i,props:r})=>{n.key===" "&&!$f(u)&&!r.disabled&&l.internal.check(i,{reason:"item-press",event:n})}},bind(n,l){let u=l.api.internal.roving.bind(n,l),i=lp(n);return()=>{i(),u()}}}),input:e({props:{value:"string",disabled:"boolean"},attrs:(n,{id:l,key:u,props:i})=>({type:"radio",name:n.name??(n.required?l:void 0),value:u,form:n.form,checked:n.initial===u?"":void 0,required:n.required?"":void 0,disabled:n.disabled||i.disabled?"":void 0,"aria-hidden":"true",tabindex:"-1",style:tp}),bind:(n,{api:l,store:u,key:i})=>ap(n,{checked:()=>u.get().value===i,subscribe:u.subscribe,focus:l.focus,control:()=>l.internal.radio(i),activate:r=>{l.internal.itemProps(i).disabled||l.internal.check(i,{reason:"item-press",event:r})},reset:l.internal.reset,disabled:l.internal.setFormDisabled})})}}var PS={group:"root",item:"item"},ew=["left","right","top","bottom","width","height"],Oy=e=>qg(e.orientation,"horizontal"),tw=ty({name:"segmented-control",options:{value:"string",defaultValue:"string",onValueChange:"callback",disabled:"boolean",readOnly:"boolean",required:"boolean",name:"string",form:"string",loop:"boolean",orientation:"string",controller:"value"},state:e=>xy(e,{orientation:Oy(e),direction:"none"}),sync:e=>({...Sy(e),orientation:Oy(e)}),api:e=>wy(e,PS),slots:e=>{let{group:t,item:a,input:n}=Ty(e,l=>({value:l.value,disabled:Jt(l),readOnly:l.readOnly,required:l.required,orientation:l.orientation??"horizontal"}));return{root:t,item:a,input:n,indicator:e({role:"presentation",props:{followHover:"boolean"},state:l=>({value:l.value,orientation:l.orientation??"horizontal",direction:l.direction??"none"}),attrs:l=>({"data-orientation":l.orientation,"data-activation-direction":l.direction??"none"}),bind(l,u){let{api:i,store:r}=u,o=r.get().value,c=f=>f===null?void 0:i.internal.radio(f)?.getBoundingClientRect();return ly({followHover:()=>!!u.props.followHover,list:()=>i.internal.group()??l.parentElement,active:()=>{let{value:f}=r.get();return f===null?void 0:i.internal.radio(f)},itemSelector:'[role="radio"]',subscribe:f=>r.subscribe(()=>{if(r.get().value===o)return;let h=uy(c(o),c(r.get().value),r.get().orientation??"horizontal");o=r.get().value,l.setAttribute("data-activation-direction",h),r.set({direction:h}),f()}),write(f){for(let h of ew)f?l.style.setProperty(`--segmented-control-indicator-${h}`,`${f[h]}px`):l.style.removeProperty(`--segmented-control-indicator-${h}`);l.toggleAttribute("data-visible",f!==void 0)}})}})}},agent:{actions:["setValue"],closed:!0}}),Xu=tw;var Fy=ge(It(),1);var Ie=ge(It(),1);var lo=ge(It(),1);function Pf(e){let t=e;return!!(t?.isDefaultPrevented?.()??t?.defaultPrevented)}function Ay(...e){let t={};for(let a of e)for(let n in a){let l=a[n];if(l===void 0)continue;let u=t[n];u===void 0?t[n]=l:n==="className"&&u?t.className=`${u} ${l}`:n==="style"&&u?t.style=ed(u,l):n==="ref"&&u?t.ref=td(u,l):/^on[A-Z]/.test(n)&&typeof u=="function"&&typeof l=="function"?t[n]=(...i)=>{let r=l(...i);return Pf(i[0])||u(...i),r}:t[n]=l}return t}function ed(e,t){if(typeof e!="function"&&typeof t!="function")return{...e,...t};let a=(n,l)=>typeof n=="function"?n(l):n;return n=>({...a(e,n),...a(t,n)})}var zy=new WeakMap;function If(e,t){if(typeof e=="function")return e(t);e&&(e.current=t)}function td(e,t){if(!e||!t)return e??t;let a=zy.get(e);a||zy.set(e,a=new WeakMap);let n=a.get(t);return n||(n=l=>{let u=[If(e,l),If(t,l)];return()=>u.forEach((i,r)=>typeof i=="function"?i():If(r?t:e,null))},a.set(t,n)),n}function Qu(e){let t=e,a=t;for(;a?.$$typeof===Symbol.for("react.lazy");)t=a._init(a._payload),a=t;return t}function uo(e,t,a,n={}){if(typeof t.className=="function"&&(t={...t,className:t.className(n)}),typeof t.style=="function"&&(t={...t,style:t.style(n)}),typeof t.children=="function"&&(t={...t,children:t.children(n)}),typeof a=="function")return a(t,n);let l=Qu(a);return l?lo.cloneElement(l,Ay(t,l.props)):lo.createElement(e,t)}var B=ge(It(),1);var Ju=ge(st(),1),Ly=(e,t="")=>Object.fromEntries(e.split(" ").map(a=>[a.toLowerCase(),t+a])),Cy={class:"className",for:"htmlFor",checked:"defaultChecked",...Ly("tabIndex readOnly inputMode enterKeyHint autoComplete autoCapitalize autoCorrect spellCheck contentEditable maxLength minLength")},lw=new Set(["hidden","disabled","readonly","required","inert","checked","multiple"]),ro=new Map;function uw(e){let t=ro.get(e);if(t)return t;t={};for(let a of e.split(";")){let n=a.indexOf(":");if(n===-1)continue;let l=a.slice(0,n).trim();t[l.startsWith("--")?l:l.replace(/-(\w)/g,(u,i)=>i.toUpperCase())]=a.slice(n+1).trim()}return ro.size>=500&&ro.clear(),ro.set(e,t),t}var Yy=Object.assign(Ly("Click KeyDown KeyUp ContextMenu PointerDown MouseDown PointerUp PointerMove","on"),{dblclick:"onDoubleClick",focusin:"onFocus",focusout:"onBlur",input:"onChange",submit:"onSubmit"}),Gy={by:"framework",attaches:Object.keys(Yy)},ad=new WeakMap;function rd(e,t){let a=`ui-sdk-${B.useId()}`,n=(m={})=>Af(()=>e({...t,...m,controller:void 0,id:a})),[l,u]=B.useState(()=>{let m=n();return(!m.derives||!m.preview({...t,id:a}))&&ad.set(m,t),m});B.useLayoutEffect(()=>_u(l),[l]);let i=ow(t),r=ad.get(l)===t&&!i,o,c;if(!r){let m={...t,id:a};o=m;let p=l.get(),x=od(i,()=>l.preview(m));x&&(c={options:m,outers:i,base:p,state:x,handed:!1,pending:new Set})}B.useLayoutEffect(()=>{ad.delete(l),!(r&&t.controller===void 0)&&iw(l,o??{...t,id:a},c,i)});let f=B.useRef({mounted:0,destroyed:!1});B.useEffect(()=>{let m=f.current;return m.mounted++,Zu.delete(l),Dy?.unregister(m),m.destroyed&&(m.destroyed=!1,u(n(fw(e,l,t)))),()=>{m.mounted--,queueMicrotask(()=>{if(m.mounted||m.destroyed)return;Du(l);let p=()=>{m.destroyed=!0,l.destroy()};sd.has(l)?fd(l)?sw(l,p):p():Dy?.register(m,l,m)})}},[l]),B.useEffect(()=>Uu());let h=B.useMemo(()=>({primitive:e,instance:l,get state(){return cd(this)},get api(){return l.api}}),[l]);if(!c)return h;let s=cw(h,{});return Fu.set(s,c),s}var Fu=new WeakMap,so;function iw(e,t,a,n){a&&(a.handed=!0);let l=so;so=a;try{od(n,()=>e.setOptions(t))}finally{so=l}}var rw=new WeakMap;function ow(e){let t;for(let a in e){let n=rw.get(e[a]);n&&(t??=[]).push(n)}return t}function od(e,t){if(!e)return t();let a=t;for(let n of e){let l=a;a=()=>mo(n,l)}return a()}function cw(e,t){let a=Object.defineProperties({},{...Object.getOwnPropertyDescriptors(e),...Object.getOwnPropertyDescriptors(t),state:{get:()=>cd(a),enumerable:!0}}),n=Fu.get(e);return n&&Fu.set(a,n),a}function Vy(e,t,a,n={}){let l=e.instance.part(t,a);return mo(e,u=>vw(l,l.props,n,u))}function cd(e){let{instance:t}=e,a=t.get(),n=Fu.get(e);return!n||n.handed?a:(n.base!==a&&(n.base=a,n.state=od(n.outers,()=>t.preview(n.options))),n.state??a)}function mo(e,t,a){let n=cd(e);return n===e.instance.get()&&!a?t(n):e.instance.view(n,()=>t(n),a)}var sd=new WeakMap,fd=e=>!!sd.get(e)?.isConnected,Dy=typeof FinalizationRegistry>"u"?void 0:new FinalizationRegistry(e=>e.destroy()),Zu=new Map,nd;function sw(e,t){Zu.set(e,t),nd??=setInterval(()=>{for(let[a,n]of Zu)fd(a)||(Zu.delete(a),n());Zu.size||(clearInterval(nd),nd=void 0)},1e3)}function fw(e,t,a){let n=ao(e).options,l=t.get(),u={};for(let i in l){let r=`default${i[0].toUpperCase()}${i.slice(1)}`;r in n&&a[i]===void 0&&(u[r]=l[i])}return u}var ky=new WeakMap,Xy=new WeakMap,Ku=new WeakMap;function dw(e){let t=ky.get(e);if(t)return t;let a=eo(e,Gy),n=!1;return t=l=>{if(n=!l,l){let u=Xy.get(e);return u!==void 0&&u!==e.props&&(Ku.has(e)||Ku.set(e,e.props),Pr(e,u)),a(l)}queueMicrotask(()=>{n&&a(null)})},ky.set(e,t),t}var Ry=new WeakMap;function mw(e){let t=Ir(e),a=Ry.get(e);if(a&&a.source===t)return a.handlers;let n=null;for(let l in t){let u=Yy[l];if(!u)continue;let i=t[l];(n??={})[u]=r=>{i(r.nativeEvent),r.nativeEvent.defaultPrevented&&!r.isDefaultPrevented()&&r.preventDefault()}}return Ry.set(e,{source:t,handlers:n}),n}function Qy(e,t,a,n,l=!1){let u={},i=mw(e);if(i)for(let c in i)u[c]=i[c];for(let c in a){if(l&&c==="render")continue;let f=a[c];if(f===void 0)continue;let h=u[c];h!==void 0&&typeof h=="function"&&typeof f=="function"?u[c]=(...s)=>{f(...s),Pf(s[0])||h(...s)}:u[c]=f}let r=jf(t,c=>a[Cy[c]??c]!=null);for(let c in r){let f=r[c];if(f===void 0)continue;let h=Cy[c]??c,s=lw.has(c)?!0:c==="style"?uw(f):f,m=u[h];m===void 0?u[h]=s:h==="className"&&m?u.className=`${m} ${s}`:h==="style"&&m?u.style=ed(m,s):u[h]=s}n!==void 0&&(u.id=n);let o=dw(e);return u.ref=u.ref?td(u.ref,o):o,u}function vw(e,t,a,n){return to(e,a.id),Qy(e,Bu(e,t,n),a,a.id)}function fo(e,t,a){let n=0;for(let u in e)if(n++,(e[u]!==t[u]||!(u in t))&&!a?.includes(u))return!1;let l=0;for(let u in t)l++;return n===l}var ld=new WeakMap;function hw(e,t){for(let a in e)if(!(typeof e[a]=="function"&&typeof t[a]=="function")&&!$e(e[a],t[a]))return!0;for(let a in t)if(!(a in e)&&!$e(void 0,t[a]))return!0;return!1}var Uy={},gw={};function pw(e,t,a,n,l,u,i){let{instance:r}=e,[,o]=B.useReducer(y=>y+1,0),c=r.part(t,a,!0),f=mo(e,y=>{let v=$r(c,a,y),d=i;if(v){if(u!==void 0){let g=Qu(u);B.isValidElement(g)&&g.props.id!==void 0&&(d=g.props.id)}to(c,d)}return{handle:e,around:n,props:a,userId:d,state:y,snapshot:v&&l?Wr(c,a,y):Uy,read:void 0,attrs:v?Bu(c,a,y):gw,present:v,version:Fa(r)}},n),h=f.present&&l?new Proxy(f.snapshot,{get(y,v){return typeof v=="string"&&(f.read??=new Set).add(v),y[v]}}):Uy,s=B.useRef(f),m=Fu.get(e);m&&!m.handed&&m.pending.add(s);let p=B.useCallback((y,v=!1)=>{let d=s.current;mo(d.handle,b=>{if(d.read?.size){let A=Wr(c,d.props,b);for(let T of d.read)if(!Xr(A[T],d.snapshot[T]))return d.snapshot=A,!0}let w=$r(c,d.props,b);return w!==d.present?!0:Fa(r)===d.version&&!v?!1:(d.version=Fa(r),w&&!fo(Bu(c,d.props,b),d.attrs,y?void 0:Bf(c)))},d.around)&&o()},[r,c]);B.useLayoutEffect(()=>{let y=Ku.has(c)?Ku.get(c):c.props;Ku.delete(c);let v=y!==a&&hw(y,a);Pr(c,a),m?.pending.delete(s),c.el&&!fd(r)&&sd.set(r,c.el),s.current=f,(f.state!==r.get()||f.version!==Fa(r)||f.around!==void 0||m!==void 0)&&p(!0),v&&ld.get(r)?.forEach(d=>d())});let x=Lf(c,a);return B.useLayoutEffect(()=>{let y=()=>p(!0,!0),v=ld.get(r);v||ld.set(r,v=new Set),v.add(y);let d=Yf(c,()=>{so?.pending.has(s)||p(!1)},s.current.props);return()=>{v.delete(y),d()}},[c,x,p]),{part:c,rendered:f,state:h}}var ud=e=>typeof e=="object"?e.kind:e,Hy=(e,t)=>{if(typeof e!="object")return;let[a,n=t]=e.from.split(".");return{slot:a,prop:n}},oo=e=>e.replace(/(^|-)(\w)/g,(t,a,n)=>n.toUpperCase());function id(e,t){let a={},n={};for(let l in e)(l in t?a:n)[l]=e[l];return[a,n]}var jy=new WeakMap;function dd(e){let t=jy.get(e);return t||jy.set(e,t={context:B.createContext(null),provides:new Set,keyed:new Set}),t}function yw({handle:e,children:t}){let{context:a}=dd(e.primitive),n=B.useMemo(()=>({handle:e,around:{}}),[e]);return(0,Ju.jsx)(a.Provider,{value:n,children:t})}var co=new WeakMap,qy=new WeakMap;function bw(e){let t=qy.get(e);return t||(t={handle:e,around:{}},qy.set(e,t)),t}var By=Object.freeze({});function Tn(e,t,a,n={},l="div"){let u=typeof e=="function"?e:e.primitive,{context:i,provides:r,keyed:o}=dd(u),c=B.useContext(i),f=typeof e=="function"?c?.handle:e;if(!f)throw new Error(`The ${u.name} ${t} part must be used inside its root.`);let h=n.render,s=c?.handle===f?c:bw(f),m=r.has(t)?{handle:f,around:{...s.around,[t]:o.has(t)?{...a,value:a.id}:a},shown:{...s.shown,[t]:a}}:s,p=typeof h=="function"||typeof n.className=="function"||typeof n.style=="function"||typeof n.children=="function",{part:x,rendered:y,state:v}=pw(f,t,a,m.shown,p,h,n.id);B.useLayoutEffect(()=>()=>{x.el&&eo(x,Gy)(null)},[x]),B.useInsertionEffect(()=>{x.props!==a&&Xy.set(x,a)}),B.useLayoutEffect(()=>{let w=co.get(x);w?.shows.has(y)&&(w.committed=y)});let d=co.get(x);if(d?.committed&&d.tag===l&&y.present&&typeof h!="function"&&typeof n.children!="function"&&fo(d.props,n)&&fo(d.slotProps,a)&&fo(d.attrs,y.attrs)&&[...d.read].every(w=>Xr(y.snapshot[w],d.snapshot[w]))){for(let w of d.read)v[w];return d.shows.add(y),m===c?d.element:(0,Ju.jsx)(i.Provider,{value:m,children:d.element})}let g=y.present?Qy(x,y.attrs,n,y.userId,!0):void 0,b=g?uo(l,g,h,v):null;return g?co.set(x,{shows:new WeakSet([y]),tag:l,props:n,slotProps:a,attrs:y.attrs,snapshot:y.snapshot,read:new Set(y.read),element:b}):co.delete(x),m===c?b:(0,Ju.jsx)(i.Provider,{value:m,children:b})}function Zy(e,t){let a=ao(e),{context:n,provides:l,keyed:u}=dd(e);for(let[h,s]of Object.entries(a.slots))for(let m in s){let p=Hy(s[m],m);p&&l.add(p.slot),ud(s[m])==="key"&&u.add(h)}let i=oo(e.name??""),r={},o=a.slots.root??{},c=Object.keys(o).length>0;function f(h){let[s,m]=id(h,a.options),p=rd(e,s);if(t.root){let[x,y]=c?id(m,o):[By,m];return Tn(p,"root",x,y,t.root)}return(0,Ju.jsx)(yw,{handle:p,children:h.children})}f.displayName=i,r.Root=f;for(let[h,s]of Object.entries(t)){if(h==="root")continue;let m=a.slots[h]??{},p=Object.keys(m),x=p.filter(w=>ud(m[w])==="id"),y=p.find(w=>ud(m[w])==="key"),v=[];for(let w of p){let A=m[w],T=Hy(A,w);T&&v.push({prop:w,slot:T.slot,fromProp:T.prop,required:!!A.required})}let d=p.length>0,g=y!==void 0||v.length>0,b=d?w=>{let[A,T]=id(w,m);w.id!==void 0&&(T.id=w.id);for(let O of x){let H=B.useId();A[O]??=H}if(g){let O=B.useContext(n);y&&(A.id??=O?.handle.api?.internal.keyOf(A[y]));for(let H of v){if(A[H.prop]!==void 0)continue;let _=O?.around[H.slot];if(!_&&H.required)throw new Error(`<${b.displayName}> must be used inside <${i}${oo(H.slot)}>.`);A[H.prop]=_?.[H.fromProp]}}return Tn(e,h,A,T,s)}:w=>Tn(e,h,By,w,s);b.displayName=i+oo(h),r[oo(h)]=b}return r}var Ky=Ie.createContext(null),xw=()=>()=>{},Sw=()=>0;function Jy(e,t){let a=e?()=>Fa(e.instance):Sw;return Ie.useSyncExternalStore(e?e.instance.subscribe:xw,a,a),e?{name:e.name,disabled:e.disabled,props:n=>{let l=n["aria-labelledby"],u=Vy(e,"control",{id:(t??n).id,describedBy:n["aria-describedby"]},{...n,id:void 0,"aria-labelledby":qf(l)?void 0:l});return{...u,"aria-labelledby":u["aria-labelledby"]??l,"data-slot":n["data-slot"]}}}:null}function ww(e,t){let a=Qu(t),n=Ie.isValidElement(a)?a.props["aria-describedby"]:void 0;if(n===void 0||!Ie.isValidElement(a))return[e,a];let l=Ie.cloneElement(a,{"aria-describedby":void 0});return[{...e,"aria-describedby":n},l]}function md(e,t,a,n){return!e&&!n?a:(l,u)=>{let[i,r]=e?ww(l,a):[l,a];return Ie.createElement(Ie.Fragment,null,uo(t,e?e.props(i):i,r,u),n)}}var Wy=ge(st(),1),Ew=Zy(Xu,{indicator:"span"});function $y({value:e,defaultValue:t,onValueChange:a,disabled:n,readOnly:l,required:u,name:i,form:r,loop:o,orientation:c,controller:f,debug:h,render:s,...m}){let p=Jy(Fy.useContext(Ky)),x=rd(Xu,{value:e,defaultValue:t,onValueChange:a,disabled:n||p?.disabled,readOnly:l,required:u,name:i??p?.name,form:r,loop:o,orientation:c,controller:f,debug:h});return Tn(x,"root",{},{...m,render:md(p,"div",s)})}function Tw(e){return Tn(Xu,"input",e,{},"input")}function Iy({value:e,disabled:t,render:a,...n}){return Tn(Xu,"item",{value:e,disabled:t},{...n,render:md(null,"button",a,(0,Wy.jsx)(Tw,{value:e,disabled:t}))},"button")}var uE=Ew.Indicator;var Ct=ge(It()),tb=ge(st());var Ow=(0,Ct.createContext)("original"),Py=Ow.Provider;var zw=(0,Ct.createContext)(null);function eb({enabled:e,defaultEnabled:t=!0,onEnabledChange:a,children:n}){let[l,u]=(0,Ct.useState)(t),i=e??l,r=(0,Ct.useCallback)(f=>{e===void 0&&u(f),a?.(f)},[e,a]),o=(0,Ct.useCallback)(()=>{r(!i)},[i,r]),c=(0,Ct.useMemo)(()=>({enabled:i,setEnabled:r,toggle:o}),[i,r,o]);return(0,tb.jsx)(zw.Provider,{value:c,children:n})}var ab=`/* EVA-UI \xB7 Evangelion Component Library & Docs System
   Built from taste/evangelion + Fonts In Use #28760 (Neon Genesis Evangelion).
   Scoped strictly under .eva-root so the rest of ff.bio stays untouched. */

body:has(.eva-root) {
  background-color: #060405;
  color: #f4e8dc;
  overflow-x: hidden;
}

body:has(.eva-root) > div[aria-hidden="true"] {
  display: none;
}

body:has(.eva-root) ::selection {
  background-color: #f08724;
  color: #060405;
  text-shadow: none;
}

.eu-shell ::selection {
  background-color: var(--eu-accent);
  color: var(--eu-accent-ink);
  text-shadow: none;
}

.eva-root {
  min-height: 100dvh;
  width: 100%;
  background: #060405;
  color: #f4e8dc;
  font-family: var(--eva-telop), "Barlow Condensed", sans-serif;
  -webkit-font-smoothing: antialiased;
}

/* ============================================================================
   FOUR AUTHENTIC EVANGELION THEMES
   1. amber      \u2014 MAGI Amber (#f08724 + #5ee39b + #e31c18 on #060405 void)
   2. red        \u2014 Emergency Red (#ff2218 + #4a0700 lifted ink on #050203)
   3. episode-bw \u2014 Episode Title Card B&W (Fonts In Use #28760 stark monochrome)
   4. sound-only \u2014 Monolith Obsidian (outlined numerals + stark white rules)
   ============================================================================ */
.eu-shell {
  --eu-bg: #060405;
  --eu-surface: #0b0607;
  --eu-surface-2: #12090a;
  --eu-accent: #f08724;
  --eu-accent-ink: #060405;
  --eu-border: rgba(240, 135, 36, 0.5);
  --eu-border-soft: rgba(240, 135, 36, 0.24);
  --eu-ink: #f4e8dc;
  --eu-muted: rgba(244, 232, 220, 0.62);
  --eu-mint: #5ee39b;
  --eu-alert: #e31c18;
  --eu-alert-lift: #4a0700;
  --eu-blue: #4c96ff;
  --eu-glow: 0 0 12px rgba(240, 135, 36, 0.42);
  --eu-alert-glow: 0 0 14px rgba(227, 28, 24, 0.55);

  min-height: 100dvh;
  background: var(--eu-bg);
  color: var(--eu-ink);
  display: flex;
  flex-direction: column;
}

.eu-shell[data-theme="red"] {
  --eu-bg: #050203;
  --eu-surface: #0a0304;
  --eu-surface-2: #160506;
  --eu-accent: #ff2218;
  --eu-accent-ink: #2c0402;
  --eu-border: rgba(255, 34, 24, 0.65);
  --eu-border-soft: rgba(255, 34, 24, 0.28);
  --eu-ink: #ffe8e2;
  --eu-muted: rgba(255, 220, 210, 0.62);
  --eu-glow: 0 0 14px rgba(255, 34, 24, 0.55);
}

.eu-shell[data-theme="episode-bw"] {
  --eu-bg: #050505;
  --eu-surface: #0a0a0a;
  --eu-surface-2: #141414;
  --eu-accent: #f4f1ea;
  --eu-accent-ink: #050505;
  --eu-border: rgba(244, 241, 234, 0.72);
  --eu-border-soft: rgba(244, 241, 234, 0.24);
  --eu-ink: #f4f1ea;
  --eu-muted: rgba(244, 241, 234, 0.62);
  --eu-glow: 0 0 8px rgba(244, 241, 234, 0.28);
}

.eu-shell[data-theme="sound-only"] {
  --eu-bg: #070709;
  --eu-surface: #0d0d11;
  --eu-surface-2: #15151b;
  --eu-accent: #e6e4de;
  --eu-accent-ink: #070709;
  --eu-border: rgba(230, 228, 222, 0.42);
  --eu-border-soft: rgba(230, 228, 222, 0.18);
  --eu-ink: #e6e4de;
  --eu-muted: rgba(230, 228, 222, 0.55);
  --eu-glow: 0 0 10px rgba(227, 28, 24, 0.35);
}

.eu-shell[data-halation="off"] {
  --eu-glow: none;
  --eu-alert-glow: none;
}

/* Motion tokens: one ease-out for anything entering or responding to a press */
.eu-shell {
  --eu-ease-out: cubic-bezier(0.23, 1, 0.32, 1);
  /* the alarm beat: every blink, strobe and flash on the site runs at this
     beat (500 ms, 2 per second) or at two beats, so alarms shown together
     stay in step and never add up past three flashes a second */
  --eu-beat: 500ms;
}


/* ============================================================================
   24 EVANGELION COMPONENT PRIMITIVES
   ============================================================================ */
.eu-stack-xs { display: flex; flex-direction: column; gap: 6px; }
.eu-stack-sm { display: flex; flex-direction: column; gap: 10px; }
.eu-stack-md { display: flex; flex-direction: column; gap: 16px; }
.eu-center { align-items: center; }
.eu-wrap-row { display: flex; flex-wrap: wrap; align-items: center; justify-content: center; gap: 10px; }
.eu-inline-meta { font: 400 12px/1.3 var(--eva-mono), monospace; color: var(--eu-muted); }
.eu-inline-meta strong { color: var(--eu-accent); font-weight: 400; }
.eu-txt-alert { color: var(--eu-alert) !important; }
.eu-txt-mint { color: var(--eu-mint) !important; }

/* 01 \xB7 Accordion */
.eu-accordion {
  width: 100%;
  max-width: 540px;
  border: 2px solid var(--eu-border);
  background: var(--eu-surface);
}
.eu-acc-item { border-bottom: 1px solid var(--eu-border-soft); }
.eu-acc-item:last-child { border-bottom: 0; }
.eu-acc-header { margin: 0; }
.eu-acc-trigger {
  width: 100%;
  display: grid;
  grid-template-columns: 28px 1fr auto 16px;
  align-items: center;
  gap: 10px;
  padding: 12px 14px;
  border: 0;
  background: transparent;
  color: var(--eu-ink);
  font: 700 16px/1.1 var(--eva-telop), sans-serif;
  letter-spacing: 0.05em;
  text-transform: uppercase;
  text-align: left;
  cursor: pointer;
}
.eu-acc-num { font: 400 12px/1 var(--eva-mono), monospace; color: var(--eu-accent); }
.eu-acc-jp { font: 800 15px/1 var(--eva-mincho), serif; color: var(--eu-accent); transform: scaleX(0.78); transform-origin: right center; }
.eu-acc-chevron { color: var(--eu-accent); font-size: 13px; transition: transform 120ms cubic-bezier(0.23, 1, 0.32, 1); }
.eu-acc-trigger[aria-expanded="true"] { background: var(--eu-surface-2); color: var(--eu-accent); }
.eu-acc-trigger[aria-expanded="true"] .eu-acc-chevron { transform: rotate(90deg); }
.eu-acc-panel {
  padding: 12px 14px 14px 52px;
  font: 400 12.5px/1.55 var(--eva-mono), monospace;
  color: var(--eu-muted);
  border-top: 1px solid var(--eu-border-soft);
}

/* 02 \xB7 Alert */
.eu-alert {
  display: grid;
  grid-template-columns: 10px 1fr;
  border: 2px solid var(--eu-accent);
  background: var(--eu-surface);
}
.eu-alert[data-variant="nominal"] { border-color: var(--eu-mint); }
.eu-alert[data-variant="emergency"] {
  grid-template-columns: 22px 1fr;
  border-color: var(--eu-alert);
  box-shadow: var(--eu-alert-glow);
}
.eu-alert-rail { background: var(--eu-accent); }
.eu-alert[data-variant="nominal"] .eu-alert-rail { background: var(--eu-mint); }
.eu-alert-hazard {
  background: repeating-linear-gradient(-45deg, var(--eu-alert) 0 8px, #060405 8px 16px);
}
.eu-alert-body { padding: 11px 14px; }
.eu-alert-head { display: flex; align-items: baseline; gap: 10px; margin-bottom: 4px; }
.eu-alert-jp {
  display: inline-block;
  font: 800 18px/1 var(--eva-mincho), serif;
  color: var(--eu-accent);
  transform: scaleX(0.76);
  transform-origin: left center;
}
.eu-alert[data-variant="nominal"] .eu-alert-jp,
.eu-alert[data-variant="nominal"] .eu-alert-title { color: var(--eu-mint); }
.eu-alert[data-variant="emergency"] .eu-alert-jp,
.eu-alert[data-variant="emergency"] .eu-alert-title { color: var(--eu-alert); }
.eu-alert-title { font: 700 15px/1 var(--eva-telop), sans-serif; letter-spacing: 0.06em; color: var(--eu-accent); }
.eu-alert-desc { margin: 0; font: 400 12px/1.45 var(--eva-mono), monospace; color: var(--eu-muted); }

/* 04 \xB7 Badge */
.eu-badge {
  display: inline-flex;
  align-items: center;
  padding: 4px 8px;
  border: 1.5px solid var(--eu-accent);
  background: var(--eu-surface);
  color: var(--eu-accent);
  font: 700 12px/1 var(--eva-telop), sans-serif;
  letter-spacing: 0.08em;
  text-transform: uppercase;
  white-space: nowrap;
}
.eu-badge[data-variant="blue"] { border-color: var(--eu-blue); color: #7cc0ff; background: rgba(58, 114, 216, 0.16); }
.eu-badge[data-variant="mint"] { border-color: var(--eu-mint); color: var(--eu-mint); }
.eu-badge[data-variant="emergency"] { border-color: var(--eu-alert); color: var(--eu-alert); box-shadow: var(--eu-alert-glow); }
.eu-badge[data-variant="red-plate"] { border-color: var(--eu-alert); background: var(--eu-alert); color: var(--eu-alert-lift); }
.eu-badge[data-variant="monolith"] { border-color: #e6e4de; background: #050505; color: #e6e4de; }

/* 05 \xB7 Button */
.eu-btn {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 6px;
  padding: 8px 14px;
  border: 2px solid var(--eu-accent);
  background: var(--eu-surface);
  color: var(--eu-accent);
  font: 700 13px/1 var(--eva-telop), sans-serif;
  letter-spacing: 0.08em;
  text-transform: uppercase;
  cursor: pointer;
  white-space: nowrap;
  transition: transform 100ms cubic-bezier(0.23, 1, 0.32, 1);
}
.eu-btn[data-variant="primary"] { background: var(--eu-accent); color: var(--eu-accent-ink); box-shadow: var(--eu-glow); }
.eu-btn[data-variant="nominal"] { border-color: var(--eu-mint); color: var(--eu-mint); }
.eu-btn[data-variant="emergency"] { border-color: var(--eu-alert); background: var(--eu-alert); color: var(--eu-alert-lift); box-shadow: var(--eu-alert-glow); }
.eu-btn[data-variant="monolith"] { border-color: #f4f1ea; background: #050505; color: #f4f1ea; font-family: var(--eva-serif), Georgia, serif; }
.eu-btn:disabled { opacity: 0.36; cursor: not-allowed; }
.eu-btn:not(:disabled):active { transform: scale(0.97); }

/* 06 \xB7 Card (Episode Card + SOUND ONLY Monolith + Triad Chamber) */
.eu-card-grid {
  width: 100%;
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: 14px;
}
.eu-episode-card {
  padding: 20px 18px;
  background: #050505;
  border: 2px solid #f4f1ea;
  color: #f4f1ea;
  display: flex;
  flex-direction: column;
  justify-content: space-between;
  min-height: 196px;
}
.eu-ep-kicker {
  font: 700 16px/1 var(--eva-serif), Georgia, serif;
  transform: scaleX(0.84);
  transform-origin: left center;
}
.eu-ep-jp {
  display: flex;
  flex-direction: column;
  font: 800 40px/0.95 var(--eva-mincho), serif;
  transform: scaleX(0.76);
  transform-origin: left center;
  margin: 10px 0;
}
.eu-ep-sub {
  font: 700 11px/1 var(--eva-telop), sans-serif;
  letter-spacing: 0.1em;
  color: rgba(244, 241, 234, 0.7);
  border-top: 1px solid rgba(244, 241, 234, 0.35);
  padding-top: 8px;
}
.eu-monolith-card {
  padding: 20px 18px;
  background: #060608;
  border: 2px solid rgba(230, 228, 222, 0.55);
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: space-between;
  min-height: 196px;
}
.eu-mono-top { font: 400 11px/1 var(--eva-mono), monospace; color: rgba(230, 228, 222, 0.6); letter-spacing: 0.12em; }
.eu-mono-num {
  font: 400 84px/0.85 var(--eva-display), sans-serif;
  color: transparent;
  -webkit-text-stroke: 2px #f4f1ea;
  letter-spacing: 0.04em;
}
.eu-mono-label {
  width: 100%;
  text-align: center;
  padding-top: 8px;
  border-top: 1.5px solid #e31c18;
  font: 700 17px/1 var(--eva-telop), sans-serif;
  letter-spacing: 0.18em;
  color: #f4f1ea;
}
.eu-chamber-card {
  padding: 18px;
  border: 2.5px solid #f08724;
  background: #5ee993;
  color: #060a08;
  display: flex;
  flex-direction: column;
  justify-content: space-between;
  min-height: 196px;
  clip-path: polygon(0 0, 100% 0, 100% 80%, 84% 100%, 16% 100%, 0 80%);
  cursor: pointer;
}
.eu-chamber-card[data-vote="rejected"] { background: #b8160c; color: #2c0402; }
.eu-chamber-card[data-vote="deliberating"] { background: #7bb8f5; color: #081426; }
.eu-chamber-code { font: 400 11px/1 var(--eva-mono), monospace; opacity: 0.78; }
.eu-chamber-name { font: 700 32px/1 var(--eva-telop), sans-serif; letter-spacing: 0.04em; text-align: center; }
.eu-chamber-verdict { font: 700 13px/1 var(--eva-mono), monospace; text-align: center; }

/* 07 \xB7 Checkbox & 15 \xB7 Radio */
.eu-check-group,
.eu-radio-group {
  width: 100%;
  max-width: 460px;
  display: flex;
  flex-direction: column;
  gap: 8px;
}
.eu-check-row,
.eu-radio-row {
  display: grid;
  grid-template-columns: 20px 1fr auto;
  align-items: center;
  gap: 10px;
  padding: 10px 12px;
  border: 1.5px solid var(--eu-border-soft);
  background: var(--eu-surface);
  cursor: pointer;
}
.eu-check-box,
.eu-radio-btn {
  width: 18px;
  height: 18px;
  padding: 0;
  display: grid;
  place-items: center;
  border: 1.5px solid var(--eu-accent);
  background: var(--eu-bg);
  color: var(--eu-mint);
  cursor: pointer;
}
.eu-check-ind { font-size: 11px; line-height: 1; }
.eu-radio-dot { width: 8px; height: 8px; background: var(--eu-accent); }
.eu-check-label { font: 700 14px/1.1 var(--eva-telop), sans-serif; letter-spacing: 0.04em; color: var(--eu-ink); }
.eu-check-jp { font: 800 13px/1 var(--eva-mincho), serif; color: var(--eu-muted); transform: scaleX(0.8); transform-origin: right center; }

/* 08 \xB7 Collapsible */
.eu-collapsible {
  width: 100%;
  max-width: 460px;
  border: 2px solid var(--eu-border);
  background: var(--eu-surface);
}
.eu-coll-head {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 12px;
  padding: 12px 14px;
}
.eu-coll-jp { font: 800 12px/1 var(--eva-mincho), serif; color: var(--eu-accent); }
.eu-coll-title { margin-top: 3px; font: 700 17px/1 var(--eva-telop), sans-serif; letter-spacing: 0.06em; }
.eu-coll-panel {
  border-top: 1px solid var(--eu-border-soft);
  padding: 12px 14px;
  display: flex;
  flex-direction: column;
  gap: 8px;
}
.eu-kv-row {
  display: flex;
  justify-content: space-between;
  font: 400 12px/1.3 var(--eva-mono), monospace;
  color: var(--eu-muted);
}
.eu-kv-row strong { color: var(--eu-ink); font-weight: 400; }

/* 09 \xB7 Countdown Component */
.eu-countdown-chassis {
  --cd-col: #ff2218;
  --cd-dim: #4c1412;
  --cd-beam: linear-gradient(90deg, #ff281e, #e81912);
  width: 100%;
  max-width: 680px;
  border: 2px solid var(--cd-col);
  background: #030203;
}
.eu-countdown-chassis[data-power="external"] {
  --cd-col: #f8ee18;
  --cd-dim: #4c420c;
  --cd-beam: linear-gradient(90deg, #ff7a14 0%, #f8ee18 50%, #38f078 100%);
}
.eu-cd-beam-top { height: 12px; background: var(--cd-beam); }
.eu-cd-grid { display: grid; grid-template-columns: 1.45fr 1fr; gap: 10px; padding: 12px; }
.eu-cd-left { display: flex; flex-direction: column; gap: 8px; }
.eu-cd-head { display: flex; align-items: baseline; gap: 8px; color: var(--cd-col); }
.eu-cd-jp { font: 800 18px/1 var(--eva-mincho), serif; transform: scaleX(0.75); transform-origin: left; }
.eu-cd-en { font: 500 13px/1 var(--eva-telop), sans-serif; letter-spacing: 0.08em; }
.eu-cd-svg { width: 100%; height: 108px; }
.eu-7seg-on { fill: var(--cd-col, #ff2218); }
.eu-7seg-off { fill: #150909; }
.eu-cd-lamps { display: grid; grid-template-columns: repeat(5, 1fr); gap: 4px; padding: 5px; background: var(--cd-beam); }
.eu-cd-lamp {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 3px;
  padding: 4px 2px;
  border: 0;
  background: #060203;
  color: #7c1c18;
  font: 700 10px/1 var(--eva-telop), sans-serif;
  cursor: pointer;
}
.eu-cd-lamp-bar { width: 100%; height: 6px; background: #1a0808; }
.eu-cd-lamp[data-selected],
.eu-cd-lamp[aria-checked="true"] { color: #ff2218; }
.eu-cd-lamp[data-selected] .eu-cd-lamp-bar,
.eu-cd-lamp[aria-checked="true"] .eu-cd-lamp-bar { background: #ff2218; }
.eu-cd-right { display: grid; grid-template-rows: auto auto auto; align-content: center; gap: 6px; }
.eu-cd-power-box {
  display: grid;
  grid-template-columns: 1fr 34%;
  padding: 0;
  border: 1.5px solid var(--cd-dim);
  background: #050203;
  color: var(--cd-dim);
  text-align: left;
  cursor: pointer;
  overflow: hidden;
}
.eu-cd-power-box > span { display: flex; flex-direction: column; justify-content: center; gap: 5px; padding: 8px 10px; }
.eu-cd-power-box strong { font: 800 32px/0.9 var(--eva-mincho), serif; }
.eu-cd-power-box small { font: 500 13px/1 var(--eva-telop), sans-serif; letter-spacing: 0.12em; }
.eu-cd-stripes { opacity: 0; background: repeating-linear-gradient(-48deg, #ff2218 0 10px, #050203 10px 20px); }
.eu-cd-power-box[data-lit="true"] { border-color: var(--cd-col); color: var(--cd-col); }
.eu-cd-power-box[data-lit="true"] .eu-cd-stripes { opacity: 1; }
.eu-cd-mid-plate {
  display: flex;
  flex-direction: column;
  padding: 5px 8px;
  border: 1px solid var(--cd-col);
  color: var(--cd-col);
}
.eu-cd-mid-plate strong { font: 800 14px/1 var(--eva-mincho), serif; }
.eu-cd-mid-plate small { font: 500 9px/1.2 var(--eva-telop), sans-serif; letter-spacing: 0.08em; }

/* 11 \xB7 Harmonics */
.eu-harmonics-frame {
  width: 100%;
  height: 210px;
  border: 2px solid var(--eu-border);
  overflow: hidden;
}
.eu-ctrl-row { display: flex; flex-wrap: wrap; align-items: center; gap: 12px; width: 100%; }
.eu-ctrl-lbl { min-width: 72px; font: 700 12px/1 var(--eva-telop), sans-serif; letter-spacing: 0.08em; color: var(--eu-accent); }
.eu-ctrl-val { min-width: 40px; text-align: right; font: 400 12px/1 var(--eva-mono), monospace; color: var(--eu-ink); font-variant-numeric: tabular-nums; }

/* 12 \xB7 Input & Textarea */
.eu-field { display: flex; flex-direction: column; gap: 6px; width: 100%; }
.eu-field-label { font: 700 12px/1 var(--eva-telop), sans-serif; letter-spacing: 0.08em; color: var(--eu-accent); text-transform: uppercase; }
.eu-input-group { display: flex; align-items: stretch; border: 1.5px solid var(--eu-border); background: var(--eu-bg); }
.eu-input-group .eu-input { border: 0; }
.eu-input,
.eu-textarea {
  width: 100%;
  padding: 8px 10px;
  border: 1.5px solid var(--eu-border);
  background: var(--eu-bg);
  color: var(--eu-ink);
  font: 400 13px/1.4 var(--eva-mono), monospace;
}
.eu-input-clear {
  padding: 0 10px;
  border: 0;
  border-left: 1px solid var(--eu-border-soft);
  background: var(--eu-surface);
  color: var(--eu-accent);
  font: 400 11px/1 var(--eva-mono), monospace;
  cursor: pointer;
}

/* 13 \xB7 Meter & Progress + LIFE Columns */
.eu-life-box { padding: 14px; border: 1.5px solid var(--eu-border); background: var(--eu-surface); }
.eu-life-head { display: flex; justify-content: space-between; font: 700 12px/1 var(--eva-telop), sans-serif; letter-spacing: 0.08em; color: var(--eu-accent); margin-bottom: 12px; }
.eu-life-cols { position: relative; display: grid; grid-template-columns: repeat(5, 1fr); gap: 10px; }
.eu-safety-line { position: absolute; inset-inline: -4px; top: 44%; height: 2px; background: var(--eu-alert); box-shadow: var(--eu-alert-glow); }
.eu-life-col { display: flex; flex-direction: column; align-items: center; gap: 6px; }
.eu-life-segs { display: grid; gap: 3px; width: 100%; }
.eu-life-seg { height: 10px; background: #160a0a; }
.eu-life-seg[data-lit="true"] { background: var(--eu-mint); }
.eu-life-seg[data-lit="true"][data-bad="true"] { background: var(--eu-alert); }
.eu-life-lbl { font: 700 11px/1 var(--eva-telop), sans-serif; color: var(--eu-muted); }
.eu-life-lbl[data-bad="true"] { color: var(--eu-alert); }

.eu-progress { display: flex; flex-direction: column; gap: 6px; width: 100%; }
.eu-prog-head { display: flex; justify-content: space-between; align-items: baseline; }
.eu-prog-track { position: relative; width: 100%; height: 12px; border: 1.5px solid var(--eu-border); background: var(--eu-bg); overflow: hidden; }
.eu-prog-fill { height: 100%; transition: width 160ms cubic-bezier(0.23, 1, 0.32, 1); }
.eu-prog-mint { background: var(--eu-mint); }
.eu-prog-alert { background: var(--eu-alert); }

/* 14 \xB7 Popover & 24 \xB7 Tooltip */
.eu-popover,
.eu-tooltip {
  z-index: 80;
  max-width: 280px;
  padding: 12px 14px;
  border: 2px solid var(--eu-accent);
  background: var(--eu-surface);
  color: var(--eu-ink);
  box-shadow: var(--eu-glow);
  transform-origin: var(--transform-origin, center);
  transition: transform 130ms cubic-bezier(0.23, 1, 0.32, 1), opacity 130ms cubic-bezier(0.23, 1, 0.32, 1);
}
.eu-popover[data-starting-style],
.eu-popover[data-ending-style],
.eu-tooltip[data-starting-style],
.eu-tooltip[data-ending-style] { opacity: 0; transform: scale(0.95); }
.eu-tooltip { padding: 7px 10px; font: 400 11.5px/1.4 var(--eva-mono), monospace; }
.eu-pop-jp { font: 800 18px/1 var(--eva-mincho), serif; color: var(--eu-alert); transform: scaleX(0.78); transform-origin: left; margin-bottom: 4px; }
.eu-pop-title { margin: 0 0 6px; font: 700 15px/1 var(--eva-telop), sans-serif; letter-spacing: 0.06em; color: var(--eu-accent); }
.eu-pop-desc { margin: 0; font: 400 12px/1.45 var(--eva-mono), monospace; color: var(--eu-muted); }

/* 16 \xB7 Segmented Control */
.eu-seg { display: inline-flex; flex-wrap: wrap; border: 1.5px solid var(--eu-accent); background: var(--eu-bg); }
.eu-seg-item {
  padding: 6px 12px;
  border: 0;
  border-right: 1px solid var(--eu-border-soft);
  background: transparent;
  color: var(--eu-accent);
  font: 700 12px/1 var(--eva-telop), sans-serif;
  letter-spacing: 0.06em;
  cursor: pointer;
}
.eu-seg-item:last-child { border-right: 0; }
.eu-seg-item[data-selected],
.eu-seg-item[aria-checked="true"] { background: var(--eu-accent); color: var(--eu-accent-ink); }
.eu-seg-item[data-tone="mint"][data-selected],
.eu-seg-item[data-tone="mint"][aria-checked="true"] { background: var(--eu-mint); color: #050a07; }
.eu-seg-item[data-tone="alert"][data-selected],
.eu-seg-item[data-tone="alert"][aria-checked="true"] { background: var(--eu-alert); color: var(--eu-alert-lift); }

/* 17 \xB7 Select */
.eu-select-trigger {
  width: 100%;
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 8px 12px;
  border: 1.5px solid var(--eu-accent);
  background: var(--eu-surface);
  color: var(--eu-ink);
  font: 700 14px/1 var(--eva-telop), sans-serif;
  letter-spacing: 0.06em;
  cursor: pointer;
}
.eu-select-content {
  z-index: 85;
  /* at least as wide as its trigger */
  min-width: max(230px, var(--anchor-width, 0px));
  border: 2px solid var(--eu-accent);
  background: var(--eu-surface);
  box-shadow: var(--eu-glow);
}
.eu-select-list { padding: 4px; display: flex; flex-direction: column; gap: 2px; }
.eu-select-item {
  display: grid;
  grid-template-columns: 14px minmax(0, 1fr) auto;
  align-items: center;
  gap: 8px;
  padding: 8px 10px;
  color: var(--eu-ink);
  font: 700 13px/1.1 var(--eva-telop), sans-serif;
  letter-spacing: 0.05em;
  white-space: nowrap;
  cursor: pointer;
}
.eu-select-item > * { grid-column: 2; }
.eu-select-item[data-selected] { background: var(--eu-surface-2); color: var(--eu-accent); }
.eu-select-item[data-highlighted] { background: var(--eu-accent); color: var(--eu-accent-ink); }
.eu-select-item > .eu-select-ind { grid-column: 1; font-size: 9px; }
.eu-select-item > .eu-select-jp { grid-column: 3; font: 800 11px/1 var(--eva-mincho), serif; opacity: 0.78; }

/* 18 \xB7 Slider */
.eu-slider { flex: 1 1 auto; display: flex; align-items: center; }
.eu-slider-ctrl { width: 100%; padding: 8px 0; cursor: ew-resize; touch-action: none; }
.eu-slider-track { position: relative; width: 100%; height: 5px; background: var(--eu-border-soft); }
.eu-slider-fill { position: absolute; top: 0; bottom: 0; background: var(--eu-accent); box-shadow: var(--eu-glow); }
.eu-slider-thumb {
  position: absolute;
  top: 50%;
  width: 11px;
  height: 18px;
  transform: translate(-50%, -50%);
  background: var(--eu-ink);
  border: 2px solid var(--eu-accent);
  cursor: ew-resize;
}

/* 19 \xB7 Switch */
.eu-switch-row {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 12px;
  padding: 10px 12px;
  border: 1.5px solid var(--eu-border-soft);
  background: var(--eu-surface);
  cursor: pointer;
}
.eu-switch {
  position: relative;
  width: 44px;
  height: 22px;
  padding: 2px;
  border: 1.5px solid var(--eu-accent);
  background: var(--eu-bg);
  cursor: pointer;
}
.eu-switch[data-checked],
.eu-switch[aria-checked="true"] { border-color: var(--eu-mint); background: rgba(94, 227, 155, 0.22); }
.eu-switch-thumb {
  display: block;
  width: 16px;
  height: 16px;
  background: var(--eu-accent);
  transition: transform 120ms cubic-bezier(0.23, 1, 0.32, 1);
}
.eu-switch[data-checked] .eu-switch-thumb,
.eu-switch[aria-checked="true"] .eu-switch-thumb {
  transform: translateX(21px);
  background: var(--eu-mint);
}

/* 20 \xB7 Tabs */
.eu-tabs { border: 1.5px solid var(--eu-border); background: var(--eu-surface); }
.eu-tablist { display: flex; flex-wrap: wrap; border-bottom: 1.5px solid var(--eu-border); background: var(--eu-surface-2); }
.eu-tab {
  padding: 8px 12px;
  border: 0;
  border-right: 1px solid var(--eu-border-soft);
  background: transparent;
  color: var(--eu-muted);
  font: 700 13px/1 var(--eva-telop), sans-serif;
  letter-spacing: 0.06em;
  cursor: pointer;
}
.eu-tab[data-selected],
.eu-tab[aria-selected="true"] { background: var(--eu-accent); color: var(--eu-accent-ink); }
.eu-tabpanel { padding: 16px; font: 400 12.5px/1.6 var(--eva-mono), monospace; color: var(--eu-ink); }

/* 21 \xB7 Table */
.eu-table-wrap { width: 100%; overflow-x: auto; border: 1.5px solid var(--eu-border); }
.eu-table { width: 100%; border-collapse: collapse; font: 400 12.5px/1.4 var(--eva-mono), monospace; }
.eu-table th {
  padding: 9px 12px;
  text-align: left;
  background: var(--eu-surface-2);
  border-bottom: 1.5px solid var(--eu-border);
  font: 700 12px/1 var(--eva-telop), sans-serif;
  letter-spacing: 0.08em;
  color: var(--eu-accent);
}
.eu-table td { padding: 9px 12px; border-bottom: 1px solid var(--eu-border-soft); }
.eu-table tr:last-child td { border-bottom: 0; }
.eu-td-mono { font-variant-numeric: tabular-nums; }

/* 22 \xB7 Toast */
.eu-toast-stack { display: flex; flex-direction: column; gap: 8px; }
.eu-toast {
  display: grid;
  grid-template-columns: auto 1fr auto;
  align-items: center;
  gap: 12px;
  padding: 10px 12px;
  border: 2px solid var(--eu-accent);
  background: var(--eu-surface);
  /* a new telop slides down into the top of the stack */
  transition: opacity 200ms var(--eu-ease-out), transform 200ms var(--eu-ease-out);
  @starting-style {
    opacity: 0;
    transform: translateY(-8px);
  }
}
@media (prefers-reduced-motion: reduce) {
  .eu-toast { transition: opacity 200ms ease; @starting-style { transform: none; } }
}
.eu-toast[data-variant="mint"] { border-color: var(--eu-mint); }
.eu-toast[data-variant="emergency"] { border-color: var(--eu-alert); box-shadow: var(--eu-alert-glow); }
.eu-toast-jp { font: 800 18px/1 var(--eva-mincho), serif; color: var(--eu-accent); transform: scaleX(0.76); transform-origin: left; }
.eu-toast[data-variant="mint"] .eu-toast-jp { color: var(--eu-mint); }
.eu-toast[data-variant="emergency"] .eu-toast-jp { color: var(--eu-alert); }
.eu-toast-msg { font: 400 12px/1.3 var(--eva-mono), monospace; color: var(--eu-ink); }
.eu-toast-x { min-width: 28px; min-height: 28px; padding: 2px 6px; border: 1px solid var(--eu-border-soft); background: transparent; color: var(--eu-muted); cursor: pointer; }

/* 23 \xB7 Toggle & Toggle Group */
.eu-toggle-group { display: flex; flex-wrap: wrap; gap: 6px; justify-content: center; }
.eu-toggle {
  padding: 7px 11px;
  border: 1.5px solid var(--eu-border);
  background: var(--eu-surface);
  color: var(--eu-accent);
  font: 700 12px/1 var(--eva-telop), sans-serif;
  letter-spacing: 0.06em;
  cursor: pointer;
}
.eu-toggle[data-pressed],
.eu-toggle[aria-pressed="true"] {
  border-color: var(--eu-mint);
  background: var(--eu-mint);
  color: #050a07;
}

/* Dialogs & Search Modal */
.eu-dialog-backdrop { position: fixed; inset: 0; z-index: 90; background: rgba(4, 2, 3, 0.84); }
.eu-dialog {
  position: fixed;
  top: 50%;
  left: 50%;
  z-index: 100;
  width: min(480px, calc(100vw - 32px));
  transform: translate(-50%, -50%);
  border: 2.5px solid var(--eu-accent);
  background: var(--eu-surface);
  color: var(--eu-ink);
  box-shadow: var(--eu-glow);
  transition: transform 140ms cubic-bezier(0.23, 1, 0.32, 1), opacity 140ms cubic-bezier(0.23, 1, 0.32, 1);
}
.eu-dialog[data-variant="emergency"] { border-color: var(--eu-alert); box-shadow: var(--eu-alert-glow); }
.eu-dialog[data-starting-style],
.eu-dialog[data-ending-style] { opacity: 0; transform: translate(-50%, -50%) scale(0.96); }
.eu-dialog-hazard { height: 14px; background: repeating-linear-gradient(-45deg, var(--eu-alert) 0 12px, #060405 12px 24px); }
.eu-dialog-inner { padding: 20px 22px; }
.eu-dialog-jp { display: inline-block; font: 800 28px/1 var(--eva-mincho), serif; color: var(--eu-alert); transform: scaleX(0.76); transform-origin: left; margin-bottom: 8px; }
.eu-dialog-title { margin: 0 0 8px; font: 700 22px/1.1 var(--eva-telop), sans-serif; letter-spacing: 0.05em; color: var(--eu-accent); }
.eu-dialog-desc { margin: 0 0 18px; font: 400 12.5px/1.55 var(--eva-mono), monospace; color: var(--eu-muted); }
.eu-dialog-actions { display: flex; justify-content: flex-end; gap: 10px; }


/* Fine-pointer hover states + Focus visible */
@media (hover: hover) and (pointer: fine) {
  .eu-btn:not(:disabled):hover { filter: brightness(1.12); }
}

.eu-shell button:focus-visible,
.eu-shell a:focus-visible,
.eu-shell input:focus-visible,
.eu-shell textarea:focus-visible,
.eu-shell [tabindex="0"]:focus-visible {
  outline: 2px solid var(--eu-ink);
  outline-offset: 2px;
}


@media (max-width: 1023px) {
  .eu-card-grid,
  .eu-cd-grid { grid-template-columns: 1fr; }
}

/* ============================================================================
   MICRO-INTERACTIONS
   Anything pressable answers the press at once: a 120 ms colour ease on
   hover and a slight scale on press (scale, not transform, so it composes
   with any transform a control already has). Wide rows press less than
   small controls. No 300 ms tap delay and no grey tap flash on phones.
   ============================================================================ */
.eu-shell :is(button, [role="button"], [role="tab"], [role="radio"], [role="switch"], [role="checkbox"], label) {
  -webkit-tap-highlight-color: transparent;
  touch-action: manipulation;
}
.eu-shell :is(
  .eu-side-item, .eu-top-nav-btn, .eu-seg-item, .eu-dir-card, .eu-search-trigger, .eu-search-row,
  .eu-crumb-btn, .eu-mobile-menu-btn, .eu-cd-power-box, .eu-cd-lamp, .eu-tab, .eu-toggle,
  .eu-acc-trigger, .eu-select-trigger, .eu-check-box, .eu-switch, .eu-brand
) {
  transition:
    background-color 120ms ease,
    border-color 120ms ease,
    color 120ms ease,
    scale 120ms var(--eu-ease-out);
}
.eu-shell :is(
  .eu-top-nav-btn, .eu-seg-item, .eu-search-trigger, .eu-crumb-btn, .eu-mobile-menu-btn,
  .eu-cd-power-box, .eu-cd-lamp, .eu-tab, .eu-toggle, .eu-select-trigger, .eu-check-box,
  .eu-switch, .eu-brand
):not(:disabled, [data-disabled]):active {
  scale: 0.97;
}
.eu-shell :is(.eu-side-item, .eu-dir-card, .eu-search-row, .eu-acc-trigger):not(:disabled, [data-disabled]):active {
  scale: 0.99;
}
/* reduced motion keeps the colour fades and drops the press movement */
@media (prefers-reduced-motion: reduce) {
  .eu-shell :is(button, [role="button"], [role="tab"]):active {
    scale: none;
  }
}

@media (prefers-reduced-motion: reduce) {
  .eu-sidebar,
  .eu-btn,
  .eu-acc-chevron,
  .eu-switch-thumb,
  .eu-prog-fill,
  .eu-dialog,
  .eu-popover,
  .eu-tooltip {
    transition: none;
  }
}

`;var nb=`/* EVA-UI \xB7 THEMES
   evangelion.css is the ORIGINAL theme. This file only overrides it.
   Everything here is scoped to .eu-shell[data-fui], which the shell sets only
   for the two modern themes:

   - data-theme="modern": the shadcn preset beXRUM4I (style Sera, zinc,
     Geist, radius none), dark, for surfaces and type. Data keeps its colour:
     amber live values, red alarm, a blue second series.
   - data-theme="mono": the same in pure greys, no hue, no glow.

   A theme only restyles. Every component keeps its markup, geometry and
   drawing; the two canvases take their colours from components/evangelion/theme.tsx.

   Sections: 1 palette \xB7 2 type \xB7 3 cards \xB7 4 controls \xB7
   5 instruments (A.T. field, countdown, meters, triad) \xB7
   6 fit and finish \xB7 7 breath (spacing) \xB7 8 connector board. */

/* the theme switch in the top bar, in every theme */
.eu-theme-seg .eu-seg-item {
  padding: 5px 9px;
  font-size: 11px;
}

/* ============================================================================
   1 \xB7 PALETTE
   ============================================================================ */
/* Modern takes its surfaces, neutrals, radius and type from the shadcn
   preset beXRUM4I (style Sera, base Zinc, Geist, radius none), dark. The
   preset is all zinc, so the data colours are EVA-UI's own, laid on top:
   amber for live values, vermilion for alarm, blue for the second series. */
.eu-shell[data-fui] {
  --fx-ink: #09090b;        /* background  oklch(0.141 0.005 285.823) */
  --fx-white: #fafafa;      /* foreground  oklch(0.985 0 0) */
  --fx-grey: #9f9fa9;       /* muted-foreground oklch(0.705 0.015 286.067) */
  --fx-grey-mid: #71717b;   /* ring oklch(0.552 0.016 285.938) */
  --fx-grey-dim: #27272a;
  --fx-off: #1f1f23;
  --fx-plate: #09090b;
  /* data */
  --fx-yellow: #d5b465;
  --fx-yellow-mid: #8a733f;
  --fx-yellow-dim: #372d17;
  --fx-red: #e0361c;
  --fx-red-fill: #7e1f10;
  --fx-frame: #e8441f;
  --fx-frame-mid: #8c2810;
  --fx-frame-dim: #331007;
  --fx-blue: #5a69c4;
  --fx-blue-lit: #8f9bdc;

  --eu-bg: var(--fx-ink);
  --eu-surface: #0f0f12;
  --eu-surface-2: #18181b;
  --eu-accent: var(--fx-yellow);
  --eu-accent-ink: var(--fx-ink);
  /* surfaces: card and popover oklch(0.21 0.006 285.885), muted/secondary/
     accent oklch(0.274 0.006 286.033), border white 10%, input white 15%.
     Sera cards carry no border, no radius and no shadow. */
  --fx-card: #18181b;
  --fx-card-2: #27272a;
  --fx-card-border: transparent;
  --fx-card-blur: none;
  --fx-line: rgba(255, 255, 255, 0.1);
  --fx-line-2: rgba(255, 255, 255, 0.15);
  --fx-overlay: #18181b;
  --fx-radius: 0px;
  --fx-radius-card: 0px;
  --fx-shadow: none;

  /* one family: Geist for everything, Geist Mono where the original is mono */
  --eva-wide: var(--eva-geist), ui-sans-serif, system-ui;
  --eva-telop: var(--eva-geist), ui-sans-serif, system-ui;
  --eva-display: var(--eva-geist), ui-sans-serif, system-ui;
  --eva-serif: var(--eva-geist), ui-sans-serif, system-ui;
  --eva-mono: var(--eva-geist-mono), ui-monospace;
  --eva-type: var(--eva-geist-mono), ui-monospace;
  font-family: var(--eva-geist), ui-sans-serif, system-ui, sans-serif;

  --eu-border: var(--fx-line-2);
  --eu-border-soft: var(--fx-line);
  --eu-ink: var(--fx-white);
  --eu-muted: #9f9fa9;
  --eu-mint: var(--fx-grey);
  --eu-alert: var(--fx-red);
  --eu-alert-lift: var(--fx-ink);
  --eu-blue: var(--fx-blue);
  --eu-glow: none;
  --eu-alert-glow: none;
}

.eu-shell[data-theme="mono"] {
  --fx-ink: #0a0a0a;
  --fx-frame: #6a6a6a;
  --fx-frame-mid: #444444;
  --fx-frame-dim: #232323;
  --fx-yellow: #e9e9e9;
  --fx-yellow-mid: #8a8a8a;
  --fx-yellow-dim: #333333;
  --fx-grey: #9c9c9c;
  --fx-grey-mid: #5f5f5f;
  --fx-grey-dim: #262626;
  --fx-white: #ffffff;
  --fx-red: #ffffff;
  --fx-red-fill: #8c8c8c;
  --fx-blue: #7a7a7a;
  --fx-blue-lit: #b4b4b4;
  --fx-off: #1a1a1a;
  --fx-plate: #0a0a0a;
  --fx-card: #171717;
  --fx-card-2: #212121;
  --fx-line: rgba(255, 255, 255, 0.1);
  --fx-line-2: rgba(255, 255, 255, 0.16);
  --fx-overlay: #171717;
  --eu-surface: #0e0e0e;
  --eu-surface-2: #171717;
  --eu-muted: #a1a1a1;
}

body:has(.eu-shell[data-fui]) {
  background-color: #09090b;
}
body:has(.eu-shell[data-theme="mono"]) {
  background-color: #0a0a0a;
}
body:has(.eu-shell[data-fui]) ::selection {
  background-color: var(--fx-yellow, #d5b465);
  color: #09090b;
}

/* ============================================================================
   2 \xB7 TYPE
   Geist throughout, set the way the Sera style sets it: uppercase tracked
   labels, buttons and card titles, 14px names, semibold readouts. Kanji stays
   in Mincho, since Geist has no kanji.
   ============================================================================ */
.eu-shell[data-fui][data-fui] :where(
  .eu-top-nav-btn, .eu-mobile-menu-btn, .eu-showcase-chrome, .eu-kpi-top, .eu-dash-card-title,
  .eu-inline-switch, .eu-side-section, .eu-panel-head, .eu-doc-tab, .eu-alert-title, .eu-badge,
  .eu-btn, .eu-ep-sub, .eu-cd-en, .eu-cd-lamp, .eu-cd-power-box small, .eu-cd-mid-plate small,
  .eu-ctrl-lbl, .eu-field-label, .eu-life-head, .eu-life-lbl, .eu-seg-item, .eu-tab, .eu-table th,
  .eu-toggle, .eu-search-title,
  .eu-atf-headline, .eu-atf-subline, .eu-pop-title, .eu-mono-label, .eu-theme-trigger, .eu-install-head, .eu-section-h, .eu-toc-head,
  .eu-toast-msg, .eu-chamber-verdict
) {
  font-family: var(--eva-geist), ui-sans-serif, system-ui, sans-serif;
  font-size: 11px;
  font-weight: 500;
  font-stretch: normal;
  letter-spacing: 0.05em;
  text-transform: uppercase;
}
.eu-shell[data-fui][data-fui][data-fui] :is(.eu-btn, .eu-seg-item, .eu-tab, .eu-doc-tab, .eu-toggle) {
  font-size: 12px;
  font-weight: 600;
  letter-spacing: 0.05em;
}
.eu-shell[data-fui][data-fui][data-fui] .eu-btn {
  letter-spacing: 0.1em;
}
.eu-shell[data-fui][data-fui][data-fui] .eu-badge {
  font-size: 10px;
  font-weight: 600;
  letter-spacing: 0.1em;
}
.eu-shell[data-fui][data-fui][data-fui] :is(.eu-cd-lamp, .eu-cd-mid-plate small) {
  font-size: 8px;
}
.eu-shell[data-fui][data-fui] :where(
  .eu-side-item, .eu-acc-trigger, .eu-check-label, .eu-coll-title, .eu-select-trigger, .eu-select-item,
  .eu-search-row, .eu-dir-name, .eu-dialog-title, .eu-chamber-name
) {
  font-family: var(--eva-geist), ui-sans-serif, system-ui, sans-serif;
  font-size: 14px;
  font-weight: 400;
  font-stretch: normal;
  letter-spacing: 0;
  text-transform: none;
}
.eu-shell[data-fui][data-fui][data-fui] .eu-dir-name {
  font-size: 14px;
}
.eu-shell[data-fui][data-fui][data-fui] :is(.eu-dialog-title, .eu-chamber-name) {
  font-size: 18px;
  font-weight: 600;
  letter-spacing: 0.05em;
  text-transform: uppercase;
}
/* readouts: semibold, tight, tabular */
.eu-shell[data-fui][data-fui][data-fui] :is(.eu-kpi-val, .eu-doc-title, .eu-atf-unit, .eu-sample-sans) {
  font-family: var(--eva-geist), ui-sans-serif, system-ui, sans-serif;
  font-weight: 600;
  font-stretch: normal;
  letter-spacing: 0;
  font-variant-numeric: tabular-nums;
  text-shadow: none;
}
.eu-shell[data-fui][data-fui][data-fui] .eu-doc-title {
  letter-spacing: 0.05em;
  text-transform: uppercase;
}
.eu-shell[data-fui][data-fui][data-fui] .eu-kpi-val {
  font-size: 30px;
}
.eu-shell[data-fui][data-fui][data-fui] .eu-brand-name {
  font: 600 14px/1 var(--eva-geist), sans-serif;
  letter-spacing: 0.05em;
  text-shadow: none;
}
.eu-shell[data-fui][data-fui][data-fui] .eu-brand-jp {
  font-size: 16px;
}
.eu-shell[data-fui][data-fui][data-fui] .eu-hero-ep {
  font: 500 12px/1 var(--eva-geist), sans-serif;
  letter-spacing: 0.02em;
  color: var(--eu-muted);
}
.eu-shell[data-fui][data-fui][data-fui] .eu-hero-jp {
  color: var(--fx-red);
  text-shadow: none;
}
.eu-shell[data-fui][data-fui][data-fui] .eu-hero-en {
  font: 600 clamp(24px, 3vw, 36px)/1 var(--eva-geist), sans-serif;
  letter-spacing: 0.05em;
  color: var(--fx-white);
  text-shadow: none;
}
.eu-shell[data-fui][data-fui][data-fui] :is(.eu-dash-jp, .eu-kpi-jp, .eu-doc-jp, .eu-dir-jp) {
  color: var(--eu-muted);
  text-shadow: none;
}
.eu-shell[data-fui][data-fui][data-fui] .eu-sample-mincho {
  color: var(--fx-red);
}
.eu-shell[data-fui][data-fui][data-fui] .eu-sample-sans {
  color: var(--fx-white);
}
.eu-shell[data-fui][data-fui][data-fui] .eu-sample-serif {
  font: 500 14px/1 var(--eva-geist), sans-serif;
  letter-spacing: 0;
  transform: none;
  color: var(--fx-white);
}
.eu-shell[data-fui][data-fui][data-fui] .eu-sample-outline {
  font: 600 48px/0.9 var(--eva-geist-mono), monospace;
  letter-spacing: -0.02em;
  color: var(--fx-white);
  -webkit-text-stroke: 0;
}

/* ============================================================================
   3 \xB7 CARDS
   Sera cards: a solid surface one step up from the page, square, with no
   border and no shadow. Instruments inside a card sit straight on it.
   ============================================================================ */
.eu-shell[data-fui] {
  background: var(--fx-plate);
}
.eu-shell[data-fui] .eu-topbar {
  border-bottom: 1px solid var(--fx-line);
  box-shadow: none;
}
.eu-shell[data-fui] .eu-sidebar {
  border-right: 1px solid var(--fx-line);
  background: transparent;
}
/* on a phone the sidebar is a drawer over the page: it needs a surface */
@media (max-width: 1023px) {
  .eu-shell[data-fui] .eu-sidebar {
    background: var(--fx-plate);
  }
}
.eu-shell[data-fui] .eu-layout {
  border-inline-color: transparent;
}
.eu-shell[data-fui] :is(
  .eu-dash-bar, .eu-kpi-card, .eu-dash-card, .eu-hero-card, .eu-panel, .eu-doc-header, .eu-doc-tabs,
  .eu-install-box, .eu-accordion, .eu-collapsible, .eu-tabs, .eu-countdown-chassis, .eu-life-box,
  .eu-harmonics-frame, .eu-table-wrap
) {
  border: 1px solid var(--fx-card-border);
  border-radius: var(--fx-radius-card);
  background: var(--fx-card);
  box-shadow: var(--fx-shadow);
  -webkit-backdrop-filter: var(--fx-card-blur);
  backdrop-filter: var(--fx-card-blur);
}
/* a card inside a card is one step lighter, never a second frame */
.eu-shell[data-fui] :is(.eu-panel, .eu-doc-tabs, .eu-dash-card) :is(.eu-install-box, .eu-accordion, .eu-collapsible, .eu-tabs) {
  border-radius: max(0px, calc(var(--fx-radius-card) - 4px));
  background: var(--fx-card-2);
  box-shadow: none;
  -webkit-backdrop-filter: none;
  backdrop-filter: none;
}
/* the dashboard has no frame, and an instrument inside a card carries no box of its own */
.eu-shell[data-fui] :is(.eu-showcase-frame, .eu-dash),
.eu-shell[data-fui] .eu-dash-card :is(.eu-harmonics-frame, .eu-life-box, .eu-table-wrap) {
  border-color: transparent;
  background: transparent;
  box-shadow: none;
}
/* head strips: no slab and no rule, just a tracked title */
.eu-shell[data-fui] :is(.eu-showcase-chrome, .eu-dash-card-head, .eu-panel-head, .eu-doc-tabs-bar, .eu-tablist) {
  background: transparent;
  border-bottom: 1px solid transparent;
}
.eu-shell[data-fui] :is(.eu-doc-tabs-bar, .eu-tablist) {
  border-bottom-color: var(--fx-line);
}
.eu-shell[data-fui] :is(.eu-showcase-chrome, .eu-dash-card-head, .eu-panel-head) {
  color: var(--fx-white);
}
.eu-shell[data-fui][data-fui][data-fui] :is(.eu-dash-card-title, .eu-panel-head) {
  font-size: 18px;
  font-weight: 600;
  line-height: 28px;
  letter-spacing: 0.05em;
  color: var(--fx-white);
}
.eu-shell[data-fui] .eu-showcase-chrome-right {
  color: var(--eu-muted);
}
.eu-shell[data-fui] .eu-showcase-dot {
  width: 5px;
  height: 5px;
  background: var(--fx-yellow);
  box-shadow: none;
}
.eu-shell[data-fui] .eu-dash-harmonics {
  border-bottom-width: 1px;
}
.eu-shell[data-fui] .eu-preview-stage {
  background: transparent;
}
.eu-shell[data-fui] :is(.eu-code-stage, .eu-variant-code) {
  background: var(--fx-ink);
}
.eu-shell[data-fui] .eu-side-item[data-active="true"] {
  border-color: transparent;
  background: transparent;
  color: var(--fx-yellow);
  box-shadow: inset 2px 0 0 var(--fx-yellow);
}
.eu-shell[data-fui] .eu-top-nav-btn[data-active="true"] {
  border-color: transparent;
  background: transparent;
  color: var(--fx-yellow);
  box-shadow: inset 0 -1px 0 var(--fx-yellow);
}

/* ============================================================================
   4 \xB7 CONTROLS
   Nothing is a solid slab. The live state is yellow type over a hairline;
   danger is a red outline on dark red glass.
   ============================================================================ */
.eu-shell[data-fui] :is(
  .eu-copy-btn, .eu-alert, .eu-badge, .eu-btn, .eu-check-row, .eu-radio-row, .eu-check-box, .eu-radio-btn,
  .eu-cd-power-box, .eu-input-group, .eu-input, .eu-textarea, .eu-prog-track, .eu-popover, .eu-tooltip,
  .eu-seg, .eu-select-trigger, .eu-select-content, .eu-switch-row, .eu-switch, .eu-toast, .eu-toggle,
  .eu-dialog, .eu-search-trigger, .eu-kbd, .eu-count-pill, .eu-mobile-menu-btn, .eu-episode-card,
  .eu-monolith-card
) {
  border-width: 1px;
  border-color: var(--fx-line-2);
  border-radius: var(--fx-radius);
  box-shadow: none;
}
.eu-shell[data-fui] :is(.eu-popover, .eu-tooltip, .eu-select-content, .eu-dialog, .eu-toast) {
  border-color: var(--fx-line);
  border-radius: max(0px, calc(var(--fx-radius-card) - 4px));
  background: var(--fx-overlay);
  box-shadow: 0 16px 48px rgba(0, 0, 0, 0.75);
}
.eu-shell[data-fui] .eu-dialog[data-variant="emergency"],
.eu-shell[data-fui] .eu-toast[data-variant="emergency"],
.eu-shell[data-fui] .eu-alert[data-variant="emergency"] {
  border-color: color-mix(in srgb, var(--fx-red) 32%, transparent);
  background: color-mix(in srgb, var(--fx-red-fill) 16%, var(--fx-overlay));
}
.eu-shell[data-fui] .eu-alert {
  border-color: transparent;
  background: var(--fx-card);
}
.eu-shell[data-fui] .eu-alert-rail {
  width: 2px;
}

/* buttons: Sera's 40px uppercase blocks. Default is secondary, primary is
   the light block, nominal is the outline, emergency is destructive. */
.eu-shell[data-fui] .eu-btn {
  min-height: 40px;
  padding: 0 24px;
  border-color: transparent;
  background: var(--fx-card-2);
  color: var(--fx-white);
}
.eu-shell[data-fui] .eu-btn[data-variant="primary"] {
  border-color: transparent;
  background: var(--fx-yellow);
  color: var(--fx-card);
  box-shadow: none;
}
.eu-shell[data-fui] .eu-btn[data-variant="nominal"] {
  border-color: var(--fx-line-2);
  background: transparent;
  color: var(--fx-white);
}
.eu-shell[data-fui] .eu-btn[data-variant="emergency"] {
  border-color: transparent;
  background: color-mix(in srgb, var(--fx-red) 20%, transparent);
  color: var(--fx-red);
  box-shadow: none;
}
.eu-shell[data-fui] .eu-btn[data-variant="monolith"] {
  border-color: var(--fx-line-2);
  background: transparent;
  color: var(--fx-white);
  font-family: var(--eva-wide), sans-serif;
}

/* badges: Sera's are bare uppercase text, coloured by state */
.eu-shell[data-fui] .eu-badge {
  border-color: transparent;
  background: transparent;
  color: var(--fx-yellow);
  padding: 0;
}
.eu-shell[data-fui] .eu-badge[data-variant="blue"] {
  color: var(--fx-blue-lit);
}
.eu-shell[data-fui] .eu-badge[data-variant="mint"] {
  color: var(--eu-muted);
}
.eu-shell[data-fui] .eu-badge[data-variant="emergency"],
.eu-shell[data-fui] .eu-badge[data-variant="red-plate"] {
  color: var(--fx-red);
}
.eu-shell[data-fui] .eu-badge[data-variant="monolith"] {
  color: var(--fx-white);
}

/* segmented control, tabs, toggles: the selected item is type over a hairline */
.eu-shell[data-fui] .eu-seg {
  padding: 3px;
  border-color: transparent;
  background: var(--fx-card-2);
}
.eu-shell[data-fui] .eu-seg-item {
  border: 1px solid transparent;
}
.eu-shell[data-fui] :is(.eu-seg-item, .eu-tab, .eu-doc-tab) {
  color: var(--eu-muted);
}
.eu-shell[data-fui] .eu-seg-item[data-selected],
.eu-shell[data-fui] .eu-seg-item[aria-checked="true"],
.eu-shell[data-fui] .eu-tab[data-selected],
.eu-shell[data-fui] .eu-tab[aria-selected="true"],
.eu-shell[data-fui] .eu-doc-tab[data-selected],
.eu-shell[data-fui] .eu-doc-tab[aria-selected="true"] {
  border-color: var(--fx-line-2);
  background: color-mix(in srgb, var(--fx-white) 4.5%, transparent);
  color: var(--fx-white);
  box-shadow: none;
}
.eu-shell[data-fui] .eu-seg-item[data-tone="mint"][data-selected],
.eu-shell[data-fui] .eu-seg-item[data-tone="mint"][aria-checked="true"] {
  background: color-mix(in srgb, var(--fx-grey) 8%, transparent);
  color: var(--fx-white);
  box-shadow: inset 0 -1px 0 var(--fx-grey);
}
.eu-shell[data-fui] .eu-seg-item[data-tone="alert"][data-selected],
.eu-shell[data-fui] .eu-seg-item[data-tone="alert"][aria-checked="true"] {
  background: color-mix(in srgb, var(--fx-red-fill) 26%, transparent);
  color: var(--fx-red);
  box-shadow: inset 0 -1px 0 var(--fx-red);
}
.eu-shell[data-fui] .eu-toggle {
  background: transparent;
  color: var(--fx-yellow-mid);
}
.eu-shell[data-fui] .eu-toggle[data-pressed],
.eu-shell[data-fui] .eu-toggle[aria-pressed="true"] {
  border-color: color-mix(in srgb, var(--fx-yellow) 38%, transparent);
  background: color-mix(in srgb, var(--fx-yellow) 8%, transparent);
  color: var(--fx-yellow);
}
.eu-shell[data-fui] .eu-mode-opt[data-active="true"] {
  background: transparent;
  color: var(--fx-yellow);
  box-shadow: inset 0 -1px 0 var(--fx-yellow);
}

/* select */
.eu-shell[data-fui] .eu-select-trigger {
  background: transparent;
  color: var(--fx-white);
}
.eu-shell[data-fui] .eu-select-item[data-selected] {
  background: transparent;
  color: var(--fx-yellow);
}
.eu-shell[data-fui] .eu-select-item[data-highlighted] {
  background: color-mix(in srgb, var(--fx-yellow) 10%, transparent);
  color: var(--fx-yellow);
}

/* check, radio, switch */
.eu-shell[data-fui] :is(.eu-check-row, .eu-radio-row, .eu-switch-row) {
  background: var(--fx-card-2);
  border-color: transparent;
}
.eu-shell[data-fui] :is(.eu-check-box, .eu-radio-btn) {
  border-color: var(--fx-line-2);
  background: transparent;
  color: var(--fx-yellow);
}
.eu-shell[data-fui] .eu-radio-dot {
  background: var(--fx-yellow);
}
.eu-shell[data-fui] .eu-check-jp {
  color: var(--fx-yellow-mid);
}
.eu-shell[data-fui] .eu-switch {
  border-color: var(--fx-line-2);
  background: transparent;
}
.eu-shell[data-fui] .eu-switch-thumb {
  background: var(--fx-grey-mid);
}
.eu-shell[data-fui] .eu-switch[data-checked],
.eu-shell[data-fui] .eu-switch[aria-checked="true"] {
  border-color: var(--fx-yellow);
  background: var(--fx-yellow);
}
.eu-shell[data-fui] .eu-switch[data-checked] .eu-switch-thumb,
.eu-shell[data-fui] .eu-switch[aria-checked="true"] .eu-switch-thumb {
  background: var(--fx-card);
}

/* slider: a hairline, a yellow run, and the same thumb in outline */
.eu-shell[data-fui] .eu-slider-track {
  height: 1px;
  background: var(--fx-yellow-dim);
}
.eu-shell[data-fui] .eu-slider-fill {
  top: -1px;
  bottom: -1px;
  background: var(--fx-yellow);
  box-shadow: none;
}
/* a solid tab with a dark core line: an outlined box at this size read as
   a missing-glyph box */
.eu-shell[data-fui] .eu-slider-thumb {
  width: 6px;
  height: 18px;
  border: 0;
  background: var(--fx-yellow);
  box-shadow: 0 0 0 2px var(--fx-ink);
}

/* inputs */
.eu-shell[data-fui] :is(.eu-input, .eu-textarea, .eu-input-group, .eu-search-trigger) {
  background: transparent;
}
/* Sera fields are a single underline */
.eu-shell[data-fui] :is(.eu-input, .eu-textarea, .eu-input-group, .eu-select-trigger) {
  border-color: transparent;
  border-bottom-color: var(--fx-line-2);
}
.eu-shell[data-fui] .eu-input-clear {
  background: transparent;
}

/* hazard bands keep their diagonal stripes, drawn as a thin hatch */
.eu-shell[data-fui] :is(.eu-alert-hazard, .eu-dialog-hazard) {
  background: repeating-linear-gradient(-45deg, var(--fx-red) 0 1px, transparent 1px 7px);
  opacity: 0.85;
}
.eu-shell[data-fui] .eu-dialog-hazard {
  border-bottom: 1px solid var(--fx-line);
}

/* table */
.eu-shell[data-fui] .eu-table th {
  background: transparent;
  border-bottom: 1px solid var(--fx-line);
  color: var(--fx-yellow-mid);
}
.eu-shell[data-fui] .eu-table td {
  border-bottom-color: var(--fx-line);
}

/* accordion */
.eu-shell[data-fui] .eu-acc-trigger[aria-expanded="true"] {
  background: transparent;
  color: var(--fx-yellow);
  box-shadow: inset 2px 0 0 var(--fx-yellow);
}

/* show-specific cards keep their composition, drawn thin */
.eu-shell[data-fui] :is(.eu-episode-card, .eu-monolith-card) {
  background: var(--fx-ink);
  color: var(--fx-white);
}
.eu-shell[data-fui] .eu-mono-label {
  border-top: 1px solid var(--fx-red);
  color: var(--fx-white);
}

/* ============================================================================
   5 \xB7 INSTRUMENTS
   ============================================================================ */


/* ---- countdown: black glass, the numerals, hairline lamps ------------------ */
.eu-shell[data-fui] .eu-countdown-chassis {
  --cd-col: var(--fx-red);
  --cd-dim: var(--fx-grey-dim);
  --cd-beam: linear-gradient(90deg, var(--fx-red), transparent);
}
.eu-shell[data-fui] .eu-countdown-chassis[data-power="external"] {
  --cd-col: var(--fx-yellow);
  --cd-beam: linear-gradient(90deg, var(--fx-yellow), transparent);
}
.eu-shell[data-fui] .eu-cd-beam-top {
  height: 1px;
  opacity: 0.7;
}
.eu-shell[data-fui] .eu-7seg-off {
  fill: var(--fx-off);
}
.eu-shell[data-fui] .eu-7seg-on {
  fill: var(--cd-col, var(--fx-red));
}
.eu-shell[data-fui] .eu-cd-lamps {
  padding: 6px 0 0;
  background: none;
  border-top: 1px solid var(--fx-line);
}
.eu-shell[data-fui] .eu-cd-lamp {
  background: transparent;
  color: var(--fx-yellow-mid);
}
.eu-shell[data-fui] .eu-cd-lamp-bar {
  height: 2px;
  background: var(--fx-grey-dim);
}
.eu-shell[data-fui] .eu-cd-lamp[data-selected],
.eu-shell[data-fui] .eu-cd-lamp[aria-checked="true"] {
  color: var(--cd-col);
}
.eu-shell[data-fui] .eu-cd-lamp[data-selected] .eu-cd-lamp-bar,
.eu-shell[data-fui] .eu-cd-lamp[aria-checked="true"] .eu-cd-lamp-bar {
  background: var(--cd-col);
}
.eu-shell[data-fui] .eu-cd-power-box {
  background: transparent;
  border-color: var(--fx-grey-dim);
  color: var(--fx-grey-mid);
}
.eu-shell[data-fui] .eu-cd-power-box strong {
  font-size: 22px;
}
.eu-shell[data-fui] .eu-cd-power-box[data-lit="true"] {
  border-color: var(--cd-col);
  color: var(--cd-col);
}
.eu-shell[data-fui] .eu-cd-stripes,
.eu-shell[data-fui] .eu-cd-power-box[data-lit="true"] .eu-cd-stripes {
  background: repeating-linear-gradient(-48deg, var(--cd-col) 0 1px, transparent 1px 7px);
  opacity: 0;
}
.eu-shell[data-fui] .eu-cd-power-box[data-lit="true"] .eu-cd-stripes {
  opacity: 0.6;
}
.eu-shell[data-fui] .eu-cd-mid-plate {
  border-color: var(--fx-line);
  color: var(--fx-yellow-mid);
}

/* ---- meters: the same cells in outline, and hairline bars ------------------ */
.eu-shell[data-fui] .eu-life-seg {
  border: 1px solid var(--fx-grey-dim);
  background: transparent;
}
.eu-shell[data-fui] .eu-life-seg[data-lit="true"] {
  border-color: var(--fx-blue);
  background: color-mix(in srgb, var(--fx-blue) 42%, transparent);
}
.eu-shell[data-fui] .eu-life-seg[data-lit="true"]:nth-child(odd) {
  border-color: var(--fx-blue-lit);
  background: color-mix(in srgb, var(--fx-blue-lit) 38%, transparent);
}
.eu-shell[data-fui] .eu-life-seg[data-lit="true"][data-bad="true"] {
  border-color: var(--fx-red);
  background: linear-gradient(var(--fx-yellow), var(--fx-yellow)) center / 60% 1px no-repeat, var(--fx-red-fill);
}
.eu-shell[data-fui] .eu-safety-line {
  height: 0;
  background: none;
  border-top: 1px dashed var(--fx-white);
  box-shadow: none;
  opacity: 0.7;
}
.eu-shell[data-fui] .eu-prog-track {
  height: 5px;
  border: 0;
  background:
    repeating-linear-gradient(90deg, var(--fx-yellow-dim) 0 1px, transparent 1px 10px) bottom / 100% 2px no-repeat;
  overflow: visible;
}
.eu-shell[data-fui] .eu-prog-fill {
  height: 3px;
}
.eu-shell[data-fui] .eu-prog-mint {
  background: var(--fx-yellow);
}
.eu-shell[data-fui] .eu-prog-alert {
  background: var(--fx-red);
}

/* ---- triad: the same notched plate as dark glass, outlined in the vote's colour.
   A clipped element can't carry a border round its notches, so the plate is
   filled with the line colour and an inset copy of the shape is the glass. */
.eu-shell[data-fui] :is(.eu-triad-mini, .eu-chamber-card) {
  position: relative;
  isolation: isolate;
  border-color: transparent;
  background: color-mix(in srgb, var(--fx-yellow) 34%, var(--fx-ink));
  color: var(--fx-yellow);
}
.eu-shell[data-fui] :is(.eu-triad-mini, .eu-chamber-card)::before {
  content: "";
  position: absolute;
  inset: -1px;
  z-index: -1;
  background: var(--fx-ink);
  clip-path: polygon(0 0, 100% 0, 100% 78%, 84% 100%, 16% 100%, 0 78%);
}
.eu-shell[data-fui] .eu-chamber-card::before {
  inset: -1.5px;
  clip-path: polygon(0 0, 100% 0, 100% 80%, 84% 100%, 16% 100%, 0 80%);
}
.eu-shell[data-fui] :is(.eu-triad-mini, .eu-chamber-card)[data-vote="rejected"] {
  background: color-mix(in srgb, var(--fx-red) 50%, var(--fx-ink));
  color: var(--fx-red);
}
.eu-shell[data-fui] :is(.eu-triad-mini, .eu-chamber-card)[data-vote="rejected"]::before {
  background: color-mix(in srgb, var(--fx-red-fill) 30%, var(--fx-ink));
}
.eu-shell[data-fui] :is(.eu-triad-mini, .eu-chamber-card)[data-vote="deliberating"] {
  background: color-mix(in srgb, var(--fx-blue) 50%, var(--fx-ink));
  color: var(--fx-blue-lit);
}

/* ============================================================================
   6 \xB7 FIT AND FINISH
   ============================================================================ */
/* Geist needs more room than the condensed face it replaces */
.eu-shell[data-fui] .eu-cd-power-box > span {
  gap: 7px;
}
.eu-shell[data-fui] .eu-cd-power-box strong {
  line-height: 1;
}
.eu-shell[data-fui] .eu-cd-mid-plate {
  gap: 5px;
  padding: 7px 8px;
}
.eu-shell[data-fui] .eu-cd-mid-plate strong {
  font-size: 12px;
}
.eu-shell[data-fui] .eu-kpi-top > span:first-child {
  white-space: nowrap;
}
.eu-shell[data-fui] .eu-kpi-top .eu-badge {
  letter-spacing: 0.03em;
  padding-inline: 6px;
}
.eu-shell[data-fui] .eu-crumb-btn {
  font: 600 9px/1 var(--eva-wide), sans-serif;
  letter-spacing: 0.03em;
  text-transform: uppercase;
  color: var(--fx-yellow-mid);
}
.eu-shell[data-fui] .eu-crumb-btn:hover {
  color: var(--fx-yellow);
}

/* mono carries no hue at all: the second series and the alarm are told apart by weight */
.eu-shell[data-theme="mono"] {
  --eu-blue: #b4b4b4;
  --eu-glow: none;
  --eu-alert-glow: none;
}
.eu-shell[data-theme="mono"] .eu-hero-jp {
  text-shadow: none;
}
.eu-shell[data-fui] .eu-kpi-val[data-tone="blue"] {
  color: var(--fx-blue-lit);
}
.eu-shell[data-fui] :is(button, a, input, textarea):focus-visible {
  outline: 1px solid var(--fx-yellow);
  outline-offset: 2px;
}

/* ============================================================================
   7 \xB7 BREATH
   The original packs its panels edge to edge. These themes open the gaps and
   the padding so each card stands alone on the black.
   ============================================================================ */
.eu-shell[data-fui] .eu-home-main {
  gap: 56px;
  padding-block: 56px 80px;
}
.eu-shell[data-fui] .eu-overview {
  gap: 48px;
}
.eu-shell[data-fui] .eu-main {
  gap: 32px;
  padding: 40px 44px 72px;
}
.eu-shell[data-fui] .eu-doc-view {
  gap: 28px;
}
.eu-shell[data-fui] .eu-showcase-chrome {
  padding: 0 4px 22px;
}
.eu-shell[data-fui] .eu-dash {
  --dash-gap: 24px;
  padding: 0;
}
.eu-shell[data-fui] .eu-dash-card-body.eu-stack-md {
  gap: 28px;
}
.eu-shell[data-fui] .eu-kpi-card {
  gap: 14px;
  padding: 28px 32px;
}
.eu-shell[data-fui] .eu-dash-bar {
  padding: 20px 32px;
}
.eu-shell[data-fui] :is(.eu-dash-card-head, .eu-panel-head) {
  padding: 32px 32px 6px;
}
.eu-shell[data-fui] :is(.eu-dash-card-body, .eu-dash-controls, .eu-dash-atf-wrap) {
  padding: 20px 32px 32px;
}
.eu-shell[data-fui] .eu-dash-controls {
  gap: 18px;
}
.eu-shell[data-fui] .eu-dash-card .eu-life-box {
  padding: 20px 32px 32px;
}
.eu-shell[data-fui] .eu-dash-card .eu-table :is(th, td):first-child {
  padding-left: 32px;
}
.eu-shell[data-fui] .eu-dash-card .eu-table :is(th, td):last-child {
  padding-right: 32px;
}
.eu-shell[data-fui] .eu-cd-grid {
  gap: 20px;
  padding: 28px 32px;
}
.eu-shell[data-fui] .eu-doc-header {
  padding: 28px 32px;
}
.eu-shell[data-fui] .eu-preview-stage {
  padding: 56px 32px;
}
.eu-shell[data-fui] .eu-install-box {
  padding: 20px 32px 32px;
}
.eu-shell[data-fui] .eu-type-cell {
  padding: 26px 28px;
}
.eu-shell[data-fui] .eu-dir-card {
  padding: 20px 24px;
}
.eu-shell[data-fui] .eu-hero-actions {
  gap: 14px;
}

/* selected and lit states: an outline at half strength, never a full-strength frame */
.eu-shell[data-fui] .eu-cd-power-box[data-lit="true"] {
  border-color: color-mix(in srgb, var(--cd-col) 45%, transparent);
}
.eu-shell[data-fui] .eu-cd-beam-top {
  opacity: 0.5;
}
.eu-shell[data-fui] :is(.eu-triad-mini, .eu-chamber-card)::before {
  background: var(--fx-overlay);
}


/* ---- vgpu post layer (components/evangelion/post): Modern and Mono only ----
   The layer spans the whole shell and clips; \`.eu-post-light\` carries half-res
   WebGPU bloom (screen-blended) anchored to scroll, while \`.eu-post-vignette\`
   and \`.eu-post-grain\` stay viewport-locked on zero-GPU compositor layers.
   No z-index on \`.eu-post\` itself, so the screen blend reaches the page. */
.eu-shell:has(> .eu-post) {
  position: relative;
}
.eu-post {
  position: absolute;
  inset: 0;
  overflow: clip;
  pointer-events: none;
}
.eu-post-light {
  position: absolute;
  top: 0;
  left: 0;
  z-index: 60;
  display: block;
  pointer-events: none;
  mix-blend-mode: screen;
  visibility: hidden;
}
.eu-post-vignette,
.eu-post-grain {
  position: fixed;
  z-index: 60;
  pointer-events: none;
  visibility: hidden;
}
.eu-post-vignette {
  inset: 0;
  background: radial-gradient(
    circle farthest-corner at 50% 50%,
    rgba(0, 0, 0, 0) 35%,
    rgba(0, 0, 0, 0.026) 50%,
    rgba(0, 0, 0, 0.091) 65%,
    rgba(0, 0, 0, 0.171) 80%,
    rgba(0, 0, 0, 0.223) 92%,
    rgba(0, 0, 0, 0.24) 100%
  );
}
.eu-post-grain {
  inset: -128px;
  background-repeat: repeat;
  background-size: 256px 256px;
  will-change: transform;
}
.eu-post[data-ready] > :is(.eu-post-light, .eu-post-vignette, .eu-post-grain) {
  visibility: visible;
}
/* moved into an open fullscreen overlay (data-bloom-cover), above its contents */
[data-bloom-cover] > :is(.eu-post-light, .eu-post-vignette, .eu-post-grain) {
  z-index: 2147483600;
  visibility: visible;
}
@media print {
  .eu-post,
  .eu-post-vignette,
  .eu-post-grain {
    display: none;
  }
}

/* mono: the card's warm paper whites go neutral */
.eu-shell[data-theme="mono"] .eu-ep-sub {
  color: rgba(242, 242, 242, 0.7);
  border-top-color: rgba(242, 242, 242, 0.35);
}
.eu-shell[data-theme="mono"] .eu-mono-top {
  color: rgba(228, 228, 228, 0.6);
}

/* phones: the generous desktop padding would leave a 250 px column, so it
   tightens to the same 16-18 px gutter everywhere. It sits last so it
   beats the desktop spacing rules above at equal specificity. */
@media (max-width: 600px) {
  .eu-shell[data-fui] .eu-main { gap: 20px; padding: 16px 12px 48px; }
  .eu-shell[data-fui] .eu-home-main { gap: 32px; padding-block: 24px 48px; }
  .eu-shell[data-fui] :is(.eu-doc-header, .eu-cd-grid, .eu-kpi-card) { padding: 20px 18px; }
  .eu-shell[data-fui] .eu-preview-stage { padding: 28px 14px; }
  .eu-shell[data-fui] .eu-dash-bar { padding: 16px 18px; }
  .eu-shell[data-fui] :is(.eu-dash-card-head, .eu-panel-head) { padding: 20px 18px 4px; }
  .eu-shell[data-fui] :is(.eu-dash-card-body, .eu-dash-controls, .eu-dash-atf-wrap, .eu-install-box, .eu-dash-card .eu-life-box) { padding: 16px 18px 20px; }
  .eu-shell[data-fui] .eu-dash-card .eu-table :is(th, td):first-child { padding-left: 18px; }
  .eu-shell[data-fui] .eu-dash-card .eu-table :is(th, td):last-child { padding-right: 18px; }
  .eu-shell[data-fui] :is(.eu-type-cell, .eu-dir-card) { padding: 16px 18px; }
}
`;var Wu=ge(st());function vd({theme:e="original",postProcessing:t=!0,className:a,children:n}){return(0,Wu.jsx)("div",{className:`eva-root ${""}`,children:(0,Wu.jsx)("div",{className:a?`eu-shell ${a}`:"eu-shell","data-theme":e==="original"?"amber":e,"data-fui":e==="original"?void 0:"","data-halation":!t||e==="mono"?"off":"on",children:(0,Wu.jsx)(Py,{value:e,children:(0,Wu.jsx)(eb,{enabled:t,children:n})})})})}var lb=`/* EvaSyncBlock and its parts (components/evangelion/sync/): phase synchronization. Original look first, then [data-fui] overrides.
   One drawing for every theme: SVG parts on a shared 1000-unit scale plus an
   HTML head and readout row. The themes change
   colour, face, weight and borders only.

   1 original \xB7 2 FUI (modern, --fx-* only) \xB7 3 mono tweaks. */

/* ============================================================================
   1 \xB7 ORIGINAL: the show's monitor. Orange frame and caps in outline boxes,
   pale-yellow traces, cream reference, red stepped alarm. Flat, no glow.
   ============================================================================ */
/* tokens live on the block and on every part, so a part works on its own */
.eu-sync,
.eu-sync-part {
  --sy-frame: var(--eu-accent, #f08724);
  --sy-frame-soft: rgba(240, 135, 36, 0.34);
  --sy-grid: rgba(240, 135, 36, 0.2);
  --sy-ink: #f4e8dc;
  --sy-muted: rgba(244, 232, 220, 0.58);
  --sy-bg: #060405;
  --sy-ref: #f4e8dc;
  --sy-lock: #f3d76a;
  --sy-drift: #f08724;
  --sy-out: #e31c18;
  --sy-out-ink: #3a0603;
  --sy-mint: #5ee39b;
  --sy-band: rgba(94, 227, 155, 0.1);
  --sy-band-edge: rgba(94, 227, 155, 0.55);
  --sy-label: var(--eva-telop), "Barlow Condensed", sans-serif;
  --sy-num: var(--eva-display), "League Gothic", sans-serif;
  --sy-mono: var(--eva-mono), monospace;
  --sy-jp: var(--eva-mincho), serif;
}
.eu-sync-part { font-family: var(--sy-label); }

.eu-sync {
  width: 100%;
  display: flex;
  flex-direction: column;
  background: var(--sy-bg);
  border: 2px solid var(--sy-frame);
  color: var(--sy-ink);
  font-family: var(--sy-label);
}

/* ---- head ---- */
.eu-sync-head {
  display: flex;
  align-items: center;
  gap: 14px;
  padding: 10px 12px;
  border-bottom: 2px solid var(--sy-frame);
}
.eu-sync-title {
  display: inline-flex;
  align-items: baseline;
  gap: 8px;
  padding: 3px 10px 2px;
  border: 2px solid var(--sy-frame);
  border-radius: 6px;
  color: var(--sy-frame);
  font: 700 18px/1 var(--sy-label);
  letter-spacing: 0.06em;
}
.eu-sync-title-jp { font: 800 15px/1 var(--sy-jp); letter-spacing: 0.04em; }
.eu-sync-source {
  display: flex;
  flex-direction: column;
  gap: 3px;
  min-width: 0;
  color: var(--sy-frame);
  font: 700 13px/1.05 var(--sy-label);
  letter-spacing: 0.06em;
}
.eu-sync-meta { color: var(--sy-muted); font: 400 11px/1 var(--sy-mono); letter-spacing: 0.04em; }
.eu-sync-plate {
  display: inline-block;
  padding: 5px 10px 4px;
  border: 2px solid currentColor;
  font: 700 15px/1 var(--sy-label);
  letter-spacing: 0.08em;
  white-space: nowrap;
}
.eu-sync-plate i { margin-left: 6px; font: 800 13px/1 var(--sy-jp); font-style: normal; }
.eu-sync-head .eu-sync-plate { margin-left: auto; }
.eu-sync-plate[data-tone="neutral"] { color: var(--sy-muted); }
.eu-sync-plate[data-tone="ok"] { color: var(--sy-mint); }
.eu-sync-plate[data-tone="warn"] { color: var(--sy-drift); }
.eu-sync-plate[data-tone="alert"] { color: var(--sy-out-ink); background: var(--sy-out); border-color: var(--sy-out); }

/* ---- readouts ---- */
.eu-sync-readouts {
  display: grid;
  grid-template-columns: repeat(4, minmax(0, 1fr));
  border-bottom: 2px solid var(--sy-frame);
}
.eu-sync-ro {
  display: flex;
  flex-direction: column;
  gap: 2px;
  padding: 8px 12px 9px;
  min-width: 0;
}
.eu-sync-readouts > .eu-sync-ro + .eu-sync-ro { border-left: 1px solid var(--sy-frame-soft); }
.eu-sync-ro-k {
  color: var(--sy-frame);
  font: 700 12px/1 var(--sy-label);
  letter-spacing: 0.08em;
  white-space: nowrap;
}
.eu-sync-ro-k i { margin-left: 5px; font: 800 10px/1 var(--sy-jp); font-style: normal; color: var(--sy-muted); }
.eu-sync-ro-v {
  display: flex;
  align-items: baseline;
  gap: 2px;
  color: var(--sy-ink);
  font-variant-numeric: tabular-nums;
}
.eu-sync-ro-v b { font: 400 40px/1 var(--sy-num); letter-spacing: 0.01em; }
.eu-sync-ro-v small { font: 700 15px/1 var(--sy-label); color: var(--sy-muted); }
.eu-sync-ro-sub {
  min-height: 1em;
  color: var(--sy-muted);
  font: 400 11px/1 var(--sy-mono);
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
}
.eu-sync-ro[data-tone="ok"] .eu-sync-ro-v { color: var(--sy-mint); }
.eu-sync-ro[data-tone="warn"] .eu-sync-ro-v { color: var(--sy-drift); }
.eu-sync-ro[data-tone="alert"] .eu-sync-ro-v { color: var(--sy-out); }

/* ---- the drawing ---- */
.eu-sync-scroll { overflow-x: auto; padding: 12px 12px 6px; }
/* plot and scope side by side at 470:480 with a 50-unit gap, strips under
   them, so every part keeps the 1000-unit scale of the strips */
.eu-sync-plots { display: grid; grid-template-columns: minmax(0, 1fr); min-width: 640px; }
.eu-sync-plots[data-plot][data-scope] { grid-template-columns: minmax(0, 470fr) minmax(0, 480fr); column-gap: 5%; }
.eu-sync-plots-wide { grid-column: 1 / -1; }
.eu-sync-svg { display: block; width: 100%; height: auto; overflow: visible; }
.eu-sync-svg text { fill: var(--sy-muted); }
.eu-sync-cap {
  fill: var(--sy-frame) !important;
  font: 700 12px var(--sy-label);
  letter-spacing: 0.1em;
}
.eu-sync-cap-jp { font: 800 10px var(--sy-jp); letter-spacing: 0.04em; }
.eu-sync-lbl { fill: var(--sy-ink) !important; font: 700 12px var(--sy-label); letter-spacing: 0.06em; }
.eu-sync-num { font: 400 11px var(--sy-mono); }
.eu-sync-num[data-zero] { fill: var(--sy-ink) !important; }
.eu-sync-unit { font: 700 10px var(--sy-label); letter-spacing: 0.1em; }

.eu-sync-axis { stroke: var(--sy-frame); stroke-width: 2; }
.eu-sync-tick { stroke: var(--sy-frame); stroke-width: 1.2; }
.eu-sync-tick[data-zero] { stroke: var(--sy-ink); stroke-width: 2; }
.eu-sync-band { fill: var(--sy-band); }
.eu-sync-limit { stroke: var(--sy-band-edge); stroke-width: 1.5; }

.eu-sync-scope-bg { fill: none; }
.eu-sync-scope-frame { fill: none; stroke: var(--sy-frame); stroke-width: 1.5; }
.eu-sync-grid { stroke: var(--sy-grid); stroke-width: 1; }
.eu-sync-grid[data-zero] { stroke: var(--sy-frame-soft); stroke-width: 1.2; }

/* traces: cream reference under, channels over */
.eu-sync-ref { fill: none; stroke: var(--sy-ref); stroke-width: 3; stroke-linejoin: round; }
.eu-sync-trace,
.eu-sync-fan,
.eu-sync-hist { fill: none; stroke: var(--sy-lock); stroke-width: 1.3; stroke-linejoin: round; stroke-linecap: round; }
.eu-sync-end { fill: var(--sy-lock); }
.eu-sync-trace[data-state="drift"],
.eu-sync-fan-row[data-state="drift"] .eu-sync-fan { stroke: var(--sy-drift); stroke-width: 1.5; }
.eu-sync-fan-row[data-state="drift"] .eu-sync-end { fill: var(--sy-drift); }
.eu-sync-trace[data-state="out"],
.eu-sync-fan-row[data-state="out"] .eu-sync-fan { stroke: var(--sy-out); stroke-width: 1.8; }
.eu-sync-fan-row[data-state="out"] .eu-sync-end { fill: var(--sy-out); }
.eu-sync-fan-row[data-state="out"] .eu-sync-lbl { fill: var(--sy-out) !important; }

/* history strips */
.eu-sync-strip { fill: none; stroke: var(--sy-frame-soft); stroke-width: 1; }
.eu-sync-zero { stroke: var(--sy-grid); stroke-width: 1; }
.eu-sync-edge { stroke: var(--sy-band-edge); stroke-width: 1; opacity: 0.5; }
.eu-sync-now { stroke: var(--sy-frame); stroke-width: 2; }
.eu-sync-hist { stroke-width: 1.6; }
.eu-sync-hist[data-out] { stroke: var(--sy-out); stroke-width: 2; }
.eu-sync-val { fill: var(--sy-ink) !important; font: 400 15px var(--sy-mono); font-variant-numeric: tabular-nums; }
.eu-sync-row[data-state="drift"] .eu-sync-val { fill: var(--sy-drift) !important; }
.eu-sync-row[data-state="out"] .eu-sync-val { fill: var(--sy-out) !important; }
.eu-sync-row[data-state="out"] .eu-sync-lbl { fill: var(--sy-out) !important; }
.eu-sync-row[data-state="out"] .eu-sync-strip { stroke: var(--sy-out); }

/* per-channel stepped tag */
.eu-sync-tag rect { fill: none; stroke: var(--sy-frame-soft); stroke-width: 1.5; }
.eu-sync-tag text { font: 700 12px var(--sy-label); letter-spacing: 0.08em; }
.eu-sync-tag-jp { font: 800 11px var(--sy-jp); letter-spacing: 0.02em; }
.eu-sync-row[data-state="lock"] .eu-sync-tag text { fill: var(--sy-mint); }
.eu-sync-row[data-state="drift"] .eu-sync-tag rect { stroke: var(--sy-drift); }
.eu-sync-row[data-state="drift"] .eu-sync-tag text { fill: var(--sy-drift); }
.eu-sync-row[data-state="out"] .eu-sync-tag rect { fill: var(--sy-out); stroke: var(--sy-out); }
.eu-sync-row[data-state="out"] .eu-sync-tag text { fill: var(--sy-out-ink); }

/* big alarm plate over the scope, shown only when a channel is out */
.eu-sync-alarm { display: none; }
.eu-sync-scope[data-state="out"] .eu-sync-alarm { display: inline; }
.eu-sync-alarm rect { fill: var(--sy-out); stroke: var(--sy-out); stroke-width: 2; }
.eu-sync-alarm text { fill: var(--sy-out-ink) !important; font: 700 22px var(--sy-label); letter-spacing: 0.08em; }
.eu-sync-alarm .eu-sync-alarm-jp { font: 800 16px var(--sy-jp); letter-spacing: 0.12em; }

/* stepped blink: on / off, never a fade */
@keyframes eu-sync-blink {
  0%, 62% { opacity: 1; }
  63%, 100% { opacity: 0.22; }
}
.eu-sync-scope[data-state="out"] .eu-sync-alarm,
.eu-sync-row[data-state="out"] .eu-sync-tag { animation: eu-sync-blink calc(var(--eu-beat, 500ms) * 2) steps(1, end) infinite; }
@media (prefers-reduced-motion: reduce) {
  .eu-sync-scope[data-state="out"] .eu-sync-alarm,
  .eu-sync-row[data-state="out"] .eu-sync-tag { animation: none; }
}

@media (max-width: 720px) {
  .eu-sync-head { flex-wrap: wrap; }
  .eu-sync-head .eu-sync-plate { margin-left: 0; }
  .eu-sync-readouts { grid-template-columns: repeat(2, minmax(0, 1fr)); }
  .eu-sync-readouts > .eu-sync-ro:nth-child(3) { border-left: 0; }
  .eu-sync-readouts > .eu-sync-ro:nth-child(n + 3) { border-top: 1px solid var(--sy-frame-soft); }
  .eu-sync-ro-v b { font-size: 32px; }
  .eu-sync-ro-k { white-space: normal; line-height: 1.25; }
  .eu-sync-ro-k i { margin-left: 0; display: inline-block; }
}

/* ============================================================================
   2 \xB7 FUI (modern): Sera zinc card, Geist, hairlines. Amber live data,
   vermilion alarm, the blue second series for the reference.
   ============================================================================ */
.eu-shell[data-fui] :is(.eu-sync, .eu-sync-part) {
  --sy-frame: var(--fx-grey);
  --sy-frame-soft: var(--fx-line-2);
  --sy-grid: var(--fx-line);
  --sy-ink: var(--fx-white);
  --sy-muted: var(--fx-grey);
  --sy-bg: var(--fx-card);
  --sy-ref: var(--fx-blue-lit);
  --sy-lock: var(--fx-yellow-mid);
  --sy-drift: var(--fx-yellow);
  --sy-out: var(--fx-red);
  --sy-out-ink: var(--fx-ink);
  --sy-mint: var(--fx-grey);
  --sy-band: var(--fx-off);
  --sy-band-edge: var(--fx-grey-mid);
  --sy-label: var(--eva-wide), ui-sans-serif, sans-serif;
  --sy-num: var(--eva-geist), ui-sans-serif, sans-serif;
  --sy-mono: var(--eva-geist-mono), ui-monospace, monospace;
}
.eu-shell[data-fui] .eu-sync {
  border: 0;
  border-radius: var(--fx-radius-card);
}
.eu-shell[data-fui] .eu-sync-head,
.eu-shell[data-fui] .eu-sync-readouts { border-bottom: 1px solid var(--fx-line); }
.eu-shell[data-fui] .eu-sync-head { padding: 14px 16px; }
.eu-shell[data-fui] .eu-sync-title {
  padding: 0;
  border: 0;
  border-radius: 0;
  color: var(--fx-white);
  font: 600 13px/1 var(--sy-label);
  letter-spacing: 0.12em;
}
.eu-shell[data-fui] .eu-sync-title-jp { color: var(--fx-grey); font-size: 12px; }
.eu-shell[data-fui] .eu-sync-source { color: var(--fx-grey); font: 500 10px/1.2 var(--sy-label); letter-spacing: 0.1em; }
.eu-shell[data-fui] .eu-sync-meta { color: var(--fx-grey-mid); font: 400 10px/1 var(--sy-mono); letter-spacing: 0; }
.eu-shell[data-fui] .eu-sync-plate {
  padding: 5px 9px;
  border-width: 1px;
  font: 500 10px/1 var(--sy-label);
  letter-spacing: 0.12em;
}
.eu-shell[data-fui] .eu-sync-plate i { font-size: 11px; }
.eu-shell[data-fui] .eu-sync-plate:is([data-tone="ok"], [data-tone="neutral"]) { color: var(--fx-grey); border-color: var(--fx-line-2); }
.eu-shell[data-fui] .eu-sync-plate[data-tone="warn"] { color: var(--fx-yellow); border-color: var(--fx-yellow-mid); }
.eu-shell[data-fui] .eu-sync-ro { padding: 12px 16px; gap: 4px; }
.eu-shell[data-fui] .eu-sync-readouts > .eu-sync-ro + .eu-sync-ro { border-left-color: var(--fx-line); }
.eu-shell[data-fui] .eu-sync-ro-k { color: var(--fx-grey); font: 500 10px/1 var(--sy-label); letter-spacing: 0.12em; }
.eu-shell[data-fui] .eu-sync-ro-k i { color: var(--fx-grey-mid); }
.eu-shell[data-fui] .eu-sync-ro-v b { font: 600 30px/1.05 var(--sy-num); letter-spacing: -0.02em; }
.eu-shell[data-fui] .eu-sync-ro-v small { font: 500 12px/1 var(--sy-label); }
.eu-shell[data-fui] .eu-sync-ro-sub { font-size: 10px; color: var(--fx-grey-mid); }
.eu-shell[data-fui] .eu-sync-scroll { padding: 16px 16px 10px; }

.eu-shell[data-fui] .eu-sync-cap { fill: var(--fx-grey) !important; font: 500 10px var(--sy-label); letter-spacing: 0.14em; }
.eu-shell[data-fui] .eu-sync-cap-jp { fill: var(--fx-grey-mid); }
.eu-shell[data-fui] .eu-sync-lbl { font: 500 11px var(--sy-label); letter-spacing: 0.08em; }
.eu-shell[data-fui] .eu-sync-num { font: 400 10px var(--sy-mono); fill: var(--fx-grey-mid); }
.eu-shell[data-fui] .eu-sync-unit { font: 500 9px var(--sy-label); letter-spacing: 0.12em; fill: var(--fx-grey-mid); }
.eu-shell[data-fui] .eu-sync-axis { stroke: var(--fx-grey-mid); stroke-width: 1; }
.eu-shell[data-fui] .eu-sync-tick { stroke: var(--fx-grey-mid); stroke-width: 1; }
.eu-shell[data-fui] .eu-sync-tick[data-zero] { stroke: var(--fx-white); stroke-width: 1.5; }
.eu-shell[data-fui] .eu-sync-limit { stroke-width: 1; }
.eu-shell[data-fui] .eu-sync-scope-bg { fill: var(--fx-plate); }
.eu-shell[data-fui] .eu-sync-scope-frame { stroke: var(--fx-line-2); stroke-width: 1; }
.eu-shell[data-fui] .eu-sync-grid[data-zero] { stroke: var(--fx-line-2); stroke-width: 1; }
.eu-shell[data-fui] .eu-sync-ref { stroke-width: 2; }
.eu-shell[data-fui] .eu-sync-trace,
.eu-shell[data-fui] .eu-sync-fan { stroke-width: 1; }
.eu-shell[data-fui] .eu-sync-trace[data-state="drift"],
.eu-shell[data-fui] .eu-sync-fan-row[data-state="drift"] .eu-sync-fan { stroke-width: 1.2; }
.eu-shell[data-fui] .eu-sync-trace[data-state="out"],
.eu-shell[data-fui] .eu-sync-fan-row[data-state="out"] .eu-sync-fan { stroke-width: 1.4; }
.eu-shell[data-fui] .eu-sync-strip { fill: var(--fx-plate); stroke: var(--fx-line); }
.eu-shell[data-fui] .eu-sync-now { stroke: var(--fx-grey-mid); stroke-width: 1; }
.eu-shell[data-fui] .eu-sync-hist { stroke-width: 1.2; }
.eu-shell[data-fui] .eu-sync-hist[data-out] { stroke-width: 1.5; }
.eu-shell[data-fui] .eu-sync-val { font: 500 13px var(--sy-mono); }
.eu-shell[data-fui] .eu-sync-row[data-state="out"] .eu-sync-strip { stroke: var(--fx-frame-mid); }
.eu-shell[data-fui] .eu-sync-tag rect { stroke: var(--fx-line-2); stroke-width: 1; }
.eu-shell[data-fui] .eu-sync-tag text { font: 500 10px var(--sy-label); letter-spacing: 0.12em; }
.eu-shell[data-fui] .eu-sync-row[data-state="lock"] .eu-sync-tag text { fill: var(--fx-grey); }
.eu-shell[data-fui] .eu-sync-row[data-state="drift"] .eu-sync-tag rect { stroke: var(--fx-yellow-mid); }
.eu-shell[data-fui] .eu-sync-alarm rect { stroke-width: 0; }
.eu-shell[data-fui] .eu-sync-alarm text { font: 600 18px var(--sy-label); letter-spacing: 0.1em; }
.eu-shell[data-fui] .eu-sync-alarm .eu-sync-alarm-jp { font-size: 14px; }

/* ============================================================================
   3 \xB7 MONO: greys only. Escalation reads as brightness and weight:
   dim lock, light drift, white out; the reference a mid-grey heavy line.
   ============================================================================ */
.eu-shell[data-theme="mono"] :is(.eu-sync, .eu-sync-part) {
  --sy-ref: #8a8a8a;
  --sy-lock: #5f5f5f;
  --sy-drift: #b4b4b4;
  --sy-out: #ffffff;
  --sy-out-ink: #0a0a0a;
}
.eu-shell[data-theme="mono"] .eu-sync-ref { stroke-width: 2.6; }
.eu-shell[data-theme="mono"] .eu-sync-trace[data-state="out"],
.eu-shell[data-theme="mono"] .eu-sync-fan-row[data-state="out"] .eu-sync-fan { stroke-width: 1.8; }
.eu-shell[data-theme="mono"] .eu-sync-hist[data-out] { stroke-width: 2; }
.eu-shell[data-theme="mono"] .eu-sync-row[data-state="out"] .eu-sync-strip { stroke: #8a8a8a; }

/* phones: the plot, the scope and the strips stack at the full column width
   instead of scrolling a 640 px drawing sideways. The plot and the scope
   shrink to about 0.7 of their drawing, so their type is drawn larger to
   land at its usual size; the strips re-lay themselves out (data-compact). */
@media (max-width: 600px) {
  .eu-sync-plots { min-width: 0; }
  .eu-sync-plots[data-plot][data-scope] { grid-template-columns: minmax(0, 1fr); row-gap: 18px; }
  .eu-sync-scroll { overflow-x: visible; }
  .eu-shell :is(.eu-sync-phase, .eu-sync-scope) :is(.eu-sync-cap, .eu-sync-unit, .eu-sync-lbl) { font-size: 15px !important; }
  .eu-shell :is(.eu-sync-phase, .eu-sync-scope) .eu-sync-num { font-size: 14px !important; }
  .eu-shell :is(.eu-sync-phase, .eu-sync-scope) .eu-sync-cap-jp { font-size: 13px !important; }
}
`;var wt=ge(st());function ub({label:e,labelJp:t,value:a,unit:n,caption:l,tone:u="default",className:i,...r}){return(0,wt.jsxs)("div",{...r,className:["eu-sync-ro","eu-sync-part",i].filter(Boolean).join(" "),"data-tone":u,children:[e!=null||t!=null?(0,wt.jsxs)("span",{className:"eu-sync-ro-k",children:[e,t!=null?(0,wt.jsxs)(wt.Fragment,{children:[e!=null?" ":null,(0,wt.jsx)("i",{children:t})]}):null]}):null,a!=null||n!=null?(0,wt.jsxs)("span",{className:"eu-sync-ro-v","data-bloom":"text",children:[a!=null?(0,wt.jsx)("b",{children:a}):null,n!=null?(0,wt.jsx)("small",{children:n}):null]}):null,l!=null?(0,wt.jsx)("span",{className:"eu-sync-ro-sub",children:l}):null]})}var On=ge(st()),Cw={neutral:"STANDBY",ok:"NOMINAL",warn:"WARNING",alert:"ALERT"};function ib({tone:e="neutral",label:t,labelJp:a,live:n=!0,className:l,...u}){let i=t===void 0?Cw[e]:t;return(0,On.jsxs)("div",{role:n?"status":void 0,"aria-live":n?"polite":void 0,...u,className:["eu-sync-plate","eu-sync-part",l].filter(Boolean).join(" "),"data-tone":e,children:[i,a!=null?(0,On.jsxs)(On.Fragment,{children:[i!=null?" ":null,(0,On.jsx)("i",{children:a})]}):null]})}var Et=ge(st()),Dw=`
 :host{display:block;min-width:0;max-width:100%;color-scheme:dark}
 *,*::before,*::after{box-sizing:border-box}
 .eva-root,.eu-shell{min-height:0;background:transparent}
 .eva-root{--eva-display:Arial,sans-serif;--eva-telop:Arial,sans-serif;--eva-wide:Arial,sans-serif;--eva-mono:Consolas,'Liberation Mono',monospace}
 .summary{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:8px}
 .summary .eu-sync-ro{min-width:0;margin:0;padding:6px 9px;border:0;border-bottom:1px solid var(--eu-border-soft);background:transparent}
 .summary .eu-sync-ro-k{line-height:1.28;overflow-wrap:anywhere;letter-spacing:.04em}
 .summary .eu-sync-ro-v{font-variant-numeric:tabular-nums;font-size:26px;line-height:1.04}
 .summary .eu-sync-plate{grid-column:1/-1;justify-self:start;max-width:100%;overflow-wrap:anywhere;white-space:normal;text-align:left;line-height:1.35}
 .range-label{display:block;margin-bottom:5px;font:11px var(--eva-mono);color:#e4c4a8}
 .eu-seg{flex-wrap:nowrap;max-width:100%}
 .eu-seg-item{flex:1;min-width:0;padding-inline:12px;min-height:37px;font-size:12px}
 .eu-seg-item:focus-visible{outline:2px solid #83e6ba;outline-offset:-3px}
 .eu-sync-part{animation:none}
 @media(prefers-reduced-motion:reduce){*,*::before,*::after{transition:none!important;animation:none!important}}
 @media(max-width:450px){.summary .eu-sync-ro{padding:7px}.summary .eu-sync-ro-k{font-size:10px}.eu-seg-item{padding-inline:10px}}
 @media print{:host{display:none!important}}
`,rb=["ward-total","ward-room-count","ward-day-events"].map(e=>document.getElementById(e)),ob=document.getElementById("ward-status"),hd=document.querySelector("#ward-span"),cb=hd?.closest("label"),sb=document.getElementById("ward-refresh");function fb(e){let t=e.attachShadow({mode:"open"}),a=document.createElement("style");a.textContent=ab+nb+lb+Dw;let n=document.createElement("div");return t.append(a,n),(0,db.createRoot)(n)}if(rb.every(Boolean)&&ob&&hd&&cb&&sb){let i=function(){return JSON.stringify({values:e.map(s=>s.textContent),text:t.textContent,valid:t.dataset.loaded==="true",error:t.classList.contains("ward-error")})},r=function(s){let m=new MutationObserver(s);for(let p of[...e,t])m.observe(p,{childList:!0,characterData:!0,subtree:!0,attributes:!0,attributeFilter:["class","data-loaded"]});return()=>m.disconnect()},o=function(){let s=JSON.parse((0,zl.useSyncExternalStore)(r,i));return(0,zl.useLayoutEffect)(()=>{let m=e.map(p=>p.parentElement).concat(t);return m.forEach(p=>p.style.display="none"),()=>m.forEach(p=>p.style.removeProperty("display"))},[]),(0,Et.jsx)(vd,{postProcessing:!1,children:(0,Et.jsxs)("div",{className:"summary",children:[["\u0412 \u043E\u0442\u0434\u0435\u043B\u0435\u043D\u0438\u0438 \u0441\u0435\u0433\u043E\u0434\u043D\u044F","\u041F\u0430\u043B\u0430\u0442 \u0437\u0430\u043D\u044F\u0442\u043E","\u0421\u043E\u0431\u044B\u0442\u0438\u0439 \u0441\u0435\u0433\u043E\u0434\u043D\u044F"].map((m,p)=>(0,Et.jsx)(ub,{label:m,value:s.valid?s.values[p]:"\u2014"},m)),(0,Et.jsx)(ib,{label:s.text,tone:s.error?"alert":s.valid?"ok":"neutral"})]})})},c=function(s){!s||s===a.value||!Array.from(a.options).some(m=>m.value===s)||(a.value=s,a.dispatchEvent(new Event("change",{bubbles:!0})))},h=function(){let s=(0,zl.useSyncExternalStore)(f,()=>a.value);return(0,zl.useLayoutEffect)(()=>(n.style.display="none",()=>n.style.removeProperty("display")),[]),(0,Et.jsxs)(vd,{postProcessing:!1,children:[(0,Et.jsx)("span",{className:"range-label",id:"eva-range-label",children:"\u041C\u0430\u0441\u0448\u0442\u0430\u0431 (\u0434\u043D\u0438)"}),(0,Et.jsx)($y,{className:"eu-seg","aria-labelledby":"eva-range-label",value:s,onValueChange:c,children:Array.from(a.options,m=>(0,Et.jsx)(Iy,{className:"eu-seg-item",value:m.value,children:m.value},m.value))})]})},e=rb,t=ob,a=hd,n=cb,l=document.createElement("section");l.id="eva-ward-summary",l.setAttribute("aria-label","\u0421\u0432\u043E\u0434\u043A\u0430 \u043E\u0442\u0434\u0435\u043B\u0435\u043D\u0438\u044F"),sb.before(l);let u=document.createElement("div");u.id="eva-ward-range",n.after(u);let f=s=>(a.addEventListener("change",s),()=>a.removeEventListener("change",s));fb(l).render((0,Et.jsx)(o,{})),fb(u).render((0,Et.jsx)(h,{}))}})();
