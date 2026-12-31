// O kit de interface que o agent-vision 0.44.0 entrega às telas de plugin (app/src/plugin-kit), montado. Só para os testes: não edite à mão.
(function(){var e=Object.defineProperty,t=(e,t,n)=>()=>{if(n)throw n[0];try{return e&&(t=e(e=0)),t}catch(e){throw n=[e],e}},n=(t,n)=>{let r=Object.setPrototypeOf({},null);for(var i in t)e(r,i,{get:t[i],enumerable:!0});return n&1||e(r,Symbol.toStringTag,{value:`Module`}),n&2?r:Object.preventExtensions(r)};function r(e){return{"data-open":e?``:void 0,"data-closed":e?void 0:``}}function i(e){return{"data-checked":e===!0?``:void 0,"data-unchecked":e===!1?``:void 0,"data-indeterminate":e===`indeterminate`?``:void 0}}var a=/[\s%]/;function o(e){return a.test(e)?e.replace(/[\s%]/g,encodeURIComponent):e}var s=t((()=>{}));s();var c=new WeakMap,l,u=0;function d(e){u++;try{e()}finally{u--}}var f=()=>u>0;function p(e){let t=l,n={starts:[]};l=n;let r;try{r=e()}finally{l=t}return c.set(r,n),t?t.starts.push(()=>(g(r),()=>_(r))):typeof document<`u`&&g(r),r}function m(e){l&&l.starts.push(e)}function h(e,t){let n=l,r={starts:[]};l=r;try{t()}finally{l=n}let i=c.get(e);if(i){i.starts.push(...r.starts);for(let e of i.stops?r.starts:[]){let t=e();t&&i.stops.push(t)}}}function g(e){let t=c.get(e);if(!t||t.stops)return;let n=t.stops=[];for(let e of t.starts){let t=e();t&&n.push(t)}}function _(e){let t=c.get(e),n=t?.stops;n&&(t.stops=void 0,n.forEach(e=>e()))}function v(e){_(e),c.delete(e)}s();var y=Symbol.for(`ui-sdk.controller.attach`),b=Symbol.for(`ui-sdk.controller.detach`),x=Symbol.for(`ui-sdk.controller.attached`);function S(e){return!!e?.[x]}function C(e,t){e?.[y]?.(t)}function w(e,t){e?.[b]?.(t)}var T=e=>typeof e==`string`&&/^[a-z]/.test(e)&&!/^(internal|then|toJSON)$/.test(e)&&!(e in{});function E(){let e,t=new Map,n=t=>t===`internal`?void 0:e?.[t],r=r=>{let i=t.get(r);return i||(i=(...t)=>{let i=n(r);if(typeof i==`function`)return i.apply(e,t)},t.set(r,i),i)},i=t=>{if(!e)return T(t)?r(t):void 0;let i=n(t);return typeof i==`function`?r(t):i},a=t=>t!==`internal`&&!!e&&Object.hasOwn(e,t),o=new Map,s=t=>e?.subscribe?.(t),c=()=>o.forEach((e,t)=>{e?.(),o.set(t,s(t)),t()});function l(e){return o.has(e)||o.set(e,s(e)),()=>{o.get(e)?.(),o.delete(e)}}return new Proxy(Object.create(null),{get(t,n){return n===y?t=>{e=t,c()}:n===x?e!==void 0:n===b?t=>{e===t&&(e=void 0,c())}:n===`subscribe`?l:i(n)},has:(e,t)=>a(t),ownKeys:()=>e?Reflect.ownKeys(e).filter(a):[],getOwnPropertyDescriptor:(e,t)=>a(t)?{value:i(t),enumerable:!0,configurable:!0}:void 0})}function D(e,t){let n=e.options().controller,r=!1;m(()=>(r=!0,C(n,t),()=>{r=!1,w(n,t)})),e.onOptions(({controller:e})=>{e!==n&&(w(n,t),n=e,r&&C(e,t))})}var O=new WeakMap;function k(e,t){let n=O.get(e);n||O.set(e,n=[]),n.push(t)}function A(e,t,n){k(e.store,{from:`options`,keys:t,derive:n})}function j(e,t,n,{live:r=!0}={}){let{store:i}=e;k(i,{from:`state`,keys:t,derive:n}),i.subscribe(e=>{if(e&&!r)return;let t=n(i.get());t&&i.set(t)})}function M(e,t,n,r){let i=O.get(e);if(!i)return n;let a=n??{},o=!n,s=!!n;for(let c=0;c<i.length;c++){let l=i[c];if(!n&&l.from===`state`)continue;let u=s?{...r,...a}:r,d=l.from===`state`?e.view(u,()=>l.derive(u)):l.derive(a,r,t);if(d||l.from!==`options`){o||=(a={...a},!0);for(let e=0;e<l.keys.length;e++){let t=l.keys[e];d&&t in d?(a[t]=d[t],s=!0):l.from===`state`&&(a[t]=u[t],s=!0)}}}return s?a:void 0}var N=e=>O.has(e);function P(e,t,n,r){return e.addEventListener(t,n,r),()=>e.removeEventListener(t,n,r)}function F(e,t,n,r=!1){let i=R.get(e);i||R.set(e,i=new Map);let a=r?`${t} capture`:t,o=i.get(a);if(!o){let n=new Set;o={listeners:n,dispatch:e=>{for(let t of[...n])if(n.has(t))try{t(e)}catch(e){typeof reportError==`function`?reportError(e):setTimeout(()=>{throw e})}}},i.set(a,o),e.addEventListener(t,o.dispatch,r)}let{listeners:s,dispatch:c}=o,l=n;return s.add(l),()=>{s.delete(l),!s.size&&i.get(a)===o&&(i.delete(a),e.removeEventListener(t,c,r))}}function I(e){let t=`nativeEvent`in e?e.nativeEvent:e;return t.isComposing===!0||t.keyCode===229}function L(e){return e instanceof HTMLElement?e.isContentEditable||/^(INPUT|TEXTAREA|SELECT)$/.test(e.tagName):!1}var R,ee,z=t((()=>{R=new WeakMap,ee=()=>new Event(`select`,{cancelable:!0})}));function B(){return W&&(/iP(hone|ad|od)/.test(navigator.platform)||navigator.platform===`MacIntel`&&navigator.maxTouchPoints>1)}function V(){return W&&/Android/i.test(navigator.userAgent)}function H(e){return!!e&&W&&getComputedStyle(e).direction===`rtl`}function U(e,t){return typeof CSS<`u`&&typeof CSS.supports==`function`&&CSS.supports(e,t)}var W,G=t((()=>{W=typeof window<`u`&&typeof document<`u`}));z(),G();function te(){return W&&typeof HTMLElement.prototype.showPopover==`function`}var K=new Set;function q(e){let t=new WeakRef(e);return K.add(t),()=>{K.delete(t)}}function ne(e){if(e){for(let t of K){let n=t.deref();n?n(e):K.delete(t)}return e}return W&&!te()?document.body:null}var re=new WeakMap;function ie(e,t){re.set(e,t)}function ae(e){let t=re.get(e)?.();return t?.isConnected?t:void 0}function oe(e,t){let n=t;for(;n&&!e.contains(n);){let e=re.get(n)?.();n=e?.isConnected?e:n.parentNode??n.host}return!!n}function J(e=document){let t=e.activeElement;for(;t?.shadowRoot?.activeElement;)t=t.shadowRoot.activeElement;return t}function se(e){let t=[e],n=e;for(;n;){let e=n.assignedSlot??n.parentNode??n.host;e&&e!==n.parentNode&&t.push(e),n=e}return t}function Y(e,t){return se(t).some(t=>e.contains(t))}function ce(e,t){for(let n of se(e)){let e=n.closest?.(t);if(e)return e}return null}function le(){return typeof matchMedia==`function`&&matchMedia(`(prefers-reduced-motion: reduce)`).matches}var ue,de;function fe(){return ue?ue===`apple`:de??=W&&/Mac|iPhone|iPad|iPod/.test(navigator.platform||navigator.userAgent)}function pe(){return ue===`apple`}var me={alt:`Alt`,option:`Alt`,opt:`Alt`,shift:`Shift`,ctrl:`Control`,control:`Control`,cmd:`Meta`,command:`Meta`,meta:`Meta`,backspace:`Backspace`,delete:`Delete`,del:`Delete`,enter:`Enter`,return:`Enter`,escape:`Escape`,esc:`Escape`,tab:`Tab`,space:`Space`,up:`ArrowUp`,down:`ArrowDown`,left:`ArrowLeft`,right:`ArrowRight`,arrowup:`ArrowUp`,arrowdown:`ArrowDown`,arrowleft:`ArrowLeft`,arrowright:`ArrowRight`,home:`Home`,end:`End`,pageup:`PageUp`,pagedown:`PageDown`};function he(e,t){return e.split(`+`).map(e=>{let n=e.toLowerCase();return n===`mod`?t?`Meta`:`Control`:me[n]?me[n]:e.length>1?e[0].toUpperCase()+e.slice(1):e.toUpperCase()}).join(`+`)}function ge(e,t=fe()){return et(e).map(e=>he(e,t)).join(` `)}var _e={Meta:`⌘`,Control:`⌃`,Alt:`⌥`,Shift:`⇧`,Backspace:`⌫`,Delete:`⌦`,Enter:`↩`,Escape:`⎋`,Tab:`⇥`,Space:`␣`,ArrowUp:`↑`,ArrowDown:`↓`,ArrowLeft:`←`,ArrowRight:`→`,PageUp:`⇞`,PageDown:`⇟`,Home:`↖`,End:`↘`},ve=[`Control`,`Alt`,`Shift`,`Meta`],ye=e=>{let t=ve.indexOf(e);return t===-1?ve.length:t},be={Control:`Ctrl`,Delete:`Del`,Escape:`Esc`,ArrowUp:`Up`,ArrowDown:`Down`,ArrowLeft:`Left`,ArrowRight:`Right`};function xe(e,t=fe()){let n=he(et(e)[0]??``,t);if(!n)return``;let r=n.split(`+`);return`⁦${t?r.sort((e,t)=>ye(e)-ye(t)).map(e=>_e[e]??e).join(``):r.map(e=>be[e]??e).join(`+`)}⁩`}function Se(e,t){let n=e.key.length===1?e.key.toLowerCase():e.key;return t===`Space`?n===` `:/^[A-Z0-9]$/.test(t)?n===t.toLowerCase()||!/^[a-z0-9]$/.test(n)&&e.code===(/\d/.test(t)?`Digit${t}`:`Key${t}`):n.toLowerCase()===t.toLowerCase()}var Ce={",":[`Comma`,`<`],".":[`Period`,`>`],"/":[`Slash`,`?`],";":[`Semicolon`,`:`],"'":[`Quote`,`"`],"[":[`BracketLeft`,`{`],"]":[`BracketRight`,`}`],"-":[`Minus`,`_`],"=":[`Equal`,`+`],"`":[`Backquote`,`~`],"\\":[`Backslash`,`|`]};function we(e,t){let n=Ce[t];return!n||e.code!==n[0]?!1:e.key===n[1]||!/^[!-~]$/.test(e.key)}var Te=[new Map,new Map],Ee=new Map;function et(e){return e.split(/\s+/).filter(Boolean)}function tt(e,t,n){let r=Te[+n],i=r.get(t);i||r.set(t,i=he(t,n).split(`+`));let a=i.at(-1),o=i.includes(`Shift`),s=i.includes(`Alt`),c=!o&&a.length===1&&!/\d/.test(a)&&a.toLowerCase()===a.toUpperCase(),l=Se(e,a);return(l||(o||s)&&we(e,a))&&e.metaKey===i.includes(`Meta`)&&e.ctrlKey===i.includes(`Control`)&&e.altKey===s&&(l&&c||e.shiftKey===o)}function nt(e,t,n=fe()){if(typeof e.key!=`string`)return;let r=Ee.get(t);return r||Ee.set(t,r=et(t)),r.find(t=>tt(e,t,n))}function rt(e){return/(^|\+)(Meta|Control|Alt)(\+|$)/.test(he(e,!0))}function it(e,t){let{x:n,y:r}=e,{borders:i}=t,a=n>=i.left&&n<t.width-i.right&&r>=i.top&&r<t.height-i.bottom,o=n>=t.clientLeft&&n<t.clientLeft+t.clientWidth&&r>=t.clientTop&&r<t.clientTop+t.clientHeight;return a&&!o}function at(e,t){if(!(t instanceof Element))return!1;if(t===t.ownerDocument.documentElement)return e.clientX>=t.clientWidth||e.clientY>=t.clientHeight;if(t.clientWidth===0&&t.clientHeight===0)return!1;let n=t.getBoundingClientRect(),r=getComputedStyle(t);return it({x:e.clientX-n.left,y:e.clientY-n.top},{width:n.width,height:n.height,clientLeft:t.clientLeft,clientTop:t.clientTop,clientWidth:t.clientWidth,clientHeight:t.clientHeight,borders:{top:parseFloat(r.borderTopWidth)||0,right:parseFloat(r.borderRightWidth)||0,bottom:parseFloat(r.borderBottomWidth)||0,left:parseFloat(r.borderLeftWidth)||0}})}s();var ot=globalThis[Symbol.for(`ui-sdk.layers@2`)]??={stack:[],listening:new Map};function st(){return ot.persistent??=new Set}function ct(e){st().add(e);let t=Tt().flatMap(t=>t.keep&&e instanceof HTMLElement?[t.keep(e)]:[]),n=bt(e.ownerDocument);return e instanceof HTMLElement&&`showPopover`in e&&e.matches(`:popover-open`)&&gt(e),()=>{st().delete(e),t.forEach(e=>e()),n()}}function lt(){return ot.onTop??=new Set}function ut(){return ot.idle??=new WeakMap}function dt(){return ot.passedOver??=new WeakMap}function ft(e,t){return ut().set(e,t),{wake:()=>{let n=dt().get(e);!t()&&n&&e instanceof HTMLElement&&(dt().delete(e),n.some(pt)&&xt(e))},release:()=>{ut().delete(e),dt().delete(e)}}}function pt(e){return e.matches(`:popover-open`)}function mt(e,t){if(e instanceof HTMLElement){if(ut().get(e)?.()){let n=dt().get(e)??[];dt().set(e,[...n.filter(pt),t])}else xt(e)}}function ht(e){return lt().add(e),()=>lt().delete(e)}function gt(e){if(!lt().has(e))for(let t of lt())st().has(t)&&mt(t,e)}function _t(e){for(let t of st())if(Y(t,e))return!0;return!1}var vt=new WeakMap;function yt(e){return Tt().some(t=>!!t.el&&(Y(t.el,e)||Y(e,t.el)))}function bt(e){let t=vt.get(e);if(!t){let n=e=>{let t=e.target;if(e.newState!==`open`||!(t instanceof Element))return;if(st().has(t))return gt(t);if(_t(t)||!yt(t))return;let n=St();for(let e of[...n.filter(e=>!lt().has(e)),...n.filter(e=>lt().has(e))])mt(e,t)};e.addEventListener(`toggle`,n,!0),t={count:0,off:()=>e.removeEventListener(`toggle`,n,!0)},vt.set(e,t)}let n=t;n.count++;let r=!1;return()=>{r||(r=!0,--n.count>0||(n.off(),vt.delete(e)))}}function xt(e){if(!e.isConnected||!e.matches(`:popover-open`))return;let t=e.ownerDocument.activeElement;try{e.hidePopover(),e.showPopover()}catch{}t&&t!==e.ownerDocument.activeElement&&t.focus({preventScroll:!0})}function St(){return[...st()].filter(e=>e.isConnected)}function Ct(){return ot.pushed??0}function wt(e){return Tt().some(t=>(t.order??0)>e)}function Tt(){return ot.stack.filter(e=>e.active())}function Et(){return Tt()}function en(){return ot.escapeAt??-1/0}function tn(e,t,n){return nn(e,se(t),n)}function nn(e,t,n){return t.some(t=>e.contains(t,n))?!0:Tt().some(r=>r.parent===e&&(t.some(e=>r.covers?.(e))||nn(r,t,n)))}function rn(e,t){let n=!1,r,i;function a(e,t,n){let r=[],i=!1;if(_t(t))return{dismissed:r,consume:i};for(let a of[...ot.stack].reverse())if(a.active()){if(tn(a,t,e)||a.shield&&i||(a.modal!==!1&&(i=!0),r.push(a),a.shield))break}else if(a.exiting?.()){if(tn(a,t,e))break;if(a.modal===!1)continue;a.overBackdrop?.(n.x,n.y)&&(i=!0);break}return{dismissed:r,consume:i}}function o(e,t,n){let{dismissed:r,consume:i}=a(e,t,n);for(let t of r)t.onOutsidePress?.(e);return i}let s=P(t,`pointerdown`,e=>{n=!1;let t=e.composedPath()[0];if(e.pointerType===`touch`){r={x:e.clientX,y:e.clientY,target:t};return}if(r=void 0,i=void 0,at(e,t))return;let o={x:e.clientX,y:e.clientY},{dismissed:s,consume:c}=a(e,t,o);if(s[0]?.outsidePress===`click`){if(e.button!==0)return;i={layer:s[0],target:t,point:o},c&&(e.preventDefault(),n=!0)}else{c&&(e.preventDefault(),n=!0);for(let t of s)t.onOutsidePress?.(e)}},{capture:!0}),c=P(t,`pointerup`,e=>{let t=i;i=void 0,t&&t.layer.active()&&(tn(t.layer,e.composedPath()[0],e)||o(e,t.target,t.point))},{capture:!0}),l=P(t,`click`,e=>{if(n&&e.detail){n=!1,e.preventDefault(),e.stopPropagation();return}if(n=!1,!r)return;let t=r;r=void 0,Math.hypot(e.clientX-t.x,e.clientY-t.y)>10||o(e,t.target,{x:t.x,y:t.y})&&(e.preventDefault(),e.stopPropagation())},{capture:!0}),u=P(e,`keydown`,t=>fn(e,t)),d=P(t,`blur`,e=>{for(let t of Tt().reverse())t.onBlur?.(e)});return()=>{if(s(),c(),u(),d(),!n)return l();let e=()=>(l(),r(),i()),r=P(t,`pointerdown`,e,{capture:!0}),i=P(t,`click`,e,{capture:!0})}}function an(e,t){return tn(e,t)}function on(e){let t=se(e);return Tt().reverse().find(e=>t.some(t=>e.contains(t)))}function sn(e){ot.closed=e,setTimeout(()=>{ot.closed===e&&(ot.closed=void 0)})}function cn(){return ot.closed}function ln(e){let t=e.defaultView;if(!t)return()=>{};let n=ot.listening.get(e);n||ot.listening.set(e,n={layers:0,stop:rn(e,t)});let r=n;return r.layers++,()=>{--r.layers>0||(ot.listening.delete(e),r.stop())}}function un(e){return e.el?.ownerDocument??document}function dn(e){return Tt().reverse().find(t=>un(t)===e&&t.takesEscape?.()!==!1)}function fn(e,t,n){if(t.key!==`Escape`||t.defaultPrevented||I(t))return;let r=dn(e);!r?.onEscape||n&&r!==n||(ot.escapeAt=performance.now(),r.onEscape(t))}function pn(e,t=document){let n=dn(t);return!!n?.onEscape&&(n.order??0)>e}function mn(e,t){fn(un(e),t,e)}function hn(e){ot.pushed=(ot.pushed??0)+1,e.order=ot.pushed,ot.stack.push(e);let t=ln(un(e)),n=!1;return()=>{if(n)return;n=!0;let r=ot.stack.indexOf(e);r!==-1&&ot.stack.splice(r,1),t()}}function gn(e,t,n){let r=e.style.getPropertyValue(t),i=e.style.getPropertyPriority(t);e.style.setProperty(t,n);let a=e.style.getPropertyValue(t);return()=>{e.style.getPropertyValue(t)===a&&(r?e.style.setProperty(t,r,i):e.style.removeProperty(t))}}function _n(e){if(typeof CSS<`u`&&CSS.registerProperty){for(let t of e)if(!Tn.has(t)){Tn.add(t);try{CSS.registerProperty({name:t,syntax:`*`,inherits:!1})}catch{}}}}function vn(e){if(er.has(e))return er.get(e);let t;for(let n=e;n&&!t;n=n.defaultView?.frameElement?.ownerDocument)t=n.head?.querySelector(`meta[property="csp-nonce"]`);if(!t)return null;let n=t.nonce||t.getAttribute(`nonce`)||``;return er.set(e,n),n}function yn(e,t,n){if(!e.head)return;let r=e.defaultView,i=vn(e);i===``&&r&&`adoptedStyleSheets`in e?(e.getElementById(t)?.remove(),xn(e,r,t,n)):bn(e,t,n,i)}function bn(e,t,n,r){let i=e.getElementById(t);if(i&&(!r||i.nonce===r)){if(tr.get(i)===n)return;i.textContent!==n&&(i.textContent=n),tr.set(i,n);return}let a=e.createElement(`style`);if(a.id=t,r&&(a.nonce=r),a.textContent=n,tr.set(a,n),i){i.replaceWith(a);return}let o=e.head.querySelectorAll(`:scope > style[id^="ui-sdk-"]`);o.length?o[o.length-1].after(a):e.head.prepend(a)}function xn(e,t,n,r){let i=En().get(e);i||En().set(e,i=new Map);let a=i.get(n);a||i.set(n,a={sheet:new t.CSSStyleSheet,css:``}),a.css!==r&&(a.sheet.replaceSync(r),a.css=r),e.adoptedStyleSheets.includes(a.sheet)||(e.adoptedStyleSheets=[...e.adoptedStyleSheets,a.sheet])}function Sn(e){yn(e,`ui-sdk-hidden`,nr)}function Cn(e){typeof window<`u`&&(performance.getEntriesByType(`paint`).length?rr?rr.push(e):(rr=[e],(window.requestIdleCallback??setTimeout)(()=>{let e=rr;rr=void 0,e.forEach(e=>e())})):e())}function wn(e){let t,n=requestAnimationFrame(()=>{t=setTimeout(e)});return()=>{cancelAnimationFrame(n),clearTimeout(t)}}var Tn,En,er,tr,nr,rr,ir,ar,or=t((()=>{Tn=new Set,En=()=>globalThis[Symbol.for(`ui-sdk.styles@1`)]??=new WeakMap,er=new WeakMap,tr=new WeakMap,nr=`@layer ui-sdk { :where([data-slot][hidden]:not([hidden="until-found"])) { display: none !important } }`,ir=new WeakSet,ar=`position:absolute;inset:0;width:1px;height:1px;margin:0;padding:0;border:0;overflow:hidden;clip-path:inset(50%);white-space:nowrap`}));z(),G(),or();var sr=globalThis[Symbol.for(`ui-sdk.modal@2`)]??={holders:new WeakMap,thaw:new WeakMap,inert:new WeakMap},cr=sr.watches??=new WeakMap;function lr(e=document,t){let n={},r=sr.holders.get(e);r||sr.holders.set(e,r=new Set),r.size||sr.thaw.set(e,dr(e)),r.add(n);let i=t&&B()?Cr(t):void 0;return()=>{r.delete(n)&&(i?.(),r.size||(sr.thaw.get(e)?.(),sr.thaw.delete(e)))}}function ur({scrollbar:e,gutter:t,padding:n}){let r={overflow:`hidden`,"scroll-behavior":`auto`};return e>0&&(t?r[`scrollbar-gutter`]=`stable`:r[`padding-right`]=`${n+e}px`),r}function dr(e){let{scroller:t,viewport:n,gutter:r,padding:i}=fr.get(e)??mr(e),a=ur({scrollbar:r,gutter:U(`scrollbar-gutter`,`stable`),padding:i}),o=Object.entries(a).map(([r,i])=>gn(n&&r===`scrollbar-gutter`?e.documentElement:t,r,i));return r>0&&o.push(gn(e.documentElement,`--scrollbar-width`,`${r}px`)),()=>o.forEach(e=>e())}var fr=new WeakMap;function pr(e){fr.has(e)||(fr.set(e,mr(e)),setTimeout(()=>fr.delete(e)))}function mr(e){let t=e.defaultView??window,n=e.documentElement,r=hr(e,t),i=r===n||t.getComputedStyle(n).overflowY===`visible`,a=t.getComputedStyle(r);return{scroller:r,viewport:i,gutter:i?t.innerWidth-n.clientWidth:_r(r,a),padding:parseFloat(a.paddingRight)||0}}function hr(e,t){let{body:n,documentElement:r}=e;if(!n)return r;let i=t.getComputedStyle(n),a=t.getComputedStyle(r),o=i.overflowY;return a.overflowY===`visible`?o!==`visible`&&a.overflowX===`visible`&&!gr(i)&&!gr(a)?n:r:/auto|scroll/.test(o)?n:r}var gr=e=>!!e.contain&&e.contain!==`none`||!!e.contentVisibility&&e.contentVisibility!==`visible`;function _r(e,t){let n=(parseFloat(t.borderLeftWidth)||0)+(parseFloat(t.borderRightWidth)||0);return e.offsetWidth-e.clientWidth-n}function vr(e,t){let n=t.getComputedStyle(e),r=/auto|scroll/.test(n.overflowY)&&e.scrollHeight>e.clientHeight,i=/auto|scroll/.test(n.overflowX)&&e.scrollWidth>e.clientWidth;return r||i}function yr(e,t){let{body:n,documentElement:r}=e.ownerDocument;for(let i=e;i&&i!==n&&i!==r;i=i.parentElement??(i.parentNode instanceof ShadowRoot?i.parentNode.host:null))if(vr(i,t))return!0;return!1}function br(e){return e.fingers>1||e.zoomed?`browser`:e.scroller||e.slider||e.selecting?`element`:`page`}var xr=`@layer ui-sdk { [data-scroll-guard], [data-scroll-guard] * { overscroll-behavior: contain } }`,Sr=8;function Cr(e){let t=e.ownerDocument,n=t.defaultView??window;yn(t,`ui-sdk-scroll-guard`,xr);let r=!e.hasAttribute(`data-scroll-guard`);r&&e.setAttribute(`data-scroll-guard`,``);let i=`browser`,a={x:0,y:0},o=!1,s=!0,c=P(t,`touchstart`,e=>{let[r]=e.composedPath(),c=r instanceof Element?r:null,l=e.touches[0];a={x:l?.clientX??0,y:l?.clientY??0},o=!1,s=!0,i=br({fingers:e.touches.length,zoomed:(n.visualViewport?.scale??1)!==1,scroller:!!c&&yr(c,n),slider:!!c?.closest(`input[type="range"]`),selecting:t.getSelection()?.type===`Range`})},{capture:!0,passive:!0}),l=P(t,`touchmove`,e=>{let t=e.touches[0];(!t||Math.hypot(t.clientX-a.x,t.clientY-a.y)>Sr)&&(s=!1),i===`page`&&e.cancelable&&(e.preventDefault(),o=!0)},{passive:!1}),u=P(t,`touchend`,e=>{let[t]=e.composedPath();!e.defaultPrevented&&o&&s&&e.cancelable&&t instanceof n.Element&&(e.preventDefault(),t.closest(`input, textarea, select, [contenteditable]`)?.focus(),t instanceof n.HTMLElement?t.click():t.dispatchEvent(new n.MouseEvent(`click`,{bubbles:!0,cancelable:!0,composed:!0})))},{passive:!1});return()=>{c(),l(),u(),r&&e.removeAttribute(`data-scroll-guard`)}}var wr=[`[aria-live]:not([data-slot="carousel-content"]):not([data-slot="calendar-heading"])`,`[role="status"]`,`[role="alert"]`,`[role="log"]`,`output`].map(e=>`${e}:not([aria-live="off"])`).join(`,`);function Tr(e){let t=e.parentNode;return t instanceof ShadowRoot?t.host:t}function Er(e){let t=e[0]?.ownerDocument??document,n=[...e,...Array.from(t.querySelectorAll(wr)),...St()],r=n.filter(e=>!n.some(t=>t!==e&&t.contains(e))),i=new Set;for(let e of r)for(let t=e;t;t=Tr(t))i.add(t);let a=[];for(let e of r)for(let n=e;n&&n!==t.body;n=Tr(n))for(let e of Array.from(n.parentNode?.children??[])){if(i.has(e)||!(e instanceof HTMLElement))continue;let t=sr.inert.get(e)??(e.inert?1/0:0);t!==1/0&&(t===0&&(cr.get(e)?.(),cr.delete(e),e.inert=!0),cr.has(e)||ei(e),sr.inert.set(e,t+1),a.push(e))}return Object.assign(()=>{for(let e of a){let t=sr.inert.get(e);if(t!==void 0){if(t<=1){let t=cr.get(e)?.();cr.delete(e),e.inert=!!t,sr.inert.delete(e)}else sr.inert.set(e,t-1)}}},{changed:a})}function ei(e){let t=e.ownerDocument.defaultView?.MutationObserver;if(!t)return;let n=!1,r=!1,i=e=>{n||=e.length>0,r||=e.some(e=>e.oldValue===null)},a=new t(i);a.observe(e,{attributeFilter:[`inert`],attributeOldValue:!0}),cr.set(e,()=>(i(a.takeRecords()),a.disconnect(),n&&!r&&e.hasAttribute(`inert`)))}function ti(e){return sr.inert.has(e)}function ni(e){let t=e,n=Er(t),r=!1,i=e[0]?.ownerDocument.defaultView?.MutationObserver,a=e=>e.isConnected&&!t.some(t=>t.contains(e)),o=i&&new i(e=>{let r=e.some(e=>e.addedNodes.length)&&n.changed.some(e=>t.some(t=>t.contains(e))),i=e.some(e=>[...e.removedNodes].some(a));(r||i)&&c(t)}),s=()=>{o?.disconnect();for(let e of t)o?.observe(e,{childList:!0,subtree:!0})},c=e=>{let r=n;t=e,n=Er(e),r(),s()};return s(),Object.assign(()=>{r||(r=!0,o?.disconnect(),n())},{keep(e){return r?()=>{}:(c([...t,e]),()=>{r||c(t.filter(t=>t!==e))})}})}var ri,ii=t((()=>{ri=e=>e.isTrusted}));ii();var ai=`pointer`,oi=new WeakSet,si=!1,ci=!1,li=!1,ui=!1,di=`mouse`,fi=!1,pi=()=>fi=!1,mi=new WeakMap,hi=null,gi=()=>hi=null;function _i(e){(e.key===`Enter`||e.key===` `)&&(hi=e.target,setTimeout(gi))}function vi(e){_i(e),ui=!1;let t=e.metaKey||e.ctrlKey||e.altKey||/^(Meta|Control|Alt|Shift)$/.test(e.key);e.key!==`Tab`&&t||(ai=`keyboard`)}function yi(e){if(ai=`pointer`,ui=!1,!(`pointerType`in e)){fi||(di=`touch`);return}fi=!0,setTimeout(pi);let t=e.pointerType;di=wi(e)?`virtual`:t===`touch`||t===`pen`?t:`mouse`}function bi(e){let t=e.relatedTarget;t&&mi.set(e.composedPath()[0],new WeakRef(t))}function xi(e,t){let n=new Set,r=e;for(;r&&t(r)&&!n.has(r);)n.add(r),r=mi.get(r)?.deref();return r&&!t(r)?r:void 0}function Si(e=typeof document>`u`?void 0:document){if(!e||oi.has(e))return;oi.add(e),e.addEventListener(`keydown`,vi,!0),e.addEventListener(`keyup`,_i,!0),e.addEventListener(`pointerdown`,yi,!0),e.addEventListener(`focusin`,bi,!0),e.addEventListener(`touchstart`,yi,{capture:!0,passive:!0});let t=e.defaultView;t?.addEventListener(`blur`,e=>{e.target===t&&(ui=!0)})}function Ci(e){e?Si(e.ownerDocument):si||(si=!0,queueMicrotask(()=>Si()))}function wi(e){return e.type===`pointermove`?!1:e.width===0&&e.height===0&&e.pressure===0||e.pointerType===`mouse`&&typeof navigator<`u`&&navigator.maxTouchPoints>0&&e.width===1&&e.height===1&&e.pressure===0&&e.detail===0}function Ti(e){return e.detail>0?di:hi&&hi.contains(e.target)?`keyboard`:`virtual`}function Ei(e){let{pointerType:t}=e;return e.type===`contextmenu`&&e.button!==2&&!e.ctrlKey&&t!==`touch`&&t!==`pen`}var ea=()=>ai===`keyboard`?`keyboard`:di;function ta(e){if(Si(),!e)return ea();if(!ri(e))return`programmatic`;if(e.type.startsWith(`key`)||Ei(e))return`keyboard`;if(e.type.startsWith(`touch`))return`touch`;if(e.type===`click`)return Ti(e);let t=e.pointerType;return t===`mouse`||t===`touch`||t===`pen`?wi(e)?`virtual`:t:`button`in e?di:ea()}function na(){return Si(),ai===`keyboard`&&!ci&&!li&&!ui}function ra(e){Si(e.ownerDocument),ci=!0;try{e.focus({preventScroll:!0})}finally{ci=!1}}function ia(e){Si(e.ownerDocument),li=!0;try{e.focus({preventScroll:!0})}finally{li=!1}}var aa=e=>/^(pointer|touch|hover|mouse|pen)$/.test(e)?`pointer`:`keyboard`;function oa(e,t,n){let r=t,i,a=t=>{r=t,e.getAttribute(`data-modality`)!==t&&e.setAttribute(`data-modality`,t)};a(t);let o=t=>{let{metaKey:r,ctrlKey:i,key:o}=t;if(r||i||/^(Meta|Control|Alt|Shift)$/.test(o))return;let s=t.composedPath();(s.includes(e)||n?.().some(e=>e&&s.includes(e)))&&a(`keyboard`)},s=e=>{ta(e)!==`virtual`&&a(`pointer`)},c=e=>{let t={x:e.clientX,y:e.clientY},n=i&&Math.hypot(t.x-i.x,t.y-i.y)>2;i=t,n&&r!==`pointer`&&a(`pointer`)},l=n?new Set([e.getRootNode(),e.ownerDocument]):[e];return l.forEach(e=>e.addEventListener(`keydown`,o,!0)),e.addEventListener(`pointerdown`,s,!0),e.addEventListener(`pointermove`,c,!0),()=>{l.forEach(e=>e.removeEventListener(`keydown`,o,!0)),e.removeEventListener(`pointerdown`,s,!0),e.removeEventListener(`pointermove`,c,!0),e.removeAttribute(`data-modality`)}}function sa(e){Si(e.ownerDocument);let t,n=()=>{t?.(),t=void 0},r=()=>{n(),t=oa(e,aa(ea()))},i=t=>{e.contains(t.relatedTarget)||r()},a=t=>{e.contains(t.relatedTarget)||n()};return e.contains(e.getRootNode().activeElement)&&r(),e.addEventListener(`focusin`,i),e.addEventListener(`focusout`,a),()=>{e.removeEventListener(`focusin`,i),e.removeEventListener(`focusout`,a),n()}}var ca=4,la=(e,t)=>!!(e.compareDocumentPosition(t)&ca),ua=(e,t)=>la(e,t)?-1:1,da=16,fa=32;function pa(e){let t=e.length;if(t<=1)return e;let n=e[0].el.parentNode;if(n){let r=!0,i=!0;for(let a=1;a<t;a++){let t=e[a].el;if(t.parentNode!==n){r=!1;break}i&&e[a-1].el.nextElementSibling!==t&&(i=!1)}if(r){if(i)return e;if(`firstElementChild`in n){let r=new Map;for(let n=0;n<t;n++)r.set(e[n].el,e[n]);let i=[],a=t*fa;for(let e=n.firstElementChild;e&&a--;e=e.nextElementSibling){let n=r.get(e);if(n&&i.push(n)===t)return i}}}}let r=t<da?null:n;for(;r;){let n=!0;for(let i=0;i<t;i++)if(!r.contains(e[i].el)){n=!1;break}if(n)break;r=r.parentNode}if(r){let n=new Map;for(let r=0;r<t;r++)n.set(e[r].el,e[r]);let i=[],a=e[0].el.ownerDocument.createTreeWalker(r,1),o=t*fa;for(let e=r;e&&o--;e=a.nextNode()){let r=n.get(e);if(r&&i.push(r)===t)return i}}return e.sort((e,t)=>ua(e.el,t.el))}function ma(){let e=new Map,t,n=[],r=!1,i,a=new Set,o=t=>e.get(t.key)===t;function s(e,n){i??=new MutationObserver(()=>t=void 0);let r=n[n.length-1]?.el;for(let{el:t}of e)for(let e=t.parentNode;e&&!a.has(e)&&(a.add(e),i.observe(e,{childList:!0}),!e.contains(r));e=e.parentNode);}function c(){let n=[];for(let t of e.values())t.el.isConnected&&n.push(t);let r=pa(n);return r.length<e.size?r:(typeof MutationObserver<`u`&&(i?.disconnect(),a.clear(),s(r,r)),t=r)}function l(e){let t=n.filter(o);if(t.some(e=>!e.el.isConnected))return;let r=e.filter(o);if(!(t.length*Math.log2(r.length+2)>r.length)){for(let e of t){let t=0,n=r.length;for(;t<n;){let i=t+n>>1;la(r[i].el,e.el)?t=i+1:n=i}r.splice(t,0,e)}return i&&s(t,r),r}}return{list(){return i?.takeRecords().length&&(t=void 0),t&&(n.length||r)&&(t=l(t)),n=[],r=!1,t??c()},add(s){return t&&e.has(s.key)&&(r=!0),e.set(s.key,s),t&&n.push(s),()=>{o(s)&&(e.delete(s.key),r=!0,e.size||(i?.disconnect(),a.clear(),t=void 0))}},get:t=>e.get(t),size:()=>e.size}}function ha(e,t){if(e==null)return``;if(t)return t(e);if(typeof e==`string`)return e;if(typeof e==`object`){let t=e.value??e.id;if(t!=null&&typeof t!=`object`)return String(t)}return String(e)}function ga(e){return ba.includes(e)}function _a(e,t){if(Sa===`agent`)return Ca??Sa;if(xa.has(e))return e===`imperative`&&wa?wa:`programmatic`;if(t){let e=t();return e===`programmatic`&&Sa?Sa:e}return Sa??`programmatic`}function va(e,t){let n=Sa,r=wa;Sa=e,wa=void 0;try{return t()}finally{Sa=n,wa=r}}function ya(e,t,n=!0){if(!n)return{...e,source:t};let r=!1;return{...e,source:t,cancel:()=>{r=!0},get canceled(){return r}}}var ba,xa,Sa,Ca,wa,Ta,Ea=t((()=>{ba=[`escape-key`,`outside-press`,`focus-out`,`window-blur`,`back`,`swipe`],xa=new Set([`image-load`,`image-error`,`imperative`,`item-removed`,`unmount`,`reset`,`restore`,`timeout`,`resize`,`page-hide`]),Ta=()=>Sa===`agent`}));function eo(e){no.add(e),ro||(ro=!0,queueMicrotask(to))}function to(){ro=!1;try{for(let e of no)no.delete(e),e()}finally{no.size&&!ro&&(ro=!0,queueMicrotask(to))}}var no,ro,io=t((()=>{no=new Set,ro=!1}));function ao(e,t){let n=()=>typeof t.click==`function`?t.click():t.dispatchEvent(new MouseEvent(`click`,{bubbles:!0,cancelable:!0}));ri(e)?va(`keyboard`,n):n()}function oo(e,t){e.target!==t||lo(t,e.key)||(e.key===`Enter`?(e.preventDefault(),e.repeat||ao(e,t)):e.key===` `&&e.preventDefault())}function so(e,t){e.target===t&&e.key===` `&&!lo(t,` `)&&ao(e,t)}var co,lo,uo=t((()=>{Ea(),ii(),co=e=>[`INPUT`,`TEXTAREA`,`SELECT`].includes(e.tagName)||!!e.isContentEditable,lo=(e,t)=>e.tagName===`BUTTON`||co(e)||e.matches(`a[href]`)&&(t===`Enter`||e.getAttribute(`role`)!==`button`)}));function fo(e){return e===`button`||e===`submit`||e===`reset`}function po(e){return e===`button`||e===`input`||e.includes(`-`)}function mo(e,t){return Object.is(e,t)?!0:!Array.isArray(e)||!Array.isArray(t)||e.length!==t.length||xo.has(e)||xo.has(t)?!1:e.every((e,n)=>Object.is(e,t[n]))}function ho(e,t){return go(e,t,void 0)}function go(e,t,n){if(Object.is(e,t))return!0;let r=Array.isArray(e)&&Array.isArray(t);if(!r&&!(So(e)&&So(t)))return!1;if(n){for(let r=0;r<n.length;r+=2)if(n[r]===e&&n[r+1]===t)return!0}let i=n??[];i.push(e,t);try{if(r){let n=e,r=t;if(n.length!==r.length||xo.has(n)||xo.has(r))return!1;for(let e=0;e<n.length;e++)if(!go(n[e],r[e],i))return!1;return!0}let n=e,a=t,o=Object.keys(n);if(o.length!==Object.keys(a).length)return!1;for(let e of o)if(!(e in a)||!go(n[e],a[e],i))return!1;return!0}finally{i.length-=2}}function _o(e,t){let n=e,r,i,a=!1,o,s=new Set,c=new Map,l,u={state:e,renders:0,writes:0,touch:()=>p([],n,!1,!1),skipping:c},d={get(){return o??f()},set(e,i=!1){if(r&&!i&&!a){let t=f();if(t!==n){let n={...t};for(let t in e)delete n[t];d.set(n,!0)}}let o;for(let t in e)mo(n[t],e[t])||(o??=[]).push(t);if(!o)return;let s=n;n={...n,...e},u.state=n;let c=t.length>0;if(c){for(let e=0;e<o.length;e++)if(!t.includes(o[e])){c=!1;break}}p(o,s,c,i)},subscribe(e){return s.add(e),()=>{s.delete(e)}},setFanout(e){l=e},follow(e){r=e},view(e,t){let n=o;o=e;try{return t()}finally{o=n}}};function f(){if(!r||a)return n;a=!0;let e;try{e=r(n)}finally{a=!1}if(!e)return n;if(i?.state===n&&i.over===e)return i.result;let t=n;for(let r in e)if(!mo(n[r],e[r])){t={...n,...e};break}return i={state:n,over:e,result:t},t}function p(e,t,n,r){n||u.renders++,r||u.writes++;for(let t of s)t(n,r,e);for(let[t,i]of c){let a=!e.length;if(!a){for(let n=0;n<e.length;n++)if(!Object.hasOwn(t,e[n])){a=!0;break}}if(a)for(let t of i)t(n,r,e)}l?.(e,t,n,r)}return Co.set(d,u),d}function vo(e,t,n){return yo(Co.get(e).skipping,t,n)}function yo(e,t,n){let r=e.get(t);return r||e.set(t,r=new Set),r.add(n),()=>{r.delete(n),!r.size&&e.get(t)===r&&e.delete(t)}}function bo(e,t){let n=e.get(),r={},i={};for(let e in t)(mo(n[e],t[e])?r:i)[e]=t[e];e.set(r,!0),e.set(i)}var xo,So,Co,wo,To,Eo,es,ts=t((()=>{xo=new WeakSet,So=e=>{if(typeof e!=`object`||!e)return!1;let t=Object.getPrototypeOf(e);return t===Object.prototype||t===null},Co=new WeakMap,wo=e=>Co.get(e).state,To=e=>Co.get(e).renders,Eo=(e,t)=>{Co.set(e,Co.get(t))},es=e=>Co.get(e).touch()}));function ns(e){let t=ds.get(e);if(t)return t;let n={selectors:new Map,selecting:new Map};return ds.set(e,n),e.setFanout((t,r,i,a)=>{let o=e.get(),s=t,c,l=e=>{let t=c?.get(String(e));if(typeof t==`function`)t(i,a,s);else if(t)for(let e of t)e(i,a,s)};for(let e=0;e<t.length;e++){let u=t[e],d=n.selecting.get(u);if(!d)continue;c=n.selectors.get(u);let f=r[u];for(let[e,{naming:t}]of d)if(e(f,o[u],l)===!0)for(let e of t)e(i,a,s)}}),n}function rs(e){return typeof e==`string`?`s${e.length}:${e}`:typeof e==`number`?`n:${e}`:typeof e==`boolean`?e?`t`:`f`:e===null?`0`:e===void 0?`u`:`o:${String(e)}`}function X(e){let t=Object.entries(e).filter(([,e])=>us(e)||typeof e==`function`||e.length>0),n=(e,t)=>us(e)?e.values(t):typeof e==`function`?e(t):e,r=t=>{let n=e[t];return us(n)?n.moved:ls},i=e=>{let t=`${e.length}:`;for(let n=0;n<e.length;n++)n&&(t+=`,`),t+=rs(e[n]);return t},a=t.length?t.every(([,e])=>Array.isArray(e))?t.map(([e,t])=>`${String(e)}=${i(t)}`).join(`|`):void 0:``;return{reading(t,n,r){let i=Object.hasOwn(e,r)?e[r]:void 0;if(!(i===void 0||us(i)))return typeof i==`function`?i(_s(t,n)):i},selection(e,r){if(a!==void 0)return a;let o=_s(e,r),s=``;for(let e=0;e<t.length;e++){let[r,a]=t[e];e&&(s+=`|`),s+=`${String(r)}=${i(n(a,o))}`}return s},subscribe(i,a,o){let{store:s}=i,c=vo(s,e,a);if(!t.length)return c;let l=ns(s),u=_s(i,o),d=[];for(let e=0;e<t.length;e++){let[i,o]=t[e],s=n(o,u),c=r(i);d.push([i,s,c]);for(let e=0;e<s.length;e++)as(l,i,s[e],a,c);c!==ls&&ss(l,i,c,a)}let f=!0;return()=>{if(f){f=!1,c();for(let e=0;e<d.length;e++){let[t,n,r]=d[e];for(let e=0;e<n.length;e++)os(l,t,n[e],a,r);r!==ls&&cs(l,t,r,a)}}}}}}function is(e,t,n,r){let i=ns(e);as(i,t,n,r,ls);let a=!0;return()=>{a&&(a=!1,os(i,t,n,r,ls))}}function as(e,t,n,r,i){ss(e,t,i);let a=e.selectors.get(t);a||e.selectors.set(t,a=new Map);let o=String(n),s=a.get(o);s?typeof s==`function`?s!==r&&a.set(o,new Set([s,r])):s.add(r):a.set(o,r)}function os(e,t,n,r,i){let a=e.selectors.get(t),o=String(n),s=a?.get(o);s===r?a.delete(o):typeof s==`object`&&(s.delete(r),s.size||a.delete(o)),a&&!a.size&&e.selectors.delete(t),cs(e,t,i)}function ss({selecting:e},t,n,r){let i=e.get(t);i||e.set(t,i=new Map);let a=i.get(n);a||i.set(n,a={held:0,naming:new Set}),a.held++,r&&a.naming.add(r)}function cs({selecting:e},t,n,r){let i=e.get(t),a=i?.get(n);i&&a&&(r&&a.naming.delete(r),--a.held||(i.delete(n),i.size||e.delete(t)))}function ls(e,t,n){if(e==null?e=hs(t,e):t??=hs(e,t),fs(e)&&fs(t)){for(let r in e)Object.hasOwn(t,r)&&Object.is(e[r],t[r])||n(r);for(let r in t)Object.hasOwn(e,r)||n(r);return}if(!Array.isArray(e)||!Array.isArray(t)){n(e),n(t);return}let r=0,i=0;for(;r<e.length&&e[r]===t[r];)r++;for(;i<e.length-r&&i<t.length-r&&e[e.length-1-i]===t[t.length-1-i];)i++;for(let t=r;t<e.length-i;t++)n(e[t]);for(let e=r;e<t.length-i;e++)n(t[e])}var us,ds,fs,ps,ms,hs,gs=t((()=>{nu(),ts(),us=e=>typeof e==`object`&&!!e&&!Array.isArray(e),ds=new WeakMap,fs=e=>!!e&&Object.getPrototypeOf(e)===Object.prototype,ps=[],ms={},hs=(e,t)=>Array.isArray(e)?ps:fs(e)?ms:t}));function _s(e,t){let n=e;if(n.owner.sleeping)return new il(n,t);let r=n.view;if(r&&r.props===t&&r.api===e.api)return r;let i={id:e.id,key:e.key,props:t,api:e.api};return t===e.props&&(n.view=i),i}function vs(e){e.dropped&&!e.owner.parts.has(e.mapKey)&&(Ss(e),e.dropped=!1),e.leases++;let t=!0;return()=>{if(!t||(t=!1,--e.leases))return;let{owner:n}=e;n.released?n.released.push(e):(n.released=[e],queueMicrotask(()=>bs(n)))}}function ys(e){let{owner:t}=e;t.released?t.released.push(e):(t.released=[e],queueMicrotask(()=>bs(t)))}function bs(e){let t=e.released;if(t){e.released=void 0;for(let n=0;n<t.length;n++){let r=t[n];if(!r.leases&&e.parts.get(r.mapKey)===r){e.parts.delete(r.mapKey);let t=e.keyed.get(r.slot);t===r?e.keyed.delete(r.slot):t instanceof Map&&t.get(r.key)===r&&t.delete(r.key),r.dropped=!0}}}}function xs(e){let{parts:t}=e;if(e.unordered){e.unordered=!1;let n=0,r=!0;for(let e of t.values()){if(e.rank<n){r=!1;break}n=e.rank}if(!r){let e=[...t.values()].sort((e,t)=>e.rank-t.rank);t.clear();for(let n of e)t.set(n.mapKey,n)}}return t}function Ss(e){let{owner:t}=e,{parts:n,keyed:r}=t;e.rank=++t.rank,n.set(e.mapKey,e);let i=r.get(e.slot);if(!i)r.set(e.slot,e);else if(i instanceof Map)i.set(e.key,e);else if(i.key===e.key)r.set(e.slot,e);else{let t=new Map;t.set(i.key,i),t.set(e.key,e),r.set(e.slot,t)}}function Cs(e,t=e.props,n=e.store.get()){let r=tl(e),i=r.slots[e.slot],a=i.role,o=i.attrs||typeof a==`function`?_s(e,t):void 0,s=i.attrs?.(n,o),c=typeof a==`function`?a(n,o):a;if(s){let e=bl.get(i);if(e===void 0)bl.set(i,yl(s));else{let t=e|yl(s);t!==e&&bl.set(i,t)}}let l=t.id;e.made=l===void 0||s?.id!==l?s?.id??null:void 0;let u=r.slotNames[e.slot]??(r.slotNames[e.slot]=e.slot===`root`?r.name:`${r.name}-${e.slot}`),d=a===void 0?{"data-slot":u,...s}:{"data-slot":u,role:c,...s};return a!==void 0&&(d.role=c),e.el?.localName&&fo(d.type)&&!po(e.el.localName)&&(d.type=void 0),hc(e,d)}function ws(e,t,n){let r;for(let n in e)e[n]!==void 0&&cl.has(n)&&t(n)&&((r??={...e})[n]=void 0);return ul(e[`aria-labelledby`])&&t(`aria-label`)&&(!n||ll(n(`aria-label`)))&&((r??={...e})[`aria-labelledby`]=void 0),r??e}function Ts(e,t=e.props,n=e.store.get()){let r=nl(e).state;return r?r(n,_s(e,t)):wc}function Es(e,t=e.props,n=e.store.get()){let r=nl(e).present;return!r||r(n,_s(e,t))}function ec(e){return nl(e).present!==void 0}function tc(e,t=e.props){let n=nl(e).live;return n?hc(e,n.read(e.store.get(),_s(e,t))):Tc}function nc(e,t,n=e.props){let r=nl(e).selects,i=vs(e),a=r?r.subscribe(e,t,n):vo(e.store,pl,t);return()=>{i(),a()}}function rc(e){let t=e,n=nl(e);if(t.handlersFor===n&&t.handlers)return t.handlers;let{on:r,press:i}=n,a=ml(n);if(!r&&typeof i!=`function`&&!a)return t.handlersFor=n,t.handlers=Ec;let o={};for(let t in r){let n=r[t];o[t]=t=>{t.defaultPrevented||Cc(t)||n(t,sl(e))}}return typeof i==`function`&&(o.click??=n=>{n.defaultPrevented||(t.owner.sleeping?.wake(),i(sl(e),n))}),a&&ic(t,o),t.handlersFor=n,t.handlers=o}function ic(e,t){let{keydown:n,keyup:r}=t,i=()=>{let t=nl(e).role;return typeof t==`function`?t(e.store.get(),_s(e,e.props)):t??e.el?.getAttribute(`role`)},a=t=>t.target===e.el&&!Cc(t)&&i()===`button`,o=!1;t.keydown=t=>{n?.(t);let r=t.defaultPrevented||!a(t);t.key===` `&&(o=!r),r||oo(t,e.el)},t.keyup=t=>{r?.(t),t.key===` `&&o&&(o=!1,!t.defaultPrevented&&a(t)&&so(t,e.el))}}function ac(e,t){let n=e[el],r;if(n){for(let e of xs(n.owner).values())if(e.slot===t){if(e.el?.isConnected)return e.key;r??=e.key}return r}}function oc(e,t,n){for(let r of xs(tl(e)).values())if(r.slot===t&&r.key!==n&&r.el?.isConnected)return r.key}function sc(e,t){let n=e[el],r;if(n){for(let e of xs(n.owner).values())if(e.slot===t){if(e.el?.isConnected)return e.props;r??=e.props}return r??{}}}function cc(e){e.propsListeners?.forEach(e=>e())}function lc(e){return tl(e).sleeping?.wake(),e.api}function uc(e,t){let n=e.propsListeners??=new Set;return n.add(t),()=>{n.delete(t)}}function dc(e,t,n){if(!po(t.localName)){let e=t.type;(e===void 0||fo(e))&&t.removeAttribute(`type`)}else if(n.by===`framework`&&!t.hasAttribute(`type`)){let n=Cs(e).type;n&&t.setAttribute(`type`,String(n))}}function fc(e){let t=xl.get(e);return t||(t=new Set(e),xl.set(e,t)),t}function pc(e){let t=nl(e),n=bl.get(t);if(n===void 0){let r=t.attrs?.(e.store.get(),_s(e,e.props));n=r?yl(r):0,bl.set(t,n)}return n}function mc(e,t,n={by:`core`}){let r=e,{owner:i}=r,a=e.el?r:i.parts.get(r.mapKey);a?!e.el&&a===r&&r.rank!==i.rank&&(r.rank=++i.rank,i.unordered=!0):Ss(r);let o=nl(e),s={};e.el=t,r.binding=s;let c=[vs(r)],l=pc(e);if(l&vl&&t.localName&&dc(e,t,n),l&gl&&Sn(t.ownerDocument),(n.by===`core`||n.attaches!==`all`)&&(o.on||typeof o.press==`function`||ml(o))){let r=n.by===`framework`&&n.attaches!==`all`?fc(n.attaches):void 0,i=n.by===`core`;if(r){for(let e in o.on)if(!r.has(e)){i=!0;break}!i&&(typeof o.press==`function`&&!r.has(`click`)||ml(o)&&!(r.has(`keydown`)&&r.has(`keyup`)))&&(i=!0)}if(i){let n=rc(e);for(let e in n)r&&r.has(e)||c.push(P(t,e,n[e]))}}o.live&&c.push(o.live.attach(e,t)),n.by===`framework`&&o.direct&&c.push(o.direct.attach(e,t));let u=o.asleep?.(t,e);u&&c.push(u);let{sleeping:d}=i;if(d&&o.bind){let n=()=>{let n=o.bind?.(t,e);n&&c.push(n)};d.binds.add(n),c.push(()=>d.binds.delete(n))}else if(o.bind){let n=o.bind(t,e);n&&c.push(n)}return l&_l&&typeof MutationObserver<`u`&&c.push(_c(r,t)),()=>{for(let e=0;e<c.length;e++)c[e]();r.binding===s&&(e.el=r.binding=void 0,r.own!==void 0&&yc(r))}}function hc(e,t){let{owner:n}=e;if(!n.named?.size||!Cl.some(e=>t[e]))return t;let r=gc(n,e.store);if(!r.size)return t;let i={...t};for(let e of Cl){let t=i[e];t&&(i[e]=t.split(` `).map(e=>r.get(e)??e).join(` `))}return i}function gc(e,t){let n=To(t);if(e.aliases?.version===n)return e.aliases.map;let r=new Map;for(let t of e.named){let e=wl(t);e!==void 0&&e!==t.own&&r.set(e,t.own)}return e.aliases={version:n,map:r},r}function _c(e,t){let n=xc(t);(e.own!==void 0||n&&n!==e.made)&&yc(e);let r=El.get(t);r?r instanceof Set?r.add(e):r!==e&&El.set(t,new Set([r,e])):(El.set(t,e),vc().observe(t,Tl)),tu++;let i=!0;return()=>{if(!i)return;i=!1;let n=El.get(t);n===e?El.delete(t):n instanceof Set&&(n.delete(e),n.size||El.delete(t)),!--tu&&eu&&(eu.disconnect(),eu=void 0)}}function vc(){return eu||=new MutationObserver(e=>{for(let{target:t}of e){let e=El.get(t);if(e instanceof Set)for(let t of e)yc(t);else e&&yc(e)}})}function yc(e){let{owner:t}=e;t.unread||(t.unread=new Set,eo(()=>bc(t,e.store))),t.unread.add(e)}function bc(e,t){let n=e.unread;e.unread=void 0;let r=e.renamed===!0;e.renamed=void 0;for(let e of n)r=Sc(e,e.el&&xc(e.el))||r;r&&es(t)}function xc(e){let t=e.id;return t&&typeof t==`object`?e.getAttribute(`id`):t}function Sc(e,t){let n=wl(e),r=t&&t!==n?t:void 0;if(r===e.own)return!1;let{owner:i}=e;return e.own=r,i.named??=new Set,r===void 0?i.named.delete(e):i.named.add(e),i.aliases=void 0,n!==void 0}function Cc(e){return(e.type===`keydown`||e.type===`keyup`)&&(typeof e.key!=`string`||I(e))}var wc,Tc,Ec,el,tl,nl,rl,il,al,ol,sl,cl,ll,ul,dl,fl,pl,ml,hl,gl,_l,vl,yl,bl,xl,Sl,Cl,wl,Tl,El,eu,tu,nu=t((()=>{io(),uo(),s(),or(),z(),ts(),wc=Object.freeze({}),Tc=Object.freeze({}),Ec=Object.freeze({}),el=Symbol(),tl=e=>e.owner,nl=e=>tl(e).slots[e.slot],rl=class{slot;key;mapKey;id;store;props;el=void 0;owner;leases=0;constructor(e,t,n,r,i,a,o){this.slot=e,this.key=t,this.mapKey=n,this.id=r,this.store=i,this.props=a,this.owner=o}get api(){return this.owner.api}},il=class{id;key;props;[el];constructor(e,t){this.id=e.id,this.key=e.key,this.props=t,this[el]=e}get api(){return lc(this[el])}},al=class{el;id;key;props;store;#e;constructor(e,t){this.el=e.el,this.id=e.id,this.key=e.key,this.props=t,this.store=e.store,this.#e=e}get api(){return lc(this.#e)}},ol=e=>e instanceof al,sl=(e,t=e.props)=>tl(e).sleeping?new al(e,t):{el:e.el,id:e.id,key:e.key,props:t,store:e.store,api:e.api},cl=new Set([`for`,`aria-label`,`aria-labelledby`,`aria-description`,`aria-roledescription`,`aria-valuetext`,`title`,`autocomplete`,`autocapitalize`,`autocorrect`,`spellcheck`,`inputmode`,`enterkeyhint`]),ll=e=>typeof e!=`string`||e.trim()!==``,ul=e=>typeof e==`string`&&e.split(/\s+/).every(e=>e.startsWith(`ui-sdk-`)),dl=e=>e.leases>0,fl=(e,t=e.props)=>nl(e).selects?.selection(e,t)??``,pl={},ml=e=>e.role===`button`||!!e.roles?.includes(`button`)||e.role===void 0&&typeof e.press==`function`,hl=e=>xs(tl(e)).values(),gl=1,_l=2,vl=4,yl=e=>(`hidden`in e?gl:0)|(`id`in e?_l:0)|(fo(e.type)?vl:0),bl=new WeakMap,xl=new WeakMap,Sl=(e,t)=>nl(e).connect?.(t)??(()=>{}),Cl=[`aria-activedescendant`,`aria-controls`,`aria-describedby`,`aria-details`,`aria-errormessage`,`aria-flowto`,`aria-labelledby`,`aria-owns`,`for`,`headers`],wl=e=>nl(e).attrs?.(e.store.get(),_s(e,{...e.props,id:void 0})).id,Tl={attributeFilter:[`id`]},El=new WeakMap,tu=0})),ru={},iu=new Set,au=new WeakMap;function ou(e,t,n,r){m(()=>{let i,a,o;if(ru.add)i=ru.add(e,t,n,r);else if(typeof document<`u`&&(iu.add(a=new WeakRef(e)),o={parts:t,definition:n,options:r},au.set(e,o),iu.size%1e3==0))for(let e of iu)e.deref()||iu.delete(e);return()=>{(i??o?.unwatch)?.(),i=void 0,o&&(o.unwatch=void 0),a&&=(iu.delete(a),void 0)}})}s(),Ea(),nu(),ts();function Z(e){let t=e.slots(e=>e),n=Object.values(t).some(e=>Object.values(e.props??{}).some(e=>(typeof e==`object`?e.kind:e)===`key`)),r=e.name,i=e.label??r,a={};for(let e in t)a[e]=e===`root`?r:`${r}-${e}`;let o=o=>{let s=o,c=o.id,l=e.state(s),u=e.sync?.(s),f=u?{...l,...u}:l,p=e.live??su,m=_o(f,p),g,_,y=t,b,x={name:r,label:i,slots:y,slotNames:a,parts:new Map,keyed:new Map,rank:0},{parts:S}=x;function C(e={}){return e.id??(e.value==null?``:String(e.value))}let w,T={id:c,label:i,store:m,options:()=>s,onOptions:e=>{(_??=[]).push(e)},onDestroy:e=>{(g??=[]).push(e)},parts:()=>xs(x).values(),element:function(e,t){if(t===void 0){for(let t of xs(x).values())if(t.slot===e&&t.el?.isConnected)return t.el;return}let n=S.get(`${e}:${t}`)?.el;return n?.isConnected?n:void 0},props:(e,t=``)=>{let n=w?.[e];return n&&C(n)===t?n:S.get(`${e}:${t}`)?.props}},E;function O(){if(E=e.api(T),n){let e=E.internal??={};e.keyOf??=e=>ha(e)}x.api=E,D(T,E)}let k=!1;function A(){let{sleeping:e}=x;if(e&&!k){k=!0,h(F,O),x.sleeping=void 0;for(let t of[...e.binds])t()}}e.asleep?.(s)?x.sleeping={wake:A,binds:new Set}:O();let j=!1,P=(t,n)=>M(m,t,e.sync?.(t),n),F={types:void 0,name:r,id:c,get:m.get,subscribe:m.subscribe,get api(){return A(),E},part:function(e,t={},n=!1){let r=C(t),i=x.keyed.get(e),a=i instanceof Map?i.get(r):i?.key===r?i:void 0;if(!a){let i=`${e}:${r}`;a=x.sleeping?new rl(e,r,i,c,m,t,x):{slot:e,key:r,mapKey:i,id:c,api:E,store:m,props:t,el:void 0,owner:x,leases:0},Ss(a),n&&ys(a)}else if(n)return a;return a.props=t,cc(a),a},use:function(e){b?.has(e)||(b||(b=new Set,x.slots=Object.create(y)),b.add(e),Object.assign(x.slots,e.slots),(e.extend||Object.values(e.slots).some(e=>!e.asleep))&&(A(),e.extend?.(E)))},preview(e,t=!1){let n=P({...e,id:c},m.get()),r=m.get();for(let e in n)if(!(t&&p.includes(e))&&!mo(r[e],n[e]))return{...r,...n}},get derives(){return N(m)},view(e,t,n){let r=w;w=n;try{return m.view(e,t)}finally{w=r}},setOptions(t){let n=wo(m);s=t.id===c?t:{...t,id:c},x.sleeping&&!e.asleep(s)&&A();let r=P(s,n),i;uu++;try{if(_)for(let e of _)i=e(s,r)??i;let e=wo(m)===n?r:P(s,wo(m));e&&va(i,()=>m.set(e,!0))}finally{uu--}},startState:t=>e.state({...t,id:c}),follow(e){let t,n,r=(r=wo(m),i)=>{if(i)return P({...i,id:c},r);if(j)return n;let a=e();if(t?.options!==a||t.state!==r){let e=P({...a,id:c},r);n=t?.options===a?pu(r,n,e):e,t={options:a,state:r}}return n};return m.follow(r),r},destroy(){j||(j=!0,v(F),g&&d(()=>{for(let e=0;e<g.length;e++)g[e]()}))}};return Eo(F,m),ou(F,S,e,T.options),F},s=e=>p(()=>o(e));return Object.defineProperty(s,"name",{value:r}),Object.assign(s,{options:e.options,slots:t})}var su=[],cu=new WeakMap;function lu(e){let t=cu.get(e);if(!t){let{options:n,slots:r={}}=e;t={options:{debug:`boolean`,...n},slots:Object.fromEntries(Object.entries(r).map(([e,t])=>[e,t.props??{}]))},cu.set(e,t)}return t}var uu=0,du=()=>uu>0,fu=e=>To(e);function pu(e,t,n){if(!t||!n)return n;let r=n;for(let i in n)e[i]!==n[i]&&e[i]===t[i]&&ho(e[i],n[i])&&(r===n&&(r={...n}),r[i]=e[i]);return r}var mu={tab:`close`,blur:`always`,outsidePress:`pointerdown`,shield:!1,keepTrigger:!0,focusOnMount:!1,dismissOnFocusLoss:!0,closeWatcher:!1,blocking:!1,movesFocus:!0},hu=e=>e.trapFocus?`trap`:`flow`,gu={menu:{...mu,closeWatcher:!0},select:{...mu,closeWatcher:!0},combobox:{...mu,tab:`native`,closeWatcher:!0},popover:{...mu,tab:hu,blur:`iframe`,closeWatcher:!0},dialog:{...mu,tab:hu,blur:`never`,outsidePress:`click`,shield:!0,keepTrigger:!1,focusOnMount:!0,dismissOnFocusLoss:!1,closeWatcher:!0,blocking:e=>e.inertAndLock},tooltip:{...mu,tab:`native`,movesFocus:!1},hoverCard:{...mu,tab:`flow`},navigationMenu:{...mu,tab:`flow`,blur:`never`}};function _u(e,t){let n={...gu[e]};for(let e of Object.keys(mu)){let r=t[e];r!==void 0&&Object.assign(n,{[e]:r})}return n}var vu=()=>globalThis[Symbol.for(`ui-sdk.popup-elements@1`)]??=new WeakMap;function yu(e){let t=vu();t.set(e,(t.get(e)??0)+1);let n=!1;return()=>{if(n)return;n=!0;let r=(t.get(e)??1)-1;r>0?t.set(e,r):t.delete(e)}}function bu(e){let t=vu();for(let n=e;n;n=n.parentNode??n.host??null)if(t.has(n))return!0;return!1}function xu(e,t,n=`[data-slot="${e.getAttribute(`data-slot`)}"]`){return t.target.closest(n)===e}var Su=`a[href],area[href],button,input:not([type='hidden']),select,textarea,iframe,summary,audio[controls],video[controls],[contenteditable]:not([contenteditable='false']),[tabindex]`;function Cu(e){return!(e instanceof HTMLElement)||e.tabIndex<0||e.matches(`:disabled`)||e.closest(`[inert]`)||(e.checked?[]:wu(e)).some(e=>e.checked&&Cu(e))?!1:typeof e.checkVisibility==`function`?e.checkVisibility({visibilityProperty:!0}):e.getClientRects().length>0&&getComputedStyle(e).visibility!==`hidden`}function wu(e){return!(e instanceof HTMLInputElement)||e.type!==`radio`||!e.name?[]:(e.form?Array.from(e.form.elements):Array.from(e.getRootNode().querySelectorAll(`input[name="${CSS.escape(e.name)}"]`))).filter(t=>t instanceof HTMLInputElement&&t.type===`radio`&&t.name===e.name&&t.form===e.form)}function Tu(e){return Array.from(e.querySelectorAll(Su)).filter(Cu)}function Eu(e){let t=e=>[...e.filter(e=>e.index>0).sort((e,t)=>e.index-t.index),...e.filter(e=>e.index<=0)].flatMap(e=>e.stops),n=(e,r)=>{for(let i of e){let e=i.hasAttribute(`tabindex`)?i.tabIndex:0;if(i.hasAttribute(`inert`)||i.shadowRoot&&e<0)continue;let a=i.matches(Su)&&!i.shadowRoot?.delegatesFocus&&Cu(i)?[i]:[],o=i instanceof HTMLSlotElement?i.assignedElements():[];if(i.shadowRoot||o.length){let s=[];n(i.shadowRoot?.children??o,s),r.push({index:e,stops:[...a,...t(s)]})}else r.push({index:e,stops:a}),n(i.children,r)}},r=[];return n(e.children,r),r.flatMap(e=>e.stops)}function ed(e,t){let n=e=>{for(let n=e;n&&n!==t;n=n.parentElement)if(n.assignedSlot)return!0;return!1};return e.filter(e=>e.tabIndex>0&&!n(e)).sort((e,t)=>e.tabIndex-t.tabIndex)}function td(e,t){return Tu((e.ownerDocument??document).body).find(n=>!n.contains(e)&&!t?.contains(n)&&la(e,n))}var nd=`a[href],button,input:not([type="hidden"]),select,textarea,iframe,summary,[contenteditable]:not([contenteditable="false"]),[tabindex]`,rd=new WeakSet;function id(e,t){let n=e.closest(`[inert]`);for(;n&&ti(n);)n=n.parentElement?.closest(`[inert]`)??null;return e.tabIndex>=0&&!e.matches(`:disabled`)&&!(n!==t&&t.contains(n))}function ad(e,t){return e instanceof Element?e.matches(`a[href],button,input:not([type="hidden"]),select,textarea,iframe,summary,[contenteditable]:not([contenteditable="false"]),[tabindex]`)&&id(e,t)||od(e,t):!1}function od(e,t=e){return Array.from(e.querySelectorAll(nd)).some(e=>id(e,t))}function sd(e){return Array.from(e.querySelectorAll(`[inert]`)).some(ti)}function cd(e,t,{skipWhenHolding:n=!1,skipWhenUnwanted:r=!1}={}){let i=e.hasAttribute(`tabindex`)&&!rd.has(e),a=od(e),o=sd(e),s=()=>{if(i)return;let s=t(),c=s&&!a?`0`:n||o||r&&!s?`-1`:null;e.getAttribute(`tabindex`)!==c&&(c===null?(e.removeAttribute(`tabindex`),rd.delete(e)):(e.setAttribute(`tabindex`,c),rd.add(e)))};if(s(),typeof MutationObserver>`u`)return{check:s,stop:()=>{}};let c=new MutationObserver(t=>{for(let n of t)if(n.target!==e||n.type!==`attributes`){if(n.type===`attributes`||a&&n.removedNodes.length){a=od(e),o=sd(e);break}a||=Array.from(n.addedNodes).some(t=>ad(t,e))}s()});return c.observe(e,{childList:!0,subtree:!0,attributes:!0,attributeFilter:[`tabindex`,`disabled`,`href`,`contenteditable`,`inert`]}),{check:s,stop:()=>c.disconnect()}}z();var ld=`position:fixed;width:1px;height:1px;opacity:0;pointer-events:none;outline:none`;function ud(e,t){let n=e.ownerDocument,r,i=[],a=()=>{i.forEach(e=>e.remove()),i=[],r=void 0},o=()=>{let e=n.createElement(`span`);return e.tabIndex=0,e.setAttribute(`aria-hidden`,`true`),e.style.cssText=ld,e},s=()=>{let a=J(n);!i.length&&t()&&a instanceof HTMLIFrameElement&&Y(e,a)&&(r=a,i=[o(),o()],a.before(i[0]),a.after(i[1]))},c=()=>{s(),setTimeout(s)},l=P(n.defaultView??window,`blur`,c),u=P(n,`focusout`,c),d=P(n,`focusin`,t=>{let n=i.indexOf(t.composedPath()[0]),o=r;if(a(),n<0||!o)return;let s=Eu(e),c=n===0?-1:1;(s.at((s.indexOf(o)+c)%s.length)??e).focus({preventScroll:!0})});return()=>{l(),u(),d(),a()}}function dd(e,t){if(tf.get(e)?.(),ir.delete(e))e.setAttribute(`data-starting-style`,``),fd(e);else{let t=e.getAnimations?.({subtree:!0}).filter(of);e.setAttribute(`data-starting-style`,``),t?.every(t=>sf(t)!==e)&&_d(e.getAnimations({subtree:!0}).filter(e=>of(e)&&!t.some(t=>cf(e,t))))}let n,r,i=requestAnimationFrame(()=>r=setTimeout(()=>{e.removeAttribute(`data-starting-style`),t&&(n=Cd(e,t))}));return()=>{nf.delete(e),cancelAnimationFrame(i),clearTimeout(r),n?.(),e.removeAttribute(`data-starting-style`)}}function fd(e){let t=e.ownerDocument?.defaultView?.MutationObserver;if(!t)return _d(gd(e,0,new Map));nf.size||queueMicrotask(hd),af??=new t(e=>rf.push(...e)),pd(),af.observe(e,{attributes:!0,childList:!0,subtree:!0}),nf.set(e,rf.length)}function pd(){rf.push(...af?.takeRecords()??[])}function md(){pd();let e=new Map;return rf.forEach((t,n)=>{(t.type===`attributes`?[t.target]:t.addedNodes).forEach(t=>e.set(t,n))}),e}function hd(){let e=md();af?.disconnect(),af=void 0;let t=[...nf].map(([t,n])=>gd(t,n,e));nf.clear(),rf=[],t.forEach(_d)}function gd(e,t,n){return(e.getAnimations?.({subtree:!0})??[]).filter(r=>{let i=sf(r);for(;i&&i!==e;i=i.parentNode)if((n.get(i)??-1)>=t)return!1;return of(r)})}function _d(e){for(let t of e)try{t.finish()}catch{}}function vd(e,t){return ir.add(e),dd(e,t)}function yd(e){return e.split(`,`).map(e=>{let t=parseFloat(e)||0;return e.trim().endsWith(`ms`)?t/1e3:t})}function bd(e){return Math.max(xd(getComputedStyle(e)),xd(getComputedStyle(e,`::backdrop`)))}function xd(e){let t=(e,t,n=`1`)=>{let r=yd(e),i=yd(t),a=n.split(`,`).map(e=>e.trim()===`infinite`?1:parseFloat(e)||1);return r.map((e,t)=>(e*(a[t%a.length]??1)+(i[t%i.length]??0))*1e3)};return Math.max(0,...t(e.transitionDuration,e.transitionDelay),...t(e.animationDuration,e.animationDelay,e.animationIterationCount))}function Sd(e){let t=0;for(let n of e){let e=n.effect?.getComputedTiming(),r=Number(e?.endTime);if(!e||!Number.isFinite(r))continue;let i=r-(Number(e.localTime)||0);t=Math.max(t,i+(uf(n)?lf:0))}return t}function Cd(e,t,n=df){let r=!1,i=e.getAnimations?.({subtree:!0}).filter(n)??[],a=()=>{r||(r=!0,clearTimeout(o),t())},o=i.length?setTimeout(a,Math.max(bd(e),Sd(i))+50):void 0;return i.length?Promise.allSettled(i.map(e=>e.finished)).then(a):a(),()=>{r=!0,clearTimeout(o)}}function wd(e,t){e.toggleAttribute(`data-open`,t),e.toggleAttribute(`data-closed`,!t)}function Td(e,t){return ef(e,(e,n)=>{e(n),t()})}function Ed(e,t){let n=e.length,r=!1,i=[],a=e.map(e=>ef(e,(e,a)=>{i.push(e),r||=a,--n>0||(i.forEach(e=>e(r)),t())}));return()=>a.forEach(e=>e())}function ef(e,t){tf.get(e)?.();let n=nf.get(e);n!==void 0&&(nf.delete(e),_d(gd(e,n,md()))),e.removeAttribute(`data-starting-style`),e.setAttribute(`data-ending-style`,``);let r=e.hasAttribute(`inert`);r||e.setAttribute(`inert`,``);let i=e.ownerDocument?.defaultView?.MutationObserver,a=!1,o=i&&new i(()=>a=!0);o?.observe(e,{attributeFilter:[`inert`]});let s=0,c=!1,l=()=>{c||(c=!0,cancelAnimationFrame(s),tf.delete(e),e.removeAttribute(`data-ending-style`),a||=!!o?.takeRecords().length,o?.disconnect(),a||e.toggleAttribute(`inert`,r))},u=t=>{if(!t)return l();tf.set(e,l),s=requestAnimationFrame(()=>{s=requestAnimationFrame(l)})},d=!1,f=Cd(e,()=>t(u,d),pf);return d=!0,()=>{f(),l()}}var tf,nf,rf,af,of,sf,cf,lf,uf,df,ff,pf,mf,hf=t((()=>{s(),or(),tf=new WeakMap,nf=new Map,rf=[],of=e=>`transitionProperty`in e,sf=e=>e.effect?.target,cf=(e,t)=>sf(e)===sf(t)&&e.transitionProperty===t.transitionProperty,lf=1e3,uf=e=>e.playState===`paused`&&e.startTime===null&&!Number(e.currentTime),df=e=>!e.timeline||!(`source`in e.timeline),ff=e=>e.playState===`paused`||e.pending&&Number(e.currentTime)>0,pf=e=>df(e)&&!ff(e)&&(e.pending||typeof e.startTime!=`number`||e.startTime+2>=Number(e.timeline?.currentTime??1/0)),mf=e=>({"data-ending-style":e?``:void 0})}));hf();var gf=e=>e===e.ownerDocument.body||!e.isConnected||e.matches(`:disabled`)||ce(e,`[inert]`)!==null||e.checkVisibility?.({visibilityProperty:!0})===!1;z(),G(),or();function _f(e){return{consumeOutsidePress:e===!0||e===`pointer`,trapFocus:e===!0||e===`trap-focus`,inertAndLock:e===!0}}var vf={mouse:`pointer`,pen:`pointer`,touch:`touch`,keyboard:`keyboard`,virtual:`keyboard`,programmatic:`imperative`,agent:`imperative`},yf=e=>e?vf[ta(e)]:`imperative`,bf=new Set;function xf(e){return e===`initial`||e===`hover`?`none`:e===`touch`?`popup`:`auto`}function Sf(e){return e.focusable&&!e.consumed?!1:e.type!==`pointerdown`||`later`}var Cf=new Set([`text`,`search`,`url`,`tel`,`email`,`password`]);function wf(e){e.localName===`input`&&Cf.has(e.type)&&e.value&&e.getAttribute(`aria-expanded`)!==`true`&&e.select()}function Tf(e,t){for(let n of e){let e=n();if(e&&t(e))return e}}function Ef(){return E()}function ep(e,t,n){A(e,t,(e,t)=>`open`in e&&e.open!==t.open?n(!!e.open,t):void 0)}function tp(e,t,n,i=``,a){let o=e.trigger==null||e.trigger===i,s=e.open&&o;return{id:(e.trigger??a??i)===i?`${t}-trigger`:void 0,"aria-haspopup":n,"aria-expanded":String(s),"aria-controls":o&&e.mounted?`${t}-content`:void 0,...r(s)}}function np(e){let t=e.disabled&&e.focusableWhenDisabled;return{disabled:e.disabled&&!t?``:void 0,"aria-disabled":t?`true`:void 0,"data-disabled":e.disabled?``:void 0}}function rp(e){return{hidden:e.mounted?void 0:``,...r(e.open),...mf(!e.open&&e.mounted)}}function ip(e,t){return{id:`${t}-content`,tabindex:`-1`,...rp(e)}}var ap=`a[href],button,input,select,textarea,summary,[tabindex],[contenteditable]`;function op(e,t){return typeof e==`function`?e()??void 0:typeof e==`string`?t.querySelector(e)??void 0:e}function sp(e){return e.isConnected&&!ce(e,`[inert]`)}function cp(e){let t=e.getRangeAt(0).cloneRange();return{range:t,backward:!t.collapsed&&e.anchorNode===t.endContainer&&e.anchorOffset===t.endOffset}}function lp(){let e=J();return!e||gf(e)}function up(e,t){return e.x<t.left||e.x>t.right||e.y<t.top||e.y>t.bottom}function dp(e){return e.getRootNode().activeElement}var fp=()=>globalThis[Symbol.for(`ui-sdk.popover-reset@2`)]??=new WeakMap;function pp(e,t){let n=fp().get(e);n||fp().set(e,n={selectors:new Set,css:``});let r=n.selectors;if(!t.every(e=>r.has(e))){t.forEach(e=>r.add(e));let e=e=>e.map(e=>`${e}[popover]`).join(`, `),i=[...r].filter(e=>/-(backdrop|viewport)"\]$/.test(e)),a=i.length?` :where(${e(i)}) { inset: 0 }`:``;n.css=`@layer ui-sdk { :where(${e([...r])}) { inset: auto; width: auto; height: auto; max-width: none; max-height: none; margin: 0; padding: 0; border: 0; overflow: visible; color: inherit; background: none }${a} }`}n.css&&yn(e,`ui-sdk-popover-reset`,n.css)}var mp=new WeakSet;function hp(e){W&&!mp.has(e)&&(mp.add(e),Cn(()=>{pp(document,e),Sn(document)}))}var gp;function _p(e){let t=globalThis.CloseWatcher;if(!t||!/Android/.test(navigator.userAgent))return;let n,r=!1,i=()=>{if(r)return;try{n=new t}catch{return}let a=!1;n.addEventListener(`cancel`,t=>{let n=!gp;if(n){let e=gp=[];setTimeout(()=>{gp=void 0;for(let t of e.reverse())t()})}n&&performance.now()-en()>=100?(a=!0,e(t)&&t.preventDefault()):t.preventDefault()}),n.addEventListener(`close`,()=>{a||gp?.push(i)})};return i(),()=>{r=!0,n?.destroy()}}var vp=new WeakSet,yp=new WeakMap,bp=new WeakMap,xp=new WeakSet,Sp=new WeakMap;function Cp(e,t){for(let n=e;n;n=n.parent)if(n===t||xp.has(n)&&(n.order??0)>(t.order??0))return!0;return!1}function wp(e){let t=_u(e.preset,e),n=()=>typeof t.tab==`function`?t.tab(e.modal()):t.tab,{store:r}=e,i,a,o,s=!1,c,l,u,d,f=r.get().open?`initial`:`imperative`,p=t.focusOnMount&&r.get().open,m=!1,h=!1,g=!1,_=!0,v=!1,y,b,x,S=!1,C,w=r.get().open,T=()=>void 0,E=[],D=e.returnTrigger??e.trigger,O,k,A,j,M=(t,n)=>e.onOpenChangeComplete?.(t,n),N=e=>e||!!a?.el&&W;ep({store:r},[`mounted`],e=>N(e)===e?{mounted:e}:void 0);function F(e){let t=J();if(t&&t!==t.ownerDocument.body)return e?xi(t,t=>Y(e,t)):t}function L(e){y=e;let t=e?.isContentEditable?e.ownerDocument.getSelection():null;C=t?.rangeCount&&e.contains(t.anchorNode)?cp(t):void 0;let n=y&&on(y),r=n?void 0:cn();T=n?.returnTarget??(()=>r)}function R(){if(ee(),b=void 0,!W||i||!t.movesFocus)return;let n=new Map,r=e=>{let t=e;for(;t&&!n.has(t);)n.set(t,[t.scrollTop,t.scrollLeft]),t=t.parentElement??t.getRootNode().host};r(e.trigger()??y??document.scrollingElement);let a=e=>r(e instanceof Element?e:e.host);x={watch:a,stop:q(a)},b=n}function ee(){x?.stop(),x=void 0}let z=r.get().open;r.subscribe(()=>{let{open:n}=r.get();if(n===z)return;if(z=n,n){if(j?.(!0),e.onOpenChange?.(!0),c?.(),c=l=void 0,a)for(let e of[a.el,a.backdrop])e&&wd(e,!0);let t=e.trigger();v=f===`imperative`&&!!t&&bf.has(t),p=!v,m=!0,_=!0,L(W?F(i?.el):void 0),R();let n=D();w=f===`imperative`||g&&!!y&&!on(y)&&!cn()&&!(n&&Y(n,y));let o=!!a;r.set({mounted:!0}),i?(o&&se(),re()):W||(m=!1,M(!0));return}ee();let h=t.movesFocus&&!v&&_;_=!0,p=!1,m=!1,f=`imperative`,g=!1;let b=j?.(!1);s=b?.reason===`outside-press`;let x=a?.el;u?.(),u=void 0,o&&sn(H());let S=T,E=C;if(C=void 0,!x||!W){e.onOpenChange?.(!1,b),r.set({mounted:!1}),M(!1,b);return}let O=J(),k=e.trigger(),A=!O||O===x.ownerDocument.body||Y(x,O)||!!o&&an(o,O)&&!(k&&Y(k,O));e.onOpenChange?.(!1,b),i?.config.onClose?.();let N=Ct(),I=e.finalFocus?.()??`trigger`,B=[x,...a?.backdrop?[a.backdrop]:[]];B.forEach(e=>wd(e,!1));let V=h===!0&&A&&du(),U=!1,te,K=()=>{U=!0,c=l=void 0,r.set({mounted:!1}),se(),M(!1,b)},q=Ed(B,()=>{V?te=K:K()});if(!U){let e=()=>{te=void 0,q()};c=e,l=()=>{e(),K()}}if(d?.(),d=void 0,!h||!A)return;if(h===!0){let t=e=>{G(x,S,!1,E,e);let t=J();setTimeout(()=>{t&&!t.isConnected&&lp()&&!wt(N)&&G(x,S,!1,void 0,e)})};V?queueMicrotask(()=>{wt(N)||t(e.finalFocus?.()??I),V=!1,te?.()}):t(I);return}if(h===`unless-moved`){queueMicrotask(()=>{let e=J();e&&e!==x.ownerDocument.body&&!Y(x,e)||wt(N)||G(x,S,!1,E,I)});return}let ne=()=>{ie(),clearTimeout(ae),setTimeout(()=>{let e=J();(lp()||e&&Y(x,e))&&G(x,S,!1,E,I)})},ie=P(window,`pointerup`,ne,{capture:!0}),ae=setTimeout(ne,1e3)});function B(t,n,r=T,i=!1){let a=()=>r(n,i),o=()=>U(t,i);return w?[()=>y,a,D,o,e.trigger]:[D,()=>y,a,o,e.trigger]}let V=!1;function H(e=sp,t=!1){if(!V){V=!0;try{return Tf(B(a?.el,e,T,t),e)}finally{V=!1}}}function U(e,t=!1){let n=E[0]?.node;if(n?.isConnected&&!e?.contains(n)){for(let t of[...E.slice(1).map(e=>e.node),n.ownerDocument.body]){let r=Tu(t).filter(t=>!e?.contains(t)),i=r.find(e=>la(n,e)&&!n.contains(e))??r.filter(e=>la(e,n)).pop();if(i)return i}return}let r=E.findIndex((e,t)=>!e.node.isConnected&&E[t+1]?.node.isConnected);if(r===-1)return;let i=E[r],a=i.next?.deref(),o=i.previous?.deref(),s=E[r+1].node,c=e=>!!e?.isConnected&&e.parentNode===s,l=c(a)?a.previousElementSibling===(i.previous?o:null):!i.next&&(i.previous?c(o)&&!o.nextElementSibling:!s.firstElementChild);if(t&&!l)return;let u=(e,t)=>e.contains(t)||la(e,t),d=c(a)?e=>u(a,e):c(o)?e=>la(o,e)&&!o.contains(e):e=>u(s,e);for(let{node:t}of E.slice(r+1)){let n=Tu(t).filter(t=>!e?.contains(t)),r=c(o)?n.filter(e=>!u(o,e)||o.contains(e)).pop():void 0,i=n.find(d)??r??n[0];if(i)return i}}function G(t,n,r=!1,i,a=e.finalFocus?.()??`trigger`){if(a===`none`)return;let o=e=>{if(!sp(e)||t.contains(e))return!1;let n=e.ownerDocument.getSelection(),r=i&&e===y?n?.rangeCount&&e.contains(n.anchorNode)?cp(n):i:void 0;if(ra(e),J()!==e)return!1;if(r&&e.contains(r.range.startContainer)){let{startContainer:e,startOffset:t,endContainer:i,endOffset:a}=r.range;r.backward?n?.setBaseAndExtent(i,a,e,t):n?.setBaseAndExtent(e,t,i,a)}return!0},s=B(t,o,n,r);a!==`trigger`&&s.unshift(()=>op(a,t.ownerDocument)),Tf(s,o)}function K(e,n){if(!p||!a||!r.get().open||!t.movesFocus)return;p=!1;let i=xf(f),o=f===`initial`&&t.focusOnMount||i===`popup`&&n?.()?`auto`:i;if(o===`none`)return;let s=()=>{if(!a||!r.get().open)return;let t=o===`popup`?a.el:e?.();if(!t||(ia(t),!a||!r.get().open))return;let n=J();!n||!Y(t,n)&&!Y(a.el,n)?ia(a.el):wf(t)};h?requestAnimationFrame(()=>{let e=J();a&&e&&Y(a.el,e)||s()}):s()}function ne(i,c,l){let h=[],g=e.trigger(),_=c.host?.()??i;ee(),f===`initial`&&!y&&L(F(i));let x=i.hasAttribute(`hidden`);i.removeAttribute(`hidden`),_.removeAttribute(`hidden`);let C=a?.backdrop;if(C){let e=ie(C,c.inline);h.push(()=>{e(),ae(C)})}if(!c.inline){_.setAttribute(`popover`,`manual`);try{_.showPopover()}catch{}let e=b&&J();if(e&&Y(i,e))for(let[e,[t,n]]of b)e.scrollTo({top:t,left:n,behavior:`instant`})}if(b=void 0,(l||x)&&ir.add(i),c.position&&e.position){let t=e.position(()=>c.anchor?.()??e.trigger(),i,c.position,()=>e.close(`anchor-hidden`,{focus:!1}));O=t.place,k=t.follow,h.push(t,()=>O=k=void 0),c.rendered&&h.push(c.rendered(t.follow))}c.inline||te()||_.style.zIndex||(_.style.zIndex=`2147483000`),h.push(dd(i,m?()=>{m=!1,M(!0)}:void 0)),Ci(i);let w=v?_f(!1):e.modal(),T=t.blur,j=e.persistent?.()??[],N=(e,t)=>e===i&&!!t&&`clientX`in t&&up({x:t.clientX,y:t.clientY},i.getBoundingClientRect()),I=D()??(!g&&y?.isConnected?y:void 0);(I||!g)&&(E=[]);for(let e=I??null;e&&e!==i.ownerDocument.body;e=e.parentElement){let{nextElementSibling:t,previousElementSibling:n}=e;E.push({node:e,next:t&&new WeakRef(t),previous:n&&new WeakRef(n)})}let R={parent:e.parent?.()??(g?on(g):Et().reverse().find(e=>{let t=bp.get(e)??e.el;return!!t&&oe(t,i)})),active:()=>r.get().open,exiting:()=>!r.get().open&&r.get().mounted,modal:w.consumeOutsidePress,blocking:typeof t.blocking==`function`?t.blocking(w):t.blocking,outsidePress:t.outsidePress,shield:t.shield,component:e.owner?.component,id:e.owner?.id,el:i,covers:e=>_.contains(e),contains:(t,n)=>i.contains(t)&&!N(t,n)||j.some(e=>e.contains(t))||(e.contains?e.contains(t,n):!!e.trigger()?.contains(t)),overBackdrop:(e,t)=>s&&!!a?.backdrop&&!up({x:e,y:t},a.backdrop.getBoundingClientRect())&&up({x:e,y:t},i.getBoundingClientRect()),returnTarget:H,onOutsidePress:t=>{let n=t.composedPath()[0];e.close(`outside-press`,{event:t,focus:Sf({type:t.type,focusable:!!n?.closest?.(ap),consumed:w.consumeOutsidePress})})},takesEscape:e.takesEscape,onEscape:ce,onBlur:T===`never`?void 0:T===`always`?t=>e.close(`window-blur`,{event:t,focus:!1}):(t=>setTimeout(()=>{let n=dp(i)??i.ownerDocument.activeElement;n?.tagName===`IFRAME`&&!i.contains(n)&&e.close(`focus-out`,{event:t,focus:!1})}))};o=R,yp.set(R,[i,...C?[C]:[]]),bp.set(R,_),h.push(hn(R)),Sp.set(R,{inside:e=>oe(e,i)||!!g&&e.contains(g),again:()=>{let e=J();se();for(let e of[_,C])try{e?.hidePopover()}catch{}re(),e&&e!==J()&&e.focus({preventScroll:!0})}}),w.inertAndLock&&xp.add(R);for(let t of[e.onShow,c.onShow]){let e=t?.(R);e&&h.push(e)}let z,B,V,U=()=>{let e=[i,...a?.backdrop?[a.backdrop]:[],...j];g&&t.keepTrigger&&e.push(g);for(let t of Et())t!==R&&Cp(t,R)&&e.push(...yp.get(t)??[]);z=lr(i.ownerDocument,i);let n=ni(e);R.keep=n.keep,u=B=n},W=()=>{V?.(),B?.(),z?.(),u===B&&(u=void 0),B=z=R.keep=void 0};w.inertAndLock&&(V=wn(()=>{if(V=void 0,!r.get().open)return;let e=J();U(),n()===`trap`&&e&&!sp(e)&&(p=!0,K(c.initialFocus,c.chosenFocus))})),A=()=>{let n=v?_f(!1):e.modal();R.modal=n.consumeOutsidePress,R.blocking=typeof t.blocking==`function`?t.blocking(n):t.blocking,n.inertAndLock?xp.add(R):xp.delete(R),n.inertAndLock&&!w.inertAndLock&&r.get().open?U():!n.inertAndLock&&w.inertAndLock&&W(),w=n},h.push(W,()=>A=void 0);let G=new Set(Et());for(let e=R.parent;e;e=e.parent)G.add(e);G.delete(R);for(let e of G)if(e.keep&&Cp(R,e))for(let t of[i,...C?[C]:[]])h.push(e.keep(t));if(n()===`flow`&&t.dismissOnFocusLoss){let t;h.push(P(i.ownerDocument,`mousedown`,e=>{t=e,S=!1,setTimeout(()=>{t===e&&(t=void 0)})},{capture:!0}),P(i.ownerDocument,`focusin`,n=>{S=!1;let a=dp(i)??n.target;r.get().open&&!an(R,a)&&(t&&R.contains(a,t)||e.close(`focus-out`,{event:n,focus:!1}))}),P(i,`focusout`,t=>{S&&!t.relatedTarget&&setTimeout(()=>{let n=J(i.ownerDocument);r.get().open&&!(n&&an(R,n))&&e.close(`focus-out`,{event:t,focus:!1})})}))}if(t.movesFocus){let e,t,n=e=>{clearTimeout(t),t=setTimeout(()=>{let t=J(i.ownerDocument);r.get().open&&gf(e)&&(!t||gf(t))&&ia(i)})},a=new MutationObserver(t=>{if(!e)return;let r=e,a=t.some(e=>e.type===`attributes`&&e.target!==i&&Y(e.target,r));(!e.isConnected||a&&gf(e))&&(n(e),e=void 0)}),o={childList:!0,subtree:!0,attributes:!0},s=t=>{e=t;for(let e=t.getRootNode();e instanceof ShadowRoot&&e!==i.getRootNode();e=e.host.getRootNode())a.observe(e,o)};a.observe(i,o);let c=J(i.ownerDocument);c&&Y(i,c)&&s(c);let l=e=>!vp.has(e)&&(vp.add(e),!0);h.push(P(i,`focusin`,e=>{l(e)&&s(e.composedPath()[0])}),P(i,`focusout`,t=>{l(t)&&(e=void 0,t.relatedTarget||n(t.composedPath()[0]))}),()=>{a.disconnect(),clearTimeout(t)})}if(h.push(ud(i,()=>n()===`trap`)),t.closeWatcher){let t=_p(t=>(e.close(`back`,{event:t,focus:!0}),r.get().open));t&&(d=t,h.push(()=>{t(),d===t&&(d=void 0)}))}let q,ne=(t,n=t.target)=>{q=t;let r=t.submitter,i=r?.getAttribute(`formmethod`)??n.getAttribute(`method`);t.defaultPrevented||i?.toLowerCase()!==`dialog`||on(n)!==R||(t.preventDefault(),e.close(`close-press`,{event:t,focus:!0,returnValue:r?.value||void 0}))},le,ue=e=>{let t=e.target;le=setTimeout(()=>q!==e&&ne(e,t))},de=i.getRootNode();de.addEventListener(`submit`,ne),i.addEventListener(`submit`,ue,!0),h.push(()=>{de.removeEventListener(`submit`,ne),i.removeEventListener(`submit`,ue,!0),clearTimeout(le)}),r.get().open&&!p&&n()===`trap`&&lp()&&(p=!0);let fe=()=>{let e=Et().filter(e=>e!==R&&(e.order??0)<(R.order??0)&&Sp.get(e)?.inside(_));for(let t of e){let n=Sp.get(t);e.some(e=>e!==t&&e.el instanceof HTMLElement&&n.inside(e.el))||n.again()}};return fe(),queueMicrotask(()=>o===R&&fe()),queueMicrotask(()=>K(c.initialFocus,c.chosenFocus)),()=>{if(h.forEach(e=>e()),o===R&&(o=void 0),!r.get().mounted&&(i.toggleAttribute(`hidden`,!0),!c.inline))try{_.hidePopover()}catch{}}}function re(e=!1){if(!i||a)return;let{el:t,config:n}=i;a={el:t,cleanup:()=>{},backdrop:n.backdrop?.()},a.cleanup=ne(t,n,e)}function ie(e,t=!1){if(e.removeAttribute(`hidden`),t)return dd(e);e.setAttribute(`popover`,`manual`);try{e.showPopover()}catch{}return!te()&&!e.style.zIndex&&(e.style.zIndex=`2147483000`),dd(e)}function ae(e){if(!r.get().mounted){e.toggleAttribute(`hidden`,!0);try{e.hidePopover()}catch{}}}function se(){if(!a)return;let{cleanup:e}=a;a=void 0,e()}function ce(t){t.preventDefault(),e.onEscape?e.onEscape(t):e.close(`escape-key`,{event:t,focus:!0})}return{bind(n,o={}){let s=!1,c=yu(n),u=()=>{i={el:n,config:o},r.get().mounted&&(a&&a.el!==n&&se(),re(!0))};return n.isConnected?u():queueMicrotask(()=>{!s&&n.isConnected&&u()}),()=>{s=!0;let o=e.finalFocus?.()??`trigger`;if(c(),i?.el===n&&(i=void 0,a?.el===n)){let e=J(),a=r.get().open&&t.movesFocus&&!v&&(!e||e===n.ownerDocument.body||Y(n,e)),s=T;if(l?.(),se(),a){let e=C;C=void 0,queueMicrotask(()=>{!i&&!n.isConnected&&lp()&&G(n,s,!0,e,o)})}}}},keydown:function(t){if(S=t.key===`Tab`,t.key===`Escape`&&o)return mn(o,t);if(t.key===`Escape`&&r.get().open&&!Et().length&&!t.defaultPrevented&&!I(t))return ce(t);let i=a?.el;if(t.key!==`Tab`||!i)return;let s=n();if(s===`native`)return;if(s===`close`)return e.close(`focus-out`,{event:t,focus:!1});let c=Tu(i),l=Eu(i),u=l[0],d=l.at(-1),f=J(),p=!u||f===u||f===i,m=!d||f===d,h=s===`trap`?ed(c,i):[];if(h.length){let e=[...h,...c.filter(e=>!h.includes(e))],n=e.indexOf(f),r=f===i?e.at(t.shiftKey?-1:0):e.at((n+(t.shiftKey?-1:1))%e.length),a=h.includes(f)||!!r&&h.includes(r),o=f?.shadowRoot,s=!t.shiftKey&&!!o&&Tu(o).length>0;if(f!==i&&(n<0||!a||s))return;t.preventDefault(),r?.focus({preventScroll:!0});return}if(s===`trap`){if(t.shiftKey?p:m){t.preventDefault(),((t.shiftKey?d:u)??i).focus({preventScroll:!0});return}let e=c.indexOf(f),n=e<0?void 0:c[e+(t.shiftKey?-1:1)],r=n&&!n.checked?wu(n):[];if(r.some(e=>e.checked)&&!r.includes(f)){t.preventDefault(),n?.focus({preventScroll:!0});return}setTimeout(()=>{let e=J(i.ownerDocument);a?.el===i&&!(e&&(Y(i,e)||o&&an(o,e)))&&((t.shiftKey?d:u)??i).focus({preventScroll:!0})});return}let g=e.trigger()??(y?.isConnected?y:void 0);if(g){if(t.shiftKey&&p)t.preventDefault(),g.focus({preventScroll:!0});else if(!t.shiftKey&&m){let e=td(g,i);if(!e)return;t.preventDefault(),e.focus()}}},triggerKeydown(e){let t=a?.el;e.key===`Tab`&&!e.shiftKey&&t&&r.get().open&&n()===`flow`&&(e.preventDefault(),(Eu(t)[0]??t).focus({preventScroll:!0}))},opening(e,t){f=e,h=t?.type===`pointerdown`,g=t?.type===`keydown`},opener:()=>f,observe(e){j=e},requestClose:(t,n)=>e.close(t,{event:n,focus:!0}),returnFocus(e){_=e},initialFocus:K,place:()=>O?.(),checkPlacement:()=>k?.(),updateModal:()=>A?.(),layer:()=>o,element:()=>a?.el,mountedAs:N,backdrop(e){if(!a||a.backdrop===e)return()=>{};let{el:t}=a,n=i?.config.host?.()??t,r=!!i?.config.inline;a.backdrop=e;let s=ie(e,r),c=J();if(!r)try{n.hidePopover(),n.showPopover()}catch{}c&&c!==J()&&c.focus({preventScroll:!0});let l=o?.keep?.(e);return()=>{l?.(),s(),a?.backdrop===e&&(a.backdrop=void 0),ae(e)}}}}function Tp(e){if(e!==null)return e===`false`?!1:e===`pointer`||e===`trap-focus`?e:!0}function Ep(e){if(e!==null)return e===`false`?!1:e!==`pointer`||`pointer`}Ea();function em(e,t={}){let n=()=>e().dismissible!==!1,r=(t,n)=>e().onDismissAttempt?.({reason:t,event:n});return{allows(e,i){let a=t.refusal?.(e)??(ga(e)&&!n()?`attempt`:void 0);return!a||(a===`attempt`&&e!==`focus-out`&&e!==`window-blur`&&(r(e,i),t.refused?.(e)),!1)},sheet:{dismissible:n,onDismissAttempt:e=>r(`swipe`,e)}}}function tm(e,t){return pa([...e.parts()].filter(e=>e.slot===t&&!!e.el?.isConnected)).map(({el:e,key:t,props:n})=>({el:e,key:t,props:n}))}function nm(e,t=!1){return e===`start`||e===`inline-start`?t?`right`:`left`:e===`end`||e===`inline-end`?t?`left`:`right`:e}var rm,im,am=t((()=>{rm=e=>e===`start`||e===`end`||e===`inline-start`||e===`inline-end`,im={top:`bottom`,bottom:`top`,left:`right`,right:`left`}}));am();var om;function sm(){return om??=typeof CSS<`u`&&typeof CSS.supports==`function`&&[`position-anchor: --a`,`position-try-fallbacks: flip-y`,`position-visibility: always`].every(e=>CSS.supports(e))}var cm=e=>{let t=document.documentElement;return!e.x&&!e.y&&Math.abs(e.width-t.clientWidth)<1&&Math.abs(e.height-t.clientHeight)<1};function lm(e,t,n,r,i){if(!sm()||e.getRootNode()!==n.getRootNode()||!(t.width||t.height)||!cm(i))return!1;let a=e=>e.split(`,`).some(e=>parseFloat(e)>0);return!a(r.transitionDuration)&&(r.animationName===`none`||!a(r.animationDuration))}function um(e,t,n,r,i){let{sideOffset:a,alignOffset:o,collisionPadding:s}=r,c=t===`top`||t===`bottom`,[l,u]=c?[`left`,`right`]:[`top`,`bottom`],d=c?i.width:i.height,f=n===`start`?`anchor(${l}) + ${o}px`:n===`end`?`anchor(${u}) - ${d+o}px`:`anchor(center) - ${d/2-o}px`,p=im[t];return{[p]:`round(anchor(${t}), 1px)`,[t]:`auto`,[`margin-${p}`]:`${a}px`,[`margin-${t}`]:`${s}px`,[l]:`round(min(max(${f}, min(${s}px, anchor(${u}))), max(100% - ${d+s}px, anchor(${l}) - ${d}px)), 1px)`,"position-anchor":e,"position-try-fallbacks":c?`flip-y`:`flip-x`,"position-visibility":`always`}}var dm=new WeakMap,fm=globalThis[Symbol.for(`ui-sdk.anchor-names@1`)]??={count:0};function pm(e){let t=dm.get(e);if(t||(t=`--ui-anchor-${++fm.count}`,dm.set(e,t)),!e.style.getPropertyValue(`anchor-name`).split(`,`).some(e=>e.trim()===t)){let n=getComputedStyle(e).getPropertyValue(`anchor-name`);e.style.setProperty(`anchor-name`,n&&n!==`none`?`${n}, ${t}`:t)}return t}function mm(e){let t=dm.get(e),n=e.style.getPropertyValue(`anchor-name`).split(`,`).map(e=>e.trim()).filter(e=>e&&e!==t);n.length?e.style.setProperty(`anchor-name`,n.join(`, `)):e.style.removeProperty(`anchor-name`),e.getAttribute(`style`)||e.removeAttribute(`style`)}var hm=new Map,gm=()=>{},_m=gm,vm=e=>hm.forEach((t,n)=>e.target instanceof Node&&t?.contains(e.target)||n()),ym=e=>hm.forEach((t,n)=>e.some(e=>e.attributeName!=`aria-activedescendant`&&!t?.contains(e.target))&&n());function bm(){let e=new AbortController,t={capture:!0,passive:!0,signal:e.signal},n=[[document,[`scroll`,`load`,`input`,`pointermove`,`focusin`,`transitionstart`,`animationstart`]],[window,[`resize`]],[window.visualViewport,[`resize`,`scroll`]],[document.fonts,[`loadingdone`]]];for(let[e,r]of n)for(let n of r)e?.addEventListener(n,vm,t);let r=new MutationObserver(ym);return r.observe(document,{subtree:!0,childList:!0,attributes:!0,characterData:!0}),()=>{e.abort(),r.disconnect()}}var xm=new Map;function Sm(e){let t=new AbortController,n={capture:!0,passive:!0,signal:t.signal};for(let t of[`scroll`,`load`,`transitionstart`,`animationstart`])e.addEventListener(t,vm,n);let r=new MutationObserver(ym);return r.observe(e,{subtree:!0,childList:!0,attributes:!0,characterData:!0}),()=>{t.abort(),r.disconnect()}}function Cm(e){let t=[];for(let n=e;n;)n.nodeType===11&&`host`in n?(t.push(n),n=n.host):n=n.assignedSlot??n.parentNode;return t}function wm(e){let t=[...e];for(let e of t){let t=xm.get(e)??{count:0,stop:Sm(e)};t.count++,xm.set(e,t)}return()=>{for(let e of t.splice(0)){let t=xm.get(e);--t.count||(t.stop(),xm.delete(e))}}}function Tm(e,t){hm.size||(_m=bm());let n=typeof ResizeObserver==`function`?new ResizeObserver(e):void 0;return t&&n?.observe(t),hm.set(e,n&&t),()=>{n?.disconnect(),hm.delete(e),hm.size||(_m(),_m=gm)}}am(),or();function Em(e){let t=e;if(!e.getClientRects().length&&(getComputedStyle(e).display!==`contents`||((t=e.ownerDocument.createRange()).selectNodeContents(e),!t.getClientRects().length)))return;let{x:n,y:r,width:i,height:a}=t.getBoundingClientRect();return{x:n,y:r,width:i,height:a}}function eh(e){let t=`getBoundingClientRect`in e?e.getBoundingClientRect():{width:0,height:0,...e};return{x:t.x,y:t.y,width:t.width,height:t.height,left:t.x,top:t.y,right:t.x+t.width,bottom:t.y+t.height}}var th=e=>e===`top`||e===`bottom`;function nh(e,t,n,r,i){let{sideOffset:a,alignOffset:o}=i,s=n===`top`||n===`bottom`,c=0,l=0;return n===`bottom`&&(l=e.y+e.height+a),n===`top`&&(l=e.y-t.height-a),n===`right`&&(c=e.x+e.width+a),n===`left`&&(c=e.x-t.width-a),s?(r===`start`&&(c=e.x+o),r===`center`&&(c=e.x+e.width/2-t.width/2+o),r===`end`&&(c=e.x+e.width-t.width-o)):(r===`start`&&(l=e.y+o),r===`center`&&(l=e.y+e.height/2-t.height/2+o),r===`end`&&(l=e.y+e.height-t.height-o)),{x:c,y:l}}function rh(e,t,n,r,i){return e===`bottom`?t.y+n.height-(r.y+r.height-i):e===`top`?r.y+i-t.y:e===`right`?t.x+n.width-(r.x+r.width-i):r.x+i-t.x}function ih(e,t,n,r){let{sideOffset:i,collisionPadding:a}=r,o=e===`bottom`?n.y+n.height-a-(t.y+t.height+i):e===`top`?t.y-i-a-n.y:n.height-a*2,s=e===`right`?n.x+n.width-a-(t.x+t.width+i):e===`left`?t.x-i-a-n.x:n.width-a*2;return{width:Math.max(0,s),height:Math.max(0,o)}}var ah=(e,t,n=!1)=>n&&th(e)&&t!==`center`?t===`start`?`end`:`start`:t,oh=(e,t,n)=>Math.min(Math.max(e,t),Math.max(t,n));function sh(e,t,n,r){let i={x:0,y:0,...n},a={...r,side:nm(r.side,r.rtl)},o=ah(a.side,a.align,a.rtl),s=a.side,c=nh(e,t,s,o,a),l=rh(s,c,t,i,a.collisionPadding);if(l>0){let n=im[s],r=nh(e,t,n,o,a);rh(n,r,t,i,a.collisionPadding)<l&&(s=n,c=r)}let u=a.collisionPadding,d=ih(s,e,i,a),f=!1;if(rh(s,c,t,i,u)>0&&((s===`top`||s===`bottom`)&&t.height&&(e.height>=t.height||a.inside)?(f=!0,c.y=oh(oh(c.y,i.y+u,i.y+i.height-t.height-u),e.y,e.y+e.height-t.height),d.height=Math.max(0,i.height-u*2)):(s===`left`||s===`right`)&&t.width&&(e.width>=t.width||a.inside)&&(f=!0,c.x=oh(oh(c.x,i.x+u,i.x+i.width-t.width-u),e.x,e.x+e.width-t.width),d.width=Math.max(0,i.width-u*2))),s===`top`||s===`bottom`){let n=oh(c.x,i.x+u,i.x+i.width-t.width-u);c.x=n===c.x?n:oh(n,e.x-t.width,e.x+e.width)}else{let n=oh(c.y,i.y+u,i.y+i.height-t.height-u);c.y=n===c.y?n:oh(n,e.y-t.height,e.y+e.height)}return{...c,side:s,align:a.align,available:d,inside:f}}var ch=3,lh=500,uh=[`--available-height`,`--available-width`],dh=!1;function fh(){dh||(dh=!0,Cn(()=>_n(uh)))}function ph(e){let t=new Map,n=(e,n)=>t.get(e)!==n&&(t.set(e,n),!0);return{style(t,r){n(`style:${t}`,r)&&e.style.setProperty(t,r)},attribute(t,r){n(t,r)&&(r===null?e.removeAttribute(t):e.setAttribute(t,r))},reset:()=>t.clear()}}function mh(){let e=window.visualViewport;return{x:e?.offsetLeft??0,y:e?.offsetTop??0,width:e?.width??document.documentElement.clientWidth,height:e?.height??document.documentElement.clientHeight}}var hh=[`position-anchor`,`position-try-fallbacks`,`position-visibility`],gh=e=>typeof e.arrow==`function`?e.arrow():e.arrow,_h=e=>[e.side,e.align,e.sideOffset,e.alignOffset,e.collisionPadding,e.arrowPadding].join();function vh(e,t){let n=t=>parseFloat(e.getPropertyValue(t))||0,r=(t,r)=>e.boxSizing===`border-box`?0:n(`padding-${t}`)+n(`padding-${r}`)+n(`border-${t}-width`)+n(`border-${r}-width`),i=parseFloat(e.width)+r(`left`,`right`),a=parseFloat(e.height)+r(`top`,`bottom`),o={width:Math.abs(i-t.width)<1,height:Math.abs(a-t.height)<1};return{width:o.width?i:t.width,height:o.height?a:t.height,exact:o}}var yh=e=>{let t=parseFloat(e)||0;return e.endsWith(`turn`)?t*2*Math.PI:e.endsWith(`grad`)?t*Math.PI/200:e.endsWith(`rad`)?t:t*Math.PI/180},bh=(e,t,n=!1)=>t>.01&&Math.abs(e-t)>=(n?.05:1)?e/t:1;function xh(e,t,n){let r=!!n.translate&&n.translate!==`none`,i=!!n.rotate&&n.rotate!==`none`,a=!!n.scale&&n.scale!==`none`,o=!!n.transform&&n.transform!==`none`;if(!r&&!i&&!a&&!o)return{x:e.x,y:e.y,scale:{x:bh(e.width,t.width,t.exact?.width),y:bh(e.height,t.height,t.exact?.height)}};let[s=0,c=0]=n.transformOrigin.split(` `).map(e=>parseFloat(e)||0),l=(e,t)=>e?e.endsWith(`%`)?parseFloat(e)/100*t:parseFloat(e)||0:0,u=r?n.translate.split(` `):[],d=l(u[0],t.width),f=l(u[1],t.height),p=i?n.rotate.split(` `):[],[m,h,g]={x:[1,0,0],y:[0,1,0],z:[0,0,1]}[p[0]]??(p.length===4?p.slice(0,3).map(parseFloat):[0,0,1]),_=Math.hypot(m,h,g)||1,[v,y,b]=[m/_,h/_,g/_],x=p.length?yh(p[p.length-1]):0,[S,C]=[Math.cos(x),Math.sin(x)],w=[S+(1-S)*v*v,(1-S)*v*y-C*b,(1-S)*v*y+C*b,S+(1-S)*y*y],[T=1,E=T]=a?n.scale.split(` `).map(parseFloat):[],D=o?/^matrix(3d)?\((.*)\)$/.exec(n.transform):null,O=D?.[2].split(`,`).map(parseFloat)??[],[k,A,j,M,N,P,F,I,L]=D?D[1]?[O[0],O[1],O[4],O[5],O[12],O[13],O[3],O[7],O[15]]:[...O,0,0,1]:[1,0,0,1,0,0,0,0,1],R=(e,t)=>{let[n,r]=[e-s,t-c],i=F*n+I*r+L||1,a=T*(k*n+j*r+N)/i,o=E*(A*n+M*r+P)/i;return[s+d+w[0]*a+w[1]*o,c+f+w[2]*a+w[3]*o]},ee=[R(0,0),R(t.width,0),R(0,t.height),R(t.width,t.height)],z=ee.map(([e])=>e),B=ee.map(([,e])=>e),V=Math.min(...z),H=Math.min(...B),U={x:bh(e.width,Math.max(...z)-V,t.exact?.width),y:bh(e.height,Math.max(...B)-H,t.exact?.height)};return{x:e.x-U.x*V,y:e.y-U.y*H,scale:U}}function Sh(e,t,n,r,i){let a=r===`top`||r===`bottom`,o=a?n.width:n.height,s=(a?e.x+e.width/2-t.x:e.y+e.height/2-t.y)-o/2,c=(a?t.width:t.height)-o-i,l=Math.max(i,Math.min(s,c));return{offset:Math.round(l),clamped:Math.abs(l-s)>.5}}function Ch(e,t,n,r){let i=n===`top`||n===`bottom`,a=i?e.x+e.width/2-t.x:e.y+e.height/2-t.y,o=i?t.width:t.height;return Math.round(Math.min(Math.max(a,r),Math.max(r,o-r)))}function wh(e,t,n,r,i,a){if(e===`top`||e===`bottom`){let o=n?r.right-a.x:r.left-a.x,s=n?r.left-a.x:r.right-a.x,c=t===`center`?r.left+r.width/2-a.x:t===`start`?o:s;return a.inside?[c,e===`bottom`?0:i.height]:[c,(e===`bottom`?r.bottom:r.top)-a.y]}let o=t===`center`?r.top+r.height/2-a.y:t===`start`?r.top-a.y:r.bottom-a.y;return a.inside?[e===`right`?0:i.width,o]:[(e===`right`?r.right:r.left)-a.x,o]}var Th=(e,t)=>e===`horizontal`||e===`vertical`?e:t;function Eh(e,t,n){if(t===`both`)return eg(e,n)??(e===`Home`?`first`:e===`End`?`last`:void 0);let r=t===`vertical`?`ArrowDown`:n?`ArrowLeft`:`ArrowRight`,i=t===`vertical`?`ArrowUp`:n?`ArrowRight`:`ArrowLeft`;if(e===r)return 1;if(e===i)return-1;if(e===`Home`)return`first`;if(e===`End`)return`last`}function eg(e,t){if(e===`ArrowDown`||e===(t?`ArrowLeft`:`ArrowRight`))return 1;if(e===`ArrowUp`||e===(t?`ArrowRight`:`ArrowLeft`))return-1}function tg(e,t=null){let n=null,r=null,i=null;for(let a=0;a<e.length;a++){let o=e[a];if(o.focusable){if(t!==null&&o.key===t)return t;n===null&&(n=o.key),o.disabled||(r===null&&(r=o.key),i===null&&o.preferred&&(i=o.key))}}return i??r??n}function ng(e,t){return e===`Home`||e===`End`?!0:e===`ArrowUp`||e===`ArrowDown`?t.usesUpDown:e!==`ArrowLeft`&&e!==`ArrowRight`||t.start===null||t.end===null?!1:t.start===t.end?e===(t.rtl?`ArrowRight`:`ArrowLeft`)?t.start>0:t.end<t.length:!0}function rg(e,t,n,r){if(t===`first`)return 0;if(t===`last`)return n-1;let i=e+t;return r?(i%n+n)%n:Math.max(0,Math.min(n-1,i))}function ig(e,t){let n=new Map(t.map((e,t)=>[e,t])),r=e=>n.get(e)??1/0;return[...e].sort((e,t)=>r(e)-r(t))}function ag(e,t,n,r,i=0,a=0){return n-i<e?Math.max(0,n-i):n+r+a>e+t?Math.max(0,n+r+a-t):e}G();function og(e,t){if(!W)return()=>{};let n=e?.ownerDocument??document,r=!0,i=!1,a=setTimeout(()=>{i=!0}),o=()=>{r=!1,clearTimeout(a),n.removeEventListener(`focusin`,c,!0),n.removeEventListener(`focusout`,u,!0),n.removeEventListener(`pointerdown`,l,!0),n.removeEventListener(`keydown`,l,!0)},s=(e,n)=>{r&&(o(),t(e,n))},c=e=>s(e.target,e),l=e=>s(null,e),u=t=>{i&&e&&t.target===e&&!t.relatedTarget&&queueMicrotask(()=>{e.isConnected&&n.activeElement!==e&&s(null)})};return n.addEventListener(`focusin`,c,!0),n.addEventListener(`focusout`,u,!0),n.addEventListener(`pointerdown`,l,!0),n.addEventListener(`keydown`,l,!0),o}io(),G(),nu();var sg=new WeakMap;function cg(e){return sg.get(e)?.()}function lg(){let e;return(t,n)=>(e===void 0&&n&&(e=t),e===t)}function ug(e,t){let{store:n}=e,r=t.key,i=t.remember??!0,a=ma(),o=lg(),s=null,c=!1,l=e=>{c=!0,n.set({[r]:e}),c=!1},u=null,d=null,f=null,p=null;e.onDestroy(()=>{f?.(),u=null});let m=()=>t.orientation?.()??`vertical`,h=e=>t.disabled?.(e)??!1,g=e=>t.focusable?.(e)??!0,_=e=>t.preferred?.(e)??!1;function v(e=_){let t=a.list();return!t.length||u&&!u.late&&!t.some(({part:e})=>e.key===u.key&&g(e))?void 0:tg(t.map(({part:t})=>({key:t.key,disabled:h(t),focusable:g(t),preferred:e(t)})),i?s:t.find(({el:e})=>e===d)?.part.key??null)}function y(){let e=v();e!==void 0&&l(e)}let b=!1,x=!1;function S(e){x||=e,b||(b=!0,eo(()=>{b=!1,y(),T(),x&&t.onItemsChange?.(),x=!1}))}function C(e,n){let r=u={key:e,from:n},o=s;i&&(s=e),l(e),t.reveal?.(e),setTimeout(()=>{T(),u===r&&(r.late=!0,s===e&&(s=o),S(!1))}),f?.();let c=t=>{f?.(),p=null,u===r&&(u=null,!a.list().some(({el:e})=>e===t)&&s===e&&(s=o),S(!1))},d=og(n,c);f=()=>{d(),f=null},p=()=>c(null)}let w=e=>(e.focus(),J(e.ownerDocument)===e);function T(){if(!u)return;let e=a.list().find(({part:e})=>e.key===u.key);if(!e||!g(e.part))return;let t=e.el.ownerDocument.activeElement;(t!==u.from&&t!==null&&t!==e.el.ownerDocument.body||w(e.el))&&(u=null)}let E=n.get()[r];e.onDestroy(n.subscribe(()=>{let e=E;(E=n.get()[r])===null&&e!==null&&!c&&(s=null),E===e&&a.size()&&S(!1)}));function D(){return a.list().filter(({part:e})=>g(e)).map(({part:e,el:t})=>({key:e.key,props:e.props,el:t}))}let O={bind(e,o){let c=a.add({key:o.key,el:e,part:o});if(u?.left&&u.from===e){let t=u.key;u.key=o.key,s===t&&(s=o.key),n.get()[r]===t&&l(o.key),J(e.ownerDocument)===e&&(d=e)}let f=()=>{d=e,i?O.remember(o.key):S(!1)},p=()=>{d===e&&(d=null,i||S(!1))};e.addEventListener(`focus`,f),e.addEventListener(`blur`,p),sg.set(e,()=>{let e=v()??n.get()[r];return a.list().find(t=>t.part.key===e)?.el});let m;if(t.disabled||t.preferred){let e=h(o),t=_(o);m=uc(o,()=>{let n=h(o),r=_(o);(n!==e||r!==t)&&(e=n,t=r,S(!1))})}return S(!0),()=>{m?.(),e.removeEventListener(`focus`,f),e.removeEventListener(`blur`,p),sg.delete(e);let t=e.ownerDocument,i=t&&J(t),a=!!t&&(i===e||d===e&&i===t.body);if(d===e&&(d=null),c(),a&&(!u||u.late)&&n.get()[r]===o.key){let t=u,n=u={key:o.key,from:e,left:!0};setTimeout(()=>{u===n&&(u=t,S(!1))})}S(!0)}},tabIndex(e,n){let i=e[r]??null;if(i!==null)return i===n.key?`0`:`-1`;let a=t.claims?t.claims(e,n):!h(n)&&g(n);return o(n.key,a)?`0`:`-1`},keydown(e,n){if(e.defaultPrevented||e.altKey)return;if(!t.move){if(e.ctrlKey||e.metaKey)return;let r=e.key,i=m(),o;if(r===`Home`?o=`first`:r===`End`?o=`last`:r===`ArrowDown`?i!==`horizontal`&&(o=1):r===`ArrowUp`?i!==`horizontal`&&(o=-1):(r===`ArrowLeft`||r===`ArrowRight`)&&i!==`vertical`&&(o=Eh(r,i,H(n))),o===void 0)return;let s=t.focusable?D():a.list(),c=-1;for(let e=0;e<s.length;e++)if(s[e].el===n){c=e;break}if(c===-1)return;let l=s[c],u=s[rg(c,o,s.length,t.loop?.()??!1)];return u?(e.preventDefault(),p?.(),u!==l&&!w(u.el)&&C(u.key,n),{key:u.key,from:l.key,shift:e.shiftKey}):void 0}let r=D(),i=r.find(e=>e.el===n);if(!i)return;let o=t.move(e,{from:i,items:r,rtl:H(n)});if(o===void 0)return;e.preventDefault(),p?.();let s=r.find(e=>e.key===o);return(!s||s!==i&&!w(s.el))&&C(o,n),{key:o,from:i.key,shift:e.shiftKey}},items:D,focus(e){if(p?.(),e!==void 0){let t=a.list().find(({part:t})=>t.key===e);if(t&&g(t.part)&&w(t.el))return;C(e,typeof document>`u`?null:document.activeElement);return}let t=a.list();(t.find(e=>e.key===E)??t[0])?.el.focus()},remember(e){i&&(s=e,l(e))},check:y,stopFor:e=>a.list().some(({part:t})=>e(t))?v(e):void 0};return O}function dg(e,t){let n=e.ownerDocument.defaultView?.getComputedStyle(e).display;return!!n&&n!==`inline`&&(!n.startsWith(`inline`)||!!t.trim())}function fg(e){let t=e.labels;return t&&typeof t.item==`function`?[...t]:[]}var pg=[[`button`,`button`],[`a[href]`,`link`],[`input[type=checkbox][switch]`,`switch`],[`input[type=checkbox]`,`checkbox`],[`input[type=radio]`,`radio`],[`input[type=range]`,`slider`],[`dialog`,`dialog`],[`h1, h2, h3, h4, h5, h6`,`heading`]],mg=new Set([`button`,`cell`,`checkbox`,`columnheader`,`gridcell`,`heading`,`link`,`menuitem`,`menuitemcheckbox`,`menuitemradio`,`option`,`radio`,`row`,`rowheader`,`switch`,`tab`,`treeitem`]);function hg(e){return e.getAttribute(`role`)?.trim().split(/\s+/)[0]||(pg.find(([t])=>e.matches(t))?.[1]??``)}function gg(e){if(e.hasAttribute(`hidden`)||e.getAttribute(`aria-hidden`)===`true`)return!0;let t=e.ownerDocument.defaultView?.getComputedStyle(e);return t?.display===`none`||t?.visibility===`hidden`}function _g(e,t){return e.getRootNode().getElementById?.(t)??null}function vg(e){return(e.getAttribute(`aria-labelledby`)??``).split(/\s+/).map(t=>t&&_g(e,t)).filter(e=>!!e).map(e=>e.getAttribute(`aria-label`)??xg(e,!0)).join(` `)}function yg(e){if(e.localName===`img`)return e.getAttribute(`alt`)??``;if(e.localName===`fieldset`){let t=[...e.children].find(e=>e.localName===`legend`);return t?xg(t):``}return e.localName===`svg`?[...e.children].find(e=>e.localName===`title`)?.textContent??``:``}function bg(e,t,n){if(e.matches(`input, select, textarea`))return``;let r=!t&&vg(e)||e.getAttribute(`aria-label`)?.trim()||yg(e);if(r)return` ${r} `;if(e.localName===`svg`)return``;let i=xg(e,t,n),a=e.getAttribute(`title`);return i||(a?` ${a} `:``)}function xg(e,t=!1,n){let r=``;for(let i of e.childNodes)if(i.nodeType===Node.TEXT_NODE)r+=i.nodeValue;else if(i.nodeType===Node.ELEMENT_NODE){if(!(n??=gg(e))&&gg(i))continue;let a=bg(i,t,n);r+=dg(i,a)?` ${a} `:a}return r}var Sg=e=>e.replace(/\s+/g,` `).trim(),Cg=[vg,e=>e.getAttribute(`aria-label`)??``,e=>fg(e).map(e=>xg(e)).join(` `),yg,e=>mg.has(hg(e))?xg(e):``,e=>e.getAttribute(`title`)??``];function wg(e,t){for(let n of t){let t=Sg(n(e));if(t)return t}return``}function Tg(e){return wg(e,Cg)}function Eg(e,t,n=4){let r=t_([e,t].flatMap(e=>[{x:e.left-n,y:e.top-n},{x:e.right+n,y:e.top-n},{x:e.right+n,y:e.bottom+n},{x:e.left-n,y:e.bottom+n}]));return(e,t)=>{for(let n=0;n<r.length;n++){let i=r[n],a=r[(n+1)%r.length];if((a.x-i.x)*(t-i.y)-(a.y-i.y)*(e-i.x)<0)return!1}return!0}}function e_(e,t,n){return(t.x-e.x)*(n.y-e.y)-(t.y-e.y)*(n.x-e.x)}function t_(e){let t=[...e].sort((e,t)=>e.x-t.x||e.y-t.y),n=e=>{let t=[];for(let n of e){for(;t.length>=2&&e_(t[t.length-2],t[t.length-1],n)<=0;)t.pop();t.push(n)}return t.pop(),t};return[...n(t),...n(t.reverse())]}z();function n_(e){let t,n,r;function i(){r?.(),r=void 0}function a(t){i(),clearTimeout(n),n=setTimeout(()=>e.close(t),e.closeDelay())}return{clear:function(){clearTimeout(t),clearTimeout(n),i()},enter(e,r,a=0){e.pointerType!==`touch`&&(clearTimeout(n),i(),r&&(clearTimeout(t),a>0?t=setTimeout(r,a):r()))},leave(n){if(n.pointerType===`touch`||(clearTimeout(t),!e.closesOnLeave()))return;let o=e.trigger(),s=e.popup();if(!o||!s)return a(n);let c=Eg(o.getBoundingClientRect(),s.getBoundingClientRect());if(!c(n.clientX,n.clientY))return a(n);i(),r=P(s.ownerDocument,`pointermove`,e=>{c(e.clientX,e.clientY)||a(e)})}}}G();function r_(e,t=`auto`,n){if(t!==`none`){if(t===`content`)return e;if(t===`auto`){let t=Eu(e)[0],r=t&&cg(t);return n?.()??(r&&Y(e,r)?r:t)??e}return typeof t==`function`?t()??e:typeof t==`string`?e.querySelector(t)??e:W&&t instanceof HTMLElement?t:e}}function i_(e,t,n){if(typeof t!=`string`)return t??n();let r=e.getRootNode();return(r===e.ownerDocument?null:r.querySelector(t))??e.ownerDocument.querySelector(t)}function a_(e,t,n){return{side:e.side??t.side??`bottom`,align:e.align??t.align,sideOffset:e.sideOffset??t.sideOffset??4,alignOffset:e.alignOffset??t.alignOffset??0,collisionPadding:e.collisionPadding,arrow:n,arrowPadding:e.arrowPadding}}var o_={position:function(e,t,n={},r){let i=()=>typeof n==`function`?n():n,a=()=>typeof e==`function`?e():e,o=e=>({side:e.side??`bottom`,align:e.align??`start`,sideOffset:Number(e.sideOffset??4),alignOffset:Number(e.alignOffset??0),collisionPadding:Number(e.collisionPadding??8)});_n(uh),Object.assign(t.style,{position:`fixed`,inset:`auto`,margin:`0`,left:`0`,top:`0`});let s=ph(t),c=getComputedStyle(t),l,u=``,d=``,f=!1,p,m=!1,h=!1,g=[],_=()=>{},v=!1,y,b={left:`0`,top:`0`},x,S=new Set;function C(e={left:`0`,top:`0`}){y&&mm(y.anchor),y=void 0;for(let e of S)s.style(e,``);S.clear(),u=``,s.style(`inset`,`auto`),s.style(`margin`,`0`),s.style(`left`,e.left),s.style(`top`,e.top)}function w(){if(h)return!1;let e=i(),n=o(e),T=Number(e.arrowPadding??6),E=a();if(!E)return!1;let D=`nodeType`in E?E:void 0,O=D&&Em(D);if(D&&f&&(!D.isConnected||!O))return y&&C(b),D.isConnected&&p===D&&(p=void 0,r?.()),!1;p=O?D:void 0;let k=D?Cm(D):[];(k.length!==g.length||k.some((e,t)=>e!==g[t]))&&(_(),g=k,_=wm(k)),m=!D&&`getBoundingClientRect`in E;let A=mh();if(y&&(D!==y.anchor||!cm(A))&&C(),v)y&&pm(y.anchor);else if(v=!0,D&&O&&lm(D,O,t,c,A))y={anchor:D,name:pm(D)};else for(let e of hh)t.style.getPropertyValue(e)&&t.style.removeProperty(e);let j=!f,M=j&&ir.has(t),N=t.style.transition;j&&!M&&(t.style.transition=`none`);let P=eh(O??E),F={width:t.offsetWidth,height:t.offsetHeight},I=gh(e),L=I?{width:I.offsetWidth,height:I.offsetHeight}:void 0,R=`${P.x},${P.y},${P.width},${P.height},${A.x},${A.y},${A.width},${A.height},${n.side},${n.align},${n.sideOffset},${n.alignOffset},${n.collisionPadding}`,ee=`${t.scrollWidth},${t.scrollHeight}`,z=`${R},${F.width},${F.height},${ee},${L?.width??``},${L?.height??``},${T}`;if(z===u&&(!I||I===l?.el))return!1;u=z;let B={left:t.clientLeft,top:t.clientTop,width:t.clientWidth,height:t.clientHeight},V=c.direction===`rtl`,H=vh(c,F);if(y){let e=nm(n.side,V),t=um(y.name,e,ah(e,n.align,V),n,H);for(let[e,n]of Object.entries(t))S.add(e),s.style(e,n)}let U=xh(t.getBoundingClientRect(),H,c),{scale:W}=U,G={width:H.width*W.x,height:H.height*W.y},te={...n,inside:d===R,sideOffset:n.sideOffset*(th(n.side)?W.y:W.x),alignOffset:n.alignOffset*(th(n.side)?W.x:W.y),rtl:V},K={x:P.x,y:P.y,width:P.width,height:P.height},q=sh(K,G,A,te),ne=th(q.side),re=ne?`height`:`width`,ie=ne?`--available-height`:`--available-width`,ae=t.style.getPropertyValue(ie),oe=!1;if(H[re]>=parseFloat(ae)-1){let e=sh(K,{...G,[re]:G[re]+1},A,te);if(e.side!==q.side){let n=ne?W.y:W.x;t.style.setProperty(ie,`${e.available[re]/n}px`);let r=vh(c,{width:t.offsetWidth,height:t.offsetHeight});t.style.setProperty(ie,ae);let i={...G,[re]:r[re]*n},a=sh(K,i,A,te);a.side!==q.side&&(G=i,q=a,oe=!0)}}d=q.inside?R:``;let J=x;x=K;let se=e=>Math.abs(U.x-e.x)<=1&&Math.abs(U.y-e.y)<=1;if(y){let e=se(q),n=!e&&(oe||!!J&&se(sh(J,G,A,te)));if(!e&&!n)return C(),M||(t.style.transition=N),w();n&&(u=``),b={left:`${parseFloat(c.left)+parseFloat(c.marginLeft)}px`,top:`${parseFloat(c.top)+parseFloat(c.marginTop)}px`}}else{let e={x:U.x-(parseFloat(c.left)||0)*W.x,y:U.y-(parseFloat(c.top)||0)*W.y},n=t.ownerDocument.defaultView?.devicePixelRatio||1,r=e=>Math.round(e*n)/n;s.style(`left`,`${r((q.x-e.x)/W.x)}px`),s.style(`top`,`${r((q.y-e.y)/W.y)}px`)}let Y=th(q.side)?W.x:W.y;j&&(f=!0,M||(c.left,t.style.transition=N)),s.attribute(`data-side`,q.side),s.attribute(`data-align`,q.align),s.style(`--available-height`,`${q.available.height/W.y}px`),s.style(`--available-width`,`${q.available.width/W.x}px`),s.style(`--anchor-width`,`${P.width/W.x}px`),s.style(`--anchor-height`,`${P.height/W.y}px`);let[ce,le]=wh(q.side,q.align,V,P,G,q);s.style(`--transform-origin`,`${Math.round(ce/W.x)}px ${Math.round(le/W.y)}px`);let ue={x:q.x+B.left*W.x,y:q.y+B.top*W.y,width:B.width*W.x,height:B.height*W.y},de=Ch(P,ue,q.side,T*Y);if(s.style(`--arrow-offset`,`${Math.round(de/Y)}px`),I&&L){let e=Sh(P,{...ue,...G},{width:L.width*W.x,height:L.height*W.y},q.side,T*Y),t=Math.round(e.offset/Y);l?.el!==I&&(l={el:I,write:ph(I)});let{write:n}=l;n.style(`position`,`absolute`),n.style(`left`,th(q.side)?`${t}px`:``),n.style(`top`,th(q.side)?``:`${t}px`),n.attribute(`data-side`,q.side),n.attribute(`data-align`,q.align),n.attribute(`data-arrow-clamped`,e.clamped?``:null)}return!0}let T=0,E=0;function D(){T=0,((E=w()?0:E+1)<ch||m)&&(T=requestAnimationFrame(D))}function O(){E=0,T||=requestAnimationFrame(D)}let k=Tm(O,t),A=setInterval(()=>T||w()&&O(),lh);w(),O();let j=()=>{cancelAnimationFrame(T),clearInterval(A),k(),_(),g=[],h=!0},M=i(),N=_h(M),P=gh(M);return Object.assign(j,{follow:function(){let e=i(),t=_h(e),n=gh(e);(t!==N||n!==P)&&(N=t,P=n,O())},place(){f=!1,u=``,s.reset(),l?.write.reset(),w()}})},prepare:()=>m(fh),anchor:i_,options:a_};function s_(e){let{store:t,preset:n}=e;return{press:function(n,r,i){if(r.disabled)return;let a=yf(i);if(!t.get().open)return e.control.show({event:i,by:a,reason:`trigger-press`,trigger:n,payload:r.payload});let o=t.get().trigger;if(o!==null&&o!==n)return e.control.takeOver({trigger:n,payload:r.payload,reason:`trigger-press`,event:i});if(e.popup.opener()===`hover`)return e.control.show({event:i,by:a});e.control.hide({reason:`trigger-press`,event:i})},contains:(t,n)=>!!n&&tm(e,e.triggerSlot).some(({el:e,props:n})=>e.contains(t)&&!n.disabled),initialFocus:r_,contentAttrs:(e,t,r)=>({"aria-labelledby":r?e.titled?`${t}-title`:e.named?void 0:`${t}-trigger`:void 0,"aria-describedby":e.described?`${t}-description`:void 0,"aria-modal":(r===`dialog`||r===`alertdialog`)&&e.modal===!0?`true`:void 0,"data-presentation":n.presentation&&e.presentation}),triggerAttrs(t,n,r,i,a){let o=a===`menu`||a===`listbox`?a:a&&`dialog`;return{...tp(t,n,o??``,r,e.firstTrigger()),"aria-haspopup":o,type:`button`,...np(i)}}}}var c_=new Set,l_=[],u_,d_=new WeakSet;function f_(e,t){let n=u_;u_=e;let r=e.control.hide(t);return u_=n,r}function p_(e){let t=new Set([e]);for(let e=l_.length-1;e>=0;e--)t.has(l_[e].by)&&(t.add(l_[e].core),l_.splice(e,1))}function m_(e,t,n,r){let i=e.triggerElement(),{trigger:a,payload:o}=e.store.get(),s=e.popup.opener(),c=c_.has(e);if(f_(e,r)){if(i&&n instanceof Node&&i!==n&&i.contains(n))l_.push({core:e,by:t,trigger:i,key:a,payload:o,opener:s,listed:c});else for(let n of l_)n.by===e&&n.core!==t&&(n.by=t)}}function h_(e){if(!e)return!1;let t=J(e.ownerDocument);return!!t&&Y(e,t)}function g_(e,t){let{core:n,trigger:r,key:i,payload:a,listed:o}=e,s=e.opener===`keyboard`&&h_(r);return n.store.get().open||n.options().disabled||i!==null&&n.triggerDisabled(i)||!r.isConnected||!(s||r.matches(`:hover`))?!1:(o&&c_.add(n),n.control.show({by:s?`keyboard`:`hover`,event:t,reason:`trigger-hover`,trigger:i??void 0,payload:a}),!0)}function __(e,t){let n=new Set([e]);for(let e=l_.length-1;e>=0;e--){let r=l_[e];if(n.has(r.by)){if(l_.splice(e,1),g_(r,t)){for(let e of l_)n.has(e.by)&&(e.by=r.core);return}n.add(r.core)}}}function v_(e,t,n){for(let r of c_){let i=r.popup.element();!r.store.get().open||r.popup.opener()!==`hover`?c_.delete(r):r!==e&&!i?.contains(t??null)&&!h_(i)&&m_(r,e,t,{reason:`trigger-hover`,event:n,focus:!1})}}function y_(e,t){let{store:n,options:r,preset:i}=e;e.onDestroy(()=>{c_.delete(e),l_=l_.filter(t=>t.core!==e),p_(e)});let a=n_({trigger:e.triggerElement,popup:()=>e.popup.element(),closesOnLeave:()=>n.get().open&&e.popup.opener()===`hover`,closeDelay:()=>r().closeDelay??i.closeDelay??0,close(t){h_(e.popup.element())||f_(e,{reason:`trigger-hover`,event:t,focus:!1})&&__(e,t)}});e.onDestroy(a.clear);let o=()=>(!i.press||!!r().openOnHover)&&!r().disabled;return{clear:a.clear,closing(){u_===e?d_.add(e):d_.delete(e)},change(t){let n=d_.delete(e);t?l_=l_.filter(t=>t.core!==e):n||p_(e)},enter(s,c,l){if(!o())return;if(c===void 0)return a.enter(s);let u=()=>{o()&&!e.triggerDisabled(c)&&(t||(v_(e,e.element(e.triggerSlot,c),s),c_.add(e)),e.control.show({by:`hover`,event:s,reason:`trigger-hover`,trigger:c,payload:l}))};if(n.get().open){a.enter(s),n.get().trigger!==c&&u();return}let d=r().delay??i.delay??300;a.enter(s,u,t?t.delay(d):d)},leave:a.leave,leaveContent(t){let n=t.relatedTarget;n&&e.triggerElement()?.contains(n)||a.leave(t)}}}var b_=e=>e&&Tg(e)||void 0;function x_(e){return{contentAttrs:(t,n)=>({"aria-labelledby":t.titled===!1?void 0:`${n}-title`,"aria-label":t.titled===!1?b_(e.triggerElement()):void 0,"aria-modal":t.modal===!0?`true`:void 0})}}var S_=400,C_={open:void 0,closedAt:-1/0},w_=()=>!!C_.open||performance.now()-C_.closedAt<S_;function T_(e){return e?e.type.startsWith(`focus`)?`focus-out`:e.type.startsWith(`pointer`)?`trigger-hover`:`outside-press`:`imperative`}var E_=new Map;function e1(e,t){let n=`${e}-${t}`,r=E_.get(n);return r||(r=[`[data-slot="${n}"]`,`[data-slot="${e}-backdrop"]`],E_.set(n,r)),r}var t1={prepare(e,t){let n=e1(e,t);m(()=>hp(n))},prepareClient(e,t){hp(e1(e,t))},bind(e){pp(e.ownerDocument,[`[data-slot="${e.getAttribute(`data-slot`)}"]`])}};function n1(e){return t=>oa(t,aa(e.popup.opener()),()=>e.rules?.modalityKeys?e.rules.modalityKeys():[e.triggerElement()])}function r1(e,t){return{opening(n,r,i){let a={trigger:e.get().trigger,payload:e.get().payload};return n!==void 0&&e.set({trigger:n}),t(r,i),()=>{e.set({trigger:a.trigger}),t(a.payload,i)||e.set({payload:a.payload})}},handOver(n,r,i){e.set({trigger:n}),t(r,i)},reopening(e,n){return`payload`in e&&t(e.payload,n)}}}function i1(e){return e.towardMore?!e.atLargest&&e.expandOnScroll?`sheet`:`scroll`:e.scrollAtStart?`sheet`:`scroll`}function a1(e,t){return e*t/(1-t)}function o1(e){let{extent:t,velocity:n,candidates:r}=e;if(Math.abs(n)<e.minFlingVelocity)return s1(r,t);let i=t+a1(n,e.rate),a=c1(r,t,Math.sign(n)),o=s1(r,i);return(n>0?r[o]<=t+.5:r[o]>=t-.5)&&a!==-1&&(o=a),!e.skipSnapPoints&&a!==-1&&(o=n>0?Math.min(o,a):Math.max(o,a)),o}function s1(e,t){let n=0;for(let r=1;r<e.length;r++)Math.abs(e[r]-t)<Math.abs(e[n]-t)&&(n=r);return n}function c1(e,t,n){if(n>0)return e.findIndex(e=>e>t+.5);for(let n=e.length-1;n>=0;n--)if(e[n]<t-.5)return n;return-1}function l1(e,t,n=f1){return e<=0?0:(1-1/(e*n/t+1))*t}function u1(e,t,n=f1){return e<=0?0:(1/(1-Math.min(e/t,.999999))-1)*t/n}function d1(e,t,n=f1){if(e<=0)return 1;let r=e*n/t+1;return n/(r*r)}var f1,p1=t((()=>{f1=.55}));function m1(e,t,n,r){let i=2*Math.PI/(e*1e3),a=t;return Math.abs(a-1)<1e-6?g1(i,n,r):a<1?h1(i,a,n,r):_1(i,a,n,r)}function h1(e,t,n,r){let i=t*e,a=e*Math.sqrt(1-t*t),o=(r+i*n)/a;return{position:e=>Math.exp(-i*e)*(n*Math.cos(a*e)+o*Math.sin(a*e)),velocity:e=>{let t=Math.cos(a*e),r=Math.sin(a*e);return Math.exp(-i*e)*((o*a-i*n)*t-(n*a+i*o)*r)}}}function g1(e,t,n){let r=n+e*t;return{position:n=>Math.exp(-e*n)*(t+r*n),velocity:n=>Math.exp(-e*n)*(r-e*(t+r*n))}}function _1(e,t,n,r){let i=Math.sqrt(t*t-1),a=-e*(t+i),o=-e*(t-i),s=(r-a*n)/(o-a),c=n-s;return{position:e=>s*Math.exp(o*e)+c*Math.exp(a*e),velocity:e=>s*o*Math.exp(o*e)+c*a*Math.exp(a*e)}}function v1(e,{positionTolerance:t=.5,velocityTolerance:n=.02,step:r=1,limit:i=1e4}={}){for(let a=0;a<=i;a+=r)if(Math.abs(e.position(a))<=t&&Math.abs(e.velocity(a))<=n)return a;return i}function y1(e,t,n,r,i=1e3/120){let a=n-t;if(Math.abs(a)<1e-6)return`linear`;let o=[];for(let t=0;t<r;t+=i)o.push(b1(1+e.position(t)/a));return o.push(`1`),`linear(${o.join(`, `)})`}function b1(e){return String(Math.round(e*1e4)/1e4)}function x1(e,t){return{phase:`idle`,extent:e,restingIndex:t}}function S1(e,t,n){switch(t.type){case`down`:return w1(e,t,n);case`move`:return T1(e,t,n);case`up`:return n0(e,t,n);case`settled`:return r0(e);case`rest`:return i0(e,t,n);case`snap-to`:return a0(e,t,n);case`nudge`:return o0(e,t,n);case`close`:return s0(e,n,{targetIndex:-1,motion:C1(e,t.time),time:t.time,reason:`imperative`,outcome:{type:`dismiss`,reason:`imperative`}})}}function C1(e,t){if(e.phase!==`settling`)return{extent:e.extent,velocity:0};let n=m1(e.response,e.dampingRatio,e.from-e.to,e.velocity),r=Math.max(0,t-e.startTime);return{extent:e.to+n.position(r),velocity:n.velocity(r)}}function w1(e,t,n){let r=t.pointer===`mouse`?n.physics.mouseSlop:n.physics.touchSlop;if(e.phase===`idle`&&e.restingIndex>=0)return{state:{...e,phase:`pending`,originX:t.x,originY:t.y,slop:r},effects:m0};if(e.phase!==`settling`)return{state:e,effects:m0};let{extent:i}=C1(e,t.time);return{state:{phase:`dragging`,extent:i,restingIndex:e.restingIndex,anchorY:t.y,anchorExtent:l0(i,n),lastY:t.y,isScrollingContent:!1,resume:e.targetIndex>=0?{index:e.targetIndex,x:t.x,y:t.y,slop:r}:void 0},effects:[{type:`move`,extent:i}]}}function T1(e,t,n){return e.phase===`pending`?E1(e,t,n):e.phase===`scrolling`&&n.contentScroll?n.contentScroll.move(e,t):e.phase===`dragging`?t0(e,t,n):{state:e,effects:m0}}function E1(e,t,n){let r=t.x-e.originX,i=t.y-e.originY;if(Math.max(Math.abs(r),Math.abs(i))<e.slop)return{state:e,effects:m0};if(Math.abs(r)>Math.abs(i))return{state:x1(e.extent,e.restingIndex),effects:m0};let a=n.contentScroll?.claim(e,t,i<0,n);if(a)return{state:a,effects:m0};let o={...e0(e,e.originY+Math.sign(i)*e.slop),lastY:t.y},s=c0(o.anchorExtent+(o.anchorY-t.y),n);return{state:{...o,extent:s},effects:[{type:`move`,extent:s}]}}function e0(e,t){return{phase:`dragging`,extent:e.extent,restingIndex:e.restingIndex,anchorY:t,anchorExtent:e.extent,lastY:t,isScrollingContent:!1}}function t0(e,t,n){let{resume:r}=e,i=r&&Math.max(Math.abs(t.x-r.x),Math.abs(t.y-r.y))>=r.slop?{...e,resume:void 0}:e,a=i.lastY-t.y,o=i.isScrollingContent?{anchorY:i.lastY,anchorExtent:i.extent}:i,s=o.anchorExtent+(o.anchorY-t.y),c=n.contentScroll?.drag(i,t,a,s,n);if(c)return c;let l=c0(s,n);return{state:{...i,anchorY:o.anchorY,anchorExtent:o.anchorExtent,extent:l,lastY:t.y,isScrollingContent:!1},effects:[{type:`move`,extent:l}]}}function n0(e,t,n){if(e.phase===`pending`||e.phase===`scrolling`)return{state:x1(e.extent,e.restingIndex),effects:m0};if(e.phase!==`dragging`)return{state:e,effects:m0};if(e.resume)return s0({...e,restingIndex:e.resume.index},n,{targetIndex:e.resume.index,motion:{extent:e.extent,velocity:0},time:t.time,reason:`imperative`});let r=n.contentScroll?.release(e,t,n);if(r)return r;let i=-t.velocity*d0(e.extent,n),a=[0,...p0(n)],o=n.physics,s={candidates:a,rate:o.projectionRate,minFlingVelocity:o.minFlingVelocity,skipSnapPoints:o.skipSnapPoints},c=o1({...s,extent:e.extent,velocity:i}),l={motion:{extent:e.extent,velocity:i},time:t.time,reason:`swipe`};if(n.dismissible)return c>0?s0(e,n,{...l,targetIndex:c-1}):s0(e,n,{...l,targetIndex:-1,outcome:{type:`dismiss`,reason:`swipe`}});let u=e.anchorExtent+(e.anchorY-e.lastY),d=o1({...s,extent:u,velocity:-t.velocity})===0,f=Math.max(0,c-1);return d?s0(e,n,{...l,targetIndex:0,outcome:{type:`attempt-dismiss`,reason:`swipe`}}):s0(e,n,{...l,targetIndex:f})}function r0(e){return e.phase===`settling`?{state:x1(e.to,e.targetIndex),effects:m0}:{state:e,effects:m0}}function i0(e,t,n){if(t.extent<1&&n.dismissible)return{state:x1(0,-1),effects:[{type:`dismiss`,reason:`swipe`}]};let r=s1(p0(n),t.extent),i=r===e.restingIndex?[]:[{type:`snap`,id:n.snapPoints[r].id,reason:`swipe`}];return{state:x1(t.extent,r),effects:i}}function a0(e,t,n){let r=n.snapPoints.findIndex(e=>e.id===t.id);return r===-1||e.phase===`dragging`?{state:e,effects:m0}:s0(e,n,{targetIndex:r,motion:C1(e,t.time),time:t.time,reason:t.reason})}function o0(e,t,n){return e.phase!==`idle`||e.restingIndex<0?{state:e,effects:m0}:s0(e,n,{targetIndex:e.restingIndex,motion:{extent:e.extent,velocity:-h0},time:t.time,reason:`imperative`})}function s0(e,t,n){let{targetIndex:r,motion:i,time:a,reason:o}=n,s=t.physics,c=r<0?0:t.snapPoints[r].extent,l=Math.abs(i.velocity)>=s.minFlingVelocity?s.momentumDampingRatio:s.dampingRatio,u={phase:`settling`,extent:i.extent,restingIndex:e.restingIndex,targetIndex:r,from:i.extent,to:c,velocity:i.velocity,response:s.response,dampingRatio:l,startTime:a},d=[{type:`settle`,from:i.extent,to:c,velocity:i.velocity,response:s.response,dampingRatio:l}];return r>=0&&r!==e.restingIndex&&d.push({type:`snap`,id:t.snapPoints[r].id,reason:o}),n.outcome&&d.push(n.outcome),{state:u,effects:d}}function c0(e,t){let n=f0(t),{coefficient:r,dimension:i}=u0(t);if(e>n)return n+l1(e-n,i,r);if(t.dismissible)return Math.max(0,e);let a=t.snapPoints[0].extent;return e<a?a-l1(a-e,i,r):e}function l0(e,t){let n=f0(t),{coefficient:r,dimension:i}=u0(t);if(e>n)return n+u1(e-n,i,r);let a=t.snapPoints[0].extent;return!t.dismissible&&e<a?a-u1(a-e,i,r):e}function u0(e){return{coefficient:e.physics.rubberBand,dimension:e.physics.rubberBandDimension??e.dimension}}function d0(e,t){let{coefficient:n,dimension:r}=u0(t),i=f0(t),a=t.snapPoints[0].extent,o=e>i?e-i:!t.dismissible&&e<a?a-e:0;return o<=0?1:d1(u1(o,r,n),r,n)}function f0(e){return e.snapPoints[e.snapPoints.length-1].extent}function p0(e){return e.snapPoints.map(e=>e.extent)}var m0,h0,g0=t((()=>{p1(),m0=[],h0=1})),_0,v0,y0=t((()=>{g0(),_0=[],v0={claim(e,t,n,r){if(t.scroll&&i1({towardMore:n,scrollAtStart:t.scroll.atStart,atLargest:e.extent>=f0(r)-.5,expandOnScroll:r.expandOnScroll})===`scroll`)return{phase:`scrolling`,extent:e.extent,restingIndex:e.restingIndex,lastY:t.y}},move(e,t){return t.y>e.lastY&&t.scroll?.atStart?{state:e0(e,t.y),effects:_0}:{state:{...e,lastY:t.y},effects:_0}},drag(e,t,n,r,i){let a=t.scroll;if(!a)return;if(e.isScrollingContent&&(n>0?!a.atEnd:!a.atStart)){let r=[{type:`scroll`,delta:n}];return{state:{...e,lastY:t.y},effects:r}}let o=f0(i);if(!(n>0&&r>o&&e.extent<=o&&!a.atEnd))return;let s=[{type:`scroll`,delta:r-o}];return e.extent!==o&&s.unshift({type:`move`,extent:o}),{state:{...e,extent:o,anchorY:t.y,anchorExtent:o,lastY:t.y,isScrollingContent:!0},effects:s}},release(e,t,n){if(!e.isScrollingContent)return;let r=n.snapPoints.length-1,i=[{type:`fling-scroll`,velocity:-t.velocity}];return e.restingIndex!==r&&i.push({type:`snap`,id:n.snapPoints[r].id,reason:`swipe`}),{state:x1(e.extent,r),effects:i}}}})),b0,x0=t((()=>{b0={ios:{response:.34,dampingRatio:1,momentumDampingRatio:.88,projectionRate:.99,minFlingVelocity:.5,skipSnapPoints:!0,rubberBand:1.9,rubberBandDimension:24,touchSlop:8,mouseSlop:4,dim:.2,velocityHorizon:70}}}));function S0(e){return String(e)}function C0(e,t){if(typeof e==`number`)return e<=1?e*t.container:e;if(e===`content`)return t.content;let n=parseFloat(e);return e.endsWith(`rem`)?n*t.rootFontSize:e.endsWith(`%`)?n/100*t.container:e.endsWith(`px`)?n:NaN}function w0(e,t){let n=e.map((e,n)=>({value:e,index:n,extent:Math.min(C0(e,t),t.content)})).filter(e=>e.extent>0).sort((e,t)=>e.extent-t.extent||e.index-t.index),r=[];for(let e of n){let t=S0(e.value),n=r[r.length-1];n&&e.extent-n.extent<1?(n.ids.push(t),e.index>n.index&&Object.assign(n,{id:t,value:e.value,index:e.index}),n.extent=Math.max(n.extent,e.extent)):r.push({id:t,value:e.value,extent:Math.round(e.extent*100)/100,ids:[t],index:e.index})}return r.map(({index:e,...t})=>t)}function T0(e,t){if(t==null)return-1;let n=String(t);return e.findIndex(e=>e.ids.includes(n))}function E0(e,t,n){let r=T0(e,n),i=T0(e,t);return r>=0&&i>=0&&i<=r}function ev(e){let t=e;for(;t?.shadowRoot?.activeElement;)t=t.shadowRoot.activeElement;return t?.tagName?t.isContentEditable||t.tagName===`TEXTAREA`||t.tagName===`IFRAME`?!0:t.tagName===`INPUT`&&!tv.has(t.type):!1}var tv,nv=t((()=>{tv=new Set([`button`,`checkbox`,`color`,`file`,`hidden`,`image`,`radio`,`range`,`reset`,`submit`])}));function rv(e){let t={width:0,height:0},n=e.matchMedia?.(`(any-pointer: coarse)`),r=e.matchMedia?.(`(pointer: fine)`),i=e.outerHeight;return(a,o)=>{let s={width:a.width*a.scale,height:a.height*a.scale};e.outerHeight!==i&&(i=e.outerHeight,r?.matches&&Math.abs(s.width-t.width)<=1&&(t=s));let c=o?.type===`focusout`&&ev(o.relatedTarget);return n&&!n.matches?0:!ev(e.document.activeElement)&&!c?(o?.type.startsWith(`focus`)||(t=s),0):(Math.abs(s.width-t.width)>1&&(t={width:s.width,height:a.layoutHeight*a.scale}),Math.max(0,Math.round((t.height-s.height)/a.scale)))}}function iv(e,t,n){return n>0||av(e,t,0)>0}function av(e,t,n){let r=Math.max(0,t.layoutHeight-t.offsetTop-t.height);return Math.abs(t.height-t.layoutHeight)<=1&&mv.set(e,t.scale),n>0?Math.round(Math.min(n,r)):t.scale>(mv.get(e)??1)+.01?0:Math.round(r)}function ov(e,t){let n=e.ownerDocument.defaultView,r=n?.visualViewport;if(!n||!r)return()=>{};let i=null,a=(t,n)=>{let r=`${n}px`;e.style.getPropertyValue(t)!==r&&e.style.setProperty(t,r)},o=(r,o)=>{let s=av(n,r,0),c=i!==null&&s!==i;i=s,c&&t?.before(),a(`--keyboard-inset`,s),a(`--visual-viewport-width`,Math.round(r.width)),a(`--visual-viewport-height`,Math.round(r.height)),a(`--visual-viewport-top`,Math.round(r.offsetTop)),e.toggleAttribute(`data-keyboard`,iv(n,r,o)),c&&t?.after()},s=_v.get(n),c=uv(n,o,s&&s.layoutHeight-s.offsetTop-s.height<=1?s:sv(n,r));return()=>{c();for(let t of[`--keyboard-inset`,`--visual-viewport-width`,`--visual-viewport-height`,`--visual-viewport-top`])e.style.removeProperty(t);e.removeAttribute(`data-keyboard`)}}function sv(e,t){return{width:t.width,layoutHeight:e.innerHeight,height:t.height,offsetTop:t.offsetTop,scale:t.scale}}function cv(e){let t=e.visualViewport;return t?sv(e,t):{width:e.innerWidth,layoutHeight:e.innerHeight,height:e.innerHeight,offsetTop:0,scale:1}}function lv(e,t){let n=new Set,r=rv(e),i={followers:n,height:0,stop:()=>{}},a=(e,t)=>{let a=r(e,t);i.height=a;for(let r of n)r(e,a,t)},o=t=>a(cv(e),t),s=e.visualViewport,c=s?fv(e,s,a):()=>{};return e.addEventListener(`resize`,o),e.document.addEventListener(`focusin`,o),e.document.addEventListener(`focusout`,o),i.stop=()=>{c(),e.removeEventListener(`resize`,o),e.document.removeEventListener(`focusin`,o),e.document.removeEventListener(`focusout`,o),hv.delete(e)},i.height=r(t),hv.set(e,i),i}function uv(e,t,n=cv(e)){let r=hv.get(e)??lv(e,n),{followers:i,stop:a}=r;return i.add(t),t(n,r.height),()=>{i.delete(t)&&!i.size&&a()}}function dv(e,t){let n=new Set,r=r=>{let i=sv(e,t);for(let e of n)e(i,r)};t.addEventListener(`resize`,r),t.addEventListener(`scroll`,r);let i={followers:n,stop:()=>{t.removeEventListener(`resize`,r),t.removeEventListener(`scroll`,r),gv.delete(t)}};return gv.set(t,i),i}function fv(e,t,n){let{followers:r,stop:i}=gv.get(t)??dv(e,t);return r.add(n),()=>{r.delete(n)&&!r.size&&i()}}function pv(e){let t=e?.visualViewport;e&&t&&!_v.has(e)&&(_v.set(e,sv(e,t)),setTimeout(()=>_v.delete(e)))}var mv,hv,gv,_v,vv=t((()=>{nv(),mv=new WeakMap,hv=new WeakMap,gv=new WeakMap,_v=new WeakMap}));function yv(e,t){return nm(e,rm(e)?H(t):!1)}function bv(e,t,n,r){let i=ty(e);return r.y=(i?n:t)*ny(e),r.x=i?t:n,r}function xv(e,t){let n=`${Math.round(t*ny(e)*100)/100}px`;return ty(e)?`0 ${n}`:`${n} 0`}function Sv(e,t){return ty(t)?e.offsetHeight:e.offsetWidth}function Cv(e,t,n){let r=wv(e,t,n);if(!r)return null;let{start:i,end:a}=Ev(r,n);return{atStart:i,atEnd:a,area:r}}function wv(e,t,n){let r=t.ownerDocument.defaultView;if(!r||!(e instanceof Element)||!t.contains(e))return null;let i=ty(n);for(let n=e;n&&n!==t.parentElement;n=n.parentElement){if(!(i?n.scrollHeight>n.clientHeight+1:n.scrollWidth>n.clientWidth+1)||!(n instanceof HTMLElement))continue;let e=i?r.getComputedStyle(n).overflowY:r.getComputedStyle(n).overflowX;if(/auto|scroll/.test(e))return n}return null}function Tv(e,t){if(ty(t)){let n=e.scrollHeight-e.clientHeight;return{position:t===`bottom`?e.scrollTop:n-e.scrollTop,max:n}}let n=e.scrollWidth-e.clientWidth,r=Math.abs(e.scrollLeft),i=H(e)?n-r:r;return{position:t===`right`?i:n-i,max:n}}function Ev(e,t){let{position:n,max:r}=Tv(e,t);return{start:n<=.5,end:n>=r-1}}function ey(e,t,n){if(ty(t))e.scrollTop+=t===`bottom`?n:-n;else{let r=t===`right`?n:-n;e.scrollLeft+=H(e)?-r:r}}var ty,ny,ry=t((()=>{G(),am(),ty=e=>e===`bottom`||e===`top`,ny=e=>e===`bottom`||e===`right`?1:-1}));function iy(e,t){t>performance.now()?e.pause():e.startTime=t}function ay(e,t){e.requestAnimationFrame(()=>e.requestAnimationFrame(t))}function oy(e){return e===`bottom`?-120:-32}function sy(e,t){let n=[];for(let r=0;r<e.duration;r+=1e3/60)n.push(t(e.extentAt(r)));return n.push(t(e.extentAt(e.duration))),n}function cy(e,t,n){let r=n?fy:dy,i=e=>1-(1-e)**3,a=e=>Math.min(1,Math.max(0,e/r)),o=Math.max(e,t);return{duration:r,easing:`cubic-bezier(0.33, 1, 0.68, 1)`,extentAt:n?n=>{let r=a(n);return r===1?t:o*(e<t?r:1-r)}:n=>e+(t-e)*i(a(n))}}function ly(e,t){let n=Object.entries(t).map(([t,n])=>gn(e,t,n));return()=>n.forEach(e=>e())}var uy,dy,fy,py=t((()=>{or(),uy=1e3,dy=200,fy=150}));function my(e,t,n=-1){let r=n<0?0:t[n],i=n<0?t[0]:t[n+1];return i===void 0||i<=r?+(e>r):_y((e-r)/(i-r))}function hy(e,t){let n=t[t.length-1],r=t.length>1?t[t.length-2]:0;return n<=r?+(e>=n):_y((e-r)/(n-r))}function gy(e,t){let n=t[t.length-1];return n>0?_y(e/n):0}var _y,vy=t((()=>{_y=e=>Math.max(0,Math.min(1,e))}));function yy(e){let t=e.defaultView?.CSS;if(!Ey.has(e)&&t?.registerProperty){Ey.add(e);for(let e of Ty)try{t.registerProperty({name:e,syntax:`<number>`,inherits:!1,initialValue:`0`})}catch{}}}function by(){typeof document<`u`&&!Ey.has(document)&&Cn(()=>yy(document))}function xy(e){yy(e.sheet.ownerDocument);let t=[1],n=-1,r=[],i=new Map,a={dim:0,progress:0,expand:0},o;function s(e,r=a){return r.dim=t2(my(e,t,n)),r.progress=t2(gy(e,t)),r.expand=t2(hy(e,t)),r}let c=!1;function l(t,{rest:n=!1}={}){if(!c){y(),s(t),u(a.dim),p(e.sheet,a),f(a.progress);for(let t of e.outlets())p(t.el,a),t.keyframes&&m(t,a.expand,n);n&&e.themeColor?.(a.dim)}}function u(t){let n=e.backdrop();n&&(n.style.opacity=String(t));let r=d();r&&(r.currentTime=t*1e3)}function d(){return!e.dimmed||o||(o=e.dimmed.animate({opacity:[0,1]},{...n2,duration:1e3,fill:`both`}),o.pause(),o.currentTime=0),o}function f(t){let n=e.ancestors();for(let e=0;e<n.length;e++)n[e].style.setProperty(`--drawer-stack`,String(e+t))}function p(e,{dim:t,progress:n,expand:r}){e.style.setProperty(`--drawer-progress`,String(n)),e.style.setProperty(`--drawer-dim`,String(t)),e.style.setProperty(`--drawer-expand`,String(r))}function m(e,t,n){let r=i.get(e.el);r||((r=e.el.animate(r2(e.keyframes),{duration:1e3,fill:`both`})).pause(),i.set(e.el,r)),r.currentTime=t*1e3,n&&(r.commitStyles?.(),r.cancel(),i.delete(e.el))}function h(t){if(c)return;if(y(),b(),!e2())return l(t.type===`settle`?t.extentAt(t.duration):0,{rest:!0});let n=v(t);d();let i=t.type===`settle`?{duration:Math.max(1,t.duration),fill:`both`}:{timeline:t.timeline,fill:`both`},a=(e,n,a,o)=>{let s=e.animate(n,{...i,...o,easing:Sy(a)});t.type===`settle`&&iy(s,t.startTime),r.push(s)},o=e.backdrop();o&&a(o,{opacity:[0,1]},n.dim),e.dimmed&&a(e.dimmed,{opacity:[0,1]},n.dim,n2),g(e.sheet,n,a),e.ancestors().forEach((e,t)=>a(e,{"--drawer-stack":[t,t+1]},n.progress));for(let t of e.outlets())g(t.el,n,a),t.keyframes&&a(t.el,r2(t.keyframes),n.expand);if(t.type!==`settle`)return;_(t.extentAt(t.duration));let s=r;s[0]&&(s[0].onfinish=()=>r===s&&y())}function g(e,t,n){n(e,{"--drawer-progress":[0,1]},t.progress),n(e,{"--drawer-dim":[0,1]},t.dim),n(e,{"--drawer-expand":[0,1]},t.expand)}function _(t){let n=s(t,{dim:0,progress:0,expand:0});u(n.dim),p(e.sheet,n),f(n.progress);for(let t of e.outlets())if(p(t.el,n),t.keyframes)for(let[e,r]of Object.entries(t.keyframes)){let i=r[n.expand>=.5?r.length-1:0];t.el.style.setProperty(Cy(e),String(i))}e.themeColor?.(n.dim)}function v(e){let t={dim:[],progress:[],expand:[]},n={dim:0,progress:0,expand:0},r=e.type===`settle`?Math.max(2,Math.ceil(e.duration/wy)+1):61;for(let i=0;i<r;i++){let a=i/(r-1);s(e.type===`settle`?e.extentAt(Math.min(e.duration,i*wy)):e.extentAt(a),n),t.dim.push(n.dim),t.progress.push(n.progress),t.expand.push(n.expand)}return t}function y(){if(r.length){for(let e of r)e.cancel();r=[]}}function b(){for(let e of i.values())e.cancel();i.clear()}return{configure:function(e){t=e.snapExtents.length?e.snapExtents:[1],n=e.undimmedIndex},compute:s,apply:l,play:h,sync:function(e){for(let t of r)t.startTime=e},follow:h,stop:y,destroy:function(){c=!0,y(),b(),e.backdrop()?.style.removeProperty(`opacity`),o?.cancel();for(let t of Ty.slice(0,3))e.sheet.style.removeProperty(t);for(let t of e.outlets()){for(let e of Ty.slice(0,3))t.el.style.removeProperty(e);for(let e of Object.keys(t.keyframes??{}))t.el.style.removeProperty(Cy(e))}}}}function Sy(e){return`linear(${e.map(t2).join(`, `)})`}function Cy(e){return e.startsWith(`--`)?e:e.replace(/[A-Z]/g,e=>`-${e.toLowerCase()}`)}var wy,Ty,Ey,e2,t2,n2,r2,i2=t((()=>{vy(),G(),or(),py(),wy=1e3/60,Ty=[`--drawer-progress`,`--drawer-dim`,`--drawer-expand`,`--drawer-stack`],Ey=new WeakSet,e2=()=>U(`animation-timing-function`,`linear(0, 1)`),t2=e=>Math.round(e*1e4)/1e4,n2={pseudoElement:`::backdrop`},r2=e=>e}));function a2(e,t,n=0,r=e.length){let i=r-n;if(i<2)return 0;let a=e[r-1];if(i<4)return o2(e,t,n,r);let o=0,s=0,c=0,l=0,u=0,d=0,f=0,p=0;for(let i=n;i<r;i++){let n=e[i]-a,r=t[i],m=n*n;o+=1,s+=n,c+=m,l+=m*n,u+=m*m,d+=r,f+=r*n,p+=r*m}let m=o*(c*u-l*l)-s*(s*u-l*c)+c*(s*l-c*c);return Math.abs(m)<1e-9?o2(e,t,n,r):(o*(f*u-l*p)-d*(s*u-l*c)+c*(s*p-f*c))/m}function o2(e,t,n,r){let i=0,a=0,o=r-n;for(let s=n;s<r;s++)i+=e[s]/o,a+=t[s]/o;let s=0,c=0;for(let o=n;o<r;o++){let n=e[o]-i;s+=n*(t[o]-a),c+=n*n}return c>0?s/c:0}function s2(e={}){let{horizon:t,staleAfter:n,maxSpeed:r,capacity:i}={...c2,...e},a=new Float64Array(i),o=new Float64Array(i),s=new Float64Array(i),c=new Float64Array(i),l=0,u=-1;return{add:function(e,t){l>0&&e<=a[u]||(u=(u+1)%i,a[u]=e,o[u]=t,l=Math.min(l+1,i))},velocity:function(e){if(l<2)return 0;let d=a[u];if(e-d>n)return 0;let f=0;for(let e=l-1;e>=0;e--){let n=(u-e+i)%i;d-a[n]>t||(s[f]=a[n],c[f]=o[n],f++)}let p=a2(s,c,0,f);return Math.max(-r,Math.min(r,p))},reset:function(){l=0,u=-1}}}var c2,l2=t((()=>{c2={horizon:70,staleAfter:40,maxSpeed:8,capacity:20}}));function u2(e,t,n){_2.add(t);let r=e.ownerDocument.defaultView??window,i=t.pointerId,a=0,o=!1,s={x:0,y:0,movementX:0,movementY:0,locked:!1,event:t},c=t.clientX,l=t.clientY,u=!n.threshold&&!n.onStart,d=!1,f=()=>{try{e.setPointerCapture(i)}catch{}};n.threshold||f();let p=()=>e.ownerDocument.pointerLockElement===e,m=()=>{a=0,o&&(o=!1,n.onMove(s),s.movementX=0,s.movementY=0)},h=h=>{if(h.pointerId!==i)return;if(h.pointerType===`mouse`&&h.buttons===0)return S(h,!1);if(!u){let r=n.threshold??0,i=Math.abs(h.clientX-t.clientX),a=Math.abs(h.clientY-t.clientY);if(r&&i<r&&a<r)return;if(u=!0,n.onStart?.(h)===!1)return x();r&&f(),n.cancelOnEscape&&e.ownerDocument.addEventListener(`keydown`,v,!0)}!d&&p2(h.clientX-t.clientX,h.clientY-t.clientY)&&(d=!0,n.lock&&t.pointerType===`mouse`&&m2(e));let g=p();s.movementX+=g?h.movementX:h.clientX-c,s.movementY+=g?h.movementY:h.clientY-l,s.x=c=h.clientX,s.y=l=h.clientY,s.locked=g,s.event=h,o=!0,a||=r.requestAnimationFrame(m)},g=t=>{t.pointerId===i&&(d&&h2(e.ownerDocument),S(t,!1))},_=e=>{e.pointerId===i&&S(e,!0)},v=t=>{t.key===`Escape`&&(t.preventDefault(),t.stopPropagation(),d&&h2(e.ownerDocument,!0,i),S(s.event,!0))},y=()=>S(d2(r,s.event),!0),b=[[`pointermove`,h],[`pointerup`,g],[`pointercancel`,_]];for(let[t,n]of b)e.ownerDocument.addEventListener(t,n);u&&n.cancelOnEscape&&e.ownerDocument.addEventListener(`keydown`,v,!0),r.addEventListener(`blur`,y);function x(){a&&r.cancelAnimationFrame(a),a=0;for(let[t,n]of b)e.ownerDocument.removeEventListener(t,n);e.ownerDocument.removeEventListener(`keydown`,v,!0),r.removeEventListener(`blur`,y),e.hasPointerCapture?.(i)&&e.releasePointerCapture(i),p()&&e.ownerDocument.exitPointerLock()}function S(e,t){m(),x(),n.onEnd(e,t)}return x}function d2(e,t){return new e.PointerEvent(`pointercancel`,{pointerId:t.pointerId,pointerType:t.pointerType,isPrimary:t.isPrimary,clientX:t.clientX,clientY:t.clientY})}function f2(e){let t;e?.(()=>t?.cancel());let n={accepts(e){return e.button!==0||y2(e)||e.defaultPrevented?!1:(t&&t.down!==e&&t.down.pointerType===e.pointerType&&t.cancel(),!t)},start(e,n,r){let i=()=>{t===s&&(t=void 0)},a=r.onStart,o=u2(e,n,{...r,onStart:a&&(e=>{let t=a(e);return t===!1&&i(),t}),onEnd(e,t){i(),r.onEnd(e,t)}}),s={down:n,cancel(){i(),o(),r.onEnd(n,!0)}};t=s},startOnMove(e,r,{pick:i,onTap:a,...o}){let s=e.ownerDocument,c=e=>e.pointerId===r.pointerId,l=()=>{u.forEach(e=>e()),t===d&&(t=void 0)},u=[P(s,`pointermove`,t=>{if(!c(t))return;let a=i(t);a!==void 0&&(l(),a&&n.start(e,t,{...o,onEnd(e,n){let i=t=>p2(e.clientX-t.clientX,e.clientY-t.clientY);!n&&i(r)&&!i(t)&&h2(s),o.onEnd(e,n)}}))}),P(s,`pointerup`,e=>{c(e)&&(l(),a?.(e))}),P(s,`pointercancel`,e=>c(e)&&l())],d={down:r,cancel:l};t=d},cancel:()=>t?.cancel()};return n}function p2(e,t){return Math.abs(e)>=3||Math.abs(t)>=3}function m2(e){if(typeof e.requestPointerLock==`function`)try{let t=e.requestPointerLock();t instanceof Promise&&t.catch(()=>{})}catch{}}function h2(e,t=!1,n,r=[]){let i=e.defaultView??window,a=e=>n===void 0||!(`pointerId`in e)||e.pointerId===n,o=t=>{a(t)&&(r.some(e=>e.contains(t.target))||(t.preventDefault(),t.stopPropagation()),e.removeEventListener(`click`,o,!0),e.removeEventListener(`auxclick`,o,!0))},s=()=>{e.removeEventListener(`click`,o,!0),e.removeEventListener(`auxclick`,o,!0),e.removeEventListener(`pointerdown`,c,!0),e.removeEventListener(`pointerup`,l,!0),e.removeEventListener(`pointercancel`,l,!0)},c=e=>a(e)&&s(),l=e=>a(e)&&i.setTimeout(s);if(e.addEventListener(`click`,o,!0),e.addEventListener(`auxclick`,o,!0),e.addEventListener(`pointerdown`,c,!0),!t)return i.setTimeout(s);e.addEventListener(`pointerup`,l,!0),e.addEventListener(`pointercancel`,l,!0)}function g2(e,{delay:t=400,interval:n=60}={}){let r,i=t=>{r=setTimeout(()=>{e()&&i(n)},t)};return e()&&i(t),()=>clearTimeout(r)}var _2,v2,y2,b2=t((()=>{z(),_2=new WeakSet,v2=e=>_2.has(e),y2=e=>!e.isPrimary&&e.pointerType!==`mouse`&&e.pointerType!==``}));function x2(e){let{sheet:t}=e,n=t.ownerDocument,r=n.defaultView??window,i=x1(0,-1),a=0,o=null,s=0,c=0,l=null,u=null,d=null,f=null,p=null,m=null,h=null,g=!1,_=!1,v=null,y=null,b=null,x={x:0,y:0},S=s2({horizon:e.config().physics.velocityHorizon}),C=[P(n,`touchstart`,function(t){let n=v!==null&&v2(v);if(v=null,m||t.touches.length>1||d||u||n||!e.owns(t.target)||I(t.target))return;let r=t.changedTouches[0];m={id:r.identifier,originX:r.clientX,originY:r.clientY},f=null,S.reset(),bv(e.side(),r.clientX,r.clientY,x),S.add(t.timeStamp,x.y),E({type:`down`,time:t.timeStamp,x:x.x,y:x.y,pointer:`touch`},t)},{capture:!0,passive:!0}),P(n,`touchmove`,function(t){let n=z(t.changedTouches);if(!n)return;bv(e.side(),n.clientX,n.clientY,x),S.add(t.timeStamp,x.y);let r=i.phase===`dragging`,a=L(t.target);if(E({type:`move`,time:t.timeStamp,x:x.x,y:x.y,scroll:a},t),i.phase===`pending`)return R(t,n,a);i.phase===`dragging`&&(t.cancelable?t.preventDefault():!r&&p&&(p.style.overscrollBehavior=`none`))},{capture:!0,passive:!1}),P(n,`touchend`,ee,{capture:!0,passive:!0}),P(n,`touchcancel`,ee,{capture:!0,passive:!0}),P(t,`pointerdown`,function(t){if(v=t,t.pointerType===`touch`||t.button!==0||h!==null||d||u)return;let r=t.target;if(!e.owns(r)||I(r)||!(r instanceof Element)||!e.canMouseDrag(r))return;h=t.pointerId,_=!1,b=i.phase===`settling`&&i.targetIndex>=0?y:null,f=null,S.reset(),bv(e.side(),t.clientX,t.clientY,x),S.add(t.timeStamp,x.y),B=[P(n,`pointermove`,V,{capture:!0}),P(n,`pointerup`,H,{capture:!0}),P(n,`pointercancel`,H,{capture:!0})];let a=t.pointerType===`pen`?`pen`:`mouse`;E({type:`down`,time:t.timeStamp,x:x.x,y:x.y,pointer:a},t)})],w=!1;function T(n){w||(t.style.translate=xv(e.side(),e.size()-n),a=n)}function E(t,n){if(w)return;let r=S1(i,t,e.config());i=r.state;let a=`time`in t?t.time:performance.now();for(let e of r.effects)D(e,a,n);let o=i.phase===`dragging`;o!==g&&(g=o,e.onDragChange(g))}function D(t,n,r){switch(t.type){case`move`:l?(A(),T(t.extent),e.onFrame(t.extent)):(o=t.extent,M());return;case`settle`:return O(t,n);case`scroll`:return s+=t.delta,M();case`fling-scroll`:return p&&(f={velocity:t.velocity,startTime:n,startScroll:0,area:p}),M();case`snap`:return y=t.id,e.onSnap(t.id,t.reason,r);case`dismiss`:return t.reason===`swipe`?(d=`swipe`,e.onDismiss(r)):void 0;case`attempt-dismiss`:return e.onDismissAttempt(r)}}function O(n,r){A(),o=null;let i=e.closedExtent(),a=n.from<=0?i:n.from,s=n.to<=0?i:n.to,c=e.reducedMotion()&&(a===i||s===i),d=e.reducedMotion()?cy(a,s,c):k(a,s,n);if(T(c?Math.max(a,s):s),Math.abs(s-a)<.5&&n.velocity===0||d.duration===0)return j();let f=e.size(),p=e.side();l=c?t.animate({opacity:a===i?[0,1]:[1,0]},{duration:d.duration,fill:`both`}):Math.abs(s-a)<1||!e2()?t.animate({translate:sy(d,e=>xv(p,f-e))},{duration:d.duration,fill:`backwards`}):t.animate({translate:[xv(p,f-a),xv(p,f-s)]},{duration:d.duration,easing:d.easing,fill:`backwards`}),c&&(u=l);let m=l;l.onfinish=()=>{l===m&&j()},iy(l,r),e.onMotion({type:`settle`,extentAt:d.extentAt,startTime:r,duration:d.duration})}function k(e,t,n){let r=m1(n.response,n.dampingRatio,e-t,n.velocity),i=v1(r);return{duration:i,easing:y1(r,e,t,i),extentAt:e=>t+r.position(e)}}function A(){l?.cancel(),l=null,u&&=(u.cancel(),null)}function j(){if(A(),E({type:`settled`}),i.phase===`idle`){if(i.restingIndex<0)return d=null,y=null,T(e.closedExtent()),e.onRest(null);y=e.config().snapPoints[i.restingIndex].id,e.onRest(y)}}function M(){c||=r.requestAnimationFrame(N)}function N(t){c=0,s&&p&&(ey(p,e.side(),s),s=0),f&&F(t),o!==null&&(T(o),o=null,e.onFrame(a))}function F(t){if(!f)return;let n=Math.max(0,t-f.startTime),r=f.velocity*(S2**n-1)/Math.log(S2);ey(f.area,e.side(),r-f.startScroll),f.startScroll=r,Math.abs(f.velocity*S2**n)<.01?f=null:M()}function I(e){return e instanceof Element&&e.closest(C2)!==null}function L(n){let r=Cv(n,t,e.side());return p=r?.area??null,r&&{atStart:r.atStart,atEnd:r.atEnd}}function R(t,n,r){if(!t.cancelable||!m)return;let i=bv(e.side(),m.originX,m.originY,{x:0,y:0});if(Math.abs(x.y-i.y)<Math.abs(x.x-i.x))return;let o=e.config().snapPoints.at(-1)?.extent??0;(r?i1({towardMore:x.y<i.y,scrollAtStart:r.atStart,atLargest:a>=o-.5,expandOnScroll:e.config().expandOnScroll}):`sheet`)===`sheet`&&t.preventDefault()}function ee(e){if(!z(e.changedTouches))return;m=null,p&&p.style.removeProperty(`overscroll-behavior`);let t=e.type===`touchcancel`?0:S.velocity(e.timeStamp);E({type:`up`,time:e.timeStamp,velocity:t},e)}function z(e){if(!m)return null;for(let t=0;t<e.length;t++)if(e[t].identifier===m.id)return e[t];return null}let B=[];function V(r){if(r.pointerId!==h)return;if(v&&v2(v))return U(r,0,b);let a=r.getCoalescedEvents?.();for(let t of a?.length?a:[r])S.add(t.timeStamp,bv(e.side(),t.clientX,t.clientY,x).y);if(bv(e.side(),r.clientX,r.clientY,x),E({type:`move`,time:r.timeStamp,x:x.x,y:x.y,scroll:L(r.target)},r),!(i.phase!==`dragging`||_)){_=!0,n.getSelection()?.removeAllRanges(),t.style.userSelect=`none`;try{t.setPointerCapture(r.pointerId)}catch{}}}function H(e){if(e.pointerId===h){if(v&&v2(v))return U(e,0,b);U(e,e.type===`pointercancel`?0:S.velocity(e.timeStamp))}}function U(r,a,o=null){h=null,v=null,B.forEach(e=>e()),B=[],t.style.removeProperty(`user-select`);let s=r.timeStamp,c=e.config().snapPoints.findIndex(e=>e.id===o);o!==null&&c>=0?(i=x1(i.extent,c),E({type:`snap-to`,time:s,id:o,reason:`imperative`})):E({type:`up`,time:s,velocity:a},r),_&&h2(n)}let W=()=>{let n=ty(e.side())?/height|block-size/:/width|inline-size/;return!!t.getAnimations?.().some(e=>`transitionProperty`in e&&n.test(e.transitionProperty))};return{open(t,n){d=null,y=t,A();let a=e.config().snapPoints.findIndex(e=>e.id===t);if(!n&&a>=0)return i=x1(e.config().snapPoints[a].extent,a),T(i.extent),e.onRest(t);i=x1(0,-1),T(e.closedExtent()),E({type:`snap-to`,time:performance.now()+uy,id:t,reason:`imperative`});let o=l;o&&ay(r,t=>{l===o&&i.phase===`settling`&&(o.startTime=t,i={...i,startTime:t},e.onMotionStart(t))})},close(){let e=d;d=`close`,e||E({type:`close`,time:performance.now()})},snapTo(t,n){d!==`close`&&(d=null,E({type:`snap-to`,time:performance.now(),id:t,reason:n}),i.phase===`settling`&&(y=e.config().snapPoints[i.targetIndex]?.id??y))},nudge(){!d&&!e.reducedMotion()&&E({type:`nudge`,time:performance.now()})},relayout(t,n){let r=e.config().snapPoints;if(d||y===null||i.phase===`dragging`||i.phase===`pending`)return T(a);let o=r.findIndex(e=>e.id===y),s=r.findIndex(e=>e.id===n),c=o>=0?o:s>=0?s:s1(r.map(e=>e.extent),a),{id:l,extent:u}=r[c];if(i.phase===`idle`){let n=Math.min(a,e.size());if(i=x1(n,o),t||W()||Math.abs(u-n)<.5){if(i=x1(u,c),T(u),!t&&l===y){e.onFrame(u);return}return l!==y&&D({type:`snap`,id:l,reason:`content-resize`},performance.now()),e.onRest(l)}}E({type:`snap-to`,time:performance.now(),id:l,reason:`content-resize`})},target:()=>d?null:y,isMoving:()=>i.phase!==`idle`,destroy(){w=!0,A(),c&&r.cancelAnimationFrame(c),C.forEach(e=>e()),B.forEach(e=>e()),g&&e.onDragChange(!1);for(let e of[`translate`,`user-select`,`opacity`])t.style.removeProperty(e)}}}var S2,C2,w2=t((()=>{g0(),l2(),z(),b2(),ry(),py(),i2(),S2=.998,C2=`input, textarea, select, [contenteditable]:not([contenteditable="false"]), [data-drawer-no-drag]`}));function T2(e){let t=-1/0,n=!1;return{wheel(e,n){let r=e.shiftKey&&!e.deltaX,i=r?e.deltaY:e.deltaX,a=r?0:e.deltaY;return(n?a:i)?(t=performance.now(),!0):!1},holds(){return n=performance.now()-t<e},held:()=>n}}function E2(e){let{sheet:t,host:n}=e,r=t.ownerDocument,i=r.defaultView??window,a=x1(0,-1),o=0,s=[],c=null,l=null,u=!1,d=!1,f=!1,p=0,m=T2(n4),h=!1,g=!1,_=null,v,y=0,b=0,x=null,S=new Map,C=new Map,w=null,T=ly(n,{inset:`0 0 calc(var(--keyboard-inset, 0px) - 120px) 0`,display:`block`,"overflow-y":`scroll`,"overflow-x":`hidden`,"scroll-snap-type":`y mandatory`,"scrollbar-width":`none`,"overscroll-behavior":`contain`,"pointer-events":`auto`}),E=ly(t,{position:`absolute`,left:`0`,right:`0`}),D=`onscrollend`in n,O=i.ScrollTimeline,k=[P(n,`scroll`,function(){c||_||((u||f)&&(d=!0),w&&u&&Math.abs(n.scrollTop-w.offsetTop)>1&&te(),u&&!g&&H(!0),O||(b||=i.requestAnimationFrame(z)),i.clearTimeout(y),D&&!m.held()||u||(y=i.setTimeout(U,n4)))},{passive:!0}),...D?[P(n,`scrollend`,U)]:[],P(n,`touchstart`,()=>{u=!0,h=!1,c&&!_&&G()},{passive:!0}),P(n,`touchend`,V,{passive:!0}),P(n,`touchcancel`,V,{passive:!0}),P(n,`touchmove`,ee,{passive:!0}),P(n,`wheel`,function(e){m.wheel(e,!0)&&ee()},{passive:!0})],A=B()?1:121,j=new IntersectionObserver(function(t){t[t.length-1].isIntersecting||!d||c||_||x===null||!e.config().dismissible||W()},{root:n,rootMargin:`0px 0px -${A}px 0px`,threshold:0});j.observe(t);let M=()=>e.config().dimension,N=()=>e.config().snapPoints.at(-1)?.extent??0,F=()=>N()+r4-o,I=()=>Math.min(n.scrollTop+o,N());function L(){let r=e.config();o=r.dismissible?-120:r.snapPoints[0].extent,t.style.top=`${M()-o}px`;for(let e of s)e.remove();let i=r.snapPoints.map(e=>e.extent);s=(r.dismissible?[o,...i]:i).map(e=>R(e-o,`start`)),s.push(R(F()+n.clientHeight-1,`none`)),n.append(...s);for(let e of S.keys())t.contains(e)||(S.delete(e),C.delete(e));for(let e of t4(t))S.has(e)||S.set(e,[e.style.getPropertyValue(`overflow-y`),e.style.getPropertyPriority(`overflow-y`)]),!C.has(e)&&!e4(e,t)&&C.set(e,gn(e,`overscroll-behavior`,`auto`))}function R(e,t){let n=r.createElement(`div`);return n.setAttribute(`aria-hidden`,`true`),n.style.cssText=`position:absolute;left:0;width:1px;height:1px;top:${e}px;scroll-snap-align:${t};pointer-events:none`,n}function ee(){f=!0,i.clearTimeout(p),u||(p=i.setTimeout(()=>f=!1,n4))}function z(){b=0,e.onFrame(I())}function V(){if(u=!1,f&&ee(),H(!1),w){te();let t=e.config().snapPoints;return ae(t[s1(t.map(e=>e.extent),I())].id,`swipe`)}!e.config().dismissible&&n.scrollTop<-2&&e.onDismissAttempt(),(h||!D)&&(y=i.setTimeout(U,n4)),h=!1}function H(t){g!==t&&(g=t,e.onDragChange(t))}function U(){if(u){h=!0;return}if(c||_)return;if(m.holds()){i.clearTimeout(y),y=i.setTimeout(U,n4);return}let t=e.config(),r=t.snapPoints.find(e=>e.id===x);if(!d&&r&&I()<t.snapPoints[0].extent-1)return K(r.extent,I(),performance.now(),()=>re(r.id));if(t.dismissible&&x!==null&&n.scrollTop+o<=i4-120)return W();let s=S1(a,{type:`rest`,extent:I()},t);a=s.state;for(let t of s.effects)t.type===`snap`&&(x=t.id,e.onSnap(t.id,t.reason));a.restingIndex>=0&&re(t.snapPoints[a.restingIndex].id)}function W(){_=`swipe`,x=null,e.onDismiss()}function G(){if(!c)return;let e=Math.max(0,c.extentAt(performance.now()-c.startTime)-o);ne(),w=R(e,`start`),n.append(w),n.scrollTop=e,z(),ie()}function te(){w?.remove(),w=null}function K(r,i,a,s){ne();let u=e.reducedMotion(),d=u&&Math.min(i,r)<=-120,f=d?Math.max(i,r):r,p=Math.max(o,f);n.scrollTop=p-o;let m=u?cy(i,r,d):q(i,r),h=m.easing===null,g=t.animate(d?{opacity:i<r?[0,1]:[1,0]}:{translate:h?sy(m,e=>`0 ${p-e}px`):[`0 ${p-i}px`,`0 ${p-r}px`]},{duration:m.duration,easing:d?`linear`:m.easing??`linear`,fill:`both`});iy(g,a),c={animation:g,to:r,extentAt:d?()=>f:m.extentAt,startTime:a,isFade:d},e.onMotion({type:`settle`,extentAt:m.extentAt,startTime:a,duration:m.duration}),g.onfinish=()=>{if(c?.animation===g){if(c=null,s(),r<=-120)l=g;else if(g.cancel(),B()){let{minHeight:e}=t.style;t.style.minHeight=`${t.offsetHeight+1}px`,n.scrollHeight,t.style.minHeight=e}}}}function q(t,n){let r=e.config().physics,i=m1(r.response,r.dampingRatio,t-n,0),a=Math.max(1,v1(i));return{duration:a,easing:Math.abs(n-t)<.5?`linear`:e2()?y1(i,t,n,a):null,extentAt:e=>n+i.position(Math.max(0,e))}}function ne(){c?.animation.cancel(),c=null,l?.cancel(),l=null}function re(t){let r=e.config(),i=r.snapPoints.findIndex(e=>e.id===t);a=x1(r.snapPoints[i].extent,i),x=t,d=!1,n.style.pointerEvents=e.isInteractive(t)?`none`:`auto`;let o=i===r.snapPoints.length-1;for(let[e,[t,n]]of S)o?e.style.setProperty(`overflow-y`,t,n):e.style.overflowY=`hidden`;e.onRest(t),ie()}function ie(){if(!O)return;let t=F(),r=new O({source:n,axis:`block`});e.onMotion({type:`timeline`,timeline:r,extentAt:e=>Math.min(N(),e*t+o)})}function ae(t,n){let r=e.config().snapPoints.find(e=>e.id===t);if(!r||_===`close`)return;_=null,t!==x&&(x=t,e.onSnap(t,n));let i=c?c.extentAt(performance.now()-c.startTime):I();K(r.extent,i,performance.now(),()=>re(t))}return{open(t,r){_=null,ne(),v?.(),x=t,L();let a=e.config().snapPoints.find(e=>e.id===t);if(!a)return;if(!r)return n.scrollTop=a.extent-o,re(t);K(a.extent,-120,performance.now()+uy,()=>re(t));let s=c;ay(i,t=>{s&&c===s&&(s.animation.startTime=t,s.startTime=t,e.onMotionStart(t))})},close(){let t=_;_=`close`,t||(x=null,v=gn(n,`overflow-y`,`hidden`),K(-120,c?c.extentAt(performance.now()-c.startTime):I(),performance.now(),()=>e.onRest(null)))},snapTo:ae,nudge(){if(_||e.reducedMotion()||x===null)return;let t=e.config().snapPoints.find(e=>e.id===x);t&&K(t.extent,t.extent-20,performance.now(),()=>re(t.id))},relayout(t,r){if(_||u)return;let i=e.config().snapPoints,a=i.findIndex(e=>e.id===x),s=i.findIndex(e=>e.id===r),l=a>=0?a:s>=0?s:s1(i.map(e=>e.extent),I()),d=o;L();let f=i[l];if(f.id!==x&&(x=f.id,e.onSnap(f.id,`content-resize`)),c){let e=c,t=performance.now();(e.to!==f.extent||o!==d)&&(K(f.extent,e.isFade?-120:e.extentAt(t-e.startTime),e.isFade?e.startTime:Math.max(t,e.startTime),()=>re(f.id)),c=Object.assign(e,c))}else n.scrollTop=f.extent-o,re(f.id)},target:()=>_?null:x,isMoving:()=>!!c||g,destroy(){ne(),te(),i.clearTimeout(y),i.clearTimeout(p),b&&i.cancelAnimationFrame(b),j.disconnect(),k.forEach(e=>e());for(let e of s)e.remove();for(let[e,[t,n]]of S)e.style.setProperty(`overflow-y`,t,n);C.forEach(e=>e()),g&&e.onDragChange(!1),t.style.removeProperty(`top`),v?.(),E(),T()}}}function e4(e,t){let n=e.closest(`[popover]`);return!!n&&n!==t&&t.contains(n)}function t4(e){let t=e.ownerDocument.defaultView??window;return Array.from(e.querySelectorAll(`*`)).filter(e=>/auto|scroll/.test(t.getComputedStyle(e).overflowY))}var n4,r4,i4,a4=t((()=>{g0(),z(),G(),or(),py(),i2(),n4=120,r4=24,i4=2}));function o4(e){for(let t=e.parent;t;t=t.parent){let e=s4.get(t);if(e)return e}}var s4,c4=t((()=>{s4=new WeakMap}));function l4(e){let t=/^rgba?\(\s*([\d.]+)[\s,]+([\d.]+)[\s,]+([\d.]+)/.exec(e);return t?[t[1],t[2],t[3]].map(Number):null}function u4(e,t){let n=Array.from(e.querySelectorAll(`meta[name="theme-color"]`)),r=n.map(e=>e.content),i=r.map(t=>l4(d4(e,t))),a=-1;return{write:function(e){let o=Math.round(e*t*100)/100;o!==a&&(a=o,n.forEach((e,t)=>{let n=i[t];n&&(e.content=o?`rgb(${n.map(e=>Math.round(e*(1-o))).join(` `)})`:r[t])}))},restore:function(){n.forEach((e,t)=>e.content=r[t]),a=-1}}}function d4(e,t){let n=e.createElement(`span`);n.style.color=t,n.style.display=`none`,e.body.append(n);let r=e.defaultView?.getComputedStyle(n).color??t;return n.remove(),r}function f4(e){return{side:()=>`bottom`,snapPoints:()=>[`content`],snapPoint:()=>null,dismissible:()=>!0,modalAbove:()=>void 0,driver:()=>`auto`,expandOnScroll:()=>!0,physics:()=>void 0,backdrop:()=>void 0,hostBackdrop:!1,outlets:()=>[],parent:()=>void 0,themeColor:()=>!1,preventEdgeSwipe:()=>!1,canMouseDrag:x4,onSnap:S4,onRest:S4,onDismissAttempt:S4,onDragChange:S4,onLayout:S4,...p4(e)}}function p4(e){return Object.fromEntries(Object.entries(e).filter(([,e])=>e!==void 0))}function m4(e){for(let t=e instanceof Element?e:null;t;){if(C4.has(t))return t;let e=t.getRootNode();t=t.parentElement??(e instanceof ShadowRoot?e.host:null)}return null}function h4(e,t){let n=e.closest(`[popover]`);return!!n&&n!==t&&t.contains(n)}function g4(e,t){let n=t.driver();return n===`auto`?t.modalAbove()===void 0&&t.expandOnScroll()&&!!e.matchMedia?.(`(hover: none) and (pointer: coarse)`).matches:n===`scroll-snap`}function _4(e,t){let n=f4(t),{host:r}=n,i=e.ownerDocument,a=i.defaultView??window,o=a.matchMedia?.(`(prefers-reduced-motion: reduce)`),s=yv(n.side(),e),c=[],l=0,u,d=b0.ios,f,p,m={snapPoints:[],dimension:0,dismissible:!0,expandOnScroll:!0,physics:d,contentScroll:v0},h=s===`bottom`&&g4(a,n);C4.add(e);let g=E4(r,s,e),_=[v4(r,s,g),y4(e,h)],v=[],y=xy({sheet:e,backdrop:n.backdrop,dimmed:n.hostBackdrop?r:void 0,outlets:n.outlets,ancestors:()=>v,themeColor:e=>f?.write(e)});function b(){let e=n.physics();return e!==u&&(u=e,d=e?{...b0.ios,...e}:b0.ios),m.physics=d,m.dismissible=n.dismissible(),m.expandOnScroll=n.expandOnScroll(),m}let x=!1;function S(){x=!0;let t=yv(n.side(),e),o=E4(r,t,e);(t!==s||o!==g)&&(s=t,g=o,_[0](),_[0]=v4(r,s,g));let u=r.clientHeight-(h?120:0),d=r.clientWidth,f=ty(s)?u:d;e.style.setProperty(`--available-height`,`${u}px`),e.style.setProperty(`--available-width`,`${d}px`),j??=a.visualViewport?.height,l=Sv(e,s);let p=parseFloat(a.getComputedStyle(i.documentElement).fontSize)||16,v=w0(n.snapPoints(),{container:f,content:l,rootFontSize:p});v.length||v.push({id:`content`,value:`content`,extent:l,ids:[`content`]});let b=f!==m.dimension||v.length!==c.length||v.some((e,t)=>e.id!==c[t].id||Math.abs(e.extent-c[t].extent)>=.5);return c=v,m.dimension=f,m.snapPoints=c.map(({id:e,extent:t})=>({id:e,extent:t})),y.configure({snapExtents:m.snapPoints.map(e=>e.extent),undimmedIndex:T0(c,n.modalAbove())}),b&&D(),b}let C=!1,w=e=>e===null?null:c.find(t=>t.id===e)?.value??null,T={sheet:e,host:r,side:()=>s,config:b,size:()=>l,closedExtent:()=>oy(s),reducedMotion:()=>!!o?.matches,owns:t=>m4(t)===e,canMouseDrag:n.canMouseDrag,onSnap:(e,t,r)=>{let i=w(e);i!==null&&n.onSnap(i,t,r)},onRest(e){if(C)return;let t=c.find(t=>t.id===e);y.apply(t?.extent??oy(s),{rest:!0}),n.onRest(w(e)),F&&e!==null&&I(),F=!1},onDismiss:n.onDismiss,onDismissAttempt:n.onDismissAttempt,onDragChange:n.onDragChange,isInteractive:e=>ee.isInteractiveAt(w(e)),onFrame:e=>C||y.apply(e),onMotion:e=>C||y.play(e),onMotionStart:e=>C||y.sync(e)},E=!0;function D(){if(!E)return n.onLayout({side:s,snapPoints:c});queueMicrotask(()=>C||n.onLayout({side:s,snapPoints:c}))}b();let O=h?E2(T):x2(T);e.setAttribute(`data-driver`,h?`scroll-snap`:`pointer`),E=!1;let k=new ResizeObserver(()=>{L(!1)});k.observe(e),k.observe(r);let A=0,j,M=null,N=[ov(r,{before:()=>A=e.getBoundingClientRect().top,after:function(){L(!0),I();let t=a.visualViewport?.height;if(t===j)return;j=t,M?.cancel(),M=null;let n=A-e.getBoundingClientRect().top;Math.abs(n)<1||o?.matches||(M=r.animate({translate:[`0 ${n}px`,`0 0`]},T4))}}),...n.preventEdgeSwipe()?[P(i,`touchstart`,function(e){if(!e.cancelable)return;let t=e.touches[0];if(!t||t.clientX>w4&&t.clientX<a.innerWidth-w4)return;let i=e.target;i&&(r.contains(i)||n.backdrop()?.contains(i))&&e.preventDefault()},{capture:!0,passive:!1})]:[],...B()?[P(i,`touchend`,function(t){let n=t.target;(n instanceof HTMLInputElement||n instanceof HTMLTextAreaElement)&&e.contains(n)&&n!==i.activeElement&&!O.isMoving()&&t.cancelable&&(t.preventDefault(),n.focus({preventScroll:!0}))},{capture:!0,passive:!1})]:[],P(e,`focusin`,function(){O.isMoving()?F=!0:I()})],F=!1;function I(){let t=i.activeElement;if(!(t instanceof HTMLElement)||!e.contains(t)||t===e||h4(t,e))return;let n=wv(t,e,`bottom`);if(!n)return;let r=a.visualViewport,s=Math.min(n.getBoundingClientRect().bottom,r?r.offsetTop+r.height:a.innerHeight),{top:c,bottom:l}=t.getBoundingClientRect(),u=n.getBoundingClientRect().top,d=l+16>s?l+16-s:c-16<u?c-16-u:0;d&&n.scrollBy({top:d,behavior:o?.matches?`instant`:`smooth`})}function L(e){let t=!x;S()&&!t&&O.relayout(e,c[T0(c,n.snapPoint())]?.id)}function R(e){let t=T0(c,e);return c[t>=0?t:0]?.id}let ee={element:e,parent:n.parent,open(e){if(C)return;v=[];for(let e=n.parent();e;e=e.parent())v.push(e.element);S(),b(),n.themeColor()&&(f??=u4(i,d.dim)),e&&y.apply(oy(s)),p?.();let t=n.backdrop();p=t&&ly(t,{"will-change":`opacity`}),O.open(R(n.snapPoint()),e)},close:()=>C||O.close(),snapTo(e,t){let n=T0(c,e);n>=0&&c[n].id!==O.target()&&O.snapTo(c[n].id,t)},nudge:()=>O.nudge(),snapPoints:()=>c,target:()=>w(O.target()),isInteractiveAt:e=>E0(c,e,n.modalAbove()),refresh(){L(!1)},destroy(){C=!0,k.disconnect(),M?.cancel(),N.forEach(e=>e()),O.destroy(),y.destroy(),p?.(),f?.restore(),_.forEach(e=>e()),e.style.removeProperty(`--available-height`),e.style.removeProperty(`--available-width`),e.removeAttribute(`data-driver`),C4.delete(e)}};return ee}function v4(e,t,n){return ly(e,{position:`fixed`,inset:`0 0 var(--keyboard-inset, 0px) 0`,width:`auto`,height:`auto`,"max-width":`none`,"max-height":`none`,margin:`0`,padding:`0`,border:`0`,background:`transparent`,color:`inherit`,overflow:`visible`,display:`flex`,"flex-direction":ty(t)?`column`:`row`,"justify-content":n?`flex-end`:`flex-start`,"pointer-events":`none`})}function y4(e,t){return ly(e,{"pointer-events":`auto`,"overscroll-behavior":t?`auto`:`contain`,"will-change":`translate`})}var b4,x4,S4,C4,w4,T4,E4,e3=t((()=>{y0(),x0(),z(),vv(),G(),ry(),py(),i2(),w2(),a4(),b4=`a[href], button, label, summary, [tabindex]:not([tabindex="-1"]), [role="button"], [role="checkbox"], [role="link"], [role="menuitem"], [role="menuitemcheckbox"], [role="menuitemradio"], [role="option"], [role="radio"], [role="slider"], [role="switch"], [role="tab"], [role="treeitem"]`,x4=e=>!e.closest(b4),S4=()=>{},C4=new WeakSet,w4=24,T4={duration:250,easing:`cubic-bezier(0.38, 0.7, 0.125, 1)`},E4=(e,t,n)=>ty(t)?t===`bottom`:t===`right`!=(n.ownerDocument.defaultView?.getComputedStyle(e).direction===`rtl`)})),t3=n({prepareVariables:()=>by,presentSheet:()=>a3});function n3(e){let t=e.getAttribute(`data-slot`);t&&yn(e.ownerDocument,`ui-sdk-sheet-${t}`,`@layer ui-sdk { :where([data-slot="${t}"])::backdrop { background: var(--sheet-backdrop, rgb(0 0 0 / 0.2)); pointer-events: auto } }`)}function r3(e,t){let n=[],r=e=>{for(let i of Array.from(e.children))t.includes(i)||(t.some(e=>e&&i.contains(e))?r(i):i instanceof HTMLElement&&n.push(gn(i,`display`,`none`)))};return r(e),()=>n.forEach(e=>e())}function i3(e,t,n){let r,i=t.bind(e,{...n,position:void 0,inline:!0,onShow(){let[t,i]=n.drillIn();return t&&(r=r3(t,[e,i])),()=>r?.()},onClose(){r?.(),r=gn(e,`display`,`none`)}});return()=>{i(),r?.()}}function a3(e,t,n){if(n.drillIn)return i3(e,t,n);let r=n.host?.()??e.parentElement;if(!r)return;n3(r);let i;return t.bind(e,{...n,position:void 0,host:()=>r,onShow(a){let o=o3(e,r,t,n,a);return i=o.sheet,()=>{o.hide(),i=void 0}},onClose:()=>i?.close()})}function o3(e,t,n,r,i){let a=null,o=o4(i),s=!r.backdrop?.(),c=_4(e,{host:t,snapPoints:()=>r.snapPoints??[`content`],snapPoint:()=>a,backdrop:r.backdrop,hostBackdrop:s,dismissible:r.dismissible,onDismissAttempt:r.onDismissAttempt,parent:()=>o?.(),onSnap:e=>a=e,onDismiss(e){n.requestClose(`swipe`,e),requestAnimationFrame(()=>{let e=a??c.snapPoints()[0]?.value;i.active()&&e!==void 0&&c.snapTo(e,`imperative`)})}});s4.set(i,()=>c),r.onSheet?.(c);let l=P(e,`focusin`,e=>{let t=c.snapPoints().at(-1);t&&c.snapPoints().length>1&&e.target.matches(`input, textarea`)&&c.snapTo(t.value,`imperative`)}),u=s?getComputedStyle(e).getPropertyValue(`--sheet-backdrop`):`transparent`;return u&&t.style.setProperty(`--sheet-backdrop`,u),i.active()&&c.open(n.opener()!==`initial`),{sheet:c,hide(){l(),s4.delete(i),c.destroy(),r.onSheet?.(void 0),t.style.removeProperty(`--sheet-backdrop`)}}}var s3=t((()=>{z(),or(),e3(),c4(),i2()}));z(),G();var c3,l3=()=>c3??=Promise.resolve().then(()=>(s3(),t3)),u3=e=>W&&typeof matchMedia==`function`&&matchMedia(e).matches;function d3(){return u3(`(max-width: 640px) and (pointer: coarse)`)}function f3(e,t,n,r,i){let a=()=>{let e=n();return e===`sheet`||e===`auto`&&d3()?`sheet`:r},o=()=>e.set({presentation:a()}),s=n();return s===`sheet`&&o(),W&&!c3&&(s===`sheet`||s===`auto`&&u3(`(pointer: coarse)`))&&(window.requestIdleCallback??setTimeout)(()=>l3().then(e=>e.prepareVariables())),{open:o,resolve:a,bind(r,a){let s=t();if(n()===`auto`&&s.opener()===`initial`&&e.get().open&&queueMicrotask(o),e.get().presentation!==`sheet`)return s.bind(r,a);let c,l=!1,u=()=>r.hidden||=!0,d=new MutationObserver(u),f=e=>{d.disconnect(),l||(c=e())};l3().then(({presentSheet:e})=>f(()=>e(r,s,{...i?.sheet,...a})),()=>f(()=>s.bind(r,a))),u(),d.observe(r,{attributeFilter:[`hidden`]});let p=yu(r);return()=>{l=!0,d.disconnect(),p(),c?.()}}}}var p3=(e,t,n)=>t??(e===`sheet`||n),m3=[.5,1];function h3(e,t){let{store:n}=t;g3.get(n)&&n.get().presentation===`sheet`&&ta()!==`touch`&&queueMicrotask(()=>e.isConnected&&e.focus({preventScroll:!0})),g3.delete(n);let r=[P(e,`touchend`,e=>{!n.get().open&&e.cancelable&&t.presentation.resolve()===`sheet`&&(e.preventDefault(),t.open(e))},{passive:!1}),P(e,`focus`,()=>g3.set(n,!0)),P(e,`blur`,e=>e.relatedTarget&&g3.set(n,!1))];return()=>{r.forEach(e=>e()),J(e.ownerDocument)===e&&g3.set(n,!0)}}var g3=new WeakMap;function _3(e,t){let n=e.preset.behavior===`dialog`;return n&&e.store.set({presentation:`dialog`}),f3(e.store,()=>e.popup,()=>e.rules?.presentation?e.rules.presentation():e.options().presentation,n?`dialog`:`popover`,t)}var v3={payload:r1,behavior:`popover`,role:`dialog`,dismissal:em,modal:!1,placement:o_,presentation:_3,press:s_,hover:y_,resetStyles:t1},y3={payload:r1,behavior:`dialog`,role:`dialog`,dismissal:em,modal:!0,presentation:_3,press:s_,triggerName:x_,resetStyles:t1},b3={payload:r1,behavior:`dialog`,role:`alertdialog`,dismissal:em,press:s_,triggerName:x_,resetStyles:t1},x3={payload:r1,behavior:`menu`,role:`menu`,dismissal:em,placement:o_,presentation:_3,modality:n1},S3={behavior:`select`,modal:`pointer`,dismissal:em,placement:o_,presentation:_3,modality:n1},C3={behavior:`combobox`,modal:!1,dismissal:em,placement:o_,presentation:_3,modality:n1},w3=n({announce:()=>t6,prepareAnnouncements:()=>e6,setAnnouncer:()=>T3});function T3(e){r6=e}function E3(e,t){let n=n6.get(e);n||n6.set(e,n={});let r=n[t];if(r?.isConnected)return r;let i=e.createElement(`div`);return i.setAttribute(`role`,t===`assertive`?`alert`:`status`),i.setAttribute(`aria-live`,t),i.setAttribute(`aria-atomic`,`true`),i.setAttribute(`data-ui-sdk-announcer`,t===`assertive`?`assertive`:``),i.style.cssText=`${ar};position:fixed`,e.body.append(i),n[t]=i,i}function e6(e){!r6&&e.body&&(E3(e,`polite`),E3(e,`assertive`))}function t6(e,{priority:t=`polite`,doc:n=typeof document>`u`?void 0:document}={}){if(!e)return;if(r6)return r6(e,t);if(!n?.body)return;let r=E3(n,t);r.textContent=``;let i=i6.get(r)??{};i6.set(r,i),clearTimeout(i.pending),clearTimeout(i.clearing),i.pending=setTimeout(()=>{r.textContent=e,i.clearing=setTimeout(()=>{r.textContent=``},7e3)},100)}var n6,r6,i6,a6=t((()=>{or(),n6=new WeakMap,i6=new WeakMap}));s(),Ea();var o6=`Loading`,s6=1e3,c6=new WeakSet,l6=e=>(c6.add(e),e),u6=e=>!!e&&typeof e.then==`function`&&!c6.has(e),d6=Symbol(`canceled action`);function f6(e,t,n){let r=e=>{n.failed(e)},i=()=>va(t,n.done),a;try{a=e({source:t})}catch(e){return r(e)}if(a!==d6){if(!u6(a))return i();n.pending(!0),a.then(()=>{n.pending(!1),i()},e=>{n.pending(!1),r(e)})}}function p6(e,t){let n=()=>{let t=e.options().pendingAnnouncement??o6;Promise.resolve().then(()=>(a6(),w3)).then(({announce:e})=>i&&e(t),()=>{})},r,i=!1,a=e.store.subscribe(()=>{let e=t();e!==i&&(i=e,clearTimeout(r),e&&(r=setTimeout(n,s6)))});e.onDestroy(()=>{i=!1,clearTimeout(r),a()})}var m6=e=>`${e[0].toUpperCase()}${e.slice(1)}`,h6=(e,t)=>`on${m6(e)}${t}`;s(),Ea(),ts();function g6(e,t){let{store:n,options:r}=e,i=new Map,a=new Map,o=new Map;return e.onOptions((e,t)=>{if(!t)return;let n;for(let[e,r]of i)e in t&&(mo(t[e],r.value)&&(n=r.source),i.delete(e));return n}),(s,c,l)=>{if(o.has(s)&&mo(o.get(s),c))return!1;let u=(a.get(s)??0)+1;a.set(s,u);let d=n.get()[s];if(mo(d,c))return!1;let{reason:f,event:p}=l,m=ya(l,l.source??t(f,p));m.source;let h=r(),g=h[s]!==void 0,_=o.has(s),v=o.get(s);o.set(s,c);try{va(m.source,()=>{let e=h6(s,`Change`),t=h[e];typeof t==`function`&&t(c,m);let r=a.get(s)!==u;m.canceled||g||r||n.set({[s]:c})})}finally{_?o.set(s,v):o.delete(s)}return m.canceled?(ru.cancel?.(e.id,s,m.source),!1):(ru.change?.(e.id,s,c,m,d),g&&i.set(s,{value:c,source:m.source}),!0)}}function _6(e,t){return(n,r,i)=>{if(f())return;let a=ya(i,t(i.reason,i.event),!1),o=e.options()[h6(n,`Commit`)];o&&va(a.source,()=>o(r,a)),ru.commit?.(e.id,n,r,a)}}function v6(e,t,n,r){r.source??_a(r.reason),r.reason}Ea();var y6=(e,t)=>_a(e,t&&(()=>ta(t)));function b6(){return Ci(),y6}function x6(e,t=b6()){return g6(e,t)}function S6(e,t=b6()){return _6(e,t)}function C6(e,t){return l6(Promise.resolve({reason:e,source:y6(e,t)}))}function w6(e){let{popup:t,store:n,rules:r={}}=e,i=`imperative`,a,o,s;t.observe(e=>{let t=e?void 0:o??{reason:i,source:`programmatic`};if(o=void 0,t)return a?.resolve(t),a=void 0,t}),e.onDestroy(()=>{a?.resolve({reason:`unmount`,source:`programmatic`}),a=void 0});function c(e){if(!a){let e;a={promise:l6(new Promise(t=>e=t)),resolve:e}}if(e&&!e.aborted){let n=()=>t.requestClose(`imperative`);e.addEventListener(`abort`,n,{once:!0}),a.promise.then(()=>e.removeEventListener(`abort`,n))}return a.promise}let l,u=(t,n)=>{let r=l;l=t;try{return e.change(t,n)}finally{l=r}};function d(e={},t){return f(e,t).result}function f(a,o){let{event:l,signal:d}=a;if(d?.aborted)return{opened:!1,result:C6(i)};let f=a.reason??(l?`trigger-press`:i),p=o??f,m={...a,reason:p,payloadReason:f},h=!1,g=(n=a.by??`imperative`)=>{s=a.anchor;let r=e.payload?.opening(a.trigger,a.payload,{reason:f,event:l});return t.opening(n,l),(h=u(!0,{reason:p,event:l}))||r?.(),h};return n.get().open?(t.opener()===`hover`&&a.by!==`hover`&&t.opening(a.by??`imperative`,l),a.trigger===void 0&&e.payload?.reopening(a,{reason:f})&&a.anchor&&(s=a.anchor),r.reopen?.(m,g),{opened:h,result:c(d)}):(r.open?r.open(m,g):g(),{opened:h,result:h?c(d):C6(p,l)})}function p(a={}){if(!n.get().open)return!1;let{event:s,returnValue:c}=a,l=a.reason??i;if(e.dismissal&&!e.dismissal.allows(l,s))return!1;let d=!1,f=()=>{o={reason:l,source:y6(l,s),returnValue:c},t.returnFocus(a.focus??e.returnFocus??!0);let n=u(!1,{reason:l,event:s,...c!==void 0&&{returnValue:c}});return n||(t.returnFocus(!0),o=void 0),d=n,n};return r.close?r.close({...a,reason:l},f):f(),d}let m=(e,t)=>f({reason:i,event:t},e).opened;return{api:{isOpen:()=>n.get().open,setOpen:(e,{reason:t,event:r}={})=>e!==(l??n.get().open)&&(e?m(t,r):p({reason:t,event:r})),open:(e={})=>d({...e,reason:e.reason??i}),close:({reason:e,event:t,returnValue:n}={})=>p({reason:e,event:t,returnValue:n}),toggle:({reason:e,event:t}={})=>n.get().open?p({reason:e,event:t}):m(e,t)},show:d,attempt:f,hide:p,takeOver:function({trigger:t,payload:n,anchor:r,reason:i,event:a}){s=r,e.payload?.handOver(t,n,{reason:i,event:a})},result:c,anchor:()=>s}}function T6(e,t){let n=e,{store:r,element:i,options:a}=n,{preset:o}=t,s=t.slot??`content`,c=t.trigger??`trigger`,l=x6(n),u=e=>e!==void 0&&n.props(s,e)||tm(n,s)[0]?.props||n.props(s)||{},d=()=>{if(v?.trigger)return v.trigger();let e=r.get().trigger;return e!==null&&i(c,e)||i(c)},f=null,p,m=()=>{let e=r.get().trigger;if(v?.trigger||e===null||e===f)return d();let t=p??tm(n,c).length<=1;return i(c,e)??(t?i(c):void 0)},h=r.get().open;r.subscribe(()=>{let{open:e,trigger:t}=r.get();e!==h&&(h=e,e&&(f=t!==null&&!i(c,t)?t:null,p=tm(n,c).length<=1))});function g(e){for(let t of n.parts())if(t.slot===c&&t.key!==e&&t.el?.isConnected)return t.key}let _={label:n.label,role:t.role??o.role,store:r,options:a,onOptions:n.onOptions,onDestroy:n.onDestroy,element:i,parts:n.parts,preset:o,get popup(){return j},get control(){return M},triggerElement:d,triggerSlot:c,nextTrigger:g,firstTrigger(){for(let e of n.parts())if(e.slot===c)return g()??e.key},triggerDisabled:e=>!!n.props(c,e)?.disabled,contentProps:u},v=_.rules=t.rules?.(_),y=o.dismissal?.(a,v),b=o.presentation?.(_,y),x=o.press?.(_),S=o.group?.(_),C=o.hover?.(_,S),w=o.focus?.(_),T=o.triggerName?.(_),E=o.modality?.(_);o.resetStyles?.prepare(n.label,s),o.placement?.prepare();function D(e,t){if(o.modal!==void 0)return{modal:e.modal??(t.presentation===`sheet`||o.modal)}}function O(){let e=D(a(),r.get());e&&r.set(e)}function k(e,t){v?.dismiss?v.dismiss(e,t):M.hide({reason:e,...t})}let j=wp({...t.behavior,preset:o.behavior,position:o.placement?.position,owner:{component:n.label,id:n.id},store:r,trigger:d,returnTrigger:m,contains:(e,t)=>v?.contains?v.contains(e,t):!!d()?.contains(e)||!!x?.contains(e,t),close:k,modal:()=>v?.modal?.()??_f(r.get().modal),parent:()=>v?.parent?.(),persistent:()=>v?.persistent?.()??[],finalFocus:()=>u().finalFocus,takesEscape:v?.takesEscape,onEscape:e=>v?.onEscape?v.onEscape(e):k(`escape-key`,{event:e,focus:!0}),onShow(e){let t=v?.onShow?.(e),n=E&&j.element();if(!n)return t;let r=E(n);return()=>{t?.(),r()}},onOpenChange(e,t){v?.onOpenChange?.(e,t),S?.change(e),C?.change(e),e?(b?.open(),O()):(C?.clear(),w?.clear())},onOpenChangeComplete(e,t){v?.onOpenChangeComplete?.(e,t),a().onOpenChangeComplete?.(e)}}),M=w6({dismissal:y,popup:j,store:r,payload:o.payload?.(r,(e,t)=>l(`payload`,e,t)),change:(e,t)=>l(`open`,e,{...t,...v?.details?.()}),onDestroy:n.onDestroy,get returnFocus(){return v?.returnFocus},rules:{open(e,t){C?.clear(),S?.opening(e.event),v?.open?v.open(e,t):t()},reopen(e){if(C?.clear(),v?.reopen)return v.reopen(e);let{trigger:t,payload:n,payloadReason:i,event:a}=e;t!==void 0&&t!==r.get().trigger&&M.takeOver({trigger:t,payload:n,reason:i,event:a})},close(e,t){return C?.closing(),v?.close?v.close(e,t):t()}}});O(),A(n,[`modal`],(e,t,n)=>D(n,{...t,...e}));let N=r.get().modal;r.subscribe(()=>{let{modal:e}=r.get();e!==N&&(N=e,j.updateModal())});let P={dismissal:y,presentation:b,press:x,group:S,hover:C,focus:w,triggerName:T,rules:v};return{...M.api,getPayload:()=>r.get().payload,focus:()=>d()?.focus(),internal:Object.assign(_,P)}}function E6(e){let t=e.open??e.defaultOpen??!1;return{open:t,mounted:t,trigger:null,payload:void 0,titled:null,described:!1,modal:!1,presentation:`popover`}}function eb(e,t,n=()=>!1,r=()=>!1){if(!e)return 0;let i=typeof e==`function`?e():e;if(!i||!i.isConnected)return null;if(n(i))return 1/0;let a=t(i);return a?a.order??0:r(i)?null:0}function tb(e,t){return e===null?!1:t===void 0||e>=t}function nb(e){if(!e||!e.tagName)return!1;let t=e;if(t.isContentEditable||t.tagName===`TEXTAREA`||t.tagName===`SELECT`)return!0;if(t.tagName!==`INPUT`)return!1;let n=t.type;return!/^(button|checkbox|radio|submit|reset|range|color|file|image)$/.test(n)}function rb(e,t){if(t!==`Enter`&&t!==` `||!e?.tagName)return!1;let n=e;if(n.tagName===`BUTTON`||n.tagName===`SUMMARY`)return!0;if(n.tagName===`A`||n.tagName===`AREA`)return t===`Enter`&&n.hasAttribute(`href`);if(n.tagName!==`INPUT`)return!1;let r=n.type;return/^(button|submit|reset|image|file|color)$/.test(r)||t===` `&&/^(checkbox|radio)$/.test(r)}s(),G(),z();var ib=new WeakMap,ab=e=>(typeof e==`function`?e():e)?.ownerDocument??document,ob=e=>(typeof e.keys==`function`?e.keys():e.keys)||void 0,sb=(e,t)=>ib.get(e)?.(t)??!1;function cb(e,t,n){return lb.register(e,t,n)}var lb=globalThis[Symbol.for(`ui-sdk.shortcuts@1`)]??=function(){let e=[],t=new Set,n=0,r=new Map;function i(){return Et().filter(e=>e.blocking).at(-1)?.order}function a(e,n){let{scope:r,when:i,layer:a}=e.options;if(r!==void 0&&!t.has(r)||i&&!i())return null;let o=eb(a,on,_t,bu);return tb(o,n)?o:null}function o(t){if(t.defaultPrevented||I(t))return;let n,r,o=fe(),s=t.target,c=s?.ownerDocument??s;for(let s of e){if(c&&s.doc&&s.doc!==c)continue;let e=ob(s),l=e&&nt(t,e,o);if(!l)continue;n??={typing:nb(t.composedPath()[0]),activates:rb(t.composedPath()[0],t.key),blocking:i()};let u=s.options.allowInInput??`modifier`;if(n.typing&&!(u===`modifier`?rt(l):u)||n.activates&&!rt(l))continue;let d=a(s,n.blocking);d!==null&&(!r||d>r.order||d===r.order&&s.id>r.entry.id)&&(r={entry:s,order:d})}if(!(!r||t.repeat&&!r.entry.options.repeat||t.key===`Escape`&&pn(r.order,r.entry.doc)))return r.entry}function s(e){let t=o(e);t&&(e.preventDefault(),t.handler(e))}let c={register(t,i,a={}){let o=W?ab(a.layer):void 0,c={keys:t,handler:i,options:a,id:n++,doc:o};return e.push(c),o&&!r.has(o)&&r.set(o,P(o,`keydown`,s)),()=>{let t=e.indexOf(c);t!==-1&&e.splice(t,1),o&&!e.some(e=>e.doc===o)&&(r.get(o)?.(),r.delete(o))}},list(){let t=W?i():void 0,n=fe();return e.filter(e=>!!ob(e)&&a(e,t)!==null).map(e=>({keys:ob(e),hint:xe(ob(e),n),ariaKeyshortcuts:ge(ob(e),n),description:e.options.description,scope:e.options.scope}))},setScope(e,n){n?t.add(e):t.delete(e)},isScopeActive:e=>t.has(e),destroy(){e.length=0,t.clear(),r.forEach(e=>e()),r.clear()}};return ib.set(c,e=>!!o(e)),c}();nu();function ub(e,t){return e?xe(e,t):``}function db(e){queueMicrotask(()=>e.get().apple!==fe()&&e.set({apple:fe()}))}function fb(e,t,n,r,i){let a,o,s=()=>{let r=e()||void 0;r!==a&&(o?.(),a=r,r?(i&&db(i),o=lb.register(r,t,n)):o=void 0)};s();let c=r(s);return()=>{c(),o?.()}}function pb(e,t,n,{beside:r=!1}={}){return tm(`parts`in e?e:{parts:()=>hl(e)},t).find(e=>e.el.contains(n)||r&&!!n.parentElement?.contains(e.el))?.props?.shortcut}function mb(e,t){return e({props:{shortcut:`string`},state:(e,n)=>({text:ub(n.props.shortcut??t(e),e.apple)}),attrs:()=>({"aria-hidden":`true`,translate:`no`}),asleep(e,n){let{store:r,props:i}=n;if(db(r),e.childNodes.length)return;let a=()=>{let a=r.get();e.textContent=ub(i.shortcut??t(a,e,n),a.apple)};a();let o=r.subscribe(a);return()=>{o(),e.textContent=``}}})}vv(),G(),Ea();var hb=new WeakMap,gb=new WeakSet;function _b(e,t){for(let n=t.target;n;n=n.parentElement)if(gb.has(n))return n===e;return!1}var vb=[`imperative`,`action`,`parent-close`];function yb(e,t){let n=ga(e);if(t.pending&&!vb.includes(e)||n&&(!t.dismissible||e===`outside-press`&&!t.outsidePress))return n&&!(e===`outside-press`&&t.beside)?`attempt`:`silent`}function bb(e){return!e||!W?[]:typeof e==`function`?e():e.flatMap(e=>typeof e==`string`?Array.from(document.querySelectorAll(e)):[e])}var xb=function(e,t,n={}){let{store:r,element:i}=e,a=e.options;p6(e,()=>r.get().pending!==null);let o=()=>r.get().modal,s=0,c=()=>!t&&(a().closeOnOutsidePress??o()!==!1),l,u=new Set;function d(){let e=u.size?Math.max(...[...u].map(e=>e.stack()+1)):0;e!==r.get().stack&&(r.set({stack:e}),l?.add(f))}let f={close:e=>m.hide({reason:e}),stack:()=>r.get().stack,add(e){u.add(e),d()},remove(e){u.delete(e),d()}},p=T6(e,{preset:n.preset??b3,role:t?`alertdialog`:`dialog`,rules:i=>({persistent:()=>bb(a().persistentElements),takesEscape:()=>o()!==!1||!!i.popup.element()?.contains(J()),onEscape(e){i.control.hide({reason:`escape-key`,event:e})},onShow(e){hb.set(e,f),l=void 0;for(let t=e.parent;t&&!l;t=t.parent)l=hb.get(t);l?.add(f),r.set({nested:!!l});let t=n.onShow?.(e);return()=>{t?.(),hb.delete(e)}},onOpenChange(e){if(n.onOpenChange?.(e),e){if(W){let e=i.triggerElement()?.ownerDocument??document;o()===!0&&pr(e),pv(e.defaultView)}}else{s++,r.set({pending:null});for(let e of[...u])e.close(`parent-close`);l?.remove(f),l=void 0}},open(e,t){r.set({errors:{}}),t()},refusal:e=>yb(e,{dismissible:a().dismissible!==!1,outsidePress:c(),pending:r.get().pending!==null,beside:o()!==!0&&!t}),refused:e=>n.onRefuse?.(e),dismiss(e,t){n.intercept?.(e,t.event)||i.control.hide({reason:e,...t})},preferredFocus(){let n=i.popup.element()?.querySelector(`[autofocus], [data-autofocus]`);if(n&&Cu(n))return n;if(t)return tm(e,`close`).find(({el:e})=>Cu(e))?.el},bind:n.bind})}),{control:m}=p.internal;return{...p,internal:Object.assign(p.internal,{options:a,show:m.show,hide:m.hide,takeOver:m.takeOver,alert:t,initialFocus:()=>{let{press:e,popup:t,contentProps:n,rules:r}=p.internal;return e.initialFocus(t.element(),n().initialFocus,r?.preferredFocus)},chosenFocus:()=>(p.internal.contentProps().initialFocus??`auto`)!==`auto`,closePress:function(t,n,i){if(!r.get().open||r.get().pending!==null)return;let a=n.action;if(!a)return m.hide({reason:`close-press`,event:i,returnValue:n.value});let{[t]:o,...c}=r.get().errors;r.set({errors:c});let l=y6(`action`,i),u=!1,d=s;f6(e=>a(i,e),l,{pending(n){d===s&&(u=!0,r.set({pending:n?t:null}),v6(e,`pending`,n,{reason:`action`,source:l}))},done(){d===s&&m.hide({reason:`action`,event:u?void 0:i,returnValue:n.value})},failed:n=>{d===s&&(r.set({errors:{...r.get().errors,[t]:n}}),v6(e,`error`,n,{reason:`action`,source:l}))}})},shortcutPress:function(t,n){let i=e.props(`trigger`,t)??{};if(!i.disabled){if(r.get().open)return m.hide({reason:`shortcut`,event:n});m.show({event:n,by:`keyboard`,reason:`shortcut`,trigger:t,payload:i.payload})}},shortcutOf:t=>pb(e,`trigger`,t,{beside:!0}),backdropElement:()=>i(`backdrop`)})}};io();var Sb=new WeakMap;function Cb(e,t){let n=Sb.get(e);if(n){n.push(t);return}let r=[t];Sb.set(e,r),eo(()=>{Sb.delete(e);let t={};for(let e of r)e(t);e.set(t)})}function wb(e,t,n){let r=n=>Cb(e,r=>{r[t]=n(r[t]??e.get()[t])}),i=!0,a=!1;return r(e=>i?(a=!0,[...e,n]):e),()=>{i=!1,r(e=>{if(!a)return e;let t=e.indexOf(n);return t===-1?e:e.filter((e,n)=>n!==t)})}}function Tb(e,t,{now:n=!1}={}){let r=r=>n?e.set({[t]:r}):Cb(e,e=>e[t]=r);return r(!0),()=>r(!1)}function Eb(e,t){Cb(e,n=>{n[t]===void 0&&e.get()[t]===null&&(n[t]=!1)})}uo();function e8(e){return e.tagName===`BUTTON`?`button`:e.matches(`a[href], [role=link]`)?`link`:`other`}function t8(e){return{role:(t,n)=>e(t,n)===`other`?`button`:void 0,roles:[`button`]}}function n8(e,{links:t=!1}={}){let n=e8(e);n===`button`||co(e)||n===`link`&&!t||(e.hasAttribute(`role`)||e.setAttribute(`role`,`button`),n===`other`&&!e.hasAttribute(`tabindex`)&&(e.tabIndex<0||e.localName===`a`)&&e.setAttribute(`tabindex`,`0`))}function r8(e,t){let n=e===`button`,r=e===`unknown`,i=n||r,a=t.disabled&&!t.focusable,o=a&&!i?`-1`:e===`other`?`0`:void 0;return{type:t.type,disabled:i&&a?``:void 0,"aria-disabled":t.disabled&&(r||!(n&&a))?`true`:void 0,tabindex:t.tabindex??o}}function i8(e,t){if(!e||!t||!(e instanceof MouseEvent)||!t.matches(`a[href]`))return!1;let n=t.getAttribute(`target`);return e.metaKey||e.ctrlKey||e.shiftKey||e.altKey||e.button!==0||t.hasAttribute(`download`)||!!n&&n!==`_self`}s(),nu();function a8(e,t){e.focus?.keydown(t)||e.popup.triggerKeydown(t)}function o8(e,t,n){xu(n,t)&&e.popup.keydown(t)}function s8(e,t,n,r){let{preset:i,control:a,contentProps:o,triggerElement:s,element:c,popup:l,press:u,rules:d,presentation:f}=t,{placement:p}=i;i.resetStyles?.bind(e);let m=!!o(n).inline;return(f??l).bind(e,{inline:m,anchor:()=>a.anchor()??p?.anchor(e,o().anchor,s),position:p&&!m?()=>p.options(o(n),{side:i.side,align:`center`},c(`arrow`)):void 0,rendered:r&&(e=>uc(r,e)),initialFocus:u&&(()=>u.initialFocus(l.element(),o().initialFocus,d?.preferredFocus)),chosenFocus:u&&(()=>(o().initialFocus??`auto`)!==`auto`),backdrop:()=>c(`backdrop`),...d?.bind?.(e,r)})}function c8(e,t,n){return e.get().trigger===null&&e.set({trigger:t}),()=>{e.get().trigger===t&&!e.get().open&&e.set({trigger:n?.(t)??null})}}function l8(e){return e({props:{id:`id`,disabled:`boolean`,focusableWhenDisabled:`boolean`,payload:`value`},state:(e,{key:t,props:n})=>({open:e.open&&(e.trigger===null||e.trigger===t),disabled:!!n.disabled}),attrs:(e,{id:t,key:n,props:r,api:i})=>{let{press:a,focus:o,role:s}=i.internal;return(a??o)?.triggerAttrs(e,t,n,r,s)??{}},on:{pointerenter:(e,{api:t,key:n,props:r})=>!r.disabled&&t.internal.hover?.enter(e,n,r.payload),pointerleave:(e,{api:t})=>t.internal.hover?.leave(e),focusin:(e,{api:t,key:n,props:r})=>!r.disabled&&t.internal.focus?.enter(n,r.payload,e),focusout:(e,{api:t})=>t.internal.focus?.leave(e),keydown:(e,{api:t})=>a8(t.internal,e)},press:({api:e,key:t,props:n},r)=>e.internal.press?.press(t,n,r),bind(e,{api:t,key:n,id:r,store:i}){t.internal.press&&n8(e);let a=c8(i,n,t.internal.nextTrigger);return i.get().trigger===n&&!e.hasAttribute(`id`)&&(e.id=`${r}-trigger`),a}})}function u8(e){return e({props:{side:`string`,align:`string`,sideOffset:`number`,alignOffset:`number`,collisionPadding:`number`,container:`value`,arrowPadding:`number`,anchor:`string`,initialFocus:`string`,finalFocus:`string`,keepMounted:`boolean`},connect:yu,role:(e,{api:t})=>t.internal.role,roles:[`dialog`,`alertdialog`,`menu`,`tooltip`],keys:[`Tab`],state:e=>({open:e.open,modal:e.modal,presentation:e.presentation,payload:e.payload}),present:(e,{props:t,api:n})=>e.mounted||!!t.keepMounted||n.internal.role===`tooltip`,attrs:(e,{id:t,api:n})=>{let{role:r,press:i,triggerName:a}=n.internal;return{...ip(e,t),tabindex:r===`tooltip`?void 0:`-1`,...i?.contentAttrs(e,t,r),...a?.contentAttrs(e,t)}},on:{keydown:(e,{api:t,el:n})=>n&&o8(t.internal,e,n),pointerenter:(e,{api:t})=>t.internal.hover?.enter(e),pointerleave:(e,{api:t})=>t.internal.hover?.leaveContent(e)},bind(e,t){Eb(t.store,`titled`);let n=()=>{let n=e.hasAttribute(`aria-label`);n!==!!t.store.get().named&&Cb(t.store,e=>{e.named=n})};n();let r=new MutationObserver(n);r.observe(e,{attributeFilter:[`aria-label`]});let i=s8(e,t.api.internal,t.key,t);return()=>{r.disconnect(),i?.()}}})}function d8(e){return e({present:e=>e.presentation===`sheet`})}function f8(e){return e({attrs:(e,{id:t})=>({id:`${t}-title`}),bind:(e,{store:t})=>Tb(t,`titled`,{now:!0})})}function p8(e){return e({attrs:(e,{id:t})=>({id:`${t}-description`}),bind:(e,{store:t})=>Tb(t,`described`,{now:!0})})}function m8(e){return e({attrs:()=>({type:`button`}),press:({api:e},t)=>e.internal.control.hide({reason:`close-press`,event:t})})}function h8(e){return e({present:e=>e.presentation!==`sheet`,state:e=>({open:e.open}),attrs:e=>({"aria-hidden":`true`,...r(e.open)}),bind(e,{api:t}){t.internal.popup.checkPlacement()}})}s(),vv(),nu();function g8(e,{name:t,alert:n=!1,around:r}){let i=l8(e);return{trigger:e({props:{id:`id`,disabled:`boolean`,focusableWhenDisabled:`boolean`,payload:`value`,shortcut:`string`},state:i.state,attrs:(e,t)=>({...tp(e,t.id,`dialog`,t.key,e.trigger===null?ac(t,`trigger`)??t.api.internal.firstTrigger():void 0),"aria-haspopup":`dialog`,type:`button`,...np(t.props),...e.modal===!0&&{"aria-expanded":void 0},"aria-keyshortcuts":t.props.shortcut?ge(t.props.shortcut,e.apple):void 0}),on:{keydown:i.on.keydown},press:i.press,asleep(e,n){let{key:r,id:i,store:a}=n;t1.prepareClient(t,`content`),Ci(e),n8(e);let o=c8(a,r,e=>oc(n,`trigger`,e));a.get().trigger===r&&!e.hasAttribute(`id`)&&(e.id=`${i}-trigger`);let s=fb(()=>n.props.shortcut,e=>lc(n).internal.shortcutPress(r,e),{layer:e},e=>uc(n,e),a);return()=>{s(),o()}}}),backdrop:e({state:e=>({open:e.open,nested:e.nested,nestedOpen:e.stack>0}),present:(e,t)=>e.mounted||!!(sc(t,`content`)??t.api.internal.contentProps()).keepMounted||!!r?.(t)?.keepMounted,role:`presentation`,attrs:e=>({...rp(e),"data-nested":e.nested?``:void 0,"data-nested-open":e.stack>0?``:void 0}),bind(e,{api:t}){return t.internal.preset.resetStyles?.bind(e),t.internal.popup.backdrop(e)}}),content:e({props:{container:`value`,initialFocus:`string`,finalFocus:`string`,keepMounted:`boolean`,inline:`boolean`},connect:yu,role:n?`alertdialog`:`dialog`,state:e=>({open:e.open,modal:e.modal,nested:e.nested,nestedOpen:e.stack>0,stack:e.stack,payload:e.payload,pending:e.pending!==null,presentation:e.presentation}),present:(e,t)=>e.mounted||!!t.props.keepMounted||!!r?.(t)?.keepMounted,attrs:(e,t,{id:n,api:i}=t)=>({...ip(e,n),"data-viewport":r?.(t)?``:void 0,...i.internal.triggerName?.contentAttrs(e,n),"aria-describedby":e.described?`${n}-description`:void 0,"data-nested":e.nested?``:void 0,"data-nested-open":e.stack>0?``:void 0,"data-presentation":i.internal.presentation&&e.presentation}),on:{keydown(e,{api:t,el:n}){_b(n,e)&&t.internal.popup.keydown(e)}},bind(e,t){let{api:n,store:r,id:i,key:a}=t,o=()=>e.style.setProperty(`--dialog-stack`,String(r.get().stack));o();let s=r.subscribe(o);gb.add(e);let c=s8(e,n.internal,a,t);Eb(r,`titled`);let l=r.get().presentation===`sheet`?void 0:ov(e);return()=>{s(),l?.(),c(),gb.delete(e),e.style.removeProperty(`--dialog-stack`)}}}),title:f8(e),description:p8(e),close:e({props:{id:`id`,value:`string`,action:`action`},state:(e,{key:t})=>({pending:e.pending===t,error:e.errors[t]}),attrs:(e,{key:t})=>{let n=e.pending!==null&&e.pending!==t;return{type:`button`,"data-pending":e.pending===t?``:void 0,"aria-busy":e.pending===t?`true`:void 0,"aria-disabled":e.pending===null?void 0:`true`,"data-disabled":n?``:void 0}},press:({api:e,key:t,props:n},r)=>e.internal.closePress(t,n,r)}),shortcut:mb(e,(e,t,n)=>t&&n&&pb(n,`trigger`,t,{beside:!0}))}}function _8(e,t,n,r){return Z({name:e,options:{container:`value`,open:`boolean`,defaultOpen:`boolean`,onOpenChangeComplete:`callback`,dismissible:`boolean`,onDismissAttempt:`callback`,persistentElements:`list`,pendingAnnouncement:`string`,...n},state:e=>({open:e.defaultOpen??!1,mounted:e.open??e.defaultOpen??!1,titled:null,described:!1,trigger:null,payload:void 0,modal:!0,nested:!1,stack:0,pending:null,errors:{},apple:pe(),presentation:`dialog`}),asleep:e=>e.open===void 0&&!e.defaultOpen&&!e.controller&&!e.presentation,sync:e=>({...e.open!==void 0&&{open:e.open},modal:t?!0:e.modal??!0}),api:e=>xb(e,t,r?.rules(e.store,e.options)),slots:n=>({...g8(n,{name:e,alert:t,around:r?.around}),...r?.slots(n)}),agent:{actions:[`setOpen`]}})}s();var v8=0,y8=globalThis[Symbol.for(`ui-sdk.overlays@1`)]??=function(){let e=[],t=new Set,n=0,r=()=>t.forEach(e=>e());return{mount(t,n,i){let a=`${t}-${++v8}`;return e=[...e,{id:a,type:t,data:n}],r(),a},unmount:function(t){let n=e.filter(e=>e.id!==t);n.length!==e.length&&(e=n,r())},entries:()=>e,subscribe(e){return t.add(e),()=>{t.delete(e)}},attachHost(){n++;let e=!0;return()=>{e&&n--,e=!1}},hasHost:()=>n>0}}();function b8(){return Ef()}var x8=_8(`alert-dialog`,!0,{onOpenChange:`callback`,onPayloadChange:`callback`,controller:`value`});nu();function S8(e,t){for(let n of hl(t))if(n.slot===`viewport`&&n.props.placed){let t=e.getAttribute(`data-slot`)?.replace(/content$/,`viewport`);return e.parentElement?.closest(`[data-slot="${t}"]`)}}var C8=_8(`dialog`,!1,{onOpenChange:`callback`,onPayloadChange:`callback`,modal:Tp,closeOnOutsidePress:`boolean`,presentation:`string`,controller:`value`},{rules(){let e;return{preset:y3,bind:(t,n)=>({onSheet:t=>e=t,host:()=>(n&&S8(t,n))??void 0}),onRefuse:()=>e?.nudge()}},around:function(e){let t=sc(e,`viewport`);if(t)return t.placed?t:void 0;for(let t of e.api.internal.parts())if(t.slot===`viewport`&&t.props.placed)return t.props},slots:e=>({viewport:e({props:{placed:`boolean`,keepMounted:`boolean`},present:(e,{props:t})=>t.placed?e.mounted||!!t.keepMounted:e.presentation===`sheet`,state:e=>({open:e.open,presentation:e.presentation}),attrs:(e,{props:t})=>t.placed?{hidden:e.mounted?void 0:``,...r(e.open),"data-presentation":e.presentation}:{},bind:(e,{api:t,props:n})=>n.placed?t.internal.preset.resetStyles?.bind(e):void 0})})});a6();var w8=e=>typeof e==`string`?{value:e,label:e}:e;function*T8(e){for(let t of e)if(typeof t==`string`||!(`type`in t))yield w8(t);else if(t.type===`group`)for(let e of t.items)yield w8(e)}function E8(e,t){let n=e;for(let e of t){if(!n)return;let t;for(let r of T8(n))r.value===e&&(t=r.items);n=t}return n}function ex(e,t){if(e)for(let n of T8(e)){if(n.value===t)return n;let e=ex(n.items,t);if(e)return e}}function tx(e){let t=[],n=e=>{for(let r of T8(e))r.shortcut&&!r.disabled&&t.push({value:r.value,shortcut:r.shortcut}),r.items&&n(r.items)};return e&&n(e),t}function nx({available:e,gap:t,widths:n,overflow:r,reserve:i}){let a=(n,r,a)=>(n?r+t:0)+a+i<=e,o=n.indexOf(void 0),s=o===-1?n.length:o,c=0,l=0;for(let e=0;e<s;e++)c+=(e?t:0)+n[e],l===e&&a(e+1,c,r+t)&&(l=e+1);return o===-1?a(n.length,c,0)?n.length:l:l===s?s+1:l}function rx(e,{chips:t,overflow:n,input:r,report:i,subscribe:a}){if(typeof ResizeObserver>`u`)return()=>{};let o=new WeakMap,s=new Set,c=0,l=0,u=()=>{l||=requestAnimationFrame(p)},d=new ResizeObserver(t=>{for(let n of t){let t=n.borderBoxSize?.[0];if(n.target===e){c=n.contentBoxSize?.[0]?.inlineSize??n.contentRect.width;continue}let r=t?.inlineSize??n.contentRect.width;r>0&&o.set(n.target,r)}u()});function f(){let r=new Set([e,n,...t()]);for(let e of r)s.has(e)||d.observe(e,{box:`border-box`});for(let e of s)r.has(e)||d.unobserve(e);s.clear();for(let e of r)s.add(e)}function p(){l=0;let a=t(),s=getComputedStyle(e),u=r(),d=nx({available:c,gap:parseFloat(s.columnGap)||0,widths:a.map(e=>o.get(e)),overflow:o.get(n)??0,reserve:u&&parseFloat(getComputedStyle(u).minWidth)||0});i(d>=a.length?null:d)}f();let m=t(),h=a(()=>{let e=t();e.length===m.length&&e.every((e,t)=>e===m[t])||(m=e,f(),u())});return()=>{h(),d.disconnect(),cancelAnimationFrame(l)}}var ix;function ax(e){let t=ix?.get(e);return ix?.delete(e),t}z();var ox=new WeakMap;function sx(e){return Object.getOwnPropertyDescriptor(Object.getPrototypeOf(e),`value`)}function cx(e){let t=e.ownerDocument;return t.defaultView?t:globalThis.document??t}function lx(e,t){setTimeout(()=>{e.defaultPrevented||t()})}function ux(e,t){return F(cx(e),`reset`,n=>{n.target===e.form&&lx(n,t)},!0)}var dx=new Set;function fx(e,t){if(dx.has(e))return t();dx.add(e);try{t()}finally{dx.delete(e)}}function px(e){for(let t=e;t;t=t.parentElement)if(dx.has(t))return!0;return!1}function mx(e,t,n){n?.asUser&&!px(e)?(sx(e).set.call(e,t),e.dispatchEvent(new Event(`input`,{bubbles:!0,composed:!0}))):e.value!==t&&(e.value=t)}function hx(e,t){ox.get(e)?.forEach(e=>e(t))}function gx(e,t){let n=ox.get(e);return n||(n=new Set,ox.set(e,n),yx(e)),n.add(t),()=>{n.delete(t),n.size||(ox.delete(e),bx(e))}}var _x=new WeakMap,vx=new WeakMap;function yx(e){let t=vx.get(e);if(!t||!Object.getOwnPropertyDescriptor(e,`value`)){let n=Object.getOwnPropertyDescriptor(e,`value`),r=n??sx(e),i={configurable:!0,enumerable:r.enumerable,get(){return r.get.call(e)},set(t){r.set.call(e,t),hx(e,`write`)}};Object.defineProperty(e,"value",i),t={wrapper:i,unwrap:()=>{n?Object.defineProperty(e,"value",n):delete e.value}},vx.set(e,t)}let{wrapper:n,unwrap:r}=t,i=()=>hx(e,`input`);e.addEventListener(`input`,i);let a=ux(e,()=>hx(e,`reset`));_x.set(e,()=>{e.removeEventListener(`input`,i),a(),Object.getOwnPropertyDescriptor(e,`value`)?.set===n.set&&(r(),vx.delete(e))})}function bx(e){_x.get(e)?.(),_x.delete(e)}function xx(e,t){return e!==void 0&&t===void 0}ii(),or();var Sx=new WeakMap,Cx=new WeakMap;function wx(e,t){return Cx.set(e,t),()=>{Cx.get(e)===t&&Cx.delete(e)}}function Tx(e){let t=Cx.get(e);t?t():e.focus()}var Ex=new WeakSet;function e5(e,t){let n=t??e.ownerDocument;Ex.has(n)||(Ex.add(n),setTimeout(()=>Ex.delete(n)),Tx(e))}function t5(e,t){return Ex.has(t??e.ownerDocument)}function n5(e,t,n){Sx.set(e,{internals:t,bind:n})}function r5(e){return e?Sx.get(e)?.internals:void 0}var i5=new Map;function a5(e){if(typeof document>`u`)return``;if(!i5.has(e)){let t=e===`select`?document.createElement(`select`):Object.assign(document.createElement(`input`),{type:e});t.name=`message`,t.required=!0,i5.set(e,t.validationMessage)}return i5.get(e)}var o5=new Set;function s5(e){o5.forEach(t=>t(e))}function c5(e){return o5.add(e),()=>{o5.delete(e)}}var l5=new WeakMap;function u5(e){let t=l5.get(e);return t&&e.validationMessage===t.message?t.flag:void 0}var d5=new Set([`text`,`search`,`url`,`tel`,`email`,`password`,`date`,`month`,`week`,`time`,`datetime-local`,`number`]),f5=new WeakSet,p5=e=>Array.from(e.getRootNode().querySelectorAll(`button, input[type=submit], input[type=image]`)).find(t=>t.form===e&&(t.type===`submit`||t.type===`image`)),m5=e=>e.filter(e=>e instanceof HTMLInputElement&&d5.has(e.type));function h5(e){if(!e)return;let t=p5(e);t?t.disabled||t.click():m5(Array.from(e.elements)).filter(e=>!f5.has(e)).length<=1&&e.requestSubmit()}function g5(e,t=[`input`,`change`]){e&&!px(e)&&queueMicrotask(()=>{e.isConnected&&(t.includes(`input`)&&e.dispatchEvent(new Event(`input`,{bubbles:!0,composed:!0})),t.includes(`change`)&&e.dispatchEvent(new Event(`change`,{bubbles:!0})))})}function _5(e){for(let t=e.parentElement;t;t=t.parentElement)if(t instanceof HTMLFieldSetElement&&t.disabled&&!t.querySelector(`:scope > legend`)?.contains(e))return!0;return!1}var v5=`${ar};opacity:0;pointer-events:none`;`${v5}`;function y5(e,t){let n=ux(e,()=>{t.reset(),t.write()}),r=()=>t.focus();e.addEventListener(`focus`,r);let i=()=>`${e.checked} ${e.value}`,a,o=()=>{if(a)return;let n=i();e.style.inset=`auto`,a=t.subscribe(()=>{(i()!==n||e.validity.valid)&&(a?.(),a=void 0,e.style.inset=`0`)})};e.addEventListener(`invalid`,o);let s=x5(e,t.disabled);return()=>{n(),a?.(),e.removeEventListener(`focus`,r),e.removeEventListener(`invalid`,o),s()}}var b5=new WeakMap;function x5(e,t){let n,r,i=!0,a=()=>{let i=null,o=!1;for(let t=e.parentElement;t;t=t.parentElement)t instanceof HTMLFieldSetElement&&(i=t,!o&&t.disabled&&(t.querySelector(`:scope > legend`)?.contains(e)||(o=!0)));if(i&&typeof MutationObserver<`u`){(r??=new MutationObserver(a)).disconnect();for(let t=e.parentElement;t&&(r.observe(t,{childList:!0,attributeFilter:[`disabled`]}),t!==i);t=t.parentElement);}else r?.disconnect();o!==n&&t(n=o)},o=()=>{i&&(a(),b5.set(e,a))};return e.isConnected?o():queueMicrotask(o),()=>{i=!1,r?.disconnect(),b5.delete(e)}}var S5=e=>b5.get(e)?.(),Q=e=>e.disabled||e.formDisabled,C5=(e,t)=>x5(e,e=>t.set({formDisabled:e})),w5=e=>e.matches(`:disabled`)||e.getAttribute(`aria-disabled`)===`true`;function T5(e,t){let n=()=>{let n=t.checked();e.checked!==n&&(e.checked=n);let r=t.indeterminate?.()??!1;e.indeterminate!==r&&(e.indeterminate=r)};n();let r=[t.subscribe(n),y5(e,{...t,write:n})],i=e=>{let n=t.control?.();n&&!r7(n)&&(e.preventDefault(),t.focus(),t.activate?.(e))};return e.addEventListener(`click`,i),r.push(()=>e.removeEventListener(`click`,i)),queueMicrotask(()=>{let n=t.control?.();n&&!r7(n)&&r.push(c7(n,()=>s7(e)))}),()=>r.forEach(e=>e())}function E5(e,t){let n=()=>mx(e,t.value());n();let r=r=>{ri(r)&&e.value!==t.value()&&(t.autofill?.(e.value),n())};e.addEventListener(`change`,r);let i=[t.subscribe(n),y5(e,{...t,write:n}),()=>e.removeEventListener(`change`,r)];return()=>i.forEach(e=>e())}function e7(e,t){let n=Sx.get(e);return n?n.bind(e,n.internals,t):()=>{}}var t7=globalThis[Symbol.for(`ui-sdk.label-ids@1`)]??={count:0},n7=e=>`${e}-control`;function r7(e){return e instanceof HTMLButtonElement||e instanceof HTMLInputElement||e instanceof HTMLSelectElement||e instanceof HTMLTextAreaElement||e instanceof HTMLMeterElement||e instanceof HTMLOutputElement||e instanceof HTMLProgressElement||Sx.has(e)}function i7(e,t=e){return r5(e)?c7(t,()=>s7(e),e):()=>{}}var a7=`fieldset, [data-slot="field-set"]`;function o7(e){return c7(e,()=>{let t=r5(e)?s7(e):[],n=e.parentElement?.closest(a7);return t.length||!n||e instanceof HTMLFieldSetElement?t:[...n.querySelectorAll(`:scope > legend, [data-slot="field-legend"]`)].filter(t=>t.closest(a7)===n&&!t.contains(e))})}function s7(e){let t=[],n=e.closest(`label`);return n?.control===e&&t.push(n),e.id&&e.getRootNode().querySelectorAll(`label[for="${CSS.escape(e.id)}"]`).forEach(r=>{r!==n&&r.control===e&&t.push(r)}),t.sort(ua)}function c7(e,t,n=e){let r,i=()=>{let n=e.getAttribute(`aria-labelledby`);if(n!==null&&n!==r)return;if(e.hasAttribute(`aria-label`)){r!==void 0&&e.removeAttribute(`aria-labelledby`),r=void 0;return}let i=t();for(let e of i)e.id||=`ui-sdk-native-label-${++t7.count}`;let a=i.map(e=>e.id).join(` `);a?(r=a,n!==a&&e.setAttribute(`aria-labelledby`,a)):(r!==void 0&&e.removeAttribute(`aria-labelledby`),r=void 0)};return queueMicrotask(i),n.addEventListener(`focusin`,i),()=>n.removeEventListener(`focusin`,i)}function l7(e,t,n){let r=()=>e.value!==e.defaultValue&&!t().includes(e.value),i=ax(e);r()?n():i!==void 0&&queueMicrotask(()=>{e.isConnected&&!r()&&(e.value=i,r()&&n())})}function u7(e){try{return Intl.getCanonicalLocales(e?e.split(/[.@]/)[0].replaceAll(`_`,`-`):[])[0]}catch{}}function d7(){if(typeof navigator<`u`)return u7(navigator.languages?.[0]??navigator.language)}function f7(e){if(typeof document<`u`)return u7((e??document.documentElement).closest(`[lang]`)?.getAttribute(`lang`))??d7()}function p7(e,t){let n=()=>t(f7(e)??null);e.isConnected?n():queueMicrotask(n)}var m7=e=>e.locale??e.pageLocale??`en-US`,h7=`abcdefghijklmnopqrstuvwxyz`,g7=/\p{Diacritic}/gu,_7=/\p{Script=Latin}/u,v7=/^[\u0000-\u007f]*$/,y7=/^(tr|az|lt)\b/i;function b7(e){let t=new Intl.Collator(e,{sensitivity:`base`,usage:`search`}),n=y7.test(e??``)?t=>t.toLocaleLowerCase(e):e=>e.toLowerCase(),r=new Map,i=new Map;function a(e){let i=r.get(e);if(i!==void 0)return i;let a=n(e);if(e<``)return r.set(e,a),a;let o=n(e.normalize(`NFD`).replace(g7,``));return o.length===e.length&&o!==a&&t.compare(e,o)===0?i=o:_7.test(e)&&(i=[...h7].find(n=>t.compare(e,n)===0)),i??=a.length===e.length?a:e,r.set(e,i),i}return{locale:e,fold:function(e){let t=i.get(e);if(t!==void 0)return t;if(v7.test(e))t=n(e);else{t=``;for(let n of e)t+=a(n)}return i.size>5e4&&i.clear(),i.set(e,t),t}}}var x7,S7=0,C7=!1;function w7(){return x7||=(!C7&&typeof window<`u`&&typeof window.addEventListener==`function`&&(C7=!0,window.addEventListener(`languagechange`,()=>{S7++,x7=void 0})),S7++,b7(d7()))}var T7=()=>S7,E7=e=>(x7??w7()).fold(e);function e9(e){let t=0;for(;t<e.length&&e.charCodeAt(t)<=32;)t++;return t}var t9=(()=>{let e=new Uint8Array(128);for(let t of` -_/.:,()[]@#`)e[t.charCodeAt(0)]=1;return e})(),n9=(e,t)=>t===0||t9[e.charCodeAt(t-1)]===1;function r9(e,t,n){let r=E7(t.trim());if(!r)return[];let i=E7(e),a=i.indexOf(r);if(n===`startsWith`){let e=e9(i);return i.startsWith(r,e)?[{start:e,end:e+r.length}]:[]}if(a!==-1){let e=n===`fuzzy`?i9(i,r,a):a;return[{start:e,end:e+r.length}]}return n===`fuzzy`?a9(i,r):[]}function i9(e,t,n){for(let r=n;r!==-1;r=e.indexOf(t,r+1))if(n9(e,r))return r;return n}function a9(e,t){let n=[],r=0;for(let i of t){if(i===` `)continue;let t=e.indexOf(i,r);if(t===-1)return[];let a=t+i.length,o=n.at(-1);o&&o.end===t?o.end=a:n.push({start:t,end:a}),r=a}return n}function o9(e,t){if(!t.length)return[{text:e,match:!1}];let n=[],r=0;for(let{start:i,end:a}of t)i>r&&n.push({text:e.slice(r,i),match:!1}),n.push({text:e.slice(i,a),match:!0}),r=a;return r<e.length&&n.push({text:e.slice(r),match:!1}),n}function s9(e){let t=E7(e),n=t.length;if(!n)return t;let r=t.charCodeAt(0),i=t.charCodeAt(n-1);return r>32&&r<127&&i>32&&i<127?t:t.trim()}function c9(e){return e.key.length===1&&!e.ctrlKey&&!e.metaKey&&!e.altKey}function l9(e){let t=``;for(let n=e.firstChild;n;n=n.nextSibling)if(n.nodeType===3)t+=n.nodeValue;else if(n.nodeType===1){let e=n;if(e.hasAttribute(`hidden`)||e.hasAttribute(`aria-hidden`)&&e.getAttribute(`aria-hidden`)===`true`)continue;t+=e.firstElementChild?l9(e):e.textContent??``}return t}function u9(e){return e.hasAttribute(`aria-hidden`)&&e.getAttribute(`aria-hidden`)===`true`?``:e.firstElementChild?l9(e):e.textContent??``}function d9(e){return u9(e).replace(/\s+/g,` `).trim()||(e.getAttribute(`aria-label`)??``)}function f9(e,t){return t.length===1?e+1:Math.max(e,0)}function p9(e=500){let t=``,n=``,r=!1,i;function a(){t=``,n=``,r=!1,clearTimeout(i)}function o(e,t,n){let r=e.length;for(let i=0;i<r;i++){let a=((n+i)%r+r)%r;if(s9(e[a]).startsWith(t))return a}return-1}return Object.assign(function(s,c,l){if(s.length!==1||s===` `&&!t)return-1;clearTimeout(i),i=setTimeout(a,e);let u=s9(s)||s;if(r=u===n&&(r||t.length===1),n=u,t+=u,r){let e=o(c,t,Math.max(l,0));return e===-1?o(c,u,f9(l,u)):e}return o(c,t,f9(l,t))},{reset:a,active:()=>t.length>0})}s();function m9(e){return typeof e==`string`?{value:e,label:e}:e}var h9=e=>typeof e==`object`&&`type`in e&&e.type===`group`,g9=e=>typeof e==`object`&&`type`in e&&e.type===`separator`;function _9(e,t){let n=[],r=t,i=!1;for(let t of e){if(r<=0){i=!0;break}if(h9(t)){let e=t.items.slice(0,r);r-=e.length,i||=e.length<t.items.length,n.push(i?{...t,items:e}:t)}else n.push(t),r-=+!g9(t)}if(!i)return e;for(;n.length&&g9(n[n.length-1]);)n.pop();return n}function v9(e,t){let n=[];for(let r=0;r<e.length;r++){let i=e[r];if(!g9(i)){if(h9(i)){let e=`group-${r}`;for(let r=0;r<i.items.length;r++)n.push(y9(m9(i.items[r]),t,e))}else n.push(y9(m9(i),t))}}return n}function y9(e,t,n){return{key:t(e.value),value:e.value,label:e.label,keywords:e.keywords,disabled:!!e.disabled,group:n}}function b9(e,t){for(let n=e.parentElement;n;n=n.parentElement){let r=getComputedStyle(n);if(/(auto|scroll)/.test(r.overflowY)&&n.scrollHeight>n.clientHeight){let t=n.getBoundingClientRect(),i=n.offsetHeight,a=i>0&&t.height>0&&Math.abs(i-t.height)>.5?i/t.height:1,o=(e.getBoundingClientRect().top-t.top)*a-n.clientTop+n.scrollTop,s=parseFloat(r.scrollPaddingTop)||0,c=parseFloat(r.scrollPaddingBottom)||0,l=ag(n.scrollTop,n.clientHeight,o,e.offsetHeight,s,c),u=Math.min(l,n.scrollHeight-n.clientHeight);u!==n.scrollTop&&(n.scrollTop=u);return}if(n===t)return}}function x9(e,t){let n=e.ownerDocument,r=n.activeElement,i=r?.getAttribute(`aria-controls`)?.split(/\s+/),a=!!t&&!!r&&(t.contains(r)||!!t.id&&!!i?.includes(t.id)),o=n.defaultView;if(!a||!o)return;let{top:s,bottom:c}=e.getBoundingClientRect();(s<0||c>o.innerHeight)&&e.scrollIntoView?.({block:`nearest`,inline:`nearest`})}function S9(e,t){let{store:n}=e,r=typeof e.focus==`function`?e.focus:()=>e.focus,i=ma(),a=new Map,o=p9(),s=new Set,c,l,u,d,f=0,p=0,m=(t,n)=>{let r=e.toKey(t.value),a=!!t.disabled;return{key:r,value:t.value,label:t.label,keywords:t.keywords,get disabled(){return a||!!i.get(r)?.meta().disabled},group:n}};function h(e){let t=[];for(let n=0;n<e.length;n++){let r=e[n];if(!g9(r)){if(h9(r)){let e=`group-${n}`;for(let n=0;n<r.items.length;n++)t.push(m(m9(r.items[n]),e))}else t.push(m(m9(r)))}}return t}let g=(e,t)=>{if(t?.data===e)return t;let n=h(e),r=new Map;for(let e=0;e<n.length;e++)r.set(n[e].key,n[e]);return{data:e,flat:n,byKey:r}},_,v;function y(e,t){if(_!==e){_=e,v=new Map;for(let t=0;t<e.length;t++){let n=e[t].key;v.has(n)||v.set(n,t)}}return v.get(t)??-1}function b(){let t=e.items();if(t)return c=g(t,c)}function x(){let t=e.emptyItems?.();return t&&(l=g(t,l))}function S(){if(e.items()&&(e.showEmpty?.()??!e.query().trim()))return x()}function C(e){return b()?.byKey.get(e)??x()?.byKey.get(e)}function w(){let n=S()??b();if(!n)return;let r=e.query(),i=e.filter(),a=e.rank?.()??!1,o=e.maxVisible?.();if(u?.data!==n.data||u.query!==r||u.filter!==i||u.rank!==a||u.maxVisible!==o){let e=t.data(n.data,r,i,{rank:a}),s=o===void 0?e:_9(e,Math.max(0,o));u={data:n.data,query:r,filter:i,rank:a,maxVisible:o,list:s,flat:s===n.data?n.flat:h(s)}}return u}function T(){let t=e.query().trim()||e.maxVisible?.()!==void 0?w():void 0;return t&&(t.keys??=new Set(t.flat.map(({key:e})=>e)))}let E=(e,t=T())=>!t||t.has(e)||!C(e);function D(e,t){let n=t.meta(),r=n.label??d9(t.el);if(n.pinned)return r;let i=a.get(e);return i?.label!==r&&(a.set(e,{...i,label:r,value:n.value}),f++),r}function O(e,t){let n=t.meta();return{key:e,value:n.value,label:D(e,t),keywords:n.keywords,get disabled(){return!!t.meta().disabled},group:n.group,pinned:n.pinned}}let k=new Map,A=new Set,j=new Set,M=(e,t)=>b()?E(e):N(e,t);function N(n,r){let o=i.get(n),s=r.label??(o?D(n,o):a.get(n)?.label||(typeof r.value==`string`?r.value:``));return t.matches({value:r.value,label:s,keywords:r.keywords},e.query(),e.filter())}function P(e){if(!s.size)return e;let t=e.length?i.get(e[0].key)?.el:void 0,n=[],r=[];for(let e of s){let a=i.get(e);a?.el.isConnected&&(t?.isConnected&&la(a.el,t)?n:r).push(O(e,a))}return n.length||r.length?[...n,...e,...r]:e}function F(e,t){if(t===-1||!s.size||!w())return t;if(e[t].pinned)return-1;let n=0;for(;e[n].pinned;)n++;return t-n}function I(){let n=i.list(),r=e.query(),a=e.filter();if(d?.order===n&&d.query===r&&d.filter===a&&d.version===f)return d.list;let o=a!==!1&&a!==void 0&&!!r.trim(),s=[];for(let e=0;e<n.length;e++){let i=n[e],c=O(i.key,i);(!o||c.pinned||t.matches({value:c.value,label:c.label,keywords:c.keywords},r,a))&&s.push(c)}return d={order:n,query:r,filter:a,version:f,list:s},s}function L(){let e=w();return e?P(e.flat):I()}let R=t=>t.disabled||!!e.blocked?.(t);function ee(e){if(e===null)return;let t=C(e);if(t)return t;let n=i.get(e);if(n)return O(e,n);let r=a.get(e);if(r)return{key:e,value:r.value,label:r.label,disabled:!1}}let z=0;function B(t,a,o=!1){r()===`real`&&a&&e.active()&&t.focus({preventScroll:!0}),e.keepInView?.()!==!1&&(o&&typeof requestAnimationFrame==`function`?z||=requestAnimationFrame(()=>{z=0;let e=n.get().highlighted,t=e===null?void 0:i.get(e)?.el;t?.isConnected&&B(t,!1)}):(b9(t,(e.scrollRoot??e.container)?.()),x9(t,e.container?.())))}let V=null,H,U;function W(t,{focus:r=!0,event:a}={}){if(n.set({highlighted:t}),e.onHighlight||e.onLastReached){let n=L(),r=t===null?-1:y(n,t);if(e.onHighlight?.(t,F(n,r),a),e.onLastReached&&r!==-1){let t=n.length-1;if(e.skipDisabled)for(;t>0&&n[t].disabled;)t--;r===t&&e.onLastReached()}}if(t===null)return;let o=i.get(t)?.el;if(o?.isConnected){V=t;let n=e.query(),i=e.items(),a=n!==H||i!==U;H=n,U=i,B(o,r,a)}}function G(t,{loop:r=e.loop()&&Math.abs(Number(t))===1}={}){let i=L(),a=i.length;if(!a)return;let o=n.get().highlighted;if(!e.skipDisabled){let e=o===null?-1:y(i,o);return e!==-1||typeof t!=`number`?i[rg(e,t,a,r)].key:i[t>0?0:a-1].key}if(t===`first`){for(let e=0;e<a;e++)if(!i[e].disabled)return i[e].key;return}if(t===`last`){for(let e=a-1;e>=0;e--)if(!i[e].disabled)return i[e].key;return}let s=o===null?-1:y(i,o);if(s===-1){if(t>0){for(let e=0;e<a;e++)if(!i[e].disabled)return i[e].key}else for(let e=a-1;e>=0;e--)if(!i[e].disabled)return i[e].key;return}if(t===1){for(let e=s+1;e<a;e++)if(!i[e].disabled)return i[e].key;if(r){for(let e=0;e<=s;e++)if(!i[e].disabled)return i[e].key;return}if(!i[s].disabled)return i[s].key;for(let e=0;e<s;e++)if(!i[e].disabled)return i[s].key;return}if(t===-1){for(let e=s-1;e>=0;e--)if(!i[e].disabled)return i[e].key;if(r){for(let e=a-1;e>=s;e--)if(!i[e].disabled)return i[e].key;return}if(!i[s].disabled)return i[s].key;for(let e=s+1;e<a;e++)if(!i[e].disabled)return i[s].key;return}let c=[],l=-1,u=0;for(let e=0;e<a;e++)i[e].disabled||(e===s?l=c.length:e<s&&u++,c.push(i[e]));if(c.length)return l===-1?!r&&u===(t>0?c.length:0)?i[s].key:c[rg(t>0?u-1:u,t,c.length,r)].key:c[rg(l,t,c.length,r)].key}function te(e){let t=e.ownerDocument;return!t.activeElement||t.activeElement===t.body}let K,q;function ne(e){typeof MutationObserver<`u`&&(K||=new MutationObserver(re),(q||=new WeakSet).has(e)||(q.add(e),K.observe(e,{childList:!0})))}function re(){let e=n.get().highlighted,t=e===null?void 0:i.get(e)?.el;t?.isConnected&&te(t)&&B(t,!0)}let ie,ae;function oe(){let e=ie;if(ie=void 0,e)for(let t=0;t<e.length;t++){let r=e[t];i.get(r.key)===r&&r.el.isConnected&&(D(r.key,r),n.get().highlighted===r.key&&V!==r.key&&(V=r.key,B(r.el,!1)),r.el.parentNode&&ne(r.el.parentNode))}}function J(){let e=ae;if(ae=void 0,e)for(let t=0;t<e.length;t++)le(e[t][0],e[t][1])}let se,Y=!1;e.onDestroy?.(()=>{Y=!0,se?.()});function ce(t,i){let a=()=>n.get().highlighted===t&&e.active();r()===`real`&&a()&&i.ownerDocument.activeElement!==i&&queueMicrotask(()=>{a()&&i.isConnected&&(se?.(),B(i,!0))})}function le(t,a){if(Y||i.get(t)||n.get().highlighted!==t)return;let o=r()===`real`&&e.active()&&te(a);C(t)?o&&ue(t,a):(n.set({highlighted:null}),e.onHighlight?.(null,-1),o&&e.container?.()?.focus({preventScroll:!0}))}function ue(t,r){se?.(),se=og(r,()=>{se=void 0,n.get().highlighted===t&&(n.set({highlighted:null}),e.onHighlight?.(null,-1))})}return{entries:L,visibleData:w,dataItems:()=>b()?.flat,find:ee,disabled:R,isItemDisabled:e=>!!ee(e)?.disabled,highlight:W,move:function(e,t){let n=G(e);n!==void 0&&W(n,{event:t})},stepKey:G,firstEnabled:()=>L().find(e=>!e.pinned&&!R(e))?.key,search:function(e,t){let n=L().filter(e=>!e.pinned),r=o(e,n.map(e=>R(e)?``:e.label),n.findIndex(e=>e.key===t));return r===-1?void 0:n[r]},register:function(t,n,r){p++,H===void 0&&(H=e.query(),U=e.items());let o={key:t,el:n,meta:r},c=i.add(o),l=r();if(l.index!==void 0&&A.add(t),l.pinned)s.add(t);else{let e=a.get(t);l.label!==void 0&&e?.label!==l.label&&f++,a.set(t,{...e,label:l.label??e?.label??``,value:l.value,keywords:l.keywords,group:l.group})}return ie?ie.push(o):(ie=[o],queueMicrotask(oe)),e.onRegister?.(t),ce(t,n),()=>{i.get(t)===o&&(c(),p++,s.delete(t),i.size()||(K?.disconnect(),q=void 0),e.onRegister?.(t),ae?ae.push([t,n]):(ae=[[t,n]],queueMicrotask(J)))}},typing:()=>o.active(),resetTyping:()=>o.reset(),labelOf(e){let t=C(e);if(t)return t.label;let n=i.get(e);return n?D(e,n):a.get(e)?.label},valueOf(e){let t=C(e);return t?t.value:i.get(e)?.meta().value??a.get(e)?.value},matches:function(e,t){k.set(e,t),t.index===void 0?A.size&&A.delete(e):A.add(e);let n=M(e,t);return n?j.size&&j.delete(e):j.add(e),n},listing(t,n,r){let o=b()?T():void 0,s=!!o||!b()&&!!e.query().trim();if(!s&&(!t||n!==void 0)){if(!A.size&&(!n||!n.length))return C9;let e={};if(A.size){let t=String(L().length),r=n?.length?new Set(n):void 0;for(let n of A)(k.get(n)??i.get(n)?.meta())?.index===void 0?A.delete(n):e[n]=r?.has(n)?`${t}s`:t}if(n)for(let t=0;t<n.length;t++){let r=n[t];typeof e[r]!=`string`&&(e[r]=`s`)}return e}let c={},l=new Set,u,d=s&&!o?new Set(I().map(e=>e.key)):void 0,f=(e,n,a)=>{if(l.has(e))return;l.add(e);let s=i.get(e),f=a?n:s?.meta()??n,p=(o?E(e,o):!d||d.has(e)||!s?.el.isConnected&&N(e,f))?``:`-`;f.index!==void 0&&(p+=u??=L().length),t&&(p+=t(e,f.value)),(p||j.size&&j.delete(e)&&typeof r?.[e]!=`string`)&&(c[e]=p)};for(let[e,t]of k)f(e,t,!0);for(let[e,t]of a)f(e,t,!1);let p=b()?.flat;if(p)for(let e=0;e<p.length;e++){let t=p[e];f(t.key,t,!1)}let m=x()?.flat;if(m)for(let e=0;e<m.length;e++){let t=m[e];f(t.key,t,!1)}return c},listingInputs:()=>[e.items()?s.size:p,e.items()?0:f,e.query(),e.filter(),e.items(),e.emptyItems?.(),e.showEmpty?.(),e.rank?.(),e.maxVisible?.()],selectable(e){let t=[];for(let n of L())n.pinned||n.disabled||(e===void 0||(i.get(n.key)?.meta().group??n.group)===e)&&t.push(n.key);return t},count(){let e=0;for(let t of L())t.pinned||e++;return e},groupMatches(t){return b()||!e.query().trim()?!0:i.list().some(e=>e.meta().group===t&&N(e.key,e.meta()))},element:e=>i.get(e)?.el,labelsVersion:()=>f,remember(e,t,n,r){let i=a.get(e),o=i?.keywords,s=i?.label===t&&(!r||o?.length===r.length&&r.every((e,t)=>e===o[t]));i&&s?i.value!==n&&a.set(e,{...i,value:n}):(a.set(e,{...i,label:t,value:n,...r&&{keywords:r}}),f++)}}}var C9=Object.freeze({}),w9=(e,t)=>e.entries().find(n=>n.key===t&&!n.pinned&&!e.disabled(n));function T9(e,t,n){return t===n||t!==null&&!w9(e,t)?!1:(e.highlight(t),!0)}function E9(e,t){let n=e.find(t);return n&&!n.pinned?n.value??null:null}function eS(e,t,n){let r=E7(e);return n===`startsWith`?r.startsWith(t,e9(r)):r.includes(t)}function tS(e,t,n){if(eS(e.label,t,n))return!0;let r=e.keywords;if(r){for(let e=0;e<r.length;e++)if(eS(r[e],t,n))return!0}return!1}function nS(e,t,n){if(n===!1||n===void 0||!t.trim())return 1;if(typeof n==`function`){let r=n(e,t);return typeof r==`number`?Math.max(0,r):+!!r}let r=E7(t.trim());return!r||tS(e,r,n)?1:0}var rS=(e,t)=>t.score-e.score;function iS(e,t,n,r){let i=typeof r==`function`?``:E7(n),a=e=>{if(typeof r==`function`){let n=r(m9(e),t);return typeof n==`number`?Math.max(0,n):+!!n}return i?(typeof e==`string`?eS(e,i,r):tS(e,i,r))?1:0:1},o=[],s=!0,c=1/0,l,u=(e,t)=>{t>c&&(s=!1),c=t,o.push({entry:e,score:t,separator:o.length?l:void 0}),l=void 0};for(let t=0;t<e.length;t++){let n=e[t];if(g9(n)){l=n;continue}if(h9(n)){let e=[],t=!0,r=1/0;for(let i=0;i<n.items.length;i++){let o=n.items[i],s=a(o);s>0&&(s>r&&(t=!1),r=s,e.push({entry:o,score:s}))}if(!e.length)continue;t||e.sort(rS);let i=[];for(let t=0;t<e.length;t++)i.push(e[t].entry);u({...n,items:i},e[0].score);continue}let r=a(n);r>0&&u(n,r)}if(!s){o.sort(rS);let e=[];for(let t=0;t<o.length;t++)e.push(o[t].entry);return e}let d=[];for(let e=0;e<o.length;e++){let t=o[e];t.separator&&d.push(t.separator),d.push(t.entry)}return d}var aS={data:function(e,t,n,{rank:r=!1}={}){if(n===!1||n===void 0)return e;let i=t.trim();if(!i)return e;if(r)return iS(e,t,i,n);let a=typeof n==`function`?``:E7(i);if(typeof n!=`function`&&!a)return e;let o=e=>{if(typeof n==`function`){let r=n(m9(e),t);return typeof r==`number`?r>0:!!r}return typeof e==`string`?eS(e,a,n):tS(e,a,n)},s=[],c,l=e=>{c&&s.length&&s.push(c),c=void 0,s.push(e)};for(let t=0;t<e.length;t++){let n=e[t];if(g9(n))c=n;else if(h9(n)){let e=[];for(let t=0;t<n.items.length;t++){let r=n.items[t];o(r)&&e.push(r)}e.length&&l({...n,items:e})}else o(n)&&l(n)}return s},matches:function(e,t,n){return nS(e,t,n)>0}};function oS(e){return S9(e,aS)}function sS(e,t){return n=>{if(n!==null)return n===`false`?!1:e.includes(n)?n:t}}var cS=`\0select-all`,lS=e=>e===void 0?cS:`${cS}:${e}`,uS=e=>e.startsWith(cS);function dS(e,t){return t.startsWith(`\0`)?`${e}-${t.slice(1).replace(/[^\w-]/g,`-`)}`:`${e}-option-${o(t)}`}ts();var fS={};function pS(e,t,n){let r;j({store:e},[`listing`],e=>{let i=[...t.listingInputs(),...n?.inputs()??[]];if(!r||!mo(i,r.inputs)){let a=t.listing(n?.entry,n?.selectedKeys?.(),e.listing);r={inputs:i,listing:mS(e.listing,a)?e.listing:a}}return{listing:r.listing}},{live:!1})}function mS(e,t){for(let n in e)if(e[n]!==t[n])return!1;for(let n in t)if(typeof e[n]!=`string`)return!1;return!0}ts();var hS=new Map;function gS(e,{maxLabels:t,getMoreLabel:n}={},r=`en-US`){if(t===void 0)return e.join(`, `);let i=e.length>t?[...e.slice(0,t),(n??(e=>`${e} more`))(e.length-t)]:e;if(typeof Intl.ListFormat!=`function`)return i.join(`, `);let a=n?r:`en-US`,o=hS.get(a);return o||hS.set(a,o=new Intl.ListFormat(a,{type:`conjunction`})),o.format(i)}function _S(e){return Array.isArray(e)?e:e==null?[]:[e]}var vS=(e,t)=>Array.isArray(t)?mo(e.values,t):e.value===t;function yS(e){let{store:t,options:n,listbox:r,toKey:i,onDestroy:a}=e,o,s=!1,c=!1,l=[],u=0,d,f,p=!1,m=!1,h=t.get().value,g,_=e=>y(e).keys.join(`
`),v=t.subscribe(()=>{let{value:e}=t.get();if(e===h)return;let n=g??=_(h);g=_(e),h=e,!p&&g!==n&&(m=!0,v())});a(b),a(v),A({store:t},[`value`,`initial`],(e,t,n)=>{if(e.multiple===void 0||e.multiple===t.multiple)return;let r=t=>e.multiple?_S(t):Array.isArray(t)?t[0]??null:t;return{initial:r(t.initial),...n.value===void 0&&{value:r(t.value)}}});function y(e){let t=n(),{itemToValue:r}=t,a=d?.value===e?d:void 0,s=o?.restoring===a?o:void 0;if(s&&s.value===e&&s.options===t)return s;if(s&&s.itemToValue===r&&vS(s,e))return s.value=e,s.options=t,s;let c=[..._S(e)],l=c.map((e,t)=>a?.keys.get(t)??i(e));return o={value:e,options:t,itemToValue:r,values:c,keys:l,set:new Set(l),restoring:a}}function b(){f?.(),f=d=void 0}function x(){let e=d;if(!e)return;if(t.get().value!==e.value)return b();let n=[..._S(e.value)],i=new Map(e.keys);for(let[t,a]of e.keys){let e=r.valueOf(a);e!==void 0&&(n[t]=e,i.delete(t))}if(i.size===e.keys.size)return;let a=Array.isArray(e.value)?n:n[0];i.size?d={value:a,keys:i}:b(),p=!0;try{t.set({value:a})}finally{p=!1}}let S=()=>y(t.get().value).values,C=()=>y(t.get().value).keys;function w(e,r){let i=n().isItemEqualToValue;return i&&r!==void 0?S().some(e=>i(r,e)):y(t.get().value).set.has(e)}function T(e){let t=n().itemToLabel;if(t)return t(e);let a=r.labelOf(i(e));return a===void 0?typeof e==`string`?e:i(e):a}function E(){s||(s=!0,queueMicrotask(()=>{s=!1,t.set({labels:r.labelsVersion()+u})}))}function D(){let e=S().map(T);return(e.length!==l.length||e.some((e,t)=>e!==l[t]))&&(l=e),l}let O=()=>C().filter(e=>r.labelOf(e)===void 0);return{values:S,keys:C,keysOf:e=>y(e).keys,isSelected:w,isChanged:()=>m,labelOf:T,labels:D,relabel:function(){if(!n().itemToLabel)return;let e=l;queueMicrotask(()=>{D()!==e&&(u++,t.set({labels:r.labelsVersion()+u}))})},queueLabels:E,learn(e){if(n().itemToLabel)return!1;let t=new Set(C().filter(e=>!r.element(e)));if(!t.size)return!1;let a=r.labelsVersion();for(let{value:n,label:a}of e(t))r.remember(i(n),a,n);let o=r.labelsVersion()!==a;return o&&c&&E(),c=!0,o},needsItems:e=>O().length>0||e&&C().length>0,toggled(e,t){return w(e,t)?S().filter(t=>i(t)!==e):[...S(),t]},without:e=>S().filter(t=>i(t)!==e),empty:()=>t.get().multiple?[]:null,restore(e,n){b();let i=[];try{let t=JSON.parse(e);Array.isArray(t)&&(i=t)}catch{}let{multiple:a}=t.get();a||(i=i.slice(0,1));let o=new Map,s=i.map((e,t)=>{let n=r.valueOf(e);return n===void 0&&o.set(t,e),n??e}),c=a?s:s[0]??null;if(!o.size)return n(c);let l={value:c,keys:o};if(d=l,n(c),d!==l)return;let u=t.get().value;if(!mo(u,c))return b();d={value:u,keys:o},f=t.subscribe(x)},stopRestoring:b,isFilling:()=>p}}hf();var bS=[],xS=[`ArrowDown`,`ArrowUp`,`PageDown`,`PageUp`,`ctrl+n`,`ctrl+p`],SS=e=>Q(e)||e.readOnly,CS=e=>({"data-disabled":Q(e)?``:void 0,"data-readonly":e.readOnly?``:void 0,"data-required":e.required?``:void 0});function wS(e,t,n){let r=e.ownerDocument.createDocumentFragment(),i=()=>{t()&&r.childNodes.length?e.append(r):!t()&&e.childNodes.length&&r.append(...Array.from(e.childNodes))};i();let a=n(i);return()=>{a(),r.childNodes.length&&e.append(r)}}function TS(e,t){return e===void 0?{}:{"aria-posinset":String(e+1),"aria-setsize":String(t.entries().length)}}function ES(e,{api:t,key:n,props:r}){return t.internal.listbox.register(n,e,()=>{let e=t.internal.itemProps(n)??r;return{value:e.value,label:e.label,keywords:e.keywords,disabled:e.disabled,group:e.group,index:e.index}})}function eC(e,{api:t,key:n,props:r}){let i=ES(e,{api:t,key:n,props:r});return t.internal.selection.isSelected(n,r.value)&&t.internal.selection.queueLabels(),i}function tC(){return{props:{id:`id`},role:`group`,attrs:(e,{id:t,key:n,api:r})=>({"aria-labelledby":nC(e,t,n),hidden:r.internal.listbox.groupMatches(n)?void 0:``})}}var nC=(e,t,n)=>e.groupLabels.includes(n)?`${t}-group-${o(n)}`:void 0;function rC(){return{role:`none`,attrs:(e,{api:t})=>({"aria-hidden":`true`,hidden:t.internal.filterQuery()&&!e.items?``:void 0})}}function iC(){let e=(e,t)=>t.internal.isEmpty(e);return{props:{stash:`boolean`},state:(t,{api:n})=>({loading:t.status===`loading`,empty:e(t,n),query:t.query}),role:`status`,attrs:(t,{api:n})=>({"aria-live":`polite`,"aria-atomic":`true`,"data-empty":e(t,n)?``:void 0,"data-loading":t.status===`loading`?``:void 0}),bind(t,{api:n,store:r,props:i}){if(i.stash)return wS(t,()=>e(r.get(),n),r.subscribe)}}}function aC(){return{state:(e,{api:t})=>({status:e.status,loading:e.status===`loading`,count:t.internal.itemCount()}),role:`status`,attrs:e=>({"aria-live":`polite`,"aria-atomic":`true`,"data-loading":e.status===`loading`?``:void 0})}}function oC({focusOnSelfClick:e}){return{attrs:e=>({...CS(e),...r(e.open)}),bind:(t,n)=>sC(t,n,{focusOnSelfClick:e})}}function sC(e,{api:t,store:n},{focusOnSelfClick:r}){let{selection:i}=t.internal,a=e7(e,{value:()=>{let e=i.keys();return n.get().multiple?e:e[0]??null},name:()=>n.get().name,state:()=>JSON.stringify(i.keys()),restore:t.internal.restore,valueMissing:()=>n.get().required&&i.keys().length===0,message:()=>a5(`select`),anchor:t.internal.controlElement,focus:t.focus,reset:t.internal.reset,disabled:t.internal.setFormDisabled,subscribe:n.subscribe}),o=()=>{};queueMicrotask(()=>{let n=t.internal.controlElement();n&&(o=i7(e,n))});let s=n=>{n.target===e&&t.focus()};return r&&e.addEventListener(`click`,s),()=>{a(),o(),e.removeEventListener(`click`,s)}}function cC(e){return{attrs:(t,{id:n,api:r})=>{let i=r.internal.selection.keysOf(t.value);return{id:`${n}-${e}`,name:t.multiple?void 0:t.name,value:t.multiple?i.join(`,`):i[0]??``,form:t.form,autocomplete:t.autoComplete,required:t.required?``:void 0,disabled:t.disabled?``:void 0,"aria-hidden":`true`,tabindex:`-1`,style:v5}},bind:(e,{api:t,store:n})=>E5(e,{value:()=>{let e=t.internal.selection.keys();return n.get().multiple?e.join(`,`):e[0]??``},subscribe:n.subscribe,focus:t.focus,autofill:t.internal.autofill,reset:t.internal.reset,disabled:t.internal.setFormDisabled})}}function lC(){return{props:{value:`string`},attrs:(e,{props:t})=>({type:`hidden`,name:e.name,value:t.value,form:e.form,disabled:Q(e)?``:void 0})}}function uC(){return{props:{item:{kind:`string`,from:`item.value`,required:!0},keepMounted:`boolean`,id:`id`},present:(e,{props:t,api:n})=>!!t.keepMounted||n.internal.selection.isSelected(t.item),state:(e,{props:t,api:n})=>({selected:n.internal.selection.isSelected(t.item)}),attrs:(e,{props:t,api:n})=>({"aria-hidden":`true`,"data-selected":n.internal.selection.isSelected(t.item)?``:void 0}),bind:(e,{api:t,props:n})=>t.internal.selection.isSelected(n.item)&&t.internal.selection.isChanged()?vd(e):void 0}}function dC(){return{props:{id:{kind:`string`,from:`group.id`,required:!0},group:{kind:`string`,from:`group.id`,required:!0}},attrs:(e,{id:t,props:n})=>({id:`${t}-group-${o(n.group)}`}),bind:(e,{store:t,props:n})=>wb(t,`groupLabels`,n.group)}}function fC(){return{present:e=>e.presentation!==`sheet`,state:e=>({open:e.open}),attrs:e=>({"aria-hidden":`true`,...r(e.open)}),bind(e,{api:t}){t.internal.popup.checkPlacement()}}}ii();function pC(e){return e.type===`removed`?`${e.label} removed`:e.loading?`Loading`:e.count?e.count===1?`1 result`:`${e.count} results`:`No results`}function mC(e){return e===`contains`||e===`startsWith`||e===`fuzzy`?e:void 0}var hC=e=>({segments:[{text:e,match:!1}],matched:!1});function gC(){let e=new WeakMap,t=(t,n,r)=>{let{matchQuery:i,matchMode:a}=t.internal,o=a()?i():``,s=e.get(t);s||e.set(t,s=new Map);let c=s.get(n);if(c&&c.text===r&&c.query===o)return c.state;let l=o.trim()?r9(r,o,a()):[],u=l.length?{segments:o9(r,l),matched:!0}:c&&!c.state.matched&&c.text===r?c.state:hC(r);return s.set(n,{text:r,query:o,state:u}),u};return{props:{text:`string`,write:`boolean`,id:`id`},state:(e,{api:n,key:r,props:i})=>t(n,r,i.text),attrs:(e,{api:n,key:r,props:i})=>({"data-matched":t(n,r,i.text).matched?``:void 0}),bind(e,{api:n,key:r,props:i,store:a}){if(!i.write)return;let o,s=()=>{let a=t(n,r,i.text);a!==o&&(o=a,e.replaceChildren(...a.segments.map(({text:t,match:n})=>{if(!n)return t;let r=e.ownerDocument.createElement(`mark`);return r.textContent=t,r})))};s();let c=a.subscribe(s);return()=>{c(),e.textContent=i.text}}}}var _C=e=>!!e&&ri(e)&&ta(e)===`virtual`,vC=500;function yC({store:e,query:t,count:n,loading:r,shown:i,silent:a,empty:o,announcement:s,onDestroy:c}){let l,u=t(),d=r(),f=!1,p=()=>{if(l=void 0,!i()||a()||!t().trim())return;let e={type:`results`,count:n(),query:t(),loading:r()};if(!e.count&&!e.loading&&o()){f=!1;return}let c=(s()??pC)(e);c&&t6(c),f=e.loading};e.subscribe(()=>{let e=t(),n=r(),i=e!==u,a=d&&!n&&f;u=e,d=n,(i||a)&&(clearTimeout(l),l=setTimeout(p,vC))}),c(()=>clearTimeout(l))}function bC({count:e,query:t,status:n,onLoadMore:r}){let i=-1,a=``;function o(){let o=r(),s=n();o&&s!==`loading`&&(e()!==i||t()!==a||s===`error`)&&(i=e(),a=t(),o())}return{reached:o,bind:function(e){let t=e=>{let t=e.target;t instanceof HTMLElement&&t.scrollTop+t.clientHeight>=t.scrollHeight-40&&o()};return e.addEventListener(`scroll`,t,{capture:!0,passive:!0}),()=>e.removeEventListener(`scroll`,t,{capture:!0})}}}io();function xC(e,t=e.query??e.defaultQuery??``){let n=()=>e.multiple?[]:null,r=e.value===void 0?e.defaultValue??n():e.value;return{open:e.defaultOpen??!1,mounted:e.open??e.defaultOpen??!1,payload:void 0,titled:!1,described:!1,modal:!1,value:r,initial:e.defaultValue??n(),highlighted:null,trigger:null,prepared:!1,listed:!1,multiple:!!e.multiple,disabled:!!e.disabled,readOnly:!!e.readOnly,required:!!e.required,name:e.name,form:e.form,formDisabled:!1,items:e.items,labels:0,icons:0,pageLocale:null,query:t,composingFrom:null,focusInList:!1,status:e.status??`idle`,mounts:0,settled:!1,presentation:`popover`,groupLabels:[],listing:fS}}function SC(e){return{multiple:!!e.multiple,disabled:!!e.disabled,readOnly:!!e.readOnly,required:!!e.required,name:e.name,form:e.form,items:e.items,status:e.status??`idle`,...e.defaultValue===void 0?{}:{initial:e.defaultValue},...e.open===void 0?{}:{open:e.open},...e.value===void 0?{}:{value:e.value},...e.query===void 0?{}:{query:e.query}}}function CC(e,t){let{id:n,store:r,options:i,element:a}=e,o=x6(e),s=e=>ha(e,i().itemToValue),c=bC({count:()=>u.count(),query:t.query,status:()=>r.get().status,onLoadMore:()=>i().onLoadMore}),l=!1,u=oS({store:r,onDestroy:e.onDestroy,focus:t.focus,items:()=>r.get().items,emptyItems:()=>i().emptyItems,showEmpty:t.showEmpty,toKey:s,filter:t.filter,rank:()=>typeof i().filter==`function`,query:t.query,loop:()=>i().loop??!0,skipDisabled:!0,active:()=>r.get().open,blocked:t.blocked?e=>t.blocked(e,d):void 0,onHighlight:(e,n,r)=>i().onHighlight?.(e===null||uS(e)||t.skip?.(e)?null:u.valueOf(e)??null,{index:n,event:r}),onLastReached:c.reached,container:t.container??(()=>a(`list`)??t.contentElement()),scrollRoot:t.contentElement,onRegister(){l||(l=!0,eo(()=>{l=!1,r.set({mounts:r.get().mounts+1})}))}}),d=yS({store:r,options:i,listbox:u,toKey:s,onDestroy:e.onDestroy});e.onOptions(d.relabel);let f=()=>{let e=a(`root`);return r5(e)?e:a(`form-input`)};function p(e,{reason:t=`imperative`,event:n}={}){let i=r.get();if(t!==`reset`&&(Q(i)||i.readOnly))return!1;d.stopRestoring();let a=o(`value`,e,{reason:t,event:n});return a&&t!==`reset`&&t!==`restore`&&g5(f()),a}let m=()=>e.props(`value-icon`)!==void 0,h=()=>r.get().items||i().itemToLabel?m()&&d.keys().length>0:d.needsItems(m());return{change:o,toKey:s,loadMore:c,listbox:u,selection:d,formElement:f,setValue:p,hasValueIcon:m,needsList:h,internal:{options:i,listbox:u,selection:d,store:r,changeValue:p,hasValueIcon:m,needsList:h,loadMore:c,matchMode:()=>mC(i().filter??`contains`),isEmpty:e=>(!!e.items||e.settled)&&u.count()===0,itemCount:()=>u.count(),activeDescendant(e){let{highlighted:t}=e;if(e.open&&!e.focusInList&&t!==null&&u.element(t)?.isConnected)return dS(n,t)},formElement:f,keyOf:s,isSelected:d.isSelected,labels:d.labels,queueLabels:d.queueLabels,serialized:d.keys,arrowElement:()=>a(`arrow`),adoptValue:e=>r.set({value:e}),setFormDisabled(e){r.set({formDisabled:e})},restore(e){d.restore(e,e=>o(`value`,e,{reason:`restore`}))}}}}function wC(e,t,n,r){let i=e.element(t);if(i?.matches(`a[href]`))return i.click();n(t,r)}var TC=new WeakSet;function EC(e,{apple:t}){let{key:n}=e;if(n===`ArrowDown`)return e.metaKey?`last`:1;if(n===`ArrowUp`)return e.metaKey?`first`:-1;if(n===`PageDown`)return 10;if(n===`PageUp`)return-10;let r=t&&e.ctrlKey&&!e.metaKey&&!e.altKey&&!e.shiftKey;if(r&&n===`n`)return 1;if(r&&n===`p`)return-1}function ew(e,{listbox:t,highlighted:n,choose:r,focusInput:i}){let a=e.key===`Home`?`first`:e.key===`End`?`last`:EC(e,{apple:fe()});if(a!==void 0)return e.preventDefault(),t.move(a,e);if(e.key===`Enter`||e.key===` `){if(e.preventDefault(),n===null)return;let i=t.element(n);return e.key===`Enter`&&i?.matches(`a[href]`)?i.click():r(n,e)}c9(e)&&i()}G(),z();function tw({store:e,listbox:t,selection:n,show:r,hide:i,choose:a,create:o,remove:s,itemLabelled:c,commitCustom:l,hasCreate:u,allowCustomValue:d,chips:f,inputElement:p,focusInput:m,highlightOnOpen:h}){function g(e,n,i){if(i)return e.preventDefault(),t.move(n,e);(n===1||n===-1)&&(e.preventDefault(),h(n===-1?`last`:`first`),r({event:e,by:`keyboard`}))}function _(n){let{highlighted:r,query:s,multiple:f,open:p}=e.get();if(n.preventDefault(),p&&r!==null)return wC(t,r,a,n);let m=s.trim(),h=m?c(m,t.entries()):void 0;if(h)return a(h.key,n);if(u())return o(n);d()&&l(`input-change`,n)&&!f&&i({reason:`item-press`,event:n})}function v(e,t){if(e.key===`ArrowLeft`===H(t)||t.selectionStart!==0||t.selectionEnd!==0)return;let n=f().at(-1);n&&(e.preventDefault(),n.focus())}return{onInputKeyDown:function(t){let{open:a}=e.get(),o=t.target;if(t.altKey&&t.key===`ArrowDown`&&!a){t.preventDefault(),r({event:t,by:`keyboard`});return}if(t.altKey&&t.key===`ArrowUp`){t.preventDefault(),i({reason:`escape-key`,event:t});return}let c=EC(t,{apple:fe()});if(c!==void 0)return g(t,c,a);switch(t.key){case`Enter`:{let{multiple:n,query:r}=e.get(),i=n&&d()&&!!r.trim();(a||i&&!I(t))&&_(t);return}case`Tab`:a&&i({reason:`focus-out`,event:t});return;case`Backspace`:e.get().multiple&&o.value===``&&o.selectionStart===0&&n.values().length&&(t.preventDefault(),s(n.values().at(-1),t));return;case`ArrowLeft`:case`ArrowRight`:return v(t,o)}},onListKeyDown:function(n){e.get().focusInList&&n.target!==p()&&ew(n,{listbox:t,highlighted:e.get().highlighted,choose:a,focusInput:m})}}}function nw(e,t){let n=e.getAttribute(`aria-labelledby`);if(n&&n!==`${t}-label`)return{labelledBy:n};let r=fg(e).map(e=>e.id).filter(Boolean);if(r.length)return{labelledBy:r.join(` `)};let i=e.getAttribute(`aria-label`);return i?{label:i}:null}function rw(e,t,n){let r=()=>Cb(t,r=>{let i=nw(e,n);JSON.stringify(i)!==JSON.stringify(t.get().fieldName)&&(r.fieldName=i)});r();let i=typeof MutationObserver>`u`?void 0:new MutationObserver(r);return i?.observe(e,{attributeFilter:[`aria-labelledby`,`aria-label`]}),()=>i?.disconnect()}function iw(e,t){let n=e.labeled?null:e.fieldName;return{"aria-labelledby":e.labeled?`${t}-label`:n&&`label`in n?void 0:n?.labelledBy??`${t}-input`,"aria-label":n&&`label`in n?n.label:void 0}}s(),or();var aw=new WeakMap;function ow(e,t){let n=aw.get(e);return n||aw.set(e,n={}),n[t]=(n[t]??0)+1,n[t]===1&&e.setAttribute(t,``),()=>{n[t]--,n[t]===0&&e.removeAttribute(t)}}var sw=`@layer ui-sdk{:where([data-mirror][aria-hidden]){display:inline-block}:where([data-mirror][aria-hidden]:dir(rtl)){scale:-1 1}}`;function cw(e){yn(e,`ui-sdk-mirror`,sw)}function lw(e,t,n,r){let i,a,o,s=!0,c=()=>{let n=e.parentElement?.closest(t.item);if(!n)return!1;if(i||(i=ow(n,`data-has-icon`),r(n)),!t.list)return!0;let o=n.parentElement?.closest(t.list);return o&&(a=ow(o,`data-has-icons`)),!!o},l=()=>{c()&&(o?.(),o=void 0)};return c()||queueMicrotask(()=>{s&&!c()&&(o=n(l))}),()=>{s=!1,o?.(),i?.(),a?.()}}function uw(e){return{props:{mirror:`boolean`,id:`id`,item:{kind:`string`,from:`item.value`}},state:(e,{props:t})=>({mirror:!!t.mirror}),attrs:(e,{props:t})=>({"aria-hidden":`true`,"data-mirror":t.mirror?``:void 0}),bind(t,{api:n,props:r,id:i,store:a}){cw(t.ownerDocument);let o=e=>!1,s=e.subscribe?.(n),c=lw(t,e,e=>{let t=[a.subscribe(e),s?.(e)];return()=>t.forEach(e=>e?.())},o),l=e.register?.(t,{api:n,props:r});return()=>{c(),l?.()}}}}function dw(e){let t=new Map,n=!1,r=()=>{n||(n=!0,queueMicrotask(()=>{n=!1,e.set({icons:e.get().icons+1})}))};return{get:e=>t.get(e),register(e,n,i){return t.set(e,n),r(),()=>{t.get(e)===n&&i&&t.set(e,i(n))}}}}function fw(e){return{slots:{"item-icon":uw(e),"value-icon":vw()},extend(e){e.internal.hooks.icons=dw(e.internal.store)}}}var pw=e=>e.cloneNode(!0),mw={item:`[role="option"]`,list:`[role="listbox"]`};function hw(e,{api:t,props:n}){return n.item===void 0?()=>{}:t.internal.icons.register(n.item,e,pw)}function gw(e){let t=e.internal.selection.keys();return t.length===1?e.internal.icons.get(t[0]):void 0}function _w(e,t){t.replaceChildren(...Array.from(e?.childNodes??[],e=>e.cloneNode(!0))),t.toggleAttribute(`data-mirror`,!!e?.hasAttribute(`data-mirror`))}function vw(){return{present:(e,{api:t})=>gw(t)!==void 0,attrs:()=>({"aria-hidden":`true`}),bind(e,{api:t,store:n}){let r,i,a=()=>{let n=gw(t);if(n===r)return;r=n,_w(n,e),i?.disconnect();let o=n?.isConnected?n.ownerDocument.defaultView:null;n&&o?.MutationObserver&&(i??=new o.MutationObserver(()=>{gw(t)===r?_w(r,e):a()})).observe(n,{childList:!0,subtree:!0,characterData:!0,attributes:!0})};a();let o=n.subscribe(a);return()=>{o(),i?.disconnect()}}}}Ea(),z(),G();var yw=/[\u1100-\u11ff\u3130-\u318f\uac00-\ud7af]/;function bw(e,t,n){let r=!!t&&I(t)&&!V()&&!yw.test(t.data??``),i=e.get().composingFrom!==null;return r&&!i?e.set({composingFrom:n()}):!r&&i&&e.set({composingFrom:null}),r}function xw(e,t,n,r,i){if(t.get().composingFrom===null)return;t.set({composingFrom:null});let a=ya({reason:`input-change`,event:i,composing:!1},y6(`input-change`,i));v6(e,n,r,a);let o=e.options()[h6(n,`Change`)];typeof o==`function`&&o(r,a),ru.change?.(e.id,n,r,a,r)}z();var Sw=`input, textarea, select, [contenteditable]:not([contenteditable="false"])`,Cw=1e3;function ww(e,{el:t}){let n=e.target.closest(Sw);(!n||n.contains(t??null))&&e.preventDefault()}var Tw={pointerdown:ww,mousedown:ww};function Ew(){let e,t;function n(){e?.(),e=void 0,t=void 0}function r(){let e=t;n(),e&&setTimeout(e)}return{start(t){if(t.pointerType!==`touch`)return;let n=t.target.ownerDocument,i=[`click`,`pointercancel`,`pointerdown`].map(e=>P(n,e,r,{capture:!0}));e=()=>i.forEach(e=>e())},hold(n){if(!e)return!1;t=n;let i=setTimeout(r,Cw),a=e;return e=()=>{a(),clearTimeout(i)},!0},cancel:n}}a6(),Ea();var eT=`\0create`,tT=[`input`,`chips`,`trigger`,`clear`,`label`];function nT(e,t,n){let r=_S(t)[0];if(r===void 0||e.multiple)return``;let i=t=>ha(t,e.itemToValue),a=i(r);return e.itemToLabel?.(r)??(e.items&&v9(e.items,i).find(e=>e.key===a)?.label)??n?.(a)??(typeof r==`string`?r:a)}function rT(e,t){let n=(t??pC)({type:`removed`,label:e});n&&t6(n)}var iT=function(e){let{id:t,store:n,options:r,element:i}=e;ep(e,[`highlighted`,`focusInList`],e=>e?void 0:{highlighted:null,focusInList:!1}),A(e,[`query`],(e,t,n)=>{if(t.dirty||n.multiple||n.query!==void 0||a)return;if(`value`in e&&e.value!==t.value){let r=nT(n,e.value,E.labelOf);return r===t.query?void 0:(l={from:t.query,to:r},{query:r})}if(e.items===t.items)return;let r=_S(t.value)[0];if(r===void 0)return;let i=nT(n,r,E.labelOf);if(i!==t.query&&(t.query===ha(r,n.itemToValue)||t.query===nT({...n,items:t.items},r,E.labelOf)))return{query:i}});let a=!1,o=null,s=null,c=!1,l=null,u=0,d=null,f=()=>i(`input`),p=()=>i(`chips`)??i(`input`),m=()=>I.element()??i(`content`),h=Ew();e.onDestroy(h.cancel);let g=()=>{let e=n.get();return!Q(e)&&!e.readOnly},_=!1,v=()=>{let{query:e,dirty:t,multiple:r,composingFrom:i}=n.get();return{query:i??(r||t?e:``),empty:i===null?!e.trim():_}},y=null,b=null,x=()=>{let{open:e,mounted:t}=n.get();return e||!t?(y=null,v()):y??=b??v()},S=()=>x().query,C=CC(e,{focus:()=>n.get().focusInList?`real`:`virtual`,showEmpty:()=>x().empty,filter:()=>r().filter??`contains`,query:S,contentElement:m,blocked:(e,t)=>{let{multiple:r,maxSelected:i}=n.get();return!e.pinned&&r&&i!==void 0&&t.values().length>=i&&!t.isSelected(e.key,e.value)},skip:e=>e.startsWith(`\0`)}),{change:w,toKey:T,listbox:E,selection:D,setValue:O,needsList:k}=C,j=()=>{let{multiple:e,maxSelected:t}=n.get();return e&&t!==void 0&&D.values().length>=t};pS(n,E,{entry:(e,t)=>D.isSelected(e,t)?`s`:j()?`f`:``,selectedKeys:()=>r().isItemEqualToValue||j()?void 0:D.keys(),inputs:()=>[n.get().value,n.get().multiple,n.get().maxSelected]});let M={};function N(t){return tT.some(n=>tm(e,n).some(({el:e})=>e.contains(t)))}let P=T6(e,{preset:C3,rules:()=>({trigger:p,returnFocus:!1,contains:e=>N(e),onOpenChange(e,t){e||(u++,o=s=null,n.set({highlighted:null,focusInList:!1}),t&&W(t.reason))},modalityKeys:()=>[f()],open({event:e,by:t},r){if(!g())return;let i=t===`touch`&&L.resolve()!==`sheet`?`pointer`:t??`imperative`;n.set({focusInList:_C(e)&&e?.target!==f()}),r(i)},close(e,t){let r=n.get().focusInList&&!!m()?.contains(document.activeElement);t();let i=f();r&&i&&!n.get().open&&ra(i)}})}),{control:F,popup:I}=P.internal,L=P.internal.presentation,{show:R,hide:ee}=F;function z(e,{reason:t=`imperative`,event:r,dirty:i=!1,composing:a=!1}={}){return n.set({dirty:i}),w(`query`,e,{reason:t,event:r,composing:a})}function B({from:n,to:i}){let a=ya({reason:`imperative`,composing:!1},y6(`imperative`));v6(e,`query`,i,a),r().onQueryChange?.(i,a),ru.change?.(t,`query`,i,a,n)}function V(e,t,n){a=!0;try{return O(e,{reason:t,event:n})}finally{a=!1}}function H(){let e=D.values()[0];return e===void 0?``:D.labelOf(e)}function U(e,t){let i=n.get().query.trim();return i?(E.remember(T(i),i,i),n.get().multiple?(!D.isSelected(T(i),i)&&!j()&&O([...D.values(),i],{reason:`input-change`,event:t}),r().keepQuery||z(``,{reason:e,event:t}),!0):(V(i,`input-change`,t)?n.set({dirty:!1}):z(H(),{reason:e,event:t}),!0)):!1}function W(e){let t=d;d=null;let{dirty:i,multiple:a}=n.get();!a&&i&&r().allowCustomValue&&U(e)||(a?!r().keepQuery&&n.get().query&&z(``,{reason:e}):i&&(t&&e===`escape-key`&&!D.values().length&&V(t.value,`escape-key`),z(H(),{reason:e})))}function G(){let e=r().autoHighlight,t=E.entries().filter(e=>!uS(e.key)&&!e.disabled),n=t.filter(e=>!e.pinned);if(S())return e?(n[0]??t[0])?.key??null:void 0;if(e!==`always`&&e!==`selected`)return;let i=n.find(e=>D.isSelected(e.key,e.value));return e===`selected`?i?.key:(i??n[0])?.key??null}function te(e=!0){let t=n.get().highlighted,r=t!==null&&E.entries().some(e=>e.key===t),i=G(),a=i!==void 0&&(e||!r||t===s),o=a?i:r?t:null;c=!0;try{o!==t&&E.highlight(o)}finally{c=!1}a&&(s=i)}function K(e,t){if(e===`\0create`)return M.create?.(t);if(uS(e)){g()&&M.choose?.(e,t);return}let i=E.find(e),a=n.get();if(i&&!E.disabled(i)&&g()){if(E.remember(e,i.label,i.value),a.multiple){if(!O(D.toggled(e,i.value),{reason:`item-press`,event:t}))return;!r().keepQuery&&a.query?z(``,{reason:`item-press`,event:t}):n.set({dirty:!1})}else{b=v();try{z(V(i.value,`item-press`,t)?i.label:H(),{reason:`item-press`,event:t}),ee({reason:`item-press`,event:t})}finally{b=null}}}}function q(e,t){g()&&O(D.without(T(e)),{reason:`remove-press`,event:t})&&rT(D.labelOf(e),r().announcement)}function ne(e,t){let n=s9(e);return t.find(e=>!e.pinned&&s9(e.label)===n)}function re(e,t,a=!0){let s=n.get();if(!g())return;let c=f();n.get().composingFrom===null&&(_=!n.get().query.trim()),!z(e,{reason:`input-change`,event:t,dirty:!0,composing:bw(n,t,()=>v().query)})&&c&&c.value!==n.get().query&&(c.value=n.get().query);let l=D.values()[0],u=!!c&&!!m()?.contains(c)&&!i(`header`)?.contains(c);!s.multiple&&!u&&e===``&&l!==void 0&&O(null,{reason:`input-change`,event:t})&&(d={value:l}),a?n.get().open||(r().autoHighlight&&e&&(o=`first`),R({event:t,by:`keyboard`,reason:`input-change`})):W(`focus-out`),te()}let ie=tw({store:n,listbox:E,selection:D,show:R,hide:ee,choose:K,create:e=>M.create?.(e),remove:q,itemLabelled:ne,commitCustom:U,hasCreate:()=>tm(e,`create`).length>0,focusInput:()=>{n.set({focusInList:!1}),f()?.focus({preventScroll:!0})},allowCustomValue:()=>!!r().allowCustomValue,chips:()=>tm(e,`chip`).flatMap(({el:e})=>e.hidden?[]:[e]),inputElement:f,highlightOnOpen:e=>o=e});yC({store:n,query:S,count:()=>E.count(),loading:()=>n.get().status===`loading`,shown:()=>n.get().open,silent:()=>tm(e,`status`).length>0,empty:()=>tm(e,`empty`).length>0,announcement:()=>r().announcement,onDestroy:e.onDestroy});let ae={id:t,...P,getValue:()=>n.get().value,setValue:(e,{reason:t,event:n}={})=>O(e,{reason:t,event:n}),clear:({reason:e=`imperative`,event:t}={})=>{if(!g())return!1;let r=_S(n.get().value).length>0;if(r&&!O(D.empty(),{reason:e,event:t}))return!1;d=null;let i=z(``,{reason:e===`clear-press`?`clear-press`:`imperative`,event:t});return r||i},getQuery:()=>n.get().query,setQuery:(e,{reason:t=`imperative`,event:n}={})=>{let r=z(e,{reason:t,event:n,dirty:!0});return te(),r},getHighlighted:()=>E9(E,n.get().highlighted),highlight:e=>n.get().open&&T9(E,e===null?null:T(e),n.get().highlighted),focus:()=>f()?.focus(),internal:{...C.internal,context:e,allowCustomValue:()=>!!r().allowCustomValue,hooks:M,get icons(){return M.icons},presentation:L,contentElement:m,touchPress:h,prepare:()=>n.get().prepared||n.set({prepared:!0}),popup:I,show:R,hide:ee,choose:K,remove:q,setQuery:z,itemLabelled:ne,session:()=>u,highlightOnOpen:e=>o=e,create:e=>M.create?.(e),createShown:(e,t)=>M.createShown?.(e,t)??!1,maxReached:j,typed:re,onInput:e=>re(e.target.value,e),onCompositionEnd:t=>{let r=t.target.value;r===n.get().query?(xw(e,n,`query`,r,t),te()):re(r,t)},onInputKeyDown:ie.onInputKeyDown,onListKeyDown:ie.onListKeyDown,limit:()=>n.get().multiple?n.get().maxSelected:void 0,matchQuery:S,hover(e,t){t.pointerType!==`touch`&&n.get().open&&!E.isItemDisabled(e)&&n.get().highlighted!==e&&E.highlight(e,{event:t})},chipsElement:()=>i(`chips`),chipElements:()=>tm(e,`chip`).map(({el:e})=>e),visibleChips:()=>tm(e,`chip`).flatMap(({el:e})=>e.hidden?[]:[e]),setVisibleChips:e=>n.get().visibleChips!==e&&n.set({visibleChips:e}),ownsElement:N,inputElement:f,controlElement:f,anchorElement:p,filterQuery:S,labelOf:D.labelOf,learnLabels(e){D.learn(e)&&oe()},initialFocus(){let e=o;if(o=null,!n.get().focusInList){let t=r().autoHighlight;return t===`always`||t===`selected`&&G()!==void 0?te(!1):e===`first`&&r().autoHighlight&&S()?te():e&&E.move(e),n.get().presentation===`sheet`?f():void 0}let t=E.entries().filter(e=>!e.pinned&&!e.disabled),i=t.find(e=>D.isSelected(e.key,e.value))??t[0];return i?(E.highlight(i.key,{focus:!1}),E.element(i.key)??m()):m()},itemProps:t=>e.props(`item`,t),contentProps:e=>P.internal.contentProps(e),reset(){if(xx(r().value,r().defaultValue))return;let e=n.get().initial;O(e,{reason:`reset`});let t=_S(e)[0];z(n.get().multiple||t===void 0?``:D.labelOf(t),{reason:`reset`})}}};function oe(){let{value:e,multiple:t,dirty:i,query:a}=n.get(),o=_S(e)[0];if(t||i||o===void 0||r().query!==void 0)return;let s=D.labelOf(o);a===T(o)&&s!==a&&n.set({query:s})}let J=n.get().highlighted;n.subscribe(()=>{n.get().highlighted!==J&&(J=n.get().highlighted,c||(s=null))});let se=r().autoHighlight;e.onOptions(e=>{e.autoHighlight!==se&&(se=e.autoHighlight,queueMicrotask(()=>{n.get().open&&te(!1)}))});let Y={items:n.get().items,mounts:n.get().mounts,query:n.get().query};n.subscribe(()=>{let{items:e,mounts:t,query:r}=n.get();(e!==Y.items||t!==Y.mounts||r!==Y.query)&&(Y={items:e,mounts:t,query:r},queueMicrotask(()=>{n.get().open&&te(!1)}))});let ce=n.get().value,le=n.get().labels;return n.subscribe(()=>{let{value:e,multiple:t,dirty:i,labels:o}=n.get();if(o!==le&&(le=o,oe()),e===ce)return;ce=e,!n.get().prepared&&k()&&n.set({prepared:!0});let s=l;if(l=null,s&&n.get().query===s.to)return B(s);if(t||i||a)return;let c=_S(e)[0],u=c===void 0?``:D.labelOf(c);n.get().query!==u&&(D.isFilling()&&r().query===void 0?n.set({query:u,dirty:!1}):z(u,{reason:`imperative`}))}),ae},aT=new WeakSet,oT=new WeakMap,sT=new WeakMap;function cT(e){return aT.add(e),()=>aT.delete(e)}function lT(e){let t=e.closest(`[data-slot="field"]`);for(let n=e;n&&n!==t;n=n.parentElement){if(aT.has(n))return n;let t=oT.get(n);if(t&&![...t].some(t=>t(e)))return null}return t}function uT(e){queueMicrotask(()=>{let t=e.parentElement&&lT(e.parentElement);t&&sT.get(t)?.()})}function dT(e,t=()=>!1){let n=e=>t(e),r=oT.get(e)??new Set;return oT.set(e,r.add(n)),uT(e),()=>{r.delete(n),!r.size&&oT.get(e)===r&&oT.delete(e),uT(e)}}function fT(e,t){return sT.set(e,t),()=>{sT.get(e)===t&&sT.delete(e)}}io(),z(),nu();var pT=e=>({open:e.open,disabled:Q(e),readOnly:e.readOnly,required:e.required}),mT=(e,t)=>`${t}-${e.listed?`list`:`content`}`,hT={"aria-labelledby":void 0,"aria-label":void 0};function gT(e,t,n,r,i){let{aligned:a}=i,o=!0;eo(()=>o&&n.set({settled:!0}));let s=r.loadMore.bind(e),c=r.presentation.bind(e,{snapPoints:i.snapPoints,anchor:()=>i_(e,r.contentProps(t).anchor,()=>a?.()||i.anchor()),position:()=>{let e=r.contentProps(t);return a_(a?.()?{...e,side:`bottom`,align:`start`,sideOffset:0}:e,{align:`start`},r.arrowElement())},rendered:e=>uc(i.part,e),initialFocus:r.initialFocus,chosenFocus:r.chosenFocus});return()=>{o=!1,s(),c(),n.set({settled:!1})}}function _T(e,{api:t,store:n}){let{internal:r}=t,i=e=>!!e&&(r.ownsElement(e)||!!r.contentElement()?.contains(e)),a=()=>r.hide({reason:`focus-out`,event:e}),o=e.relatedTarget;if(n.get().open&&!i(o)){if(o)return a();n.get().presentation!==`sheet`&&document.hasFocus()&&(r.touchPress.hold(()=>{n.get().open&&!i(document.activeElement)&&a()})||a())}}function vT(){return{role:`listbox`,keys:{none:`The field's input handles them, or the content around the list once focus is in it.`},attrs:(e,{id:t})=>({id:`${t}-list`,"aria-multiselectable":e.multiple?`true`:void 0,...iw(e,t),"aria-busy":e.status===`loading`?`true`:void 0}),bind:(e,{store:t})=>Tb(t,`listed`)}}nu();var yT=(e,t)=>(e===`aria-labelledby`||e===`for`)&&ul(t);function bT(e){return{read:e,attach(e,t){let n=`live:${e.id}`,r=()=>TT(t,tc(e),n);r();let i=nc(e,r);return()=>{i(),TT(t,{},n)}}}}function xT(e){let t=new WeakMap;return{names:e,attach:(n,r)=>{let i=Cs(n),a=t.get(r);if(a){for(let[e,t]of a)i[e]===void 0&&r.getAttribute(e)===t&&r.removeAttribute(e);a.clear()}let o=n=>{for(let o=0;o<e.length;o++){let s=e[o],c=n[s];if(c===void 0){i[s]!==void 0&&r.getAttribute(s)===i[s]&&r.removeAttribute(s);continue}let l=r.getAttribute(s);if(s===`aria-labelledby`&&ul(c)){let e=r.getAttribute(`aria-label`);if(e?.trim()&&e!==n[`aria-label`]){l!==null&&l===i[s]&&r.removeAttribute(s);continue}}l!==c&&(cl.has(s)&&l!==null&&l!==i[s]||(r.setAttribute(s,c),a||t.set(r,a=new Map),a.set(s,c)))}i=n};return o(i),nc(n,()=>o(Cs(n)))}}}var ST=new WeakMap,CT=new WeakMap,wT;function TT(e,t,n=`render`){nE(e,t,n,!1)}function ET(e,t,n=[]){let r=ST.get(e)?.[t],i={};for(let e of n)i[e]=r?.get(e);nE(e,i,t,!0)}function eE(e,t){if(e!==wT){for(let n of Object.values(ST.get(e)??{}))n.delete(t);for(let n of Object.values(CT.get(e)??{}))n.delete(t)}}function tE(e,t){let n=e.getAttribute(t);if(n===null)return!1;for(let r of Object.values(ST.get(e)??{}))if(r.get(t)===n)return!1;return!0}function nE(e,t,n,r,i){let a=wT;wT=e;try{i&&!ST.get(e)?.[n]&&i(e,t,n,ST.get(e)),rE(e,t,n,r)}finally{wT=a}}function rE(e,t,n,r){let i=ST.get(e);!i&&!r?iE(e,t,n):aE(e,t,n,r,i)}function iE(e,t,n){let r=new Map;if(t.style!==void 0)for(let[n,i]of uE(t.style))r.set(`style:${n}`,i),e.style.getPropertyValue(n)!==i&&e.style.setProperty(n,i);let i=ul(t[`aria-labelledby`])&&!!e.getAttribute(`aria-label`)?.trim();for(let[a,o]of Object.entries(t)){if(o===void 0||a===`style`)continue;let t=e.getAttribute(a);a===`id`&&cE(t,{},n)||(a===`aria-labelledby`&&i?ul(t)&&(oE(e,n,a,t),e.removeAttribute(a)):(t===null||t===o||!cl.has(a)||yT(a,t))&&(r.set(a,o),t!==null&&oE(e,n,a,t),t!==o&&(a===`value`&&lE(e)&&e.value!==o&&(e.value=o),e.setAttribute(a,o))))}ST.set(e,{[n]:r})}function aE(e,t,n,r,i){let a=i?.[n],o=!1,s=!1;for(let e in t)t[e]!==void 0&&(o=!0,cl.has(e)&&(s=!0));if(!a&&!o){r&&delete CT.get(e)?.[n];return}i||ST.set(e,i={});let c=new Map,l=t.style===void 0?void 0:uE(t.style);if(l)for(let e=0;e<l.length;e++)c.set(`style:${l[e][0]}`,l[e][1]);for(let e in t){let n=t[e];n!==void 0&&e!==`style`&&c.set(e,n)}let u=c.has(`id`)||a?.has(`id`)?e.getAttribute(`id`):null,d=cE(u,i,n);if(d&&c.delete(`id`),!s&&a){for(let e of a.keys())if(cl.has(e)){s=!0;break}}let f,p;if(s){f=new Set,p=new Map;let t=t=>{if(!cl.has(t)||p.has(t))return;let n=e.getAttribute(t);if(p.set(t,n),!(n===null||n===c.get(t)||yT(t,n))){for(let e in i)if(i[e].get(t)===n)return;f.add(t)}};for(let e of c.keys())t(e);if(a)for(let e of a.keys())t(e);for(let e of f)c.delete(e)}let m=c.get(`aria-labelledby`);if(m!==void 0&&ul(m)&&tE(e,`aria-label`)&&e.getAttribute(`aria-label`)?.trim()&&c.delete(`aria-labelledby`),a)for(let t of a.keys()){if(c.has(t)||f?.has(t)||t===`id`&&d)continue;if(t.startsWith(`style:`)){e.style.removeProperty(t.slice(6));continue}if(!r){e.removeAttribute(t),oE(e,n,t,null);continue}let i=e.getAttribute(t);if(i!==a.get(t))continue;let o=CT.get(e)?.[n]?.get(t);o===void 0?e.removeAttribute(t):i!==o&&e.setAttribute(t,o)}if(l)for(let t=0;t<l.length;t++){let[n,r]=l[t];e.style.getPropertyValue(n)!==r&&e.style.setProperty(n,r)}for(let r in t){let i=t[r];if(i===void 0||!c.has(r))continue;let o=r===`id`?u:p?.has(r)?p.get(r):e.getAttribute(r);o!==(a?.get(r)??null)&&oE(e,n,r,o),o!==i&&(r===`value`&&lE(e)&&e.value!==i&&(e.value=i),e.setAttribute(r,i))}if(c.size?i[n]=c:delete i[n],r){let t=CT.get(e)?.[n];for(let[n,r]of t??[])!a?.has(n)&&!e.hasAttribute(n)&&e.setAttribute(n,r);for(let e of t?[...t.keys()]:[])c.has(e)||t.delete(e)}}function oE(e,t,n,r){let i=r==null||n===`id`?void 0:Cl.includes(n)?sE(r):r;if(i===void 0){CT.get(e)?.[t]?.delete(n);return}let a=CT.get(e);a||CT.set(e,a={}),(a[t]??=new Map).set(n,i)}var sE=e=>e.split(/\s+/).filter(e=>e&&!e.startsWith(`ui-sdk-`)).join(` `)||void 0;function cE(e,t,n){if(e===null||e===t[n]?.get(`id`))return!1;if(!e.startsWith(`ui-sdk-`))return!0;for(let n in t)if(t[n].get(`id`)===e)return!0;return!1}var lE=e=>e.localName===`textarea`||e.localName===`input`&&e.type!==`file`;function uE(e){let t=[];for(let n of e.split(`;`)){let e=n.indexOf(`:`);e>0&&t.push([n.slice(0,e).trim(),n.slice(e+1).trim()])}return t}var dE=e=>e===`\0select-all`?void 0:e.slice(cS.length+1);function fE({listbox:e,selection:t,limit:n},r){let i=e.selectable(dE(r)),a=0;for(let e of i)t.isSelected(e)&&a++;let o=n?.(),s=o===void 0||t.keys().length+i.length-a<=o;return{keys:i,selected:a,fits:s}}function pE(e,t,n){let{keys:r,selected:i,fits:a}=fE(e.internal,t),o=r.length>0&&i===r.length;return{checked:o,indeterminate:i>0&&!o,highlighted:n===t,disabled:!r.length||!o&&!a}}function mE(e,t){let{listbox:n,selection:r}=e.internal,{keys:i,selected:a,fits:o}=fE(e.internal,t);if(!i.length)return;if(a===i.length){let e=new Set(i);return r.values().filter(t=>!e.has(r.keysOf([t])[0]))}if(!o)return;let s=i.filter(e=>!r.isSelected(e));for(let e of s){let t=n.find(e);t&&n.remember(e,t.label,t.value)}return[...r.values(),...s.map(e=>n.valueOf(e))]}function hE({focus:e}){return{slots:{"select-all":gE({focus:e})},extend(e){e.internal.hooks.choose=(t,n)=>{let r=mE(e,t);r&&e.internal.changeValue(r,{reason:`item-press`,event:n})}}}}function gE({focus:e}){return{present:e=>e.multiple,state:(e,{api:t,key:n})=>pE(t,n,e.highlighted),role:`option`,focus:e,attrs:(t,{id:n,api:r,key:a})=>{let{checked:o,indeterminate:s,disabled:c}=pE(r,a,t.highlighted);return{id:dS(n,a),tabindex:e===`roving`||t.focusInList?`-1`:void 0,"aria-selected":String(o),"aria-checked":o?`true`:s?`mixed`:`false`,"aria-disabled":c?`true`:void 0,"data-disabled":c?``:void 0,...i(s?`indeterminate`:o)}},live:bT((e,{key:t})=>({"data-highlighted":e.highlighted===t?``:void 0})),on:{...Tw,pointermove:(e,{api:t,key:n})=>t.internal.hover(n,e)},press:({api:e,key:t},n)=>e.internal.choose(t,n),bind:(e,{api:t,key:n})=>t.internal.listbox.register(n,e,()=>({value:n,label:u9(e),pinned:!0}))}}s(),G(),io(),gs(),z();function _E(e,t,n,r){let i=r.internal.selection.isSelected(t,n.value),a=!i&&r.internal.maxReached();return{highlighted:e.highlighted===t,selected:i,disabled:!!n.disabled||a,maxReached:a}}var vE={open:[],mounted:[],value:[],initial:[],trigger:[],query:[],dirty:[],composingFrom:[],status:[],listed:[],labeled:[],inlineInput:[],inputBesideTrigger:[],multiple:[],maxSelected:[],disabled:[],readOnly:[],required:[],name:[],form:[],formDisabled:[],items:[],pending:[],error:[],labels:[],icons:[],pageLocale:[],mounts:[],settled:[],presentation:[],prepared:[],groupLabels:[],fieldName:[],visibleChips:[],payload:[],titled:[],named:[],described:[],modal:[]};function yE(e,{api:t}){return{open:e.open,presentation:e.presentation,multiple:e.multiple,status:e.status,items:t.internal.listbox.visibleData()?.list??bS}}function bE(e,t,n){return e.visibleChips!==null&&t.internal.selection.keys().indexOf(t.internal.keyOf(n))>=e.visibleChips}var xE=new WeakMap,SE=new WeakSet;function CE(e,t){let n=t.internal.selection.labels(),r=e.visibleChips===null?[]:n.slice(e.visibleChips),i=xE.get(t);if(i?.labels.length===r.length&&i.labels.every((e,t)=>e===r[t]))return i;let a={count:r.length,labels:r};return xE.set(t,a),a}var wE={props:{side:`string`,align:`string`,sideOffset:`number`,alignOffset:`number`,collisionPadding:`number`,arrowPadding:`number`,container:`value`,anchor:`string`,keepMounted:`boolean`},connect:yu,present:(e,{props:t})=>e.mounted||!!t.keepMounted||!!e.prepared,role:e=>e.listed?`presentation`:`listbox`,roles:[`presentation`,`listbox`],keys:[...xS,`Home`,`End`,`Enter`,` `,`typeahead`],attrs:(e,{id:t})=>({...ip(e,t),"aria-multiselectable":!e.listed&&e.multiple?`true`:void 0,...e.listed?hT:iw(e,t),"aria-busy":!e.listed&&e.status===`loading`?`true`:void 0,"data-presentation":e.presentation}),on:{...Tw,keydown:(e,{api:t})=>t.internal.onListKeyDown(e)},bind(e,t){let{internal:n}=t.api,r=gT(e,t.key,t.store,n,{part:t,anchor:n.anchorElement,snapPoints:m3}),i=P(e,`pointerdown`,n.touchPress.start);return()=>{r(),i()}}},TE=(e,t)=>()=>{e(),t()},EE=e=>({root:e(oC({focusOnSelfClick:!1})),label:e({attrs:(e,{id:t})=>({id:`${t}-label`,for:`${t}-input`,...CS(e)}),press({api:e,el:t}){t instanceof HTMLLabelElement&&t.control||e.focus()},bind:(e,{store:t})=>Tb(t,`labeled`)}),input:e({role:`combobox`,focus:`native`,keys:e=>[...xS,`Enter`,`Tab`,...e.multiple?[`Backspace`,`ArrowLeft`,`ArrowRight`]:[]],state:pT,attrs:(e,{id:t})=>({id:`${t}-input`,type:`text`,value:e.query,autocomplete:`off`,autocapitalize:`none`,spellcheck:`false`,"aria-autocomplete":`list`,"aria-expanded":String(e.open),"aria-controls":e.mounted?mT(e,t):void 0,"aria-labelledby":e.labeled?`${t}-label`:void 0,"aria-required":e.required?`true`:void 0,readonly:e.readOnly?``:void 0,disabled:Q(e)?``:void 0,...r(e.open),...CS(e)}),live:bT((e,{api:t})=>({"aria-activedescendant":t.internal.activeDescendant(e)})),on:{input:(e,{api:t})=>t.internal.onInput(e),compositionend:(e,{api:t})=>t.internal.onCompositionEnd(e),keydown:(e,{api:t})=>t.internal.onInputKeyDown(e),focusout:_T},press({api:e,el:t,store:n},r){n.get().open||t&&SE.has(t)||e.internal.show({event:r,by:yf(r),reason:`trigger-press`})},bind(e,{api:t,id:n,store:r}){p7(e,e=>r.set({pageLocale:e}));let i=rw(e,r,n);queueMicrotask(()=>t.internal.needsList()&&t.internal.prepare());let a=e,o,s=()=>{let{query:e}=r.get();e!==o&&(o=e,a.value!==e&&(a.value=e))};l7(a,()=>[r.get().query],()=>t.internal.typed(a.value,void 0,a.matches(`:focus`))),s();let c=r.subscribe(s),l=!0,u=!1;Cb(r,t=>{if((u=l&&!e.closest(`[data-slot="combobox-content"]`))&&(t.inlineInput=!0),!l)return;let n=ae(e)?.parentElement??e;n.closest(`[data-slot="combobox-content"]`)?n.closest(`[data-slot="combobox-header"]`)||(t.inputBesideTrigger=!1):t.inputBesideTrigger=!0});let d=()=>{l=!1,Cb(r,e=>{u&&(e.inlineInput=!1),t.internal.inputElement()||(e.inputBesideTrigger=!1)})},f=h3(e,{store:r,presentation:t.internal.presentation,open:e=>t.internal.show({event:e,by:`touch`,reason:`trigger-press`})}),p=P(e.ownerDocument,`click`,t=>{let n=t.composedPath()[0];n!==e&&n.closest?.(`label`)?.control===e&&(SE.add(e),setTimeout(()=>SE.delete(e)))},{capture:!0});return()=>{c(),d(),f(),p(),i()}}}),content:e({...wE,state:yE,connect:e=>TE(wE.connect(e),dT(e)),bind:(e,t)=>TE(wE.bind(e,t),dT(e,e=>t.store.get().inputBesideTrigger&&!!e.closest(`[data-slot="combobox-header"]`)))}),viewport:e({present:e=>e.presentation===`sheet`}),header:e({present:e=>e.presentation===`sheet`&&e.open}),list:e({...vT(),state:yE}),item:e({role:`option`,focus:`active-descendant`,props:{label:`string`,keywords:`list`,disabled:`boolean`,index:`number`,value:`key`,group:{kind:`string`,from:`group.id`}},selects:X({highlighted:({key:e})=>[e],listing:({key:e})=>[e],...vE}),state:(e,{key:t,props:n,api:r})=>_E(e,t,n,r),attrs:(e,{id:t,key:n,props:r,api:i})=>{let{selected:a,disabled:s}=_E(e,n,r,i),c=i.internal.listbox.matches(n,r);return{id:`${t}-option-${o(n)}`,tabindex:e.focusInList?`-1`:void 0,"aria-selected":String(a),"aria-disabled":s?`true`:void 0,...TS(r.index,i.internal.listbox),hidden:c?void 0:``,"data-selected":a?``:void 0,"data-disabled":s?``:void 0}},direct:xT([`hidden`]),live:bT((e,{key:t})=>({"data-highlighted":e.highlighted===t?``:void 0})),on:{...Tw,pointermove:(e,{api:t,key:n})=>t.internal.hover(n,e)},press:({api:e,key:t},n)=>e.internal.choose(t,n),bind(e,t){return eC(e,t)}}),group:e(tC()),"group-label":e(dC()),separator:e(rC()),"form-input":e(cC(`form-input`)),"value-input":e(lC())}),eD=e=>e,tD={slots:{trigger:eD({state:pT,attrs:(e,{id:t})=>({type:`button`,tabindex:e.inlineInput?`-1`:void 0,"aria-expanded":String(e.open),"aria-controls":e.mounted?mT(e,t):void 0,disabled:Q(e)?``:void 0,...r(e.open),...CS(e)}),on:{...Tw,keydown(e,{api:t,store:n}){n.get().open||e.key!==`ArrowDown`&&e.key!==`ArrowUp`||(e.preventDefault(),t.internal.highlightOnOpen(e.key===`ArrowUp`?`last`:`first`),t.internal.show({event:e,by:`keyboard`}))}},bind(e,{store:t}){p7(e,e=>t.set({pageLocale:e}));let n=!0,r=!1,i=dT(e),a=()=>{n&&(t.get().inputBesideTrigger?i??=dT(e):r&&(i?.(),i=void 0))};eo(()=>{r=!0,a()});let o=t.subscribe(a);return()=>{n=!1,o(),i?.()}},press({api:e,store:t},n){if(e.internal.inputElement()?.focus({preventScroll:!0}),t.get().open)return e.internal.hide({reason:`trigger-press`,event:n});let r=yf(n);e.internal.show({event:n,by:r,reason:`trigger-press`})}})}},nD={slots:{"item-text":eD(gC())}},rD={slots:{"item-indicator":eD(uC())}},iD={slots:{empty:eD(iC())}},aD={slots:{status:eD(aC())}},oD={slots:{clear:eD({props:{keepMounted:`boolean`},present:(e,{props:t})=>!!t.keepMounted||(_S(e.value).length>0||e.query!==``)&&!SS(e),state:e=>({disabled:SS(e)}),attrs:e=>({type:`button`,disabled:Q(e)?``:void 0,"data-disabled":SS(e)?``:void 0}),on:Tw,press({api:e}){e.clear({reason:`clear-press`}),e.internal.inputElement()?.focus({preventScroll:!0})}})}},sD={slots:{arrow:eD(fC())}},cD=hE({focus:`active-descendant`}),lD=fw({component:`combobox`,...mw,register:hw}),uD={slots:{create:eD({props:{onCreate:`action`,minLength:`number`,text:`boolean`},present:(e,{api:t,props:n})=>t.internal.createShown(e,n),role:`option`,focus:`active-descendant`,state:e=>({query:e.query.trim(),highlighted:e.highlighted===eT,pending:e.pending,error:e.error}),attrs:(e,{id:t})=>({id:`${t}-create`,"aria-selected":`false`,"aria-disabled":e.pending?`true`:void 0,"aria-busy":e.pending?`true`:void 0,"data-pending":e.pending?``:void 0}),live:bT(e=>({"data-highlighted":e.highlighted===`\0create`?``:void 0})),on:{...Tw,pointermove(e,{api:t,store:n}){e.pointerType!==`touch`&&n.get().highlighted!==`\0create`&&t.internal.listbox.highlight(eT,{event:e})}},press:({api:e},t)=>e.internal.create(t),bind(e,{api:t,store:n,props:r}){let i=t.internal.listbox.register(eT,e,()=>({value:eT,label:e.textContent??``,pinned:!0}));if(!r.text)return i;let a=()=>{let t=`Create “${n.get().query.trim()}”`;e.textContent!==t&&(e.textContent=t)};a();let o=n.subscribe(a);return()=>{o(),i()}}})},extend(e){let{context:t,store:n,options:r,listbox:i,hooks:a,hide:o,setQuery:s,itemLabelled:c,session:l}=e.internal;p6(t,()=>n.get().pending);let u=()=>tm(t,`create`)[0]?.props??t.props(`create`)??{},d=(e,t=u())=>{let n=e.query.trim();return Q(e)||e.readOnly||n.length<Math.max(1,t.minLength??1)||!e.multiple&&!e.dirty?!1:!c(n,i.dataItems()??i.entries())};a.createShown=d,a.create=e=>{let t=n.get();if(t.pending)return;let i=u();if(!d(t,i))return;let a=l(),c=i.onCreate?.(t.query.trim()),f=()=>{n.get().multiple?!r().keepQuery&&n.get().query===t.query&&s(``,{reason:`item-press`,event:e}):a===l()&&o({reason:`item-press`,event:e})};if(!u6(c))return n.set({error:void 0}),f();n.set({pending:!0,error:void 0}),c.then(()=>{n.set({pending:!1}),f()},e=>n.set({pending:!1,error:e}))}}},dD={slots:{chips:eD({role:`toolbar`,keys:{none:`Each chip handles the arrows that move between chips.`},attrs:(e,{id:t})=>({"aria-orientation":`horizontal`,"aria-labelledby":e.labeled?`${t}-label`:void 0,...CS(e)}),bind(e,{api:t,store:n}){let r,i=e=>r?.name===e?r.value:void 0,a=()=>{let a=e.getAttribute(`aria-labelledby`)??void 0;if(n.get().labeled||a!==i(`aria-labelledby`))return;let o=t.internal.inputElement(),s=o?.getAttribute(`aria-labelledby`),c=o?.getAttribute(`aria-label`),l=(e.getAttribute(`aria-label`)??void 0)===i(`aria-label`)?s?{name:`aria-labelledby`,value:s}:c?{name:`aria-label`,value:c}:void 0:void 0;(l?.name!==r?.name||l?.value!==r?.value)&&(r&&e.getAttribute(r.name)===r.value&&e.removeAttribute(r.name),r=l,l&&e.setAttribute(l.name,l.value))};a();let o=n.subscribe(a),s=typeof MutationObserver>`u`?void 0:new MutationObserver(a);return s?.observe(e,{attributeFilter:[`aria-labelledby`,`aria-label`],childList:!0,subtree:!0}),()=>{o(),s?.disconnect()}},on:{pointerdown(e,{api:t,el:n}){e.target===n&&(e.preventDefault(),t.internal.inputElement()?.focus())}}}),chip:eD({role:`group`,props:{value:`string`},state:(e,{props:t,api:n})=>({value:t.value,label:n.internal.selection.labelOf(t.value),disabled:SS(e)}),attrs:(e,{props:t,api:n})=>({hidden:bE(e,n,t.value)?``:void 0,"aria-label":n.internal.selection.labelOf(t.value)||void 0,tabindex:`-1`,"aria-disabled":Q(e)?`true`:void 0,"data-disabled":SS(e)?``:void 0,"data-value":n.internal.keyOf(t.value)}),on:{keydown(e,{api:t,el:n,props:r}){let i=t.internal.visibleChips(),a=i.indexOf(n),o=t.internal.inputElement();switch(e.key){case`ArrowLeft`:case`ArrowRight`:{e.preventDefault();let t=e.key===`ArrowLeft`!==H(n),r=i[a+(t?-1:1)];r?r.focus():t||o?.focus();return}case`Backspace`:case`Delete`:{e.preventDefault();let n=i[a-1]??i[a+1];t.internal.remove(r.value,e),(n??o)?.focus();return}case`Escape`:e.preventDefault(),o?.focus()}}}}),"chip-remove":eD({props:{value:{kind:`string`,from:`chip`}},state:e=>({disabled:SS(e)}),attrs:e=>({type:`button`,tabindex:`-1`,disabled:Q(e)?``:void 0,"data-disabled":SS(e)?``:void 0}),on:Tw,press({api:e,props:t},n){e.internal.remove(t.value,n),e.internal.inputElement()?.focus({preventScroll:!0})}}),"chips-overflow":eD({props:{text:`boolean`},state:(e,{api:t})=>CE(e,t),attrs:e=>({hidden:e.visibleChips===null?``:void 0}),bind(e,{api:t,store:n,props:r}){let i=()=>{},a=!0;queueMicrotask(()=>{let r=t.internal.chipsElement();a&&r&&(i=rx(r,{chips:()=>t.internal.chipElements(),overflow:e,input:t.internal.inputElement,report:t.internal.setVisibleChips,subscribe:n.subscribe}))});let o=()=>{let r=`+${CE(n.get(),t).count} more`;e.textContent!==r&&(e.textContent=r)};r.text&&o();let s=r.text?n.subscribe(o):void 0;return()=>{a=!1,s?.(),i(),t.internal.setVisibleChips(null)}}})}};b2(),z();function fD(e,t={}){let n=e.ownerDocument,r=n.defaultView??window,{delay:i=500,tolerance:a=10,keys:o=[` `,`Enter`]}=t,s;e.style.setProperty(`--hold-delay`,`${i}ms`),e.style.setProperty(`-webkit-touch-callout`,`none`);function c(n,a,o){if(s||t.disabled?.()||t.onPress?.(n)===!1)return!1;let c=0,l=()=>{let i=s;i&&!t.disabled?.()&&(i.held=!0,e.setAttribute(`data-held`,``),t.onHold?.({...n,count:++c})!==!1&&t.repeat&&s===i&&(i.timer=r.setTimeout(l,t.repeat)))},u=o();return s={input:n.input,...a,held:!1,timer:r.setTimeout(l,i),unlisten:()=>u.forEach(e=>e())},e.setAttribute(`data-holding`,``),!0}function l(){let t=s;if(s=void 0,t)return r.clearTimeout(t.timer),t.unlisten(),e.removeAttribute(`data-holding`),e.removeAttribute(`data-held`),t}function u(r,i){let a=l();if(!a)return;let{input:o,pointerId:s,key:c,held:u}=a;if(s!==void 0&&(u||i)&&r.type!==`pointercancel`){let e=r.type===`pointerup`;h2(n,!e,e?void 0:s)}c!==void 0&&i&&n.activeElement===e&&d(c),t.onEnd?.({event:r,input:o,held:u,canceled:i}),c!==void 0&&!u&&!i&&e.click()}function d(t){let n=[P(e,`keydown`,e=>e.key===t&&e.preventDefault()),P(e,`keyup`,e=>{e.key===t&&(e.preventDefault(),n.forEach(e=>e()))}),P(e,`blur`,()=>n.forEach(e=>e()))]}let f=()=>[P(n,`keydown`,e=>{e.key===`Escape`&&(e.preventDefault(),e.stopPropagation(),u(e,!0))},{capture:!0}),P(e,`blur`,e=>u(e,!0)),P(r,`blur`,e=>u(e,!0))],p=[P(e,`pointerdown`,e=>{let t=!e.isPrimary&&e.pointerType!==`mouse`;if(e.button!==0||t||e.defaultPrevented)return;let r=e.pointerType||`mouse`,i=t=>t.pointerId===e.pointerId;c({event:e,input:r},{pointerId:e.pointerId},()=>[P(n,`pointermove`,t=>{if(!i(t))return;if(t.pointerType===`mouse`&&t.buttons===0)return u(t,!1);let n=Math.hypot(t.clientX-e.clientX,t.clientY-e.clientY);!s?.held&&n>a&&u(t,!0)}),P(n,`pointerup`,e=>i(e)&&u(e,!1)),P(n,`pointercancel`,e=>i(e)&&u(e,!0)),P(n,`contextmenu`,e=>r!==`mouse`&&e.preventDefault()),...f()])}),P(e,`keydown`,t=>{if(t.target===e&&o.includes(t.key)){if(s?.input===`keyboard`)return t.preventDefault();t.repeat||t.defaultPrevented||t.altKey||t.ctrlKey||t.metaKey||c({event:t,input:`keyboard`},{key:t.key},()=>[P(e,`keyup`,e=>{e.key===t.key&&(e.preventDefault(),u(e,!1))}),...f()])&&t.preventDefault()}})];return()=>{l(),p.forEach(e=>e()),e.style.removeProperty(`--hold-delay`),e.style.removeProperty(`-webkit-touch-callout`)}}function pD({restTimeout:e=100}={}){let t,n,r=`x`,i,a,o=!1;return{start(e,a,s=`x`){t=e,i=e,n=a,r=s,o=!1},stop(){t=n=i=void 0,clearTimeout(a)},active:()=>!!t&&!o,contains(s,c){if(!t||!n||o)return!1;let l=n.getBoundingClientRect(),u=r===`x`?l.left>=t.x?l.left:l.right:l.top>=t.y?l.top:l.bottom,d=r===`x`?mD(s,t,{x:u,y:l.top-8},{x:u,y:l.bottom+8}):mD(s,t,{x:l.left-8,y:u},{x:l.right+8,y:u}),f=!i||Math.abs(u-s[r])<=Math.abs(u-i[r])+1;return i=s,clearTimeout(a),!d||!f?!1:(a=setTimeout(()=>{o=!0,c()},e),!0)}}}function mD(e,t,n,r){let i=(e,t,n)=>(e.x-n.x)*(t.y-n.y)-(t.x-n.x)*(e.y-n.y),a=i(e,t,n),o=i(e,n,r),s=i(e,r,t);return!((a<0||o<0||s<0)&&(a>0||o>0||s>0))}G(),Ea(),z();var hD=`[role="menuitem"],[role="menuitemcheckbox"],[role="menuitemradio"]`;function gD(e,t){for(let n of e)typeof n!=`string`&&((n.type??`item`)===`item`&&`shortcut`in n&&n.shortcut&&!n.disabled&&t(n.value,n.shortcut),n.type===`group`||n.type===`submenu`&&!n.disabled)&&gD(n.items,t)}function _D(e,t,n,r){e.set({pending:[...e.get().pending,t]});let i=()=>e.get().pending.filter(e=>e!==t);n.then(()=>{e.set({pending:i()}),r()},n=>e.set({pending:i(),error:{key:t,reason:n}}))}function vD(e,t,n){let r,i,a=()=>{let{shortcutItems:a}=e.get();if(a===r||(r=a,i&&=(i.forEach(e=>e()),void 0),!a))return;let o=(t,r)=>{let i=`shortcut:${t}`;if(e.get().pending.includes(i))return;e.get().error?.key===i&&e.set({error:null});let a=n(t,y6(`action`,r));u6(a)&&_D(e,i,a,()=>{})},s=[];gD(a,(e,n)=>s.push(lb.register(n,t=>o(e,t),{layer:t}))),s.length&&(i=s)};a();let o=e.subscribe(a);return()=>{o(),i?.forEach(e=>e())}}var yD=e=>!e.closest(`[inert]`)&&(e.checkVisibility?.({visibilityProperty:!0})??!e.closest(`[hidden]`)),bD=function(e){let{id:t,store:n,options:r,element:i,props:a}=e;ep(e,[`highlighted`],e=>e?void 0:{highlighted:null});let o=r().parent,s=ma(),c=new WeakMap,l=new Set,u=p9(),d=pD(),f=`none`;p6({...e,options:()=>k().options()},()=>n.get().pending.length>0);let p,m=0,h=!1,g=NaN,_=NaN,v=o?void 0:r().menubar,y=()=>v?.();function b(){let e=n.get().trigger;if(e===null)return{el:i(`trigger`)??i(`context-trigger`),context:!1};let t=i(`trigger`,e);return t?{el:t,context:!1}:{el:i(`context-trigger`,e),context:!0}}let x=()=>b().el,S=t=>tm(e,`trigger`).some(({el:e,props:r})=>e.contains(t)&&!xD(n.get(),r)),C=T6(e,{preset:x3,behavior:{blur:o?`never`:`always`},rules:()=>({trigger:x,dismiss(e,{event:t,focus:n,returnValue:r}){if(e===`focus-out`)return k().focusTrigger(),k().hide({reason:e,event:t,focus:!1});if(e===`outside-press`){let i=t?.composedPath()[0];E.hide({reason:e,event:t,focus:o||i?.closest?.(`a[href],button,input,select,textarea,summary,[tabindex],[contenteditable]`)?!1:n,returnValue:r})}else O({reason:e,event:t,focus:n===!0,returnValue:r})},contains(e,t){if([...l].some(t=>t.treeContains(e))||y()?.internal.onTrigger(e)||t&&S(e))return!0;let{el:n,context:r}=b();return n?.contains(e)?!r||t?.button===2:!1},modal:()=>({..._f(k().modalSetting()),...o&&{inertAndLock:!1}}),persistent:()=>{let e=y()?.internal.element();return e&&k().modalSetting()===!0?[e]:[]},parent:o&&(()=>o.internal.layer()),presentation:()=>o?o.presentation():y()||b().context?`popover`:r().presentation,onOpenChange(e){h=!1,l.forEach(e=>e.internal.forgetEscape()),o?.internal.childOpenChanged(t,e),y()?.internal.openChanged(t,e),e||(m++,clearTimeout(p),d.stop(),u.reset(),l.forEach(e=>e.hide({reason:`parent-close`,focus:!1})),n.set({highlighted:null}))},onEscape:o?e=>{O({reason:`escape-key`,event:e,focus:!1}),R()}:void 0,takesEscape:o&&(()=>!h&&o.isOpen()),open(e,n){let{event:r}=e;(o?[...o.internal.children]:[]).every(e=>e===W||F(e,`submenu-switch`))&&y()?.internal.opening(t,r)!==!1&&(f=e.focus??`first`,K=e.reason===`trigger-hover`,n(e.by??yf(r)))},reopen(e){f=e.focus??`first`,ie()?.focus({preventScroll:!0})},close({reason:e,event:t},n){let r=N();if(r&&!va(y6(e,t),()=>F(r,`parent-close`)))return;let i=w.element(),a=i&&J(i.ownerDocument),o=e===`parent-close`&&!!a&&Y(i,a);n()&&o&&R()}})}),w=C.internal.popup,T=C.internal.presentation,E=C.internal.control,{show:D}=E;function O(e={}){let t=E.hide(e);return h||=t&&e.reason===`escape-key`&&n.get().open,t}function k(){return o?o.root():W}function A(e){let t=e===null?void 0:s.get(e);return t?.el.isConnected?t:void 0}let j=e=>c.get(e);function M(e,{focus:t=!0,scroll:r=!1}={}){let i=A(e),a=N();(!a||i?.el===a.triggerElement()||e===null||F(a,`submenu-switch`))&&(n.set({highlighted:e}),t&&(i?(i.el.focus({preventScroll:!0}),r&&i.el.scrollIntoView({block:`nearest`})):w.element()?.focus({preventScroll:!0})))}function N(){return[...l].find(e=>e.isOpen())}function F(e,t,n){return!e.isOpen()||e.hide({reason:t,event:n,focus:!1})}function I(){x()?.focus({preventScroll:!0})}let L;n.subscribe(()=>{let e=A(n.get().highlighted)?.el;e!==L&&(L?.removeAttribute(`data-highlighted`),e?.setAttribute(`data-highlighted`,``),L=e)});function R(){let e=i(`trigger`),t=e&&o?.internal.entryOf(e)?.key;t!==void 0&&o&&o.internal.highlight(t)}function ee(e){return e.checked??n.get().values[e.value]??e.defaultChecked??!1}let z=new Map;n.subscribe(()=>{let e=a(`content`);z.size&&!n.get().mounted&&!e?.keepMounted&&z.clear()});function B(e,t){if(!t?.unnamed||!n.get().mounted)return;let r=z.get(e);return r===void 0&&(r=z.size,z.set(e,r)),`radio@${r}`}function V(e){let t=a(`radio-group`,e),r=B(e,t);if(t?.value!==void 0)return t.value;let{values:i}=n.get();return i[`radio:${e}`]??(r&&i[r])??t?.defaultValue??null}function U(e,t,n,r,i,a){let o=y6(t,n),s=ya({reason:t,event:n},o);if(r?.(e,s),s.canceled)return!1;let c=ya({reason:t,event:n,...i},o);return a?.(e,c),!c.canceled}let W={...E.api,id:t,options:r,getPayload:()=>n.get().payload,focus:()=>I(),show:D,hide:O,parentMenu:()=>o,popupElement:()=>w.element(),itemProps:(e,t)=>a(e,t),triggerElement:x,focusTriggerItem:R,checkboxValue:ee,radioValue:V,forgetOtherPlace:function(e){let t=B(e,a(`radio-group`,e)),{values:r}=n.get(),i=t&&r[t];if(t&&i!==void 0&&r[`radio:${e}`]===void 0&&!s.get(`${e}:${i}`)){let{[t]:e,...i}=r;n.set({values:i})}},setCheckbox:function(e,t,r=`item-press`){let i=!ee(e);return U(i,r,t,e.onCheckedChange,{value:e.value},k().options().onCheckedChange)?(e.checked===void 0&&n.set({values:{...n.get().values,[e.value]:i}}),!0):!1},setRadio:function(e,t,r,i=`item-press`){let o=a(`radio-group`,e);if(V(e)===t||!U(t,i,r,o?.onValueChange,{group:e},k().options().onValueChange))return!1;if(o?.value===void 0){let r=B(e,o);n.set({values:{...n.get().values,[`radio:${e}`]:t,...r&&{[r]:t}}})}return!0},root:k,treeContains:function(e){let t=w.element()??i(`content`);return t&&Y(t,e)?!0:[...l].some(t=>t.treeContains(e))},isMounted:()=>n.get().mounted,modalSetting:()=>p3(n.get().presentation,r().modal??y()?.internal.modal(),`pointer`),menubar:y,presentation:()=>n.get().presentation,anchor:(e,t)=>E.anchor()??(e?i_(e,t,x):x()),action(e,t){let n=k();e!==void 0&&n.runAction(e,t),n.hide({reason:`item-press`,event:t,focus:`unless-moved`})},runAction:(e,t,n=y6(`action`,t))=>r().onAction?.(e,{event:t,source:n}),wait(e,t,r){let i=m;_D(n,e,t,()=>i===m&&r())},isPending:e=>n.get().pending.includes(e),clearError(e){n.get().error?.key===e&&n.set({error:null})},focusTrigger:I,internal:{findEntry:ne,entryOf:j,children:l,safeArea:d,subscribe:n.subscribe,register(e,t){let n={...t,el:e},r=s.add(n);return c.set(e,n),()=>{r(),c.get(e)===n&&c.delete(e)}},highlight:M,childOpenChanged(e,t){t?(clearTimeout(p),n.set({openChild:e})):n.get().openChild===e&&n.set({openChild:null})},hoverItem(e,t){if(t.pointerType===`touch`)return;let r=g!==t.clientX||_!==t.clientY;g=t.clientX,_=t.clientY,(r||n.get().highlighted===null)&&G(e,t)},cancelHoverOpen:()=>clearTimeout(p),forgetEscape(){h=!1},trackPointer(e){e.pointerType!==`touch`&&(g=e.clientX,_=e.clientY)},popup:w,arrowElement:()=>i(`arrow`),presentation:T,firstTrigger:C.internal.firstTrigger,layer:()=>w.layer(),barArrow:q,barKeydown:function(e,r,i,a){let o=y().internal.triggerKeydown(e,t,r,xD(n.get(),a));o&&D({focus:o,event:e,trigger:i,payload:a.payload})},runPendingFocus:ie,onKeyDown:function(e){let t=e.target;if(t.closest(`[role="menu"]`)!==w.element())return;let i=re(),a=j(document.activeElement)?.key??n.get().highlighted,s=i.findIndex(e=>e.key===a),c=i[s],l=r().loop??!0,d=t=>{if(e.preventDefault(),!i.length)return;let n=l?(t+i.length)%i.length:Math.max(0,Math.min(i.length-1,t));M(i[n].key,{scroll:!0})},f=H(w.element());switch(f&&e.key===`ArrowRight`?`ArrowLeft`:f&&e.key===`ArrowLeft`?`ArrowRight`:e.key){case`ArrowDown`:return d(s===-1?0:s+1);case`ArrowUp`:return d(s===-1?i.length-1:s-1);case`Home`:case`PageUp`:return d(0);case`End`:case`PageDown`:return d(i.length-1);case`ArrowRight`:c?.openSubmenu&&!c.disabled()?(e.preventDefault(),c.openSubmenu(`first`,`trigger-press`,e)):k().internal.barArrow(1,e)&&e.preventDefault();return;case`ArrowLeft`:o?(e.preventDefault(),O({reason:`escape-key`,event:e,focus:!1}),R()):q(-1,e)&&e.preventDefault();return;case`Escape`:{let n=N();if(pn((n?n.internal.layer():w.layer())?.order??0,t.ownerDocument))return;if(n&&n.internal.layer()?.takesEscape?.()!==!1){e.preventDefault(),n.hide({reason:`escape-key`,event:e,focus:!1});return}if(w.layer()?.takesEscape?.()===!1)return;e.preventDefault(),o?(O({reason:`escape-key`,event:e,focus:!1}),R()):O({reason:`escape-key`,event:e});return}case`Tab`:return w.keydown(e);case`Enter`:case` `:if(e.key===` `&&u.active()){let t=u(` `,i.map(e=>e.label()),s);if(t!==-1){e.preventDefault(),M(i[t].key,{scroll:!0});return}u.reset()}if(e.preventDefault(),!c||c.disabled())return;if(c.openSubmenu){c.openSubmenu(`first`,`trigger-press`,e);return}va(ta(e),()=>c.el.click());return}if(e.key.length===1&&!e.ctrlKey&&!e.metaKey&&!e.altKey){let t=u(e.key,i.map(e=>e.label()),s);t!==-1&&(e.preventDefault(),M(i[t].key,{scroll:!0}))}},pointerPress:function(e,t,r,i){te=!0;let{open:a,trigger:o}=n.get(),s=!a||o!==null&&o!==r;a?s?E.takeOver({trigger:r,payload:i,reason:`trigger-press`,event:t}):K?requestAnimationFrame(()=>{let t=J(e.ownerDocument);n.get().open&&t&&Y(e,t)&&M(n.get().highlighted)}):O({reason:`trigger-press`,event:t}):D({focus:`popup`,event:t,trigger:r,payload:i}),K=!1;let c={x:t.clientX,y:t.clientY},l=P(e.ownerDocument,`pointerup`,n=>{l();let r=n.composedPath()[0];if(Y(e,r)||(te=!1),!s)return;let i=n.timeStamp-t.timeStamp>=200,a=Math.hypot(n.clientX-c.x,n.clientY-c.y)>4;if(!i||!a&&Y(e,r))return;let o=ce(r,hD),u=o&&ne(o);u&&!u.entry.disabled()&&!u.entry.openSubmenu?u.entry.activate(n):o||Y(e,r)||k().treeContains(r)||O({reason:`trigger-release`,event:n,focus:!1})})},takeOver:E.takeOver,contextOpen:function(e,{event:t,by:r,key:i,payload:a}){n.get().open?(E.takeOver({trigger:i,payload:a,anchor:e,reason:`trigger-press`,event:t}),r===`keyboard`?D({focus:`first`,event:t}):M(null)):D({focus:r===`keyboard`?`first`:`popup`,event:t,by:r,anchor:e,trigger:i,payload:a})},consumePressClick(){let e=te;return te=!1,e}}};function G(e,t){let i=j(e);if(!i)return;let a=N();a&&a.triggerElement()!==e&&(d.contains({x:t.clientX,y:t.clientY},()=>G(e,t))||(d.stop(),!F(a,`submenu-switch`,t)))||((n.get().highlighted!==i.key||document.activeElement!==e)&&M(i.key),clearTimeout(p),i.openSubmenu&&!i.disabled()&&n.get().presentation!==`sheet`&&(p=setTimeout(()=>!i.disabled()&&i.openSubmenu(`none`,`trigger-hover`,t),r().delay??100)))}let te=!1,K=!1;function q(e,n){let r=y()?.internal.menuArrow(t,e,n);return r===`close`&&O({reason:`escape-key`,event:n}),!!r}function ne(e){let t=j(e);if(t)return{entry:t};for(let t of l){let n=t.internal.findEntry(e);if(n)return n}}function re(){let e=s.list(),t=w.element();return t&&yD(t)?e.filter(e=>yD(e.el)):e}function ie(){let e=f;f=`none`;let t=re();if(e===`first`&&t.length)M(t[0].key,{scroll:!0});else if(e===`last`&&t.length)M(t.at(-1).key,{scroll:!0});else if(e===`popup`)return w.element()}return W},xD=(e,t)=>!!t.disabled||e.barDisabled;s(),G(),hf(),z(),nu(),gs();var SD=(e,t,n)=>e.groupLabels.includes(n)?`${t}-label-${o(n)}`:void 0,CD=(e,t)=>e.barred?t.api.menubar():void 0,wD=(e,t)=>e.trigger===null?ac(t,`trigger`)??t.api.internal.firstTrigger():void 0,TD=(e,t)=>!e.named&&(t||(e.trigger===null?e.triggers.length>0:e.triggers.includes(e.trigger))),ED=(e,t)=>e.triggerElements[t]??`button`,eO=Object.keys({nested:0,barred:0,open:0,mounted:0,highlighted:0,values:0,presentation:0,openChild:0,apple:0,trigger:0,payload:0,barStop:0,barDisabled:0,groupLabels:0,triggers:0,triggerElements:0,shortcutItems:0,pending:0,error:0,named:0}),tO=(...e)=>Object.fromEntries(eO.filter(t=>!e.includes(t)).map(e=>[e,[]])),nO=tO(`nested`,`barred`,`highlighted`,`values`,`apple`,`pending`,`error`),rO=e=>e.getAttribute(`aria-disabled`)===`true`,iO={pointermove:(e,{api:t,el:n})=>t.internal.hoverItem(n,e)},aO=e=>({trigger:e({props:{id:`id`,disabled:`boolean`,focusableWhenDisabled:`boolean`,payload:`value`,shortcut:`string`},selects:X({values:[],presentation:[],openChild:[],payload:[],groupLabels:[],triggers:[],shortcutItems:[],apple:({props:e})=>e.shortcut?[!0,!1]:[],triggerElements:({key:e})=>[e]}),role:(e,t)=>e.nested||CD(e,t)?`menuitem`:ED(e,t.key)===`other`?`button`:void 0,roles:[`menuitem`,`button`],focus:`roving`,state:(e,{key:t,props:n})=>({open:e.open&&(e.nested||e.trigger===null||e.trigger===t),disabled:xD(e,n)}),attrs:(e,t)=>{let{id:n,key:r,props:i}=t;if(e.nested)return{...tp({...e,trigger:null},n,`menu`),tabindex:`-1`,"aria-disabled":i.disabled?`true`:void 0,"data-disabled":i.disabled?``:void 0};let a=CD(e,t);if(a){let o=xD(e,i),s=e.barStop??a.internal.isStop(n,!o);return{...tp(e,n,`menu`,r,wD(e,t)),type:`button`,tabindex:s?`0`:`-1`,"aria-disabled":o?`true`:void 0,"data-disabled":o?``:void 0,"aria-keyshortcuts":i.shortcut?ge(i.shortcut,e.apple):void 0}}return{...tp(e,n,`menu`,r,wD(e,t)),...r8(ED(e,r),{type:`button`,disabled:!!i.disabled,focusable:!!i.focusableWhenDisabled}),"data-disabled":i.disabled?``:void 0,"aria-keyshortcuts":i.shortcut?ge(i.shortcut,e.apple):void 0}},on:{keydown(e,{api:t,el:n,key:r,props:i}){if(t.root()!==t)return;if(t.menubar())return t.internal.barKeydown(e,n,r,i);if(i.disabled)return;let a=i.payload;e.key===`ArrowDown`?(e.preventDefault(),t.show({focus:`first`,event:e,trigger:r,payload:a})):e.key===`ArrowUp`&&(e.preventDefault(),t.show({focus:`last`,event:e,trigger:r,payload:a}))},pointerdown(e,{api:t,el:n,key:r,props:i,store:a}){t.root()===t&&e.button===0&&e.pointerType!==`touch`&&(xD(a.get(),i)||t.internal.pointerPress(n,e,r,i.payload))},pointermove(e,t){if(ol(t))return;let{api:n,el:r,id:i}=t;n.parentMenu()?.internal.hoverItem(r,e),n.menubar()?.internal.hoverMove(i,e)},pointerenter(e,t){ol(t)||t.api.menubar()?.internal.hover(t.id,e)},pointerleave(e,t){if(ol(t)||e.pointerType===`touch`)return;let{api:n,id:r}=t,i=n.popupElement();n.menubar()?.internal.leave(r,e,i),n.isOpen()&&i?n.parentMenu()?.internal.safeArea.start({x:e.clientX,y:e.clientY},i):n.parentMenu()?.internal.cancelHoverOpen()}},press({api:e,key:t,props:n,el:r,store:i},a){if(e.root()!==e){if(n.disabled||r&&rO(r))return;if(!e.isOpen()){e.show({focus:a?.detail===0?`first`:`none`,event:a,reason:`trigger-press`});return}if(e.presentation()!==`sheet`)return;e.hide({reason:`trigger-press`,event:a,focus:!1}),e.focusTriggerItem();return}if(xD(i.get(),n)||e.internal.consumePressClick())return;let o=i.get().trigger;if(e.isOpen()&&o!==null&&o!==t)return e.internal.takeOver({trigger:t,payload:n.payload,reason:`trigger-press`,event:a});e.isOpen()?e.hide({reason:`trigger-press`,event:a}):e.show({focus:`first`,event:a,reason:`trigger-press`,trigger:t,payload:n.payload})},asleep(e,t){let{store:n,key:r,id:i}=t;Ci(e);let a=n.get();if(a.nested)return;let o={};a.trigger===null&&(o.trigger=r);let s=e8(e);!CD(a,t)&&ED(a,r)!==s&&(o.triggerElements={...a.triggerElements,[r]:s}),(o.trigger!==void 0||o.triggerElements)&&n.set(o),n.get().trigger===r&&!e.hasAttribute(`id`)&&(e.id=`${i}-trigger`);let c=[wb(n,`triggers`,r),fb(()=>t.props.shortcut,e=>{if(xD(n.get(),t.props))return;let i=lc(t);i.isOpen()?i.hide({reason:`shortcut`,event:e}):i.show({focus:`first`,event:e,trigger:r,payload:t.props.payload,reason:`shortcut`})},{layer:e},e=>uc(t,e),n),vD(n,e,(e,n)=>lc(t).runAction(e,void 0,n)),()=>{n.get().trigger===r&&!n.get().open&&n.set({trigger:null}),setTimeout(()=>{let e=t.api;n.get().trigger===r&&e?.isOpen()&&e.popupElement()&&!e.triggerElement()&&e.hide({reason:`imperative`})})}];return()=>c.forEach(e=>e())},bind(e,{api:t,store:n,key:r,id:i}){let a=t.parentMenu();if(a)return a.internal.register(e,{key:e.id,kind:`submenu`,label:()=>d9(e),disabled:()=>!!t.itemProps(`trigger`,r)?.disabled||rO(e),activate:e=>t.show({focus:`first`,event:e,reason:`trigger-press`}),openSubmenu:(e,n,r)=>t.show({focus:e,reason:n,event:r})});let o=t.menubar();if(!o)return;let s=()=>t.itemProps(`trigger`,r)??{},c=()=>{let e=o.internal.stop();n.set({barStop:e===null?n.get().barStop:e===i,barDisabled:o.internal.disabled()})},l=[o.internal.join(i,e,{isOpen:t.isOpen,disabled:()=>xD(n.get(),s()),open:e=>t.show({...e,trigger:r,payload:s().payload}),close:e=>t.hide(e)}),o.internal.subscribe(c)];return c(),()=>l.forEach(e=>e())}}),content:e({props:{side:`string`,align:`string`,sideOffset:`number`,alignOffset:`number`,collisionPadding:`number`,arrowPadding:`number`,container:`value`,anchor:`string`,finalFocus:`string`,keepMounted:`boolean`},selects:X(tO(`open`,`mounted`,`nested`,`presentation`,`payload`,`trigger`,`triggers`,`named`)),connect:yu,role:`menu`,keys:[`ArrowDown`,`ArrowUp`,`ArrowRight`,`ArrowLeft`,`Home`,`End`,`PageUp`,`PageDown`,`Enter`,` `,`Escape`,`Tab`,`typeahead`],state:(e,t)=>({open:e.open,nested:e.nested,presentation:e.presentation,payload:e.nested?t.api.root().getPayload():e.payload}),present:(e,{props:t})=>e.mounted||!!t.keepMounted,attrs:(e,{id:t})=>({...ip(e,t),"aria-labelledby":TD(e,e.nested)?`${t}-trigger`:void 0,"data-presentation":e.presentation,"data-nested":e.nested?``:void 0}),on:{keydown:(e,{api:t})=>t.internal.onKeyDown(e),focusin(e,{api:t,store:n}){let r=t.internal.entryOf(e.target);r&&n.get().highlighted!==r.key&&n.set({highlighted:r.key})},pointermove:(e,{api:t})=>t.internal.trackPointer(e),pointerenter(e,{api:t}){t.parentMenu()?.internal.safeArea.stop(),t.menubar()?.internal.enterMenu()},pointerleave(e,{api:t,store:n,el:r}){if(e.pointerType===`touch`)return;let i=e.relatedTarget;i&&r.contains(i)||t.internal.children.size&&[...t.internal.children].some(e=>e.isOpen())||n.get().highlighted!==null&&t.internal.highlight(null)}},bind(e,t){let{api:n,key:r,props:i,store:a}=t;db(a);let o=n.parentMenu(),s=()=>n.itemProps(`content`,r)??i,c,l=()=>{let t=e.hasAttribute(`aria-label`);t!==!!a.get().named&&Cb(a,e=>{e.named=t})};l();let u=new MutationObserver(l);u.observe(e,{attributeFilter:[`aria-label`]});let d=n.internal.presentation.bind(e,{anchor:()=>n.anchor(e,s().anchor),position:()=>{let t=n.triggerElement();c??=o?hO(e):0;let r=s();return a_(r,{side:r.side??(o||n.menubar()?.internal.orientation()===`vertical`?H(t)?`left`:`right`:`bottom`),align:`start`,sideOffset:o?0:4,alignOffset:-c},n.internal.arrowElement())},rendered:e=>uc(t,e),initialFocus:n.internal.runPendingFocus,drillIn:o&&(()=>[o.popupElement(),n.triggerElement()])});return()=>{u.disconnect(),d?.()}}}),viewport:e({selects:X(tO(`presentation`,`nested`)),present:e=>e.presentation===`sheet`&&!e.nested}),item:e({props:{id:`id`,value:`string`,label:`string`,disabled:`boolean`,destructive:`boolean`,shortcut:`string`,closeOnSelect:`boolean`,onSelect:`action`},selects:X({...nO,highlighted:({key:e})=>[e],pending:({key:e})=>[e],values:[]}),role:`menuitem`,focus:`roving`,state:(e,{key:t,props:n})=>({highlighted:e.highlighted===t,disabled:!!n.disabled,pending:e.pending.includes(t),error:e.error?.key===t?e.error.reason:void 0}),attrs:(e,{id:t,key:n,props:r})=>({id:`${t}-item-${o(n)}`,tabindex:`-1`,"aria-disabled":r.disabled||e.pending.includes(n)?`true`:void 0,"aria-busy":e.pending.includes(n)?`true`:void 0,"data-disabled":r.disabled?``:void 0,"data-pending":e.pending.includes(n)?``:void 0,"data-destructive":r.destructive?``:void 0,"aria-keyshortcuts":r.shortcut?ge(r.shortcut,e.apple):void 0}),on:iO,press:({api:e,key:t,props:n},r)=>_O(e,t,n,r),bind(e,{api:t,key:n,props:r,id:i}){let a=()=>t.itemProps(`item`,n)??r,o=[P(e,`click`,r=>vO(t,n,a,e,r)),t.internal.register(e,{key:n,kind:`item`,label:()=>a().label??d9(e),disabled:()=>rO(e),activate:e=>_O(t,n,a(),e)})];return()=>o.forEach(e=>e())}}),group:e({props:{id:`id`},selects:X(tO(`groupLabels`)),role:`group`,attrs:(e,{id:t,key:n})=>({"aria-labelledby":SD(e,t,n)})}),"group-label":e({props:{group:`string`},selects:X(tO()),attrs:(e,{id:t,props:n})=>({id:`${t}-label-${o(n.group??``)}`}),bind:(e,{store:t,props:n})=>wb(t,`groupLabels`,n.group)}),separator:e({selects:X(tO()),role:`separator`,attrs:()=>({"aria-orientation":`horizontal`})}),shortcut:e({selects:X({values:[]}),attrs:()=>({"aria-hidden":`true`,translate:`no`})})}),oO=e=>e,sO={slots:{"context-trigger":oO({props:{id:`id`,disabled:`boolean`,payload:`value`},selects:X({values:[]}),state:(e,{key:t,props:n})=>({open:e.open&&e.trigger===t,disabled:!!n.disabled}),attrs:(e,{key:t,props:n})=>({...r(e.open&&e.trigger===t),"data-disabled":n.disabled?``:void 0}),on:{contextmenu(e,{api:t,key:n,props:r}){if(r.disabled)return;e.preventDefault();let i=e.pointerType,a=e.button!==2&&!e.ctrlKey&&i!==`touch`&&i!==`pen`,o=e.target;t.internal.contextOpen(a?o:{x:e.clientX,y:e.clientY},{event:e,by:a?`keyboard`:i===`touch`?`touch`:`pointer`,key:n,payload:r.payload})}},bind(e,t){let{api:n,store:r,key:i}=t;return db(r),r.get().trigger===null&&r.set({trigger:i}),fD(e,{keys:[],disabled:()=>!!t.props.disabled,onPress:({input:e})=>e===`touch`,onHold:({event:e})=>{let{clientX:r,clientY:a}=e;n.internal.contextOpen({x:r,y:a},{event:e,by:`touch`,key:i,payload:t.props.payload})}})}})}},cO=(e,t,n)=>({id:e,tabindex:`-1`,"aria-checked":String(t),"aria-disabled":n?`true`:void 0,"data-disabled":n?``:void 0,...i(t)});function lO(e,t,n,r,i,a,o,s){let c=()=>t.itemProps(n,r)??o;return t.internal.register(e,{key:i,kind:a,label:()=>c().label??d9(e),disabled:()=>rO(e),activate:e=>s(t,c(),e)})}var uO={slots:{"checkbox-item":oO({props:{value:`string`,label:`string`,disabled:`boolean`,checked:`boolean`,defaultChecked:`boolean`,onCheckedChange:`callback`,closeOnSelect:`boolean`},selects:X({...nO,highlighted:({key:e})=>[e],values:({props:e})=>[e.value]}),role:`menuitemcheckbox`,focus:`roving`,state:(e,{key:t,props:n,api:r})=>({highlighted:e.highlighted===t,disabled:!!n.disabled,checked:r.checkboxValue(n)}),attrs:(e,{id:t,key:n,props:r,api:i})=>cO(`${t}-item-${o(n)}`,i.checkboxValue(r),r.disabled),on:iO,press:({api:e,props:t},n)=>yO(e,t,n),bind:(e,{api:t,key:n,props:r})=>lO(e,t,`checkbox-item`,n,n,`checkbox`,r,yO)}),"radio-group":oO({props:{name:`id`,unnamed:`boolean`,value:`string`,defaultValue:`string`,onValueChange:`callback`},selects:X({...tO(`groupLabels`),values:({props:e})=>[`radio:${e.name}`]}),role:`group`,state:(e,{props:t,api:n})=>({value:n.radioValue(t.name)}),attrs:(e,{id:t,props:n})=>({"aria-labelledby":SD(e,t,n.name)}),bind(e,{api:t,props:n}){queueMicrotask(()=>t.forgetOtherPlace(n.name))}}),"radio-item":oO({props:{group:{kind:`string`,from:`radio-group.name`},value:`string`,label:`string`,disabled:`boolean`,closeOnSelect:`boolean`},selects:X({...nO,highlighted:({key:e,props:t})=>[`${t.group}:${e}`],values:({props:e})=>[`radio:${e.group}`]}),role:`menuitemradio`,focus:`roving`,state:(e,{key:t,props:n,api:r})=>({highlighted:e.highlighted===`${n.group}:${t}`,disabled:!!n.disabled,checked:r.radioValue(n.group)===n.value}),attrs:(e,{id:t,key:n,props:r,api:i})=>cO(`${t}-item-${o(r.group??``)}-${o(n)}`,i.radioValue(r.group)===r.value,r.disabled),on:iO,press:({api:e,props:t},n)=>bO(e,t,n),bind:(e,{api:t,key:n,props:r})=>lO(e,t,`radio-item`,n,`${r.group}:${n}`,`radio`,r,bO)}),"item-indicator":oO({props:{id:`id`,item:`string`,itemKey:`string`,group:`string`,keepMounted:`boolean`},selects:X({...tO(),values:({props:e,api:t})=>[pO(t,e)]}),present:(e,{props:t,api:n})=>!!t.keepMounted||mO(n,t).checked,state:(e,{props:t,api:n})=>mO(n,t),attrs:(e,{props:t,api:n})=>{let{checked:r,disabled:a}=mO(n,t);return{"aria-hidden":`true`,...i(r),"data-disabled":a?``:void 0}},bind:(e,{api:t,props:n})=>mO(t,n).checked?vd(e):void 0})}},dO={slots:{"item-icon":oO({...uw({component:`menu`,item:hD,list:`[role="menu"], [data-slot="menu-content"], [role="menubar"]`,subscribe:e=>e.parentMenu()?.internal.subscribe}),selects:X({values:[]})})}},fO={slots:{arrow:oO({...fC(),selects:X(tO(`open`,`presentation`))})}};function pO(e,t){if(t.item===`checkbox-item`)return t.itemKey;let n=e.itemProps(t.item,t.itemKey);return`radio:${t.group??n?.group}`}function mO(e,t){let n=e.itemProps(t.item,t.itemKey);return n?{checked:t.item===`checkbox-item`?e.checkboxValue(n):e.radioValue(t.group??n.group)===n.value,disabled:!!n.disabled}:{checked:!1,disabled:!1}}function hO(e){let t=getComputedStyle(e);return(parseFloat(t.paddingTop)||0)+(parseFloat(t.borderTopWidth)||0)}var gO=new WeakSet;function _O(e,t,n,r,i=r??ee()){if(n.disabled||e.isPending(t))return;r&&gO.add(r),e.clearError(t);let a=y6(`action`,r),o=[n.onSelect?.(i,{source:a})],s=i.defaultPrevented;!s&&n.value!==void 0&&o.push(e.root().runAction(n.value,r,a));let c=!s&&n.closeOnSelect!==!1,l=o.filter(u6);l.length?e.wait(t,Promise.all(l),()=>c&&e.action(void 0,r)):c&&e.action(void 0,r)}function vO(e,t,n,r,i){r.matches(`a[href]`)&&!i8(i,r)&&r.ownerDocument.defaultView?.addEventListener(`click`,r=>{r===i&&i.defaultPrevented&&!gO.has(i)&&_O(e,t,n(),i,ee())},{once:!0})}function yO(e,t,n){t.disabled||e.setCheckbox(t,n)&&t.closeOnSelect&&e.action(void 0,n)}function bO(e,t,n){if(t.disabled)return;let r=t.group;(e.radioValue(r)===t.value||e.setRadio(r,t.value,n))&&t.closeOnSelect&&e.action(void 0,n)}z();var xO=200,SO=4;function CO({store:e,listbox:t,selection:n,show:r,hide:i,choose:a,setValue:o,prepare:s,searchElement:c,popupKeyDown:l}){let u=!1;function d(r){let i=e.get();if(i.multiple||i.readOnly||Q(i))return!1;let a=t.search(r.key,n.keys()[0]??null);if(!a)return r.key!==` `;let s=t.find(a.key)??a;return t.remember(s.key,s.label,s.value),o(s.value,{reason:`list-navigation`,event:r}),!0}function f(t,n){let{highlighted:r}=e.get();if(t.altKey&&t.key===`ArrowDown`)return;if(t.altKey&&t.key===`ArrowUp`)return m(t);let a=wO(t,{field:!1});if(a!==void 0)return p(t,a);switch(t.key){case`Tab`:return n?i({reason:`focus-out`,event:t,focus:!1}):l(t);case`Escape`:return l(t);case`Enter`:case` `:return h(t,r)}c9(t)&&g(t,r)}function p(e,n){e.preventDefault(),t.move(n,e)}function m(t){let{highlighted:n,multiple:r}=e.get();t.preventDefault(),n!==null&&!r?a(n,t):i({reason:`item-press`,event:t})}function h(e,n){if(e.key===` `&&t.typing()){if(g(e,n))return;t.resetTyping()}e.preventDefault(),n!==null&&wC(t,n,a,e)}function g(e,n){let r=t.search(e.key,n);return r?(e.preventDefault(),t.highlight(r.key,{event:e}),!0):!1}return{onTriggerKeyDown:function(n,i){let{open:a,virtualFocus:o,searchable:c,focusInList:l}=e.get();if(a){o&&!c&&!l&&f(n,i);return}if(n.key===` `&&t.typing()&&(n.preventDefault(),d(n)))return;let u=TO(n.key);u?(n.preventDefault(),r({event:n,by:`keyboard`,focus:u})):i?.tagName!==`BUTTON`&&(n.key===`Enter`||n.key===` `)?(n.preventDefault(),r({event:n,by:`keyboard`})):c9(n)&&n.key!==` `&&(s(),d(n)&&n.preventDefault())},onContentKeyDown:function(e){e.target!==c()&&f(e)},pointerPress:function(n,o){u=!0;let s=!e.get().open;s?r({event:o,by:`pointer`}):i({reason:`trigger-press`,event:o});let c={x:o.clientX,y:o.clientY},l=P(n.ownerDocument,`pointerup`,e=>{l();let r=e.composedPath()[0];if(Y(n,r)||(u=!1),!s)return;let i=e.timeStamp-o.timeStamp>=xO,d=Math.hypot(e.clientX-c.x,e.clientY-c.y)>SO;if(!i&&!d||Y(n,r))return;let f=ce(r,`[role="option"]`),p=f&&t.entries().find(e=>t.element(e.key)===f);p&&a(p.key,e)})},consumePressClick(){let e=u;return u=!1,e}}}function wO(e,{field:t}){return e.key===`PageUp`||!t&&e.key===`Home`?`first`:e.key===`PageDown`||!t&&e.key===`End`?`last`:EC(e,{apple:fe()})}function TO(e){if(e===`ArrowDown`||e===`ArrowUp`)return`selected`;if(e===`Home`)return`first`;if(e===`End`)return`last`}var EO=e=>(e.searchable||e.virtualFocus)&&!e.focusInList,ek=function(e){let{id:t,store:n,options:r,element:i}=e;ep(e,[`highlighted`,`prepared`],e=>e?void 0:{highlighted:null,prepared:!0});let a=`selected`,o,s=()=>i(`trigger`),c=e=>s()?.focus(e),l=()=>w.element()??i(`content`),u=()=>i(`input`),d=()=>EO(n.get()),f=()=>{let{searchable:e,mounted:t,query:r,composingFrom:i}=n.get();return e&&t?i??r:``},p=NaN,m=NaN,h=CC(e,{focus:()=>d()?`virtual`:`real`,showEmpty:()=>n.get().searchable&&n.get().mounted&&!(n.get().composingFrom??n.get().query).trim(),filter:()=>n.get().searchable?r().filter??`contains`:void 0,query:f,contentElement:l}),{change:g,listbox:_,selection:v,setValue:y,needsList:b}=h;pS(n,_,{entry:(e,t)=>v.isSelected(e,t)?`s`:``,selectedKeys:()=>r().isItemEqualToValue?void 0:v.keys(),inputs:()=>[n.get().value]});let x={},S=T6(e,{preset:S3,rules:()=>({dismiss(e,{event:t,focus:n}){if(e===`focus-out`)return s()?.focus({preventScroll:!0}),D({reason:e,event:t,focus:!1});D({reason:e,event:t,focus:n})},onOpenChange(e){e?o=void 0:(_.resetTyping(),n.set({highlighted:null}))},onOpenChangeComplete(e,t){t&&(n.set({focusInList:!1}),n.get().query&&A(``,t.reason))},onShow(){n.get().presentation===`sheet`&&queueMicrotask(O)},open(e,t){let{event:r,by:i}=e;if(Q(n.get()))return;a=e.focus??`selected`;let o=_C(r);n.set({focusInList:o}),t(o?`keyboard`:i??yf(r))}})}),{control:C,popup:w}=S.internal,T=S.internal.presentation,{show:E,hide:D}=C;function O(){let e=_.entries().find(e=>v.isSelected(e.key,e.value)),t=e&&_.element(e.key);t&&b9(t,l())}let k=()=>(S.internal.contentProps().initialFocus??`auto`)!==`auto`;function A(e,t,n,r=!1){return g(`query`,e,{reason:t,event:n,composing:r})?(j(n),!0):!1}function j(e){if(!n.get().open)return;let t=_.firstEnabled()??null;x.settling?.(!0);try{n.get().highlighted!==t&&_.highlight(t,{focus:!1,event:e})}finally{x.settling?.(!1)}x.onHighlightFirst?.(t)}function M(e,t){let r=n.get();if(uS(e)){!Q(r)&&!r.readOnly&&x.choose?.(e,t);return}let i=_.find(e);!i||_.disabled(i)||Q(r)||r.readOnly||(_.remember(e,i.label,i.value),r.multiple?y(v.toggled(e,i.value),{reason:`item-press`,event:t}):(y(i.value,{reason:`item-press`,event:t}),D({reason:`item-press`,event:t})))}function N(){n.get().prepared||n.set({prepared:!0})}let P=CO({store:n,listbox:_,selection:v,show:E,hide:D,choose:M,setValue:y,prepare:N,searchElement:u,popupKeyDown:e=>w.keydown(e)}),F=n.get().value;return n.subscribe(()=>{let{value:e,prepared:t}=n.get();e!==F&&(F=e,!t&&b()&&n.set({prepared:!0}))}),{id:t,...S,getValue:()=>n.get().value,setValue:(e,{reason:t,event:n}={})=>y(e,{reason:t,event:n}),clear:({reason:e,event:t}={})=>y(v.empty(),{reason:e,event:t}),getQuery:()=>n.get().query,setQuery:(e,{reason:t=`imperative`,event:n}={})=>A(e,t,n),focus:()=>c(),internal:{...h.internal,context:e,focusTrigger:c,hooks:x,get icons(){return x.icons},popup:w,presentation:T,show:E,hide:D,choose:M,prepare:N,initialFocus:function(){let e=_.entries().filter(e=>!e.pinned&&!_.disabled(e)),t=e.find(e=>v.isSelected(e.key,e.value)),r=a===`last`?e.at(-1):a===`first`?e[0]:t??e[0];a=`selected`;let i=S.internal.contentProps().initialFocus??`auto`,o=l(),c=i===`auto`||!o?null:r_(o,i),f=(c&&e.find(e=>_.element(e.key)?.contains(c)))??r;return f&&_.highlight(f.key,{focus:!1}),c===null?d()?u()??(n.get().virtualFocus?s():void 0)??l():r?_.element(r.key)??l():l():c},chosenFocus:k,searchElement:u,filterQuery:f,matchQuery:f,setQuery:A,highlightFirst:j,hover(e,t){let{open:r,highlighted:i}=n.get();if(t.pointerType===`touch`)return;let a=p!==t.clientX||m!==t.clientY;if(p=t.clientX,m=t.clientY,!r||_.isItemDisabled(e)||!a&&i!==null)return;let o=_.element(e),s=d()||o?.ownerDocument.activeElement===o;i===e&&s||_.highlight(e,{event:t})},alignedAnchor:function(e){let t=s();if(!t||w.opener()===`touch`)return null;let n=_.entries().find(e=>v.isSelected(e.key,e.value)),r=n&&_.element(n.key);if(!r)return null;let i=t.getBoundingClientRect(),a=e.getBoundingClientRect(),c=r.getBoundingClientRect();o??=c.top-a.top+c.height/2;let l=i.top+i.height/2-o,u=e.ownerDocument.documentElement;return l<8||l+a.height>u.clientHeight-8?null:{getBoundingClientRect:()=>({x:i.x,y:l,width:i.width,height:0})}},triggerElement:s,controlElement:s,onContentKeyDown:P.onContentKeyDown,onTriggerKeyDown:P.onTriggerKeyDown,pointerPress:P.pointerPress,consumePressClick:P.consumePressClick,learnLabels:v.learn,scrollElement:()=>i(`list`)??l(),itemProps:t=>e.props(`item`,t),contentProps:e=>S.internal.contentProps(e),reset(){xx(r().value,r().defaultValue)||y(n.get().initial,{reason:`reset`})},autofill(e){let t=e.toLowerCase(),r=_.entries().find(e=>e.key.toLowerCase()===t||e.label.toLowerCase()===t);r&&!n.get().multiple&&y(r.value,{reason:`item-press`})}}}},tk=.5;function nk(e,t,n){let r=e.ownerDocument.defaultView,i=0,a=0,o=()=>{r.cancelAnimationFrame(i),i=0},s=()=>{let r=(t<0?n.scrollTop:n.scrollHeight-n.clientHeight-n.scrollTop)<1;e.hidden!==r&&(e.hidden=r),r&&o()},c=e=>{n.scrollTop+=t*tk*(a?e-a:16),a=e,i=r.requestAnimationFrame(c)},l=e=>{e.pointerType!==`touch`&&!i&&(a=0,i=r.requestAnimationFrame(c))};s();let u=typeof ResizeObserver>`u`?void 0:new ResizeObserver(s);u?.observe(n);let d=new MutationObserver(s);return d.observe(n,{childList:!0,subtree:!0,attributeFilter:[`hidden`]}),n.addEventListener(`scroll`,s,{passive:!0}),e.addEventListener(`pointerenter`,l),e.addEventListener(`pointerleave`,o),()=>{o(),u?.disconnect(),d.disconnect(),n.removeEventListener(`scroll`,s),e.removeEventListener(`pointerenter`,l),e.removeEventListener(`pointerleave`,o)}}function rk(e){return{attrs:()=>({"aria-hidden":`true`}),bind(t,{api:n}){let r,i=!0;return queueMicrotask(()=>{let a=n.internal.scrollElement();i&&a&&(r=nk(t,e,a))}),()=>{i=!1,r?.()}}}}s(),z(),gs();var ik=e=>_S(e.value).length>0;function ak(e,t){return{open:e.open,disabled:Q(e)||!!t.disabled,readOnly:e.readOnly,required:e.required,placeholder:!ik(e)}}function ok(e,t,n,r){return{highlighted:e.highlighted===t,selected:r.internal.selection.isSelected(t,n.value),disabled:!!n.disabled}}function sk(e,{api:t}){return{open:e.open,presentation:e.presentation,multiple:e.multiple,items:t.internal.listbox.visibleData()?.list??bS,status:e.status}}function ck(e,t,n){if(e.labeled)return{"aria-labelledby":`${t}-label`};let r=e.open&&e.labeled===!1?n.internal.triggerElement():void 0,i=r&&Tg(r)||void 0;return{"aria-labelledby":i?void 0:`${t}-trigger`,"aria-label":i}}var lk={open:[],mounted:[],value:[],initial:[],trigger:[],prepared:[],listed:[],labeled:[],multiple:[],disabled:[],readOnly:[],required:[],name:[],form:[],autoComplete:[],formDisabled:[],placeholder:[],items:[],labels:[],icons:[],pageLocale:[],query:[],composingFrom:[],searchable:[],focusInList:[],virtualFocus:[],status:[],mounts:[],settled:[],presentation:[],groupLabels:[],payload:[],titled:[],named:[],described:[],modal:[]},uk=e=>e.searchable&&!e.focusInList,dk=e=>({root:e(oC({focusOnSelfClick:!0})),label:e({attrs:(e,{id:t})=>({id:`${t}-label`,...CS(e)}),press:({api:e})=>e.focus(),bind:(e,{store:t})=>Tb(t,`labeled`)}),trigger:e({role:`combobox`,focus:`native`,keys:e=>e.virtualFocus?[...xS,`Home`,`End`,`Enter`,` `,`Tab`,`typeahead`]:[`ArrowDown`,`ArrowUp`,`Home`,`End`,`Enter`,` `,`typeahead`],props:{disabled:`boolean`,named:{kind:`boolean`,from:`field`}},state:(e,{props:t})=>ak(e,t),attrs:(e,{id:t,props:n})=>{let{disabled:i,placeholder:a}=ak(e,n);return{id:`${t}-trigger`,type:`button`,"aria-haspopup":`listbox`,"aria-expanded":String(e.open),"aria-controls":e.mounted?`${t}-${e.listed?`list`:`content`}`:void 0,"aria-labelledby":e.labeled||e.labeled===null&&!n.named?`${t}-label`:void 0,"aria-readonly":e.readOnly?`true`:void 0,"aria-required":e.required?`true`:void 0,disabled:i?``:void 0,"data-placeholder":a?``:void 0,...r(e.open),...CS(e),"data-disabled":i?``:void 0}},direct:xT([`aria-labelledby`]),live:bT((e,{api:t})=>({"aria-activedescendant":e.virtualFocus&&!e.searchable?t.internal.activeDescendant(e):void 0})),on:{keydown:(e,{api:t,el:n})=>t.internal.onTriggerKeyDown(e,n),pointerdown(e,{api:t,el:n,props:r,store:i}){e.button!==0||e.pointerType===`touch`||r.disabled||Q(i.get())||t.internal.pointerPress(n,e)},pointerenter:(e,{api:t})=>t.internal.prepare(),focusin:(e,{api:t})=>t.internal.prepare()},press({api:e,props:t,store:n},r){t.disabled||e.internal.consumePressClick()||(n.get().open?e.internal.hide({reason:`trigger-press`,event:r}):e.internal.show({event:r,reason:`trigger-press`}))},bind(e,{api:t,id:n,store:r}){Eb(r,`labeled`),p7(e,e=>r.set({pageLocale:e})),queueMicrotask(()=>t.internal.needsList()&&t.internal.prepare())}}),value:e({props:{placeholder:`string`,maxLabels:`number`,getMoreLabel:`value`,text:`boolean`},state:(e,{api:t,props:n})=>{let r=t.internal.selection.labels();return{value:e.value,label:gS(r,n,m7(e)),labels:r,placeholder:r.length===0}},attrs:(e,{id:t})=>({id:`${t}-value`,"data-placeholder":ik(e)?void 0:``}),bind(e,{api:t,store:n,props:r}){if(!r.text)return;let i=()=>{let i=t.internal.selection.labels(),a=i.length?gS(i,r,m7(n.get())):r.placeholder??n.get().placeholder??``;e.textContent!==a&&(e.textContent=a)};return i(),n.subscribe(i)}}),content:e({props:{side:`string`,align:`string`,sideOffset:`number`,alignOffset:`number`,collisionPadding:`number`,arrowPadding:`number`,container:`value`,anchor:`string`,alignItemWithTrigger:`boolean`,initialFocus:`string`,finalFocus:`string`,keepMounted:`boolean`},connect:yu,state:sk,present:(e,{props:t})=>e.mounted||!!t.keepMounted||e.prepared,role:e=>e.listed?void 0:`listbox`,roles:[`listbox`],keys:e=>uk(e)?[...xS,`Enter`,`Tab`]:[...xS,`Home`,`End`,`Enter`,` `,`Tab`,`typeahead`],attrs:(e,{id:t,api:n})=>({...ip(e,t),"aria-multiselectable":!e.listed&&e.multiple?`true`:void 0,...e.listed?void 0:ck(e,t,n),"aria-busy":!e.listed&&e.status===`loading`?`true`:void 0,"data-presentation":e.presentation}),on:{keydown(e,{api:t,el:n}){xu(n,e)&&t.internal.onContentKeyDown(e)}},bind(e,t){let{internal:n}=t.api;return gT(e,t.key,t.store,n,{part:t,anchor:n.triggerElement,aligned:()=>!!n.contentProps(t.key).alignItemWithTrigger&&n.alignedAnchor(e)})}}),viewport:e({present:e=>e.presentation===`sheet`}),item:e({role:`option`,focus:e=>EO(e)?`active-descendant`:`roving`,props:{label:`string`,disabled:`boolean`,index:`number`,value:`key`,group:{kind:`string`,from:`group.id`}},selects:X({highlighted:({key:e})=>[e],listing:({key:e})=>[e],...lk}),state:(e,{key:t,props:n,api:r})=>ok(e,t,n,r),attrs:(e,{id:t,key:n,props:r,api:i})=>{let{selected:a,disabled:s}=ok(e,n,r,i);return{id:`${t}-option-${o(n)}`,tabindex:`-1`,"aria-selected":String(a),"aria-disabled":s?`true`:void 0,...TS(r.index,i.internal.listbox),hidden:i.internal.listbox.matches(n,r)?void 0:``,"data-selected":a?``:void 0,"data-disabled":s?``:void 0}},direct:xT([`hidden`]),live:bT((e,{key:t})=>({"data-highlighted":e.highlighted===t?``:void 0})),on:{pointermove:(e,{api:t,key:n})=>t.internal.hover(n,e),pointerdown:(e,t)=>EO(t.store.get())&&ww(e,t),mousedown:(e,t)=>EO(t.store.get())&&ww(e,t)},press:({api:e,key:t},n)=>e.internal.choose(t,n),bind(e,t){return eC(e,t)}}),group:e(tC()),"group-label":e(dC()),separator:e(rC()),"scroll-up-arrow":e(rk(-1)),"scroll-down-arrow":e(rk(1)),"form-input":e(cC(`form-input`)),"value-input":e(lC())}),fk=e=>e,pk={slots:{list:fk({role:`listbox`,keys:{none:`The content around it handles them.`},state:sk,attrs:(e,{id:t,api:n})=>({id:`${t}-list`,"aria-multiselectable":e.multiple?`true`:void 0,...ck(e,t,n),"aria-busy":e.status===`loading`?`true`:void 0}),bind:(e,{store:t})=>Tb(t,`listed`)}),input:fk({role:`combobox`,focus:`native`,keys:{none:`The content around it handles them as they bubble from the field.`},state:e=>({open:e.open,disabled:Q(e)}),attrs:(e,{id:t})=>({id:`${t}-input`,type:`text`,value:e.query,autocomplete:`off`,autocapitalize:`none`,spellcheck:`false`,"aria-autocomplete":`list`,"aria-expanded":String(e.open),"aria-controls":`${t}-list`,disabled:Q(e)?``:void 0}),live:bT((e,{api:t})=>({"aria-activedescendant":t.internal.activeDescendant(e)})),on:{keydown(e,{api:t,store:n}){if(I(e))return;let{highlighted:r,multiple:i}=n.get();if(e.altKey&&e.key===`ArrowUp`){e.preventDefault(),r!==null&&!i?t.internal.choose(r,e):t.internal.hide({reason:`item-press`,event:e});return}let a=wO(e,{field:!0});if(a!==void 0)e.preventDefault(),t.internal.listbox.move(a,e);else switch(e.key){case`Tab`:case`Escape`:return t.internal.popup.keydown(e);case`Enter`:e.preventDefault(),r!==null&&wC(t.internal.listbox,r,t.internal.choose,e)}},input:(e,{api:t,store:n})=>t.internal.setQuery(e.target.value,`input-change`,e,bw(n,e,t.internal.filterQuery)),compositionend:(e,{api:t,store:n})=>{let r=e.target.value;r===n.get().query?(xw(t.internal.context,n,`query`,r,e),t.internal.highlightFirst(e)):t.internal.setQuery(r,`input-change`,e)}},bind(e,{api:t,id:n,store:r}){r.set({searchable:!0});let i=e,a=!1,o=()=>{!a&&i.value!==r.get().query&&(i.value=r.get().query)},s=()=>{a=!0,setTimeout(()=>{a=!1})};i.addEventListener(`input`,s,{capture:!0}),o();let c=r.subscribe(o);return()=>{c(),i.removeEventListener(`input`,s,{capture:!0}),queueMicrotask(()=>!t.internal.searchElement()&&r.set({searchable:!1}))}}})},extend(e){let{store:t,listbox:n,hooks:r,context:i,options:a,filterQuery:o,highlightFirst:s}=e.internal,c,l=!1,u=t.get().highlighted,d={items:t.get().items,mounts:t.get().mounts};r.settling=e=>{l=e},r.onHighlightFirst=e=>{c=e},t.subscribe(()=>{let e=t.get();(!e.open||e.highlighted!==u&&e.highlighted&&!l)&&(c=void 0),u=e.highlighted,(e.items!==d.items||e.mounts!==d.mounts)&&(d={items:e.items,mounts:e.mounts},queueMicrotask(()=>{let{open:e,searchable:r,highlighted:i}=t.get();if(!e||!r)return;let a=i!==null&&n.entries().some(e=>e.key===i);(i===null?c!==void 0:!a||i===c)&&s()}))}),yC({store:t,query:o,count:()=>n.count(),loading:()=>t.get().status===`loading`,shown:()=>t.get().open&&t.get().searchable,silent:()=>tm(i,`status`).length>0,empty:()=>tm(i,`empty`).length>0,announcement:()=>a().announcement,onDestroy:i.onDestroy})}},mk={slots:{"item-text":fk(gC())}},hk={slots:{"item-indicator":fk(uC())}},gk={slots:{empty:fk(iC())}},_k={slots:{status:fk(aC())}},vk={slots:{clear:fk({props:{keepMounted:`boolean`},present:(e,{props:t})=>!!t.keepMounted||ik(e)&&!SS(e),state:e=>({disabled:SS(e)}),attrs:e=>({type:`button`,disabled:Q(e)?``:void 0,"data-disabled":SS(e)?``:void 0}),press({api:e}){e.internal.focusTrigger({preventScroll:!0}),e.clear({reason:`clear-press`})}})}},yk={slots:{arrow:fk(fC())}},bk=hE({focus:`roving`}),xk=fw({component:`select`,...mw,register:hw}),Sk=e=>e.transform!==`none`||e.translate!==`none`||e.scale!==`none`||e.rotate!==`none`;function Ck(e,t){for(let n=e;n&&n!==t;){if(n!==e&&(n.scrollLeft||n.scrollTop)||Sk(getComputedStyle(n)))return!0;n=n.parentElement}return!1}function wk(e,t){let n={x:e.offsetLeft+t.clientLeft,y:e.offsetTop+t.clientTop};if(t===e.ownerDocument.body||Ck(e,t))return n;let r=e.getBoundingClientRect(),i=t.getBoundingClientRect(),a=Ek(t),o=(r.left-i.left)*a.width/i.width+t.scrollLeft,s=(r.top-i.top)*a.height/i.height+t.scrollTop;return{x:Math.abs(o-n.x)<1?o:n.x,y:Math.abs(s-n.y)<1?s:n.y}}function Tk(e){let t=0,n=0;for(let r=e;r;r=r.offsetParent){let e=r.offsetParent;if(!e){t+=r.offsetLeft,n+=r.offsetTop;continue}let i=wk(r,e);t+=i.x,n+=i.y}return{x:t,y:n}}function Ek(e){let t=getComputedStyle(e),n=(...e)=>e.reduce((e,n)=>e+(parseFloat(t.getPropertyValue(n))||0),0),r=t.boxSizing!==`border-box`,i=parseFloat(t.width)+(r?n(`padding-left`,`padding-right`,`border-left-width`,`border-right-width`):0),a=parseFloat(t.height)+(r?n(`padding-top`,`padding-bottom`,`border-top-width`,`border-bottom-width`):0);return{width:Number.isFinite(i)?i:e.offsetWidth,height:Number.isFinite(a)?a:e.offsetHeight}}function eA(e){let t=getComputedStyle(e),n=Ek(e),r=(e,n)=>(parseFloat(t.getPropertyValue(e))||0)+(parseFloat(t.getPropertyValue(n))||0),i=(e,t,n,r)=>{let i=e-t;return Math.abs(i-r)<1?i:i-Math.max(0,n-r-Math.round(t))};return{width:e.scrollWidth>e.clientWidth?e.scrollWidth:i(n.width,r(`border-left-width`,`border-right-width`),e.offsetWidth,e.clientWidth),height:e.scrollHeight>e.clientHeight?e.scrollHeight:i(n.height,r(`border-top-width`,`border-bottom-width`),e.offsetHeight,e.clientHeight)}}function tA(e,t){let n=Tk(e),r=Tk(t),i=n.x-r.x-t.clientLeft,a=n.y-r.y-t.clientTop,{width:o,height:s}=Ek(e),c=eA(t);return{left:i,top:a,width:o,height:s,right:c.width-(i+o),bottom:c.height-(a+s)}}function nA(e){let t,n,r=n=>{n!==t&&(t=n,e.onChange())},i=t=>{if(t.pointerType===`touch`||!e.enabled())return;let n=e.itemOf(t.target);n&&!n.matches(`[disabled], [aria-disabled="true"]`)&&r(n)},a=()=>r(void 0),o=()=>{n?.removeEventListener(`pointerover`,i),n?.removeEventListener(`pointerleave`,a),n=void 0};return{hovered:()=>e.enabled()&&t&&n?.contains(t)?t:void 0,listen(){let r=e.list()??void 0;r!==n&&(o(),t=void 0,r?.addEventListener(`pointerover`,i),r?.addEventListener(`pointerleave`,a),n=r)},stop:o}}var rA=new Set;function iA(e){rA.size||queueMicrotask(aA),rA.add(e)}function aA(){let e=[...rA];rA.clear(),e.map(e=>e()).forEach(e=>e?.())}function oA(e){let t=()=>{let t=e.list();if(t?.checkVisibility?.()===!1)return;let n=r.hovered()??e.active(),i=n&&t?tA(n,t):void 0;return()=>e.write(i)},n=()=>t()?.(),r=nA({list:e.list,itemOf:t=>{let n=t.closest(e.itemSelector);return n&&e.list()?.contains(n)?n:void 0},enabled:e.followHover,onChange:n}),i=typeof ResizeObserver>`u`?void 0:new ResizeObserver(n),a=new Set,o=!0,s=()=>{if(!o)return;let n=e.list(),s=new Set(n?[n,...n.querySelectorAll(e.itemSelector)]:[]);for(let e of a)s.has(e)||(a.delete(e),i?.unobserve(e));for(let e of s)a.has(e)||(a.add(e),i?.observe(e));r.listen(),iA(t)},c=e.subscribe(s),l=typeof MutationObserver>`u`?void 0:new MutationObserver(n),u=e.list(),d=u&&(u.ownerDocument.documentElement??globalThis.document?.documentElement);return d&&l?.observe(d,{attributeFilter:[`dir`],subtree:!0}),queueMicrotask(s),()=>{o=!1,rA.delete(t),c(),i?.disconnect(),l?.disconnect(),r.stop()}}function sA(e,t,n){if(!e||!t)return`none`;let[r,i]=n===`vertical`?[e.top,t.top]:[e.left,t.left];return i===r?`none`:n===`vertical`?i>r?`down`:`up`:i>r?`right`:`left`}var cA=[`left`,`right`,`top`,`bottom`,`width`,`height`];function lA(e,t){for(let n of cA)t?e.style.setProperty(`--active-tab-${n}`,`${t[n]}px`):e.style.removeProperty(`--active-tab-${n}`);e.toggleAttribute(`data-visible`,t!==void 0)}var uA=e=>e,dA={slots:{"tab-icon":uA(uw({component:`tabs`,item:`[role="tab"]`,list:`[role="tablist"]`}))}},fA={slots:{indicator:uA({role:`presentation`,props:{followHover:`boolean`},state:(e,{api:t})=>({orientation:t.internal.orientation(),direction:e.direction}),attrs:(e,{api:t})=>({"data-orientation":t.internal.orientation(),"data-activation-direction":e.direction}),bind(e,t){let{api:n,store:r}=t,i=r.get().value;return oA({followHover:()=>!!t.props.followHover,list:()=>n.internal.listElement()??e.parentElement,active:()=>{let{value:e}=r.get();return e===null?void 0:n.internal.tabElement(e)},itemSelector:`[role="tab"]`,subscribe(t){let a=r.subscribe(()=>{r.get().value!==i&&(i=r.get().value,e.setAttribute(`data-activation-direction`,r.get().direction),t())}),o=n.internal.onTabsChange(t);return()=>{a(),o()}},write:t=>lA(e,t)})}})}},pA=e=>e,mA={slots:{arrow:h8(pA)}},hA={slots:{shortcut:mb(pA,e=>e.shortcut)}};l2();var gA=8;function _A(e,t,n){return e===`up`?-n:e===`down`?n:e===`left`?-t:t}function vA(e){return Math.sign(e)*4*Math.log1p(Math.abs(e)/4)}function yA(e,t,n,r){let i=(e,t,n)=>e<0&&r.includes(t)||e>0&&r.includes(n)?e:vA(e);return n===`x`?{x:i(e,`left`,`right`),y:0}:{x:0,y:i(t,`up`,`down`)}}function bA({x:e,y:t,velocityX:n,velocityY:r,directions:i,threshold:a=40,flick:o=.3}){for(let s of i){let i=_A(s,e,t),c=_A(s,n,r);if(i>=a||i>gA&&c>=o)return s}return null}function xA(e,t,n){if(Math.hypot(e,t)<gA)return;let r=Math.abs(e)>Math.abs(t)?`x`:`y`;return(r===`x`?n.some(e=>e===`left`||e===`right`):n.some(e=>e===`up`||e===`down`))?r:null}function SA(e,t,n,r,i){let a={x:n.clientX,y:n.clientY},o=s2(),s=s2();o.add(n.timeStamp,a.x),s.add(n.timeStamp,a.y);let c=`x`;e.startOnMove(t,n,{pick(e){let t=xA(e.clientX-a.x,e.clientY-a.y,r);if(t!==void 0)return t!==null&&(o.add(e.timeStamp,e.clientX),s.add(e.timeStamp,e.clientY),c=t,i.onStart(c),!0)},onMove:({x:e,y:t,event:n})=>{o.add(n.timeStamp,e),s.add(n.timeStamp,t),i.onMove(yA(e-a.x,t-a.y,c,r))},onEnd:(e,t)=>{let n=e.clientX-a.x,l=e.clientY-a.y,u=t?null:bA({x:c===`x`?n:0,y:c===`y`?l:0,velocityX:o.velocity(e.timeStamp),velocityY:s.velocity(e.timeStamp),directions:r});i.onEnd(u,e)}})}z(),or();var CA=`@layer ui-sdk {
:where([data-slot="toast-region"]) { position: fixed; z-index: 2147483000; display: flex; flex-direction: column; max-width: 100vw }
:where([data-slot="toast-region"][data-side="bottom"]) { bottom: calc(var(--keyboard-inset, 0px) + env(safe-area-inset-bottom, 0px)) }
:where([data-slot="toast-region"][data-side="top"]) { top: env(safe-area-inset-top, 0px) }
:where([data-slot="toast-region"][data-align="start"]) { inset-inline-start: env(safe-area-inset-left, 0px) }
:where([data-slot="toast-region"][data-align="end"]) { inset-inline-end: env(safe-area-inset-right, 0px) }
:where([data-slot="toast-region"][data-align="center"]) { left: 50%; translate: -50% 0 }
:where([data-slot="toast-list"]) { margin: 0; padding: 0; list-style: none }
}`;function wA(e){yn(e,`ui-sdk-toast-defaults`,CA)}function TA(e,t,n){let r=[e===`top`?`up`:`down`];return t===`end`&&r.push(n?`left`:`right`),t===`start`&&r.push(n?`right`:`left`),r}function EA(e,t){let n=0,r=0,i=new Map;for(let a of e){if(a.leaving)continue;i.set(a.id,{index:a.index,offset:n});let e=t.get(a.id)??0;n+=e,r+=e}let a=e.find(e=>!e.leaving);return{layout:i,total:r,front:a?t.get(a.id):0}}function ej(e){let{style:t}=e,n=t.getPropertyValue(`height`),r=t.getPropertyPriority(`height`);t.setProperty(`height`,`auto`,`important`);let i=getComputedStyle(e),a=parseFloat(i.height);if(i.boxSizing!==`border-box`)for(let e of[`Top`,`Bottom`])a+=parseFloat(i[`padding${e}`])+parseFloat(i[`border${e}Width`]);return t.setProperty(`height`,n,r),getComputedStyle(e).height,a}function tj(e,t,n){Number.isNaN(n)?e.style.removeProperty(t):e.style.setProperty(t,`${n}px`)}function nj(e,t,n){let r=e.indexOf(t),i=e.filter(e=>e!==t);return i.length?i[Math.min(Math.max(r,0),i.length-1)]:n}function rj(e){let t=e.target?.ownerDocument;if(!t)return!1;let{clientX:n,clientY:r}=e,i=t.caretPositionFromPoint?.(n,r),a=i?i.offsetNode:t.caretRangeFromPoint?.(n,r)?.startContainer;if(a?.nodeType!==Node.TEXT_NODE)return!1;for(let e=a.parentElement;e;e=e.parentElement){let{userSelect:t,webkitUserSelect:n}=getComputedStyle(e),r=t||n;if(r===`none`)return!1;if(r&&r!==`auto`)break}let o=t.createRange();return o.selectNodeContents(a),Array.from(o.getClientRects()).some(e=>n>=e.left&&n<=e.right&&r>=e.top&&r<=e.bottom)}function ij(e,t){let n=e.ownerDocument,r=n.defaultView??window,i=()=>t.away(`page-hide`,n.visibilityState===`hidden`),a=[P(e,`pointerenter`,e=>e.pointerType!==`touch`&&t.hover(!0)),P(e,`pointerleave`,e=>e.pointerType!==`touch`&&t.hover(!1)),P(e,`focusin`,n=>{let r=n.relatedTarget;t.focus(!0,r&&!e.contains(r)?r:void 0)}),P(e,`focusout`,r=>{let i=r.relatedTarget;i?!e.contains(i)&&t.focus(!1):queueMicrotask(()=>(!n.hasFocus()||!e.contains(n.activeElement))&&t.focus(!1))}),P(r,`blur`,()=>setTimeout(()=>n.activeElement?.tagName!==`IFRAME`&&t.away(`window-blur`,!0))),P(r,`focus`,()=>t.away(`window-blur`,!1))];return n.addEventListener(`visibilitychange`,i),n.visibilityState===`hidden`&&t.away(`page-hide`,!0),()=>{a.forEach(e=>e()),n.removeEventListener(`visibilitychange`,i)}}function aj(e,t=()=>Date.now(),n=()=>{}){let r=new Map,i=new Set,a=[];function o(e){e.startedAt!==void 0&&(clearTimeout(e.timer),e.remaining-=t()-e.startedAt,e.startedAt=void 0,e.timer=void 0)}function s(i,a){a.startedAt===void 0&&Number.isFinite(a.remaining)&&(a.startedAt=t(),a.timer=setTimeout(()=>{a.startedAt=void 0,a.timer=void 0,a.remaining=0,e(i)===!1&&r.get(i)===a&&(a.remaining=a.duration,n(i),c())},Math.max(0,a.remaining)))}function c(){let e=new Set(a.map(e=>e.id));for(let[t,n]of r)e.has(t)||o(n);for(let e of a){let t=r.get(e.id);t&&t.version===e.version||(t&&o(t),t={version:e.version,duration:e.duration,remaining:e.duration},r.set(e.id,t),n(e.id)),i.size||e.held?o(t):s(e.id,t)}}return{update(e,t){a=e;for(let[e,n]of r)t.has(e)||(o(n),r.delete(e));c()},pause(e){i.has(e)||(i.add(e),c())},resume(e){i.delete(e)&&c()},isPaused:()=>i.size>0,remaining(e){let n=r.get(e);if(n)return n.startedAt===void 0?n.remaining:n.remaining-(t()-n.startedAt)},duration:e=>r.get(e)?.duration,destroy(){for(let e of r.values())o(e);r.clear()}}}Ea();var oj=0,sj=0;function cj(e){return!e||typeof e!=`object`||Object.getPrototypeOf(e)!==Object.prototype?!1:!(`$$typeof`in e)&&!(`__v_isVNode`in e)}var lj=()=>globalThis[Symbol.for(`ui-sdk.toaster-internals@1`)]??=new WeakMap;function uj(e){let t=lj().get(e);if(!t)throw Error(`Expected a toaster from createToaster().`);return t}var dj=globalThis[Symbol.for(`ui-sdk.toast@1`)]??=function({duration:e=5e3,overlays:t=y8}={}){let n=[],r=new Set,i=0,a=!1,o=()=>r.forEach(e=>e());function s(e,t){return{...cj(e)?e:{title:e},...t}}function c(t,n){let r=t.type??n?.type??`default`,i=!!n&&r!==n.type;return{...n,...t,id:t.id??n?.id??`toast-${++oj}`,type:r,duration:t.duration??(i?void 0:n?.duration)??(r===`loading`?1/0:e),priority:t.priority??(i?void 0:n?.priority)??(r===`error`?`assertive`:`polite`),version:(n?.version??0)+1,order:n?.order??++sj}}function l(e){let r=e.id?n.find(t=>t.id===e.id):void 0;if(r)return u(r.id,e),r.id;let s=c(e);return n=[s,...n],!a&&!i&&(a=!0,t.mount(`toaster`,{toaster:f},()=>i>0)),o(),s.id}function u(e,t){let r=n.findIndex(t=>t.id===e);if(r===-1)return!1;let i=[...n];return i[r]=c({...s(t),id:e},n[r]),n=i,o(),!0}function d(e,t,r){let i=n.find(t=>t.id===e);if(!i)return!1;let a=ya({reason:t,event:r},y6(t,r));return i.onDismiss?.(a),!a.canceled&&(n=n.filter(e=>e!==i),o(),!0)}function f(e,t){return l(s(e,t))}let p=e=>(t,n)=>l({...s(t,n),type:e}),m={success:p(`success`),error:p(`error`),info:p(`info`),warning:p(`warning`),loading:p(`loading`),promise(e,t,n){let r=l({...s(t.loading,n),type:`loading`}),i=(e,t,n)=>{if(t===void 0)return d(r,`imperative`);let i=typeof t==`function`?t(n):t;u(r,{...s(i),type:e})},a;try{a=typeof e==`function`?e():e}catch(e){a=Promise.reject(e)}return a.then(e=>i(`success`,t.success,e),e=>i(`error`,t.error,e)),r},update:u,dismiss(e){for(let t of e===void 0?n:n.filter(t=>t.id===e))d(t.id,`imperative`)},toasts:()=>n,subscribe(e){return r.add(e),()=>{r.delete(e)}}};return Object.assign(f,m),lj().set(f,{close:d,attachRegion(e){if(!e)return()=>{};i++,o();let t=!0;return()=>{t&&(t=!1,i--,o())}},hasPlacedRegion:()=>i>0}),f}();a6(),z(),vv(),G(),hf(),b2();var fj=(e,t)=>e.find(e=>e.toast.id===t),pj=e=>e.alwaysExpanded||e.hovered||e.focused,mj=e=>e.some(e=>!e.leaving),hj=(e,t)=>!t.leaving&&Number.isFinite(t.toast.duration)&&(e.paused||e.held.includes(t.toast.id)),gj=e=>e.reduce((e,t)=>e?`${e}${/[.!?…。！？]$/u.test(e)?` `:`. `}${t}`:t,``),_j=e=>({items:[],toaster:e.toaster??dj,side:e.side??`bottom`,align:e.align??`end`,maxVisible:e.maxVisible??3,alwaysExpanded:!!e.expanded,shortcut:e.shortcut===void 0?`F6`:e.shortcut,label:e.label,pauseOnHover:e.pauseOnHover??!0,pauseOnWindowBlur:e.pauseOnWindowBlur??!0,hovered:!1,focused:!1,paused:!0,held:[],buttons:{}}),vj=e=>({toaster:e.toaster??dj,side:e.side??`bottom`,align:e.align??`end`,maxVisible:e.maxVisible??3,alwaysExpanded:!!e.expanded,shortcut:e.shortcut===void 0?`F6`:e.shortcut,label:e.label,pauseOnHover:e.pauseOnHover??!0,pauseOnWindowBlur:e.pauseOnWindowBlur??!0}),yj=function(e){let{store:t,options:n,onDestroy:r,element:i}=e,a=f2(r),o=b6(),s=()=>t.get().toaster,c=n(),l={},u=aj(e=>w(e,`timeout`),void 0,e=>{R(e),l.restarted?.(e)}),d=new Map,f=new Set,p,m,h=new Map,g=new Map,_=new Map,v=null,y=!1,b,x=new Set,S=!1,C=!1,w=(e,t,n)=>uj(s()).close(e,t,n);p6(e,()=>{let{buttons:e}=t.get();for(let t in e)if(e[t].pending)return!0;return!1});function T(){let{items:e,maxVisible:n}=t.get(),r=s().toasts(),i=r.slice(0,Math.max(0,n)),a=new Set(i.map(e=>e.id)),o=e.filter(e=>!a.has(e.toast.id)).map(e=>e.leaving?e:{...e,leaving:!0}),c=[...i.map((e,t)=>({toast:e,index:t,leaving:!1})),...o].sort((e,t)=>t.toast.order-e.toast.order);t.set({items:c}),E();for(let e of i)d.get(e.id)!==e.version&&(d.set(e.id,e.version),f.add(e.id));let l=new Set(r.map(e=>e.id));for(let e of d.keys())l.has(e)||d.delete(e);f.size&&O()}function E(){let{items:e,held:n}=t.get(),r=e.filter(e=>!e.leaving);u.update(r.map(({toast:e})=>({id:e.id,version:e.version,duration:e.duration,held:n.includes(e.id)})),new Set(s().toasts().map(e=>e.id)))}function D(e){let t=[i(`title`,e.id),i(`description`,e.id)].filter(e=>!!e&&!e.hidden);if(t.length)return gj(t.map(e=>u9(e).trim()).filter(Boolean));let n=i(`root`,e.id);return n?u9(n).trim():gj([e.title,e.description].filter(e=>typeof e==`string`))}function O(){let e=Date.now();m??=e,clearTimeout(p),p=setTimeout(k,Math.max(0,Math.min(100,m+400-e)))}function k(){p=void 0,m=void 0;let e={polite:[],assertive:[]};for(let n of t.get().items){if(n.leaving||!f.has(n.toast.id))continue;let t=D(n.toast);t&&e[n.toast.priority].push(t)}f.clear();for(let t of[`assertive`,`polite`])e[t].length&&t6(gj(e[t]),{priority:t})}function A(e){h.delete(e);let{items:n}=t.get();n.some(t=>t.leaving&&t.toast.id===e)&&t.set({items:n.filter(t=>!(t.leaving&&t.toast.id===e))}),fj(t.get().items,e)||I(e),V(e)}function j(){for(let e of t.get().items){let n=e.toast.id,r=h.get(n);if(!e.leaving){r&&(r(),h.delete(n),V(n));continue}if(r)continue;let a=i(`root`,n);a?(a.contains(J(a.ownerDocument))&&M(a),t.get().hovered&&b===n&&x.add(n),h.set(n,Td(a,()=>A(n)))):(h.set(n,()=>{}),queueMicrotask(()=>A(n)))}N()}function M(n){let{items:r}=t.get();nj(tm(e,`root`).filter(({el:e,key:t})=>e===n||!fj(r,t)?.leaving).map(({el:e})=>e),n,v?.isConnected?v:void 0)?.focus({preventScroll:!0})}function N(){let e=i(`region`);if(!e)return;let{items:n}=t.get(),r=EA(n.map(e=>({id:e.toast.id,index:e.index,leaving:e.leaving})),g);r.front!==void 0&&tj(e,`--toast-front-height`,r.front),tj(e,`--toast-stack-height`,r.total),e.style.setProperty(`--toast-count`,String(r.layout.size));for(let[e,t]of r.layout){let n=i(`root`,e);if(!n)continue;n.style.setProperty(`--toast-index`,String(t.index)),tj(n,`--toast-offset`,t.offset);let r=g.get(e);r!==void 0&&tj(n,`--toast-height`,r)}}function F(e,n,r){let i={...t.get().buttons};r?(i[e]=r,_.set(e,n)):(delete i[e],_.delete(e)),t.set({buttons:i})}function I(e){let n=[..._].filter(([,t])=>t===e).map(([e])=>e);if(!n.length)return;let r={...t.get().buttons};for(let e of n)delete r[e],_.delete(e);t.set({buttons:r})}function L(e,n){let{held:r}=t.get();r.includes(e)!==n&&(t.set({held:n?[...r,e]:r.filter(t=>t!==e)}),E())}function R(e,t=i(`root`,e)){let n=u.duration(e)??1/0;Number.isFinite(n)?t?.style.setProperty(`--toast-duration`,`${n}ms`):t?.style.removeProperty(`--toast-duration`)}function ee(){let n=i(`region`);if(!n)return!1;let r=J(n.ownerDocument);if(r&&n.contains(r))return z(),!0;let a=tm(e,`root`).find(({key:e})=>!fj(t.get().items,e)?.leaving);return a?(v=r===n.ownerDocument.body?null:r,y=!0,a.el.focus({preventScroll:!0}),!0):!1}function z(){if(y=!1,v?.isConnected){v.focus({preventScroll:!0});return}let e=i(`region`),t=e&&J(e.ownerDocument);t&&e.contains(t)&&t.blur()}function B(e){t.set({hovered:e}),e&&t.get().pauseOnHover?U(`item-hover`):W(`item-hover`)}function V(e){x.delete(e)&&!x.size&&S&&B(!1)}function U(e){u.pause(e),t.set({paused:u.isPaused()})}function W(e){u.resume(e),t.set({paused:u.isPaused()})}function G(e){let t=i(`root`,e);if(!t)return;let n=t=>{let n=i(t,e);return n&&!n.hidden?n.id:void 0};TT(t,{"aria-labelledby":n(`title`),"aria-describedby":n(`description`)},`toast-labels`)}function K(e,n,r){let i=fj(t.get().items,n)?.toast;if(!a.accepts(r)||!i||i.dismissible===!1||r.target?.closest(`input, textarea, select, [contenteditable]:not([contenteditable='false'])`))return;let{side:o,align:s}=t.get(),c=TA(o,s,H(e));r.pointerType===`mouse`&&rj(r)||SA(a,e,r,c,{onStart:()=>{e.ownerDocument.getSelection()?.removeAllRanges(),e.setAttribute(`data-swiping`,``),U(`swipe`)},onMove:({x:t,y:n})=>{e.style.setProperty(`--toast-swipe-x`,`${t}px`),e.style.setProperty(`--toast-swipe-y`,`${n}px`)},onEnd:(t,r)=>{e.removeAttribute(`data-swiping`),W(`swipe`),t&&w(n,`swipe`,r)?e.setAttribute(`data-swipe-direction`,t):(e.style.removeProperty(`--toast-swipe-x`),e.style.removeProperty(`--toast-swipe-y`))}})}let q=0,ne=()=>{};u.pause(`detached`);function re(e){let t=e.subscribe(T),n=uj(e).attachRegion(c.placed??!0);return()=>{t(),n()}}function ie(){if(q++===0){let e=s(),n=re(e),r=t.get().maxVisible,i=t.subscribe(()=>{let{maxVisible:i,toaster:a}=t.get();(a!==e||i!==r)&&(a!==e&&(n(),n=re(e=a)),r=i,T()),j()});ne=()=>{n(),i()},T(),W(`detached`)}let e=!0;return()=>{e&&(e=!1,--q>0||(ne(),U(`detached`)))}}return r(()=>{ne(),u.destroy(),clearTimeout(p),h.forEach(e=>e())}),{focus:ee,pause:U,resume:W,internal:{bindRegion:function(e){let n=e.ownerDocument;pp(n,[`[data-slot="toast-region"]`]),e6(n),wA(n);let r=()=>{if(!e.isConnected)return requestAnimationFrame(r);try{e.showPopover()}catch{}};te()&&(e.setAttribute(`popover`,`manual`),r());let i=ft(e,()=>!t.get().items.length),a=[ie(),ht(e),ct(e),i.release,t.subscribe(i.wake),ov(e),ij(e,{hover:e=>{S=!e,(e||!x.size)&&B(e)},focus:(e,n)=>{e&&!t.get().focused&&n&&(v=n),e||(y=!1);let r=ta(),i=e&&(y||r===`keyboard`||r===`virtual`);t.set({focused:i}),i?U(`focus-in`):W(`focus-in`)},away:(e,n)=>{e===`window-blur`&&(C=n),n&&(e!==`window-blur`||t.get().pauseOnWindowBlur)?U(e):W(e)}})],o=[t.get().pauseOnHover,t.get().pauseOnWindowBlur];a.push(t.subscribe(()=>{let{hovered:e,pauseOnHover:n,pauseOnWindowBlur:r}=t.get();(o[0]!==n||o[1]!==r)&&(o=[n,r],B(e),C&&r?U(`window-blur`):W(`window-blur`))}));let s=null,c=()=>{},l=()=>{let n=t.get().shortcut||null;n!==s&&(c(),s=n,c=n?cb(n,()=>ee(),{layer:e,allowInInput:/^F\d+$/i.test(n)||`modifier`,when:()=>mj(t.get().items),description:`Move focus to notifications`}):()=>{})};return l(),a.push(t.subscribe(l),()=>c()),N(),()=>{a.forEach(e=>e());for(let e of[`item-hover`,`focus-in`,`window-blur`,`page-hide`])W(e);x.clear(),t.set({hovered:!1,focused:!1})}},bindToast:function(e,n){let r=[fj(t.get().items,n)?.leaving?()=>{}:dd(e)];G(n),R(n,e);let i=!0,a,o=!1,s=()=>{let r=fj(t.get().items,n);if(!i||o||!r||r.leaving||!e.isConnected)return;let a=e.getAnimations?.().filter(e=>`transitionProperty`in e&&e.transitionProperty===`height`)??[];if(a.length){o=!0,Promise.allSettled(a.map(e=>e.finished)).then(()=>{o=!1,s()});return}let c=ej(e);g.get(n)!==c&&(g.set(n,c),N())},c=typeof ResizeObserver>`u`?void 0:new ResizeObserver(t=>{let n=!1;for(let r of t)if(r.target!==e)n=!0;else{let e=r.borderBoxSize?.[0],t=`${e?.inlineSize} ${(e?.blockSize??0)-(r.contentBoxSize?.[0]?.blockSize??0)}`;t!==a&&(n=!0),a=t}n&&s()}),l=()=>{for(let t of e.children)c?.observe(t,{box:`border-box`})},u=new MutationObserver(t=>{t.some(t=>t.type!==`attributes`||t.target===e)&&(l(),s())});return c?.observe(e),l(),u.observe(e,{subtree:!0,childList:!0,characterData:!0,attributeFilter:[`class`]}),s(),r.push(()=>{i=!1,c?.disconnect(),u.disconnect()},P(e,`pointerdown`,t=>K(e,n,t)),P(e,`pointerenter`,()=>b=n),P(e,`pointerleave`,()=>b===n&&(b=void 0))),N(),()=>r.forEach(e=>e())},hooks:l,timers:u,element:i,regionKeydown:function(e,t){if(e.key!==`Tab`||!y)return;let n=Tu(t),r=e.shiftKey?n[0]:n.at(-1);e.target===r&&v?.isConnected&&(e.preventDefault(),z())},label:G,press:function(n,r,i,a,s,c){if(t.get().buttons[n]?.pending)return;let l=o(s,c);f6(e=>i?.(c,e),l,{pending:t=>{F(n,r,{pending:t}),L(r,t),v6(e,`pending`,t,{reason:s,source:l})},done:()=>{t.get().buttons[n]&&F(n,r,void 0),a&&w(r,s,c)},failed:t=>{F(n,r,{pending:!1,error:t}),v6(e,`error`,t,{reason:s,source:l})}})},close:w,toaster:s,connect:ie}}},bj=e=>({region:e({role:e=>mj(e.items)?`region`:void 0,roles:[`region`],attrs:e=>{let t=mj(e.items);return{"aria-label":t?e.label??`Notifications`:void 0,"aria-keyshortcuts":t&&e.shortcut?ge(e.shortcut):void 0,"data-side":e.side,"data-align":e.align,"data-expanded":pj(e)?``:void 0}},state:e=>({side:e.side,align:e.align,expanded:pj(e),toasts:e.items}),on:{keydown:(e,{el:t,api:n})=>t&&n.internal.regionKeydown(e,t)},bind:(e,{api:t})=>t.internal.bindRegion(e)}),list:e({}),root:e({present:(e,{key:t})=>!!fj(e.items,t),attrs:(e,{key:t})=>{let n=fj(e.items,t);return n?{tabindex:`0`,"data-type":n.toast.type,"data-front":n.index===0?``:void 0,"data-expanded":pj(e)?``:void 0,"data-paused":hj(e,n)?``:void 0,style:n.toast.dismissible===!1?`touch-action:auto`:`touch-action:none`}:{}},state:(e,{key:t})=>{let n=fj(e.items,t);return{type:n?.toast.type??`default`,index:n?.index??0,front:!!n&&n.index===0,expanded:pj(e),paused:!!n&&hj(e,n),leaving:!n||n.leaving}},on:{keydown:(e,{key:t,api:n})=>{if(e.key!==`Escape`)return;let r=n.internal.toaster().toasts().find(e=>e.id===t);r&&r.dismissible!==!1&&(e.preventDefault(),n.internal.close(t,`escape-key`,e))}},bind:(e,{key:t,api:n})=>n.internal.bindToast(e,t)}),title:e({props:{id:{kind:`string`,from:`root`}},attrs:(e,{id:t,key:n})=>({id:`${t}-${o(n)}-title`}),bind:(e,{key:t,api:n})=>(n.internal.label(t),()=>queueMicrotask(()=>n.internal.label(t)))}),description:e({props:{id:{kind:`string`,from:`root`}},attrs:(e,{id:t,key:n})=>({id:`${t}-${o(n)}-description`}),bind:(e,{key:t,api:n})=>(n.internal.label(t),()=>queueMicrotask(()=>n.internal.label(t)))}),action:e({props:{id:`id`,toast:{kind:`string`,from:`root.id`},onAction:`action`,dismiss:`boolean`},attrs:(e,{key:t})=>wj(e.buttons[t]),state:(e,{key:t})=>({pending:!!e.buttons[t]?.pending,error:e.buttons[t]?.error}),press:({key:e,props:t,api:n},r)=>{let i=n.internal.toaster().toasts().find(e=>e.id===t.toast)?.action;n.internal.press(e,t.toast,t.onAction??i?.onAction,t.dismiss??i?.dismiss??!0,`action`,r)}}),close:e({props:{id:`id`,toast:{kind:`string`,from:`root.id`},action:`action`},attrs:(e,{key:t})=>wj(e.buttons[t]),state:(e,{key:t})=>({pending:!!e.buttons[t]?.pending,error:e.buttons[t]?.error}),press:({key:e,props:t,api:n},r)=>n.internal.press(e,t.toast,t.action,!0,`close-press`,r)})}),xj={slots:{progress:{props:{id:{kind:`string`,from:`root`}},present:(e,{key:t})=>Number.isFinite(fj(e.items,t)?.toast.duration),attrs:(e,{key:t})=>({"aria-hidden":`true`,"data-paused":Sj(e,t)?``:void 0}),state:(e,{key:t})=>({paused:Sj(e,t)}),bind:(e,{key:t,api:n})=>Cj(n,t,e)}},extend(e){e.internal.hooks.restarted=t=>Cj(e,t)}};function Sj(e,t){let n=fj(e.items,t);return!!n&&(n.leaving||hj(e,n))}function Cj(e,t,n=e.internal.element(`progress`,t)){let{timers:r}=e.internal,i=r.duration(t)??1/0;if(!n||!Number.isFinite(i))return;let a=i-(r.remaining(t)??i);n.style.setProperty(`--toast-duration`,`${i}ms`);for(let e of n.getAnimations?.({subtree:!0})??[])`animationName`in e&&(e.currentTime=a)}function wj(e){return{"data-pending":e?.pending?``:void 0,"aria-busy":e?.pending?`true`:void 0,"aria-disabled":e?.pending?`true`:void 0}}s();var Tj=e=>({"data-slot":`field-${e}`}),Ej=e=>e.match===!0,eM=new WeakMap,tM=new WeakMap;function nM(e,t,...n){t===`customValidity`&&tM.set(e,n[0]);let r=eM.get(e)?.[t];return r?.(...n),!!r}function rM(e,t,n){let r=``,i=()=>{let i=n.value();if(i instanceof FormData)t.setFormValue(i,n.state());else if(Array.isArray(i)){let e=new FormData,r=n.name?.();if(r)for(let t of i)e.append(r,t);t.setFormValue(e,n.state())}else t.setFormValue(i,n.state());let a=n.valueMissing(),o=tM.get(e),s=n.invalid?.();o?t.setValidity({customError:!0},o,n.anchor?.()??e):s?t.setValidity(s.flags,s.message,s.anchor??n.anchor?.()??e):a?t.setValidity({valueMissing:!0},n.message(),n.anchor?.()??e):t.setValidity({}),(s?.message??``)!==r&&(r=s?.message??``,s5(e))};i();let a=n.subscribe(i),o=n.focus?wx(e,n.focus):()=>{};_5(e)&&n.disabled(!0),eM.set(e,{reset:()=>{n.reset(),i()},disabled:e=>n.disabled(e),restore:e=>{typeof e==`string`&&n.restore(e)},customValidity:i});let s=c7(e,()=>s7(e)),c=()=>{n.focus&&e5(e,t.form)};return e.addEventListener(`invalid`,c),()=>{e.removeEventListener(`invalid`,c),a(),s(),eM.delete(e),o()}}var iM=[[`data-open`,`data-closed`],[`data-checked`,`data-unchecked`,`data-indeterminate`]];function aM(e,t,n,r){let i;for(let a of iM){let o=a.filter(e=>e in t);if(!(o.length<2||o.every(e=>t[e]===void 0)))for(let a of o)t[a]===void 0&&e.hasAttribute(a)&&((i??=Object.values(r??{})).some(e=>e.has(a))||(oE(e,n,a,e.getAttribute(a)),e.removeAttribute(a)))}}function oM(e,t,n=`render`){nE(e,t,n,!1,aM)}function sM(e,t,n){return Math.min(Math.max(e,t),n)}function cM(e){if(!Number.isFinite(e)||Number.isInteger(e))return 0;let[t,n]=String(e).toLowerCase().split(`e`),r=(t.split(`.`)[1]??``).length;return Math.max(0,r-Number(n??0))}function lM(e,t){return Number(e.toFixed(Math.min(t,100)))}function uM(e,t){return Number((e/t).toPrecision(15))}function dM(e){return Number.isFinite(e.min)?e.min:0}function fM(e){return Math.max(cM(e.step),cM(dM(e)))}function pM(e){if(!Number.isFinite(e.max)||!(e.step>0))return e.max;let t=dM(e);return lM(t+Math.floor(uM(e.max-t,e.step))*e.step,fM(e))}function mM(e,t,n=Math.round){if(!(t.step>0))return e;let r=dM(t);return lM(r+n(uM(e-r,t.step))*t.step,fM(t))}function hM(e,t){return t.step>0?lM(sM(mM(e,t),t.min,pM(t)),fM(t)):sM(e,t.min,t.max)}function gM(e,t,n){if(!(n.step>0))return sM(e+t,n.min,n.max);let r=dM(n),i=uM(e-r,n.step);return lM(sM(r+((Number.isInteger(i)?i:t>0?Math.floor(i):Math.ceil(i))+t)*n.step,n.min,pM(n)),fM(n))}function _M(e,t,n){return t.size===`large`?hM(sM(e+t.direction*(n.largeStep??n.step*10),n.min,n.max),n):t.size===`small`&&n.smallStep?gM(e,t.direction,{...n,step:n.smallStep}):gM(e,t.direction,n)}var vM=new Map;function yM(e,t={}){let n=`${e??``}|${JSON.stringify(t)}`,r=vM.get(n);return r||(r=new Intl.NumberFormat(e,t),vM.set(n,r)),r}var bM=new WeakMap;function xM(e){let t=yM(void 0,e),n=bM.get(t);return n===void 0&&(n=t.resolvedOptions().maximumFractionDigits??0,bM.set(t,n)),n}function SM(e,t){let n={...e};if(n.maximumFractionDigits===void 0&&n.maximumSignificantDigits===void 0){let r=cM(t)+(n.style===`percent`?-2:0);n.maximumFractionDigits=Math.max(n.minimumFractionDigits??0,r,xM(e))}return n}function CM(e,t,n){if(e===null||!Number.isFinite(e))return``;if(typeof n==`function`)return n(e);let r=yM(t,n),i=r.format(e);if(e<0&&!r.formatToParts(e).some(e=>e.type===`integer`)){let e=r.formatToParts(-3),t=e.findIndex(e=>e.type===`minusSign`);return`${e.slice(0,t+1).map(e=>e.value).join(``)}${i}`}return i}var wM=/[\u2212\u2012\u2013\uFE63\uFF0D]/g,TM=/[\uFE62\uFF0B]/g,EM=/[\uFF10-\uFF19\uFF0C\uFF0E]/g,eN=e=>String.fromCharCode(e.charCodeAt(0)-65248),tN=/[\u061C\u200E\u200F\u202A-\u202E\u2066-\u2069]/g,nN=/[\s\u00A0\u202F]/g,rN=/['\u2019]/g,iN=new Map;function aN(e,t){let n=`${e??``}|${JSON.stringify(t)}`,r=iN.get(n);if(r)return r;let i=yM(e,t),a=[-12345.6,12345.6,0,1,2,3,5,11,21,22,1.5,.1],o=new Map,s=a.flatMap(e=>{let t=i.formatToParts(e),n=oN(i.format(e));return Number.isInteger(e)&&e>0&&!o.has(n)&&!t.some(e=>e.type===`integer`)&&o.set(n,e),t}),c=e=>s.find(t=>t.type===e)?.value,l=i.resolvedOptions().numberingSystem,u=yM(e,{numberingSystem:l,minimumFractionDigits:1}).formatToParts(12345.6),d=e=>c(e)??u.find(t=>t.type===e)?.value,f=s.filter(e=>[`currency`,`percentSign`,`unit`,`literal`,`plusSign`].includes(e.type)).map(e=>e.value.trim()).filter(Boolean),p=yM(e,{useGrouping:!1,numberingSystem:l}),m=new Map;for(let e=0;e<10;e++)m.set(p.format(e),String(e));let h={group:d(`group`)??`,`,decimal:d(`decimal`)??`.`,strip:[...new Set(f)].sort((e,t)=>t.length-e.length),digits:m,divisor:t.style===`percent`?100:1,words:o};return iN.set(n,h),h}var oN=e=>e.replace(tN,``).replace(wM,`-`).replace(nN,``);function sN(e,t){let n=oN(e),r=n.startsWith(`-`),i=t.words.get(r?n.slice(1):n);return i===void 0?void 0:r?-i:i}var cN=/^\s*\(.*\)\s*$/;function lN(e,t){let n=e.replace(tN,``).replace(wM,`-`).replace(TM,`+`).replace(EM,eN),r=cN.test(n);n=Array.from(n,e=>t.digits.get(e)??e).join(``);for(let e of t.strip)n=n.split(e).join(``);let i=t.group.trim()===``,a=n.indexOf(t.decimal);return!i&&a!==-1&&n.includes(t.group,a+1)?`?`:(n=i?n.replace(nN,``):n.split(t.group).join(``).replace(nN,``),(t.group===`'`||t.group===`’`)&&(n=n.replace(rN,``)),t.decimal!==`.`&&(t.group===`.`&&(n=n.split(`.`).join(``)),n=n.split(t.decimal).join(`.`)),/^\d.*-$/.test(n)&&(n=`-${n.slice(0,-1)}`),n=n.replace(/^\+/,``),r?`-${n.replace(/[()]/g,``)}`:n)}var uN=/^-?(\d+\.?\d*|\.\d+)$/,dN=/^-?\d*\.?\d*$/;function fN(e,t,n){let r=aN(t,n??{}),i=sN(e,r);if(i!==void 0)return i/r.divisor;let a=lN(e,r);if(!uN.test(a))return null;let o=Number(a)/r.divisor;return Number.isFinite(o)?lM(o,cM(Number(a))+2):null}function pN(e,t,n,{allowNegative:r=!0}={}){let i=aN(t,n??{}),a=sN(e,i);if(a!==void 0)return r||a>=0;let o=lN(e,i);return dN.test(o)?r||!o.startsWith(`-`):!1}function mN(e){let t=e.split(`/`).map(e=>e.trim()===``?NaN:Number(e));return t.every(Number.isFinite)?t:null}function hN(){let e=[],t=!0;return{waitUntil:n=>{if(!t)throw new DOMException(`waitUntil() can only be called while the event dispatches.`,`InvalidStateError`);e.push(n)},done:()=>(t=!1,e)}}var gN=e=>(t,n)=>{let{waitUntil:r,done:i}=hN(),a=e.dispatchEvent(new CustomEvent(`action`,{cancelable:!0,composed:!0,detail:{...n,waitUntil:r}})),o=i();return a?o.length?Promise.all(o):void 0:d6};nu(),s(),or();var _N=new WeakMap,vN=0,yN=new Set;function bN(e){return typeof customElements>`u`||yN.has(e)?!1:customElements.get(e)?(`${e}`,!1):(yN.add(e),!0)}function xN(e){return _N.has(e)||_N.set(e,`auto-${++vN}`),_N.get(e)}var SN=e=>!!e.closest(`[data-drag-preview]`);function CN(e){return e.querySelector(`:scope > button, :scope > a, :scope > ui-button > button, :scope > ui-button > a`)??e.firstElementChild}var wN=e=>t=>t.querySelector(`:scope > ${e}`)??t.firstElementChild,TN=new WeakSet;function EN(e,t){return t?t(e):e.hasAttribute(`as-child`)?e.firstElementChild:e}var eP=(e,t)=>e.id!==t.id||e.value!==t.value,tP=e=>e.replace(/[A-Z]/g,e=>`-${e.toLowerCase()}`),nP=[`role`,`aria-disabled`];function rP(e,t){if(t!==null){if(typeof e==`function`)return e(t);if(e===`boolean`)return t!==`false`;if(e===`number`){let e=Number(t);return t.trim()===``||Number.isNaN(e)?void 0:e}return e===`list`?t.split(`,`).map(e=>e.trim()).filter(Boolean):t}}var iP=new Set([`disabled`,`required`]);function aP(e){return Object.entries(e).map(([e,t])=>[e,tP(e),t,t===`boolean`&&iP.has(e)])}function oP(e,t,n,r){let i=e.getAttribute(t);return r?i!==null||void 0:rP(n,i)}var sP=new WeakMap;function cP(e,t,n){let r=sP.get(e);return r&&t in r?r[t]:oP(e,tP(t),n,n===`boolean`&&iP.has(t))}function lP(e,t){let n={},r=sP.get(e);if(!t.length||!r&&!e.hasAttributes())return n;for(let[i,a,o,s]of t){let t=r&&i in r?r[i]:oP(e,a,o,s);t!==void 0&&(n[i]=t)}return n}var uP=(e,t)=>typeof t==`function`?t(e):t;function dP(e,t,n={},r=[]){for(let[i,a]of Object.entries(t)){if(i in e)continue;let t=tP(i);Object.defineProperty(e,i,{configurable:!0,get(){return cP(this,i,a)??uP(this,n[i])??(a!==`boolean`&&void 0)},set(e){let o=sP.get(this),s=this.getAttribute(t);if(typeof a==`function`&&typeof e==`object`&&e){sP.set(this,{...o,[i]:e}),s===null?fP(this,t):this.removeAttribute(t);return}let c=!!o&&i in o;c&&delete o[i];let l=e===!1&&a===`boolean`&&!r.includes(i)&&!uP(this,n[i]);e==null||l?this.removeAttribute(t):this.setAttribute(t,e===!0?``:Array.isArray(e)?e.join(`,`):String(e)),c&&this.getAttribute(t)===s&&fP(this,t)}})}}var fP=(e,t)=>e.attributeChangedCallback?.(t,null,null);function pP(e,t){for(let n of t){if(!Object.prototype.hasOwnProperty.call(e,n))continue;let t=e[n];delete e[n],e[n]=t}}var mP=new Set;function hP(e,t,n){mP.add(e);try{return nM(e,`restore`,t,n)}finally{mP.delete(e)}}var gP=new Map;function _P(e){for(let t of gP.keys())t.contains(e)&&gP.delete(t)}function vP(e,t,n){let r={};gP.set(e,r),queueMicrotask(()=>{gP.get(e)===r&&(gP.delete(e),hP(e,t,n))})}function yP(e){let t=EF.get(e);if(mP.has(e)||t&&mP.has(t))return!0;for(let t of mP)if(e.contains(t))return!0;return!1}function bP(e,t){return t===void 0&&!!e&&typeof e==`object`&&`reason`in e&&!(typeof Event<`u`&&e instanceof Event)}var xP=[],SP={};function CP(e,t,n=xP,r=xP,i=SP){let a;return new Proxy(t,{get(t,o){if(o in t||typeof o!=`string`||!/^on[A-Z]/.test(o))return t[o];if(n.length&&n.includes(o))return;if(a&&o in a)return a[o];let s=i[o]??o.slice(2).toLowerCase(),c=o.endsWith(`ChangeComplete`),l=r.length>0&&r.includes(o),u=(t,n)=>{if(yP(e)&&!c)return;let r=bP(t,n),{cancel:i,canceled:a,...o}=(r?t:n)??{},u=r?o:{...o,value:t},d=l?hN():void 0;d&&(u.waitUntil=d.waitUntil);let f=new CustomEvent(s,{detail:u,bubbles:!1,cancelable:typeof i==`function`||typeof t?.preventDefault==`function`,composed:!0}),p=e.dispatchEvent(f),m=d?.done()??[];return p||(typeof i==`function`?i():t&&typeof t.preventDefault==`function`&&t.preventDefault()),m.length>1?Promise.all(m).then(e=>e.at(-1)):m[0]};return(a??={})[o]=u,u}})}var wP=new WeakMap;function TP(e){return e?wP.get(e):void 0}var EP=/^(?:get|is|can)[A-Z]|^focus$/;function eF(e,t,n){let r={};for(let i of n){let n=t[i];typeof n==`function`&&(r[i]=(...r)=>(EP.test(i)||_P(e),n.apply(t,r)))}return Object.freeze(r)}var tF=new Map,nF=new Set,rF;function iF(){if(rF)return rF;let e=globalThis,t=Symbol.for(`ui-sdk.web-styles@1`);return e[t]=(e[t]??0)+1,rF=`ui-sdk-web-${e[t]}`}var aF=``,oF=0,sF=new WeakMap;function cF(e,t,n=!1){n&&nF.add(e),(t||n)&&(t&&tF.set(e,t),aF=lF(),yn(document,iF(),aF),oF++)}function lF(){return[`@layer ui-sdk {`,`  :where([data-slot][hidden]:not([hidden="until-found"])) { display: none !important }`,...[...tF].map(([e,t])=>`  :where(${e}:not([hidden]), ${e}[hidden="until-found"]) { display: ${t} }`),...[...nF].map(e=>`  :where(${e}[align]) { text-align: inherit }`),`  :where([as-child]) { display: contents }`,`}`].join(`
`)}function uF(e){let t=e.getRootNode();if(!dF(t))return mF(e.ownerDocument);let n=fF(t.ownerDocument);n&&!t.adoptedStyleSheets.includes(n)&&(t.adoptedStyleSheets=[n,...t.adoptedStyleSheets])}var dF=e=>e.nodeType===11&&`host`in e;function fF(e){let t=e.defaultView;if(!t)return;let n=sF.get(e);return n||sF.set(e,n={sheet:new t.CSSStyleSheet,version:-1}),n.version!==oF&&(n.sheet.replaceSync(lF()),n.version=oF),n.sheet}var pF=new WeakMap;function mF(e){if(!aF)return;let t=pF.get(e);if(t&&t.version===oF&&t.el?.isConnected)return;let n=iF();yn(e,n,aF),pF.set(e,{el:e.getElementById(n),version:oF})}var hF,gF=new Set;function _F(e,t){if(!e)return!1;let n=0;for(let r in e)if(e[r]!==void 0&&(n++,t[r]!==e[r]))return!1;let r=0;for(let e in t)t[e]!==void 0&&r++;return n===r}function vF(e,t){let n;return ws(t,t=>((n??=[]).push([t,e.getAttribute(t)]),!1)),n}function yF(e){if(!e.authored)return!0;for(let[t,n]of e.authored)if(e.el.getAttribute(t)!==n)return!1;return!0}var bF=new Set;function xF(e){for(let t of bF)t!==e&&e.contains(t)&&t.reconfigure()}var SF=new WeakMap,CF=new WeakMap;function wF(e,t){CF.set(e,t)}function TF(e){for(let t=e.parentElement;t;t=t.parentElement){let e=SF.get(t);if(e)return CF.has(e)?CF.get(e):e}return null}var EF=new WeakMap,eI=(e,t)=>EF.get(e)===t,tI=new WeakMap;function nI(e,t){for(let n=e.el;n&&n!==t;n=n.parentElement){let t=tI.get(n);if(t===e)return;if(t?.el===e.el&&iI.has(t))return t}}function rI(e){e.dataSlot=void 0;let t=[];for(let n=e.el;n;n=n.parentElement){let r=tI.get(n);r&&r!==e&&r.el===e.el&&iI.has(r)&&t.push(r)}if(t.length){e.el.removeAttribute(`data-slot`),eE(e.el,`data-slot`);for(let e of t)e.lastAttrs=void 0,e.sync?.()}}var iI=new WeakSet,aI=[],oI;function sI(e){for(let t of e)try{t()}catch(e){queueMicrotask(()=>{throw e})}}function cI(e){aI.length||queueMicrotask(()=>{let e=oI=[];sI(aI.splice(0)),oI=void 0,sI(e)}),aI.push(e)}var lI=new WeakMap,uI=e=>e.value!==void 0&&typeof e.value!=`string`;function dI(e,t,n){for(let r=e.parentElement;r;r=r.parentElement){let e=tI.get(r);if(e?.slot===t&&EF.get(r)===n)return e.keyed&&uI(e.props)?{...e.props,value:e.props.id}:e.props}}var fI=new Map,pI=/^[a-z][a-z0-9-]*$/;function mI(e){let t=fI.get(e);if(t)return t;let n=e.split(`,`).map(e=>e.trim());if(n.every(e=>pI.test(e))){if(n.length===1){let e=n[0];t=t=>t.localName===e}else{let e=new Set(n);t=t=>e.has(t.localName)}}else t=t=>t.matches(e);return fI.set(e,t),t}function hI(e,t){let n=mI(t),r=e.getAttribute(`for`);if(r){let t=e.getRootNode(),i=`getElementById`in t?t.getElementById(r):null;if(i&&n(i))return i}for(let t=e.parentElement;t;t=t.parentElement){if(n(t))return t;let e=EF.get(t);if(e&&n(e))return e}}var gI=new WeakMap;function _I(e,t){for(let n=e.getRootNode();;n=n.host.getRootNode()){let e=n.querySelector(t);if(e)return e;if(!dF(n))break}return gI.get(e)!==t&&`${e.localName}${t}`,gI.set(e,t),null}function vI(e,t){queueMicrotask(()=>{e.isConnected||t()})}var yI=new WeakMap,bI=(e,t,n)=>(yI.set(e,n.state),rM(e,t,n));function xI(e){return class extends e{static formAssociated=!0;#e;constructor(){super(),this.#e=this.attachInternals(),n5(this,this.#e,bI)}get form(){return this.#e.form}get labels(){return this.#e.labels}get name(){return this.getAttribute(`name`)??``}set name(e){this.setAttribute(`name`,e)}get validity(){return this.#e.validity}get validationMessage(){return this.#e.validationMessage}get willValidate(){return this.#e.willValidate}checkValidity(){return this.#e.checkValidity()}reportValidity(){return this.#e.reportValidity()}setCustomValidity(e){nM(this,`customValidity`,e)||this.#e.setValidity(e?{customError:!0}:{},e)}formResetCallback(){gP.delete(this),nM(this,`reset`)}formDisabledCallback(e){nM(this,`disabled`,e)}formStateRestoreCallback(e,t){gP.delete(this),hP(this,e,t)||vP(this,e,t)}}}var SI=e=>`default${e[0].toUpperCase()}${e.slice(1)}`;function CI(e,t,n){if(!bN(e))return;let r={debug:`boolean`,...n.attributes},i=aP(r);cF(e,n.display,`align`in r);let a=n.state??{},o=Object.entries(a),s=o.map(([e])=>e),c=s.map(SI),l=Object.entries(n.host??{}),u=Object.entries(n.children??{}),d=[...s,...n.properties??[],...i.map(([e])=>e)],f=`ui-sdk-${e.replace(/^ui-/,``)}-`,p=!!n.options&&n.options.length>0,m=(e,t,r)=>{let a=lP(e,i);if(r.size)for(let e of r)delete a[e];for(let e in t){let n=t[e];n!==void 0&&(a[e]=n)}for(let e=0;e<s.length;e++){let t=s[e];if(!(t in a))continue;let n=c[e];n in a||(a[n]=a[t]),delete a[t]}let o=n.options?.(e);return o&&Object.assign(a,o),a};customElements.define(e,class s extends (n.formAssociated?xI(HTMLElement):HTMLElement){static observedAttributes=[...i.map(([,e])=>e),...nP];#e;#t;get#n(){return wP.get(this)}get api(){if(this.#n)return this.#e??=eF(this,this.#n.api,n.api??[])}#r=new Set;#i=new Set;#a=!1;#o=!1;#s=new Set;#c=new Set;#l=new Set;#u=!1;#d={};#f={};#p;static{for(let[e,{get:t,set:n}]of o)Object.defineProperty(s.prototype,e,{get(){return e in this.#f?this.#f[e]:this.#n?t(this.#n.api):void 0},set(t){_P(this);let i=typeof t==`string`&&r[e]===`list`?rP(`list`,t):t;this.#n&&!this.#u?this.#h(()=>n(this.#n.api,i)):this.#f[e]=i}});for(let e of n.properties??[])Object.defineProperty(s.prototype,e,{get(){return this.#d[e]},set(t){Object.is(this.#d[e],t)||(this.#d[e]=t,this.#a&&(this.#m(),this.#_()))}});dP(s.prototype,r,n.defaults)}#m(e){this.#n?.setOptions(CP(this,{...m(this,this.#d,this.#s),...e,id:this.#n.id},n.silent,n.actions,n.events))}attributeChangedCallback(e,t,n){if(eE(this,e),nP.includes(e))return;let i=e.replace(/-(\w)/g,(e,t)=>t.toUpperCase());if(i in a&&n!==t&&!this.#o&&_P(this),!this.#o||n===null?this.#s.delete(i):t===null&&this.#s.add(i),!this.#a||(this.#m(),xF(this),!(i in a)||n===t))return;let o=r[i],s=o===`boolean`?!1:o===`list`?[]:null;this.#h(()=>a[i].set(this.#n.api,n===null?s:rP(o,n)))}#h(e){let t=mP.has(this);mP.add(this);try{fx(this,e)}finally{t||(mP.delete(this),s5(this))}}connectedCallback(){if(uF(this),SN(this))return;if(this.#a){for(let e of this.#r)S5(e.el),e.given=void 0;hF&&this.#F(),n.options&&this.#m();return}pP(this,d);for(let[e,t]of l)this.hasAttribute(e)||this.setAttribute(e,t);let r=Object.keys(this.#f).length>0,i=this.#u&&!r?this.#p:void 0,a={},s=!1;if(this.#u&&i===void 0)for(let[e,{get:t}]of o)a[e]=t(this.#n.api),s=!0;r&&(Object.assign(a,this.#f),this.#f={},s=!0),this.#u&&(wP.delete(this),this.#e=void 0,this.#u=!1,this.#p=void 0);let c=this.#n;if(c)this.#m();else{let e=m(this,this.#d,this.#s);if(s)for(let t in a)e[SI(t)]=a[t];e.id=this.id||(this.#t??=`${f}${++vN}`),c=t(CP(this,e,n.silent,n.actions,n.events)),wP.set(this,c)}if(n.formAssociated&&s){let e=c.startState(m(this,this.#d,this.#s)),t={};for(let n in a)t[SI(n)]=e[n];this.#m(t)}if(this.#a=!0,gF.add(this.#F),p&&bF.add(this),n.self){let t=EN(this,n.target);t?this.#x(t):`${e}`}for(let[t,r]of u){let i=r(this);i?this.#C(t,i):n.optionalChildren?.includes(t)||`${e}${t}`}if((n.children||n.target)&&(this.#y=new MutationObserver(()=>{this.#w(),this.#S()}),this.#y.observe(this,{childList:!0})),this.#_(),this.id){let e=this.getRootNode();for(let t of e.querySelectorAll(`[for="${CSS.escape(this.id)}"]`))lI.get(t)?.()}i!==void 0&&vP(this,i,`restore`)}#g;#_(){this.#g?.(),this.#g=n.render?.(this,this.#n)||void 0}reconfigure(){this.#a&&this.#m()}#v=new Map;#y;#b;#x(e){this.#b={slot:n.self,el:e,props:{}},e!==this&&tI.set(this,this.#b),this.register(this.#b)}#S(){if(!n.self||!n.target)return;let e=EN(this,n.target);e!==this.#b?.el&&(this.#b&&this.unregister(this.#b),this.#b=void 0,this.#m(),e&&this.#x(e))}#C(e,t){let r={slot:e,el:t,props:n.childProps?.read?.(t)??{}};n.childProps&&(r.observer=new MutationObserver(()=>{r.props=n.childProps.read?.(t)??{},this.#m(),this.update(r,!1)}),r.observer.observe(t,{attributeFilter:n.childProps.attributes})),this.#v.set(e,r),this.register(r)}#w(){for(let[e,t]of Object.entries(n.children??{})){let n=t(this),r=this.#v.get(e);r?.el!==n&&(r&&(this.unregister(r),this.#v.delete(e)),n&&this.#C(e,n))}}disconnectedCallback(){vI(this,()=>{this.#p=yI.get(this)?.(),this.#g?.(),this.#g=void 0,this.#y?.disconnect(),this.#y=void 0,this.#v.clear(),this.#b=void 0,this.#a=!1,bF.delete(this),gF.delete(this.#F);for(let e of this.#r)this.unregister(e);this.#n?.destroy(),this.#u=!0})}register(e){this.#r.add(e),iI.add(e),e.sync=()=>this.#i.has(e)||this.#O(e),this.#i.size||cI(()=>this.#T()),this.#i.add(e)}#T(){let e=this.#i.size>1?pa([...this.#i]):[...this.#i];this.#i.clear();for(let t of e)this.#r.has(t)&&(t.reread&&(t.props=t.reread()),t.feature&&this.#n.use(t.feature),this.#E(t),this.#O(t))}#E(e){let t=this.#n;e.unwatch?.();let n=t.part(e.slot,e.props);e.record=n,e.selected=fl(n),e.version=fu(t),e.unwatch=nc(n,r=>{if(Es(n)!==e.shown)return e.version=fu(t),this.#O(e);if(r)return;let i=fu(t);i!==e.version&&(e.version=i,this.#O(e))})}unregister(e){this.#r.delete(e),e.unwatch?.(),e.unwatch=void 0,e.observer?.disconnect(),e.observer=void 0,this.#A(e),ET(e.el,this.#L,e.el.isConnected?[]:[`src`]),hF?.release(e,`${this.#L}:given`),e.record=void 0,e.lastAttrs=void 0,e.disconnect?.(),e.disconnect=void 0,this.#R(e),iI.delete(e),this.#i.delete(e),rI(e)}rebind(){let e=pa([...this.#r].filter(e=>!this.#i.has(e)));for(let t of e)this.#A(t),t.record=void 0,t.lastAttrs=void 0;for(let t of e)this.#O(t)}update(e,t){if(!this.#i.has(e)&&this.#r.has(e)){this.#D(e,t),this.#O(e);for(let t of this.#r)if(!(t===e||this.#i.has(t))){if(t.reread){let e=t.props;t.props=t.reread(),this.#D(t,eP(e,t.props))}this.#O(t)}xF(e.el)}}#D(e,t){t&&(this.#A(e),e.lastAttrs=void 0);let n=this.#n.part(e.slot,e.props),r=n!==e.record||fl(n)!==e.selected;e.record=n,r&&this.#E(e)}#O(e){if(this.#c.has(e)){this.#l.add(e);return}uF(e.el);let t=this.#n,n=t.part(e.slot,e.props);if(e.record=n,e.disconnect??=Sl(n,e.el),e.shown=Es(n),e.shown){let t=this.#j(e);t!==void 0&&this.#M(e,t)&&(this.#A(e),this.#N(e,t));let r=Cs(n);r.hidden===void 0&&(ec(n)||`hidden`in r)&&e.el.removeAttribute(`hidden`),this.#I(e,r),oI?oI.push(()=>{!e.unbind&&e.shown&&this.#r.has(e)&&this.#k(e,e.record??this.#n.part(e.slot,e.props))}):e.unbind||this.#k(e,n)}else e.unbind&&(this.#I(e,Cs(n)),this.#A(e)),e.lastAttrs=void 0,e.el.hasAttribute(`hidden`)||e.el.setAttribute(`hidden`,``),e.el.hasAttribute(`data-slot`)||e.el.setAttribute(`data-slot`,e.slot===`root`?t.name:`${t.name}-${e.slot}`),this.#R(e)}#k(e,t){let n,r=!1;e.unbind=()=>{r=!0,n?.()},n=mc(t,e.el),r&&n()}#A(e){let t=e.unbind;e.unbind=void 0,t?.()}#j(e){if(n.portal?.slots.includes(e.slot))return ne(n.portal.container(this,e))}#M(e,t){return t?e.el.parentNode!==t:!!e.placeholder}#N(t,n){this.#R(t),n&&(t.placeholder=document.createComment(`${e} ${t.slot}`),t.el.replaceWith(t.placeholder),n.appendChild(t.el),SF.set(t.el,n),ie(t.el,()=>t.placeholder))}#P(e){hF?.give(this,t,e,`${this.#L}:given`)}#F=()=>{for(let e of this.#r)this.#P(e)};#I(e,t){let n=nI(e,this);if(n?.dataSlot&&(t={...t,"data-slot":n.dataSlot}),hF&&this.#P(e),_F(e.lastAttrs,t)&&yF(e))return;e.lastAttrs=t,e.dataSlot=t[`data-slot`];let r=this.#o;this.#o=e.el===this,this.#c.add(e);try{oM(e.el,t,this.#L),e.authored=vF(e.el,t)}finally{this.#o=r,this.#c.delete(e)}this.#l.delete(e)&&this.#O(e)}get#L(){return`render:${xN(this)}`}#R(e){e.placeholder&&(e.placeholder.replaceWith(e.el),e.placeholder=void 0,SF.delete(e.el))}})}var wI=new Set([`payload`]);function TI(e,t){if(!bN(e))return;let n=t.props??{},r=aP(n),i=t.properties??[],a=i.filter(e=>wI.has(e)),o=new Set(a),s=Object.entries(t.from??{}),c=t.ids??[],l=[...i,...r.map(([e])=>e)];cF(e,t.display,`align`in n),customElements.define(e,class u extends (t.formAssociated?xI(HTMLElement):HTMLElement){static observedAttributes=[...r.map(([,e])=>e),...a,`for`,...nP];#e;#t;#n;static{for(let e of i){let t=o.has(e);Object.defineProperty(u.prototype,e,{get(){let r=this.#n?.[e];return t?r===void 0?this.getAttribute(e)??void 0:r:r??(n[e]&&cP(this,e,n[e]))},set(t){(this.#n??={})[e]=t,this.attributeChangedCallback(``)}})}dP(u.prototype,n,t.defaults,s.map(([e])=>e))}#r(){let e=lP(this,r);if(t.context){let n=t.context(this);for(let t in n)t in e||(e[t]=n[t])}for(let t of i){let n=this.#n?.[t];n===void 0?o.has(t)&&this.hasAttribute(t)&&(e[t]=this.getAttribute(t)):e[t]=n}for(let[t,{slot:n,prop:r}]of s)e[t]??=dI(this,n,this.#e)?.[r];for(let t of c)e[t]??=xN(this);return e.value===void 0&&e.id===void 0&&(e.id=xN(this)),t.keyed&&uI(e)&&(e.id??=TP(this.#e)?.api.internal.keyOf(e.value)),CP(this,e,xP,t.actions)}#i;#a=new Set;connectedCallback(){if(SN(this))return;pP(this,l),uF(this),(t.target||this.hasAttribute(`as-child`))&&!this.#i&&(this.#i=new MutationObserver(()=>this.#c()),this.#i.observe(this,{childList:!0})),t.target&&TN.has(t.target)&&this.#s();let n=hI(this,t.owner)??this.#e;if(!n)return queueMicrotask(()=>this.#o());if(!(`register`in n)){customElements.whenDefined(n.localName).then(()=>this.isConnected&&this.connectedCallback());return}if(n===this.#e&&this.#t&&iI.has(this.#t))return;this.#e&&this.#t&&this.#e.unregister(this.#t);let r=EN(this,t.target);if(!r)return queueMicrotask(()=>{this.isConnected&&!this.#t&&!EN(this,t.target)&&`${e}`});if(!this.#t&&(t.render?.(this),this.#t))return;this.#e=n;let i=!!(t.context||t.from);this.#t={slot:t.slot,feature:t.feature,el:r,props:i?{}:this.#r(),reread:i?()=>this.#r():void 0,keyed:t.keyed},EF.set(this,n),tI.set(this,this.#t),n.register(this.#t)}#o(){!this.isConnected||this.#e||(hI(this,t.owner)?this.connectedCallback():t.alone?t.alone(EN(this,t.target)??this,this):this.hasAttribute(`for`)||`${e}${t.owner}`)}#s(){for(let e of this.querySelectorAll(`:not(:defined)`)){let t=e.localName;if(!this.#a.has(t)){this.#a.add(t);let e=new WeakRef(this);customElements.whenDefined(t).then(()=>{let n=e.deref();n&&(n.#a.delete(t),n.#c())})}}}#c(){let e=this.#t?.el;if(!this.isConnected||e&&SF.has(e))return;let n=EN(this,t.target);n!==(e??null)&&(this.#e&&this.#t&&this.#e.unregister(this.#t),this.#e=void 0,this.#t=void 0,n&&this.connectedCallback())}disconnectedCallback(){vI(this,()=>{this.#i?.disconnect(),this.#i=void 0,this.#e&&this.#t&&this.#e.unregister(this.#t),EF.delete(this),tI.delete(this),this.#e=void 0,this.#t=void 0})}attributeChangedCallback(e){if(eE(this,e),nP.includes(e))return;if(e===`for`){if(this.hasAttribute(`for`)&&!lI.has(this)&&lI.set(this,()=>{this.isConnected&&this.connectedCallback()}),!this.isConnected)return;!hI(this,t.owner)&&this.#e&&this.#t&&(this.#e.unregister(this.#t),this.#e=void 0,EF.delete(this)),this.connectedCallback();return}if(!this.#e||!this.#t){t.alone&&this.isConnected&&!hI(this,t.owner)&&t.alone(EN(this,t.target)??this,this);return}let n=this.#t.props;this.#t.props=this.#r();let r=this.#t.props,i=eP(n,r)||!!t.rebind?.some(e=>n[e]!==r[e]);this.#e.update(this.#t,i),t.changed?.(this)}})}var EI=new WeakMap,eL=new Map;function tL(e,t,n={},r=!1){let i={},a=[],o=[],s=[],c=!1,l={};for(let[u,d]of Object.entries({...e,...n})){if(!d)continue;if(typeof d==`object`){let[e,i=u]=d.from.split(`.`);if(e in t.slots&&(l[u]={slot:e,prop:i}),!(r&&e in t.slots)&&!(u in n))continue}let e=typeof d==`object`?d.kind:d;e===`value`?a.push(u):e===`action`?s.push(u):e===`id`?o.push(u):e===`key`&&(c=!0),e!==`value`&&e!==`action`&&e!==`callback`&&(u!==`id`||u in n)&&(i[u]=e===`id`||e===`key`?`string`:e)}return{attributes:i,properties:a,ids:o,actions:s,keyed:c,from:Object.keys(l).length?l:void 0}}var nL=[`anchor`,`initialFocus`,`finalFocus`],rL=e=>typeof e==`string`?{tag:e}:e;function iL(e,t,n,r,i=!1){let a=lu(e);if(t===`root`){let{tag:r,self:i,kinds:o,properties:s=[],...c}=rL(n);EI.set(e,[...new Set([...EI.get(e)??[],r])]),eL.set(r,c.target);let{debug:l,...u}=a.options,d=tL(u,a,o);return{kind:`owner`,key:t,tagName:r,config:{...c,self:i??(`root`in a.slots&&!c.children?.root?`root`:void 0),attributes:d.attributes,properties:[...new Set([...d.properties,...s])].filter(e=>!c.state?.[e]),actions:d.actions}}}let{tag:o,slot:s=t,owners:c=[],kinds:l,properties:u=[],...d}=rL(n),f=EI.get(e);if(!f)throw Error(`<${o}> is a part of ${e.name}: define its root first.`);let p=a.slots[s]??(d.feature?.slots[s]&&(d.feature.slots[s].props??{}));if(!p)throw Error(`<${o}>: ${e.name} has no ${s} slot.`);let{attributes:m,...h}=tL(p,a,l,i);return{kind:`part`,key:t,tagName:o,config:{...d,slot:s,owner:[...new Set([...r?[r]:[],...f,...c])].join(`, `),props:m,...h,properties:[...new Set([...h.properties,...u,...nL.filter(e=>e in p)])]}}}function aL(e,t,n=!1){let{root:r,...i}=t,a=iL(e,`root`,r,void 0,n);return[a,...Object.entries(i).flatMap(([t,r])=>r?[iL(e,t,r,a.tagName,n)]:[])]}function oL(e,t){t.kind===`owner`?CI(t.tagName,e,t.config):TI(t.tagName,t.config)}var sL=e=>e.replace(/(^|-)(\w)/g,(e,t,n)=>n.toUpperCase());function $(e,t,n=!1){let r={};for(let i of aL(e,t,n))oL(e,i),r[sL(i.key)]=typeof customElements>`u`?void 0:customElements.get(i.tagName);return r}function cL(e,t,n){oL(e,iL(e,t,n))}nu();var lL={slots:[`content`],container:(e,t)=>{let n=(t?.slot===`content`?t.el?.getAttribute(`container`)??null:null)??e.getAttribute(`container`);return n?_I(e,n):TF(e)}},uL=new WeakMap,dL=new WeakSet,fL=e=>dL.has(e);function pL(e,t=lL.slots){return{slots:t,container(t,n){let r=n.slot===`content`?n.el?.parentElement:null,i=r?.closest(e);if(r&&i&&eI(i,t)&&!fL(i))return r;let a=lL.container(t,n),o=TP(t);if(!o||n.slot===`viewport`||Cs(o.part(n.slot,n.props))[`data-presentation`]!==`sheet`)return a;let s=uL.get(t);if(!s){let n=t.ownerDocument.createElement(e);n.setAttribute(`data-slot`,Cs(o.part(`viewport`,{}))[`data-slot`]??``),new MutationObserver(()=>n.hasChildNodes()||n.remove()).observe(n,{childList:!0}),uL.set(t,n),dL.add(n),s=n}let c=ne(a),l=c??t;return s.parentNode!==l&&l.append(s),wF(s,c),s}}}var mL=new WeakMap,hL={container:`string`},gL=[`isOpen`,`setOpen`,`open`,`close`,`toggle`,`getPayload`,`focus`],_L={open:{get:e=>e.isOpen(),set:(e,t)=>e.setOpen(!!t)}},vL=e=>e.getAttribute(`modal`)!==`false`;function yL(e){e.hasAttribute(`as-child`)||e.hasAttribute(`role`)||e.querySelector(`h1, h2, h3, h4, h5, h6, [role=heading]`)||(e.setAttribute(`role`,`heading`),e.setAttribute(`aria-level`,`2`))}s();var bL=[`backdrop`,`content`],xL=()=>({container:void 0});function SL(e,t){cL(e,`trigger`,{tag:`${t}-trigger`,display:`contents`,target:CN}),cL(e,`close`,{tag:`${t}-close`,display:`contents`,target:CN,context:e=>e.hasAttribute(`action`)?{action:gN(e)}:{}}),cL(e,`shortcut`,{tag:`${t}-shortcut`,context:e=>({shortcut:e.closest(`${t}-trigger`)?.getAttribute(`shortcut`)??void 0})}),cL(e,`backdrop`,`${t}-backdrop`),cL(e,`content`,{tag:`${t}-content`,kinds:hL}),cL(e,`title`,{tag:`${t}-title`,display:`block`,render:yL}),cL(e,`description`,{tag:`${t}-description`,display:`block`,render(e){!e.hasAttribute(`as-child`)&&!e.hasAttribute(`role`)&&e.setAttribute(`role`,`paragraph`)}})}$(x8,{root:{tag:`ui-alert-dialog`,display:`contents`,kinds:hL,defaults:{dismissible:!0},properties:[`persistentElements`],options:xL,state:_L,api:gL,portal:{...lL,slots:bL}}}),SL(x8,`ui-alert-dialog`),ts();var CL=function(e){let{store:t,options:n}=e,r=b6(),i=(n,r,i)=>{mo(t.get()[n],r)||(t.set({[n]:r}),v6(e,n,r,{reason:`action`,source:i}))};return p6(e,()=>t.get().pending),{internal:{press(e,a=t=>n().action?.(e,t)){let o=t.get();if(Q(o)||o.pending)return e?.preventDefault();let s=r(`action`,e);i(`error`,void 0,s),f6(a,s,{pending:e=>i(`pending`,e,s),done:()=>{},failed:e=>i(`error`,e,s)})}}}},wL=Z({name:`button`,options:{disabled:`boolean`,focusableWhenDisabled:`boolean`,type:`string`,pendingAnnouncement:`string`,action:`action`},state:e=>({disabled:!!e.disabled,formDisabled:!1,focusableWhenDisabled:!!e.focusableWhenDisabled,type:e.type??`button`,element:`unknown`,pending:!1,error:void 0}),sync:e=>({disabled:!!e.disabled,focusableWhenDisabled:!!e.focusableWhenDisabled,type:e.type??`button`}),api:e=>CL(e),slots:e=>({root:e({...t8(e=>e.element),focus:`tab-stop`,state:e=>({disabled:Q(e),pending:e.pending,error:e.error}),attrs:e=>({...r8(e.element,{type:e.type,disabled:Q(e),focusable:e.focusableWhenDisabled}),...e.pending&&!Q(e)&&{"aria-disabled":`true`},"aria-busy":e.pending?`true`:void 0,"data-disabled":Q(e)?``:void 0,"data-pending":e.pending?``:void 0}),press:({api:e},t)=>e.internal.press(t),bind(e,{store:t}){return t.set({element:e8(e)}),C5(e,t)}})})}),TL=new WeakMap;function EL(e){let t=CN(e);if(!t)return;let n=t.getAttribute(`type`),r=TL.get(t),i=fo(r)?r:`button`;TL.has(t)&&n===i||TL.set(t,n);let a=TL.get(t);return fo(a)?a:void 0}$(wL,{root:{tag:`ui-button`,target:CN,display:`contents`,kinds:{type:null},options:e=>({type:EL(e),action:gN(e)})}});function eR(e){if(e!==null)return e===`indeterminate`?`indeterminate`:e!==`false`}function tR(e){let t=e.checked??e.defaultChecked??!1;return{checked:t,initial:t,disabled:!!e.disabled,readOnly:!!e.readOnly,required:!!e.required,name:e.name,value:e.value??`on`,form:e.form,formDisabled:!1,element:`unknown`}}function nR(e){return{disabled:!!e.disabled,readOnly:!!e.readOnly,required:!!e.required,name:e.name,value:e.value??`on`,form:e.form,...e.defaultChecked===void 0?{}:{initial:e.defaultChecked},...e.checked===void 0?{}:{checked:e.checked}}}function rR({store:e,element:t,options:n},r,i){let a=()=>{let e=t(`root`);return r5(e)?e:t(`input`)};function o(e,t){let n=i?.owner();return i&&n?i.write(n,e,t):r(`checked`,e,t)}function s(t,{reason:n=`imperative`,event:r}={}){let i=e.get();return Q(i)||i.readOnly?!1:c(t,{reason:n,event:r})}function c(e,t){let n=o(e,t);return n&&t.reason!==`restore`&&g5(a()),n}return{getChecked:()=>e.get().checked,setChecked:(e,t)=>s(e,t),toggle(t={}){return s(e.get().checked!==!0,t)},focus:()=>t(`root`)?.focus(),form:()=>r5(t(`root`))?.form??t(`input`)?.form??i?.owner()?.formOwner(),internal:{write:e=>c(e,{reason:`imperative`}),restore(e){o(e===`indeterminate`?`indeterminate`:e===`true`,{reason:`restore`})},reset(){i?.owner()||xx(n().checked,n().defaultChecked)||r(`checked`,e.get().initial,{reason:`reset`})},setFormDisabled(t){e.set({formDisabled:t})},setElement(t){e.set({element:e8(t)})},root:()=>t(`root`)}}}var iR=e=>e instanceof HTMLButtonElement,aR=e=>({checked:e.checked===!0,disabled:Q(e),readOnly:e.readOnly,required:e.required}),oR=e=>({...i(e.checked),"data-disabled":Q(e)?``:void 0,"data-readonly":e.readOnly?``:void 0,"data-required":e.required?``:void 0});function sR(e,t,n){return{root:t({...e===`checkbox`?{role:`checkbox`}:{role:`switch`},focus:`tab-stop`,state:n,attrs:e=>({type:`button`,"aria-checked":e.checked===`indeterminate`?`mixed`:String(e.checked),"aria-readonly":e.readOnly?`true`:void 0,"aria-required":e.required?`true`:void 0,"aria-disabled":Q(e)?`true`:void 0,disabled:e.disabled?``:void 0,tabindex:e.element===`other`&&!Q(e)?`0`:void 0,...oR(e)}),press:({api:e},t)=>{t?.preventDefault(),e.toggle({reason:`press`,event:t})},on:{keydown:(e,{api:t,el:n})=>{e.key===`Enter`?(e.preventDefault(),e.repeat||h5(t.form())):e.key===` `&&!iR(n)&&e.preventDefault()},keyup:(e,{api:t,el:n})=>{e.key===` `&&!iR(n)&&t.toggle({reason:`press`,event:e})}},bind(e,{api:t,store:n}){return t.internal.setElement(e),e7(e,{value:()=>n.get().checked===!0&&n.get().name!==void 0?n.get().value:null,state:()=>String(n.get().checked),restore:t.internal.restore,valueMissing:()=>n.get().required&&n.get().checked!==!0,message:()=>a5(`checkbox`),reset:t.internal.reset,disabled:t.internal.setFormDisabled,subscribe:n.subscribe})}}),input:t({attrs:e=>({type:`checkbox`,name:e.name,value:e.value,form:e.form,checked:e.initial===!0?``:void 0,required:e.required?``:void 0,disabled:e.disabled?``:void 0,"aria-hidden":`true`,tabindex:`-1`,style:v5}),bind:(e,{api:t,store:n})=>T5(e,{checked:()=>n.get().checked===!0,indeterminate:()=>n.get().checked===`indeterminate`,subscribe:n.subscribe,focus:t.focus,control:t.internal.root,activate:e=>t.toggle({reason:`press`,event:e}),reset:t.internal.reset,disabled:t.internal.setFormDisabled})})}}s();function cR(e,t){let n=t.filter(t=>e.includes(t)).length;return n===0?!1:n===t.length||`indeterminate`}var lR=(e,t)=>e.length===t.length&&e.every((e,n)=>e===t[n]),uR=e=>e.enabled.filter(t=>e.value.includes(t)),dR=Z({name:`checkbox`,label:`checkbox-group`,options:{value:`list`,defaultValue:`list`,onValueChange:`callback`,allValues:`list`,disabled:`boolean`,readOnly:`boolean`,required:`boolean`,name:`string`,form:`string`,controller:`value`},state:e=>{let t=e.value??e.defaultValue??[];return{value:t,initial:t,allValues:e.allValues,disabled:!!e.disabled,readOnly:!!e.readOnly,required:!!e.required,name:e.name,form:e.form,formDisabled:!1,children:[],enabled:[],ids:``}},sync:e=>({allValues:e.allValues,disabled:!!e.disabled,readOnly:!!e.readOnly,required:!!e.required,name:e.name,form:e.form,...e.defaultValue===void 0?{}:{initial:e.defaultValue},...e.value===void 0?{}:{value:e.value}}),live:[`ids`],api:function(e){let{id:t,store:n,element:r}=e,i=x6(e),a=new Map,o=()=>Q(n.get()),s=()=>n.get().allValues??n.get().children;j(e,[`value`],({value:e,allValues:t,children:n})=>{let r=ig(e,t??n);return lR(r,e)?void 0:{value:r}});function c(){for(let e of n.get().children){let t=a.get(e);if(t?.el.isConnected&&!t.disabled())return t.el}}function l(e,t){return lR(e,n.get().value)?!0:i(`value`,ig(e,s()),t)}function u(){let e=[...a.entries()].filter(([,e])=>e.el.isConnected).sort(([,e],[,t])=>ua(e.el,t.el)).map(([e])=>e),t=e.filter(e=>!a.get(e).disabled()),r=e.map(e=>a.get(e).el.id).join(` `),i=n.get();n.set({...lR(e,i.children)?{}:{children:e},...lR(t,i.enabled)?{}:{enabled:t},ids:r})}return{id:t,getValue:()=>n.get().value,setValue:(e,{reason:t=`imperative`,event:n}={})=>!o()&&l(e,{reason:t,event:n}),focus:()=>c()?.focus(),name:()=>n.get().name,form:()=>n.get().form,disabled:o,readOnly:()=>n.get().readOnly,checked:e=>n.get().value.includes(e),parentChecked:()=>cR(n.get().value,s()),setChild(e,t,r){if(o())return!1;let i=n.get().value;return l(t?[...i.filter(t=>t!==e),e]:i.filter(t=>t!==e),r)},allEnabledChecked(){let e=n.get().value;return s().every(t=>a.get(t)?.disabled()||e.includes(t))},formOwner:()=>r5(r(`group`))?.form??r(`group-input`)?.form??null,setAll(e,{reason:t=`imperative`,event:r}={}){if(o())return!1;let i=e=>a.get(e)?.disabled()??!1,c=n.get().value.filter(e=>i(e));return l(e?[...c,...s().filter(e=>!i(e))]:c,{reason:t,event:r})},childIds:()=>n.get().ids,register(e,n,r){return n.id||=`${t}-${e.replace(/[\s%]/g,encodeURIComponent)}`,a.set(e,{el:n,disabled:r}),queueMicrotask(u),()=>{a.get(e)?.el===n&&a.delete(e),queueMicrotask(u)}},subscribe:n.subscribe,internal:{parentCheckedIn:e=>cR(e,s()),items:()=>s().map(e=>{let t=a.get(e);return{value:e,element:t?.el,disabled:!!t?.disabled()}}),reset(){let{value:t,defaultValue:r}=e.options();xx(t,r)||i(`value`,ig(n.get().initial,s()),{reason:`reset`})},restore(e){l(e?e.split(`
`):[],{reason:`restore`})},setFormDisabled(e){n.set({formDisabled:e})},refreshChildren:()=>queueMicrotask(u),anchor:c}}},slots:e=>({group:e({role:`group`,state:e=>({value:e.value,disabled:Q(e),readOnly:e.readOnly,required:e.required}),attrs:e=>({"aria-disabled":Q(e)?`true`:void 0,"data-disabled":Q(e)?``:void 0,"data-readonly":e.readOnly?``:void 0,"data-required":e.required?``:void 0}),bind:(e,{api:t,store:n})=>{let r=n=>{n.target===e&&t.focus()};e.addEventListener(`click`,r);let i=e7(e,{value:()=>uR(n.get()),name:()=>n.get().name,state:()=>n.get().value.join(`
`),restore:t.internal.restore,valueMissing:()=>n.get().required&&uR(n.get()).length===0,message:()=>a5(`checkbox`),anchor:t.internal.anchor,focus:t.focus,reset:t.internal.reset,disabled:t.internal.setFormDisabled,subscribe:n.subscribe}),a=o7(e);return()=>{a(),i(),e.removeEventListener(`click`,r)}}}),"group-input":e({attrs:e=>({type:`checkbox`,form:e.form,checked:e.initial.length?``:void 0,required:e.required?``:void 0,disabled:e.disabled?``:void 0,"aria-hidden":`true`,tabindex:`-1`,style:v5}),bind:(e,{api:t,store:n})=>T5(e,{checked:()=>uR(n.get()).length>0,subscribe:n.subscribe,focus:t.focus,reset:t.internal.reset,disabled:t.internal.setFormDisabled})})}),agent:{actions:[`setValue`,`setAll`],closed:!0,items:e=>e.internal.items()}});hf(),ts();function fR(e){let t=e.group?.();if(!t)return;let n=!!e.parent,r=e.groupValue,i=e.value??`on`;return{checked:n?r?t.internal.parentCheckedIn(r):t.parentChecked():r?r.includes(i):t.checked(i),name:n?void 0:e.name??t.name(),disabled:!!e.disabled||t.disabled(),readOnly:!!e.readOnly||t.readOnly(),form:e.form??t.form()}}var pR=function(e){let{store:t,element:n,options:r}=e,i=x6(e),a=()=>r().group?.(),o=()=>!!r().parent,s=rR(e,i,{owner:a,write(e,n,r){let{reason:a,event:s}=r;if(a===`restore`&&o())return!1;let c={reason:a===`press`?`item-press`:a,event:s};return(o()?e.setAll(n===!0&&!e.allEnabledChecked(),c):e.setChild(t.get().value,n===!0,c))?(i(`checked`,o()?e.parentChecked():e.checked(t.get().value),r),!0):!1}}),c=!1,l=(e,t)=>t===!1&&e!==!1&&!!n(`indicator`);A(e,[`exiting`],(e,t)=>`checked`in e&&e.checked!==t.checked?{exiting:l(t.checked,e.checked)}:void 0);let u=t.get().checked;return t.subscribe(()=>{let{checked:e}=t.get();if(e===u)return;let n=u;u=e,c=!0,t.set({exiting:l(n,e)})}),{...s,isChanged:()=>c,internal:{...s.internal,joinGroup(e){let n=a();if(!n)return()=>{};let i=()=>{let e=fR(r());if(!e)return;let{name:i,disabled:a,readOnly:s,form:c}=e;bo(t,{checked:o()?n.parentChecked():n.checked(t.get().value),controls:o()&&n.childIds()||void 0,name:i,disabled:a,readOnly:s,form:c})},s=n.subscribe(i);if(i(),o())return s;let c=()=>n.register(t.get().value,e,()=>Q(t.get())),l=c(),{value:u}=t.get(),d=Q(t.get()),f=t.subscribe(()=>{let e=t.get();e.value===u?Q(e)!==d&&n.internal.refreshChildren():(u=e.value,l(),l=c()),d=Q(e)});return()=>{s(),f(),l()}},finishExit(){t.set({exiting:!1})}}}},mR=e=>({...aR(e),indeterminate:e.checked===`indeterminate`}),hR=Z({name:`checkbox`,options:{checked:eR,defaultChecked:eR,onCheckedChange:`callback`,disabled:`boolean`,readOnly:`boolean`,required:`boolean`,name:`string`,value:`string`,form:`string`,controller:`value`,parent:`boolean`,group:`value`,groupValue:`list`},state:e=>{let t=fR(e);return{...tR(t?{...e,...t}:e),exiting:!1,controls:void 0}},controlled:[`checked`],live:[`controls`],sync:function(e){let t=fR(e);return t?{...t,required:!!e.required,value:e.value??`on`}:nR(e)},api:pR,slots:e=>{let{root:t,input:n}=sR(`checkbox`,e,mR);return{root:e({...t,live:bT(e=>({"aria-controls":e.controls})),bind:(e,n)=>{let r=n.api.internal.joinGroup(e),i=t.bind?.(e,n);return()=>{i?.(),r()}}}),input:n,indicator:e({props:{keepMounted:`boolean`},present:(e,{props:t})=>!!t.keepMounted||e.checked!==!1||e.exiting,state:mR,attrs:e=>({...oR(e),...mf(e.exiting)}),bind(e,{api:t,store:n,props:r}){let i,a=n.get().checked!==!1;a&&t.isChanged()&&(i=vd(e));let o=n.subscribe(()=>{let{checked:o,exiting:s}=n.get();e.toggleAttribute(`data-checked`,o===!0),e.toggleAttribute(`data-unchecked`,o===!1),e.toggleAttribute(`data-indeterminate`,o===`indeterminate`),o!==!1!==a&&(a=o!==!1,i?.(),i=void 0,a?i=dd(e):(s||r.keepMounted)&&(i=Td(e,()=>{i=void 0,t.internal.finishExit()})))});return()=>{o(),i?.()}}})}},agent:{actions:[`setChecked`]}}),gR=Z({name:`switch`,options:{checked:`boolean`,defaultChecked:`boolean`,onCheckedChange:`callback`,disabled:`boolean`,readOnly:`boolean`,required:`boolean`,name:`string`,value:`string`,form:`string`,controller:`value`},state:e=>tR(e),controlled:[`checked`],sync:nR,api:e=>rR(e,x6(e)),slots:e=>({...sR(`switch`,e,aR),thumb:e({state:aR,attrs:e=>oR(e)})}),agent:{actions:[`setChecked`]}}),_R=[`getChecked`,`setChecked`,`toggle`,`focus`];$(hR,{root:{tag:`ui-checkbox`,formAssociated:!0,kinds:{group:null,groupValue:null},options:e=>({group:()=>TP(e.parentElement?.closest(`ui-checkbox-group`))?.api}),state:{checked:{get:e=>e.getChecked(),set:(e,t)=>e.internal.write(t)}},api:_R},indicator:`ui-checkbox-indicator`}),$(dR,{root:{tag:`ui-checkbox-group`,self:`group`,display:`block`,formAssociated:!0,state:{value:{get:e=>e.getValue(),set:(e,t)=>e.setValue(t??[])}},api:[`getValue`,`setValue`,`focus`]}});function vR(e,t){return{hidden:e?void 0:t?`until-found`:``}}function yR(e,t){let n=!1,r=()=>{let r=t.findable();if(t.shown()){(r||n)&&(n=!1,e.getAttribute(`hidden`)===`until-found`&&e.removeAttribute(`hidden`));return}let i=e.getAttribute(`hidden`);r?i!==`until-found`&&(e.setAttribute(`hidden`,`until-found`),n=!0):i===`until-found`&&e.setAttribute(`hidden`,``)};r();let i=typeof MutationObserver>`u`?void 0:new MutationObserver(r);return i?.observe(e,{attributes:!0,attributeFilter:[`hidden`]}),e.addEventListener(`beforematch`,t.reveal),Object.assign(()=>{i?.disconnect(),e.removeEventListener(`beforematch`,t.reveal)},{check:r})}function bR(e,t){let n=[],r=(n,r=n)=>t.size(e,n,r),i=()=>t.isOpen()||t.isExiting(),a=!1,o=()=>{a&&!i()&&!e.hasAttribute(`hidden`)&&e.setAttribute(`hidden`,t.isFindable()?`until-found`:``)},s=yR(e,{shown:i,findable:t.isFindable,reveal:t.reveal});n.push(s);let c,l=()=>{c?.(),c=void 0},u=()=>{l(),a=!1;let n=t.opening();if(n!==`animate`){let i=()=>{for(let t of e.getAnimations?.()??[])t.finish()};if(n===`mount`){let e=requestAnimationFrame(i);c=()=>cancelAnimationFrame(e)}else i();r(`auto`),n===`instant`&&t.settled(!0)}else a=e.hasAttribute(`hidden`),e.removeAttribute(`hidden`),e.removeAttribute(`data-closed`),e.setAttribute(`data-open`,``),c=dd(e,()=>{c=void 0,r(`auto`),t.settled(!0)}),r(`${e.scrollHeight}px`,`${e.scrollWidth}px`)},d=()=>{if(l(),e.contains(document.activeElement)&&t.trigger()?.focus({preventScroll:!0}),!t.isExiting()){r(`0px`),o(),t.settled(!1);return}e.removeAttribute(`data-open`),e.setAttribute(`data-closed`,``);let n=!1,i=()=>{let i=getComputedStyle(e);return r(i.height,i.width),e.offsetHeight,c=Td(e,()=>{n=!0,r(`0px`),t.exited(),o(),t.settled(!1)})},a=i();if(n)return;let s=e.scrollHeight;queueMicrotask(()=>{c===a&&e.scrollHeight!==s&&(a(),r(`auto`),i())})},f=t.isOpen();return f?u():r(`0px`),n.push(t.subscribe(()=>{s.check(),t.isOpen()!==f&&((f=!f)?u():d())})),n.push(l),()=>n.forEach(e=>e())}function xR(e,t){return n=>{let r=e.subscribe(n),i=uc(t,n);return()=>{r(),i()}}}var SR=t((()=>{nu(),hf()}));SR();function CR(e){let t=e,n=0;return{set(e){t=e,n=Date.now()},take(){let r=Date.now()-n<100?t:e;return t=e,r}}}var wR={preventScroll:!0,focusVisible:!1};function TR(e){e&&typeof document<`u`&&document.activeElement!==e&&e.focus(wR)}SR(),nu(),$(Z({name:`collapsible`,options:{open:`boolean`,defaultOpen:`boolean`,onOpenChange:`callback`,onOpenChangeComplete:`callback`,disabled:`boolean`,controller:`value`},state:e=>({open:e.defaultOpen??!1,disabled:!1,formDisabled:!1,exiting:!1,panel:null}),asleep:e=>e.open===void 0&&!e.defaultOpen&&!e.controller,sync:e=>({disabled:e.disabled??!1,...e.open===void 0?{}:{open:e.open}}),api(e){let{id:t,store:n,options:r,element:i}=e,a=x6(e),o,s=CR(`imperative`);A(e,[`exiting`],(e,t)=>`open`in e&&e.open!==t.open?{exiting:!e.open&&t.panel===!0}:void 0);let c=n.get().open;n.subscribe(()=>{let{open:e}=n.get();if(e===c)return;c=e;let t=s.take();o=e?t:void 0,n.set({exiting:!e&&n.get().panel===!0})});function l(e,{reason:t=`imperative`,event:r}={}){if(n.get().open===e)return!1;s.set(t);let i=a(`open`,e,{reason:t,event:r});return i||s.take(),i}return{id:t,options:r,isOpen:()=>n.get().open,setOpen:l,open:e=>l(!0,e),close:e=>l(!1,e),toggle:e=>l(!n.get().open,e),focus:()=>i(`trigger`)?.focus(),internal:{triggerElement:()=>i(`trigger`),opening:()=>o===void 0?`mount`:o===`find-in-page`?`instant`:`animate`,registerPanel(){return n.set({panel:!0}),()=>n.set({panel:!1,exiting:!1})},exited:()=>n.set({exiting:!1}),settled(e){o=void 0,r().onOpenChangeComplete?.(e)}}}},slots:e=>({root:e({state:e=>({open:e.open,disabled:Q(e)}),attrs:e=>({...r(e.open),"data-disabled":Q(e)?``:void 0}),asleep(e,{store:t}){return Ci(e),C5(e,t)}}),trigger:e({state:e=>({open:e.open,disabled:Q(e)}),attrs:(e,{id:t})=>({id:`${t}-trigger`,type:`button`,"aria-expanded":String(e.open),"aria-controls":e.panel??e.open?`${t}-panel`:void 0,"aria-disabled":Q(e)?`true`:void 0,...r(e.open),"data-disabled":Q(e)?``:void 0}),direct:xT([`aria-controls`]),press({api:e,el:t,store:n},r){Q(n.get())?r?.preventDefault():(TR(t),e.toggle({reason:`trigger-press`,event:r}))},asleep(e){return Ci(e),n8(e,{links:!0})},bind(e,{store:t}){Eb(t,`panel`)}}),panel:e({props:{keepMounted:`boolean`,hiddenUntilFound:`boolean`},present:(e,{props:t})=>e.open||e.exiting||!!t.keepMounted||!!t.hiddenUntilFound,state:e=>({open:e.open,disabled:Q(e)}),attrs:(e,{id:t,props:n})=>({id:`${t}-panel`,...vR(e.open||e.exiting,!!n.hiddenUntilFound),...r(e.open),"data-disabled":Q(e)?``:void 0}),asleep(e,t){lc(t)},bind(e,t){let{api:n,store:r}=t,i=n.internal.registerPanel(),a=bR(e,{size(e,t,n){e.style.setProperty(`--collapsible-panel-height`,t),e.style.setProperty(`--collapsible-panel-width`,n)},isOpen:()=>r.get().open,isExiting:()=>r.get().exiting,isFindable:()=>!!t.props.hiddenUntilFound,opening:n.internal.opening,reveal:e=>n.open({reason:`find-in-page`,event:e}),trigger:n.internal.triggerElement,subscribe:xR(r,t),settled:n.internal.settled,exited:n.internal.exited});return()=>{a(),i()}}})}),agent:{actions:[`setOpen`],reveals:!0}}),{root:{tag:`ui-collapsible`,display:`block`,state:{open:{get:e=>e.isOpen(),set:(e,t)=>e.setOpen(!!t)}},api:[`isOpen`,`setOpen`,`open`,`close`,`toggle`,`focus`]},trigger:{tag:`ui-collapsible-trigger`,display:`contents`,target:CN},panel:{tag:`ui-collapsible-panel`,display:`block`}});var ER=Z({name:`combobox`,options:{container:`value`,value:`string`,defaultValue:`string`,onValueChange:`callback`,query:`string`,defaultQuery:`string`,onQueryChange:`callback`,open:`boolean`,defaultOpen:`boolean`,onOpenChange:`callback`,onOpenChangeComplete:`callback`,multiple:`boolean`,maxSelected:`number`,pendingAnnouncement:`string`,items:`value`,emptyItems:`value`,filter:sS([`contains`,`startsWith`],`contains`),itemToValue:`value`,itemToLabel:`value`,isItemEqualToValue:`value`,autoHighlight:e=>e===null?void 0:e===`always`||e===`selected`?e:e!==`false`,keepQuery:`boolean`,allowCustomValue:`boolean`,status:`string`,onHighlight:`callback`,onLoadMore:`callback`,announcement:`value`,loop:`boolean`,modal:Ep,presentation:`string`,disabled:`boolean`,readOnly:`boolean`,required:`boolean`,name:`string`,form:`string`,controller:`value`,dismissible:`boolean`,onDismissAttempt:`callback`},state:function(e){let t=xC(e);return{...t,query:e.query??e.defaultQuery??nT(e,t.value),dirty:!1,labeled:!1,fieldName:null,inlineInput:!1,inputBesideTrigger:!1,maxSelected:e.maxSelected,pending:!1,error:void 0,visibleChips:null}},live:[`highlighted`,`labels`],controlled:[`open`,`value`,`query`],sync:function(e){return{...SC(e),maxSelected:e.maxSelected}},api:iT,slots:e=>EE(e),agent:{actions:[`setOpen`,`setValue`,`clear`,`setQuery`],closed:!0}}),ez=e=>e?.querySelector(`:scope > template`)??null;function tz(e,t,n=!0){let r=e?.content.querySelector(t);return r?r.cloneNode(n):document.createElement(t)}function nz(e,t={},n,r){let i=tz(r,e);for(let[e,n]of Object.entries(t))n!==void 0&&n!==!1&&i.setAttribute(e,n===!0?``:n);if(n){let t=i.querySelector(`${e}-text`);t?t.textContent=n:i.prepend(n)}return i}function rz(e){return e.split(`,`).map(e=>e.trim()).filter(Boolean)}var iz={context:e=>({text:e.textContent||(e.parentElement?.closest(e.localName.replace(/-text$/,``))?.getAttribute(`label`)??``),write:!0}),kinds:{text:null,write:null}},az={display:`block`,context:()=>({stash:!0}),kinds:{stash:null}};function oz(e,t,n=e=>String(e),r){return t.map(t=>{if(typeof t==`string`)return nz(`${e}-item`,{value:t,label:t},t,r);if(`type`in t&&t.type===`separator`)return nz(`${e}-separator`,{},``,r);if(`type`in t&&t.type===`group`){let i=tz(r,`${e}-group`,!1);return t.label&&i.append(nz(`${e}-group-label`,{},t.label,r)),i.append(...oz(e,t.items,n,r)),i}let i=t,a=nz(`${e}-item`,{value:n(i.value),label:i.label,disabled:i.disabled},i.label,r);return i.keywords&&a.setAttribute(`keywords`,i.keywords.join(`,`)),i.shortcut&&a.setAttribute(`shortcut`,i.shortcut),a})}function sz(e,t,n){if(!t)return e;let r=new Map(v9(t,e=>ha(e,n)).map(e=>[e.key,e]));return e.map(e=>r.get(e)?.value??e)}function cz(e,t,n){let r=e.getAttribute(`default-value`)??e.getAttribute(`value`);if(r===null||!t||!n)return;let i=e.hasAttribute(`multiple`)&&e.getAttribute(`multiple`)!==`false`,a=i?rz(r):[r],o=n.getValue();if(!(i?Array.isArray(o)&&o.length===a.length&&o.every((e,t)=>e===a[t]):o===a[0]))return;let s=sz(a,t,n.internal.options().itemToValue);s.every((e,t)=>e===a[t])||n.internal.adoptValue(i?s:s[0])}var lz=new WeakSet,uz=new WeakMap,dz=e=>lz.has(e);function fz(e,t,n,r,i){let a=Array.from(e.querySelectorAll(`${t}-item`)).some(e=>!lz.has(e));if(!a&&uz.get(e)===n)return;if(a){for(let t of Array.from(e.children))lz.has(t)&&t.remove();uz.delete(e);return}uz.set(e,n);let o=oz(t,n,i,r);for(let e of o)lz.add(e),e.querySelectorAll(`${t}-item`).forEach(e=>lz.add(e));mz(e,o,dz,`${t}-select-all`)}var pz=new WeakMap;function mz(e,t,n,r){let i=new Map;for(let t of e.children){let e=pz.get(t);e!==void 0&&n(t)&&!i.has(e)&&i.set(e,t)}let a=t.map(e=>{let t=e.outerHTML,n=i.get(t);return n?(i.delete(t),n):(pz.set(e,t),e)}),o=new Set(a);for(let t of Array.from(e.children))n(t)&&!o.has(t)&&t.remove();let s=Array.from(e.children).filter(n),c=Array.from(e.children).find(e=>!n(e)&&e.localName!==r)??null,l=new Set,u=0;for(let t of a){for(;s[u]&&l.has(s[u]);)u++;s[u]===t?u++:e.insertBefore(t,s[u]??c),l.add(t)}}var hz=`ui-combobox`,gz=new WeakMap,_z=new WeakSet,vz=new WeakSet,yz=new WeakSet;function bz(e,t){let n;return(hI(e,hz)??e).dispatchEvent(new CustomEvent(`create`,{composed:!0,detail:{value:t,waitUntil:e=>n=e}})),n}var xz=new WeakMap;function Sz(e,t,{force:n=!1,settled:r=!1}={}){let i=e.querySelector(`ui-combobox-chips`);if(!i)return;let a=Array.from(i.querySelectorAll(`ui-combobox-chip`));if(a.some(e=>!_z.has(e))){for(let e of a)_z.has(e)&&e.remove();xz.delete(i);return}let o=a.filter(e=>e.parentElement===i),s=t.getValue(),{selection:c}=t.internal,l=c.values().map(e=>t.internal.labelOf(e)),u=xz.get(i),d=l.join(`
`);if(!n&&u&&u.value===s&&u.labels===d)return;let f=c.keys(),p=new Set(f),m=new Map(o.map(e=>[e.getAttribute(`value`),e]));if(!r&&f.some(e=>!m.has(e))){queueMicrotask(()=>Sz(e,t,{force:n,settled:!0}));return}xz.set(i,{value:s,labels:d});for(let[e,t]of m)p.has(e??``)||t.remove();let h=i.querySelector(`:scope > ui-combobox-chips-overflow`)??i.querySelector(`ui-combobox-input`);for(let[t,n]of f.entries()){let r=m.get(n);if(!r){if(r=tz(ez(e),`ui-combobox-chip`),_z.add(r),r.setAttribute(`value`,n),!r.querySelector(`:scope > ui-combobox-chip-remove`)){let e=nz(`ui-combobox-chip-remove`);e.append(nz(`button`,{type:`button`},`×`)),r.append(e)}r.prepend(document.createTextNode(``))}let a=l[t],o=r.firstChild;o?.nodeType===Node.TEXT_NODE&&o.textContent!==a&&(o.textContent=a),r.querySelector(`:scope > ui-combobox-chip-remove > button`)?.setAttribute(`aria-label`,`Remove ${a}`),i.insertBefore(r,h)}}var Cz=new WeakSet,wz=new WeakMap,Tz=new WeakMap;function Ez(e,t){let{items:n}=e,r=gz.get(e);if(!n){r?.remove(),gz.delete(e);return}let i=t.internal.listbox.visibleData()?.list??n,a=t.internal.keyOf,o=[...e.querySelectorAll(`ui-combobox-content, ui-combobox-list`)].find(t=>!r?.contains(t)&&t.closest(`ui-combobox`)===e);o&&!wz.has(e)&&wz.set(e,o.localName===`ui-combobox-list`?o:o.querySelector(`ui-combobox-list`));let s=wz.has(e)?wz.get(e)??null:r?.querySelector(`ui-combobox-list`)??null;if(wz.has(e)&&!s)return;if(s){if(!o&&!r&&!s.isConnected)return;if(Array.from(s.querySelectorAll(`ui-combobox-item`)).some(e=>!Cz.has(e))){for(let e of Array.from(s.children))Cz.has(e)&&e.remove();Tz.delete(s);return}if(Tz.get(s)===i)return;Tz.set(s,i);let t=oz(`ui-combobox`,i,a,ez(e));for(let e of t)Cz.add(e),e.querySelectorAll(`ui-combobox-item`).forEach(e=>Cz.add(e));mz(s,t,e=>Cz.has(e),`ui-combobox-select-all`);return}let c=ez(e),l=tz(c,`ui-combobox-content`,!1),u=tz(c,`ui-combobox-list`,!1);l.append(u),gz.set(e,l),e.append(l),Ez(e,t)}$(ER,{root:{tag:hz,defaults:{loop:!0,dismissible:!0},formAssociated:!0,display:`contents`,kinds:hL,properties:[`filter`],options:e=>{let t=e,n=e.hasAttribute(`multiple`)&&e.getAttribute(`multiple`)!==`false`,r=e.getAttribute(`default-value`)??e.getAttribute(`value`),i=t.items,a=e=>sz(e,i,t.itemToValue);return{items:i,...(typeof t.filter==`function`||t.filter===!1)&&{filter:t.filter},itemToValue:t.itemToValue,itemToLabel:t.itemToLabel,isItemEqualToValue:t.isItemEqualToValue,container:void 0,...r!==null&&{defaultValue:n?a(rz(r)):a([r])[0]}}},state:{value:{get:e=>e.getValue(),set:(e,t)=>{if(typeof t!=`string`)return e.setValue(t);let n=(e.internal.options().multiple?rz(t):[t]).map(t=>e.internal.listbox.valueOf(t)??t);e.setValue(e.internal.options().multiple?n:n[0]??null)}},query:{get:e=>e.getQuery(),set:(e,t)=>e.setQuery(t??``)},..._L},api:[`isOpen`,`setOpen`,`open`,`close`,`toggle`,`getValue`,`setValue`,`clear`,`getQuery`,`setQuery`,`focus`],portal:function(e){let t=pL(e);return{slots:[...t.slots,`input`],container(e,n){if(n.slot!==`input`)return t.container(e,n);let r=TP(e),i=mL.get(e),a=n.el?.parentElement??null,o=r&&Es(r.part(`header`,{}))&&r.api.internal.contentElement?.();if(!r||!o)return i?.remove(),a===i?null:a;let s=i??e.ownerDocument.createElement(`div`);return i||(s.setAttribute(`data-slot`,Cs(r.part(`header`,{}))[`data-slot`]??``),mL.set(e,s)),s.parentElement!==o&&o.prepend(s),s}}}(`ui-combobox-viewport`),render(e,{api:t,subscribe:n}){let r=e;return cz(e,r.items,t),Sz(r,t,{force:!0}),(r.items||gz.has(e))&&Ez(r,t),n(()=>{Sz(r,t),(r.items||gz.has(e))&&Ez(r,t)})}},label:{tag:`ui-combobox-label`,display:`block`},input:{tag:`ui-combobox-input`,display:`contents`,target:wN(`input`)},trigger:{tag:`ui-combobox-trigger`,display:`contents`,target:wN(`button`),feature:tD},clear:{tag:`ui-combobox-clear`,display:`contents`,target:wN(`button`),feature:oD},content:{tag:`ui-combobox-content`,kinds:hL},list:{tag:`ui-combobox-list`,display:`block`},item:{tag:`ui-combobox-item`,display:`block`,properties:[`value`]},"item-indicator":{tag:`ui-combobox-item-indicator`,feature:rD},"item-icon":{tag:`ui-combobox-item-icon`,feature:lD},"value-icon":{tag:`ui-combobox-value-icon`,feature:lD},group:{tag:`ui-combobox-group`,display:`block`},"group-label":{tag:`ui-combobox-group-label`,display:`block`},separator:{tag:`ui-combobox-separator`,display:`block`},create:{tag:`ui-combobox-create`,display:`block`,feature:uD,render(e){e.childNodes.length||vz.add(e)},kinds:{text:null},context:e=>({onCreate:t=>bz(e,t),text:vz.has(e)})},empty:{tag:`ui-combobox-empty`,feature:iD,...az},status:{tag:`ui-combobox-status`,display:`block`,feature:aD},chips:{tag:`ui-combobox-chips`,feature:dD,display:`block`},chip:{tag:`ui-combobox-chip`,feature:dD,display:`block`},"chips-overflow":{tag:`ui-combobox-chips-overflow`,feature:dD,render(e){e.childNodes.length||yz.add(e)},context:e=>({text:yz.has(e)}),kinds:{text:null}},"item-text":{tag:`ui-combobox-item-text`,feature:nD,...iz},"select-all":{tag:`ui-combobox-select-all`,display:`block`,feature:cD,context:e=>{let t=e.closest(`ui-combobox-group`);return{id:lS(t?xN(t):void 0)}}},"chip-remove":{tag:`ui-combobox-chip-remove`,feature:dD,display:`contents`,target:wN(`button`),context:e=>({value:e.closest(`ui-combobox-chip`)?.getAttribute(`value`)??``})},arrow:{tag:`ui-combobox-arrow`,display:`block`,feature:sD}});var eB=(e,t)=>.09*e.length/t.length;function tB(e,t,n){for(let r=n;r!==-1;r=e.indexOf(t,r+1))if(n9(e,r))return r;return-1}function nB(e,t){let n=0,r=-2,i=0,a=0;for(let o=0;o<t.length;o++){let s=t.charCodeAt(o);if(s===32)continue;let c=s>=55296&&s<=56319&&o+1<t.length?t.slice(o,++o+1):t[o],l=e.indexOf(c,n);if(l===-1)return 0;a++,n9(e,l)&&(i+=1),l===r+1&&(i+=1),r=l,n=l+1}return a?.1+.4*i/(2*a):0}function rB(e,t){if(e===t)return 1;let n=e.indexOf(t);return n===0?.9+eB(t,e):n>0?(tB(e,t,n)===-1?.6:.75)+eB(t,e):nB(e,t)}var iB,aB=-1,oB=``;function sB(e){let t=T7();return(e!==iB||t!==aB)&&(iB=e,aB=t,oB=s9(e)),oB}function cB(e,t){let n=sB(t);if(!n)return 1;let r=rB(s9(e.label),n),i=e.keywords;if(i)for(let e=0;e<i.length;e++){let t=rB(s9(i[e]),n)*.95;t>r&&(r=t)}return r}io();var lB=e=>e===`fuzzy`?cB:e;function uB(e,t){let{id:n,store:r,options:i}=e,a=!1,s=null,c,l=()=>c??t.query(),u,d=bC({count:()=>f.count(),query:l,status:()=>r.get().status,onLoadMore:()=>i().onLoadMore}),f=oS({store:r,onDestroy:e.onDestroy,focus:()=>r.get().focusInList?`real`:`virtual`,items:t.items,emptyItems:t.emptyItems,toKey:e=>String(e??``),filter:()=>lB(t.filter()),rank:()=>t.filter()===`fuzzy`||typeof t.filter()==`function`,query:l,loop:()=>i().loop??!0,skipDisabled:!0,active:()=>r.get().open,onHighlight:t.onHighlight,onLastReached:d.reached,container:t.container,scrollRoot:t.scrollRoot,onRegister(){a||(a=!0,eo(()=>{a=!1,r.set({mounts:r.get().mounts+1})}))}});pS(r,f);let p=t=>e.props(`item`,t);function m(e){let{highlighted:n,settled:i}=r.get();if(!t.items()&&!i)return n;let a=t.autoHighlight(),o=a===`always`||a===`typing`&&l()!==``,s=n!==null&&f.entries().some(e=>e.key===n),c=o?t.preferred?.(f)??f.firstEnabled()??null:null;return e&&o?c:s?n:c}function h(e,n){let i=m(e);i!==r.get().highlighted&&t.highlight(i,n)}let g=t.query(),_=r.get();r.subscribe(()=>{let e=r.get(),n=_;_=e;let i=t.query();if(i!==g){g=i;let e=s??{reason:`imperative`};s=null,h(!0,e)}else if(e.mounts!==n.mounts&&!t.settlesMount?.()||e.items!==n.items||e.settled!==n.settled){let r=n.highlighted===null?null:{reason:`item-removed`};e.highlighted===n.highlighted?h(!1,r):t.highlight(e.highlighted,r)}}),e.onOptions(()=>{if(u===void 0)return;let e=u,n=s;u=void 0,queueMicrotask(()=>{t.query()===e&&h(!0,n)})});let v=t.autoHighlight();return e.onOptions(()=>{let e=t.autoHighlight();e!==v&&(v=e,queueMicrotask(()=>h(!1,{reason:`imperative`})))}),yC({store:r,query:t.query,count:()=>f.count(),loading:()=>r.get().status===`loading`,shown:()=>r.get().open,silent:()=>tm(e,`status`).length>0,empty:()=>tm(e,`empty`).length>0,announcement:()=>i().announcement,onDestroy:e.onDestroy}),{listbox:f,itemProps:p,settledHighlight:m,settle:h,navigate:function(e){let n=EC(e,{apple:fe()});if(n===void 0||e.altKey&&e.key===`ArrowUp`)return!1;if(!r.get().open)return!t.open||n!==1&&n!==-1?!1:(e.preventDefault(),t.open(e,n===-1?`last`:`first`),!0);e.preventDefault();let i=f.stepKey(n);return i!==void 0&&t.highlight(i,{reason:`list-navigation`,event:e}),!0},loadMore:d,matchQuery:t.query,matchMode:()=>mC(t.filter()),cause(e,t){s={reason:e,event:t}},settleFor(e){u=t.query(),c=e;try{h(!0,s)}finally{c=void 0}},hover(e,n){n.pointerType!==`touch`&&r.get().open&&!p(e)?.disabled&&r.get().highlighted!==e&&t.highlight(e,{reason:`item-hover`,event:n})},isEmpty:e=>(!!t.items()||e.settled)&&f.count()===0,itemCount:()=>f.count(),filterQuery:t.query,activeDescendant(e){let{highlighted:t}=e;if(e.open&&!e.focusInList&&t!==null&&f.element(t)?.isConnected)return`${n}-option-${o(t)}`}}}z();var dB=e=>e.pages.at(-1)??null,fB=function(e){let{id:t,store:n,options:r,element:i}=e;p6(e,()=>n.get().pending.length>0);let a=x6(e),o=t=>e.props(`item`,t),s=()=>E8(n.get().items,n.get().pages),c=e=>e===null?-1:d.listbox.entries().findIndex(t=>t.key===e);function l(e,t){return e===n.get().value?!1:t?a(`value`,e,{reason:t.reason,event:t.event,index:c(e)}):(r().value===void 0&&n.set({value:e}),!1)}let u=null,d=uB(e,{query:()=>n.get().composingFrom??n.get().query,items:s,emptyItems:()=>n.get().pages.length?void 0:r().emptyItems,filter:()=>r().filter??`fuzzy`,autoHighlight:()=>r().autoHighlight!==!1&&`always`,highlight:l,container:()=>i(`list`),scrollRoot:()=>i(`root`),settlesMount:()=>u!==null});function f(e,t,n,r=!1){return d.cause(t,n),a(`query`,e,{reason:t,event:n,composing:r})}function p(e,t,n,i=!1){let a=f(e,t,n,i);return a&&!i&&r().query!==void 0&&r().value!==void 0&&r().filter!==!1&&d.settleFor(e),a}let m=null;function h(e,t,r){let{pages:i,query:o,queries:s}=n.get();return m={reason:t,event:r},a(`pages`,[...i,e],{reason:t,event:r})?(n.set({queries:[...s.slice(0,i.length),o]}),f(``,t,r),!0):!1}function g(e,t){let{pages:r,queries:i}=n.get();return!r.length||(m={reason:e,event:t},!a(`pages`,r.slice(0,-1),{reason:e,event:t}))?!1:(n.set({queries:i.slice(0,r.length-1)}),f(i[r.length-1]??``,e,t),!0)}function _(e,{event:t,reason:i=`item-press`}){let a=o(e),s=ex(n.get().items,e)??ex(r().emptyItems,e);if(!a&&!s)return;if(a?.disabled||s?.disabled||n.get().pending.includes(e)){t?.type===`click`&&t.preventDefault();return}n.get().error?.key===e&&n.set({error:null});let c=t&&!t.defaultPrevented?t:ee(),l=y6(`action`,t),u=[a?.onSelect?.(c,{source:l})],d=a?.page??(s?.items?s.value:void 0);c.defaultPrevented||(d===void 0?u.push(r().onAction?.(e,{event:t,source:l})):h(d,i,t));let f=u.filter(u6);if(!f.length)return;n.set({pending:[...n.get().pending,e]});let p=()=>n.get().pending.filter(t=>t!==e);Promise.all(f).then(()=>n.set({pending:p()}),t=>n.set({pending:p(),error:{key:e,reason:t}}))}A(e,[`highlighted`],(e,t)=>`value`in e&&e.value!==t.highlighted?{highlighted:e.value}:void 0);let v=n.get().value,y=n.get().pages,b=n.get().mounts;n.subscribe(()=>{let e=n.get();if((e.value!==e.highlighted||e.value!==v)&&(v=e.value,d.listbox.highlight(e.value)),e.pages!==y){y=e.pages;let t=m??{reason:`imperative`};m=null,s()?d.settle(!0,t):u=t}else if(u&&e.mounts!==b){let e=u;u=null,d.settle(!0,e)}b=e.mounts});let x={id:t,getValue:()=>n.get().value,setValue:(e,{reason:t=`imperative`,event:n}={})=>l(e,{reason:t,event:n}),getQuery:()=>n.get().query,setQuery:(e,{reason:t=`imperative`,event:n}={})=>p(e,t,n),getPages:()=>n.get().pages,setPages(e,{reason:t=`imperative`,event:n}={}){return m={reason:t,event:n},a(`pages`,e,{reason:t,event:n})},push:(e,{reason:t=`imperative`,event:n}={})=>h(e,t,n),pop:({reason:e=`imperative`,event:t}={})=>g(e,t),run(e){let t=e??n.get().value;t!==null&&_(t,{})},focus:()=>i(`input`)?.focus(),internal:{...d,options:r,itemProps:o,run:_,press:(e,t)=>_(e,{event:t}),text:e=>e.query,typed:(e,t)=>p(e.value,`input-change`,t,bw(n,t,()=>n.get().query)),onCompositionEnd:(t,r)=>{t.value===n.get().query?(d.cause(`input-change`,r),xw(e,n,`query`,t.value,r)):p(t.value,`input-change`,r)},onInputKeyDown:function(e){if(d.navigate(e))return;let{value:t,query:r,pages:i}=n.get();switch(e.key){case`Enter`:{if((e.ctrlKey||e.metaKey||e.altKey)&&sb(lb,e))return;if(t===null){I(e)||e.preventDefault();return}let n=d.listbox.element(t);n?.matches(`a[href]`)?n.click():_(t,{event:e}),e.preventDefault();return}case`Escape`:if(!r&&!i.length)return;e.preventDefault(),r?p(``,`escape-key`,e):g(`escape-key`,e);return;case`Backspace`:!e.target.value&&i.length&&(e.preventDefault(),g(`back`,e))}},onCurrentPage:(e,t)=>t===void 0||t===dB(e),shortcutOf:t=>pb(e,`item`,t),bindDataShortcuts:function(e){let t,r=[],i=()=>{let{items:i}=n.get();i!==t&&(t=i,r.forEach(e=>e()),r=tx(i).map(({value:t,shortcut:n})=>lb.register(n,e=>_(t,{event:e,reason:`shortcut`}),{layer:e})))};i();let a=n.subscribe(i);return()=>{a(),r.forEach(e=>e())}},bindItemShortcut:function(e,t,r){return fb(()=>{let e=o(t);return e?.data||ex(n.get().items,t)?.shortcut?void 0:e?.shortcut},e=>_(t,{event:e,reason:`shortcut`}),{layer:e},r)},syncPlatform:()=>db(n)}};return n.get().value!==null&&d.listbox.highlight(n.get().value),d.settle(!1,null),x};s(),gs(),nu();var pB=[];function mB(e,t,n){return{highlighted:e.highlighted===t,disabled:!!n.disabled,pending:e.pending.includes(t),error:e.error?.key===t?e.error.reason:void 0}}var hB={open:[],value:[],query:[],composingFrom:[],queries:[],items:[],status:[],mounts:[],settled:[],listed:[],groupLabels:[],fieldName:[]},gB=function(){let e=(e,t)=>e.internal.text(t);return{role:`combobox`,focus:`native`,keys:xS,attrs:(t,{id:n,api:r})=>({id:`${n}-input`,value:e(r,t),autocomplete:`off`,autocapitalize:`none`,spellcheck:`false`,"aria-expanded":String(t.open)}),live:bT((e,{api:t})=>({"aria-activedescendant":t.internal.activeDescendant(e)})),on:{input:(e,{api:t,el:n})=>t.internal.typed(n,e),compositionend:(e,{api:t,el:n})=>t.internal.onCompositionEnd(n,e),keydown:(e,{api:t})=>t.internal.onInputKeyDown(e)},bind(t,{api:n,id:r,store:i}){let a=rw(t,i,r),o=t,s,c=()=>{let t=e(n,i.get());t!==s&&(s=t,o.value!==t&&(o.value=t))};l7(o,()=>[e(n,i.get())],()=>n.internal.typed(o)),c();let l=i.subscribe(c);return()=>{l(),a()}}}}(),_B={props:{value:`string`,label:`string`,keywords:`list`,disabled:`boolean`,index:`number`,group:{kind:`string`,from:`group.id`}},role:`option`,focus:`active-descendant`,attrs:(e,{id:t,key:n,props:r,api:i})=>({id:`${t}-option-${o(n)}`,tabindex:e.focusInList?`-1`:void 0,"aria-disabled":r.disabled?`true`:void 0,"aria-selected":void 0,...TS(r.index,i.internal.listbox),hidden:i.internal.listbox.matches(n,r)?void 0:``,"data-disabled":r.disabled?``:void 0}),direct:xT([`hidden`]),live:bT((e,{key:t})=>({"aria-selected":e.highlighted===t?`true`:`false`,"data-highlighted":e.highlighted===t?``:void 0})),on:{...Tw,pointermove:(e,{api:t,key:n})=>t.internal.hover(n,e)},press:({api:e,key:t},n)=>e.internal.press(t,n),bind(e,{api:t,key:n,props:r}){let i=ES(e,{api:t,key:n,props:r});return()=>{i(),e.removeAttribute(`data-highlighted`),e.setAttribute(`aria-selected`,`false`)}}},vB=e=>({root:e({state:e=>({page:dB(e),loading:e.status===`loading`}),attrs:e=>({"data-loading":e.status===`loading`?``:void 0}),bind(e,{api:t}){t.internal.syncPlatform();let n=t.internal.bindDataShortcuts(e),r=sa(e);return()=>{n(),r()}}}),input:e({...gB,keys:[...gB.keys,`Enter`,`Escape`,`Backspace`],state:e=>({page:dB(e)}),attrs:(e,t)=>({...gB.attrs(e,t),type:`text`,"aria-autocomplete":`list`,"aria-controls":e.listed===!1?void 0:`${t.id}-list`}),direct:xT([`aria-controls`]),bind(e,t){return Eb(t.store,`listed`),gB.bind(e,t)}}),list:e({role:`listbox`,keys:{none:`The search field handles them, and keeps focus while they move the highlight.`},state:(e,{api:t})=>({status:e.status,items:t.internal.listbox.visibleData()?.list??pB}),attrs:(e,{id:t})=>({id:`${t}-list`,...iw(e,t),"aria-busy":e.status===`loading`?`true`:void 0}),on:Tw,bind(e,{api:t,store:n}){let r=!0;queueMicrotask(()=>r&&n.set({settled:!0})),t.internal.syncPlatform();let i=t.internal.loadMore.bind(e),a=Tb(n,`listed`);return()=>{r=!1,i(),a(),n.set({settled:!1})}}}),item:e({..._B,props:{value:`id`,label:`string`,keywords:`list`,disabled:`boolean`,shortcut:`string`,page:`string`,index:`number`,onSelect:`action`,group:{kind:`string`,from:`group.id`},inPage:{kind:`string`,from:`page.value`},data:`boolean`},selects:X({highlighted:({key:e})=>[e],listing:({key:e})=>[e],pending:({key:e})=>[e],...hB}),present:(e,{props:t,api:n})=>n.internal.onCurrentPage(e,t.inPage),state:(e,{key:t,props:n})=>mB(e,t,n),attrs:(e,t)=>{let{key:n,props:r}=t,i=e.pending.includes(n),a=_B.attrs(e,t);return{...a,"aria-disabled":i?`true`:a[`aria-disabled`],"aria-busy":i?`true`:void 0,"aria-keyshortcuts":r.shortcut?ge(r.shortcut,e.apple):void 0,"data-pending":i?``:void 0}},bind(e,t){let n=_B.bind(e,t),r=t.api.internal.bindItemShortcut(e,t.key,e=>uc(t,e));return()=>{n(),r()}}}),"item-text":e(gC()),"item-icon":e(uw({component:`command`,...mw})),group:e(tC()),"group-label":e(dC()),separator:e(rC()),empty:e(iC()),status:e(aC()),page:e({props:{value:`string`},present:(e,{props:t})=>(t.value??null)===dB(e),role:`none`}),shortcut:e({props:{shortcut:{kind:`string`,from:`item`}},state:(e,{props:t})=>({text:t.shortcut?xe(t.shortcut,e.apple):``}),attrs:()=>({"aria-hidden":`true`,translate:`no`}),bind(e,{store:t,api:n,props:r}){if(e.childNodes.length)return;let i=()=>{let i=r.shortcut??n.internal.shortcutOf(e);e.textContent=i?xe(i,t.get().apple):``};i();let a=t.subscribe(i);return()=>{a(),e.textContent=``}}})});function yB(e,t){if(!e.items)return;let n=ez(e),r=e.querySelector(`:scope > ui-command-list`);r||(r=tz(n,`ui-command-list`,!1),e.append(r));let i=t.internal.listbox.visibleData()?.list??E8(e.items,t.getPages())??[];fz(r,`ui-command`,i,n)}$(Z({name:`command`,options:{value:`string`,defaultValue:`string`,onValueChange:`callback`,query:`string`,defaultQuery:`string`,onQueryChange:`callback`,pages:`list`,defaultPages:`list`,onPagesChange:`callback`,onAction:`action`,pendingAnnouncement:`string`,items:`value`,emptyItems:`value`,filter:sS([`contains`,`startsWith`,`fuzzy`],`fuzzy`),autoHighlight:`boolean`,loop:`boolean`,status:`string`,onLoadMore:`callback`,announcement:`value`,controller:`value`},state:function(e){return{open:!0,value:e.value===void 0?e.defaultValue??null:e.value,highlighted:null,query:e.query??e.defaultQuery??``,composingFrom:null,pages:e.pages??e.defaultPages??[],queries:[],items:e.items,status:e.status??`idle`,pending:[],error:null,apple:pe(),mounts:0,settled:!1,listed:null,focusInList:!1,groupLabels:[],fieldName:null,listing:fS}},live:[`value`,`highlighted`],controlled:[`value`,`query`,`pages`],sync:function(e){return{items:e.items,status:e.status??`idle`,...e.value===void 0?{}:{value:e.value},...e.query===void 0?{}:{query:e.query},...e.pages===void 0?{}:{pages:e.pages}}},api:fB,slots:e=>vB(e),agent:{actions:[`run`,`setValue`,`setQuery`,`setPages`]}}),{root:{tag:`ui-command`,display:`block`,defaults:{autoHighlight:!0,loop:!0},properties:[`filter`],options:e=>{let t=e;return{items:t.items,...(typeof t.filter==`function`||t.filter===!1)&&{filter:t.filter}}},state:{value:{get:e=>e.getValue(),set:(e,t)=>e.setValue(t||null)},query:{get:e=>e.getQuery(),set:(e,t)=>e.setQuery(t??``)},pages:{get:e=>e.getPages(),set:(e,t)=>e.setPages(typeof t==`string`?rz(t):t??[])}},api:[`getValue`,`setValue`,`getQuery`,`setQuery`,`getPages`,`setPages`,`push`,`pop`,`run`,`focus`],render(e,t){let n=e;return yB(n,t.api),t.subscribe(()=>yB(n,t.api))}},input:{tag:`ui-command-input`,display:`contents`,target:wN(`input`)},list:{tag:`ui-command-list`,display:`block`},"item-text":{tag:`ui-command-item-text`,...iz},item:{tag:`ui-command-item`,display:`block`,context:e=>{let t=e.closest(`ui-command-page`);return{data:dz(e),...t&&{inPage:t.getAttribute(`value`)}}},kinds:{data:null,inPage:null}},shortcut:{tag:`ui-command-shortcut`,kinds:{shortcut:{kind:`string`,from:`item`}}},page:{tag:`ui-command-page`,display:`contents`},"item-icon":`ui-command-item-icon`,group:{tag:`ui-command-group`,display:`block`},"group-label":{tag:`ui-command-group-label`,display:`block`},separator:{tag:`ui-command-separator`,display:`block`},empty:{tag:`ui-command-empty`,...az},status:{tag:`ui-command-status`,display:`block`}}),$(C8,{root:{tag:`ui-dialog`,display:`contents`,kinds:hL,defaults:{modal:!0,dismissible:!0,closeOnOutsidePress:vL},properties:[`persistentElements`],options:xL,state:_L,api:gL,portal:pL(`ui-dialog-viewport`,[...bL,`viewport`])}}),cL(C8,`viewport`,{tag:`ui-dialog-viewport`,kinds:{placed:null},context:e=>({placed:!fL(e)}),alone(e,t){fL(t)}}),typeof document<`u`&&cF(`ui-dialog-content[data-viewport]`,`block`),SL(C8,`ui-dialog`);var bB=`[data-slot="slider"],[data-slot="rating"],[data-slot="color-picker"],[data-slot="date-input"],[data-slot="time-input"],input:not([type="hidden"]):not([aria-hidden="true"]),select:not([aria-hidden="true"]),textarea:not([aria-hidden="true"]),[data-slot="checkbox-group"],[role="checkbox"],[role="switch"],[role="radiogroup"],[role="radio"],[role="combobox"],[role="slider"],[role="spinbutton"],[role="textbox"],[role="listbox"],[data-slot="file-input-trigger"],[data-slot="combobox-trigger"]`,xB=`[data-slot="toggle-group"],[data-slot="toggle"]`,SB=e=>e.matches(`[data-slot="slider"]`)&&!e.querySelector(`[data-slot="slider-thumb"][data-index="1"]`),CB=e=>e.matches(bB)&&!SB(e)||e.matches(xB);function wB(e,t=()=>!0){if(CB(e))return e;for(let n of Array.from(e.querySelectorAll(bB)))if(t(n)&&!SB(n))return n;return Array.from(e.querySelectorAll(xB)).find(t)}function TB(e){if(!e.matches(`[data-slot="slider-thumb-input"]`)&&tE(e,`aria-label`))return e.getAttribute(`aria-label`)??void 0}function EB(e,t){let n=e.getAttribute(`role`),r=n===`checkbox`||n===`switch`||n===`radio`||e instanceof HTMLInputElement&&(e.type===`checkbox`||e.type===`radio`),i=(e instanceof HTMLButtonElement&&!n||n===`button`)&&!e.hasAttribute(`aria-expanded`);r||i||n===`radiogroup`?(r&&!w5(e)&&e.focus(),e.click()):n===`group`?(e.querySelector(`input:not([type='hidden'])`)??e.querySelector(`[tabindex="0"]`))?.focus():e.focus(),t?.preventDefault()}function eV(e){let t=e instanceof HTMLLabelElement?e.control:null;return t instanceof HTMLElement&&t.tabIndex<0&&!t.hasAttribute(`tabindex`)?t:void 0}function tV(e,t,n){let r=e.target;if(n?.contains(r)&&!(n.contains(t)&&t.contains(r)))return!0;let i=r.closest?.(`a[href], button, input, select, textarea`);return!!i&&i!==t&&t.contains(i)}var nV=[`valueMissing`,`typeMismatch`,`patternMismatch`,`tooLong`,`tooShort`,`rangeUnderflow`,`rangeOverflow`,`stepMismatch`,`badInput`,`customError`],rV={valid:!0,flags:{},message:``};function iV(e){return e instanceof HTMLInputElement||e instanceof HTMLSelectElement||e instanceof HTMLTextAreaElement||!!r5(e)||aV(e)}function aV(e){return!!e.constructor.formAssociated&&`validity`in e}function oV(e){let t=e.type===`radio`?e.parentElement?.closest(`[role="radiogroup"]`):null;return(t&&lT(t))??lT(e)}function sV(e){return Array.from(e.querySelectorAll(`*`)).filter(t=>iV(t)&&t.type!==`hidden`&&oV(t)===e)}function cV(e){let t=r5(e)??e;return{willValidate:t.willValidate,validity:t.validity,message:t.validationMessage}}var lV=e=>e.hasAttribute(`required`)||e.getAttribute(`aria-required`)===`true`;nu();function uV(e,t){let n=t.shown(),r=t.invalid();return{disabled:t.disabled(),required:e.required,focused:e.focused,invalid:n&&r,valid:e.external===void 0&&n&&!r}}function dV(e,t){let{disabled:n,required:r,focused:i,invalid:a,valid:o}=uV(e,t);return{"data-disabled":n?``:void 0,"data-required":r?``:void 0,"data-focused":i?``:void 0,"data-invalid":a?``:void 0,"data-valid":o?``:void 0}}function fV(e,t){return{...uV(e,t),message:e.validity.message}}function pV(e,t,n){return typeof n.match==`boolean`?n.match:t.disabled()||!t.shown()||!t.invalid()?!1:typeof n.match!=`string`||e.external===void 0&&!!e.validity.flags[n.match]}function mV(e,t){return e.bound?e:{labels:[`${t.id}-label`],descriptions:[`${t.id}-description`],errors:pV(e,t,{})?[`${t.id}-error`]:[]}}function hV(e,t,n,r){let{invalid:i}=uV(e,t),{labels:a,descriptions:o,errors:s}=mV(e,t),c=[...o,...s],l=[...(n.describedBy??``).split(/\s+/).filter(e=>e&&!c.includes(e)),...c],u=n.id??r,d=n.label?.trim()?[]:e.namedByContent&&a.length?[...a,u]:a;return{id:u,"aria-labelledby":d.length?d.join(` `):void 0,"aria-describedby":l.length?l.join(` `):void 0,"aria-invalid":i?`true`:void 0,disabled:e.disabled?``:void 0,...dV(e,t)}}function gV(e,t,n){let r,i=new Map,a=new Set,o,s,c=new Map,l=()=>{let l=r;if(!l||!e.contains(l)||t.internal.hasControlPart())return;let u=n.get(),d=(l.getAttribute(`aria-describedby`)??``).split(/\s+/).filter(e=>e&&!a.has(e)).join(` `),{id:f,...p}=hV(u,t,{id:l.id,describedBy:d,label:TB(l)},n7(t.id)),{descriptions:m,errors:h}=mV(u,t);a=new Set([...m,...h]);let g=new Map;for(let[e,t]of Object.entries(p)){if(t===void 0){i.has(e)&&(e===`aria-labelledby`&&s?l.setAttribute(e,s):l.removeAttribute(e));continue}let n=l.getAttribute(e);if(e===`aria-labelledby`&&n!==null&&n!==i.get(e)){if(!ul(n))continue;s=n}else n!==null&&!i.has(e)&&c.set(e,n);g.set(e,t),n!==t&&l.setAttribute(e,t)}i=g;let _=u.name,v=_V(l,e),y=v?.getAttribute(`name`);v&&(y==null||o?.el===v&&y===o.name)&&(_?v.setAttribute(`name`,_):y!=null&&v.removeAttribute(`name`),o={el:v,name:_})},u=e=>{for(let[t,n]of i){let r=e.getAttribute(t);if(t===`aria-describedby`){let n=(r??``).split(/\s+/).filter(e=>e&&!a.has(e)).join(` `);n?e.setAttribute(t,n):e.removeAttribute(t)}else if(r===n){let n=t===`aria-labelledby`?s:c.get(t);n==null?e.removeAttribute(t):e.setAttribute(t,n)}}o?.name&&o.el.getAttribute(`name`)===o.name&&o.el.removeAttribute(`name`),e.id===n7(t.id)&&e.removeAttribute(`id`),i=new Map,a=new Set,s=void 0,c=new Map,o=void 0},d=e=>{e.id||=n7(t.id),t.internal.adopt(e)},f=typeof MutationObserver>`u`?void 0:new MutationObserver(e=>{r&&e.some(e=>e.attributeName===`id`)&&d(r),l()}),p=()=>{if(t.internal.hasControlPart())return;let e=t.control();e!==r&&(r&&u(r),r=e,e?(d(e),f?.disconnect(),f?.observe(e,{attributeFilter:[`aria-describedby`,`aria-label`,`id`]}),l()):(f?.disconnect(),n.set({controlId:null,labelable:!0,namedByContent:!1})))};queueMicrotask(p);let m=n.subscribe(()=>{p(),l()}),h=typeof MutationObserver>`u`?void 0:new MutationObserver(p);h?.observe(e,{childList:!0,subtree:!0,attributeFilter:[`role`,`data-slot`]});let g=fT(e,p);return()=>{m(),g(),h?.disconnect(),f?.disconnect()}}function _V(e,t){for(let n=e;n&&n!==t;n=n.parentElement)if(r5(n))return n;return e.matches(`input, select, textarea`)?e:void 0}function vV(e,t,n){let r=[...e].find(e=>e.slot===`description`)?.key;return!n||r===n?`${t}-description`:`${t}-description-${n}`}function yV(e,t){let n=e.id,r=t(n);if(typeof MutationObserver>`u`)return()=>r();let i=new MutationObserver(()=>{e.id!==n&&(n=e.id,r(),r=t(n))});return i.observe(e,{attributeFilter:[`id`]}),()=>{i.disconnect(),r()}}var bV=e=>({disabled:e.disabled||e.inherited}),xV=e=>({"data-disabled":e.disabled||e.inherited?``:void 0}),SV=Z({name:`field`,options:{disabled:`boolean`},state:e=>({disabled:!!e.disabled,inherited:!1,legends:[],descriptions:[]}),sync:e=>({disabled:!!e.disabled}),api:({id:e,store:t,parts:n})=>({descriptionId:t=>vV(n(),e,t),register(e,n){let r=!0;return queueMicrotask(()=>{r&&t.set({[e]:[...t.get()[e].filter(e=>e!==n),n]})}),()=>{r=!1,queueMicrotask(()=>t.set({[e]:t.get()[e].filter(e=>e!==n)}))}}}),slots:e=>({set:e({state:bV,attrs:e=>({disabled:e.disabled?``:void 0,"aria-labelledby":e.legends.length?e.legends.join(` `):void 0,"aria-describedby":e.descriptions.length?e.descriptions.join(` `):void 0,...xV(e)}),bind:(e,{store:t})=>x5(e,e=>t.set({inherited:e}))}),legend:e({props:{id:`string`},state:bV,attrs:(e,{id:t,props:n})=>({id:n.id??`${t}-legend`,...xV(e)}),bind:(e,{api:t})=>yV(e,e=>t.register(`legends`,e))}),description:e({props:{id:`string`,value:{kind:`string`,from:`field`}},state:bV,attrs:(e,{key:t,props:n,api:r})=>({id:n.id??r.descriptionId(t),...xV(e)}),bind:(e,{api:t})=>yV(e,e=>t.register(`descriptions`,e))})}),agent:{shown:()=>!1}}),CV=Z({name:`field`,state:e=>({}),api:e=>({}),slots:e=>({group:e({attrs:()=>({})})}),agent:{shown:()=>!1}});io(),nu(),z();var wV=e=>e===null?void 0:e===``||e===`true`||e!==`false`&&e,TV=e=>t=>lT(t)===e,EV=function(e){let{id:t,store:n,element:r,parts:i}=e,a,o=()=>n.get().external??n.get().revealed,s=()=>n.get().disabled||n.get().formDisabled,c=()=>n.get().external??!n.get().validity.valid,l=()=>{let e=n.get();for(let t of i())if(t.slot===`error`&&dl(t)&&t.el?.isConnected!==!1&&pV(e,_,t.props))return!0;return!1},u,d=(e,n)=>{let r=u??[...i()].find(t=>t.slot===`error`&&t.props.id===void 0&&pV(e,_,t.props))?.key;return!n||r===n?`${t}-error`:`${t}-error-${n}`},f=[],p=!0,m;function h(){p=!0,clearTimeout(m),m=setTimeout(()=>p=!1)}function g(e){f=e;let t=rV;for(let n of e){let{willValidate:e,validity:r,message:i}=cV(n);if(!e||r.valid)continue;let a={};for(let e of nV)r[e]&&(a[e]=!0);let o=u5(n);o&&a.customError&&(delete a.customError,a[o]=!0),t={valid:!1,flags:a,message:i};break}let r=e.some(lV);r!==n.get().required&&n.set({required:r});let i=n.get().validity;(i.valid!==t.valid||i.message!==t.message||nV.some(e=>!!i.flags[e]!=!!t.flags[e]))&&n.set({validity:t})}let _={id:t,shown:o,disabled:s,invalid:c,control:()=>r(`control`)??(a?wB(a,TV(a)):void 0),activate(e){let t=_.control();t&&!s()&&EB(t,e)},internal:{errorId:d,descriptionId:e=>vV(i(),t,e),bindRoot(e){a=e;let t=cT(e),n=b(e);return()=>{t(),n()}},register(e,t){let r=!0,i=!1;return eo(()=>{r&&(i=!0,n.set({[e]:[...n.get()[e],t]}))}),()=>{r=!1,eo(()=>{let r=n.get()[e],a=r.indexOf(t);i&&a!==-1&&n.set({[e]:r.filter((e,t)=>t!==a)})})}},holdError(e,n){return e.id===`${t}-error`?(u=n,()=>queueMicrotask(()=>{u===n&&!e.isConnected&&(u=void 0)})):()=>{}},message:()=>n.get().validity.message,hasControlPart:()=>!!r(`control`),announce(e){if(typeof MutationObserver>`u`)return()=>{};let t=()=>e.textContent?.replace(/\s+/g,` `).trim()??``,n=p,r=``,i=()=>{let i=t();i&&i!==r&&(r=i,n||Promise.resolve().then(()=>(a6(),w3)).then(({announce:t})=>e.isConnected&&t(i,{doc:e.ownerDocument}),()=>{}))},a=setTimeout(()=>{n&&(r=t()),n=!1,i()}),o=new MutationObserver(i);return o.observe(e,{childList:!0,characterData:!0,subtree:!0}),()=>{clearTimeout(a),o.disconnect()}},adopt(e){let t=e instanceof HTMLButtonElement&&!e.hasAttribute(`role`);eo(()=>n.set({controlId:e.id||null,labelable:r7(e)&&!t,namedByContent:t}))}}},v=!1,y=()=>{v||(v=!0,queueMicrotask(()=>{v=!1,a&&g(sV(a))}))};function b(e){y(),h(),eo(()=>n.set({bound:!0}));let t=()=>{let t=sV(e)[0];return r5(t)?.form??t?.form??e.closest(`form`)},r=[x5(e,e=>n.set({formDisabled:e})),P(e,`focusin`,()=>n.set({focused:!0})),P(e,`focusout`,t=>{t.relatedTarget instanceof Node&&e.contains(t.relatedTarget)||n.set({focused:!1})})],i=e.contains(e.ownerDocument.activeElement);i!==n.get().focused&&n.set({focused:i});let a=t=>{t.target instanceof Node&&e.contains(t.target)&&y()};for(let t of[`input`,`change`])r.push(F(e.ownerDocument,t,a));let o=r=>{let i=r.target;h(),n.set({revealed:!0}),g(sV(e)),l()?(r.preventDefault(),e5(i,t())):t5(i,t())&&r.preventDefault()};e.addEventListener(`invalid`,o,!0),r.push(()=>e.removeEventListener(`invalid`,o,!0)),r.push(F(e.ownerDocument,`reset`,r=>{r.target===t()&&lx(r,()=>{n.set({revealed:!1}),g(sV(e))})},!0));let s=n.get().external;if(r.push(n.subscribe(()=>{let e=n.get().external;e===void 0==(s===void 0)?s=e:(s=e,n.set({revealed:!1}),y())})),r.push(c5(t=>{e.contains(t)&&y()})),typeof MutationObserver<`u`){let t=new MutationObserver(t=>{(f.some(t=>!e.contains(t))||t.some(e=>e.type===`attributes`))&&y()});t.observe(e,{subtree:!0,childList:!0,attributeFilter:[`required`,`aria-required`,`disabled`,`pattern`]}),r.push(()=>t.disconnect())}return()=>{clearTimeout(m),p=!0,r.forEach(e=>e())}}return _},eH=Z({name:`field`,options:{name:`string`,disabled:`boolean`,invalid:`boolean`},state:e=>({disabled:!!e.disabled,name:e.name,external:e.invalid,focused:!1,revealed:!1,formDisabled:!1,validity:rV,labels:[],descriptions:[],errors:[],bound:!1,controlId:null,labelable:!0,namedByContent:!1,required:!1}),sync:e=>({disabled:!!e.disabled,name:e.name,external:e.invalid}),api:e=>EV(e),slots:e=>({root:e({state:(e,{api:t})=>uV(e,t),attrs:(e,{api:t})=>dV(e,t),bind:(e,{api:t,store:n})=>{let r=[t.internal.bindRoot(e)];return t.internal.hasControlPart()||r.push(gV(e,t,n)),()=>r.forEach(e=>e())}}),label:e({props:{id:`string`},state:(e,{api:t})=>uV(e,t),attrs:(e,{id:t,props:n,api:r})=>({id:n.id??`${t}-label`,for:e.labelable?e.controlId??n7(t):void 0,...dV(e,r)}),press({api:e,el:t},n){let r=t instanceof HTMLLabelElement?t:void 0;r?.control&&(!eV(r)||n&&tV(n,r,r.control))||e.activate(n)},bind:(e,{api:t})=>yV(e,e=>t.internal.register(`labels`,e))}),description:e({props:{id:`string`,value:{kind:`string`,from:`field`}},state:(e,{api:t})=>uV(e,t),attrs:(e,{key:t,props:n,api:r})=>({id:n.id??r.internal.descriptionId(t),...dV(e,r)}),bind:(e,{api:t})=>yV(e,e=>t.internal.register(`descriptions`,e))}),error:e({props:{id:`id`,match:wV,value:{kind:`string`,from:`field`}},present:(e,{props:t,api:n})=>pV(e,n,t),state:(e,{api:t})=>fV(e,t),attrs:(e,{id:t,key:n,props:r,api:i})=>({id:r.id??i.internal.errorId(e,n),...dV(e,i)}),bind:(e,{api:t,key:n})=>{let r=yV(e,e=>t.internal.register(`errors`,e)),i=t.internal.holdError(e,n),a=t.internal.announce(e);return()=>{r(),i(),a()}}}),control:e({props:{id:`string`,describedBy:`string`,label:`string`},state:(e,{api:t})=>uV(e,t),attrs:(e,{id:t,props:n,api:r})=>hV(e,r,n,n7(t)),bind:(e,{api:t})=>(t.internal.adopt(e),()=>{})})}),agent:{shown:e=>!!e.errors.length}}),tH=`ui-field`,nH=new WeakMap;function rH(e,t){for(let[n,r]of Object.entries(Tj(t)))e.getAttribute(n)!==r&&e.setAttribute(n,r)}$(eH,{root:{tag:tH,display:`block`,kinds:{invalid:e=>e!==`false`},render(e,t){let n=()=>{for(let n of Array.from(e.querySelectorAll(`ui-field-error`))){if(n.closest(tH)!==e||!(`message`in n.dataset)&&n.childNodes.length)continue;if(e.invalid===!0&&`message`in n.dataset&&nH.has(n)&&n.textContent&&n.textContent!==nH.get(n)){delete n.dataset.message;continue}n.dataset.message=``;let r=t.api.internal.message();n.textContent!==r&&(n.textContent=r),nH.set(n,r)}};return queueMicrotask(n),t.subscribe(n)}},label:{tag:`ui-field-label`,display:`block`,alone:function(e,t){rH(e,`label`),e===t&&t.hasAttribute(`as-child`)}},description:{tag:`ui-field-description`,owners:[`ui-field-set`],display:`block`,alone:e=>rH(e,`description`)},error:{tag:`ui-field-error`,display:`block`,alone:function(e,t){if(e===t&&t.hasAttribute(`as-child`))return;rH(e,`error`);let n=t.getAttribute(`match`);e.hidden=!Ej({match:n===``||n===`true`})}}}),$(SV,{root:{tag:`ui-field-set`,display:`contents`,children:{set:e=>e.querySelector(`:scope > fieldset`),legend:e=>e.querySelector(`:scope > fieldset > legend`)},optionalChildren:[`legend`]},legend:{tag:`ui-field-legend`,display:`block`}}),$(CV,{root:{tag:`ui-field-group`,self:`group`,display:`block`}}),z();var iH=new WeakMap,aH=e=>{let t=e.value??e.defaultValue??``;return{value:t,filled:t!==``}},oH=e=>e.value===void 0?{}:{value:e.value,filled:e.value!==``};function sH({store:e,options:t,element:n},r,i){let a=()=>n(i),o=()=>t().value!==void 0,s=!1,c=t=>e.set({value:t,filled:t!==``});function l(e,t,n){let i=a();return i?.type===`file`&&e!==``||!r(`value`,e,{reason:t,event:n})?!1:(o()||c(e),!i||i.value===e||(s=!0,mx(i,e,{asUser:!0}),s=!1),!0)}function u(t,n){if(s)return;let i=e.get().value,a=t.value;if(a===i)return;if(r(`value`,a,{reason:`input-change`,event:n})){o()||c(a);return}if(n.isComposing)return;let{selectionStart:l}=t;if(t.value=i,l!==null){let e=Math.max(0,l-(a.length-i.length));t.setSelectionRange(e,e)}}let d={getValue:()=>e.get().value,setValue:(e,{reason:t=`imperative`,event:n}={})=>l(e,t,n),clear:({reason:e=`imperative`,event:t}={})=>l(``,e,t),focus:()=>a()?.focus(),internal:{control:a,clearPress:e=>l(``,`clear-press`,e),bind(n){iH.set(n,d),o()?l7(n,()=>[e.get().value],()=>u(n,new Event(`input`))):(n.value===``&&n.defaultValue===``&&mx(n,e.get().value),c(n.value));let i=[gx(n,e=>{e===`write`&&!o()&&c(n.value)}),P(n,`input`,e=>u(n,e)),P(n,`compositionend`,e=>u(n,e)),ux(n,()=>{let i=t().defaultValue??n.value,a=e=>{n.value!==e&&(n.value=e)};i===e.get().value?a(i):r(`value`,i,{reason:`reset`})?o()||(a(i),c(i)):a(e.get().value)})];return()=>{iH.delete(n),i.forEach(e=>e())}}}};return d}function cH(e,t,n){let r=e?.target;if(!(r instanceof Element)||!r.isConnected||!t||!n)return;let i=r.closest(`button, a[href], input, textarea, select, label, [tabindex]`);i&&t.contains(i)||n.focus()}z(),G();function lH(e,t){return{filled:e.filled,disabled:!!t.disabled,readOnly:!!t.readOnly,required:!!t.required}}function uH(e,t){return{"data-filled":e.filled?``:void 0,"data-disabled":t.disabled?``:void 0,"data-readonly":t.readOnly?``:void 0,"data-required":t.required?``:void 0}}var dH=Z({name:`input`,options:{value:`string`,defaultValue:`string`,onValueChange:`callback`,controller:`value`},state:e=>aH(e),live:[`value`],formField:!0,sync:oH,api:e=>sH(e,x6(e),`root`),slots:e=>({root:e({props:{disabled:`boolean`,readOnly:`boolean`,required:`boolean`},state:(e,{props:t})=>lH(e,t),attrs:(e,{props:t})=>uH(e,t),bind:(e,{api:t})=>t.internal.bind(e)})}),agent:{actions:[`setValue`,`clear`]}});function fH(e){if(U(`field-sizing`,`content`))return e.style.setProperty(`field-sizing`,`content`),()=>e.style.removeProperty(`field-sizing`);let t=-1,n=()=>{e.style.height=`auto`;let t=e.offsetHeight-e.clientHeight;e.style.height=`${e.scrollHeight+t}px`};n();let r=gx(e,n),i=typeof ResizeObserver>`u`?void 0:new ResizeObserver(([e])=>{e.contentRect.width!==t&&(t=e.contentRect.width,n())});return i?.observe(e),()=>{r(),i?.disconnect(),e.style.removeProperty(`height`)}}var pH=Z({name:`textarea`,options:{value:`string`,defaultValue:`string`,onValueChange:`callback`,controller:`value`,autoResize:`boolean`,onSubmit:`callback`,submitShortcut:`string`},state:e=>({...aH(e),autoResize:!!e.autoResize}),live:[`value`],formField:!0,sync:e=>({...oH(e),autoResize:!!e.autoResize}),api:e=>{let t=sH(e,x6(e),`root`),{options:n,store:r,element:i}=e;return{...t,internal:{...t.internal,submitKey:function(e){let t=n().submitShortcut;if(!t||e.key!==`Enter`)return;let a=fe()?e.metaKey:e.ctrlKey;if(!(t===`enter`?!e.shiftKey&&!a&&!e.altKey:a&&!e.shiftKey))return;let{onSubmit:o}=n(),s=i(`root`)?.form;(o||s)&&(e.preventDefault(),o?o(r.get().value,{event:e}):s?.requestSubmit())}}}},slots:e=>({root:e({props:{disabled:`boolean`,readOnly:`boolean`,required:`boolean`},state:(e,{props:t})=>lH(e,t),attrs:(e,{props:t})=>uH(e,t),on:{keydown:(e,{api:t})=>t.internal.submitKey(e)},bind:(e,{api:t,store:n})=>{let r=t.internal.bind(e),i,a=()=>{let{autoResize:t}=n.get();t&&!i?i=fH(e):!t&&i&&(i(),i=void 0)};a();let o=n.subscribe(a);return()=>{r(),o(),i?.()}}})}),agent:{actions:[`setValue`,`clear`]}}),mH=`input:not([type="hidden"]), textarea`;function hH(e){return{"data-filled":e.filled?``:void 0,"data-disabled":e.disabled?``:void 0,"data-readonly":e.readOnly?``:void 0}}var gH=Z({name:`input`,state:e=>({filled:!1,disabled:!1,readOnly:!1}),api:({store:e,element:t})=>{b6();let n=()=>t(`group`)?.querySelector(mH)??void 0;function r(t){let r=n();if(!r||e.get().disabled||e.get().readOnly)return;let i=iH.get(r);i?i.internal.clearPress(t):mx(r,``,{asUser:!0}),r.focus()}return{control:n,clear:r,internal:{update:t=>e.set(t),escapeKey(i){let{filled:a,disabled:o,readOnly:s}=e.get();i.key!==`Escape`||i.defaultPrevented||I(i)||i.target!==n()||!t(`clear`)||!a||o||s||(i.preventDefault(),r(i))}}}},slots:e=>({group:e({state:e=>e,attrs:e=>hH(e),press:({api:e,el:t},n)=>cH(n,t,e.control()),on:{keydown:(e,{api:t})=>t.internal.escapeKey(e)},bind:(e,{store:t,api:n})=>{let r,i=!1,a=[],o=!0,s=()=>{r&&o&&t.set({filled:r.value!==``,disabled:r.disabled||i,readOnly:r.readOnly})},c=()=>{if(!o)return;let t=n.control();if(t===r||(a.forEach(e=>e()),a=[],!(r=t)))return;let c=new MutationObserver(s);c.observe(r,{attributeFilter:[`disabled`,`readonly`]}),a=[gx(r,e=>e===`input`?setTimeout(s):s()),P(e,`input`,s),x5(r,e=>{i=e,s()}),()=>c.disconnect()],s()};c(),r||queueMicrotask(c);let l=new MutationObserver(c);return l.observe(e,{childList:!0,subtree:!0}),()=>{o=!1,l.disconnect(),a.forEach(e=>e())}}}),clear:e({present:e=>e.filled&&!e.disabled&&!e.readOnly,state:e=>e,attrs:e=>({type:`button`,...hH(e)}),press:({api:e},t)=>e.clear(t)})}),agent:{shown:()=>!1}}),_H=[`getValue`,`setValue`,`clear`,`focus`],vH={value:{get:e=>e.getValue(),set:(e,t)=>e.setValue(t??``)}},yH={attributes:[`disabled`,`readonly`,`required`],read:e=>{let t=e;return{disabled:t.disabled,readOnly:t.readOnly,required:t.required}}};function bH(){$(dH,{root:{tag:`ui-input`,display:`contents`,children:{root:e=>e.querySelector(`:scope > input`)},childProps:yH,state:vH,api:_H}}),$(pH,{root:{tag:`ui-textarea`,display:`contents`,children:{root:e=>e.querySelector(`:scope > textarea`)},childProps:yH,silent:[`onSubmit`],state:vH,api:_H}})}bH(),$(gH,{root:{tag:`ui-input-group`,self:`group`,display:`block`},clear:{tag:`ui-input-clear`,display:`contents`,target:wN(`button`)}});function xH(e,t){let n=e.getRootNode();return`getElementById`in n?n.getElementById(t):null}function SH(e){let t=e.getAttribute(`for`),n=e instanceof HTMLLabelElement,r=t?xH(e,t):n&&e.control?null:e;if(!r)return;let i=wB(r);if(!(n&&e.control===r&&i===r))return i}var CH=new WeakMap,wH=new WeakMap;function TH(e){let t=e.getAttribute(`aria-labelledby`),n=wH.get(e);if(t!==null&&t!==n)return;let r=e.hasAttribute(`aria-label`)?``:(CH.get(e)??[]).sort(ua).map(e=>e.id).join(` `);r?(wH.set(e,r),t!==r&&e.setAttribute(`aria-labelledby`,r)):n!==void 0&&(wH.delete(e),e.removeAttribute(`aria-labelledby`))}function EH(e,t){return CH.set(e,[...CH.get(e)??[],t]),TH(e),()=>{CH.set(e,CH.get(e).filter(e=>e!==t)),TH(e)}}var eU=new Map;function tU(e,t){let n=eU.get(e);if(!n){let t=new Set,r=new MutationObserver(()=>t.forEach(e=>e()));r.observe(e,{childList:!0,subtree:!0}),eU.set(e,n={observer:r,checks:t})}let{observer:r,checks:i}=n;return i.add(t),()=>{i.delete(t),i.size||(r.disconnect(),eU.delete(e))}}var nU={attributeFilter:[`for`,`id`,`role`,`type`,`aria-hidden`,`aria-label`,`aria-labelledby`]};function rU(e){let t,n,r,i=!0,a=()=>{if(!i)return;let s=SH(e);s===t?t&&TH(t):(n?.(),t=s,n=t&&EH(t,e),t&&(o.disconnect(),o.observe(e,nU),o.observe(t,nU)));let c=e.hasAttribute(`for`)||!(e instanceof HTMLLabelElement)||!e.control;c&&!r?r=tU(e.getRootNode(),()=>{t?.isConnected||a()}):!c&&r&&(r(),r=void 0)};queueMicrotask(a);let o=new MutationObserver(a);return o.observe(e,nU),()=>{i=!1,o.disconnect(),r?.(),n?.()}}$(Z({name:`label`,state:e=>({}),api:e=>({}),slots:e=>({root:e({attrs:(e,{id:t})=>({id:t}),on:{mousedown:(e,{el:t})=>{e.detail>1&&!tV(e,t,SH(t))&&e.preventDefault()}},press({el:e},t){let n=e&&(SH(e)??eV(e));!n||w5(n)||t&&tV(t,e,n)||EB(n,t)},bind:e=>rU(e)})}),agent:{shown:()=>!1}}),{root:{tag:`ui-label`}}),s(),gs();function iU(e,t){return{multiple:e.multiple,orientation:e.orientation,disabled:Q(e),readOnly:e.readOnly,required:e.required,items:t.internal.listbox.visibleData()?.list??bS}}function aU(e,t,n){let{listbox:r}=n.internal;return r.dataItems()?r.valueOf(e)??t.value:t.value}function oU(e,t,n,r){return{highlighted:e.highlighted===t,selected:r.internal.selection.isSelected(t,aU(t,n,r)),disabled:!!n.disabled||Q(e)}}function sU(e,t,n,r){if(e.stop!==null)return e.stop===t;let i=r.internal.selection.keys().length?r.internal.selection.isSelected(t,aU(t,n,r)):!n.disabled;return r.internal.claim(t,i)}var cU=e=>({root:e({role:`listbox`,keys:e=>[...e.orientation===`horizontal`?[`ArrowLeft`,`ArrowRight`]:[`ArrowUp`,`ArrowDown`],`Home`,`End`,`PageUp`,`PageDown`,`Enter`,` `,`typeahead`,...e.multiple?[`mod+a`]:[]],state:(e,{api:t})=>iU(e,t),attrs:(e,{id:t})=>{let n=Q(e);return{id:`${t}-listbox`,tabindex:e.virtualFocus&&!n?`0`:`-1`,"aria-multiselectable":e.multiple?`true`:void 0,"aria-orientation":e.orientation,"aria-disabled":n?`true`:void 0,"aria-readonly":e.readOnly?`true`:void 0,"aria-required":e.required?`true`:void 0,"data-orientation":e.orientation,...CS(e)}},live:bT((e,{id:t})=>({"aria-activedescendant":e.virtualFocus&&e.highlighted!==null?`${t}-option-${o(e.highlighted)}`:void 0})),on:{keydown:(e,{api:t,el:n})=>n&&t.internal.onKeyDown(e,n),focusin(e,{api:t,el:n}){e.target===n&&t.internal.focusStop()},focusout(e,{api:t,el:n}){n?.contains(e.relatedTarget)||t.internal.blurred(e)}},bind(e,t){let{id:n}=t,r=sC(e,t,{focusOnSelfClick:!1}),i=sa(e);return()=>{r(),i()}}}),item:e({role:`option`,focus:e=>e.virtualFocus?`active-descendant`:`roving`,props:{value:`key`,label:`string`,disabled:`boolean`,index:`number`,group:{kind:`string`,from:`group.id`}},selects:X({highlighted:({key:e})=>[e],stop:({key:e})=>[e,null]}),state:(e,{key:t,props:n,api:r})=>oU(e,t,n,r),attrs:(e,{id:t,key:n,props:r,api:i})=>{let{selected:a,disabled:s}=oU(e,n,r,i);return{id:`${t}-option-${o(n)}`,tabindex:e.virtualFocus?`-1`:Q(e)?void 0:sU(e,n,r,i)?`0`:`-1`,"aria-selected":String(a),"aria-disabled":s?`true`:void 0,...TS(r.index,i.internal.listbox),"data-selected":a?``:void 0,"data-disabled":s?``:void 0}},live:bT((e,{key:t})=>({"data-highlighted":e.highlighted===t?``:void 0})),on:{focusin:(e,{api:t,key:n})=>t.internal.focused(n),pointermove(e,{api:t,key:n,store:r}){let{virtualFocus:i,highlighted:a}=r.get();i&&e.pointerType!==`touch`&&a!==null&&a!==n&&t.internal.highlightVirtually(n,e)},pointerdown:(e,t)=>t.store.get().virtualFocus&&ww(e,t),mousedown(e,t){let{shiftKey:n}=e,{multiple:r,virtualFocus:i}=t.store.get();i?ww(e,t):n&&r&&e.preventDefault()}},press({api:e,key:t,store:n},r){n.get().virtualFocus&&(e.internal.focusStop(),e.internal.highlightVirtually(t,r)),e.internal.press(t,r)},bind:(e,t)=>ES(e,t)}),"item-indicator":e(uC()),"item-icon":e(uw({component:`listbox`,...mw})),group:e({role:`group`,props:{id:`id`},attrs:(e,{id:t,key:n})=>({"aria-labelledby":nC(e,t,n)})}),"group-label":e(dC()),separator:e({role:`none`,attrs:()=>({"aria-hidden":`true`})}),"form-input":e(cC(`form-input`)),"value-input":e(lC())});function lU(e,t,n){let r=e.indexOf(t),i=e.indexOf(n);return r===-1||i===-1?[]:e.slice(Math.min(r,i),Math.max(r,i)+1)}function uU(e,t,n,{additive:r,selectable:i}){let a=lU(e,t.key,n).filter(i),o=r?t.base:[],s=new Set(o);return[...o,...a.filter(e=>!s.has(e))]}function dU(e,t){return e.includes(t)?e.filter(e=>e!==t):[...e,t]}function fU(e,t){let n=new Set(e);if(t.length&&t.every(e=>n.has(e))){let n=new Set(t);return e.filter(e=>!n.has(e))}return[...e,...t.filter(e=>!n.has(e))]}function pU(e,t){return e.length===t.length&&e.every((e,n)=>e===t[n])}function mU(e){let{keys:t,set:n,order:r,selectable:i}=e,a=null;return{toggle(e,r){if(!i(e))return;let o=dU(t(),e);n(o,r)&&(a={key:e,base:o})},replace(e,r){i(e)&&(pU(t(),[e])||n([e],r))&&(a={key:e,base:[e]})},extend(e,{from:o,additive:s},c){let l=r();a&&l.includes(a.key)||(a={key:o??e,base:t()});let u=uU(l,a,e,{additive:s,selectable:i});pU(u,t())||n(u,c)},toggleAll(e){let a=fU(t(),r().filter(i));pU(a,t())||n(a,e)},anchor:()=>a?.key??null,setAnchor(e){a=e===null?null:{key:e,base:[...t()]}},resetAnchor(){a=null}}}function hU(e,t){let n=new Set(t);return e.length===t.length&&e.every(e=>n.has(e))}function gU(e,t){let{store:n}=e,r=()=>n.get()[t.key]??[],i=()=>t.multiple?.()??!1,a=e=>t.selectable?.(e)??!0,o=null,s=mU({keys:r,order:t.order,selectable:a,set(e,n){o=e;let r=t.set(e,n);return r||(o=null),r}}),c=r();return e.onDestroy(n.subscribe(()=>{let e=r();if(e===c)return;let t=hU(e,c);if(c=e,t)return;let n=o!==null&&hU(o,e);o=null,n&&e.length||s.resetAnchor()})),{isSelected:e=>r().includes(e),choose:(e,t)=>s.replace(e,t),toggle(e,t){if(i())return s.toggle(e,t);a(e)&&(pU(r(),[e])?s.toggle(e,t):s.replace(e,t))},extend(e,t){if(!i())return s.replace(e,t);s.extend(e,{from:t.from??null,additive:t.additive??!0},t)},toggleAll(e){i()&&s.toggleAll(e)},anchor:s.anchor,setAnchor:s.setAnchor}}G();var _U=e=>e.ctrlKey||e.metaKey;function vU({store:e,listbox:t,choose:n,toggle:r,replace:i,extend:a,toggleAll:o,anchorKey:s}){function c(r,o,s){let c=e.get(),u=r.shiftKey&&c.multiple,d=u?t.stepKey(o,{loop:!1}):t.stepKey(o);if(d===void 0)return;r.preventDefault(),d!==s&&t.highlight(d,{event:r});let f={reason:`list-navigation`,event:r};if(u)return a(d,{from:s,additive:l(r)},f);c.activation!==`automatic`||_U(r)||(c.multiple?i(d,f):n(d,f))}let l=t=>e.get().activation===`manual`||_U(t);function u(o,c){if(c===null)return;o.preventDefault();let u=t.element(c);if(o.key===`Enter`&&u?.matches(`a[href]`))return u.click();let d=e.get(),f={reason:`item-press`,event:o};if(!d.multiple)return n(c,f);if(o.shiftKey)return a(c,{from:s(),additive:l(o)},f);if(d.activation===`manual`||_U(o))return r(c,f);i(c,f)}function d(r,a){let o=t.search(r.key,a);if(!o)return!1;r.preventDefault(),t.highlight(o.key,{event:r});let s=e.get();if(s.activation!==`automatic`)return!0;let c={reason:`list-navigation`,event:r};return s.multiple?i(o.key,c):n(o.key,c),!0}return{onKeyDown:function(n,r){if(n.target.closest(`[role="listbox"]`)!==r)return;let i=e.get();if(Q(i)||n.altKey)return;let a=i.highlighted??i.stop;if(_U(n)&&n.key.toLowerCase()===`a`&&!n.shiftKey)return i.multiple?(n.preventDefault(),o({reason:`list-navigation`,event:n})):void 0;let s=Eh(n.key,i.orientation,H(r));if(s!==void 0)return c(n,s,a);let l=n.key===`PageDown`?10:n.key===`PageUp`?-10:0;if(l&&!TC.has(r))return c(n,l,a);if(n.key===` `&&t.typing()){if(d(n,a))return;t.resetTyping()}if(n.key===` `||n.key===`Enter`)return u(n,a);c9(n)&&!_U(n)&&d(n,a)},press:function(o,s){let c=e.get();if(Q(c))return;let u=t.element(o);u&&!c.virtualFocus&&u.ownerDocument.activeElement!==u&&u.focus({preventScroll:!0});let d={reason:`item-press`,event:s};if(!c.multiple)return n(o,d);let f=s,p=s?ta(s):`touch`,m=!!f&&p!==`touch`&&p!==`virtual`;if(m&&f.shiftKey)return a(o,{from:null,additive:l(f)},d);if(c.activation===`manual`||!m||_U(f))return r(o,d);i(o,d)}}}function yU(e){return{multiple:!!e.multiple,activation:e.activation??(e.multiple?`manual`:`automatic`),deselectable:!!e.deselectable,orientation:Th(e.orientation,`vertical`),keepInView:e.keepInView??!0,virtualFocus:!!e.virtualFocus,disabled:!!e.disabled,readOnly:!!e.readOnly,required:!!e.required,name:e.name,form:e.form,items:e.items,...e.defaultValue===void 0?{}:{initial:e.defaultValue},...e.value===void 0?{}:{value:e.value}}}var bU={data:e=>e,matches:()=>!0},xU=Z({name:`listbox`,options:{value:`string`,defaultValue:`string`,onValueChange:`callback`,multiple:`boolean`,activation:`string`,deselectable:`boolean`,orientation:`string`,loop:`boolean`,virtualFocus:`boolean`,keepInView:`boolean`,items:`value`,itemToValue:`value`,isItemEqualToValue:`value`,onHighlight:`callback`,disabled:`boolean`,readOnly:`boolean`,required:`boolean`,name:`string`,form:`string`,controller:`value`},state:function(e){let t=()=>e.multiple?[]:null;return{value:e.value===void 0?e.defaultValue??t():e.value,initial:e.defaultValue??t(),highlighted:null,stop:null,labels:0,icons:0,formDisabled:!1,groupLabels:[],...yU(e)}},live:[`highlighted`],sync:yU,api:function(e){let{id:t,store:n,options:r,element:i}=e,a=x6(e),o=e=>ha(e,r().itemToValue),s=()=>i(`root`),c=!1,l=null,u=null,d=!1,f=!1,p=S9({store:n,onDestroy:e.onDestroy,focus:()=>n.get().virtualFocus?`virtual`:`real`,items:()=>n.get().items,toKey:o,filter:()=>void 0,query:()=>``,loop:()=>r().loop??!0,skipDisabled:!0,active:()=>c,container:s,keepInView:()=>n.get().keepInView,onHighlight:(e,t,n)=>r().onHighlight?.(e===null?null:p.valueOf(e)??null,{index:t,event:n}),onRegister:()=>x()},bU),m=yS({store:n,options:r,listbox:p,toKey:o,onDestroy:e.onDestroy}),h=dw(n),g=()=>p.entries().map(e=>e.key),_=e=>{let t=p.find(e);return!!t&&!p.disabled(t)};function v(){let e=p.entries();if(l!==null&&e.some(e=>e.key===l))return l;let t=l===null?null:s()?.ownerDocument.activeElement,r=t&&e.find(e=>i(`item`,e.key)===t);if(r)return n.get().highlighted===l&&n.set({highlighted:r.key}),l=r.key;let a=e.filter(e=>!e.disabled);return(a.find(e=>m.isSelected(e.key,e.value))??a[0]??e[0])?.key??null}function y(){d=!1;let e=v();e!==n.get().stop&&n.set({stop:e}),f||=b(e)}function b(e){let t=e===null?void 0:p.element(e),r=s();return!t?.isConnected||!r?!1:(m.keys().length&&n.get().keepInView&&b9(t,r),!0)}function x(){d||(d=!0,queueMicrotask(y))}let S=()=>{let e=s();return r5(e)?e:i(`form-input`)};function C(e,{reason:t,event:r}){let i=n.get();if(t!==`reset`&&(Q(i)||i.readOnly))return!1;m.stopRestoring();let o=a(`value`,e,{reason:t,event:r});return o&&t!==`reset`&&t!==`restore`&&g5(S()),o}function w(e,t){let n=new Map(m.keys().map((e,t)=>[e,m.values()[t]])),r=e.map(e=>n.has(e)?n.get(e):p.valueOf(e));u=e;let i=C(r,t);return i||(u=null),i}let T=mU({keys:m.keys,set:w,order:g,selectable:_}),{toggle:E,replace:D,extend:O}=T;function k(e){c=!0,l=e,n.set({highlighted:e,stop:e})}function A(){c=!0;let{stop:e,virtualFocus:t,highlighted:r}=n.get(),i=e??v();if(t){let e=s();e&&e.ownerDocument.activeElement!==e&&e.focus({preventScroll:!0}),i!==null&&r===null&&k(i);return}let a=i===null?void 0:p.element(i);a?.isConnected&&a.focus({preventScroll:!0})}n.subscribe(()=>{let{virtualFocus:e,highlighted:t,stop:r}=n.get();e&&t!==null&&t!==l&&(l=t,r!==t&&n.set({stop:t}))});let j=vU({store:n,listbox:p,choose:function(e,t){let r=p.find(e);r&&!p.disabled(r)&&(m.isSelected(e,r.value)?n.get().deselectable&&t.reason===`item-press`&&C(null,t):C(r.value,t))},toggle:E,replace:D,extend:O,toggleAll:function(e){n.get().multiple&&T.toggleAll(e)},anchorKey:T.anchor}),M=n.get().value;n.subscribe(()=>{let{value:e}=n.get();if(e===M)return;M=e;let t=m.keys(),r=u!==null&&pU(u,t);u=null,r&&t.length||T.resetAnchor(),!r&&!c&&(l=null),x()});let N={id:t,getValue:()=>n.get().value,setValue:(e,{reason:t=`imperative`,event:n}={})=>C(e,{reason:t,event:n}),clear:({reason:e=`imperative`,event:t}={})=>C(m.empty(),{reason:e,event:t}),selectAll({reason:e=`imperative`,event:t}={}){if(!n.get().multiple)return!1;let r=g().filter(e=>_(e)&&!m.isSelected(e));return r.length>0&&w([...m.keys(),...r],{reason:e,event:t})},getHighlighted(){let{highlighted:e}=n.get();return e===null?null:p.valueOf(e)??null},highlight(e){let t=e===null?null:o(e),r=s();if(r?.contains(r.ownerDocument.activeElement))return T9(p,t,n.get().highlighted);let i=t===null?void 0:w9(p,t);return i?(l=i.key,n.set({stop:i.key}),!0):!1},focus:A,internal:{options:r,listbox:p,selection:m,icons:h,keyOf:o,claim:lg(),focused:k,focusStop:A,highlightVirtually:function(e,t){let n=p.find(e);n&&!p.disabled(n)&&(c=!0,p.highlight(e,{event:t}))},blurred:function(e){let t=e.target,r=()=>{t.isConnected&&(s()?.contains(t.ownerDocument?.activeElement??null)||(c=!1,n.set({highlighted:null})))};queueMicrotask(()=>queueMicrotask(r))},onKeyDown:j.onKeyDown,press:j.press,controlElement:s,formElement:S,serialized:m.keys,itemProps:t=>e.props(`item`,t),adoptValue:e=>n.set({value:e}),reset(){xx(r().value,r().defaultValue)||C(n.get().initial,{reason:`reset`})},restore(e){m.restore(e,e=>a(`value`,e,{reason:`restore`}))},setFormDisabled(e){n.set({formDisabled:e})},autofill(e){let t=e.toLowerCase(),r=p.entries().find(e=>e.key.toLowerCase()===t||e.label.toLowerCase()===t);r&&!n.get().multiple&&C(r.value,{reason:`item-press`})}}};return n.get().items&&y(),N},slots:e=>cU(e),agent:{actions:[`setValue`,`clear`,`selectAll`],closed:!0}}),SU=`ui-listbox`,CU=new WeakMap;$(xU,{root:{tag:SU,defaults:{loop:!0,keepInView:!0},formAssociated:!0,display:`block`,options:e=>{let t=e,n=e.hasAttribute(`multiple`)&&e.getAttribute(`multiple`)!==`false`,r=e.getAttribute(`default-value`)??e.getAttribute(`value`),i=e=>sz(e,t.items,t.itemToValue);return{items:t.items,itemToValue:t.itemToValue,isItemEqualToValue:t.isItemEqualToValue,...r!==null&&{defaultValue:n?i(rz(r)):i([r])[0]}}},state:{value:{get:e=>e.getValue(),set:(e,t)=>{if(typeof t!=`string`)return e.setValue(t);let n=!!e.internal.options().multiple,r=(n?rz(t):[t]).map(t=>e.internal.listbox.valueOf(t)??t);e.setValue(n?r:r[0]??null)}}},api:[`getValue`,`setValue`,`clear`,`selectAll`,`focus`],render(e,{api:t}){let{items:n}=e;if(CU.get(e)?.forEach(e=>e.remove()),CU.delete(e),!n||(cz(e,n,t),e.querySelector(`ui-listbox-item`)))return;let r=oz(`ui-listbox`,n,t.internal.keyOf,ez(e));CU.set(e,r),e.append(...r)}},item:{tag:`ui-listbox-item`,display:`block`,properties:[`value`]},"item-indicator":`ui-listbox-item-indicator`,"item-icon":`ui-listbox-item-icon`,group:{tag:`ui-listbox-group`,display:`block`},"group-label":{tag:`ui-listbox-group-label`,display:`block`},separator:{tag:`ui-listbox-separator`,display:`block`}}),ts();function wU(e){let t=new Map,n=[];for(let n of e)t.has(n.key)||t.set(n.key,{parent:n.parent,children:[],branch:!!n.branch,index:0});for(let[e,r]of t){let i=r.parent===null?void 0:t.get(r.parent);i||(r.parent=null),r.index=(i?i.children:n).push(e)}let r=[],i=e=>e===null?n:t.get(e)?.children??r,a=e=>t.get(e)?.parent??null;function o(e){let t=[];for(let n=a(e);n!==null;n=a(n))t.unshift(n);return t}function s(e,t,n){for(let r of i(e))n.push(r),t(r)&&s(r,t,n);return n}let c,l=r;return{size:t.size,has:e=>t.has(e),parent:a,children:i,isBranch:e=>{let n=t.get(e);return!!n&&(n.branch||n.children.length>0)},level:e=>o(e).length+1,position(e){let n=t.get(e);return n?{index:n.index,size:i(n.parent).length}:{index:0,size:0}},ancestors:o,descendants:e=>s(e,()=>!0,[]),keys:()=>s(null,()=>!0,[]),visible(e){if(c&&mo(c,e))return l;let t=new Set(e);return c=[...e],l=s(null,e=>t.has(e),[])}}}function TU(e){let t=[],n=(e,r)=>{for(let i of e)t.push({key:i.value,parent:r,branch:i.children!==void 0,item:i}),i.children&&n(i.children,i.value)};return n(e,null),t}function EU(e){let t=[],n=new Map,r=(e,t,r)=>{let i=n.get(e);return i||(n.set(e,i=[]),r.push({value:e,label:t,children:i})),i};for(let n of e){let e=n.split(`/`),i=e.at(-1)===``;i&&e.pop();let a=t,o=``;e.forEach((t,n)=>{o=o?`${o}/${t}`:t,n<e.length-1||i?a=r(o,t,a):a.some(e=>e.value===o)||a.push({value:o,label:t})})}let i=e=>[...e.filter(e=>e.children),...e.filter(e=>!e.children)].map(e=>e.children?{...e,children:i(e.children)}:e);return i(t)}var eW=(e,t)=>e.children(t).length===0;function tW(e,t){let n=new Set;for(let r of t)if(e.has(r)){if(eW(e,r))n.add(r);else for(let t of e.descendants(r))eW(e,t)&&n.add(t)}return n}function nW(e,t,n=`leaf`){let r=new Map;if(n===`independent`){for(let e of t)r.set(e,!0);return e=>r.get(e)??!1}let i=tW(e,t),a=t=>{if(eW(e,t)){let e=i.has(t);return e&&r.set(t,!0),[1,+!!e]}let n=0,o=0;for(let r of e.children(t)){let[e,t]=a(r);n+=e,o+=t}return o&&r.set(t,o===n||`indeterminate`),[n,o]};for(let t of e.children(null))a(t);return e=>r.get(e)??!1}function rW(e,t,n){let r=nW(e,[...t],`leaf`),i=e.keys();return n===`leaf`?i.filter(e=>t.has(e)):n===`branch`?i.filter(e=>r(e)===!0):i.filter(t=>{if(r(t)!==!0)return!1;let n=e.parent(t);return n===null||r(n)!==!0})}function iW(e,t,n,{strategy:r=`leaf`,checkable:i=()=>!0}={}){if(!i(n))return[...t];if(r===`independent`)return t.includes(n)?t.filter(e=>e!==n):[...t,n];let a=tW(e,t),o=eW(e,n)?[n]:e.descendants(n).filter(t=>eW(e,t)),s=e.ancestors(n).length+1,c=o.filter(t=>i(t)&&e.ancestors(t).slice(s).every(e=>i(e))),l=!c.every(e=>a.has(e));for(let e of c)l?a.add(e):a.delete(e);return rW(e,a,r)}function aW(e){let t=new WeakMap,n=null,r=e=>{for(let n=e instanceof Element?e:null;n;n=n.parentElement)if(t.has(n))return n;return null};return{bind(i,a){t.set(i,a),r(i.ownerDocument.activeElement)===i&&(n=i);let o=e=>{r(e.target)===i&&(n=i)},s=()=>queueMicrotask(()=>{n===i&&i.isConnected&&!i.contains(document.activeElement)&&(n=null)});return i.addEventListener(`focusin`,o),i.addEventListener(`focusout`,s),()=>{i.removeEventListener(`focusin`,o),i.removeEventListener(`focusout`,s),t.delete(i);let r=typeof document>`u`?null:document.activeElement,c=i.contains(r)||n===i&&(!r||r===document.body);if(n===i&&(n=null),!c)return;let l={key:a.key,props:a.props,el:i};queueMicrotask(()=>{let n=document.activeElement;if(t.has(i)&&i.contains(n)||n&&n!==document.body&&n.isConnected&&!i.contains(n))return;let r=e.fallback(l);r?.isConnected&&r.focus({preventScroll:!0})})}}}}function oW(e){let t=``;for(let n in e){let r=e[n];r!==void 0&&(t+=`${t?`;`:``}${n}:${r}`)}return t}z();function sW(e,t,n){let{delay:r=400,repeat:i=60,keys:a=[` `,`Enter`]}=t,o=!0,s=0,c=!1,l=!0,u;function d(e,n){return!c&&(s+=1,!(c=t.onStep?.({event:e,input:n,count:s})===!1))}function f(t){let n=e.getBoundingClientRect();u=P(e.ownerDocument,`pointermove`,e=>{e.pointerId===t.pointerId&&(l=e.clientX>=n.left&&e.clientX<=n.right&&e.clientY>=n.top&&e.clientY<=n.bottom)})}function p(){u?.(),u=void 0,l=!0}let m=fD(e,{delay:r,repeat:i,keys:a,tolerance:1/0,disabled:t.disabled,onPress:r=>{if(t.onPress?.(r)===!1)return n?.(r),!1;if(s=0,c=!1,r.input===`touch`||r.input===`pen`){f(r.event);return}let i,a=P(e,`blur`,e=>i=e);if(d(r.event,r.input),a(),!o)return!1;if(i)return n?.(r),t.onEnd?.({event:i,input:r.input,count:s}),!1;r.input===`mouse`&&f(r.event)},onHold:({event:e,input:t})=>!l||d(e,t),onEnd:({event:e,input:n,held:r,canceled:i})=>{let a=(n===`touch`||n===`pen`)&&!r&&!i&&l&&!t.disabled?.();p(),a&&d(e,n),t.onEnd?.({event:e,input:n,count:s})}});return()=>{o=!1,m(),p()}}var cW=Z({name:`menu`,options:{container:`value`,open:`boolean`,defaultOpen:`boolean`,onOpenChange:`callback`,onOpenChangeComplete:`callback`,onPayloadChange:`callback`,onAction:`action`,pendingAnnouncement:`string`,onCheckedChange:`callback`,onValueChange:`callback`,items:`value`,itemShortcuts:`boolean`,loop:`boolean`,delay:`number`,presentation:`string`,controller:`value`,modal:Ep,dismissible:`boolean`,onDismissAttempt:`callback`,parent:`value`,menubar:`value`},state:e=>({nested:!!e.parent,barred:!e.parent&&!!e.menubar,open:e.defaultOpen??!1,mounted:e.open??e.defaultOpen??!1,highlighted:null,values:{},presentation:`popover`,openChild:null,apple:pe(),trigger:null,payload:void 0,barStop:null,barDisabled:!e.parent&&!!e.menubar?.()?.internal.disabled(),groupLabels:[],triggers:[],triggerElements:{},shortcutItems:void 0,pending:[],error:null}),live:[`highlighted`,`shortcutItems`],asleep:e=>e.open===void 0&&!e.defaultOpen&&!e.controller&&!e.parent&&!e.menubar,sync:e=>({shortcutItems:e.itemShortcuts===!1?void 0:e.items,...e.open===void 0?{}:{open:e.open}}),api:e=>{let t=bD(e),n=e.options().parent;return n?.internal.children.add(t),e.onDestroy(()=>n?.internal.children.delete(t)),t},slots:aO,agent:{actions:[`setOpen`]}});function lW(e){let t=e.parentElement?.closest(`ui-menubar, ui-menu`);return t?.localName===`ui-menubar`?TP(t)?.api:void 0}var uW=`ui-menu, ui-menu-sub`,dW=new WeakMap,fW=new WeakSet;function pW(e){let t=e.getAttribute(`shortcut`);if(!t&&!e.childElementCount)return;let n=e.querySelector(`:scope > ui-menu-shortcut`);if(n)fW.has(n)&&(t?n.textContent=xe(t):n.remove());else{if(!t||e.querySelector(`ui-menu-shortcut`))return;let n=nz(`ui-menu-shortcut`,{},xe(t));fW.add(n),e.append(n)}}function mW(e){return e.getAttribute(`name`)??xN(e)}function hW(e,t){let n=(e,n,r)=>{let i=nz(e,n,r,t),a=i.querySelector(`:scope > ui-menu-shortcut`);return a&&fW.add(a),i},r=e=>e===void 0?void 0:String(e);return e.map(e=>{let i=typeof e==`string`?{value:e,label:e}:e;switch(i.type){case void 0:case`item`:return n(`ui-menu-item`,{value:i.value,disabled:i.disabled,shortcut:i.shortcut,destructive:i.destructive,"close-on-select":r(i.closeOnSelect)},i.label);case`separator`:return nz(`ui-menu-separator`,{},``,t);case`group`:{let e=tz(t,`ui-menu-group`,!1);return i.label&&e.append(nz(`ui-menu-group-label`,{},i.label,t)),e.append(...hW(i.items,t)),e}case`checkbox`:return n(`ui-menu-checkbox-item`,{value:i.value,disabled:i.disabled,checked:i.checked===void 0?void 0:String(i.checked),"default-checked":i.defaultChecked,"close-on-select":r(i.closeOnSelect)},i.label);case`radio-group`:{let e=tz(t,`ui-menu-radio-group`,!1);return i.name&&e.setAttribute(`name`,i.name),i.value!=null&&e.setAttribute(`value`,i.value),i.defaultValue!=null&&e.setAttribute(`default-value`,i.defaultValue),i.value===null&&Object.assign(e,{value:null}),i.label&&e.append(nz(`ui-menu-group-label`,{},i.label,t)),e.append(...i.items.map(e=>n(`ui-menu-radio-item`,{value:e.value,disabled:e.disabled},e.label))),e}case`submenu`:{let e=tz(t,`ui-menu-sub`,!1),n=nz(`ui-menu-sub-trigger`,{disabled:i.disabled},i.label,t),r=tz(t,`ui-menu-sub-content`,!1);return r.append(...hW(i.items,t)),e.append(n,r),e}}})}cL(cW,`root`,{tag:`ui-menu`,display:`contents`,kinds:{...hL,parent:null,menubar:null},defaults:{loop:!0,itemShortcuts:!0,dismissible:!0},options:e=>({container:void 0,menubar:e.closest(`ui-menubar`)?()=>lW(e):void 0}),host:{role:`none`},state:_L,api:gL,silent:[`onCheckedChange`,`onValueChange`],portal:pL(`ui-menu-viewport`),render(e){let{items:t}=e,n=dW.get(e);if(!t){n?.remove(),dW.delete(e);return}let r=ez(e);if(n){n.replaceChildren(...hW(t,r));return}if(e.querySelector(`:scope > ui-menu-content`))return;let i=tz(r,`ui-menu-content`,!1);i.append(...hW(t,r)),dW.set(e,i),e.append(i)}}),cL(cW,`root`,{tag:`ui-menu-sub`,defaults:{loop:!0},host:{role:`none`},display:`contents`,kinds:{itemShortcuts:null,presentation:null,modal:null,dismissible:null,container:null,items:null,controller:null,parent:null,menubar:null},options:e=>({parent:TP(hI(e,uW))?.api}),state:_L,api:gL}),cL(cW,`trigger`,{tag:`ui-menu-trigger`,display:`contents`,target:CN,render:e=>e.setAttribute(`role`,`none`)}),cL(cW,`context-trigger`,{tag:`ui-menu-context-trigger`,feature:sO,display:`block`}),cL(cW,`content`,{tag:`ui-menu-content`,kinds:hL}),cL(cW,`content`,{tag:`ui-menu-sub-content`,kinds:{container:null}}),cL(cW,`trigger`,{tag:`ui-menu-sub-trigger`,display:`block`}),cL(cW,`item`,{tag:`ui-menu-item`,display:`block`,defaults:{closeOnSelect:!0},render:pW,changed:pW}),cL(cW,`checkbox-item`,{tag:`ui-menu-checkbox-item`,feature:uO,display:`block`}),cL(cW,`radio-group`,{tag:`ui-menu-radio-group`,feature:uO,display:`block`,properties:[`value`],kinds:{name:null,unnamed:null},context:e=>({id:mW(e),name:mW(e)})}),cL(cW,`radio-item`,{tag:`ui-menu-radio-item`,feature:uO,display:`block`,context:e=>({group:mW(e.closest(`ui-menu-radio-group`)??e)})}),cL(cW,`item-indicator`,{tag:`ui-menu-item-indicator`,feature:uO,kinds:{item:null,itemKey:null,group:null},context:e=>{let t=e.closest(`ui-menu-checkbox-item, ui-menu-radio-item`);if(!t)return{};let n=t.localName===`ui-menu-radio-item`,r=t.closest(`ui-menu-radio-group`);return{item:n?`radio-item`:`checkbox-item`,itemKey:t.getAttribute(`value`)??``,group:n&&r?mW(r):void 0}}}),cL(cW,`group`,{tag:`ui-menu-group`,display:`block`}),cL(cW,`group-label`,{tag:`ui-menu-group-label`,display:`block`,kinds:{group:null},context:e=>{let t=e.closest(`ui-menu-group, ui-menu-radio-group`)??e;return{group:t.localName===`ui-menu-radio-group`?mW(t):xN(t)}}}),cL(cW,`separator`,{tag:`ui-menu-separator`,display:`block`}),cL(cW,`shortcut`,`ui-menu-shortcut`),cL(cW,`item-icon`,{tag:`ui-menu-item-icon`,feature:dO}),cL(cW,`arrow`,{tag:`ui-menu-arrow`,display:`block`,feature:fO}),z();function gW(e,{orientation:t=`horizontal`,dir:n=`ltr`,arrows:r=`all`}={}){if(I(e))return null;if(e.key===`Home`)return{bound:`min`};if(e.key===`End`)return{bound:`max`};if(e.key===`PageUp`||e.key===`PageDown`)return{direction:e.key===`PageUp`?1:-1,size:`large`};let i=n===`rtl`&&t===`horizontal`?-1:1,a=r===`horizontal`?0:e.key===`ArrowUp`?1:e.key===`ArrowDown`?-1:0,o=r===`vertical`?0:e.key===`ArrowRight`?i:e.key===`ArrowLeft`?-i:0,s=a||o;return s?{direction:s,size:e.shiftKey?`large`:e.altKey?`small`:`step`}:null}b2(),G(),ts();function _W(e){let{style:t,maximumFractionDigits:n,minimumFractionDigits:r}=e.format??{},i=t===`percent`?10**-(2+(n??r??0)):1,a=e.step&&e.step>0?e.step:i;return{min:e.min??-1/0,max:e.max??1/0,step:a,largeStep:e.largeStep&&e.largeStep>0?e.largeStep:a*10,smallStep:e.smallStep&&e.smallStep>0?e.smallStep:lM(a/10,cM(a)+1),format:e.format,locale:e.locale,wheel:!!e.wheel,disabled:!!e.disabled,readOnly:!!e.readOnly,required:!!e.required,name:e.name,form:e.form}}var vW=e=>({min:e.min,max:e.max,step:e.step}),yW=e=>SM(e.format,cM(e.smallStep)>cM(e.step)?e.smallStep:e.step),bW=(e,t)=>CM(e,m7(t),yW(t)),xW=e=>Q(e)||e.readOnly;function SW(e){let t=e.min<0,n=cM(e.step)>0||e.format!==void 0&&(yM(m7(e),e.format).resolvedOptions().maximumFractionDigits??0)>0;return e.platform===`ios`&&t?`text`:e.platform===`android`&&t?`numeric`:n?`decimal`:`numeric`}function CW(e,t,n=e.step){return!xW(e)&&!wW(e,t,n)}function wW(e,t,n=e.step){return e.value===null?!1:t>0?e.value>=pM({...vW(e),step:n}):e.value<=e.min}function TW(e){return e.shiftKey?`large`:e.altKey?`small`:`step`}var EW=function(e){let{store:t,element:n,options:r}=e,i=f2(e.onDestroy),a=x6(e),o=S6(e),s=t.get().value,c,l,u=!1,d=()=>n(`control`),f=()=>{let e=n(`root`);return r5(e)?e:n(`hidden-input`)},p=()=>{let e=t.get();return e.text.trim()===``?null:u?fN(e.text,m7(e),yW(e))??e.value:e.value},m=()=>t.set({text:bW(t.get().value,t.get())});function h(e,n,r){let i=t.get().value,o=a(`value`,e,{reason:n,event:r});return o&&(c||(s=i),c={reason:n,event:r,value:e},g5(f(),[`input`])),o}function g(e,n=t.get().value){clearTimeout(l);let r=c;if(c=void 0,mo(s,n)||!r)return;let i=e&&e.constructor===r.event?.constructor?e:r.event;o(`value`,n,{reason:r.reason,event:i}),g5(f(),[`change`])}function _(e){g(e,r().value!==void 0&&c?.event===e?c.value:void 0)}function v(e,n,r,i){let a=t.get();if(!CW(a,e,n===`small`?a.smallStep:a.step))return!1;let o=vW(a),s=p()??0,c=h(n===`large`?hM(sM(s+e*a.largeStep,a.min,a.max),o):n===`small`?gM(s,e,{...o,step:a.smallStep}):gM(s,e,o),r,i);return u=!1,m(),c}function y(e,t,n,r){let i=c,a=v(e,t,n,r);return c=i,a}let b={getValue:()=>t.get().value,setValue(e,{reason:n=`imperative`,event:r}={}){let i=t.get(),o=e===null?null:hM(sM(e,i.min,i.max),vW(i));return a(`value`,o,{reason:n,event:r})},increment:({reason:e=`imperative`,event:t,large:n=!1}={})=>y(1,n?`large`:`step`,e,t),decrement:({reason:e=`imperative`,event:t,large:n=!1}={})=>y(-1,n?`large`:`step`,e,t),focus:()=>d()?.focus(),internal:{beforeinput(e,n){if(e.isComposing||!e.inputType.startsWith(`insert`)||e.data===null)return;let r=t.get(),i=n.selectionStart??n.value.length,a=n.selectionEnd??i;pN(n.value.slice(0,i)+e.data+n.value.slice(a),m7(r),yW(r),{allowNegative:r.min<0})||e.preventDefault()},type(e,n){let r=t.get();if(u=!0,t.set({text:e}),e.trim()===``)return h(null,`input-change`,n);let i=fN(e,m7(r),yW(r));i!==null&&i>=r.min&&i<=r.max&&h(i,`input-change`,n)},commitText(e){let n=t.get();if(xW(n))return;if(!u)return t.set({text:bW(n.value,n)}),g(e);u=!1;let i=n.value,a=n.text.trim()===``,o=a?null:fN(n.text,m7(n),yW(n)),s=o===null?a?null:i:hM(sM(o,n.min,n.max),vW(n));!mo(s,i)&&h(s,`input-commit`,e)&&(i=s),m(),g(e,r().value===void 0?void 0:i)},keydown(e){let n=t.get();if(e.key===`Enter`)return b.internal.commitText(e);if(e.ctrlKey||e.metaKey)return;let r=gW(e,{arrows:`vertical`});if(!r||e.altKey&&!e.key.startsWith(`Arrow`))return;if(!(`bound`in r))return e.preventDefault(),v(r.direction,r.size,`step-key`,e);let i=r.bound===`min`?n.min:pM(vW(n));Number.isFinite(i)&&!xW(n)&&(e.preventDefault(),h(i,`step-key`,e),m())},keyup:e=>{c?.reason===`step-key`&&g(e)},wheel(e,n){t.get().wheel&&n.ownerDocument.activeElement===n&&!e.ctrlKey&&(Math.abs(e.deltaX)>Math.abs(e.deltaY)||e.deltaY===0||(e.preventDefault(),v(e.deltaY<0?1:-1,TW(e),`wheel`,e),clearTimeout(l),l=setTimeout(()=>g(e),300)))},bindButton(e,n,r){let a=n>0?`increment-press`:`decrement-press`;return sW(e,{keys:[],disabled:()=>r()||e.hasAttribute(`disabled`),onPress:e=>{let r=e.event;if(!i.accepts(r)||!CW(t.get(),n))return!1;r.preventDefault(),e.input===`mouse`&&d()?.focus({preventScroll:!0})},onStep:({event:e})=>v(n,e.shiftKey?`large`:`step`,a,e)&&CW(t.get(),n),onEnd:({event:e})=>_(e)})},clickButton(e,t){e.detail===0&&(v(t,e.shiftKey?`large`:`step`,t>0?`increment-press`:`decrement-press`,e),_(e))},scrub(e,n,r){if(!i.accepts(e)||xW(t.get()))return;e.preventDefault();let a=n.ownerDocument,o=r.pixelsPerStep&&r.pixelsPerStep>0?r.pixelsPerStep:2,s=r.orientation===`vertical`,c=0,l=!1,u=a.defaultView??window,d={x:e.clientX,y:e.clientY},f=e=>e.preventDefault();a.addEventListener(`selectstart`,f),t.set({scrubbing:!0}),i.start(n,e,{lock:!0,onMove:n=>{l||=p2(n.x-e.clientX,n.y-e.clientY)||n.locked,n.locked?(d.x=eG(d.x+n.movementX,u.innerWidth),d.y=eG(d.y+n.movementY,u.innerHeight),t.set({cursor:{...d}})):(d.x=n.x,d.y=n.y),c+=s?-n.movementY:n.movementX;let r=Math.trunc(c/o);r!==0&&(c-=r*o,v(r,TW(n.event),`scrub`,n.event))},onEnd:(e,n)=>{a.removeEventListener(`selectstart`,f),t.set({scrubbing:!1,cursor:null}),g(e),!l&&!n&&b.internal.focusAndSelect()}})},focusAndSelect(){let e=d();e&&(e.focus({preventScroll:!0}),e.select())},reset(){xx(r().value,r().defaultValue)||(u=!1,c=void 0,a(`value`,t.get().initial,{reason:`reset`}),m());let e=d();e&&(e.value=t.get().text)},restore(e){let t=e===``?null:Number(e);(t===null||Number.isFinite(t))&&b.setValue(t,{reason:`restore`})},setFormDisabled(e){t.set({formDisabled:e})},readPlatform(){t.set({platform:B()?`ios`:V()?`android`:`other`})},submitted:()=>{let{value:e,name:n}=t.get();return n===void 0?null:e===null?``:String(e)}}},x=e=>JSON.stringify([e.format,m7(e),e.step,e.smallStep]);A(e,[`text`],(e,t)=>{if(!(`value`in e)||mo(e.value,t.value))return;let n={...t,...e};if(!mo(n.text.trim()===``?null:fN(n.text,m7(n),yW(n)),n.value))return{text:bW(n.value,n)}});let S=t.get().value,C=t.get(),w=x(C);return t.subscribe(()=>{let e=t.get(),n=e.format!==C.format||m7(e)!==m7(C)||e.step!==C.step||e.smallStep!==C.smallStep;C=e;let r=n?x(e):w;if(r!==w&&(w=r,!u))return m();mo(e.value,S)||(S=e.value,mo(e.text.trim()===``?null:fN(e.text,m7(e),yW(e)),e.value)||t.set({text:bW(e.value,e)}))}),e.onDestroy(()=>clearTimeout(l)),b};function eG(e,t){return(e%t+t)%t}function tG(e){if(e===null)return;let t=e.trim()===``?NaN:Number(e);return Number.isFinite(t)?t:null}function nG(e){return{value:e.value,disabled:Q(e),readOnly:e.readOnly,required:e.required,scrubbing:e.scrubbing}}function rG(e){return{"data-disabled":Q(e)?``:void 0,"data-readonly":e.readOnly?``:void 0,"data-required":e.required?``:void 0,"data-scrubbing":e.scrubbing?``:void 0}}var iG=(e,t)=>e.controlId??`${t}-control`;function aG(e,t,n){return!!t.disabled||!CW(e,n)}function oG(e){return{state:(t,{props:n})=>({...nG(t),disabled:aG(t,n,e),atBound:wW(t,e)}),attrs:(t,{id:n,props:r})=>{let i=aG(t,r,e);return{type:`button`,tabindex:`-1`,"aria-controls":iG(t,n),disabled:r.disabled||i&&!t.readOnly?``:void 0,"aria-disabled":i?`true`:void 0,...rG(t),"data-disabled":i?``:void 0,"data-at-bound":wW(t,e)?``:void 0,style:`user-select:none;-webkit-user-select:none;touch-action:manipulation`}}}}var sG=Z({name:`number-input`,options:{value:tG,defaultValue:tG,onValueChange:`callback`,onValueCommit:`callback`,min:`number`,max:`number`,step:`number`,largeStep:`number`,smallStep:`number`,format:`value`,locale:`string`,wheel:`boolean`,disabled:`boolean`,readOnly:`boolean`,required:`boolean`,name:`string`,form:`string`,controller:`value`,controlId:`string`},state:e=>{let t=e.value===void 0?e.defaultValue??null:e.value,n={..._W(e),pageLocale:null};return{...n,value:t,initial:e.defaultValue??t,text:bW(t,n),formDisabled:!1,controlId:e.controlId??null,scrubbing:!1,platform:`other`,cursor:null}},live:[`cursor`],sync:e=>({..._W(e),...e.defaultValue===void 0?{}:{initial:e.defaultValue},...e.value===void 0?{}:{value:e.value},...e.controlId===void 0?{}:{controlId:e.controlId}}),commits:[`value`],api:EW,slots:e=>({root:e({state:nG,attrs:rG,bind:(e,{api:t,store:n})=>(p7(e,e=>n.set({pageLocale:e})),e7(e,{value:()=>Q(n.get())?null:t.internal.submitted(),state:()=>String(n.get().value??``),restore:t.internal.restore,valueMissing:()=>!1,message:()=>``,focus:t.focus,reset:t.internal.reset,disabled:t.internal.setFormDisabled,subscribe:n.subscribe}))}),group:e({role:`group`,state:nG,attrs:rG}),control:e({state:nG,attrs:(e,{id:t})=>({type:`text`,id:iG(e,t),value:e.text,inputmode:SW(e),autocomplete:`off`,autocorrect:`off`,spellcheck:`false`,required:e.required?``:void 0,disabled:e.disabled?``:void 0,readonly:e.readOnly?``:void 0,...rG(e)}),on:{input:(e,{api:t,el:n})=>n&&t.internal.type(n.value,e),keydown:(e,{api:t})=>t.internal.keydown(e),keyup:(e,{api:t})=>t.internal.keyup(e),focusout:(e,{api:t})=>t.internal.commitText(e)},bind:(e,{api:t,store:n})=>{let r=e;t.internal.readPlatform();let i=()=>{r.value!==n.get().text&&(r.value=n.get().text)};l7(r,()=>[n.get().text],()=>{n.get().pageLocale===null&&n.set({pageLocale:f7(r)??null}),t.internal.type(r.value),r.matches(`:focus`)||t.internal.commitText()}),i();let a=e=>{e.defaultPrevented||t.internal.wheel(e,r)},o=e=>{e.defaultPrevented||t.internal.beforeinput(e,r)};r.addEventListener(`wheel`,a,{passive:!1}),r.addEventListener(`beforeinput`,o);let s=[n.subscribe(i),()=>r.removeEventListener(`wheel`,a),()=>r.removeEventListener(`beforeinput`,o)];return()=>s.forEach(e=>e())}}),increment:e({props:{disabled:`boolean`},...oG(1),on:{click:(e,{api:t,props:n})=>!n.disabled&&t.internal.clickButton(e,1)},bind:(e,t)=>t.api.internal.bindButton(e,1,()=>!!t.props.disabled)}),decrement:e({props:{disabled:`boolean`},...oG(-1),on:{click:(e,{api:t,props:n})=>!n.disabled&&t.internal.clickButton(e,-1)},bind:(e,t)=>t.api.internal.bindButton(e,-1,()=>!!t.props.disabled)}),"scrub-area":e({props:{orientation:`string`,pixelsPerStep:`number`},state:nG,attrs:(e,{props:t})=>({...rG(e),"data-orientation":Th(t.orientation,`horizontal`),style:`touch-action:none;user-select:none;-webkit-user-select:none`}),on:{pointerdown:(e,{api:t,el:n,props:r})=>n&&t.internal.scrub(e,n,r)}}),"scrub-area-cursor":e({present:e=>e.scrubbing,state:nG,attrs:rG,live:bT(e=>({style:e.cursor?`position:fixed;top:0;left:0;pointer-events:none;translate:${e.cursor.x}px ${e.cursor.y}px`:`position:fixed;top:0;left:0;pointer-events:none;visibility:hidden`}))}),"hidden-input":e({attrs:e=>({type:`hidden`,name:e.name,value:e.value===null?``:String(e.value),form:e.form,disabled:e.disabled?``:void 0}),bind:(e,{api:t,store:n})=>E5(e,{value:()=>n.get().value===null?``:String(n.get().value),subscribe:n.subscribe,focus:t.focus,reset:t.internal.reset,disabled:t.internal.setFormDisabled})})}),agent:{actions:[`setValue`,`increment`,`decrement`]}}),cG=`ui-number-input`,lG=new WeakMap;function uG(e){let t=e.querySelector(`button`);return t?(lG.has(t)||lG.set(t,t.hasAttribute(`disabled`)),lG.get(t)?{disabled:!0}:{}):{}}$(sG,{root:{tag:cG,display:`block`,formAssociated:!0,kinds:{controlId:null},options:e=>({...e.closest(`ui-field`)?.hasAttribute(`disabled`)&&{disabled:!0}}),state:{value:{get:e=>e.getValue(),set:(e,t)=>e.setValue(t)}},api:[`getValue`,`setValue`,`increment`,`decrement`,`focus`],portal:{slots:[`scrub-area-cursor`],container:()=>document.body}},group:{tag:`ui-number-input-group`,display:`block`},control:{tag:`ui-number-input-control`,display:`contents`,target:e=>e.querySelector(`input`)},increment:{tag:`ui-number-input-increment`,display:`contents`,target:e=>e.querySelector(`button`),context:uG},decrement:{tag:`ui-number-input-decrement`,display:`contents`,target:e=>e.querySelector(`button`),context:uG},"scrub-area":`ui-number-input-scrub-area`,"scrub-area-cursor":{tag:`ui-number-input-scrub-area-cursor`,display:`block`}}),s(),nu(),$(Z({name:`popover`,options:{container:`value`,open:`boolean`,defaultOpen:`boolean`,onOpenChange:`callback`,onOpenChangeComplete:`callback`,onPayloadChange:`callback`,modal:Tp,openOnHover:`boolean`,delay:`number`,closeDelay:`number`,presentation:`string`,controller:`value`,dismissible:`boolean`,onDismissAttempt:`callback`},state:e=>({...E6(e),modal:e.modal??!1,apple:pe()}),asleep:e=>e.open===void 0&&!e.defaultOpen&&!e.controller&&!e.presentation&&!e.openOnHover,sync:e=>e.open===void 0?{}:{open:e.open},api:function(e){let t=T6(e,{preset:v3});return{...t,internal:Object.assign(t.internal,{shortcutOf:t=>pb(e,`trigger`,t,{beside:!0})})}},slots:e=>{let t=l8(e),n=u8(e);return{trigger:e({props:{id:`id`,disabled:`boolean`,focusableWhenDisabled:`boolean`,payload:`value`,shortcut:`string`},state:t.state,attrs:(e,t)=>({...tp(e,t.id,`dialog`,t.key,e.trigger===null?ac(t,`trigger`)??t.api.internal.firstTrigger():void 0),"aria-haspopup":`dialog`,type:`button`,...np(t.props),"aria-keyshortcuts":t.props.shortcut?ge(t.props.shortcut,e.apple):void 0}),on:{keydown:t.on.keydown,pointerenter(e,n){ol(n)||t.on.pointerenter(e,n)},pointerleave(e,n){ol(n)||t.on.pointerleave(e,n)}},press:t.press,asleep(e,t){let{key:n,id:r,store:i}=t;t1.prepareClient(`popover`,`content`),fh(),Ci(e),n8(e);let a=c8(i,n,e=>oc(t,`trigger`,e));i.get().trigger===n&&!e.hasAttribute(`id`)&&(e.id=`${r}-trigger`);let o=fb(()=>t.props.shortcut,e=>{if(t.props.disabled)return;let r=lc(t);r.isOpen()?r.internal.control.hide({reason:`shortcut`,event:e}):r.internal.control.show({event:e,by:`keyboard`,reason:`shortcut`,trigger:n,payload:t.props.payload})},{layer:e},e=>uc(t,e),i);return()=>{o(),a()}}}),content:e({...n,role:`dialog`,present:(e,{props:t})=>e.mounted||!!t.keepMounted,props:{...n.props,inline:`boolean`},bind(e,t){return n.bind(e,t)},state:e=>({open:e.open,modal:e.modal,presentation:e.presentation,payload:e.payload})}),viewport:d8(e),title:f8(e),description:p8(e),close:m8(e),arrow:h8(e),shortcut:mb(e,(e,t,n)=>t&&n&&pb(n,`trigger`,t,{beside:!0}))}},agent:{actions:[`setOpen`]}}),{root:{tag:`ui-popover`,display:`contents`,defaults:{dismissible:!0},kinds:hL,options:()=>({container:void 0}),state:_L,api:gL,portal:pL(`ui-popover-viewport`)},trigger:{tag:`ui-popover-trigger`,display:`contents`,target:CN},close:{tag:`ui-popover-close`,display:`contents`,target:CN},shortcut:{tag:`ui-popover-shortcut`,context:e=>({shortcut:e.closest(`ui-popover-trigger`)?.getAttribute(`shortcut`)??void 0})},content:{tag:`ui-popover-content`,kinds:hL},title:{tag:`ui-popover-title`,display:`block`,render:yL},description:{tag:`ui-popover-description`,display:`block`,render(e){!e.hasAttribute(`as-child`)&&!e.hasAttribute(`role`)&&e.setAttribute(`role`,`paragraph`)}},arrow:{tag:`ui-popover-arrow`,display:`block`}});function dG(e){let t=fG(e.min,0);return{min:t,max:Math.max(t,fG(e.max,100)),format:e.format,locale:e.locale,getValueLabel:e.getValueLabel}}function fG(e,t){return typeof e==`number`&&Number.isFinite(e)?e:t}function pG(e,t,n){return n<=t?e>=n?100:0:(sM(e,t,n)-t)/(n-t)*100}function mG(e,t){if(e===null)return``;let{format:n,min:r,max:i}=t,a=m7(t);return typeof n==`function`?n(e):n&&n.style!==`percent`?CM(e,a,n):CM(pG(e,r,i)/100,a,n??{style:`percent`})}function hG(e,t){let n=mG(e,t);if(!t.getValueLabel)return n||void 0;let r=e===null?null:pG(e,t.min,t.max);return t.getValueLabel(e,{formatted:n,percent:r,min:t.min,max:t.max})}function gG(e,t){return{"aria-valuemin":String(t.min),"aria-valuemax":String(t.max),"aria-valuenow":e===null?void 0:String(sM(e,t.min,t.max)),"aria-valuetext":hG(e,t)}}function _G(e){return e===null?void 0:oW({"inset-inline-start":0,width:`${vG(e)}%`})}function vG(e){return Math.round(e*1e4)/1e4}var yG=e=>`${e}-label`,bG=(e,t)=>e.labels||!e.bound?yG(t):void 0;function xG(e){return{internal:{label:()=>{e.set({labels:e.get().labels+1});let t=!0;return()=>{t&&(t=!1,e.set({labels:e.get().labels-1}))}}}}}s();var SG=e=>e.value===null||e.value===void 0?null:fG(e.value,0);function CG(e){return e.value===null?null:pG(e.value,e.min,e.max)}function wG(e){return e.value===null?`indeterminate`:e.value>=e.max?`complete`:`progressing`}function TG(e){return{value:e.value,percent:CG(e),status:wG(e)}}function EG(e){let t=wG(e);return{"data-indeterminate":t===`indeterminate`?``:void 0,"data-progressing":t===`progressing`?``:void 0,"data-complete":t===`complete`?``:void 0}}var eK=e=>({...dG(e),value:SG(e)}),tK=Z({name:`progress`,options:{min:`number`,max:`number`,format:`value`,locale:`string`,getValueLabel:`value`,value:`number`},state:e=>({...eK(e),labels:0,bound:!1,pageLocale:null}),sync:eK,controlled:[],api:({store:e})=>xG(e),slots:e=>({root:e({role:`progressbar`,state:TG,attrs:(e,{id:t})=>{let n=CG(e);return{...gG(e.value,e),"aria-labelledby":bG(e,t),...EG(e),style:n===null?void 0:oW({"--progress-value":`${vG(n)}%`})}},bind:(e,{store:t,id:n})=>(p7(e,e=>t.set({pageLocale:e})),Tb(t,`bound`))}),track:e({state:TG,attrs:EG}),indicator:e({state:TG,attrs:e=>({...EG(e),style:_G(CG(e))})}),label:e({state:TG,attrs:(e,{id:t})=>({id:yG(t),...EG(e)}),bind:(e,{api:t})=>t.internal.label()}),value:e({state:e=>({...TG(e),text:mG(e.value,e)}),attrs:e=>({...EG(e),"aria-hidden":`true`})})})});function nK(e,t,n,r){let i=()=>{Array.from(e.querySelectorAll(n)).filter(t=>t.closest(e.localName)===e).forEach((e,n)=>{if(!(`text`in e.dataset)&&e.childNodes.length)return;e.dataset.text=``;let i=r(e,t,n);e.textContent!==i&&(e.textContent=i)})},a=t.subscribe(i);return queueMicrotask(i),a}nu();var rK=(e,t)=>Ts(t.part(`value`)).text;$(tK,{root:{tag:`ui-progress`,display:`block`,render:(e,t)=>nK(e,t,`ui-progress-value`,rK)},track:{tag:`ui-progress-track`,display:`block`},indicator:{tag:`ui-progress-indicator`,display:`block`},label:`ui-progress-label`,value:`ui-progress-value`}),nu();function iK(e,t={}){let n=e.value===void 0?e.defaultValue??null:e.value;return{value:n,initial:n,disabled:!!e.disabled,readOnly:!!e.readOnly,required:!!e.required,name:e.name,form:e.form,formDisabled:!1,stop:null,exiting:[],...t}}function aK(e){return{disabled:!!e.disabled,readOnly:!!e.readOnly,required:!!e.required,name:e.name,form:e.form,...e.defaultValue===void 0?{}:{initial:e.defaultValue},...e.value===void 0?{}:{value:e.value}}}var oK=e=>e instanceof HTMLButtonElement,sK=(e,t)=>`${e}:${t}`,cK=function(e,t={group:`group`,item:`root`}){let{id:n,store:r,options:i,element:a,props:o}=e,s=x6(e),c=!1,l=e=>!e.props?.disabled&&!Q(r.get()),u=e=>l(e)&&!r.get().scopeDisabled,d=()=>i().toolbar?.(),f=new Map,p=e=>f.has(e)?f.get(e):d(),m=e=>({key:sK(n,e.key),props:{disabled:()=>!u(e),focusable:()=>l(e)}});function h(e,t,n){let i=m(t),a=()=>r.set({stop:n.stop()}),o=()=>`${u(t)} ${l(t)}`,s=o(),c=()=>{o()!==s&&(s=o(),n.queueCheck())},d=[n.bind(e,i),n.follow(i.key,a),uc(t,c),r.subscribe(c)];return a(),()=>d.forEach(e=>e())}let g=ug(e,{slot:t.item,key:`stop`,remember:!1,disabled:e=>!l(e),focusable:l,preferred:e=>r.get().value===e.key,claims:(e,t)=>(e.value??t.key)===t.key,move(e,{from:t,items:n,rtl:r}){if(e.shiftKey)return;let a=eg(e.key,r);if(a!==void 0)return n[rg(n.indexOf(t),a,n.length,i().loop??!0)].key}}),_=(e,t,n)=>[...n.filter(e=>e!==t),...e!==null&&y(e)&&!n.includes(e)?[e]:[]];A(e,[`exiting`,`stop`],(e,t)=>{if(!(`value`in e)||e.value===t.value)return;let n=e.value??null,r=g.stopFor(e=>e.key===n);return{exiting:_(t.value,n,t.exiting),...r!==void 0&&{stop:r}}});let v=r.get().value;r.subscribe(()=>{let{value:e,exiting:t}=r.get();if(e===v)return;let n=v;v=e,c=!0,r.set({exiting:_(n,e,t)}),g.check()});let y=e=>!!a(`indicator`,e)?.isConnected,b=()=>{let e=a(t.group);if(r5(e))return e;let{value:n}=r.get();return n===null?void 0:a(`input`,n)},x={id:n,getValue:()=>r.get().value,isChanged:()=>c,setValue(e,{reason:n=`imperative`,event:i}={}){let a={reason:n,event:i},c=r.get();if(Q(c)||c.scopeDisabled||c.readOnly||e!==null&&o(t.item,e)?.disabled)return!1;let l=s(`value`,e,a);return l&&n!==`restore`&&g5(b()),l},focus(){let n=tm(e,t.item);if(!n.some(e=>p(e.key)))return g.focus();let i=n.filter(l),{value:a}=r.get();(i.find(e=>e.key===a)??i[0])?.el.focus()},form:()=>r5(a(t.group))?.form??tm(e,`input`)[0]?.el?.form??null,internal:{check:(e,t)=>x.setValue(e,t),reset(){xx(i().value,i().defaultValue)||s(`value`,r.get().initial,{reason:`reset`})},restore(e){s(`value`,e||null,{reason:`restore`})},setFormDisabled(e){r.set({formDisabled:e})},finishExit(e){r.set({exiting:r.get().exiting.filter(t=>t!==e)})},roving:g,bindItem(e,t){let n=d();f.set(t.key,n);let r=n?h(e,t,n):g.bind(e,t);return()=>{r(),f.delete(t.key)}},tabIndex(e,t){let n=p(t.key);if(!n)return g.tabIndex(e,t);let r=m(t);return e.stop===null?n.claim(r)?`0`:`-1`:e.stop===r.key?`0`:`-1`},group:()=>a(t.group),radio:e=>a(t.item,e),itemProps:e=>o(t.item,e)??{},anchor:()=>(g.items()[0]??tm(e,t.item)[0])?.el,onKeyDown(e,t,n){if(e.altKey||e.ctrlKey||e.metaKey)return;let i=p(n);if(i&&e.key===`Enter`){e.preventDefault(),x.internal.check(n,{reason:`item-press`,event:e});return}if(e.key===`Enter`){e.preventDefault(),e.repeat||h5(x.form());return}if(e.key===` `){oK(t)||e.preventDefault();return}if(i){i.keydown(e,t);return}let a=g.keydown(e,t);a&&a.key!==a.from&&!r.get().readOnly&&x.setValue(a.key,{reason:`list-navigation`,event:e})}}};return x};function lK(e,t,n){return{checked:e.value===t,disabled:!!n.disabled||Q(e)||!!e.scopeDisabled,readOnly:e.readOnly,required:e.required}}function uK(e,t,n){let{checked:r,disabled:i}=lK(e,t,n);return{"data-checked":r?``:void 0,"data-unchecked":r?void 0:``,"data-disabled":i?``:void 0,"data-readonly":e.readOnly?``:void 0,"data-required":e.required?``:void 0}}z(),gs();var dK=e=>e.required&&!e.scopeDisabled;function fK(e,t,n){let r=e7(e,{value:()=>n.get().value,state:()=>n.get().value??``,restore:t.internal.restore,valueMissing:()=>dK(n.get())&&n.get().value===null,message:()=>a5(`radio`),anchor:t.internal.anchor,focus:t.focus,reset:t.internal.reset,disabled:t.internal.setFormDisabled,subscribe:n.subscribe}),i=n=>{n.target===e&&t.focus()},a=null,o=e=>{a=Q(n.get())?e.target?.closest?.(`label`)??null:null},s=t=>{let n=a;a=null;let r=t.target;n?.control===r&&r!==e&&r.blur()};e.addEventListener(`click`,i),e.addEventListener(`focusin`,s);let c=F(e.ownerDocument,`pointerdown`,o,!0),l=o7(e);return()=>{l(),r(),e.removeEventListener(`click`,i),e.removeEventListener(`focusin`,s),c()}}var pK=e=>({"aria-orientation":e.orientation,"data-orientation":e.orientation,"aria-required":e.required?`true`:void 0,"aria-readonly":e.readOnly?`true`:void 0,"aria-disabled":Q(e)||e.scopeDisabled?`true`:void 0,"data-disabled":Q(e)||e.scopeDisabled?``:void 0,"data-readonly":e.readOnly?``:void 0,"data-required":e.required?``:void 0});function mK(e,t,n=()=>({})){return{group:e({role:`radiogroup`,keys:{none:`Focus stays on a radio, whose keydown handles them.`},state:t,attrs:pK,bind:(e,{api:t,store:n})=>fK(e,t,n)}),item:e({role:`radio`,focus:`roving`,keys:[`ArrowUp`,`ArrowDown`,`ArrowLeft`,`ArrowRight`,`Enter`,` `],props:{value:`string`,disabled:`boolean`},selects:X({value:({key:e})=>[e,null],stop:({id:e,key:t})=>[t,sK(e,t),null],exiting:[]}),state:(e,{key:t,props:n})=>lK(e,t,n),attrs:(e,{key:t,props:r,api:i})=>{let{checked:a,disabled:o}=lK(e,t,r);return{type:`button`,"aria-checked":String(a),disabled:r.disabled?``:void 0,"aria-disabled":o?`true`:void 0,tabindex:r.disabled?void 0:Q(e)?`-1`:i.internal.tabIndex(e,{key:t,props:r}),...uK(e,t,r),...n(e,t,i)}},press({api:e,key:t,props:n},r){r?.preventDefault(),n.disabled||e.internal.check(t,{reason:`item-press`,event:r})},on:{mousedown:(e,{store:t,props:n})=>{(n.disabled||Q(t.get()))&&e.preventDefault()},keydown:(e,{api:t,el:n,key:r})=>t.internal.onKeyDown(e,n,r),keyup:(e,{api:t,el:n,key:r,props:i})=>{e.key===` `&&!oK(n)&&!i.disabled&&t.internal.check(r,{reason:`item-press`,event:e})}},bind(e,t){let n=t.api.internal.bindItem(e,t),r=i7(e);return()=>{r(),n()}}}),input:e({props:{value:`string`,disabled:`boolean`},attrs:(e,{id:t,key:n,props:r})=>({type:`radio`,name:e.name??(e.required?t:void 0),value:n,form:e.form,checked:e.initial===n?``:void 0,required:dK(e)?``:void 0,disabled:e.disabled||r.disabled?``:void 0,"aria-hidden":`true`,tabindex:`-1`,style:v5}),bind:(e,{api:t,store:n,key:r})=>T5(e,{checked:()=>n.get().value===r,subscribe:n.subscribe,focus:t.focus,control:()=>t.internal.radio(r),activate:e=>{t.internal.itemProps(r).disabled||t.internal.check(r,{reason:`item-press`,event:e})},reset:t.internal.reset,disabled:t.internal.setFormDisabled})})}}hf(),gs(),nu(),$(Z({name:`radio`,options:{value:`string`,defaultValue:`string`,onValueChange:`callback`,disabled:`boolean`,readOnly:`boolean`,required:`boolean`,name:`string`,form:`string`,loop:`boolean`,controller:`value`},state:iK,sync:aK,api:e=>cK(e),slots:e=>{let{group:t,item:n,input:r}=mK(e,e=>({value:e.value,disabled:Q(e),readOnly:e.readOnly,required:e.required}));return{group:t,root:n,input:r,indicator:e({props:{value:{kind:`string`,from:`root`},keepMounted:`boolean`},selects:X({value:({props:e})=>[e.value],stop:[],exiting:({props:e})=>[e.value]}),present:(e,{props:{value:t,keepMounted:n}})=>!!n||e.value===t||e.exiting.includes(t),state:(e,{props:{value:t},api:n})=>lK(e,t,n.internal.itemProps(t)),attrs:(e,{props:{value:t},api:n})=>({...uK(e,t,n.internal.itemProps(t)),...mf(e.exiting.includes(t))}),bind(e,t){let{api:n,store:r,props:i}=t,a=i.value,o,s=r.get().value===a;s&&n.isChanged()&&(o=vd(e));let c=nc(t,()=>{let{value:t,exiting:c}=r.get();t===a!==s&&(s=t===a,o?.(),o=void 0,e.toggleAttribute(`data-checked`,s),e.toggleAttribute(`data-unchecked`,!s),s?o=dd(e):(c.includes(a)||i.keepMounted)&&(o=Td(e,()=>{o=void 0,n.internal.finishExit(a)})))});return()=>{c(),o?.()}}})}},agent:{actions:[`setValue`],closed:!0}}),{root:{tag:`ui-radio-group`,defaults:{loop:!0},self:`group`,display:`block`,formAssociated:!0,state:{value:{get:e=>e.getValue(),set:(e,t)=>e.setValue(t)}},api:[`getValue`,`setValue`,`focus`]},radio:{tag:`ui-radio`,slot:`root`,formAssociated:!0},indicator:`ui-radio-indicator`}),b2(),or();var hK={fine:10,coarse:24},gK=new Set,_K=new WeakSet,vK=[],yK=[],bK=!1,xK=()=>{};function SK(e){return gK.add(e),tq(e.el.ownerDocument),()=>{gK.delete(e),vK.includes(e)&&rq(vK.filter(t=>t!==e)),CK(e)}}function CK(e){(yK=yK.filter(t=>t!==e)).length||xK(),iq(e.el.ownerDocument)}var wK=e=>iq(e),TK=(e,t)=>e.el.contains(t)||e.root()?.contains(t);function EK(e,t,n,r){if(r&&!eq(r))return[];let i=n?hK.coarse:hK.fine,a=[];for(let n of gK){let r=n.axis();if(!r||!n.el.isConnected)continue;let o=n.el.getBoundingClientRect();if(!o.width&&!o.height)continue;let s=r===`x`?o.width:o.height,c=Math.max(0,(i-s)/2),l=Math.max(o.left-e,0,e-o.right),u=Math.max(o.top-t,0,t-o.bottom);l<=c&&u<=c&&a.push({target:n,axis:r,distance:Math.hypot(l,u)})}if(r&&!a.some(({target:e})=>TK(e,r)))return[];a.sort((e,t)=>e.distance-t.distance);let o=a[0];if(!o)return[];let s=a.find(e=>e.axis!==o.axis);return s?[o.target,s.target]:[o.target]}function eq(e){for(let t of gK)if(TK(t,e))return!0;return!1}function tq(e){if(_K.has(e))return;_K.add(e);let t=e.defaultView??window,n=0,r;e.addEventListener(`pointerdown`,t=>{if(t.button!==0||!t.isPrimary||t.defaultPrevented||!gK.size)return;let n=t.target,r=t.pointerType===`mouse`,i=EK(t.clientX,t.clientY,!r,n);if(!(!i.length||n&&!i.some(e=>e.el.contains(n))&&at(t,n))){t.preventDefault(),n&&!i.some(e=>e.el.contains(n))&&h2(e,!0,void 0,i.map(e=>e.el)),yK=i,(bK=t.pointerType===`touch`)&&nq(e);for(let e of i)e.start(t);iq(e)}}),e.addEventListener(`pointermove`,i=>{i.buttons||yK.length||!gK.size||(r={x:i.clientX,y:i.clientY,coarse:i.pointerType!==`mouse`},n||=t.requestAnimationFrame(()=>{n=0,r&&!yK.length&&(rq(EK(r.x,r.y,r.coarse,e.elementFromPoint(r.x,r.y))),iq(e))}))},{passive:!0}),e.documentElement.addEventListener(`pointerleave`,()=>{r=void 0,rq([]),iq(e)})}function nq(e){xK();let t=e=>e.preventDefault(),n=e=>{e.touches.length||xK()};xK=()=>{e.removeEventListener(`touchmove`,t,!0),e.removeEventListener(`touchend`,n,!0),e.removeEventListener(`touchcancel`,n,!0),xK=()=>{}},e.addEventListener(`touchmove`,t,{capture:!0,passive:!1}),e.addEventListener(`touchend`,n,!0),e.addEventListener(`touchcancel`,n,!0)}function rq(e){for(let t of vK)e.includes(t)||t.hover(!1);for(let t of e)vK.includes(t)||t.hover(!0);vK=e}function iq(e){let t=yK.length?yK:vK;if(!t.length||yK.length&&bK)return oq(e,``);oq(e,`*,*::before,*::after{cursor:${t.length>1?`move`:t[0].cursor()}!important;${yK.length?`user-select:none!important;-webkit-user-select:none!important}iframe{pointer-events:none!important`:``}}`)}var aq=new WeakMap;function oq(e,t){let n=aq.get(e);if(!n){if(!t)return;n={css:``,set:sq(e)},aq.set(e,n)}n.css!==t&&(n.css=t,n.set(t))}function sq(e){let t=e.defaultView;try{let n=new t.CSSStyleSheet;return e.adoptedStyleSheets=[...e.adoptedStyleSheets,n],e=>n.replaceSync(e)}catch{return t=>yn(e,`ui-sdk-resizable`,t)}}b2(),G(),nu();var cq=[`defaultSize`,`minSize`,`maxSize`,`collapsible`,`collapsedSize`];function lq(e,t){let{store:n,element:r}=e,i=0;function a(){let n=t().vertical()?`height`:`width`,r=0;for(let{el:t}of tm(e,`panel`))r+=t.getBoundingClientRect()[n];return r}function o(){i=a(),t().setSpace(i)}function s(){let n=tm(e,`panel`);return i=a(),t().setPanels(n.map(e=>e.key),n.map(e=>e.props??{}),i),n}function c(){let n=s(),r={},i=-1;for(let{el:t,key:a}of tm(e,`handle`)){for(;i+1<n.length&&la(n[i+1].el,t);)i++;r[a]=i}t().setHandles(r)}let l=!1;function u(){l||(l=!0,queueMicrotask(()=>{l=!1,c()}))}function d(e,n,a,s){let c=t().handleIndex(n);if(c===null)return;if(o(),!i||!t().startDrag(c,n))return s();let l=H(r(`root`)??a),u=t().vertical(),d=u?e.clientY:e.clientX,p=u2(a,e,{cancelOnEscape:!0,onMove:e=>{let n=(u?e.y:e.x)-d;t().dragBy((l&&!u?-n:n)/i*100,e.event),wK(a.ownerDocument)},onEnd:(e,r)=>{f.delete(n),t().endDrag(e,r&&e.type!==`pointercancel`),s()}});f.set(n,()=>{p(),s()})}let f=new Map;function p(e,n){let r=t().handleValue(e),i=t().vertical(),a=i?`ns-resize`:`ew-resize`;if(!r)return a;let o=r.now<=r.min+1e-6;return o===r.now>=r.max-1e-6?a:i?o?`s-resize`:`n-resize`:o===H(n)?`w-resize`:`e-resize`}return{refresh:function(){if(!r(`panel`))return;let{ids:a}=n.get();t().setPanels(a,a.map(t=>e.props(`panel`,t)??{}),i)},bindings:{bindRoot(e){if(u(),typeof ResizeObserver>`u`)return;let t=e.ownerDocument.defaultView??window,n=0,r=new ResizeObserver(()=>{n||=t.requestAnimationFrame(()=>{n=0,o()})});return r.observe(e),()=>{r.disconnect(),t.cancelAnimationFrame(n)}},bindPanel(e){u();let t=e.props,n=uc(e,()=>{let n=e.props;cq.every(e=>n[e]===t[e])||(t=n,u())});return()=>{n(),u()}},bindHandle(e,i){let a=i.key;u();let o={el:e,root:()=>r(`root`),axis:()=>t().handleDisabled(a)||t().handleIndex(a)===null?null:t().vertical()?`y`:`x`,cursor:()=>p(a,e),start:t=>d(t,a,e,()=>CK(o)),hover:e=>{e?n.set({hovering:a}):n.get().hovering===a&&n.set({hovering:null})}},s=SK(o),c=!!i.props.disabled,l=uc(i,()=>{let e=!!i.props.disabled;e!==c&&(c=e,t().relock());let n=f.get(a);n&&c&&(f.delete(a),n(),t().endDrag())});return()=>{l(),s();let e=f.get(a);f.delete(a),e&&n.get().dragging===a&&(e(),t().endDrag()),u()}}},stopAll:()=>{for(let e of f.values())e();f.clear()}}}var uq=1e-6,dq=(e,t)=>Math.abs(e-t)<uq;function fq(e,t){return e.length===t.length&&e.every((e,n)=>dq(e,t[n]))}var pq=e=>e.reduce((e,t)=>e+t,0),mq=e=>typeof e==`string`&&/(px|rem)\s*$/.test(e);function hq(e,t,n=16){if(e===void 0)return;let r=typeof e==`number`?e:parseFloat(e);if(!Number.isNaN(r)){if(!mq(e))return r;if(!(t<=0))return(e.trim().endsWith(`rem`)?r*n:r)/t*100}}var gq=e=>mq(e)?String(e).trim():`${parseFloat(String(e))}%`;function _q(e,t,n){let r=sM(hq(e.minSize,t,n)??0,0,100),i=sM(hq(e.maxSize,t,n)??100,r,100),a=hq(e.defaultSize,t,n);return{min:r,max:i,collapsible:!!e.collapsible,collapsed:sM(hq(e.collapsedSize,t,n)??0,0,r),initial:a===void 0?void 0:sM(a,0,100)}}var vq=e=>e.collapsible?e.collapsed:e.min,yq=(e,t)=>e.collapsible&&t<=e.collapsed+uq&&e.collapsed<e.min;function bq(e,t){return t>=e.min-uq&&t<=e.max+uq||e.collapsible&&dq(t,e.collapsed)}function xq(e,t,n,r=.5){if(t>=e.min-uq)return sM(t,e.min,e.max);if(!e.collapsible)return e.min;let i=e.min-e.collapsed;return n<=e.collapsed+uq?t>e.collapsed+i*(1-r)+uq?e.min:e.collapsed:t<e.collapsed+i*r-uq?e.collapsed:e.min}function Sq(e,t,n,r,i=.5,a=[]){if(Math.abs(r)<uq||n<0||n>=e.length-1)return e;let o=r>0,s=o?n:n+1,c=Cq(e.length,n,o,a),l=e[s],u=t[s].max-l,d=pq(c.map(n=>Math.max(0,e[n]-vq(t[n])))),f=Math.min(Math.abs(r),u,d),p=xq(t[s],l+f,l,i)-l;if(p<=uq)return e;let m=e.slice(),h=0;for(let n of c){let r=p-h;if(r<=uq)break;let a=e[n],o=t[n],s=Math.min(a,xq(o,a-r,a,i));h+a-s>u+uq&&(s=Math.min(a,Math.max(o.min,a-r))),m[n]=s,h+=a-s}return h<=uq||!bq(t[s],l+h)?e:(m[s]=l+h,m)}function Cq(e,t,n,r){let i=[];if(n)for(let n=t+1;n<e&&(n===t+1||!r[n-1]);n++)i.push(n);else for(let e=t;e>=0&&(e===t||!r[e]);e--)i.push(e);return i}var wq=(e,t,n)=>vq(t[n])-e[n],Tq=(e,t,n)=>t[n].max-e[n];function Eq(e,t,n,r=[]){return{min:Sq(e,t,n,wq(e,t,n),1,r)[n],max:Sq(e,t,n,Tq(e,t,n),1,r)[n]}}function eJ(e,t,n=[]){let r=e.slice(1).map((e,t)=>t);if(!t.every((t,n)=>!t.collapsible&&bq(t,e[n])))return r.map(r=>Eq(e,t,r,n));let i=[];for(let r=e.length-1;r>=0;r--)i[r]=Math.max(0,e[r]-t[r].min)+(n[r]?0:i[r+1]??0);return r.map(n=>{let r=e[n],a=Math.min(r-t[n].min,t[n+1].max-e[n+1]),o=Math.min(t[n].max-r,i[n+1]);return{min:r-Math.max(0,a),max:r+Math.max(0,o)}})}function tJ(e,t){let n=pq(e),r=n>uq&&!dq(n,100)?100/n:1,i=e.map((e,n)=>xq(t[n],e*r,e*r)),a=100-pq(i);for(let e=0;e<i.length&&Math.abs(a)>uq;e++){let n=t[e];if(yq(n,i[e]))continue;let r=a>0?Math.min(a,n.max-i[e]):Math.max(a,n.min-i[e]);i[e]+=r,a-=r}if(Math.abs(a)>uq&&i.length){let e=i.length-1;for(;e>=0&&!bq(t[e],i[e]+a);)e--;if(e<0)for(e=i.length-1;e>=0&&yq(t[e],i[e]);)e--;i[e>=0?e:i.length-1]+=a}return i}function nJ(e){let t=e.filter(e=>e.initial!==void 0),n=Math.max(0,100-pq(t.map(e=>e.initial))),r=e.length>t.length?n/(e.length-t.length):0;return tJ(e.map(e=>e.initial??r),e)}function rJ(e,t,n){let r=new Map(e.ids.map((t,n)=>[t,e.layout[n]]));if(!t.some(e=>r.has(e)))return nJ(n);let i=t.map((e,i)=>r.has(e)?void 0:n[i].initial??100/t.length),a=pq(t.map(e=>r.get(e)??0)),o=Math.max(0,100-pq(i.map(e=>e??0)));return tJ(t.map((e,t)=>i[t]??(r.get(e)??0)/(a||1)*o),n)}function iJ(e,t,n,r,i=.5,a=[]){let o=r-e[n],s=[];n<e.length-1&&!a[n]&&s.push(Sq(e,t,n,o,i,a)),n>0&&!a[n-1]&&s.push(Sq(e,t,n-1,-o,i,a));let c=e;for(let e of s)Math.abs(e[n]-r)<Math.abs(c[n]-r)-uq&&(c=e);return c}function aJ(e,t){return e[t]?.collapsible?t:e[t+1]?.collapsible?t+1:null}function oJ(e,{vertical:t,rtl:n,step:r,largeStep:i,shiftKey:a}){let o=a?i:r,[s,c]=t?[`ArrowUp`,`ArrowDown`]:n?[`ArrowRight`,`ArrowLeft`]:[`ArrowLeft`,`ArrowRight`];return e===c?o:e===s?-o:null}var sJ=e=>`ui-sdk-resizable:${e}`;function cJ(){try{return typeof localStorage>`u`?void 0:localStorage}catch{}}function lJ(e,t){try{let n=JSON.parse(e.getItem(t)??`{}`);return n&&typeof n==`object`?n:{}}catch{return{}}}function uJ(e,t,n=cJ()){if(!n)return;let r=lJ(n,sJ(e))[t.join(`,`)];return Array.isArray(r)&&r.length===t.length&&r.every(e=>typeof e==`number`&&Number.isFinite(e))?r:void 0}function dJ(e,t,n,r=cJ()){if(!r)return;let i=sJ(e),a=lJ(r,i);a[t.join(`,`)]=n.map(e=>Math.round(e*1e3)/1e3);try{r.setItem(i,JSON.stringify(a))}catch{}}G(),Ea();function fJ(e){return{orientation:Th(e.orientation,`horizontal`),disabled:!!e.disabled,step:e.step??1,largeStep:e.largeStep??10}}var pJ=(e,t)=>{let n=Object.keys(e);return n.length===Object.keys(t).length&&n.every(n=>e[n]===t[n])},mJ=(e,t)=>e.length===t.length&&e.every((e,n)=>{let r=t[n];return dq(e.min,r.min)&&dq(e.max,r.max)&&dq(e.collapsed,r.collapsed)&&e.collapsible===r.collapsible&&e.initial===r.initial}),hJ=()=>typeof document>`u`?16:parseFloat(getComputedStyle(document.documentElement).fontSize)||16;function gJ(e,t){let{layout:n,ids:r,constraints:i,handles:a}=e,o={},s={};r.forEach((e,t)=>o[e]=n[t]);let c=n.length===i.length?eJ(n,i,t):[];for(let[i,o]of Object.entries(a)){let a=c[o];if(!a)continue;let l=e.handleValues[i],u={panel:r[o],now:n[o],...a,disabled:!!t[o]};s[i]=l&&vJ(l,u)?l:u}return{sizes:o,handleValues:s}}var _J=[`layout`,`ids`,`constraints`,`handles`,`hovering`,`dragging`],vJ=(e,t)=>e.panel===t.panel&&dq(e.now,t.now)&&dq(e.min,t.min)&&dq(e.max,t.max)&&e.disabled===t.disabled,yJ=function(e){let{store:t,options:n}=e,r=x6(e),i=S6(e),a=0,o=[],s,c,l=new Map,u,d=lq(e,()=>I.internal),f=d.refresh,p=()=>u??t.get().layout,m=()=>t.get().disabled||t.get().formDisabled,h=t=>m()||!!e.props(`handle`,t)?.disabled;function g(){let n=[];for(let[r,i]of Object.entries(t.get().handles))e.props(`handle`,r)?.disabled&&(n[i]=!0);return n}let _=()=>Ta()?g():[],v=()=>t.get().orientation===`vertical`,y=e=>typeof e==`number`?e:t.get().ids.indexOf(e);function b(e,n){let{ids:r,constraints:i}=t.get();n.forEach((t,n)=>{let a=i[n];if(!a||!yq(a,t)||yq(a,e[n]))return;let o=s&&!yq(a,s.base[n])?s.base[n]:e[n];l.set(r[n],o)})}function x(e,t,n){let i=p();if(fq(e,i))return!1;C?.();let a=u;return u=e,r(`layout`,e,{reason:t,event:n})?(b(i,e),!0):(u=a,!1)}function S(e,r,i){let a=p(),o=u;if(u=void 0,n().layout===void 0)return T(e,a,r,i);let s=t.get().layout;if(!o||fq(s,o))return T(e,s,r,i);w(()=>T(e,t.get().layout,r,i))}let C;function w(e){C?.();let n=t.get().layout,r=()=>{C?.(),e()},i=t.subscribe(()=>{t.get().layout!==n&&r()}),a=setTimeout(r,100);C=()=>{i(),clearTimeout(a),C=void 0}}function T(e,r,a,o){if(fq(e,r))return;let{autoSaveId:s,storage:c}=n();s!==void 0&&dJ(s,t.get().ids,r,c),i(`layout`,r.slice(),{reason:a,event:o})}function E(e,t,n){let r=p();return x(e,t,n)?(S(r,t,n),!0):!1}let D;function O(e,r){let{layout:i,defaultLayout:a,autoSaveId:o,storage:s}=n(),c=t.get();if(i?.length===e.length)return i;let l=o===void 0?void 0:uJ(o,e,s);return l?tJ(l,r):c.ids.length?rJ(c,e,r):a?.length===e.length?tJ(a,r):nJ(r)}let k=e=>{let n=t.get().handles[e];return n===void 0||n<0||n>=t.get().ids.length-1?null:n};function A(e,n,r,i=[]){let{constraints:a}=t.get(),o=p(),s=a[e];if(!s?.collapsible||yq(s,o[e]))return!1;let c=iJ(o,a,e,s.collapsed,1,i);return yq(s,c[e])&&E(c,n,r)}function M(e,n,r,i=[]){let{constraints:a,ids:o}=t.get(),s=p(),c=a[e];if(!c||!yq(c,s[e]))return!1;let u=iJ(s,a,e,Math.max(c.min,l.get(o[e])??c.initial??c.min),1,i);return!yq(c,u[e])&&E(u,n,r)}function N(e,n){let r=aJ(t.get().constraints,e);r!==null&&(yq(t.get().constraints[r],p()[r])?M(r,`collapse`,n,g()):A(r,`collapse`,n,g()))}j(e,[`layout`],({controlledLayout:e,layout:t,ids:n})=>e&&e.length===n.length&&!fq(e,t)?{layout:e}:void 0);let P;t.subscribe(()=>{let{controlledLayout:e,layout:n}=t.get();e&&n===e&&P!==e&&(P=e,u=void 0)});let F;j(e,[`sizes`,`handleValues`],e=>{let t=F?.from;return t&&_J.every(n=>e[n]===t[n])||(F={from:e,values:gJ(e,g())}),F.values});let I={getLayout:()=>p().slice(),setLayout(e,{reason:n=`imperative`,event:r}={}){f();let{constraints:i}=t.get();if(e.length!==i.length)return!1;let a=tJ(e,i),o=_(),s=0,c=0;for(let e=0;e<a.length-1;e++)if(s+=a[e],c+=p()[e],o[e]&&!dq(s,c))return!1;return E(a,n,r)},collapse:(e,{reason:t=`imperative`,event:n}={})=>A(y(e),t,n,_()),expand:(e,{reason:t=`imperative`,event:n}={})=>M(y(e),t,n,_()),resize(e,n,{reason:r=`imperative`,event:i}={}){f();let o=y(e),s=hq(n,a,hJ());return o<0||o>=p().length||s===void 0?!1:E(iJ(p(),t.get().constraints,o,s),r,i)},isCollapsed(e){let n=y(e),r=t.get().constraints[n];return!!r&&yq(r,p()[n])},internal:{setPanels:function(e,n,r=a){o=n,r>0&&(a=r);let i=hJ(),c=n.map(e=>_q(e,a,i)),l=t.get(),d=e.length!==l.ids.length||e.some((e,t)=>e!==l.ids[t]);if(!d&&mJ(c,l.constraints))return;if(!d){if(t.set({constraints:c}),s)return;x(tJ(p(),c),`resize`),u=void 0;return}let f=d?O(e,c):tJ(l.layout,c);D=f,u=void 0,t.set({ids:e,constraints:c,layout:f})},setSpace:function(e){if(dq(e,a)||e<=0||(a=e,!o.some(e=>mq(e.minSize)||mq(e.maxSize)||mq(e.collapsedSize))))return;let n=hJ(),r=o.map(e=>_q(e,a,n));t.set({constraints:r}),s||x(tJ(p(),r),`resize`)},setHandles(e){pJ(e,t.get().handles)||t.set({handles:e})},relock:()=>t.set({handles:{...t.get().handles}}),handleIndex:k,handleDisabled:h,vertical:v,startDrag(e,n){return m()||s?!1:(f(),s={handle:e,key:n,base:p().slice()},t.set({dragging:n}),!0)},dragBy(e,n){s&&x(Sq(s.base,t.get().constraints,s.handle,e,.5,g()),`drag`,n)},endDrag(e,n=!1){let r=s;r&&(s=void 0,t.set({dragging:null}),x(tJ(n?r.base:p(),t.get().constraints),`drag`,e),S(r.base,`drag`,e))},keydown(e,n,r){let i=k(n);if(i===null||h(n)||e.altKey||e.ctrlKey||e.metaKey)return;if(e.key===`Enter`)return e.preventDefault(),f(),N(i,e);let{constraints:a,step:o,largeStep:s}=t.get(),l=p(),u=e.key===`Home`?wq(l,a,i):e.key===`End`?Tq(l,a,i):oJ(e.key,{vertical:v(),rtl:H(r),step:o,largeStep:s,shiftKey:e.shiftKey});u!==null&&(e.preventDefault(),c||f(),c??={start:p().slice()},c.event=e,x(Sq(p(),t.get().constraints,i,u,1,g()),`step-key`,e))},commitKeys(e){if(!c)return;let{start:t,event:n}=c;c=void 0,S(t,`step-key`,e??n)},toggle(e,n){let r=k(e);if(r===null||h(e))return;f();let{constraints:i,ids:a}=t.get();if(aJ(i,r)!==null)return N(r,n);let o=D?.length===a.length?tJ(D,i):nJ(i),s=p(),c=e=>e.slice(0,r+1).reduce((e,t)=>e+t,0);E(Sq(s,i,r,c(o)-c(s),1,g()),`handle-reset`,n)},handleValue:e=>t.get().handleValues[e]??null,...d.bindings}};return t.subscribe(()=>{s&&m()&&(d.stopAll(),I.internal.endDrag())}),e.onDestroy(()=>{d.stopAll(),C?.()}),I};gs();var bJ=e=>e?.split(`,`).map(Number);function xJ(e){if(e!==null)return/^\s*-?[\d.]+\s*$/.test(e)?Number(e):e}var SJ=e=>({"data-orientation":e.orientation});function CJ(e,t){let n=e.ids.indexOf(t);return n===-1||n>=e.layout.length?null:n}function wJ(e){let t=e.defaultSize!==void 0,n=t?gq(e.defaultSize):`0px`;return oW({flex:`${+!t} 1 var(--resizable-panel-size, ${n})`,"min-width":0,"min-height":0})}$(Z({name:`resizable`,options:{layout:bJ,defaultLayout:bJ,onLayoutChange:`callback`,onLayoutCommit:`callback`,orientation:`string`,disabled:`boolean`,step:`number`,largeStep:`number`,autoSaveId:`string`,storage:`value`,controller:`value`},state:e=>({...fJ(e),formDisabled:!1,layout:[],controlledLayout:e.layout,ids:[],constraints:[],handles:{},hovering:null,dragging:null,sizes:{},handleValues:{}}),live:[`layout`,`controlledLayout`,`ids`,`constraints`,`handles`,`hovering`,`sizes`,`handleValues`],sync:e=>({...fJ(e),controlledLayout:e.layout}),controlled:[`layout`],commits:[`layout`],api:yJ,slots:e=>({root:e({state:e=>({orientation:e.orientation,disabled:Q(e),dragging:e.dragging!==null,layout:e.layout}),attrs:e=>({...SJ(e),"data-disabled":Q(e)?``:void 0,"data-dragging":e.dragging===null?void 0:``,style:oW({display:`flex`,"flex-direction":e.orientation===`vertical`?`column`:`row`})}),bind(e,{api:t,store:n}){let r=[C5(e,n),t.internal.bindRoot(e)];return()=>r.forEach(e=>e?.())}}),panel:e({props:{id:`id`,defaultSize:xJ,minSize:xJ,maxSize:xJ,collapsible:`boolean`,collapsedSize:xJ},selects:X({layout:[],controlledLayout:[],sizes:({key:e})=>[e],handleValues:[],hovering:[],dragging:[]}),state:(e,{key:t,props:n})=>{let r=CJ(e,t),i=r===null?0:e.sizes[t],a=r===null?void 0:e.constraints[r];return{orientation:e.orientation,size:i,collapsed:!!a&&yq(a,i),collapsible:!!n.collapsible}},attrs:(e,{key:t,props:n})=>({id:t,...SJ(e),style:wJ(n)}),live:bT((e,{key:t})=>{let n=CJ(e,t);if(n===null)return{};let r=e.sizes[t],i=e.constraints[n],a=!!i&&yq(i,r);return{style:oW({"--resizable-panel-size":`${r}%`}),"data-collapsed":a?``:void 0,inert:a&&dq(r,0)?``:void 0}}),bind:(e,t)=>t.api.internal.bindPanel(t)}),handle:e({role:`separator`,focus:`tab-stop`,keys:e=>[...e.orientation===`vertical`?[`ArrowUp`,`ArrowDown`,`shift+ArrowUp`,`shift+ArrowDown`]:[`ArrowLeft`,`ArrowRight`,`shift+ArrowLeft`,`shift+ArrowRight`],`Home`,`End`,`Enter`],props:{disabled:`boolean`,id:`id`},selects:X({layout:[],controlledLayout:[],sizes:[],handleValues:({key:e})=>[e],hovering:({key:e})=>[e],dragging:({key:e})=>[e]}),state:(e,{key:t,props:n})=>({orientation:e.orientation,disabled:Q(e)||!!n.disabled,dragging:e.dragging===t,hovering:e.hovering===t}),attrs:(e,{key:t,props:n})=>{let r=Q(e)||!!n.disabled;return{"aria-disabled":r?`true`:void 0,"aria-orientation":e.orientation===`horizontal`?`vertical`:`horizontal`,...SJ(e),"data-disabled":r?``:void 0,"data-dragging":e.dragging===t?``:void 0,style:oW({flex:`none`,"touch-action":`none`,"user-select":`none`})}},live:bT((e,{key:t})=>{let n=e.handleValues[t];return{tabindex:n&&!n.disabled&&!Q(e)?`0`:void 0,"aria-controls":n?.panel,"aria-valuenow":n?String(Math.round(n.now)):void 0,"aria-valuemin":n?String(Math.round(n.min)):void 0,"aria-valuemax":n?String(Math.round(n.max)):void 0,"data-hovering":e.hovering===t?``:void 0}}),on:{keydown:(e,{api:t,el:n,key:r})=>n&&t.internal.keydown(e,r,n),keyup:(e,{api:t})=>t.internal.commitKeys(e),focusout:(e,{api:t})=>t.internal.commitKeys(),dblclick:(e,{api:t,key:n})=>t.internal.toggle(n,e)},bind:(e,t)=>t.api.internal.bindHandle(e,t)})}),agent:{actions:[`setLayout`,`collapse`,`expand`]}}),{root:{tag:`ui-resizable`,display:`block`,state:{layout:{get:e=>e.getLayout(),set:(e,t)=>{Array.isArray(t)&&e.setLayout(t)}}},api:[`getLayout`,`setLayout`,`collapse`,`expand`,`resize`,`isCollapsed`]},panel:{tag:`ui-resizable-panel`,display:`block`,kinds:{id:`string`}},handle:{tag:`ui-resizable-handle`,display:`block`}});var TJ=.875;function EJ({overflowX:e,overflowY:t}){return e&&!t?`x`:`y`}function eY({client:e,scroll:t}){return Math.max(0,t-e)}function tY(e){return eY(e)>=1}function nY(e){return Math.min(Math.max(e.position,0),eY(e))}function rY(e){let t=eY(e),n=nY(e),r=t<1?0:n,i=t<1?0:t-n;return{before:r,after:i,atStart:r<1,atEnd:i<1,progress:t<1?0:n/t}}function iY(e,t){if(t<=0||e.scroll<=0)return{size:0,offset:0};let n=Math.min(t,Math.max(16,t*e.client/e.scroll)),r=eY(e);return{size:n,offset:r<=0?0:(t-n)*nY(e)/r}}function aY(e,t,n,r){let{size:i}=iY(n,r),a=r-i;if(a<=0)return e;let o=eY(n);return Math.min(Math.max(e+t/a*o,0),o)}function oY(e,t,n){let{size:r}=iY(t,n),i=n-r;return i<=0?0:Math.min(Math.max((e-r/2)/i,0),1)*eY(t)}function sY(e,t){return e<t.offset?-1:+(e>t.offset+t.size)}function cY(e){return Math.max(1,Math.round(e*TJ))}function lY(e,t,n,r){return t===1?e*n:t===2?e*r:e}function uY(e,t){return e===`always`?!0:t.overflow?e===`auto`||t.dragging||t.scrolling?!0:e===`hover`&&t.hovering:!1}function dY(e,t){let n=t.after<=1;return e?n||t.delta>=0:n&&t.delta>0}var fY=new Set([`ArrowUp`,`PageUp`,`Home`]);function pY(e,t,n){return n?!1:fY.has(e)||e===` `&&t}b2(),z();var mY=16;function hY(e){let t=new Map,n=f2(),r,i=e=>{r===e&&(r=void 0,n.cancel())};function a(t,i,a,o){let s=a===`y`?i.clientY:i.clientX,c=vY(t,a),l=gY(e.viewport());e.stopEasing(),e.setDragging(a),r=t,n.start(t,i,{cancelOnEscape:!0,onMove:t=>{let n=((a===`y`?t.y:t.x)-s)/c,r=a===`x`&&e.rtl()?-n:n;e.scrollTo(a,aY(o,r,e.metrics[a],e.track[a]))},onEnd:(n,i)=>{i&&r===t&&n.type===`pointermove`&&e.scrollTo(a,o),r=void 0,l(),e.setDragging(null)}})}return{forwardWheel:function(t){if(!e.viewport()||t.ctrlKey)return;t.deltaX!==0&&e.readDirection(),e.measure();let n=lY(t.deltaX,t.deltaMode,mY,e.metrics.x.client),r=lY(t.deltaY,t.deltaMode,mY,e.metrics.y.client),i=(t,n)=>{let r=n===`x`&&e.rtl()?-t:t;return r<0?e.metrics[n].position>0:r>0&&eY(e.metrics[n])-e.metrics[n].position>=1};(i(n,`x`)||i(r,`y`))&&(t.preventDefault(),r<0?e.release():e.stopEasing(),e.viewport().scrollBy({left:n,top:r,behavior:`instant`}))},bindThumb:function(r,o){t.set(o,r);let s=P(r,`pointerdown`,t=>{e.viewport()&&n.accepts(t)&&(t.stopPropagation(),t.preventDefault(),o===`x`&&e.readDirection(),e.measure(),a(r,t,o,e.metrics[o].position))});return()=>{s(),i(r),t.get(o)===r&&t.delete(o)}},pressTrack:function(i,o,s){if(!e.viewport()||!n.accepts(i))return;i.preventDefault(),s===`x`&&e.readDirection(),e.measure();let c=_Y(o,s,i);if(i.altKey){let n=oY(c,e.metrics[s],e.track[s]);e.scrollTo(s,n);let r=t.get(s);r&&a(r,i,s,n);return}let l=sY(c,iY(e.metrics[s],e.track[s]));if(l===0)return;s===`y`&&l<0&&e.release();let u=cY(e.metrics[s].client),d=eY(e.metrics[s]),f=e.metrics[s].position,p=g2(()=>{let t=iY({...e.metrics[s],position:f},e.track[s]);return sY(c,t)===l&&(f=Math.min(Math.max(f+l*u,0),d),e.scrollTo(s,f,`auto`),f>0&&f<d)});r=o,n.start(o,i,{onMove:e=>c=_Y(o,s,e.event),onEnd:()=>{r=void 0,p()}})},endPress:i}}function gY(e){let t=e.style.scrollSnapType;return e.style.scrollSnapType=`none`,()=>{e.style.scrollSnapType=t}}function _Y(e,t,n){let r=e.getBoundingClientRect(),i=getComputedStyle(e),a=e=>Number.parseFloat(e)||0,o=vY(e,t);return t===`y`?(n.clientY-r.top)/o-a(i.borderTopWidth)-a(i.paddingTop):i.direction===`rtl`?(r.right-n.clientX)/o-a(i.borderRightWidth)-a(i.paddingRight):(n.clientX-r.left)/o-a(i.borderLeftWidth)-a(i.paddingLeft)}function vY(e,t){let n=e.getBoundingClientRect(),r=t===`y`?e.offsetHeight:e.offsetWidth,i=t===`y`?n.height:n.width;return r>0&&i>0?i/r:1}G(),or(),z();var yY=[`atXStart`,`atXEnd`,`atYStart`,`atYEnd`,`scrollingX`,`scrollingY`,`hovering`,`visibleX`,`visibleY`,`dragging`,`sticking`],bY=150,xY=[`x`,`y`],SY={x:{overflow:`overflowX`,atStart:`atXStart`,atEnd:`atXEnd`,scrolling:`scrollingX`,visible:`visibleX`,thumbSize:`--scroll-area-thumb-width`,before:`--scroll-area-overflow-x-start`,after:`--scroll-area-overflow-x-end`,progress:`--scroll-area-progress-x`},y:{overflow:`overflowY`,atStart:`atYStart`,atEnd:`atYEnd`,scrolling:`scrollingY`,visible:`visibleY`,thumbSize:`--scroll-area-thumb-height`,before:`--scroll-area-overflow-y-start`,after:`--scroll-area-overflow-y-end`,progress:`--scroll-area-progress-y`}},CY=xY.flatMap(e=>[SY[e].before,SY[e].after,SY[e].progress]);function wY(e){let t,n,r=()=>n?.ownerDocument.defaultView??window,i=new Set,a={x:0,y:0},o={x:0,y:0},s=!1,c={x:{position:0,client:0,scroll:0},y:{position:0,client:0,scroll:0}},l={x:NaN,y:NaN},u=new WeakMap,d=0,f=NaN,p=null,m=!1,h=0,g={x:0,y:0},_={x:0,y:0},v={x:0,y:0};function y(){let e=n;c.y.position=e.scrollTop,c.y.client=e.clientHeight,c.y.scroll=e.scrollHeight;let t=e.scrollLeft;t!==0&&t<0!==s&&(s=H(e)),c.x.position=s?-t:t,c.x.client=e.clientWidth,c.x.scroll=e.scrollWidth}function b(e,t,n,r=`px`){let i=u.get(e);i||u.set(e,i={});let a=Math.round(n*100)/100;i[t]!==a&&(i[t]=a,e.style.setProperty(t,`${a}${r}`))}function x(t,n){e.get()[t]!==n&&e.set({[t]:n})}function S({resized:i=!1}={}){if(d=0,!n)return;y(),i&&O();let a=e.get(),o,s=(e,t)=>{a[e]!==t&&((o??={})[e]=t)};for(let e of xY){let n=c[e],i=SY[e],o=Number.isNaN(l[e])?0:n.position-l[e];l[e]=n.position;let u=rY(n);s(i.overflow,tY(n)),s(i.atStart,u.atStart),s(i.atEnd,u.atEnd),t&&(_n(CY),b(t,i.before,u.before),b(t,i.after,u.after),b(t,i.progress,u.progress,``)),C(e),o!==0&&(e===`y`&&Math.abs(n.position-f)<1||(_[e]=performance.now(),s(i.scrolling,!0),g[e]||=r().setTimeout(()=>E(e),bY)),e===`y`&&a.stickToEnd&&s(`sticking`,dY(a.sticking,{delta:o,after:u.after})))}w(o?.overflowX??a.overflowX,o?.overflowY??a.overflowY),o&&e.set(o),(o||i)&&D()}function C(e){let t=iY(c[e],a[e]);for(let n of i)n.axis===e&&(b(n.el,SY[e].thumbSize,t.size),b(n.el,`--scroll-area-thumb-offset`,e===`x`&&s?-t.offset:t.offset))}function w(n,r){if(!t)return;let i=e.get(),a=n&&r&&i.scrollbarsX>0&&i.scrollbarsY>0;b(t,`--scroll-area-corner-width`,a?o.y:0),b(t,`--scroll-area-corner-height`,a?o.x:0)}function T(){!d&&n&&(d=r().requestAnimationFrame(()=>S()))}function E(e){let t=performance.now()-_[e];t<bY?g[e]=r().setTimeout(()=>E(e),bY-t):(g[e]=0,x(SY[e].scrolling,!1),D())}function D(){let t=e.get();for(let e of xY){let n=SY[e];if(uY(t.type,{overflow:t[n.overflow],hovering:t.hovering,scrolling:t[n.scrolling],dragging:t.dragging===e})){r().clearTimeout(v[e]),v[e]=0,x(n.visible,!0);continue}if(!t[n.visible]||v[e])continue;let i=t.type===`scroll`||t.type===`hover`?t.scrollHideDelay:0;i<=0?x(n.visible,!1):v[e]=r().setTimeout(()=>{v[e]=0,x(n.visible,!1),D()},i)}}function O(){let t=e.get();if(!t.stickToEnd||!t.sticking||t.dragging||m||p!==null||h)return;let r=eY(c.y);r-c.y.position<1||(f=r,n.scrollTo({top:r,behavior:`instant`}),c.y.position=n.scrollTop)}function k(e,t,r=`instant`){n&&(e===`y`?n.scrollTo({top:t,behavior:r}):n.scrollTo({left:s?-t:t,behavior:r}))}function A(){j(),e.get().sticking&&c.y.position>0&&e.set({sticking:!1})}function j(){h&&=(r().cancelAnimationFrame(h),0)}function M(){let e=()=>{if(h=0,!n)return;y();let t=eY(c.y)-c.y.position;if(t<1)return S();k(`y`,c.y.position+Math.max(1,t*.2)),h=r().requestAnimationFrame(e)};h=r().requestAnimationFrame(e)}let N=hY({viewport:()=>n,metrics:c,track:a,rtl:()=>s,measure:y,readDirection:()=>{s=H(n)},scrollTo:k,release:A,stopEasing:j,setDragging:function(t){e.set({dragging:t}),D()}});function F(){let t=0,n=0;for(let e of i)e.axis===`x`?t++:n++;e.set({scrollbarsX:t,scrollbarsY:n})}return{bindRoot:function(e){Cn(()=>_n(CY)),t=e,queueMicrotask(()=>{t===e&&e.isConnected&&e.matches(`:hover`)&&x(`hovering`,!0)});let n=e=>t=>{t.pointerType!==`touch`&&(x(`hovering`,e),D())},r=[P(e,`pointerenter`,n(!0)),P(e,`pointerleave`,n(!1))];return()=>{r.forEach(e=>e()),t===e&&(t=void 0)}},bindViewport:function(t){n=t;let r=t.ownerDocument.defaultView??window,i=!1,a=new ResizeObserver(()=>{s=H(t),!i&&n===t&&(i=!0,S({resized:!0}),e.set({counted:!0})),y(),O(),T()}),o=()=>{a.observe(t);for(let e of Array.from(t.children))a.observe(e)};o();let c=new MutationObserver(()=>{o(),S({resized:!0})});c.observe(t,{childList:!0});let l=()=>e.get().overflowX||e.get().overflowY,u=cd(t,l,{skipWhenUnwanted:!0}),f=l(),h=e.subscribe(()=>{l()!==f&&(f=l(),u.check())}),_=()=>{m=!1,r.removeEventListener(`pointerup`,_,!0),r.removeEventListener(`pointercancel`,_,!0),S({resized:!0})},b=()=>{p=null,S({resized:!0})},x=[()=>a.disconnect(),()=>c.disconnect(),u.stop,h,P(t,`scroll`,T,{passive:!0}),P(t,`wheel`,e=>{e.deltaY>=0?j():TY(e.target,t)||A()},{passive:!0}),P(t,`keydown`,e=>{!e.defaultPrevented&&pY(e.key,e.shiftKey,L(e.target))&&(TY(e.target,t)||A())}),P(t,`touchstart`,e=>p=e.touches[0]?.clientY??null,{passive:!0}),P(t,`touchmove`,e=>{let n=e.touches[0]?.clientY;n!==void 0&&(p!==null&&n>p&&!TY(e.target,t)&&A(),p=n)},{passive:!0}),P(t,`touchend`,b,{passive:!0}),P(t,`touchcancel`,b,{passive:!0}),P(t,`pointerdown`,e=>{e.pointerType!==`touch`&&e.button===0&&(m=!0,j(),r.addEventListener(`pointerup`,_,!0),r.addEventListener(`pointercancel`,_,!0))})];return()=>{x.forEach(e=>e()),r.removeEventListener(`pointerup`,_,!0),r.removeEventListener(`pointercancel`,_,!0),d&&r.cancelAnimationFrame(d),d=0,j();for(let e of xY)r.clearTimeout(g[e]),r.clearTimeout(v[e]),g[e]=v[e]=0;n===t&&(n=void 0)}},bindScrollbar:function(e,t){let r={el:e,axis:t};i.add(r),queueMicrotask(F);let s=new ResizeObserver(([e])=>{let r=e.borderBoxSize?.[0],i=t===`y`?e.contentRect.height:e.contentRect.width,s=a[t]===0&&i>0;a[t]=i,o[t]=(t===`y`?r?.inlineSize:r?.blockSize)??0,s&&n&&(y(),C(t)),T()});s.observe(e),T();let c=[()=>s.disconnect(),P(e,`wheel`,N.forwardWheel,{passive:!1}),P(e,`mousedown`,e=>e.preventDefault()),P(e,`pointerdown`,n=>N.pressTrack(n,e,t))];return()=>{c.forEach(e=>e()),N.endPress(e),i.delete(r),F();for(let t in u.get(e))e.style.removeProperty(t);u.delete(e)}},bindThumb:N.bindThumb,scrollToEdge:function(t,{behavior:r=`smooth`}={}){if(!n)return;let i=EJ(e.get());i===`x`&&(s=H(n)),y();let a=r===`smooth`&&!le();if(j(),t===`end`&&i===`y`&&e.get().stickToEnd&&x(`sticking`,!0),t===`end`&&i===`y`&&a)return M();k(i,t===`start`?0:eY(c[i]),a?`smooth`:`instant`)},isAt(e){if(!n?.isConnected)return;y();let t=EJ({overflowX:tY(c.x),overflowY:tY(c.y)}),r=rY(c[t]);return e===`start`?r.atStart:r.atEnd},focusViewport(){let e=n;e&&(e.hasAttribute(`tabindex`)||(e.setAttribute(`tabindex`,`-1`),e.addEventListener(`blur`,()=>e.getAttribute(`tabindex`)===`-1`&&e.removeAttribute(`tabindex`),{once:!0})),e.focus({preventScroll:!0}))},refresh(){n?.isConnected&&S({resized:!0}),D()}}}function TY(e,t){for(let n=e instanceof Element?e:null;n&&n!==t;n=n.parentElement){if(n.scrollTop<=0||n.scrollHeight<=n.clientHeight)continue;let{overflowY:e}=getComputedStyle(n);if(e===`auto`||e===`scroll`)return!0}return!1}nu();var EY=e=>e===`horizontal`?`x`:`y`;function eX(e,t){let n=EY(e.props.orientation),r=t(n),i=uc(e,()=>{EY(e.props.orientation)!==n&&(r(),n=EY(e.props.orientation),r=t(n))});return()=>{i(),r()}}var tX=e=>EJ(e)===`x`?e.atXStart:e.atYStart,nX=e=>EJ(e)===`x`?e.atXEnd:e.atYEnd,rX=e=>e.scrollbarsX+e.scrollbarsY>0,iX=e=>!nX(e)&&!(e.stickToEnd&&e.sticking),aX=e=>e?``:void 0,oX=e=>({overflowX:e.overflowX,overflowY:e.overflowY,atStart:tX(e),atEnd:nX(e),scrolling:e.scrollingX||e.scrollingY,hovering:e.hovering,sticking:e.stickToEnd&&e.sticking}),sX=e=>({"data-overflow-x":aX(e.overflowX),"data-overflow-y":aX(e.overflowY)}),cX=e=>({"data-at-start":aX(tX(e)),"data-at-end":aX(nX(e)),"data-at-x-start":aX(e.atXStart),"data-at-x-end":aX(e.atXEnd),"data-at-y-start":aX(e.atYStart),"data-at-y-end":aX(e.atYEnd),"data-scrolling":aX(e.scrollingX||e.scrollingY),"data-hovering":aX(e.hovering),"data-sticking":aX(e.stickToEnd&&e.sticking)}),lX=Object.fromEntries([`x`,`y`].flatMap(e=>[`overflow-`+e+`-start`,`overflow-`+e+`-end`,`progress-`+e].map(e=>[`--scroll-area-${e}`,`initial`]))),uX=e=>({type:e.type??`hover`,scrollHideDelay:e.scrollHideDelay??600,stickToEnd:e.stickToEnd??!1});$(Z({name:`scroll-area`,options:{type:`string`,scrollHideDelay:`number`,stickToEnd:`boolean`,controller:`value`},state:e=>({...uX(e),scrollbarsX:0,scrollbarsY:0,counted:!1,overflowX:!1,overflowY:!1,atXStart:!0,atXEnd:!0,atYStart:!0,atYEnd:!0,scrollingX:!1,scrollingY:!1,hovering:!1,visibleX:!1,visibleY:!1,dragging:null,sticking:!!e.stickToEnd}),live:yY,sync:uX,controlled:[],api:e=>{let{store:t,onDestroy:n}=e,r=wY(t);A(e,[`sticking`],(e,t)=>e.stickToEnd===void 0||e.stickToEnd===t.stickToEnd?void 0:{sticking:e.stickToEnd});let{stickToEnd:i,type:a,scrollHideDelay:o}=t.get(),s=!1;return n(()=>s=!0),n(t.subscribe(()=>{let e=t.get();(e.stickToEnd!==i||e.type!==a||e.scrollHideDelay!==o)&&({stickToEnd:i,type:a,scrollHideDelay:o}=e,queueMicrotask(()=>s||r.refresh()))})),{scrollToEnd:e=>r.scrollToEdge(`end`,e),scrollToStart:e=>r.scrollToEdge(`start`,e),isAtEnd:()=>r.isAt(`end`)??nX(t.get()),isAtStart:()=>r.isAt(`start`)??tX(t.get()),isSticking:()=>t.get().stickToEnd&&t.get().sticking,internal:r}},slots:e=>({root:e({state:oX,attrs:e=>({...sX(e),style:`position:relative`}),live:bT(cX),bind:(e,{api:t})=>t.internal.bindRoot(e)}),viewport:e({state:oX,attrs:e=>({...sX(e),style:oW({overflow:`auto`,"scrollbar-width":!e.counted||rX(e)?`none`:void 0})}),live:bT(cX),bind:(e,{api:t})=>t.internal.bindViewport(e)}),content:e({state:oX,attrs:e=>({...sX(e),style:oW({"min-width":e.scrollbarsX>0?`fit-content`:void 0,...lX})}),live:bT(cX)}),scrollbar:e({props:{orientation:`string`},state:(e,{props:t})=>{let n=EY(t.orientation);return{orientation:Th(t.orientation,`vertical`),visible:n===`x`?e.visibleX:e.visibleY,scrolling:n===`x`?e.scrollingX:e.scrollingY,hovering:e.hovering,dragging:e.dragging===n}},attrs:(e,{props:t})=>{let n=EY(t.orientation),r=n===`x`?e.overflowX:e.overflowY;return{"aria-hidden":`true`,"data-orientation":Th(t.orientation,`vertical`),...sX(e),style:oW({position:`absolute`,"touch-action":`none`,"user-select":`none`,"-webkit-user-select":`none`,...n===`y`?{top:0,bottom:`var(--scroll-area-corner-height,0px)`,"inset-inline-end":0}:{bottom:0,"inset-inline-start":0,"inset-inline-end":`var(--scroll-area-corner-width,0px)`},display:r||e.type===`always`?void 0:`none`})}},live:bT((e,{props:t})=>{let n=EY(t.orientation),r=n===`x`?e.visibleX:e.visibleY;return{"data-visible":aX(r),"data-scrolling":aX(n===`x`?e.scrollingX:e.scrollingY),"data-hovering":aX(e.hovering),"data-dragging":aX(e.dragging===n),style:r?void 0:`pointer-events:none`}}),bind:(e,t)=>eX(t,n=>t.api.internal.bindScrollbar(e,n))}),thumb:e({props:{orientation:{kind:`string`,from:`scrollbar`}},state:(e,{props:t})=>({orientation:Th(t.orientation,`vertical`),dragging:e.dragging===EY(t.orientation)}),attrs:(e,{props:t})=>{let n=EY(t.orientation),r=n===`x`?e.overflowX:e.overflowY;return{"data-orientation":Th(t.orientation,`vertical`),style:oW(n===`y`?{height:`var(--scroll-area-thumb-height)`,transform:`translate3d(0,var(--scroll-area-thumb-offset,0px),0)`,display:r?void 0:`none`}:{width:`var(--scroll-area-thumb-width)`,transform:`translate3d(var(--scroll-area-thumb-offset,0px),0,0)`,display:r?void 0:`none`})}},live:bT((e,{props:t})=>({"data-dragging":aX(e.dragging===EY(t.orientation))})),bind:(e,t)=>eX(t,n=>t.api.internal.bindThumb(e,n))}),corner:e({attrs:e=>({"aria-hidden":`true`,style:oW({position:`absolute`,bottom:0,"inset-inline-end":0,width:`var(--scroll-area-corner-width)`,height:`var(--scroll-area-corner-height)`,display:e.overflowX&&e.overflowY&&e.scrollbarsX>0&&e.scrollbarsY>0?void 0:`none`})})}),"scroll-to-end":e({state:e=>({visible:iX(e)}),attrs:()=>({type:`button`}),live:bT(e=>({"data-visible":aX(iX(e)),inert:aX(!iX(e))})),press:({api:e,el:t},n)=>{t&&t.ownerDocument.activeElement===t&&e.internal.focusViewport(),e.scrollToEnd(),n?.preventDefault()}})})}),{root:{tag:`ui-scroll-area`,display:`block`,api:[`scrollToEnd`,`scrollToStart`,`isAtEnd`,`isAtStart`,`isSticking`]},viewport:{tag:`ui-scroll-area-viewport`,display:`block`},content:{tag:`ui-scroll-area-content`,display:`block`},scrollbar:{tag:`ui-scroll-area-scrollbar`,display:`block`,context:e=>({id:e.getAttribute(`orientation`)??`vertical`})},thumb:{tag:`ui-scroll-area-thumb`,display:`block`,context:e=>{let t=e.closest(`ui-scroll-area-scrollbar`)?.getAttribute(`orientation`)??`vertical`;return{id:t,orientation:t}}},corner:{tag:`ui-scroll-area-corner`,display:`block`},"scroll-to-end":{tag:`ui-scroll-area-scroll-to-end`,display:`contents`,target:CN}});var dX={group:`root`,item:`item`},fX=[`left`,`right`,`top`,`bottom`,`width`,`height`],pX=e=>Th(e.orientation,`horizontal`),mX=Z({name:`segmented-control`,options:{value:`string`,defaultValue:`string`,onValueChange:`callback`,disabled:`boolean`,readOnly:`boolean`,required:`boolean`,name:`string`,form:`string`,loop:`boolean`,orientation:`string`,controller:`value`,toolbar:`value`},state:e=>iK(e,{orientation:pX(e),direction:`none`,scopeDisabled:!!e.toolbar?.()?.disabled()}),sync:e=>({...aK(e),orientation:pX(e),scopeDisabled:!!e.toolbar?.()?.disabled()}),api:e=>cK(e,dX),slots:e=>{let{group:t,item:n,input:r}=mK(e,e=>({value:e.value,disabled:Q(e)||!!e.scopeDisabled,readOnly:e.readOnly,required:e.required,orientation:e.orientation??`horizontal`}));return{root:t,item:n,input:r,indicator:e({role:`presentation`,props:{followHover:`boolean`},state:e=>({value:e.value,orientation:e.orientation??`horizontal`,direction:e.direction??`none`}),attrs:e=>({"data-orientation":e.orientation,"data-activation-direction":e.direction??`none`}),bind(e,t){let{api:n,store:r}=t,i=r.get().value,a=e=>e===null?void 0:n.internal.radio(e)?.getBoundingClientRect();return oA({followHover:()=>!!t.props.followHover,list:()=>n.internal.group()??e.parentElement,active:()=>{let{value:e}=r.get();return e===null?void 0:n.internal.radio(e)},itemSelector:`[role="radio"]`,subscribe:t=>r.subscribe(()=>{if(r.get().value===i)return;let n=sA(a(i),a(r.get().value),r.get().orientation??`horizontal`);i=r.get().value,e.setAttribute(`data-activation-direction`,n),r.set({direction:n}),t()}),write(t){for(let n of fX)t?e.style.setProperty(`--segmented-control-indicator-${n}`,`${t[n]}px`):e.style.removeProperty(`--segmented-control-indicator-${n}`);e.toggleAttribute(`data-visible`,t!==void 0)}})}})}},agent:{actions:[`setValue`],closed:!0}}),hX=e=>()=>TP(e.parentElement?.closest(`ui-toolbar`))?.api.internal.scopeIn(!!e.parentElement?.closest(`ui-toolbar-group[disabled]:not([disabled="false"])`));$(mX,{root:{tag:`ui-segmented-control`,defaults:{loop:!0},display:`block`,formAssociated:!0,kinds:{toolbar:null},options:e=>({toolbar:hX(e)}),state:{value:{get:e=>e.getValue(),set:(e,t)=>e.setValue(t)}},api:[`getValue`,`setValue`,`focus`]},item:{tag:`ui-segmented-control-item`,formAssociated:!0},indicator:`ui-segmented-control-indicator`});var gX=Z({name:`select`,options:{container:`value`,value:`string`,defaultValue:`string`,onValueChange:`callback`,open:`boolean`,defaultOpen:`boolean`,onOpenChange:`callback`,onOpenChangeComplete:`callback`,multiple:`boolean`,items:`value`,emptyItems:`value`,query:`string`,defaultQuery:`string`,onQueryChange:`callback`,filter:sS([`contains`,`startsWith`],`contains`),status:`string`,onLoadMore:`callback`,announcement:`value`,placeholder:`string`,itemToValue:`value`,itemToLabel:`value`,isItemEqualToValue:`value`,onHighlight:`callback`,loop:`boolean`,virtualFocus:`boolean`,modal:Ep,presentation:`string`,disabled:`boolean`,readOnly:`boolean`,required:`boolean`,name:`string`,form:`string`,autoComplete:`string`,controller:`value`,dismissible:`boolean`,onDismissAttempt:`callback`},state:function(e){return{...xC(e),labeled:null,autoComplete:e.autoComplete,placeholder:e.placeholder,searchable:!1,virtualFocus:!!e.virtualFocus}},live:[`highlighted`,`labels`],controlled:[`open`,`value`,`query`],sync:function(e){return{...SC(e),virtualFocus:!!e.virtualFocus,autoComplete:e.autoComplete,placeholder:e.placeholder}},api:ek,slots:e=>dk(e),agent:{actions:[`setOpen`,`setValue`,`clear`,`setQuery`],closed:!0}}),_X=`ui-select`,vX=new WeakMap,yX=new WeakSet,bX=new WeakMap;function xX(e,t){let n=bX.get(e),r=e.items??CX(e);n&&r&&fz(n,`ui-select`,t.internal.listbox.visibleData()?.list??r,ez(e),t.internal.keyOf)}var SX=new WeakMap;function CX(e){return SX.has(e)||SX.set(e,wX(e)),SX.get(e)}function wX(e){let t;for(let n=e.firstElementChild;n;n=n.nextElementSibling)(n.localName===`option`||n.localName===`optgroup`)&&(t??=[]).push(n);if(!t)return;let n=e=>({value:e.value,label:e.label||e.textContent?.trim()||e.value,disabled:e.disabled||void 0});return t.map(e=>(e.hidden=!0,e instanceof HTMLOptGroupElement?{type:`group`,label:e.label,items:Array.from(e.querySelectorAll(`option`)).map(n)}:n(e)))}$(gX,{root:{tag:_X,defaults:{loop:!0,dismissible:!0},formAssociated:!0,display:`contents`,kinds:hL,properties:[`filter`],options:e=>{let t=e,n=e.hasAttribute(`multiple`)&&e.getAttribute(`multiple`)!==`false`,r=e.getAttribute(`default-value`)??e.getAttribute(`value`),i=t.items??CX(e),a=e=>sz(e,i,t.itemToValue);return{items:i,...(typeof t.filter==`function`||t.filter===!1)&&{filter:t.filter},itemToValue:t.itemToValue,itemToLabel:t.itemToLabel,isItemEqualToValue:t.isItemEqualToValue,container:void 0,...r!==null&&{defaultValue:n?a(rz(r)):a([r])[0]}}},state:{value:{get:e=>e.getValue(),set:(e,t)=>{if(typeof t!=`string`)return e.setValue(t);let n=(e.internal.options().multiple?rz(t):[t]).map(t=>e.internal.listbox.valueOf(t)??t);e.setValue(e.internal.options().multiple?n:n[0]??null)}},query:{get:e=>e.getQuery(),set:(e,t)=>e.setQuery(t??``)},..._L},api:[`isOpen`,`setOpen`,`open`,`close`,`toggle`,`getValue`,`setValue`,`clear`,`getQuery`,`setQuery`,`focus`],portal:pL(`ui-select-viewport`),render(e,t){let n=e,r=n.items??CX(e),i=vX.get(e);if(!r){i?.remove(),vX.delete(e);return}let{api:a,subscribe:o}=t,s=a.internal.keyOf,c=ez(e);if(cz(e,r,a),i){i.replaceChildren(...oz(`ui-select`,r,s,c));return}let l=e.querySelector(`:scope > ui-select-content`);if(l&&!bX.has(e)&&bX.set(e,l.querySelector(`ui-select-list`)),bX.has(e))return xX(n,a),o(()=>xX(n,a));let u=tz(c,`ui-select-content`,!1);u.append(...oz(`ui-select`,r,s,c)),vX.set(e,u),e.append(u)}},label:{tag:`ui-select-label`,display:`block`},trigger:{tag:`ui-select-trigger`,display:`contents`,target:CN,render(e){let t=CN(e);t&&!t.childNodes.length&&t.append(document.createElement(`ui-select-value`))}},value:{tag:`ui-select-value`,rebind:[`placeholder`,`maxLabels`,`getMoreLabel`],render(e){!e.childNodes.length&&!e.hasAttribute(`as-child`)&&yX.add(e)},context:e=>({text:yX.has(e)}),kinds:{text:null}},clear:{tag:`ui-select-clear`,display:`contents`,target:CN,feature:vk},content:{tag:`ui-select-content`,kinds:hL},list:{tag:`ui-select-list`,display:`block`,feature:pk},input:{tag:`ui-select-input`,display:`contents`,target:wN(`input`),feature:pk},empty:{tag:`ui-select-empty`,feature:gk,...az},status:{tag:`ui-select-status`,display:`block`,feature:_k},"item-text":{tag:`ui-select-item-text`,feature:mk,...iz},"select-all":{tag:`ui-select-select-all`,display:`block`,feature:bk,context:e=>{let t=e.closest(`ui-select-group`);return{id:lS(t?xN(t):void 0)}}},item:{tag:`ui-select-item`,display:`block`,properties:[`value`]},"item-indicator":{tag:`ui-select-item-indicator`,feature:hk},"item-icon":{tag:`ui-select-item-icon`,feature:xk},"value-icon":{tag:`ui-select-value-icon`,feature:xk},group:{tag:`ui-select-group`,display:`block`},"group-label":{tag:`ui-select-group-label`,display:`block`},separator:{tag:`ui-select-separator`,display:`block`},arrow:{tag:`ui-select-arrow`,display:`block`,feature:yk},"scroll-up-arrow":{tag:`ui-select-scroll-up-arrow`,display:`block`},"scroll-down-arrow":{tag:`ui-select-scroll-down-arrow`,display:`block`}});function TX(e){return{orientation:e.orientation===`vertical`?`vertical`:`horizontal`,decorative:!!e.decorative}}$(Z({name:`separator`,options:{orientation:`string`,decorative:`boolean`},state:TX,sync:TX,api:()=>({}),slots:e=>({root:e({role:e=>e.decorative?`none`:`separator`,roles:[`none`,`separator`],state:e=>({orientation:e.orientation}),attrs:e=>({"aria-orientation":e.decorative?void 0:e.orientation,"data-orientation":e.orientation})})}),agent:{shown:()=>!1}}),{root:{tag:`ui-separator`,display:`block`}});function EX(e,t,n){return eZ(t>0?e[t-1]:void 0,e[t+1],n)}function eZ(e,t,n){let r=n.minStepsBetweenThumbs*n.step,i=pM(n),a=sM(e===void 0?n.min:e+r,n.min,i);return{lower:a,upper:sM(t===void 0?i:t-r,a,i)}}function tZ(e,t,n,r){let{lower:i,upper:a}=EX(e,t,r),o=sM(hM(n,r),i,a);if(o===e[t])return e;let s=e.slice();return s[t]=o,s}function nZ(e,t){return e.map(e=>sM(e,t.min,t.max)).sort((e,t)=>e-t)}function rZ(e,{shiftKey:t=!1,rtl:n=!1,orientation:r=`horizontal`}={},i,a,o){let s=gW({key:e,shiftKey:t},{orientation:r,dir:n?`rtl`:`ltr`});return s?`bound`in s?s.bound===`min`?a.lower:a.upper:_M(i,s,o):null}function iZ(e,t){let n=0;for(let r=1;r<e.length;r++)Math.abs(e[r]-t)<Math.abs(e[n]-t)&&(n=r);let r=aZ(e,n);return r.length===1?{index:n,stack:r}:t<e[n]?{index:r[0],stack:r}:t>e[n]?{index:r[r.length-1],stack:r}:{index:null,stack:r}}function aZ(e,t){let n=[];for(let r=0;r<e.length;r++)e[r]===e[t]&&n.push(r);return n}function oZ(e,t){return t<0?e[0]:e[e.length-1]}function sZ(e,t){return t.max>t.min?cZ((sM(e,t.min,t.max)-t.min)/(t.max-t.min)*100):0}function cZ(e){return Math.round(e*1e4)/1e4}function lZ(e,t,{rtl:n=!1,vertical:r=!1}={}){let i=r?(t.top+t.height-e.y)/t.height:n?(t.left+t.width-e.x)/t.width:(e.x-t.left)/t.width;return Number.isFinite(i)?i:0}function uZ(e,t){return t.min+sM(e,0,1)*(t.max-t.min)}b2(),G(),ts();var dZ={preventScroll:!0,focusVisible:!1},fZ=e=>Q(e)||e.readOnly,pZ=e=>Array.isArray(e)?e:[e];function mZ(e){let t={};return pZ(e).forEach((e,n)=>t[n]=e),t}function hZ(e,t){return Array.isArray(t)?e[t.length]===void 0&&t.every((t,n)=>Object.is(e[n],t)):Object.is(e[0],t)&&e[1]===void 0}var gZ=(e,t)=>Array.isArray(t)?e:e[0];function _Z(e){return{min:e.min,max:e.max,step:e.step,largeStep:e.largeStep,minStepsBetweenThumbs:e.minStepsBetweenThumbs}}function vZ(e){return{min:e.min??0,max:e.max??100,step:e.step&&e.step>0?e.step:1}}function yZ(e,t){let n=vZ(t);return Array.isArray(e)?nZ(e,n):sM(e,n.min,n.max)}function bZ(e){let t=vZ(e);return{...t,largeStep:e.largeStep??t.step*10,minStepsBetweenThumbs:e.minStepsBetweenThumbs??0,orientation:Th(e.orientation,`horizontal`),thumbAlignment:e.thumbAlignment===`edge`?`edge`:`center`,disabled:!!e.disabled,readOnly:!!e.readOnly,required:!!e.required,name:e.name,form:e.form,format:e.format,locale:e.locale}}function xZ(e,t){let n=typeof t.format==`function`?t.format:SM(t.format,t.step);return CM(e,m7(t),n)}function SZ(e){return e.join(`/`)}function CZ(e){return Array.isArray(e.value)?SZ(e.value):String(e.value)}var wZ=function(e){let{store:t,options:n,element:r}=e,i=x6(e),a=S6(e),o=f2(e.onDestroy),s,c,l=()=>_Z(t.get()),u=()=>pZ(t.get().value);function d(e,n,i=r(`thumb`)){if(t.get().thumbAlignment!==`edge`||!i)return e;let a=i.getBoundingClientRect(),{left:o,top:s,width:c,height:l}=e;return n?{left:o,width:c,top:s+a.height/2,height:l-a.height}:{top:s,height:l,left:o+a.width/2,width:c-a.width}}let f=()=>{let e=r(`root`);return r5(e)?e:r(`input`)};function p(e,n,r,a,o=!0){if(e===u())return!1;let s=i(`value`,gZ(e,t.get().value),{reason:n,event:r,thumb:a});return s&&(a!==null&&t.set({last:a}),o&&g5(f(),[`input`])),s}function m(e,n,r,i=null,o=!0){let s=t.get().value;mo(e,s)||(a(`value`,s,{reason:n,event:r,thumb:i}),o&&g5(f(),[`change`]))}let h=e=>r(`thumb-input`,String(e));function g(e,r,a){let o=pZ(yZ(e,n())),s=o.reduce((e,t,n)=>tZ(e,n,t,l()),o);return!mo(s,u())&&i(`value`,gZ(s.slice(),t.get().value),{reason:r,event:a,thumb:null})}let _={getValue:()=>t.get().value,setValue:(e,{reason:n=`imperative`,event:r}={})=>!fZ(t.get())&&g(e,n,r),focus:(e=0)=>h(e)?.focus(),internal:{press(e,n){if(!o.accepts(e)||fZ(t.get())||s)return;let i=t.get().orientation===`vertical`,a=e.target.closest(`[data-slot="slider-thumb"]`),c=a&&n.contains(a)?a:void 0,u=c?Number(c.getAttribute(`data-index`)??0):null,f=d((r(`track`)??n).getBoundingClientRect(),i,c),p=H(n),m=(e,t)=>lZ({x:e,y:t},f,{rtl:p,vertical:i}),g=(e,t)=>{let{min:n,max:r}=l();return n+m(e,t)*(r-n)};e.preventDefault();let v=_.internal.begin(uZ(m(e.clientX,e.clientY),l()),u,e);h(v)?.focus(dZ),o.start(n,e,{onMove:e=>_.internal.move(g(e.x,e.y),e.event),onEnd:e=>_.internal.end(e)})},begin(e,n,r){let i=t.get().value,a,o,c=0;n===null?({index:a,stack:o}=iZ(u(),e),a!==null&&p(tZ(u(),a,e,l()),`track-press`,r,a)):(o=aZ(u(),n),a=o.length>1?null:n,c=e-u()[n]);let d=a??o[0];return s={index:a,stack:o,offset:c,start:i,reason:`track-press`,event:r,pointerId:r?.pointerId},t.set({active:d}),d},move(e,n){if(!s)return;let r=e-s.offset;if(s.index===null){let e=Math.sign(r-u()[s.stack[0]]);if(e===0)return;s.index=oZ(s.stack,e),h(s.index)?.focus(dZ),t.set({active:s.index})}p(tZ(u(),s.index,r,l()),`drag`,n,s.index)&&(s.reason=`drag`,s.event=n)},end(e){let n=s;s=void 0,t.set({active:null}),n&&m(n.start,n.reason,e,n.index)},adjust(e,n,r){if(t.get().readOnly)return;let i=t.get().value;p(tZ(u(),e,n,l()),`accessibility-adjust`,r,e,!1),m(i,`accessibility-adjust`,r,e,!1)},keydown(e,n,r){let i=t.get();if(Q(i))return;if(e.key===`Escape`&&s){e.preventDefault(),e.stopPropagation();let n=s;s=void 0,o.cancel(),h2(r.ownerDocument,!0,n.pointerId),t.set({active:null}),p(pZ(n.start),n.reason,n.event,n.index);return}let a=u()[n]??i.min,d=rZ(e.key,{shiftKey:e.shiftKey,rtl:H(r),orientation:i.orientation},a,EX(u(),n,l()),l());d!==null&&(e.preventDefault(),i.readOnly||(c??={start:i.value,thumb:n},c.event=e,p(tZ(u(),n,d,l()),`step-key`,e,n)))},commitKeys(e){if(!c)return;let{start:t,thumb:n,event:r}=c;c=void 0,m(t,`step-key`,e??r,n)},reset(){xx(n().value,n().defaultValue)||i(`value`,t.get().initial,{reason:`reset`,thumb:null})},restore(e){let n=mN(e);n&&g(gZ(n,t.get().value),`restore`)},setFormDisabled(e){t.set({formDisabled:e})},submitted:()=>t.get().name===void 0?null:CZ(t.get()),syncInput(e,n){let{lower:r,upper:i}=EX(u(),n,l()),a=String(r),o=String(i),s=String(u()[n]??t.get().min);e.min!==a&&(e.min=a),e.max!==o&&(e.max=o),e.value!==s&&(e.value=s)}}};A(e,[`value`],(e,t,n)=>{let{min:r,max:i}=vZ(n);if(n.value!==void 0||!(r<=i))return;let a=yZ(t.value,n);if(!mo(a,t.value))return{value:a}});let v={value:t.get().value,thumbValues:t.get().thumbValues};return j(e,[`thumbValues`],({value:e})=>{if(!hZ(wo(t).thumbValues,e))return mo(e,v.value)||(v={value:e,thumbValues:mZ(e)}),{thumbValues:v.thumbValues}}),t.subscribe(()=>{s&&fZ(t.get())&&(o.cancel(),_.internal.end())}),_},TZ=`@layer ui-sdk{:where([data-slot="slider-thumb"]:dir(rtl)){--slider-thumb-sign:1}}`,EZ=oW({position:`absolute`,inset:0,width:`100%`,height:`100%`,margin:0,padding:0,border:0,opacity:0,overflow:`hidden`,"clip-path":`inset(50%)`,"white-space":`nowrap`});`${EZ}`,or(),gs(),nu();function eQ(e){let t=e===null?null:mN(e);if(t)return t.length===1?t[0]:t}function tQ(e){return{value:e.value,...nQ(e)}}function nQ(e){return{disabled:Q(e),readOnly:e.readOnly,required:e.required,dragging:e.active!==null,orientation:e.orientation}}var rQ=(e,t)=>e.thumbValues[t]??e.min;function iQ(e){return{"data-orientation":e.orientation,"data-disabled":Q(e)?``:void 0,"data-readonly":e.readOnly?``:void 0,"data-required":e.required?``:void 0,"data-dragging":e.active===null?void 0:``}}var aQ=e=>({"inset-inline-start":`${e}%`,top:`50%`,translate:`calc(${e}% * var(--slider-thumb-sign, -1)) -50%`});function oQ(e){yn(e,`ui-sdk-slider`,TZ)}function sQ(e,t){let n=()=>t.get().thumbAlignment===`edge`&&(oQ(e),!0);if(n())return()=>{};let r=t.subscribe(()=>n()&&r());return r}function cQ(e,t,n){n||=0;let r=e.orientation===`vertical`,i=e.thumbAlignment===`edge`;return oW({position:`absolute`,...r?{bottom:`${n}%`,left:`50%`,translate:`-50% ${i?n:50}%`}:i?aQ(n):{"inset-inline":`calc(${n}% - 50%) calc(50% - ${n}%)`,"margin-inline":`auto`,"justify-self":`center`,top:`50%`,translate:`0 -50%`},"z-index":e.active===t?2:e.last===t?1:void 0,"--slider-thumb-position":`${n}%`})}function lQ(e){let t=_Z(e),n=pZ(e.value),r=n.length>1?sZ(n[0],t):0,i=sZ(n[n.length-1],t),a=Math.round((i-r)*1e4)/1e4,o=e.orientation===`vertical`;return oW({position:`absolute`,[o?`bottom`:`inset-inline-start`]:`${r}%`,[o?`height`:`width`]:`${a}%`,...o?{left:0,right:0}:{top:0,bottom:0},"--slider-indicator-start":`${r}%`,"--slider-indicator-size":`${a}%`})}var uQ=(e,t,n)=>n===0&&e.thumbInputId||`${t}-thumb-${n}`,dQ=Z({name:`slider`,options:{value:eQ,defaultValue:eQ,onValueChange:`callback`,onValueCommit:`callback`,min:`number`,max:`number`,step:`number`,largeStep:`number`,minStepsBetweenThumbs:`number`,orientation:`string`,thumbAlignment:`string`,disabled:`boolean`,readOnly:`boolean`,required:`boolean`,name:`string`,form:`string`,format:`value`,locale:`string`,controller:`value`,thumbInputId:`string`},state:e=>{let t=yZ(e.value??e.defaultValue??e.min??0,e);return{...bZ(e),value:t,initial:yZ(e.defaultValue??t,e),formDisabled:!1,pageLocale:null,active:null,last:null,thumbValues:mZ(t),thumbInputId:e.thumbInputId??null}},sync:e=>({...bZ(e),...e.defaultValue===void 0?{}:{initial:yZ(e.defaultValue,e)},...e.value===void 0?{}:{value:yZ(e.value,e)},...e.thumbInputId===void 0?{}:{thumbInputId:e.thumbInputId}}),commits:[`value`],api:wZ,slots:e=>({root:e({role:`group`,state:tQ,attrs:(e,{id:t})=>({id:e.thumbInputId&&pZ(e.value).length>1?`${t}-group`:void 0,...iQ(e)}),bind:(e,{api:t,store:n})=>{p7(e,e=>n.set({pageLocale:e}));let r=sQ(e.ownerDocument,n),i=e7(e,{value:t.internal.submitted,state:()=>CZ(n.get()),restore:t.internal.restore,valueMissing:()=>!1,message:()=>``,anchor:()=>e.querySelector(`[data-slot="slider-thumb-input"]`)??e,focus:()=>t.focus(),reset:t.internal.reset,disabled:t.internal.setFormDisabled,subscribe:n.subscribe});return()=>{r(),i()}}}),control:e({state:tQ,attrs:e=>({...iQ(e),style:`touch-action:none`}),on:{pointerdown:(e,{api:t,el:n})=>n&&t.internal.press(e,n),click:()=>{}}}),track:e({state:tQ,attrs:e=>({...iQ(e),style:`position:relative`})}),indicator:e({state:tQ,attrs:e=>({...iQ(e),style:lQ(e)})}),thumb:e({props:{index:`number`},selects:X({value:[],thumbValues:({props:e})=>[String(e.index??0)],last:({props:e})=>[e.index??0]}),state:(e,{props:t})=>{let n=t.index??0,r=rQ(e,n);return{...nQ(e),index:n,thumbValue:r,percent:sZ(r,_Z(e))}},attrs:(e,{props:t})=>{let n=t.index??0,r=sZ(rQ(e,n),_Z(e));return{...iQ(e),"data-index":String(n),"data-dragging":e.active===n?``:void 0,style:cQ(e,n,r)}}}),"thumb-input":e({role:`slider`,focus:`native`,keys:[`ArrowUp`,`ArrowDown`,`ArrowLeft`,`ArrowRight`,`shift+ArrowUp`,`shift+ArrowDown`,`shift+ArrowLeft`,`shift+ArrowRight`,`PageUp`,`PageDown`,`Home`,`End`],props:{index:{kind:`number`,from:`thumb`}},selects:X({value:[],thumbValues:({props:e})=>{let t=e.index??0;return[String(t-1),String(t),String(t+1)]},active:[],last:[]}),attrs:(e,{id:t,props:n})=>{let r=n.index??0,i=rQ(e,r),{lower:a,upper:o}=eZ(e.thumbValues[r-1],e.thumbValues[r+1],_Z(e));return{type:`range`,id:uQ(e,t,r),min:String(a),max:String(o),step:String(e.step),value:String(i),"aria-valuenow":void 0,"aria-valuetext":xZ(i,e),"aria-orientation":e.orientation,disabled:Q(e)?``:void 0,"aria-readonly":e.readOnly?`true`:void 0,"data-disabled":Q(e)?``:void 0,"data-readonly":e.readOnly?``:void 0,style:EZ}},on:{keydown:(e,{api:t,el:n,props:r})=>n&&t.internal.keydown(e,r.index??0,n),keyup:(e,{api:t})=>t.internal.commitKeys(e),focusout:(e,{api:t})=>t.internal.commitKeys(),input:(e,{api:t,el:n,props:r})=>{let i=n;t.internal.adjust(r.index??0,i.valueAsNumber,e),t.internal.syncInput(i,r.index??0)}},bind:(e,t)=>{let{api:n,props:r}=t,i=e,a=r.index??0,o=()=>n.internal.syncInput(i,a);o();let s=[nc(t,o)];return()=>s.forEach(e=>e())}}),value:e({role:`status`,state:e=>({...tQ(e),text:pZ(e.value).map(t=>xZ(t,e)).join(` – `)}),attrs:(e,{id:t})=>({for:pZ(e.value).map((n,r)=>uQ(e,t,r)).join(` `),"aria-live":`off`,...iQ(e)})}),input:e({attrs:e=>({type:`hidden`,name:e.name,value:CZ(e),form:e.form,disabled:e.disabled?``:void 0}),bind:(e,{api:t,store:n})=>E5(e,{value:()=>CZ(n.get()),subscribe:n.subscribe,focus:()=>t.focus(),reset:t.internal.reset,disabled:t.internal.setFormDisabled})})}),agent:{actions:[`setValue`]}});function fQ(e,t,n){let r=r=>{for(let i of n){let n=e.getAttribute(i);n!==null&&(r&&t.hasAttribute(i)||t.setAttribute(i,n),e.removeAttribute(i))}};r(!0),new MutationObserver(()=>r(!1)).observe(e,{attributeFilter:[...n]})}nu();var pQ=`ui-slider`;function mQ(e){let t=e.closest(`ui-slider-thumb`);if(!t)return{};let n=t.getAttribute(`index`),r=t.closest(pQ),i=r?Array.from(r.querySelectorAll(`ui-slider-thumb`)):[t],a=n===null?Math.max(0,i.indexOf(t)):Number(n);return{index:a,id:String(a)}}var hQ=[`aria-label`,`aria-labelledby`,`aria-describedby`];$(dQ,{root:{tag:pQ,display:`block`,formAssociated:!0,kinds:{thumbInputId:null},state:{value:{get:e=>e.getValue(),set:(e,t)=>e.setValue(t)}},api:[`getValue`,`setValue`,`focus`],render(e,t){return nK(e,t,`ui-slider-value`,e=>e.closest(`ui-slider-thumb`)?String(Cs(t.part(`thumb-input`,mQ(e)))[`aria-valuetext`]):Ts(t.part(`value`,{})).text)}},control:{tag:`ui-slider-control`,display:`block`},track:{tag:`ui-slider-track`,display:`block`},indicator:{tag:`ui-slider-indicator`,display:`block`},thumb:{tag:`ui-slider-thumb`,display:`block`,context:mQ,render(e){if(e.querySelector(`:scope > ui-slider-thumb-input`))return;let t=document.createElement(`ui-slider-thumb-input`),n=document.createElement(`input`);fQ(e,n,hQ),t.append(n),e.append(t)}},"thumb-input":{tag:`ui-slider-thumb-input`,display:`contents`,context:mQ,target:e=>e.querySelector(`input`)},value:{tag:`ui-slider-value`,display:`block`}}),$(gR,{root:{tag:`ui-switch`,formAssociated:!0,state:{checked:{get:e=>e.getChecked(),set:(e,t)=>e.internal.write(!!t)}},api:_R},thumb:{tag:`ui-switch-thumb`,display:`block`}}),G(),hf(),Ea(),gs(),nu();var gQ=function(e){let{id:t,store:n,options:r,element:i,props:a}=e,s=x6(e),c=new Set,l=!1,u=!1,d=r().defaultValue??null,f=null,p=null,m=new Set,h=()=>n.get().orientation,g=()=>r().value!==void 0,_=e=>!e.props?.disabled,v=ug(e,{slot:`tab`,key:`stop`,orientation:h,loop:()=>r().loop??!0,remember:!1,disabled:e=>!_(e),preferred:e=>n.get().value===e.key,claims:(e,t)=>e.value===null?_(t):e.value===t.key,move:(e,{from:t,items:n,rtl:i})=>{let a=Eh(e.key,h(),i);if(a===void 0)return;let o=n.filter(e=>e===t||_Q(e.el));return o[rg(o.indexOf(t),a,o.length,r().loop??!0)]?.key},onItemsChange:function(){let e=b();if(e.length){let r=!u;u=!0;let i=t=>e.some(e=>e.key===t),{value:a}=n.get();if(g()&&(d=null),d!==null&&i(d)){let e=a;a=d,d=f=null,e!==a&&n.set({value:a})}let c=d!==null&&a===d&&!!e[0].el.ownerDocument.getElementById(`${t}-tab-${o(d)}`);if(!g()&&!i(a)&&!c){let t=e.find(_);t&&r?(f=d===null?null:t.key,n.set({value:t.key})):t&&s(`value`,t.key,{reason:`item-removed`})}}for(let e of m)e()}}),y,b=v.items;function x(e,t=i(`list`)){let n=e===null?void 0:i(`tab`,e);if(!t||!n)return;let r=getComputedStyle(t),a=e=>e!==`visible`&&e!==`clip`;if(!(a(r.overflowX)||a(r.overflowY))||t.scrollWidth<=t.clientWidth&&t.scrollHeight<=t.clientHeight)return;let o=tA(n,t),s=e=>parseFloat(r.getPropertyValue(`scroll-padding-${e}`))||0,c=H(t),l=ag(c?-t.scrollLeft:t.scrollLeft,t.clientWidth,c?t.clientWidth-o.left-o.width:o.left,o.width,s(c?`right`:`left`),s(c?`left`:`right`));t.scrollLeft=c?-l:l,t.scrollTop=ag(t.scrollTop,t.clientHeight,o.top,o.height,s(`top`),s(`bottom`))}let S;function C(e,t){let n=e.value,r=e=>e===null?void 0:i(`tab`,e)?.getBoundingClientRect(),a=r(n);return S=t!==null&&a&&!i(`tab`,t)?{value:t,from:a}:void 0,{direction:sA(a,r(t),e.orientation),exiting:[...e.exiting.filter(e=>e!==t),...n!==null&&c.has(n)&&!e.exiting.includes(n)?[n]:[]]}}A(e,[`direction`,`exiting`,`kept`,`stop`],(e,t)=>{if(!(`value`in e)||e.value===t.value)return;let n=e.value??null,r=v.stopFor(e=>e.key===n),i=n===p?null:t.value;return p=n===p?p:null,{...C(t,n),...r!==void 0&&{stop:r},...i!==null&&t.kept.includes(i)&&{kept:t.kept.filter(e=>e!==i)}}});let w=n.get().value;n.subscribe(()=>{let e=n.get();if(e.value===w)return;let t=w;w=e.value,e.value!==f&&(d=null),l=!0,n.set(C({...e,value:t},e.value)),v.check(),x(e.value)});let T=e=>{let{kept:t}=n.get();t.includes(e)&&n.set({kept:t.filter(t=>t!==e)})};function E(e,{reason:t=`imperative`,event:r}={}){if(e!==null&&a(`tab`,e)?.disabled)return!1;let{value:i,kept:o}=n.get(),c=i!==null&&i!==e,l=Ta(),u=p,d=c&&l&&i!==u&&!o.includes(i);return d&&n.set({kept:[...o,i]}),p=l?e:null,s(`value`,e,{reason:t,event:r})?(c&&!l&&T(i),!0):(p=u,d&&T(i),!1)}return{getValue:()=>n.get().value,setValue:E,select:E,focus:()=>v.focus(),internal:{id:t,options:r,orientation:h,shows:function(e,t){if(u||e.value!==null||g())return e.value===t;let n=a(`tab`,t);return!!n&&v.tabIndex(e,{key:t,props:n})===`0`},isChanged:()=>l,listElement:()=>i(`list`),tabElement:e=>i(`tab`,e),onTabsChange(e){return m.add(e),()=>m.delete(e)},roving:v,registerPanel(e){return c.add(e),n.set({panels:[...c]}),()=>{c.delete(e);let{exiting:t}=n.get();n.set({panels:[...c],exiting:t.filter(t=>t!==e)})}},arrived:function(e,t){if(S?.value!==e||n.get().value!==e)return;let{from:r}=S;S=void 0;let i=t.getBoundingClientRect();n.set({direction:sA(r,i,n.get().orientation)}),x(e)},revealSelected(e){x(n.get().value,e)},setElement(e,t){let r=e8(t),{elements:i}=n.get();(i[e]??`button`)!==r&&n.set({elements:{...i,[e]:r}})},finishExit(e){n.set({exiting:n.get().exiting.filter(t=>t!==e)})},pressDetails:e=>y?{reason:`list-navigation`,event:y}:{reason:`item-press`,event:e},onKeyDown(e){if(e.defaultPrevented||e.altKey||e.ctrlKey||e.metaKey||e.shiftKey)return;let t=b().find(t=>t.el===e.target);if(!t)return;let n=t.el;if(e.key===`Enter`||e.key===` `){if(n.tagName===`BUTTON`||e.key===`Enter`&&n.matches(`a[href]`))return;e.preventDefault(),n.matches(`a[href]`)?n.click():_(t)&&E(t.key,{reason:`item-press`,event:e});return}let i=v.keydown(e,n),a=i&&i.key!==i.from?b().find(e=>e.key===i.key):void 0;if(a&&r().activation!==`manual`&&_(a)){if(a.el.matches(`a[href]`)){y=e;try{a.el.click()}finally{y=void 0}}else E(a.key,{reason:`list-navigation`,event:e})}}}}},_Q=e=>!e.closest(`[inert]`)&&(e.checkVisibility?.({visibilityProperty:!0})??!e.closest(`[hidden]`)),vQ=(e,t)=>t.hiddenUntilFound??e.hiddenUntilFound;$(Z({name:`tabs`,options:{value:`string`,defaultValue:`string`,onValueChange:`callback`,orientation:`string`,activation:`string`,loop:`boolean`,hiddenUntilFound:`boolean`,controller:`value`},state:e=>({value:e.defaultValue??null,orientation:Th(e.orientation,`horizontal`),hiddenUntilFound:e.hiddenUntilFound??!1,direction:`none`,exiting:[],kept:[],stop:null,panels:[],elements:{}}),live:[`panels`],sync:e=>({orientation:Th(e.orientation,`horizontal`),hiddenUntilFound:e.hiddenUntilFound??!1,...e.value===void 0?{}:{value:e.value}}),api:gQ,slots:e=>({root:e({state:(e,{api:t})=>({value:e.value,orientation:t.internal.orientation(),direction:e.direction}),attrs:(e,{api:t})=>({"data-orientation":t.internal.orientation(),"data-activation-direction":e.direction})}),list:e({role:`tablist`,keys:e=>[...e.orientation===`vertical`?[`ArrowUp`,`ArrowDown`]:[`ArrowLeft`,`ArrowRight`],`Home`,`End`,`Enter`,` `],state:(e,{api:t})=>({orientation:t.internal.orientation()}),attrs:(e,{api:t})=>({"aria-orientation":t.internal.orientation()===`vertical`?`vertical`:void 0,"data-orientation":t.internal.orientation(),"data-activation-direction":e.direction}),on:{keydown:(e,{api:t})=>t.internal.onKeyDown(e)},bind(e,t){t.api.internal.revealSelected(e)}}),tab:e({role:`tab`,focus:`roving`,props:{value:`string`,disabled:`boolean`},selects:X({value:({key:e})=>[e,null],stop:({key:e})=>[e,null],exiting:[],kept:[],panels:({key:e})=>[e],elements:({key:e})=>[e]}),state:(e,{key:t,props:n,api:r})=>({selected:r.internal.shows(e,t),disabled:!!n.disabled}),attrs:(e,t)=>{let{id:n,key:r,props:i,api:a}=t,s=a.internal.shows(e,r);return{id:`${n}-tab-${o(r)}`,type:(e.elements[r]??`button`)===`button`?`button`:void 0,tabindex:a.internal.roving.tabIndex(e,t),"aria-selected":String(s),"aria-disabled":i.disabled?`true`:void 0,"data-selected":s?``:void 0,"data-disabled":i.disabled?``:void 0,"data-orientation":a.internal.orientation(),"data-activation-direction":e.direction}},live:bT((e,{id:t,key:n})=>({"aria-controls":e.panels.includes(n)?`${t}-panel-${o(n)}`:void 0})),press({api:e,el:t,key:n,props:r},i){r.disabled?i?.preventDefault():i8(i,t)||(t&&document.activeElement!==t&&t.focus({preventScroll:!0}),e.select(n,e.internal.pressDetails(i)))},bind(e,t){return t.api.internal.setElement(t.key,e),t.api.internal.arrived(t.key,e),t.api.getValue()===t.key&&t.api.internal.revealSelected(),t.api.internal.roving.bind(e,t)}}),panel:e({role:`tabpanel`,props:{value:`string`,keepMounted:`boolean`,hiddenUntilFound:`boolean`},selects:X({value:({key:e})=>[e,null],stop:[],exiting:({key:e})=>[e],kept:({key:e})=>[e],panels:[],elements:[]}),present:(e,{key:t,props:n,api:r})=>!!n.keepMounted||vQ(e,n)||r.internal.shows(e,t)||e.exiting.includes(t)||e.kept.includes(t),state:(e,{key:t,api:n})=>({selected:n.internal.shows(e,t)}),attrs:(e,{id:t,key:n,props:r,api:i})=>({id:`${t}-panel-${o(n)}`,"aria-labelledby":`${t}-tab-${o(n)}`,...vR(i.internal.shows(e,n)||e.exiting.includes(n),vQ(e,r)),"data-selected":i.internal.shows(e,n)?``:void 0,"data-orientation":i.internal.orientation(),"data-activation-direction":e.direction,...mf(e.exiting.includes(n))}),bind(e,t){let{api:n,key:r,store:i}=t,a=[n.internal.registerPanel(r)],o=yR(e,{shown:()=>n.internal.shows(i.get(),r)||i.get().exiting.includes(r),findable:()=>vQ(i.get(),t.props),reveal:e=>n.select(r,{reason:`find-in-page`,event:e})});a.push(o,nc(t,o.check),uc(t,o.check));let s=cd(e,()=>!0);a.push(s.stop);let c,l=n.internal.shows(i.get(),r);return l&&n.internal.isChanged()&&(c=vd(e)),a.push(nc(t,()=>{let{exiting:t}=i.get();n.internal.shows(i.get(),r)!==l&&(l=!l,c?.(),c=void 0,e.toggleAttribute(`data-selected`,l),l?c=dd(e):t.includes(r)&&(c=Td(e,()=>{c=void 0,n.internal.finishExit(r)})))})),a.push(()=>c?.()),()=>a.forEach(e=>e())}})}),agent:{actions:[`setValue`],closed:!0,reveals:!0}}),{root:{tag:`ui-tabs`,display:`block`,defaults:{loop:!0},state:{value:{get:e=>e.getValue(),set:(e,t)=>e.setValue(t)}},api:[`getValue`,`setValue`,`select`,`focus`]},list:{tag:`ui-tabs-list`,display:`block`},tab:{tag:`ui-tabs-tab`,display:`contents`,target:CN,render:e=>e.setAttribute(`role`,`none`)},"tab-icon":{tag:`ui-tabs-tab-icon`,feature:dA},indicator:{tag:`ui-tabs-indicator`,display:`block`,feature:fA},panel:{tag:`ui-tabs-panel`,display:`block`}}),bH();var yQ=Z({name:`toast`,options:{toaster:`value`,side:`string`,align:`string`,maxVisible:`number`,expanded:`boolean`,shortcut:function(e){if(e!==null)return e===`none`||e===``?null:e},pauseOnHover:`boolean`,pauseOnWindowBlur:`boolean`,pendingAnnouncement:`string`,placed:`boolean`,label:`string`},state:_j,sync:vj,controlled:[],api:e=>yj(e),slots:e=>bj(e),agent:{actions:[`pause`],shown:e=>mj(e.items)}}),bQ=new WeakMap,xQ=new WeakMap,SQ=new WeakSet,CQ=new WeakMap,wQ=new WeakMap,TQ=e=>document.createElement(e);function EQ(e){let t=TQ(e),n=TQ(`button`);return n.setAttribute(`type`,`button`),t.append(n),t}function e$(){let e=TQ(`ui-toast`),t=TQ(`div`);t.append(TQ(`ui-toast-title`),TQ(`ui-toast-description`)),e.append(t);let n=EQ(`ui-toast-close`);return SQ.add(n),e.append(EQ(`ui-toast-action`),n),e}function t$(e){let t=e.content.cloneNode(!0).querySelector(`ui-toast`);for(let e of t.querySelectorAll(`ui-toast-close`)){let t=CN(e)??e;!t.childNodes.length&&![`aria-label`,`aria-labelledby`,`title`].some(e=>t.hasAttribute(e))&&SQ.add(e)}return t}var n$=e=>(t,n)=>{let r=e.closest(`ui-toast`);return r?CQ.get(r)?.cancel?.onCancel?.(t,n):void 0};function r$(e,t){CQ.set(e,t);let n=[[`ui-toast-title`,t.title],[`ui-toast-description`,t.description],[`ui-toast-action`,t.action?.label],[`ui-toast-close`,t.cancel?.label]];for(let[t,r]of n)for(let n of e.querySelectorAll(t)){if(t===`ui-toast-close`&&!SQ.has(n))continue;let e=t===`ui-toast-action`||t===`ui-toast-close`?CN(n)??n:n;(xQ.has(e)?xQ.get(e)===r:e.childNodes.length)||(n.hidden=r==null,e.replaceChildren(...r==null?[]:[r]),xQ.set(e,r))}}function i$(e,t,n=!1){let r=bQ.get(e);if(!r)return;let i=e.querySelector(`:scope > template`),a=t.get().items,o=new Set(a.map(e=>e.toast.id));for(let[e,t]of r.toasts)o.has(e)||(r.toasts.delete(e),t.remove());let s=null;for(let{toast:o}of a){let a=r.toasts.get(o.id);a||(a=i?t$(i):e$(),a.setAttribute(`toast`,o.id),r.toasts.set(o.id,a)),(n||CQ.get(a)!==o)&&(r$(a,o),e.renderToast?.(o,a)),t.api.internal.label(o.id);let c=s?s.nextElementSibling:r.list.firstElementChild;c!==a&&r.list.insertBefore(a,c),s=a}}function a$(e,t){if(!bQ.has(e)){let t=document.createElement(`ol`);t.setAttribute(`data-slot`,`toast-list`),e.append(t),bQ.set(e,{list:t,toasts:new Map})}return i$(e,t,!0),t.subscribe(()=>i$(e,t))}var o$=dj;$(yQ,{root:{tag:`ui-toast-region`,defaults:{pauseOnHover:!0,pauseOnWindowBlur:!0},self:`region`,display:`block`,kinds:{placed:null,label:null},properties:[`renderToast`],options:e=>(wQ.has(e)||wQ.set(e,e.getAttribute(`aria-label`)??void 0),{placed:!e.hosted,label:wQ.get(e)}),api:[`focus`,`pause`,`resume`],render:(e,t)=>a$(e,t)},toast:{tag:`ui-toast`,slot:`root`,display:`block`,context:e=>({id:e.getAttribute(`toast`)??void 0}),render:e=>e.setAttribute(`role`,`listitem`)},title:{tag:`ui-toast-title`,display:`block`},description:{tag:`ui-toast-description`,display:`block`},progress:{tag:`ui-toast-progress`,display:`block`,feature:xj},action:{tag:`ui-toast-action`,defaults:{dismiss:!0},display:`contents`,target:CN,context:e=>({onAction:e.hasAttribute(`action`)?gN(e):void 0})},close:{tag:`ui-toast-close`,display:`contents`,target:CN,context:e=>({action:SQ.has(e)?n$(e):e.hasAttribute(`action`)?gN(e):void 0})}}),gs(),ts();var s$=e=>!!e.props.disabled?.(),c$=e=>e.props.focusable?.()??!0;function l$(e){let t=!1;return()=>{t||(t=!0,queueMicrotask(()=>{t=!1,e()}))}}var u$={stop:!0};function d$(e,t,n){let r=[vo(e,u$,n),is(e,`stop`,t,n),is(e,`stop`,null,n)];return()=>r.forEach(e=>e())}Ea();var f$=e=>e.disabled||e.formDisabled||e.scopeDisabled;function p$(e,t,n,{multiple:r,order:i}){if(!r)return n?[t]:[];let a=e.filter(e=>e!==t);return ig(n?[...a,t]:a,i)}var m$=Z({name:`toggle`,options:{value:`list`,defaultValue:`list`,onValueChange:`callback`,multiple:`boolean`,deselectable:`boolean`,disabled:`boolean`,orientation:`string`,loop:`boolean`,controller:`value`,toolbar:`value`},state:e=>({value:e.value??e.defaultValue??[],multiple:!!e.multiple,deselectable:e.deselectable??!0,disabled:!!e.disabled,formDisabled:!1,orientation:Th(e.orientation,`horizontal`),stop:null,scopeDisabled:!!e.toolbar?.()?.disabled()}),sync:e=>({multiple:!!e.multiple,deselectable:e.deselectable??!0,disabled:!!e.disabled,orientation:Th(e.orientation,`horizontal`),scopeDisabled:!!e.toolbar?.()?.disabled(),...e.value===void 0?{}:{value:e.value}}),api:function(e){let{store:t,options:n}=e,r=x6(e),i=ma(),a=i.list,o=e=>t.get().value.includes(e),s=ug(e,{slot:`toggle`,key:`stop`,orientation:()=>t.get().orientation,loop:()=>n().loop??!0,disabled:s$,focusable:c$,preferred:e=>!!e.props.preferred?.(),claims:(e,t)=>f$(e)||!s$(t)&&(!e.value.length||!!t.props.preferred?.())}),c={bind:s.bind,claim:e=>s.tabIndex(t.get(),e)===`0`,queueCheck:l$(s.check),keydown(e,t){e.shiftKey||s.keydown(e,t)},stop:()=>t.get().stop,follow:(e,n)=>d$(t,e,n),orientation:()=>t.get().orientation,disabled:()=>f$(t.get())},l=()=>n().toolbar?.()??c,u=t.get();t.subscribe(()=>{let e=t.get();l()!==c&&(e.value!==u.value||f$(e)!==f$(u)||e.scopeDisabled!==u.scopeDisabled)&&l().queueCheck(),u=e});function d(e,n){let{multiple:r,deselectable:a}=t.get();return m.internal.disabled()||i.get(e)?.disabled()||n===o(e)?!1:n||r||a}function f(e,t,{reason:n,event:r}){return!Ta()||e.every(e=>i.get(e)?.hear?.(t(e),{reason:n===`item-press`?`press`:void 0,event:r})??!0)}function p(e,n,i){if(!d(e,n))return!1;let{value:o,multiple:s}=t.get(),c=a().map(e=>e.key);return r(`value`,p$(o,e,n,{multiple:s,order:c}),{reason:i.reason??`imperative`,event:i.event})}let m={getValue:()=>t.get().value,setValue(e,{reason:n=`imperative`,event:i}={}){let o=a().map(e=>e.key),s=t.get().value,c=t.get().multiple?ig([...new Set(e)],o):e.slice(0,1);return f([...c.filter(e=>!s.includes(e)),...s.filter(e=>!c.includes(e))],e=>c.includes(e),{reason:n,event:i})&&r(`value`,c,{reason:n,event:i})},isPressed:o,toggle:(e,t={})=>(o(e)||!a().length||!!i.get(e))&&d(e,!o(e))&&f([e],()=>!o(e),t)&&p(e,!o(e),t),focus(e){e===void 0?l()===c?s.focus():a()[0]?.el.focus():i.get(e)?.el.focus()},internal:{allows:d,press:p,disabled:()=>f$(t.get()),orientation:()=>t.get().orientation,subscribe:t.subscribe,scope:l,inToolbar:()=>l()!==c,elementOf:e=>i.get(e)?.el,items:()=>a().map(e=>({value:e.key,element:e.el,disabled:e.disabled()})),register(e,t,n,r,a){let s=i.add({key:e,el:n,disabled:r,hear:a}),c=l().bind(n,{key:t,props:{disabled:r,preferred:()=>o(e)}});return()=>{s(),c()}}}};return m},slots:e=>({group:e({role:`group`,state:e=>({value:e.value,multiple:e.multiple,disabled:f$(e),orientation:e.orientation}),attrs:e=>({"data-orientation":e.orientation,"data-disabled":f$(e)?``:void 0}),bind:(e,{store:t})=>C5(e,t)})}),agent:{actions:[`setValue`,`toggle`],closed:!0}});Ea(),ts();var h$=e=>e.disabled||e.groupDisabled||e.formDisabled,g$=e=>e.value??e.id,_$=e=>e.group?.()?.internal.scope()??e.toolbar?.();function v$(e,t,n,r){return{roving:!0,focusableWhenDisabled:!0,pressed:r?r.includes(t):e.isPressed(t),groupDisabled:e.internal.disabled()||!!n?.disabled(),orientation:e.internal.orientation()}}function y$(e){return{roving:!0,focusableWhenDisabled:!0,groupDisabled:e.disabled(),orientation:e.orientation()}}function b$(e){if(e!==null)return e===`mixed`?`mixed`:e!==`false`}var x$=Z({name:`toggle`,options:{pressed:b$,defaultPressed:b$,onPressedChange:`callback`,value:`string`,disabled:`boolean`,focusableWhenDisabled:`boolean`,controller:`value`,group:`value`,groupValue:`list`,toolbar:`value`},state:function(e){let t=e.group?.(),n=e.toolbar?.(),r=!!e.disabled,i=_$(e),a={pressed:e.pressed??e.defaultPressed??!1,disabled:r,formDisabled:!1,focusableWhenDisabled:!!e.focusableWhenDisabled,element:`unknown`,roving:!1,groupDisabled:!1,tabStop:!1,orientation:void 0};if(!i)return a;let o=t?v$(t,g$(e),n,e.groupValue):{...a,...y$(n)};return{...a,...o,tabStop:i.claim({key:e.id,props:{disabled:()=>r,preferred:()=>o.pressed===!0}})}},controlled:[`pressed`],sync:e=>{let t=e.group?.();if(t)return{...v$(t,g$(e),e.toolbar?.(),e.groupValue),disabled:!!e.disabled};let n=e.toolbar?.();return n?{...y$(n),disabled:!!e.disabled,...e.pressed===void 0?{}:{pressed:e.pressed}}:{disabled:!!e.disabled,focusableWhenDisabled:!!e.focusableWhenDisabled,...e.pressed===void 0?{}:{pressed:e.pressed}}},api:function(e){let{id:t,store:n,options:r,element:i}=e,a=x6(e),o=()=>r().group?.(),s=()=>_$(r()),c=()=>r().value??t;function l(e,{reason:t=`imperative`,event:n}){let i=ya({reason:t,event:n},y6(t,n));return r().onPressedChange?.(e,i),!i.canceled}function u(e,{reason:t=`imperative`,event:n}={}){let r=o();return r?!r.internal.allows(c(),e)||!l(e,{reason:t,event:n})?!1:r.internal.press(c(),e,{reason:t===`press`?`item-press`:t,event:n}):a(`pressed`,e,{reason:t,event:n})}let d={isPressed:()=>n.get().pressed===!0,setPressed:(e,t)=>!h$(n.get())&&u(e,t),toggle:e=>d.setPressed(n.get().pressed!==!0,e),focus:()=>i(`root`)?.focus(),internal:{write:e=>e===`mixed`?!o()&&(n.set({pressed:e}),!0):u(e),pressed:()=>n.get().pressed,join(e){let i=s();if(!i)return()=>{};let a=o(),u=()=>h$(n.get()),d=()=>{let e=i.stop(),o=r().toolbar?.();bo(n,{...a?v$(a,c(),o):y$(o??i),tabStop:e===null?n.get().tabStop:e===t})},f=a?a.internal.register(c(),t,e,u,l):i.bind(e,{key:t,props:{disabled:u}}),p=[i.follow(t,d)];a?.internal.inToolbar()&&p.push(a.internal.subscribe(d));let m=u(),h=n.subscribe(()=>{u()!==m&&(m=u(),i.queueCheck())});return d(),()=>{f(),p.forEach(e=>e()),h()}},keydown(e,t){s()?.keydown(e,t)}}};return d},slots:e=>({root:e({...t8(e=>e.element),focus:`tab-stop`,state:e=>({pressed:e.pressed===!0,mixed:e.pressed===`mixed`,disabled:h$(e)}),attrs:e=>({...r8(e.element,{type:`button`,disabled:h$(e),focusable:e.focusableWhenDisabled,tabindex:e.roving?e.tabStop?`0`:`-1`:void 0}),"aria-pressed":String(e.pressed),"data-pressed":e.pressed===!0?``:void 0,"data-mixed":e.pressed===`mixed`?``:void 0,"data-disabled":h$(e)?``:void 0,"data-orientation":e.orientation}),press({api:e,el:t,store:n},r){if(h$(n.get()))return r?.preventDefault();n.get().roving&&t&&document.activeElement!==t&&t.focus({preventScroll:!0}),e.toggle({reason:`press`,event:r})},on:{keydown:(e,{api:t,el:n})=>t.internal.keydown(e,n)},bind(e,{api:t,store:n}){n.set({element:e8(e)});let r=[C5(e,n),t.internal.join(e)];return()=>r.forEach(e=>e())}}),icon:e(uw({component:`toggle`,item:`[data-slot="toggle"]`,list:`[data-slot="toggle-group"]`}))}),agent:{actions:[`setPressed`]}});function S$(){$(x$,{root:{tag:`ui-toggle`,target:CN,display:`contents`,kinds:{group:null,groupValue:null,toolbar:null},options:e=>({group:()=>TP(e.parentElement?.closest(`ui-toggle-group`))?.api,toolbar:hX(e)}),state:{pressed:{get:e=>e.internal.pressed(),set:(e,t)=>e.internal.write(t===`mixed`?t:!!t)}},api:[`isPressed`,`setPressed`,`toggle`,`focus`]},icon:`ui-toggle-icon`})}S$(),$(m$,{root:{tag:`ui-toggle-group`,self:`group`,display:`block`,defaults:{deselectable:!0,loop:!0},kinds:{toolbar:null},options:e=>({toolbar:hX(e)}),state:{value:{get:e=>e.getValue(),set:(e,t)=>e.setValue(t??[])}},api:[`getValue`,`setValue`,`isPressed`,`toggle`,`focus`]}}),S$(),G();function C$(e,t){if(!(e instanceof HTMLInputElement||e instanceof HTMLTextAreaElement)||e.selectionStart===null)return;let n=t?e.value.length:0;e.setSelectionRange(n,n)}function w$(e,t){return t instanceof HTMLInputElement||t instanceof HTMLTextAreaElement?ng(e.key,{start:t.selectionStart,end:t.selectionEnd,length:t.value.length,rtl:H(t),usesUpDown:t instanceof HTMLTextAreaElement||t.type===`number`}):!1}G(),nu(),gs();var T$=(e,t)=>e.elements[t]??(e.bound?`button`:`unknown`),E$=e=>e===`horizontal`?`vertical`:`horizontal`,De=e=>e.disabled||e.formDisabled,Oe=(e,t)=>!!(t.disabled||t.groupDisabled||De(e)),ke=(e,t)=>!Oe(e,t)||(t.focusableWhenDisabled??!0),Ae=new Set([`Enter`,` `,`ArrowUp`,`ArrowDown`,`ArrowLeft`,`ArrowRight`]),je=function(e){let{store:t,options:n,props:r}=e,i=()=>t.get().orientation,a=ug(e,{slot:`button`,key:`stop`,orientation:i,loop:()=>n().loop??!0,disabled:s$,focusable:c$}),o=new Map;function s(e,t){if(e.shiftKey||o.get(t)?.(e))return;let n=a.keydown(e,t),r=n&&n.key!==n.from&&a.items().find(e=>e.key===n.key);if(!r)return;let s=Eh(e.key,i(),H(t));C$(r.el,s===`last`||typeof s==`number`&&s>0)}let c=new Map,l=new Map,u=new Map,d={bind(e,t){let n=c.get(e);n&&(n.leave?.(),n.leave=void 0,u.set(n.key,t.key)),l.set(e,t.key);let r=a.bind(e,t);return()=>{r(),l.delete(e);let t=c.get(e);t&&(u.delete(t.key),t.leave??=t.join())}},claim:e=>a.tabIndex(t.get(),e)===`0`,queueCheck:l$(a.check),keydown:s,stop:()=>t.get().stop,follow:(e,n)=>d$(t,e,n),orientation:i,disabled:()=>De(t.get())},f={...d,disabled:()=>!0},p=(e,t)=>r(e,t)??{};return{focus:()=>a.focus(),internal:{orientation:i,scope:d,scopeIn:e=>e?f:d,join:function(e,n,r){let{slot:i,key:f}=e,m=()=>Oe(t.get(),p(i,f)),h=()=>ke(t.get(),p(i,f)),g={key:f,join:()=>a.bind(n,{key:f,props:{disabled:m,focusable:h}}),leave:void 0},_=l.get(n);_===void 0?g.leave=g.join():u.set(f,_),c.set(n,g);let v=[m(),h()],y=uc(e,()=>{(v[0]!==m()||v[1]!==h())&&(v=[m(),h()],d.queueCheck())});r&&o.set(n,r);let b=e=>{if(m()){if(e instanceof KeyboardEvent){if(!Ae.has(e.key))return;s(e,n),r?.(e)||e.preventDefault(),e.stopImmediatePropagation()}else e.type!==`pointerdown`&&e.preventDefault(),e.stopImmediatePropagation()}},x=[`click`,`pointerdown`,`keydown`];for(let e of x)n.addEventListener(e,b,!0);return()=>{y(),g.leave?.(),c.get(n)===g&&(c.delete(n),u.delete(f)),o.get(n)===r&&o.delete(n);for(let e of x)n.removeEventListener(e,b,!0)}},isStop:(e,n)=>a.tabIndex(t.get(),{key:u.get(e)??e,props:{disabled:()=>!n}})===`0`,keydown:e=>s(e,e.target),setElement(e,n){let r=e8(n),{elements:i}=t.get();(i[e]??`button`)!==r&&t.set({elements:{...i,[e]:r}})}}}};function Me(e,t,n,r){let i=Oe(e,n),a=ke(e,n);return{disabled:i,focusable:a,tabindex:a?r.internal.isStop(t,!i)?`0`:`-1`:void 0,data:{"data-disabled":i?``:void 0,"data-orientation":e.orientation}}}var Ne=e=>({orientation:e.orientation===`vertical`?`vertical`:`horizontal`,disabled:!!e.disabled}),Pe=Z({name:`toolbar`,options:{orientation:`string`,loop:`boolean`,disabled:`boolean`,controller:`value`},state:e=>({...Ne(e),formDisabled:!1,stop:null,elements:{},bound:!1}),sync:Ne,api:je,slots:e=>({root:e({role:`toolbar`,keys:e=>[...e.orientation===`vertical`?[`ArrowUp`,`ArrowDown`]:[`ArrowLeft`,`ArrowRight`],`Home`,`End`],state:e=>({orientation:e.orientation,disabled:De(e)}),attrs:e=>({"aria-orientation":e.orientation,"data-orientation":e.orientation,"data-disabled":De(e)?``:void 0}),on:{keydown:(e,{api:t})=>t.internal.keydown(e)},bind:(e,{store:t})=>{let n=[Tb(t,`bound`,{now:!0}),C5(e,t)];return()=>n.forEach(e=>e())}}),button:e({...t8((e,{key:t})=>T$(e,t)),focus:`roving`,press:{none:`The author's click does the work, and Enter and Space on other elements send one.`},props:{id:`id`,disabled:`boolean`,focusableWhenDisabled:`boolean`,groupDisabled:{kind:`boolean`,from:`group.disabled`}},selects:X({stop:({key:e})=>[e,null],elements:({key:e})=>[e]}),state:(e,{props:t})=>({disabled:Oe(e,t),orientation:e.orientation}),attrs:(e,{key:t,props:n,api:r})=>{let i=Me(e,t,n,r);return{...r8(T$(e,t),{type:`button`,disabled:i.disabled,focusable:i.focusable,tabindex:i.tabindex}),...i.data}},bind(e,t){return t.api.internal.setElement(t.key,e),t.api.internal.join(t,e)}}),link:e({props:{id:`id`,groupDisabled:{kind:`boolean`,from:`group.disabled`}},selects:X({stop:({key:e})=>[e,null],elements:[],bound:[]}),state:(e,{props:t})=>({disabled:Oe(e,t),orientation:e.orientation}),attrs:(e,{key:t,props:n,api:r})=>{let i=Me(e,t,n,r);return{tabindex:i.tabindex,"aria-disabled":i.disabled?`true`:void 0,...i.data}},bind:(e,t)=>t.api.internal.join(t,e)}),input:e({props:{id:`id`,disabled:`boolean`,focusableWhenDisabled:`boolean`,groupDisabled:{kind:`boolean`,from:`group.disabled`}},selects:X({stop:({key:e})=>[e,null],elements:[],bound:[]}),state:(e,{props:t})=>({disabled:Oe(e,t),orientation:e.orientation}),attrs:(e,{key:t,props:n,api:r})=>{let i=Me(e,t,n,r),a=i.disabled&&!i.focusable;return{tabindex:i.tabindex,disabled:a?``:void 0,readonly:i.disabled&&!a?``:void 0,"aria-disabled":i.disabled&&!a?`true`:void 0,...i.data}},bind:(e,t)=>t.api.internal.join(t,e,t=>w$(t,e))}),group:e({role:`group`,props:{id:`id`,disabled:`boolean`},state:(e,{props:t})=>({disabled:!!t.disabled||De(e),orientation:e.orientation}),attrs:(e,{props:t})=>({"data-disabled":t.disabled||De(e)?``:void 0,"data-orientation":e.orientation})}),separator:e({role:`separator`,state:e=>({orientation:E$(e.orientation)}),attrs:e=>({"aria-orientation":E$(e.orientation),"data-orientation":E$(e.orientation)})})})}),Fe=e=>e.querySelector(`button, a[href], input, textarea`)??e.firstElementChild;$(Pe,{root:{tag:`ui-toolbar`,display:`block`,defaults:{loop:!0},api:[`focus`]},button:{tag:`ui-toolbar-button`,display:`contents`,target:Fe,defaults:{focusableWhenDisabled:!0}},input:{tag:`ui-toolbar-input`,display:`contents`,target:Fe,defaults:{focusableWhenDisabled:!0}},link:{tag:`ui-toolbar-link`,display:`contents`,target:Fe},group:{tag:`ui-toolbar-group`,display:`block`},separator:{tag:`ui-toolbar-separator`,display:`block`}});var Ie={payload:r1,behavior:`tooltip`,role:`tooltip`,side:`top`,delay:600,closeDelay:0,focusDelay:0,placement:o_,hover:y_,focus:function(e){let{store:t,options:n,preset:i}=e,a,o=()=>clearTimeout(a);return e.onDestroy(o),{clear:o,enter(r,s,c){if(n().disabled||!na())return;let l=()=>{!n().disabled&&!e.triggerDisabled(r)&&h_(e.element(e.triggerSlot,r))&&e.control.show({by:`keyboard`,event:c,reason:`trigger-focus`,trigger:r,payload:s})},u=i.focusDelay??n().delay??i.delay??0;o(),t.get().open?l():u>0?a=setTimeout(l,u):l()},leave(n){if(o(),!t.get().open||e.popup.opener()===`hover`)return;let r=n.relatedTarget;r&&(e.popup.element()?.contains(r)||[...e.parts()].some(t=>t.slot===e.triggerSlot&&t.el?.contains(r)&&!e.triggerDisabled(t.key)))||e.control.hide({reason:`focus-out`,event:n,focus:!1})},keydown(t){let n=e.popup.element();return t.key===`Tab`&&!(n&&Eu(n).length)},triggerAttrs(e,t,n,i,a){let o=e.trigger===null||e.trigger===n;return{...r(e.open&&o),"aria-describedby":a===`tooltip`&&o?`${t}-content`:void 0,"data-disabled":i.disabled?``:void 0}}}},group:function(e){function t(t){C_.open&&C_.open!==e&&m_(C_.open,e,t?.target,{reason:T_(t),event:t})}let n=!1;return e.onDestroy(()=>{C_.open===e&&(C_.open=void 0)}),{delay:e=>w_()?0:e,opening:t,change(r){r?(n=w_(),t(),C_.open=e):C_.open===e&&(C_.open=void 0,C_.closedAt=performance.now())},instant:()=>n,join(){e.store.get().open&&!C_.open&&(C_.open=e)}}},resetStyles:t1};s(),a6();var Le=e=>(e.type??(e.unnamed?`label`:`description`))===`label`;function Re(e,t){let n=e.getAttribute(`aria-labelledby`);return!!e.getAttribute(`aria-label`)?.trim()||!!n&&n!==t||!!e.getAttribute(`title`)?.trim()||!!u9(e).trim()||!!e.querySelector(`img[alt]:not([alt=''])`)}function ze(e,t){let n=``;for(let r of e.childNodes)if(r.nodeType===Node.TEXT_NODE)n+=r.nodeValue;else if(r.nodeType===Node.ELEMENT_NODE&&!(t&&Be(r))){let e=ze(r,t);n+=e.trim()&&dg(r,e)?` ${e} `:e}return n}var Be=e=>e.hasAttribute(`hidden`)||e.getAttribute(`aria-hidden`)===`true`,Ve=e=>e.replace(/\s+/g,` `).trim(),He=e=>Ve(ze(e,!0));function Ue(e){let t=null,n=()=>{let n=e.getAttribute(`aria-label`);if(n!==null&&n!==t)return;let r=e.querySelector(`[hidden], [aria-hidden='true']`)?He(e):null,i=r===null||r===Ve(ze(e,!1))?null:r;i!==t&&(t=i,i===null?e.removeAttribute(`aria-label`):e.setAttribute(`aria-label`,i))};n();let r=new MutationObserver(n);return r.observe(e,{subtree:!0,childList:!0,characterData:!0,attributeFilter:[`aria-hidden`,`hidden`]}),()=>{r.disconnect(),t!==null&&e.getAttribute(`aria-label`)===t&&e.removeAttribute(`aria-label`)}}$(Z({name:`tooltip`,options:{container:`value`,open:`boolean`,defaultOpen:`boolean`,onOpenChange:`callback`,onOpenChangeComplete:`callback`,onPayloadChange:`callback`,delay:`number`,closeDelay:`number`,disabled:`boolean`,toggleable:`boolean`,closeOnPress:`boolean`,type:`string`,shortcut:`string`,controller:`value`},state:e=>({...E6(e),instant:!1,unnamed:!1,type:e.type,shortcut:e.shortcut,apple:pe()}),asleep:e=>e.open===void 0&&!e.defaultOpen&&!e.controller,sync:e=>({...e.open!==void 0&&{open:e.open},type:e.type,shortcut:e.shortcut}),api:function(e){let{store:t,options:n}=e,r=T6(e,{preset:Ie}),{control:i,hover:a,group:o}=r.internal,s=!1,c=!1,l=t.get().open;return t.subscribe(()=>{let{open:e}=t.get();e!==l&&(l=e,e&&t.set({instant:!!o?.instant()}),e&&c&&queueMicrotask(()=>{let e=r.internal.popup.element();e&&t6(He(e),{doc:e.ownerDocument})}),c=!1)}),{...r,internal:Object.assign(r.internal,{tooltipPress:function(e,o,l,u){let d=yf(l);if(n().toggleable){if(t.get().open&&r.internal.popup.opener()!==`hover`)return i.hide({reason:`trigger-press`,event:l});if(n().disabled)return;c=!t.get().open,i.show({event:l,by:d,reason:`trigger-press`,trigger:e,payload:o})}else n().closeOnPress!==!1&&u?.getAttribute(`aria-disabled`)!==`true`&&(a?.clear(),s=!!l&&d!==`keyboard`,i.hide({reason:`trigger-press`,event:l}))},enter(e,t,n){s||a?.enter(e,t,n)},leave(e){s=!1,a?.leave(e)}})}},slots:e=>{let t=l8(e),n=u8(e);return{trigger:e({...t,props:{id:`id`,payload:`value`},state:(e,{key:t})=>({open:e.open&&(e.trigger===null||e.trigger===t)}),attrs:(e,{id:t,key:n})=>{let r=e.trigger===null||e.trigger===n,i=Le(e);return{type:`button`,"aria-labelledby":i?`${t}-content`:void 0,"aria-describedby":!i&&r?`${t}-content`:void 0,"aria-keyshortcuts":e.shortcut?ge(e.shortcut,e.apple):void 0}},on:{...t.on,pointerenter:(e,{api:t,key:n,props:r})=>t.internal.enter(e,n,r.payload),pointerleave:(e,{api:t})=>t.internal.leave(e)},press:({api:e,key:t,props:n,el:r},i)=>e.internal.tooltipPress(t,n.payload,i,r),bind:void 0,asleep(e,{key:t,store:n,id:r}){let i=c8(n,t);Ci(e);let a=!0,o;return queueMicrotask(()=>{let i=n.get(),s={};i.trigger===t&&(s.unnamed=!Re(e,`${r}-content`)),i.apple!==fe()&&(i.shortcut?s.apple=fe():a&&(o=n.subscribe(()=>{n.get().shortcut&&(o(),db(n))}))),(s.unnamed!==void 0||s.apple!==void 0)&&n.set(s)}),()=>{a=!1,o?.(),i()}}}),content:e({...n,props:{side:`string`,align:`string`,sideOffset:`number`,alignOffset:`number`,collisionPadding:`number`,container:`value`,arrowPadding:`number`,anchor:`string`},state:e=>({open:e.open,instant:e.instant,payload:e.payload}),role:`tooltip`,present:()=>!0,attrs:(e,{id:t})=>({...ip(e,t),tabindex:void 0,"data-instant":e.instant?``:void 0}),asleep:e=>Ue(e),bind(e,t){return t.api.internal.group?.join(),n.bind(e,t)}})}},agent:{actions:[`setOpen`]}}),{root:{tag:`ui-tooltip`,display:`contents`,defaults:{closeOnPress:!0},kinds:hL,options:()=>({container:void 0}),state:_L,api:gL,portal:lL},trigger:{tag:`ui-tooltip-trigger`,display:`contents`,target:function(e){let t=(e,t)=>{for(let n=t.parentElement;n&&n!==e;n=n.parentElement)if(eL.has(n.localName)&&EN(n,eL.get(n.localName))!==t)return!0;return!1},n=n=>[...n.querySelectorAll(e)].find(e=>!t(n,e))??n.firstElementChild;return TN.add(n),n}(`button, a[href]`)},content:{tag:`ui-tooltip-content`,kinds:hL},arrow:{tag:`ui-tooltip-arrow`,display:`block`,feature:mA},shortcut:{tag:`ui-tooltip-shortcut`,feature:hA}}),s(),a6(),G(),SR();var We=(e,t)=>{let n=Object.keys(e);return n.length===Object.keys(t).length&&n.every(n=>e[n]===t[n])},Ge=e=>Array.isArray(e)?e:e==null?[]:[e],Ke=({type:e,label:t})=>e===`expanded`?`Expanded`:e===`collapsed`?`Collapsed`:e===`loading`?`Loading`:`Couldn't load ${t}.`,qe=function(e){let{id:t,store:n,options:r}=e;p6(e,()=>n.get().pending.length>0);let i=x6(e),a=p9(),o=t=>e.props(`item`,t),s=t=>t==null?void 0:e.element(`item`,t),c=new WeakMap;function l(){let{items:e,paths:t}=n.get(),r=e??t;if(!r)return;let i=c.get(r);if(!i){let n=e??EU(t),a=TU(n);i={items:n,tree:wU(a),byKey:new Map(a.map(e=>[e.key,e.item]))},c.set(r,i)}return i}let u,d=-1;function f(t=n.get().version){if(u&&d===t)return u;d=t;let r=tm(e,`item`),i=new Set(r.map(e=>e.key)),a=r.map(({key:e,props:t})=>({key:e,parent:t.parent??null,branch:t.branch}));for(let t of e.parts())if(t.slot===`item`&&!i.has(t.key)){let e=t.props;a.push({key:t.key,parent:e.parent??null,branch:e.branch})}return u=wU(a)}let p=()=>l()?.tree??f(),m=new Map;function h(e,t=o(e)){if(!t)return m.get(e)??null;let n=t.parent??null;return m.set(e,n),n}function g(e){let t=l();return t?t.tree.parent(e):h(e)}function _(e){let t=[],n=new Set([e]);for(let r=g(e);r!==null&&!n.has(r);r=g(r))n.add(r),t.unshift(r);return t}let v=(e,t=o(e))=>t?.branch??l()?.tree.isBranch(e)??!1;function y(e,t,n=o(t)){return e.disabled||e.formDisabled||!!n?.disabled||!!l()?.byKey.get(t)?.disabled}let b,x=new Set;function S(e,t){return t!==b&&(x=new Set(b=t)),_(e).every(e=>x.has(e))}let C=(e,t)=>S(t.key,e.expanded)&&(e.focusableWhenDisabled||!y(e,t.key,t.props)),w=e=>e.current??e.selected[0]??null,T=ug(e,{slot:`item`,key:`active`,disabled:e=>y(n.get(),e.key,e.props),focusable:e=>C(n.get(),e),preferred:e=>{let t=n.get();return t.current===e.key||t.selected.includes(e.key)},claims:(e,t)=>{if(!C(e,t)||y(e,t.key,t.props))return!1;let n=w(e),r=l();return n===null||r&&!(r.tree.has(n)&&S(n,e.expanded))?!0:t.key===n},move:(e,{from:t,items:n})=>O=k(e,t.key,E()??n.map(e=>e.key)),onItemsChange:()=>ye()});function E(){let e=n.get();return l()?.tree.visible(e.expanded).filter(t=>e.focusableWhenDisabled||!y(e,t))}let D=()=>E()??T.items().map(e=>e.key),O;function k(e,t,n){let r=n.indexOf(t);if(e.key===`ArrowDown`)return n[r+1];if(e.key===`ArrowUp`)return r>0?n[r-1]:void 0;if(e.key===`Home`)return n[0];if(e.key===`End`)return n.at(-1)}let j=gU(e,{key:`selected`,set:(e,t)=>M(n.get().mode===`multiple`?e:e[0]??null,t),order:D,multiple:()=>n.get().mode===`multiple`,selectable:e=>n.get().mode!==`none`&&!y(n.get(),e)});function M(e,t){return i(`value`,e,t)}let N=aW({fallback:({key:e})=>{let{expanded:t}=n.get(),r=_(e),i=r.find(e=>!t.includes(e));return s(i??r.at(-1))??T.items().find(t=>t.key!==e)?.el}});function P(e){if(!e.checkable)return{};let t=l()?.tree??f(e.version),n=nW(t,e.checked,e.checkStrategy),r={};for(let e of t.keys()){let t=n(e);t&&(r[e]=t)}for(let n of e.checked)t.has(n)||(r[n]=!0);return r}function F(t,n){let r={};if(n.value!==t.value&&(r.selected=Ge(n.value)),(n.checkable||t.checkable)&&(n.checked!==t.checked||n.checkable!==t.checkable||n.checkStrategy!==t.checkStrategy||n.items!==t.items||n.paths!==t.paths||n.version!==t.version)){let e=P(n);We(e,n.checks)||(r.checks=e)}if(n.expanded!==t.expanded){let i=t.expanded.filter(t=>!n.expanded.includes(t)&&e.element(`group`,t));r.exiting=[...new Set([...n.exiting.filter(e=>!n.expanded.includes(e)),...i])]}return r}A(e,[`value`,`selected`],(e,t,n)=>{let r=e.mode===`multiple`;if(e.mode===void 0||r===(t.mode===`multiple`)||n.value!==void 0)return;let i=r?Ge(t.value):Ge(t.value)[0]??null;return{value:i,selected:Ge(i)}}),A(e,[`selected`,`checks`,`exiting`],(e,t)=>F(t,{...t,...e}));let I=n.get(),L=null;e.onDestroy(n.subscribe(function(){let e=n.get(),t=I;I=e,n.set(F(t,e));let r=!(t.items??t.paths)&&!!(e.items??e.paths);e.current!==null&&(e.current!==t.current||r)?R(e.current):L!==null&&L===e.current&&e.version!==t.version&&o(L)&&R(L)}));function R(e){let t=l();L=t||o(e)?null:e;let r=t?t.tree.has(e)?t.tree.ancestors(e):[]:_(e),{expanded:i}=n.get(),a=r.filter(e=>!i.includes(e));a.length&&de([...i,...a],{reason:`imperative`})}{let e=n.get(),t={selected:Ge(e.value)},i=l();i&&e.current!==null&&r().expanded===void 0&&i.tree.has(e.current)&&(t.expanded=[...new Set([...e.expanded,...i.tree.ancestors(e.current)])]),n.set(t),n.set({checks:P(n.get())}),I=n.get(),L=i?null:e.current}n.get().checkable&&n.get().mode;let ee=!1;function z(){ee||(ee=!0,queueMicrotask(()=>{ee=!1,n.set({version:n.get().version+1})}))}let B=new Map,V=new WeakMap,U=new Map,W=new Set;function G(e){W.size||queueMicrotask(()=>{let e=W;W=new Set;let t={...n.get().siblings};for(let n of e)t[n]=(t[n]??0)+1;n.set({siblings:t})}),W.add(e)}function te(e,t){let n=U.get(e);if(n&&n.revision===t)return n;let r=pa([...B.get(e)?.keys()??[]].flatMap(e=>{let t=s(e);return t?.isConnected?[{key:e,el:t}]:[]})),i={revision:t,index:new Map(r.map((e,t)=>[e.key,t+1])),size:r.length};return U.set(e,i),i}let K=t=>{let n=e.element(`label`,t);return n?d9(n):o(t)?.label??l()?.byKey.get(t)?.label??t};function q(e,t){if((e===`expanded`||e===`collapsed`)&&!fe())return;let n=(r().announcement??Ke)({type:e,value:t,label:K(t)});n&&t6(n)}let ne=new Set,re=!1,ie={reason:`imperative`},ae=e=>re||_(e).some(e=>ne.has(e)),oe=new Set,J=new Map;e.onDestroy(()=>J.forEach(e=>e.abort()));let se=e=>!!r().loadChildren&&!oe.has(e)&&v(e)&&p().children(e).length===0;function Y(e,t,r=n.get().failed.includes(e)){let{loading:i,failed:a}=n.get();n.set({loading:t?[...i,e]:i.filter(t=>t!==e),failed:r?[...new Set([...a,e])]:a.filter(t=>t!==e)})}let ce=null,le;function ue(e,t){let i=J.get(e);if(i)return i.abort(),J.delete(e),Y(e,!1),!1;let a=new AbortController,o=r=>{if(!a.signal.aborted){if(J.delete(e),Y(e,!1,!r),!r)return q(`load-failed`,e);oe.add(e),de([...n.get().expanded,e],t)}},s;try{s=r().loadChildren(e,{signal:a.signal})}catch{return Y(e,!1,!0),q(`load-failed`,e),!1}return u6(s)?(J.set(e,a),Y(e,!0,!1),q(`loading`,e),s.then(()=>o(!0),()=>o(!1)),!1):(oe.add(e),de([...n.get().expanded,e],t))}function de(e,t){return i(`expanded`,[...new Set(e)],t)}function pe(e,t,r){let{expanded:i}=n.get();if(t||(ne.delete(e),J.get(e)?.abort(),J.delete(e),ce===e&&(ce=null,le=void 0)),i.includes(e)===t&&!J.has(e))return!1;let a=!!o(e)||!!l()?.byKey.has(e);if(t&&a&&!v(e))return!1;if(t&&se(e))return ue(e,r);let c=de(t?[...i,e]:i.filter(t=>t!==e),r);return c&&typeof document<`u`&&s(e)===document.activeElement&&q(t?`expanded`:`collapsed`,e),c}function me(e,t){ne.add(e),ie=t;let r=p().descendants(e).filter(e=>v(e)&&!se(e)),i=de([...n.get().expanded,...se(e)?[]:[e],...r],t);return se(e)&&ue(e,t),i}function he(e,t){let r=new Set([e,...p().descendants(e)]);for(let e of r)ne.delete(e);return de(n.get().expanded.filter(e=>!r.has(e)),t)}let ge=[];function _e(e){ge.length||queueMicrotask(()=>{let e=ge.filter(e=>!n.get().expanded.includes(e)&&!se(e));ge=[],e.length&&de([...n.get().expanded,...e],ie)}),ge.push(e)}function ve(e,t){let{mode:r,activation:i}=n.get();r===`single`&&i===`automatic`&&j.choose(e,{reason:`list-navigation`,event:t})}function ye(){if(ce===null||J.has(ce))return;let e=ce,t=T.items().find(t=>g(t.key)===e);if(t){let n=s(e),r=!!n&&n.getRootNode().activeElement===n;ce=null,t.el.focus(),r&&ve(t.key,le),le=void 0}}function be(e,t){return i(`checked`,e,t)}function xe(e,t){let r=n.get();return!r.checkable||y(r,e)?!1:be(iW(p(),r.checked,e,{strategy:r.checkStrategy,checkable:e=>!y(r,e)}),t)}function Se(e,t){let i=r().onAction;if(!i||n.get().pending.includes(e))return;let a=i(e,{event:t,source:y6(`action`,t)});if(!u6(a))return;n.set({pending:[...n.get().pending,e]});let o=()=>n.set({pending:n.get().pending.filter(t=>t!==e)});a.then(o,o)}function Ce(e,t,r){let i=n.get(),a=typeof document>`u`?null:document.activeElement,o=a instanceof HTMLElement&&a!==t&&(a.isContentEditable||a.matches(`input, textarea, select`));if(t&&a!==t&&!o&&t.focus({preventScroll:!0}),i.active!==e&&T.remember(e),y(i,e)||i.pending.includes(e))return;let s=r,c={reason:`item-press`,event:r};i.mode===`multiple`&&s?.shiftKey?j.extend(e,{...c,from:i.active}):i.mode===`multiple`||s?.ctrlKey||s?.metaKey?j.toggle(e,c):j.choose(e,c),v(e)&&i.expandOnPress&&pe(e,!i.expanded.includes(e),c),Se(e,r)}let we=e=>({reason:e?.reason??`imperative`,event:e?.event});return{id:t,roving:T,getExpanded:()=>n.get().expanded,setExpanded:(e,t)=>de(e,we(t)),isExpanded:e=>n.get().expanded.includes(e),expand:(e,t)=>pe(e,!0,we(t)),collapse:(e,t)=>pe(e,!1,we(t)),toggle:(e,t)=>pe(e,!n.get().expanded.includes(e),we(t)),expandAll(e){re=!0,ie=we(e);let t=p().keys().filter(e=>v(e)&&!se(e));return de([...n.get().expanded,...t],ie)},collapseAll(e){return re=!1,ne.clear(),de([],we(e))},getValue:()=>n.get().value,setValue:(e,t)=>M(e,we(t)),getChecked:()=>n.get().checked,setChecked:(e,t)=>be(e,we(t)),checkedState:e=>n.get().checks[e]??!1,reveal(e){let t=()=>{let t=D().indexOf(e);t!==-1&&r().onHighlight?.(e,{index:t}),T.focus(e),queueMicrotask(()=>s(e)?.scrollIntoView?.({block:`nearest`}))},i=n.get().expanded,a=_(e).filter(e=>!i.includes(e));if(a.length&&!de([...i,...a],{reason:`imperative`}))return;if(S(e,n.get().expanded))return t();let o=n.subscribe(()=>{let{expanded:r}=n.get();r!==i&&(o(),S(e,r)&&queueMicrotask(t))})},focus:e=>T.focus(e),internal:{mode:()=>n.get().mode,isBranch:v,isDisabled:y,level(e,t=o(e)){let n=l();if(n?.tree.has(e))return n.tree.level(e);let r=1,i=new Set([e]);for(let n=h(e,t);n!==null&&!i.has(n);n=h(n))i.add(n),r++;return r},dataPosition(e){let t=l();return t?.tree.has(e)?t.tree.position(e):void 0},composedPosition(e,t,n){let r=n.parent??``,i=te(r,e[r]??0),a=i.index.get(t);return a===void 0?void 0:{index:a,size:i.size}},tabIndex:(e,t)=>!e.focusableWhenDisabled&&y(e,t.key,t.props)?`-1`:T.tabIndex(e,t),items:()=>l()?.items,press:Ce,keydown:function(t,i,o){if(!i||t.defaultPrevented)return;let c=n.get(),u=t.ctrlKey||t.metaKey;O=void 0;let d=T.keydown(t,i),f=d?.key??(O!==void 0&&O!==o?O:void 0);if(f!==void 0){d||(t.preventDefault(),T.focus(f));let e=D().indexOf(f);r().onHighlight?.(f,{index:e,event:t});let n=t.key===`Home`||t.key===`End`,i={reason:`list-navigation`,event:t};c.mode===`multiple`&&t.shiftKey&&(!n||u)?j.extend(f,{...i,from:o}):t.shiftKey||ve(f,t);return}if(O!==void 0)return;let m=H(i),h=m?`ArrowLeft`:`ArrowRight`,_=m?`ArrowRight`:`ArrowLeft`,b=v(o),x=b&&c.expanded.includes(o),S=y(c,o),C={reason:`list-navigation`,event:t};if(t.key===h&&!u){if(!b)return;if(t.altKey)S||me(o,C);else if(x){let e=T.items().find(e=>g(e.key)===o),n=e?.key??l()?.tree.children(o)[0];e?(e.el.focus(),r().onHighlight?.(e.key,{index:D().indexOf(e.key),event:t})):n!==void 0&&T.focus(n),n!==void 0&&ve(n,t)}else{if(S)return;J.has(o)?(ce=o,le=t):pe(o,!0,C)}}else if(t.key===_&&!u){if(b&&t.altKey&&!S)he(o,C);else if(x&&!S)pe(o,!1,C);else{let e=g(o);if(e===null)return;s(e)?s(e).focus():T.focus(e),r().onHighlight?.(e,{index:D().indexOf(e),event:t}),ve(e,t)}}else if(t.key===`*`){let e=g(o),t=p().children(e).filter(e=>v(e)&&!y(c,e)&&!se(e));de([...c.expanded,...t],C)}else if(u&&!t.shiftKey&&!t.altKey&&t.key.toLowerCase()===`a`){if(c.mode!==`multiple`)return;j.toggleAll(C)}else if(t.key===`Enter`&&!u&&!t.altKey){let n=e.element(`label`,o);n?.matches(`a[href]`)?n.click():Ce(o,i,t)}else if(t.key===` `&&!a.active()){let e={reason:`item-press`,event:t};if(c.checkable)xe(o,e);else if(c.mode===`multiple`&&t.shiftKey)j.extend(o,{...e,from:o});else if(c.mode!==`none`)j.toggle(o,e);else return}else if(c9(t)){let e=l()?D():T.items().map(e=>e.key),n=a(t.key,e.map(K),e.indexOf(o));if(n===-1)return;let i=e[n];s(i)?s(i).focus():T.focus(i),r().onHighlight?.(i,{index:n,event:t}),ve(i,t)}else return;t.preventDefault()},pressIndicator(e,t){t?.preventDefault();let r=n.get();if(y(r,e))return;r.active!==e&&T.remember(e);let i={reason:`trigger-press`,event:t},a=r.expanded.includes(e);t?.altKey?a?he(e,i):me(e,i):pe(e,!a,i)},pressCheckbox(e,t){t?.preventDefault();let n=s(e);n&&document.activeElement!==n&&n.focus({preventScroll:!0}),xe(e,{reason:`item-press`,event:t})},bindItem(e,t){let n=[T.bind(e,t),N.bind(e,t)],r=t.props.parent??``,i=B.get(r);return i||B.set(r,i=new Map),i.set(t.key,(i.get(t.key)??0)+1),V.set(e,r),G(r),z(),v(t.key,t.props)&&ae(t.key)&&_e(t.key),()=>{n.forEach(e=>e());let a=i.get(t.key)-1;a?i.set(t.key,a):i.delete(t.key),V.delete(e),G(r),z()}},bindRoot(e){if(typeof MutationObserver>`u`)return;let t=new MutationObserver(e=>{for(let t of e)for(let e of t.addedNodes){let t=V.get(e);t!==void 0&&(G(t),z())}});return t.observe(e,{childList:!0,subtree:!0}),()=>t.disconnect()},bindGroup(e,t,r,i){let a=n.get().active===null&&n.get().expanded.includes(t),o=()=>n.set({exiting:n.get().exiting.filter(e=>e!==t)}),c=!1,l=bR(e,{size:(e,t)=>e.style.setProperty(`--tree-group-height`,t),isOpen:()=>n.get().expanded.includes(t),isExiting:()=>n.get().exiting.includes(t),isFindable:r,opening:()=>a?`mount`:c?`instant`:`animate`,reveal(e){c=!0,pe(t,!0,{reason:`find-in-page`,event:e})},trigger:()=>s(t),subscribe:e=>xR(n,i)(()=>{n.get().expanded.includes(t)||(a=!1),e()}),settled:()=>{a=c=!1},exited:o});return()=>{l(),n.get().exiting.includes(t)&&o()}}}}};SR(),gs();function Je(e,t,n,r){let i=r.internal.isBranch(t,n);return{expanded:i&&e.expanded.includes(t),selected:e.selected.includes(t),checked:e.checks[t]??!1,disabled:r.internal.isDisabled(e,t,n),branch:i,level:r.internal.level(t,n),current:e.current===t,loading:e.loading.includes(t),failed:e.failed.includes(t),pending:e.pending.includes(t)}}var Ye=e=>e?``:void 0,Xe=(e,t)=>!e||!(t?.target instanceof Element)||t.target.closest(`[role="treeitem"]`)===e;function Ze(e){return{"data-level":String(e.level),"data-branch":Ye(e.branch),"data-expanded":Ye(e.expanded),"data-selected":Ye(e.selected),"data-disabled":Ye(e.disabled),"data-current":Ye(e.current),"data-loading":Ye(e.loading),"data-failed":Ye(e.failed),"data-pending":Ye(e.pending)}}var Qe=e=>e.value,$e=({props:e})=>[Qe(e)],Dt={selected:({key:e})=>[e],expanded:({key:e})=>[e],checks:({key:e})=>[e],current:({key:e})=>[e],loading:({key:e})=>[e],failed:({key:e})=>[e],pending:({key:e})=>[e],value:[],checked:[],exiting:[],version:[]},Ot={selected:$e,expanded:$e,checks:$e,current:$e,loading:$e,failed:$e,pending:$e,value:[],checked:[],exiting:[],active:[],version:[],siblings:[]},kt=(e,t)=>t.keepMounted??e.keepMounted,At=(e,t)=>t.hiddenUntilFound??e.hiddenUntilFound,jt=Z({name:`tree`,options:{items:`value`,paths:`value`,mode:`string`,value:`string`,defaultValue:`string`,onValueChange:`callback`,activation:`string`,expanded:`list`,defaultExpanded:`list`,onExpandedChange:`callback`,expandOnPress:`boolean`,checkable:`boolean`,checked:`list`,defaultChecked:`list`,onCheckedChange:`callback`,checkStrategy:`string`,onAction:`action`,pendingAnnouncement:`string`,loadChildren:`value`,current:`string`,onHighlight:`callback`,disabled:`boolean`,focusableWhenDisabled:`boolean`,keepMounted:`boolean`,hiddenUntilFound:`boolean`,announcement:`value`,controller:`value`},controlled:[`value`,`expanded`,`checked`],state:e=>({value:e.defaultValue??(e.mode===`multiple`?[]:null),selected:[],expanded:e.defaultExpanded??[],checked:e.defaultChecked??[],checks:{},mode:`single`,checkable:!1,checkStrategy:`leaf`,activation:`manual`,expandOnPress:!0,disabled:!1,formDisabled:!1,focusableWhenDisabled:!0,keepMounted:!1,hiddenUntilFound:!1,current:null,items:void 0,paths:void 0,active:null,exiting:[],loading:[],failed:[],pending:[],version:0,siblings:{}}),live:[`version`,`siblings`],sync:e=>({mode:e.mode??`single`,checkable:e.checkable??!1,checkStrategy:e.checkStrategy??`leaf`,activation:e.activation??`manual`,expandOnPress:e.expandOnPress??!0,disabled:e.disabled??!1,focusableWhenDisabled:e.focusableWhenDisabled??!0,keepMounted:e.keepMounted??!1,hiddenUntilFound:e.hiddenUntilFound??!1,current:e.current??null,items:e.items,paths:e.paths,...e.value===void 0?{}:{value:e.value},...e.expanded===void 0?{}:{expanded:e.expanded},...e.checked===void 0?{}:{checked:e.checked}}),api:qe,slots:e=>({root:e({role:`tree`,keys:{none:`Focus stays on an item, whose keydown handles them.`},state:e=>({mode:e.mode,checkable:e.checkable,disabled:Q(e)}),attrs:e=>({"aria-multiselectable":e.mode===`multiple`?`true`:void 0,"aria-disabled":Q(e)?`true`:void 0,"data-disabled":Ye(Q(e))}),bind(e,{api:t,store:n}){let r=[C5(e,n),t.internal.bindRoot(e)];return()=>r.forEach(e=>e?.())}}),item:e({role:`treeitem`,focus:`roving`,keys:e=>[`ArrowUp`,`ArrowDown`,`ArrowLeft`,`ArrowRight`,`Home`,`End`,`*`,`Enter`,...e.checkable||e.mode!==`none`?[` `]:[],`typeahead`,...e.mode===`multiple`?[`mod+a`]:[]],props:{value:`string`,parent:{kind:`string`,from:`item.value`},branch:`boolean`,disabled:`boolean`,label:`string`},selects:X({...Dt,active:({key:e})=>[e,null],siblings:({props:e})=>[e.parent??``]}),state:(e,{key:t,props:n,api:r})=>Je(e,t,n,r),attrs:(e,t)=>{let{id:n,key:r,props:a,api:s}=t,c=Je(e,r,a,s),l=s.internal.dataPosition(r);return{id:`${n}-item-${o(r)}`,tabindex:s.internal.tabIndex(e,t),"aria-labelledby":`${n}-label-${o(r)}`,"aria-level":String(c.level),"aria-posinset":l&&String(l.index),"aria-setsize":l&&String(l.size),"aria-expanded":c.branch?String(c.expanded):void 0,"aria-selected":e.mode===`none`?void 0:String(c.selected),"aria-checked":e.checkable?c.checked===`indeterminate`?`mixed`:String(c.checked):void 0,"aria-disabled":c.disabled?`true`:void 0,"aria-current":c.current?`page`:void 0,"aria-busy":c.loading||c.pending?`true`:void 0,...Ze(c),...e.checkable?i(c.checked):{},style:`--tree-level:${c.level}`}},live:bT((e,{key:t,props:n,api:r})=>{if(r.internal.dataPosition(t))return{};let i=r.internal.composedPosition(e.siblings,t,n);return i?{"aria-posinset":String(i.index),"aria-setsize":String(i.size)}:{}}),press:({api:e,key:t,el:n},r)=>Xe(n,r)&&e.internal.press(t,n,r),on:{keydown:(e,{api:t,el:n,key:r})=>Xe(n,e)&&t.internal.keydown(e,n,r)},bind:(e,t)=>t.api.internal.bindItem(e,t)}),label:e({props:{value:{kind:`string`,from:`item`}},selects:X(Ot),state:(e,{props:t,api:n})=>Je(e,Qe(t),void 0,n),attrs:(e,{id:t,props:n,api:r})=>({id:`${t}-label-${o(Qe(n))}`,...Ze(Je(e,Qe(n),void 0,r))}),bind:e=>{e.matches(`a[href]`)&&!e.hasAttribute(`tabindex`)&&(e.tabIndex=-1)}}),indicator:e({props:{value:{kind:`string`,from:`item`}},selects:X(Ot),state:(e,{props:t,api:n})=>Je(e,Qe(t),void 0,n),attrs:(e,{props:t,api:n})=>({"aria-hidden":`true`,...Ze(Je(e,Qe(t),void 0,n))}),press:({api:e,props:t},n)=>e.internal.pressIndicator(Qe(t),n)}),checkbox:e({props:{value:{kind:`string`,from:`item`}},selects:X(Ot),state:(e,{props:t,api:n})=>Je(e,Qe(t),void 0,n),attrs:(e,{props:t,api:n})=>{let r=Je(e,Qe(t),void 0,n);return{"aria-hidden":`true`,...i(r.checked),"data-disabled":Ye(r.disabled)}},press:({api:e,props:t},n)=>e.internal.pressCheckbox(Qe(t),n)}),group:e({role:`group`,props:{value:{kind:`string`,from:`item`},keepMounted:`boolean`,hiddenUntilFound:`boolean`},selects:X({...Ot,exiting:$e}),present:(e,{props:t})=>e.expanded.includes(Qe(t))||e.exiting.includes(Qe(t))||kt(e,t)||At(e,t),state:(e,{props:t,api:n})=>({expanded:e.expanded.includes(Qe(t)),level:n.internal.level(Qe(t))+1}),attrs:(e,{id:t,props:n})=>{let i=e.expanded.includes(Qe(n));return{id:`${t}-group-${o(Qe(n))}`,...vR(i||e.exiting.includes(Qe(n)),At(e,n)),...r(i)}},bind:(e,t)=>t.api.internal.bindGroup(e,Qe(t.props),()=>At(t.store.get(),t.props),t)})}),agent:{actions:[`setExpanded`,`expand`,`collapse`,`expandAll`,`collapseAll`,`setValue`,`setChecked`],closed:!0,items:e=>e.internal.items()}}),Mt=`ui-tree`,Nt=new WeakMap;function Pt(e,t,n){return e.map(e=>{let r=tz(n,`ui-tree-item`,!1);r.setAttribute(`value`,e.value),e.children!==void 0&&r.setAttribute(`branch`,``),e.disabled&&r.setAttribute(`disabled`,``),e.children&&r.append(tz(n,`ui-tree-item-indicator`)),t&&r.append(tz(n,`ui-tree-item-checkbox`));let i=tz(n,`ui-tree-item-label`);if(e.href){let t=nz(`a`,{href:e.href,class:i.getAttribute(`class`)??void 0},e.label);i.removeAttribute(`class`),i.setAttribute(`as-child`,``),i.replaceChildren(t)}else i.textContent=e.label;if(r.append(i),e.children){let i=tz(n,`ui-tree-group`,!1);i.append(...Pt(e.children,t,n)),r.append(i)}return r})}$(jt,{root:{tag:Mt,defaults:{expandOnPress:!0,focusableWhenDisabled:!0},display:`block`,options:e=>{let t=e,n=e.getAttribute(`mode`)===`multiple`,r=e.getAttribute(`default-value`)??e.getAttribute(`value`);return{items:t.items,paths:t.paths,...r!==null&&{defaultValue:n?rz(r):r}}},state:{value:{get:e=>e.getValue(),set:(e,t)=>{let n=e.internal.mode()===`multiple`;if(typeof t==`string`)return e.setValue(n?rz(t):t||null);e.setValue(t??(n?[]:null))}},expanded:{get:e=>e.getExpanded(),set:(e,t)=>e.setExpanded(typeof t==`string`?rz(t):t??[])},checked:{get:e=>e.getChecked(),set:(e,t)=>e.setChecked(typeof t==`string`?rz(t):t??[])}},api:[`getExpanded`,`setExpanded`,`isExpanded`,`expand`,`collapse`,`toggle`,`expandAll`,`collapseAll`,`getValue`,`setValue`,`getChecked`,`setChecked`,`checkedState`,`reveal`,`focus`],render(e,{api:t}){let n=e.ownerDocument.activeElement?.closest(`ui-tree-item`),r=n&&e.contains(n)?n.getAttribute(`value`):null;if(Nt.get(e)?.forEach(e=>e.remove()),Nt.delete(e),e.querySelector(`:scope > ui-tree-item`))return;let i=t.internal.items();if(!i)return;let a=Pt(i,e.hasAttribute(`checkable`),ez(e));Nt.set(e,a),e.append(...a),r!==null&&t.focus(r)}},item:{tag:`ui-tree-item`,display:`block`,context:e=>e.querySelector(`:scope > ui-tree-group`)?{branch:!0}:{}},label:`ui-tree-item-label`,indicator:`ui-tree-item-indicator`,checkbox:`ui-tree-item-checkbox`,group:{tag:`ui-tree-group`,display:`block`}});var Ft=`@layer ui-sdk {
  :where(:root, :host) {
    /* Builds that rewrite light-dark(), like Next and Vite, read these; without them every color is invalid. */
    --lightningcss-light: initial;
    --lightningcss-dark: ;
    color-scheme: light dark;
    --ui-background: light-dark(oklch(1 0 0), oklch(0.145 0 0));
    --ui-foreground: light-dark(oklch(0.145 0 0), oklch(0.985 0 0));
    --ui-muted: light-dark(oklch(0.967 0 0), oklch(0.226 0 0));
    --ui-muted-foreground: light-dark(oklch(0.528 0 0), oklch(0.706 0 0));
    --ui-border: light-dark(oklch(0.919 0 0), oklch(0.285 0 0));
    --ui-input: light-dark(oklch(0.64 0 0), oklch(0.52 0 0));
    --ui-primary: var(--ui-foreground);
    --ui-primary-foreground: var(--ui-background);
    --ui-destructive: light-dark(
      oklch(0.552 0.224 25.5),
      oklch(0.712 0.181 22.8)
    );
    --ui-ring: light-dark(oklch(0.55 0 0), oklch(0.62 0 0));
    --ui-ring-border: light-dark(oklch(0.55 0 0), oklch(0.62 0 0));
    --ui-overlay: light-dark(oklch(1 0 0 / 0.7), oklch(0 0 0 / 0.7));
    --ui-shadow:
      0 1px 2px light-dark(oklch(0 0 0 / 0.06), oklch(0 0 0 / 0.4)),
      0 8px 24px -8px light-dark(oklch(0 0 0 / 0.16), oklch(0 0 0 / 0.6));
    --ui-radius: 0;
    --ui-spacing: 0.25rem;
    --ui-font-size: 0.8125rem;
    --ui-line-height: 1.5;
    --ui-font-sans:
      ui-sans-serif, system-ui, -apple-system, "Segoe UI", Roboto, sans-serif;
    --ui-font-mono: ui-monospace, "SF Mono", Menlo, Consolas, monospace;
    --ui-icon-chevron: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24' fill='none' stroke='black' stroke-width='2' stroke-linecap='square'%3E%3Cpath d='m6 9 6 6 6-6'/%3E%3C/svg%3E");
    --ui-icon-check: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24' fill='none' stroke='black' stroke-width='2' stroke-linecap='square'%3E%3Cpath d='M20 6 9 17l-5-5'/%3E%3C/svg%3E");
    --ui-icon-minus: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24' fill='none' stroke='black' stroke-width='2' stroke-linecap='square'%3E%3Cpath d='M5 12h14'/%3E%3C/svg%3E");
    --ui-icon-plus: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24' fill='none' stroke='black' stroke-width='2' stroke-linecap='square'%3E%3Cpath d='M5 12h14M12 5v14'/%3E%3C/svg%3E");
    --ui-icon-x: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24' fill='none' stroke='black' stroke-width='2' stroke-linecap='square'%3E%3Cpath d='M18 6 6 18M6 6l12 12'/%3E%3C/svg%3E");
    --ui-icon-eye: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24' fill='none' stroke='black' stroke-width='2' stroke-linecap='square'%3E%3Cpath d='M2.062 12.348a1 1 0 0 1 0-.696 10.75 10.75 0 0 1 19.876 0 1 1 0 0 1 0 .696 10.75 10.75 0 0 1-19.876 0'/%3E%3Ccircle cx='12' cy='12' r='3'/%3E%3C/svg%3E");
    --ui-icon-eye-off: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24' fill='none' stroke='black' stroke-width='2' stroke-linecap='square'%3E%3Cpath d='M10.733 5.076a10.744 10.744 0 0 1 11.205 6.575 1 1 0 0 1 0 .696 10.747 10.747 0 0 1-1.444 2.49'/%3E%3Cpath d='M14.084 14.158a3 3 0 0 1-4.242-4.242'/%3E%3Cpath d='M17.479 17.499a10.75 10.75 0 0 1-15.417-5.151 1 1 0 0 1 0-.696 10.75 10.75 0 0 1 4.446-5.143'/%3E%3Cpath d='m2 2 20 20'/%3E%3C/svg%3E");
    --ui-icon-calendar: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24' fill='none' stroke='black' stroke-width='2' stroke-linecap='square'%3E%3Cpath d='M8 2v4M16 2v4M3 10h18'/%3E%3Crect x='3' y='4' width='18' height='18'/%3E%3C/svg%3E");
    --ui-icon-pipette: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24' fill='none' stroke='black' stroke-width='2' stroke-linecap='square'%3E%3Cpath d='m2 22 1-1h3l9-9'/%3E%3Cpath d='M3 21v-3l9-9'/%3E%3Cpath d='m15 6 3.4-3.4a2.1 2.1 0 1 1 3 3L18 9l.4.4a2.1 2.1 0 1 1-3 3l-3.8-3.8a2.1 2.1 0 1 1 3-3l.4.4Z'/%3E%3C/svg%3E");
    --ui-icon-star: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24'%3E%3Cpath d='M12 1.5l3.1 7.2 7.9.7-6 5.2 1.8 7.7L12 18.2l-6.8 4.1 1.8-7.7-6-5.2 7.9-.7z'/%3E%3C/svg%3E");
  }

  /* Display rules below would otherwise show a part its component hid. */
  [data-slot][hidden]:not([hidden="until-found"]) {
    display: none;
  }

  [data-slot] {
    box-sizing: border-box;
  }

  [data-slot][hidden="until-found"] {
    padding: 0;
  }

  :is(
    [data-slot="field-description"],
    [data-slot="field-error"],
    [data-slot="accordion-panel"],
    [data-slot="collapsible-panel"],
    [data-slot="tabs-panel"],
    [data-slot="popover-content"],
    [data-slot="hover-card-content"],
    [data-slot="tooltip-content"],
    [data-slot="dialog-content"],
    [data-slot="alert-dialog-content"]
  ) {
    line-height: var(--ui-line-height);
  }

  a {
    color: var(--ui-foreground);
    text-decoration: underline;
    text-decoration-color: var(--ui-input);
    text-underline-offset: 0.1875rem;

    &:hover {
      text-decoration-color: currentColor;
    }
  }

  :where(a, button, input, select, textarea, label, summary, [data-slot]) {
    touch-action: manipulation;
    -webkit-tap-highlight-color: transparent;
  }

  :is(a, summary):focus-visible {
    outline: 4px solid var(--ui-ring);
    outline-offset: 0;
  }

  hr {
    align-self: stretch;
    height: 1px;
    margin: calc(var(--ui-spacing) * 4) 0;
    border: 0;
    background: var(--ui-border);
  }

  code {
    padding: 1px calc(var(--ui-spacing) * 1);
    border-radius: calc(var(--ui-radius) / 2);
    background: var(--ui-muted);
    font-family: var(--ui-font-mono);
    font-size: 0.9em;
  }

  kbd {
    padding: 1px calc(var(--ui-spacing) * 1.25);
    border-radius: calc(var(--ui-radius) / 2);
    border: 1px solid var(--ui-input);
    font-family: inherit;
    font-size: 0.85em;
  }

  :where([data-slot]):focus-visible {
    outline: 4px solid var(--ui-ring);
    outline-offset: 0;
  }

  [data-slot] > svg {
    flex-shrink: 0;
    width: 1rem;
    height: 1rem;
  }

  [data-slot="visually-hidden"] {
    position: absolute;
    inset: 0;
    width: 1px;
    height: 1px;
    margin: 0;
    overflow: hidden;
    clip-path: inset(50%);
    white-space: nowrap;
  }

  :is(
    [data-slot="select-item-icon"],
    [data-slot="select-value-icon"],
    [data-slot="combobox-item-icon"],
    [data-slot="combobox-value-icon"],
    [data-slot="autocomplete-item-icon"],
    [data-slot="listbox-item-icon"],
    [data-slot="command-item-icon"],
    [data-slot="menu-item-icon"],
    [data-slot="trigger-menu-item-icon"],
    [data-slot="tabs-tab-icon"],
    [data-slot="navigation-menu-link-icon"],
    [data-slot="toggle-icon"]
  ) {
    display: inline-flex;
    flex-shrink: 0;
    align-items: center;
    justify-content: center;
  }

  /* Drawn only when a part has no icon of its own. */
  [data-slot="select-trigger"]:not(:has(> svg))::after,
  [data-slot="combobox-trigger"]:not(:has(> svg))::after,
  [data-slot="navigation-menu-trigger"]:not(:has(> svg))::after,
  [data-slot="accordion-trigger"]:not(:has(> svg))::after,
  [data-slot="collapsible-trigger"]:not(:has(> svg))::after,
  [data-slot="checkbox-indicator"]:not(:has(svg))::before,
  [data-slot="select-item-indicator"]:not(:has(svg))::before,
  [data-slot="combobox-item-indicator"]:not(:has(svg))::before,
  [data-slot="listbox-item-indicator"]:not(:has(svg))::before,
  [data-slot="menu-item-indicator"]:not(:has(svg))::before,
  [data-slot="number-input-decrement"]:not(:has(svg))::before,
  [data-slot="number-input-increment"]:not(:has(svg))::before {
    content: "";
    flex-shrink: 0;
    width: var(--ui-icon-size, 1rem);
    height: var(--ui-icon-size, 1rem);
    background: currentColor;
    mask: var(--ui-icon) center / contain no-repeat;
  }

  :is(
    [data-slot="select-trigger"],
    [data-slot="combobox-trigger"],
    [data-slot="navigation-menu-trigger"],
    [data-slot="accordion-trigger"],
    [data-slot="collapsible-trigger"]
  ) {
    --ui-icon: var(--ui-icon-chevron);

    &::after {
      color: var(--ui-muted-foreground);
    }

    &[data-open]::after {
      rotate: 180deg;
    }
  }

  :is(
    [data-slot="checkbox-indicator"],
    [data-slot="select-item-indicator"],
    [data-slot="combobox-item-indicator"],
    [data-slot="listbox-item-indicator"],
    [data-slot="menu-item-indicator"]
  ) {
    --ui-icon: var(--ui-icon-check);
  }

  [data-slot="checkbox-indicator"][data-indeterminate],
  [data-slot="number-input-decrement"] {
    --ui-icon: var(--ui-icon-minus);
  }

  [data-slot="number-input-increment"] {
    --ui-icon: var(--ui-icon-plus);
  }

  :is(label, [data-slot="label"]):has(
    > :is([data-slot="checkbox"], [data-slot="radio"], [data-slot="switch"])
  ) {
    display: inline-flex;
    align-items: flex-start;
    gap: calc(var(--ui-spacing) * 1.5);
    font-size: var(--ui-font-size);
    line-height: var(--ui-line-height);

    /* Centers the control on the first line, so a long label wraps under its text. */
    & > :is([data-slot="checkbox"], [data-slot="radio"]) {
      margin-block-start: calc((1lh - 1rem) / 2);
    }

    & > [data-slot="switch"] {
      margin-block-start: calc((1lh - 1.125rem) / 2);
    }
  }

  :is(
    [data-slot="button"],
    [data-slot="toggle"],
    [data-slot="dialog-trigger"],
    [data-slot="dialog-close"],
    [data-slot="alert-dialog-trigger"],
    [data-slot="alert-dialog-close"],
    [data-slot="drawer-trigger"],
    [data-slot="drawer-close"],
    [data-slot="combobox-trigger"],
    [data-slot="tooltip-trigger"],
    [data-slot="popover-trigger"],
    [data-slot="popover-close"],
    [data-slot="menu-trigger"]
  ) {
    display: inline-flex;
    align-items: center;
    justify-content: center;
    gap: calc(var(--ui-spacing) * 1.5);
    height: calc(var(--ui-spacing) * 8);
    padding-inline: calc(var(--ui-spacing) * 3);
    border: 1px solid var(--ui-input);
    border-radius: var(--ui-radius);
    background: var(--ui-background);
    color: var(--ui-foreground);
    font: inherit;
    font-size: var(--ui-font-size);
    font-weight: 500;
    white-space: nowrap;
    cursor: pointer;
    user-select: none;

    &:hover:not([data-disabled]) {
      background: var(--ui-muted);
    }

    &[data-variant="solid"] {
      border-color: var(--ui-primary);
      background: var(--ui-primary);
      color: var(--ui-primary-foreground);

      &:hover:not([data-disabled]) {
        background: color-mix(
          in oklab,
          var(--ui-primary) 85%,
          var(--ui-background)
        );
      }
    }

    &[data-variant="destructive"] {
      border-color: color-mix(
        in oklab,
        var(--ui-destructive) 30%,
        var(--ui-background)
      );
      background: color-mix(
        in oklab,
        var(--ui-destructive) 8%,
        var(--ui-background)
      );
      color: var(--ui-destructive);

      &:hover:not([data-disabled]) {
        background: color-mix(
          in oklab,
          var(--ui-destructive) 14%,
          var(--ui-background)
        );
      }
    }

    &[data-disabled] {
      opacity: 0.5;
      cursor: not-allowed;
    }

    &[aria-label]:has(> svg:only-child, > [data-slot$="-icon"]:only-child) {
      width: calc(var(--ui-spacing) * 8);
      padding: 0;
    }
  }

  /* A trigger right after its input sits inside the input's end. Web components wrap each part, and :has() can't nest. */
  :not([data-slot="field"]):has(
    > [data-slot="combobox-input"] + [data-slot="combobox-trigger"]
  ),
  :not([data-slot="field"]):has(> ui-combobox-input + ui-combobox-trigger) {
    display: flex;

    & > :is([data-slot="combobox-input"], ui-combobox-input) {
      flex: 1;
      min-width: 0;
    }

    & > [data-slot="combobox-input"],
    & > * > [data-slot="combobox-input"] {
      padding-inline-end: calc(var(--ui-spacing) * 8);
    }

    & > [data-slot="combobox-trigger"],
    & > * > [data-slot="combobox-trigger"] {
      position: relative;
      width: calc(var(--ui-spacing) * 8);
      margin-inline-start: calc(var(--ui-spacing) * -8);
      padding: 0;
      border-color: transparent;
      background: transparent;

      &:hover:not([data-disabled]) {
        background: transparent;
      }
    }
  }

  [data-slot="menubar"] {
    display: inline-flex;
    gap: 2px;
    padding: 2px;
    border: 1px solid var(--ui-border);
    border-radius: var(--ui-radius);

    & [data-slot="menu-trigger"] {
      height: calc(var(--ui-spacing) * 7);
      padding-inline: calc(var(--ui-spacing) * 2.5);
      border-color: transparent;
      border-radius: max(0px, calc(var(--ui-radius) - 3px));

      &[data-open] {
        background: var(--ui-muted);
      }
    }
  }

  [data-slot="toggle"][data-pressed] {
    border-color: var(--ui-foreground);
    background: var(--ui-muted);
  }

  :is(
    [data-slot="toggle-group"] > [data-slot="toggle"]:first-child,
    [data-slot="toggle-group"] > :first-child > [data-slot="toggle"]
  ) {
    border-start-start-radius: var(--ui-radius);
    border-end-start-radius: var(--ui-radius);
  }

  :is(
    [data-slot="toggle-group"] > [data-slot="toggle"]:last-child,
    [data-slot="toggle-group"] > :last-child > [data-slot="toggle"]
  ) {
    border-start-end-radius: var(--ui-radius);
    border-end-end-radius: var(--ui-radius);
  }

  [data-slot="toggle-group"] {
    display: inline-flex;
    padding-inline-start: 1px;

    & [data-slot="toggle"] {
      position: relative;
      margin-inline-start: -1px;
      border-radius: 0;

      &:is([data-pressed], :focus-visible) {
        z-index: 1;
      }
    }
  }

  [data-slot="field"] {
    display: flex;
    flex-direction: column;
    gap: calc(var(--ui-spacing) * 1.5);
    min-width: 0;
  }

  [data-slot="field-set"] {
    display: flex;
    flex-direction: column;
    gap: calc(var(--ui-spacing) * 1.5);
    min-width: 0;
    margin: 0;
    padding: 0;
    border: 0;
  }

  [data-slot="field-legend"] {
    margin-bottom: calc(var(--ui-spacing) * 1.5);
    padding: 0;
    color: var(--ui-foreground);
    font-size: var(--ui-font-size);
    font-weight: 600;
  }

  [data-slot="field-group"] {
    display: flex;
    flex-direction: column;
    gap: calc(var(--ui-spacing) * 4);
    margin-top: calc(var(--ui-spacing) * 3.5);
  }

  :is([data-slot="field-label"], [data-slot="select-label"]) {
    display: block;
    color: var(--ui-foreground);
    font-size: calc(var(--ui-font-size) - 0.0625rem);
    font-weight: 500;
  }

  [data-slot="field-description"] {
    margin: 0;
    color: var(--ui-muted-foreground);
    font-size: calc(var(--ui-font-size) - 0.0625rem);
  }

  [data-slot="field-error"] {
    margin: 0;
    color: var(--ui-destructive);
    font-size: calc(var(--ui-font-size) - 0.0625rem);
  }

  :is(
    [data-slot="input"],
    [data-slot="textarea"],
    [data-slot="combobox-input"],
    [data-slot="autocomplete-input"],
    [data-slot="trigger-menu-input"]
  ) {
    width: 100%;
    min-width: 0;
    height: calc(var(--ui-spacing) * 8);
    padding-inline: calc(var(--ui-spacing) * 2.5);
    border: 1px solid var(--ui-input);
    border-radius: var(--ui-radius);
    background: var(--ui-background);
    color: var(--ui-foreground);
    font: inherit;
    font-size: var(--ui-font-size);

    &::placeholder {
      color: var(--ui-muted-foreground);
    }

    &:focus-visible {
      border-color: var(--ui-ring-border);
    }

    &[data-invalid] {
      border-color: var(--ui-destructive);
    }

    &[data-disabled] {
      opacity: 0.5;
      cursor: not-allowed;
    }
  }

  :is([data-slot="combobox-label"], [data-slot="autocomplete-label"]) {
    display: block;
    font-size: calc(var(--ui-font-size) - 0.0625rem);
    font-weight: 500;
  }

  :is([data-slot="textarea"], [data-slot="trigger-menu-input"]) {
    height: auto;
    min-height: calc(var(--ui-spacing) * 20);
    padding-block: calc(var(--ui-spacing) * 2);
    resize: vertical;
  }

  [data-slot="number-input"] {
    display: flex;
    flex-direction: column;
    gap: calc(var(--ui-spacing) * 1.5);
  }

  [data-slot="number-input-group"] {
    display: inline-flex;
  }

  [data-slot="number-input-scrub-area"] {
    display: inline-flex;
    align-self: flex-start;
    align-items: center;
    gap: calc(var(--ui-spacing) * 2);
    cursor: ew-resize;

    &[data-orientation="vertical"] {
      cursor: ns-resize;
    }

    & [data-slot="field-label"] {
      cursor: inherit;
    }
  }

  [data-slot="number-input-scrub-area-cursor"] {
    margin: -0.625rem 0 0 -0.625rem;
    color: var(--ui-foreground);

    & > svg {
      width: 1.25rem;
      height: 1.25rem;
    }
  }

  :is(
    [data-slot="number-input-decrement"],
    [data-slot="number-input-increment"]
  ) {
    display: inline-flex;
    align-items: center;
    justify-content: center;
    width: calc(var(--ui-spacing) * 8);
    height: calc(var(--ui-spacing) * 8);
    padding: 0;
    border: 1px solid var(--ui-input);
    border-radius: var(--ui-radius);
    background: var(--ui-background);
    color: var(--ui-foreground);
    cursor: pointer;

    &:hover:not([data-disabled]) {
      background: var(--ui-muted);
    }

    &[data-disabled] {
      opacity: 0.5;
      cursor: not-allowed;
    }
  }

  [data-slot="number-input-decrement"] {
    border-start-end-radius: 0;
    border-end-end-radius: 0;
  }

  [data-slot="number-input-increment"] {
    border-start-start-radius: 0;
    border-end-start-radius: 0;
  }

  [data-slot="number-input-control"] {
    position: relative;
    width: 4rem;
    height: calc(var(--ui-spacing) * 8);
    margin-inline: -1px;
    border: 1px solid var(--ui-input);
    border-radius: 0;
    background: var(--ui-background);
    color: var(--ui-foreground);
    font: inherit;
    font-size: var(--ui-font-size);
    font-variant-numeric: tabular-nums;
    text-align: center;

    &:focus-visible {
      z-index: 1;
      border-color: var(--ui-ring-border);
    }
  }

  /* Without step buttons, the field is the whole control, like a year or an amount. */
  [data-slot="number-input-group"]:not(
      :has(
        [data-slot="number-input-decrement"],
        [data-slot="number-input-increment"]
      )
    )
    [data-slot="number-input-control"] {
    flex: 1;
    min-width: 0;
    margin-inline: 0;
    border-radius: var(--ui-radius);
    text-align: start;
  }

  :is(
      [data-slot="input"],
      [data-slot="textarea"],
      [data-slot="select-trigger"],
      [data-slot="combobox-input"],
      [data-slot="autocomplete-input"]
    )[data-invalid]:focus-visible {
    border-color: var(--ui-destructive);
    outline-color: color-mix(in oklab, var(--ui-destructive) 20%, transparent);
  }

  :is([data-slot="checkbox"], [data-slot="radio"]) {
    display: inline-flex;
    flex-shrink: 0;
    align-items: center;
    justify-content: center;
    width: 1rem;
    height: 1rem;
    padding: 0;
    border: 1px solid var(--ui-input);
    border-radius: calc(var(--ui-radius) / 2);
    background: var(--ui-background);
    color: var(--ui-primary-foreground);
    font: inherit;
    cursor: pointer;
    /* A shown indicator would move the baseline and shift a label around it. */
    contain: layout;

    &[data-disabled] {
      opacity: 0.5;
      cursor: not-allowed;
    }
  }

  [data-slot="checkbox"]:is([data-checked], [data-indeterminate]) {
    border-color: var(--ui-primary);
    background: var(--ui-primary);
  }

  [data-slot="checkbox-indicator"] {
    --ui-icon-size: 0.75rem;
    display: flex;
  }

  [data-slot="radio-group"] {
    display: flex;
    flex-direction: column;
    gap: calc(var(--ui-spacing) * 2);
  }

  [data-slot="radio"] {
    border-radius: 50%;

    &[data-checked] {
      border-color: var(--ui-primary);
    }
  }

  [data-slot="radio-indicator"] {
    width: 0.5rem;
    height: 0.5rem;
    border-radius: 50%;
    background: var(--ui-primary);
  }

  /* Any radius above zero turns the switch and slider thumb fully round. */
  [data-slot="switch"] {
    display: inline-flex;
    flex-shrink: 0;
    align-items: center;
    width: 2rem;
    height: 1.125rem;
    padding: 2px;
    border: 1px solid var(--ui-input);
    border-radius: calc(var(--ui-radius) * 999);
    background: var(--ui-muted);
    font: inherit;
    cursor: pointer;

    &[data-checked] {
      border-color: var(--ui-primary);
      background: var(--ui-primary);
    }

    &[data-disabled] {
      opacity: 0.5;
      cursor: not-allowed;
    }
  }

  /* After the checked colors, so an invalid control shows it either way. A field marks a radio group, not its radios. */
  :is(
    [data-slot="checkbox"],
    [data-slot="radio"],
    [data-slot="switch"]
  )[data-invalid],
  [data-slot="radio-group"][data-invalid] [data-slot="radio"] {
    border-color: var(--ui-destructive);
  }

  [data-slot="switch-thumb"] {
    width: 0.75rem;
    height: 0.75rem;
    border-radius: calc(var(--ui-radius) * 999);
    background: var(--ui-muted-foreground);

    &[data-checked] {
      margin-inline-start: auto;
      background: var(--ui-primary-foreground);
    }
  }

  [data-slot="slider"] {
    display: flex;
    flex-direction: column;
    gap: calc(var(--ui-spacing) * 2);
    width: 100%;
    min-width: 12rem;
  }

  :is(
    [data-slot="slider-value"],
    [data-slot="progress-value"],
    [data-slot="meter-value"]
  ) {
    color: var(--ui-muted-foreground);
    font-size: calc(var(--ui-font-size) - 0.0625rem);
    font-variant-numeric: tabular-nums;
  }

  [data-slot="slider-control"] {
    display: flex;
    align-items: center;
    width: 100%;
    height: 1.25rem;
    touch-action: none;

    &[data-orientation="vertical"] {
      justify-content: center;
      width: 1.25rem;
      height: 10rem;
    }
  }

  [data-slot="slider-track"] {
    width: 100%;
    height: 0.25rem;
    border-radius: calc(var(--ui-radius) / 2);
    background: var(--ui-muted);

    &[data-orientation="vertical"] {
      width: 0.25rem;
      height: 100%;
    }
  }

  [data-slot="slider-indicator"] {
    border-radius: inherit;
    background: var(--ui-primary);
  }

  [data-slot="slider-thumb"] {
    width: 1rem;
    height: 1rem;
    border: 1px solid var(--ui-primary);
    border-radius: calc(var(--ui-radius) * 999);
    background: var(--ui-background);

    &:has(:focus-visible) {
      outline: 4px solid var(--ui-ring);
    }

    &[data-disabled] {
      opacity: 0.5;
    }
  }

  :is([data-slot="progress"], [data-slot="meter"]) {
    display: grid;
    grid-template-columns: 1fr auto;
    gap: calc(var(--ui-spacing) * 1.5);
    width: 100%;
    min-width: 12rem;
  }

  :is([data-slot="progress-label"], [data-slot="meter-label"]) {
    font-size: calc(var(--ui-font-size) - 0.0625rem);
    font-weight: 500;
  }

  :is([data-slot="progress-track"], [data-slot="meter-track"]) {
    position: relative;
    grid-column: 1 / -1;
    height: 0.5rem;
    overflow: hidden;
    border-radius: calc(var(--ui-radius) / 2);
    background: var(--ui-muted);
  }

  :is([data-slot="progress-indicator"], [data-slot="meter-indicator"]) {
    position: absolute;
    inset-block: 0;
    background: var(--ui-primary);
  }

  [data-slot="progress-indicator"][data-indeterminate] {
    inset-inline: 0;
    background: repeating-linear-gradient(
      -45deg,
      color-mix(in oklab, var(--ui-primary) 35%, transparent) 0 0.25rem,
      transparent 0.25rem 0.5rem
    );
  }

  [data-slot="accordion"] {
    width: 100%;
    max-width: 28rem;
    border-top: 1px solid var(--ui-border);
  }

  [data-slot="accordion-item"] {
    border-bottom: 1px solid var(--ui-border);
  }

  [data-slot="accordion-header"] {
    margin: 0;
    font: inherit;
  }

  :is([data-slot="accordion-trigger"], [data-slot="collapsible-trigger"]) {
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: calc(var(--ui-spacing) * 2);
    width: 100%;
    min-height: calc(var(--ui-spacing) * 10);
    padding: 0;
    border: 0;
    background: none;
    color: var(--ui-foreground);
    font: inherit;
    font-size: var(--ui-font-size);
    font-weight: 500;
    text-align: start;
    cursor: pointer;

    &[data-disabled] {
      opacity: 0.5;
      cursor: not-allowed;
    }
  }

  [data-slot="collapsible-trigger"] {
    display: inline-flex;
    justify-content: flex-start;
    width: auto;
    min-height: calc(var(--ui-spacing) * 8);
  }

  :is([data-slot="accordion-panel"], [data-slot="collapsible-panel"]) {
    color: var(--ui-muted-foreground);
    font-size: var(--ui-font-size);
  }

  [data-slot="accordion-panel"] {
    padding-bottom: calc(var(--ui-spacing) * 4);
  }

  [data-slot="avatar"] {
    position: relative;
    display: inline-flex;
    flex-shrink: 0;
    align-items: center;
    justify-content: center;
    width: calc(var(--ui-spacing) * 8);
    height: calc(var(--ui-spacing) * 8);
    overflow: hidden;
    border-radius: var(--ui-radius);
    background: var(--ui-muted);
    color: var(--ui-muted-foreground);
    font-size: calc(var(--ui-font-size) - 0.125rem);
    font-weight: 500;
    user-select: none;
  }

  [data-slot="avatar-image"] {
    width: 100%;
    height: 100%;
    object-fit: cover;
  }

  [data-slot="separator"] {
    align-self: center;
    width: 100%;
    height: 1px;
    background: var(--ui-border);

    &[data-orientation="vertical"] {
      flex-shrink: 0;
      align-self: stretch;
      width: 1px;
      height: auto;
      min-height: calc(var(--ui-spacing) * 4);
    }
  }

  [data-slot="select-trigger"] {
    display: inline-flex;
    align-items: center;
    justify-content: space-between;
    gap: calc(var(--ui-spacing) * 2);
    min-width: 12rem;
    height: calc(var(--ui-spacing) * 8);
    padding-inline: calc(var(--ui-spacing) * 2.5);
    border: 1px solid var(--ui-input);
    border-radius: var(--ui-radius);
    background: var(--ui-background);
    color: var(--ui-foreground);
    font: inherit;
    font-size: var(--ui-font-size);
    text-align: start;
    cursor: pointer;

    &:is(:focus-visible, [data-open]) {
      border-color: var(--ui-ring-border);
    }

    &[data-invalid] {
      border-color: var(--ui-destructive);
    }

    &[data-disabled] {
      opacity: 0.5;
      cursor: not-allowed;
    }
  }

  [data-slot="field"] [data-slot="select-trigger"] {
    width: 100%;
    min-width: 0;
  }

  [data-slot="select-value"][data-placeholder] {
    color: var(--ui-muted-foreground);
  }

  :is(
    [data-slot="menu-content"],
    [data-slot="select-content"],
    [data-slot="combobox-content"],
    [data-slot="autocomplete-content"],
    [data-slot="trigger-menu-content"],
    [data-slot="popover-content"],
    [data-slot="hover-card-content"],
    [data-slot="navigation-menu-viewport"],
    :where([data-slot="navigation-menu-content"][popover])
  ) {
    min-width: 10rem;
    max-height: var(--available-height);
    margin: 0;
    padding: calc(var(--ui-spacing) * 1);
    overflow-y: auto;
    overscroll-behavior: contain;
    border: 1px solid var(--ui-border);
    border-radius: calc(var(--ui-radius) * 1.5);
    background: var(--ui-background);
    box-shadow: var(--ui-shadow);
    color: var(--ui-foreground);
    font-size: var(--ui-font-size);
    outline: none;
  }

  :is(
    [data-slot="select-content"],
    [data-slot="combobox-content"],
    [data-slot="autocomplete-content"]
  ) {
    min-width: var(--anchor-width);
  }

  :is(
    [data-slot="combobox-empty"],
    [data-slot="autocomplete-empty"],
    [data-slot="command-empty"],
    [data-slot="trigger-menu-empty"]
  ):not(:empty) {
    padding: calc(var(--ui-spacing) * 2);
    color: var(--ui-muted-foreground);
    font-size: calc(var(--ui-font-size) - 0.0625rem);
  }

  :is([data-slot="popover-content"], [data-slot="hover-card-content"]) {
    display: flex;
    flex-direction: column;
    gap: calc(var(--ui-spacing) * 2);
    max-width: 20rem;
    padding: calc(var(--ui-spacing) * 4);
  }

  [data-slot="tooltip-content"] {
    margin: 0;
    padding: calc(var(--ui-spacing) * 1) calc(var(--ui-spacing) * 2);
    border: 0;
    border-radius: var(--ui-radius);
    overflow: visible;
    background: var(--ui-foreground);
    color: var(--ui-background);
    font-size: calc(var(--ui-font-size) - 0.125rem);
  }

  [data-slot="popover-title"] {
    margin: 0;
    font-size: var(--ui-font-size);
    font-weight: 600;
  }

  [data-slot="popover-description"] {
    margin: 0;
    color: var(--ui-muted-foreground);
    font-size: calc(var(--ui-font-size) - 0.0625rem);
  }

  :is(
    [data-slot="menu-item"],
    [data-slot="menu-checkbox-item"],
    [data-slot="menu-radio-item"],
    [data-slot="select-item"],
    [data-slot="select-select-all"],
    [data-slot="combobox-item"],
    [data-slot="combobox-select-all"],
    [data-slot="combobox-create"],
    [data-slot="autocomplete-item"],
    [data-slot="command-item"],
    [data-slot="listbox-item"],
    [data-slot="trigger-menu-item"],
    :where([data-slot="menu-content"]) [data-slot="menu-trigger"]
  ) {
    display: flex;
    align-items: center;
    gap: calc(var(--ui-spacing) * 2);
    min-height: calc(var(--ui-spacing) * 7.5);
    padding-inline: calc(var(--ui-spacing) * 2);
    border-radius: max(0px, calc(var(--ui-radius) * 1.5 - var(--ui-spacing)));
    outline: none;
    cursor: default;
    user-select: none;

    &[data-highlighted] {
      background: var(--ui-muted);
    }

    /* The fill alone is too faint, so keyboard use outlines the item. An open submenu's trigger keeps its fill while focus is inside. */
    &:focus-visible:not([data-modality="pointer"] *),
    [data-modality="keyboard"] &[data-highlighted]:not([data-open], :focus) {
      outline: 2px solid var(--ui-ring);
      outline-offset: -2px;
    }

    &[data-disabled] {
      opacity: 0.5;
    }

    &[data-destructive] {
      color: var(--ui-destructive);
    }
  }

  :where([data-slot="menu-content"]) [data-slot="menu-trigger"] {
    width: 100%;
    height: auto;
    justify-content: flex-start;
    border: 0;
    background: transparent;
    font-weight: inherit;

    &[data-open] {
      background: var(--ui-muted);
    }

    &:not(:has(> svg))::after {
      width: 1rem;
      height: 1rem;
      margin-inline-start: auto;
      background: currentColor;
      color: var(--ui-muted-foreground);
      content: "";
      mask: var(--ui-icon-chevron) center / contain no-repeat;
      rotate: -90deg;
    }

    &:is([dir="rtl"] *)::after {
      rotate: 90deg;
    }
  }

  :is(
    [data-slot="select-item-indicator"],
    [data-slot="combobox-item-indicator"],
    [data-slot="listbox-item-indicator"]
  ) {
    display: flex;
    margin-inline-start: auto;
  }

  :is([data-slot="menu-checkbox-item"], [data-slot="menu-radio-item"]) {
    position: relative;
    padding-inline-start: calc(var(--ui-spacing) * 4 + 1rem);
  }

  [data-slot="menu-item-indicator"] {
    position: absolute;
    inset-inline-start: calc(var(--ui-spacing) * 2);
    display: flex;
  }

  :is(
    [data-slot="checkbox-indicator"],
    [data-slot="radio-indicator"],
    [data-slot="menu-item-indicator"],
    [data-slot="select-item-indicator"],
    [data-slot="combobox-item-indicator"],
    [data-slot="listbox-item-indicator"]
  )[data-unchecked] {
    visibility: hidden;
  }

  :is([data-slot="command-shortcut"], [data-slot="menu-shortcut"]) {
    margin-inline-start: auto;
    color: var(--ui-muted-foreground);
    font-size: calc(var(--ui-font-size) - 0.125rem);
  }

  :is([data-slot="menu-group-label"], [data-slot="command-group-label"]) {
    padding: calc(var(--ui-spacing) * 1.5) calc(var(--ui-spacing) * 2)
      calc(var(--ui-spacing) * 1);
    color: var(--ui-muted-foreground);
    font-size: calc(var(--ui-font-size) - 0.125rem);
  }

  :is([data-slot="menu-separator"], [data-slot="command-separator"]) {
    height: 1px;
    margin: calc(var(--ui-spacing) * 1) calc(var(--ui-spacing) * -1);
    background: var(--ui-border);
  }

  [data-slot="command"] {
    display: flex;
    flex-direction: column;
    width: 22rem;
    max-width: 100%;
    overflow: hidden;
    border: 1px solid var(--ui-border);
    border-radius: calc(var(--ui-radius) * 1.5);
    background: var(--ui-background);
    color: var(--ui-foreground);
    font-size: var(--ui-font-size);
  }

  /* A wrapper that adds an icon beside the search field takes over its bottom edge. */
  [data-slot="command"] :has(> svg):has([data-slot="command-input"]) {
    display: flex;
    align-items: center;
    gap: calc(var(--ui-spacing) * 2);
    padding-inline: calc(var(--ui-spacing) * 3);
    border-bottom: 1px solid var(--ui-border);
    color: var(--ui-muted-foreground);

    & > svg {
      flex-shrink: 0;
      width: 1rem;
      height: 1rem;
    }

    & [data-slot="command-input"] {
      padding-inline: 0;
      border-bottom: 0;
      color: var(--ui-foreground);
    }
  }

  [data-slot="command-input"] {
    width: 100%;
    height: calc(var(--ui-spacing) * 10);
    padding-inline: calc(var(--ui-spacing) * 3);
    border: 0;
    border-bottom: 1px solid var(--ui-border);
    border-radius: 0;
    background: transparent;
    color: inherit;
    font: inherit;
    outline: none;

    &::placeholder {
      color: var(--ui-muted-foreground);
    }
  }

  [data-slot="command-list"] {
    max-height: 18rem;
    padding: var(--ui-spacing);
    overflow-y: auto;
    overscroll-behavior: contain;
  }

  [data-slot="listbox"] {
    display: flex;
    flex-direction: column;
    width: 16rem;
    max-width: 100%;
    padding: var(--ui-spacing);
    border: 1px solid var(--ui-input);
    border-radius: calc(var(--ui-radius) * 1.5);
    background: var(--ui-background);
    font-size: var(--ui-font-size);
  }

  [data-slot="navigation-menu"] {
    position: relative;
  }

  [data-slot="navigation-menu-list"] {
    display: flex;
    flex-wrap: wrap;
    align-items: center;
    gap: 2px;
    margin: 0;
    padding: 0;
    list-style: none;

    &[data-orientation="vertical"] {
      flex-direction: column;
      align-items: stretch;
    }
  }

  :is(
    [data-slot="navigation-menu-trigger"],
    [data-slot="navigation-menu-link"]:not(
      [data-slot="navigation-menu-content"] *
    )
  ) {
    display: inline-flex;
    align-items: center;
    gap: calc(var(--ui-spacing) * 1.5);
    height: calc(var(--ui-spacing) * 8);
    padding-inline: calc(var(--ui-spacing) * 3);
    border: 0;
    border-radius: var(--ui-radius);
    background: transparent;
    color: var(--ui-foreground);
    font: inherit;
    font-size: var(--ui-font-size);
    font-weight: 500;
    text-decoration: none;
    white-space: nowrap;
    cursor: pointer;

    &:is(:hover, [data-open], [data-current]) {
      background: var(--ui-muted);
    }

    &[data-current] {
      box-shadow: inset 0 -2px var(--ui-ring);
    }
  }

  [data-slot="navigation-menu-viewport"] {
    width: var(--viewport-width);
    height: var(--viewport-height);
    padding: 0;
    overflow: hidden;

    & [data-slot="navigation-menu-content"]:not([popover]) {
      position: absolute;
      inset-block-start: 0;
      inset-inline-start: 0;
    }
  }

  [data-slot="navigation-menu-content"] {
    width: max-content;
    max-width: calc(100vw - 3rem);
    padding: var(--ui-spacing);
    outline: none;

    & ul {
      display: flex;
      flex-direction: column;
      width: 16rem;
      margin: 0;
      padding: 0;
      list-style: none;
    }

    & [data-slot="navigation-menu-link"] {
      display: flex;
      flex-direction: column;
      gap: 2px;
      padding: calc(var(--ui-spacing) * 2);
      border-radius: max(0px, calc(var(--ui-radius) * 1.5 - var(--ui-spacing)));
      color: var(--ui-foreground);
      font-size: var(--ui-font-size);
      font-weight: 500;
      text-decoration: none;
      outline-offset: -4px;

      &:is(:hover, [data-highlighted]) {
        background: var(--ui-muted);
      }

      & > :not(:first-child) {
        color: var(--ui-muted-foreground);
        font-size: calc(var(--ui-font-size) - 0.0625rem);
        font-weight: 400;
        line-height: var(--ui-line-height);
      }
    }
  }

  [data-slot="tabs"] {
    display: flex;
    flex-direction: column;

    &[data-orientation="vertical"] {
      flex-direction: row;
    }
  }

  [data-slot="tabs-list"] {
    display: flex;
    border-bottom: 1px solid var(--ui-border);

    &[data-orientation="vertical"] {
      flex-direction: column;
      border-bottom: 0;
      border-inline-end: 1px solid var(--ui-border);
    }
  }

  [data-slot="tabs-tab"] {
    display: inline-flex;
    align-items: center;
    gap: calc(var(--ui-spacing) * 1.5);
    height: calc(var(--ui-spacing) * 8);
    margin-bottom: -1px;
    padding-inline: calc(var(--ui-spacing) * 3);
    border: 0;
    border-bottom: 2px solid transparent;
    border-radius: 0;
    background: none;
    color: var(--ui-muted-foreground);
    font: inherit;
    font-size: var(--ui-font-size);
    font-weight: 500;
    cursor: pointer;

    &:hover:not([data-disabled]) {
      color: var(--ui-foreground);
    }

    &[data-selected] {
      border-color: var(--ui-foreground);
      color: var(--ui-foreground);
    }

    &[data-disabled] {
      opacity: 0.5;
      cursor: not-allowed;
    }

    &[data-orientation="vertical"] {
      margin-bottom: 0;
      margin-inline-end: -1px;
      border-bottom: 0;
      border-inline-end: 2px solid transparent;

      &[data-selected] {
        border-color: var(--ui-foreground);
      }
    }
  }

  [data-slot="tabs-panel"] {
    font-size: var(--ui-font-size);

    &:not([hidden]) {
      padding-block-start: calc(var(--ui-spacing) * 3);
    }

    &[data-orientation="vertical"]:not([hidden]) {
      padding-block-start: 0;
      padding-inline-start: calc(var(--ui-spacing) * 3);
    }
  }

  [data-slot="drawer-backdrop"][data-hidden] {
    display: none;
  }

  :is(
    [data-slot="dialog-backdrop"],
    [data-slot="alert-dialog-backdrop"],
    [data-slot="drawer-backdrop"]
  ) {
    position: fixed;
    inset: 0;
    z-index: 50;
    width: auto;
    height: auto;
    margin: 0;
    padding: 0;
    border: 0;
    background: var(--ui-overlay);
  }

  /* Matches what the drawer sets once it runs, so a drawer open in server HTML doesn't sit in the page first. */
  [data-slot="drawer-viewport"] {
    position: fixed;
    inset: 0;
    z-index: 50;
    display: flex;
    flex-direction: column;
    justify-content: flex-end;
    pointer-events: none;

    &[data-side="top"] {
      justify-content: flex-start;
    }

    &:is([data-side="left"], [data-side="right"]) {
      flex-direction: row;
    }

    /* Physical margins, since a left drawer stays on the left in right-to-left pages. */
    &[data-side="left"] > * {
      margin-right: auto;
    }

    &[data-side="right"] > * {
      margin-left: auto;
    }

    & > * {
      pointer-events: auto;
    }
  }

  :is([data-slot="dialog-content"], [data-slot="alert-dialog-content"]) {
    position: fixed;
    inset: 0;
    z-index: 50;
    display: flex;
    flex-direction: column;
    gap: calc(var(--ui-spacing) * 4);
    width: min(28rem, calc(100% - 2rem));
    height: fit-content;
    max-height: calc(100dvh - 2rem);
    margin: auto;
    padding: calc(var(--ui-spacing) * 6);
    overflow-y: auto;
    overscroll-behavior: contain;
    border: 1px solid var(--ui-border);
    border-radius: calc(var(--ui-radius) * 1.5);
    background: var(--ui-background);
    box-shadow: var(--ui-shadow);
    color: var(--ui-foreground);
    font-size: var(--ui-font-size);
    outline: none;

    /* A sheet places the dialog by its top, so the centering inset and margins come off. */
    &[data-presentation="sheet"] {
      inset: auto;
      margin-block: 0;
      border-end-start-radius: 0;
      border-end-end-radius: 0;
    }
  }

  /* A viewport scrolls the whole dialog over the page, so the dialog grows as tall as its content. */
  [data-slot="dialog-viewport"][data-presentation="dialog"] {
    position: fixed;
    inset: 0;
    z-index: 50;
    display: flex;
    width: auto;
    height: auto;
    max-width: none;
    max-height: none;
    margin: 0;
    padding: 1rem;
    overflow-y: auto;
    overscroll-behavior: contain;
    border: 0;
    background: none;

    & [data-slot="dialog-content"][data-viewport] {
      position: static;
      flex: none;
      max-height: none;
      overflow-y: visible;
    }
  }

  [data-slot="drawer-content"] {
    position: relative;
    display: flex;
    flex-direction: column;
    gap: calc(var(--ui-spacing) * 4);
    width: 100%;
    max-height: 85dvh;
    padding: calc(var(--ui-spacing) * 6);
    border: 1px solid var(--ui-border);
    background: var(--ui-background);
    box-shadow: var(--ui-shadow);
    color: var(--ui-foreground);
    font-size: var(--ui-font-size);
    line-height: var(--ui-line-height);
    outline: none;

    /* Covers the gap a drag past the edge would open. */
    &::after {
      position: absolute;
      background: inherit;
      content: "";
    }

    &:is([data-side="bottom"], [data-side="top"]) {
      max-width: 32rem;
      height: fit-content;
      margin-inline: auto;

      &::after {
        inset-inline: -1px;
        height: 6rem;
      }
    }

    &[data-side="bottom"] {
      border-bottom: 0;
      border-start-start-radius: calc(var(--ui-radius) * 1.5);
      border-start-end-radius: calc(var(--ui-radius) * 1.5);

      &::after {
        top: 100%;
      }
    }

    &[data-side="top"] {
      border-top: 0;
      border-end-start-radius: calc(var(--ui-radius) * 1.5);
      border-end-end-radius: calc(var(--ui-radius) * 1.5);

      &::after {
        bottom: 100%;
      }
    }

    &:is([data-side="left"], [data-side="right"]) {
      width: 20rem;
      max-width: 85vw;
      height: 100%;
      max-height: none;

      &::after {
        inset-block: 0;
        width: 6rem;
      }
    }

    &[data-side="left"]::after {
      right: 100%;
    }

    &[data-side="right"]::after {
      left: 100%;
    }
  }

  /* Copies of a sheet's background below it cover the gap a drag past its
     largest snap point opens, close enough to meet a sheet one item tall. A
     shadow, since the sheet's own scrolling would clip an ::after. */
  :is(
      [data-slot="menu-content"],
      [data-slot="select-content"],
      [data-slot="combobox-content"],
      [data-slot="autocomplete-content"],
      [data-slot="popover-content"],
      [data-slot="date-picker-content"],
      [data-slot="dialog-content"],
      [data-slot="alert-dialog-content"]
    )[data-presentation="sheet"]:not([data-nested]) {
    border-bottom: 0;
    box-shadow:
      0 1.5rem 0 var(--ui-background),
      0 3rem 0 var(--ui-background),
      0 4.5rem 0 var(--ui-background),
      0 6rem 0 var(--ui-background),
      var(--ui-shadow);
  }

  :is(
    [data-slot="dialog-title"],
    [data-slot="alert-dialog-title"],
    [data-slot="drawer-title"]
  ) {
    margin: 0;
    font-size: calc(var(--ui-font-size) + 0.125rem);
    font-weight: 600;
  }

  :is(
    [data-slot="dialog-description"],
    [data-slot="alert-dialog-description"],
    [data-slot="drawer-description"]
  ) {
    margin: calc(var(--ui-spacing) * -2) 0 0;
    color: var(--ui-muted-foreground);
  }

  /* Drawn only when a part has no icon of its own. */
  :is(
      [data-slot="calendar-previous"],
      [data-slot="calendar-next"],
      [data-slot="carousel-previous"],
      [data-slot="carousel-next"],
      [data-slot="pagination-previous"],
      [data-slot="pagination-next"],
      [data-slot="tree-indicator"],
      [data-slot="password-input-toggle"],
      [data-slot="date-picker-trigger"],
      [data-slot="date-picker-clear"],
      [data-slot="color-picker-eye-dropper"],
      [data-slot="file-input-item-remove"],
      [data-slot="token-input-token-remove"],
      [data-slot="toast-close"],
      [data-slot="otp-input-separator"]
    ):not(:has(svg))::before {
    content: "";
    flex-shrink: 0;
    width: var(--ui-icon-size, 1rem);
    height: var(--ui-icon-size, 1rem);
    background: currentColor;
    mask: var(--ui-icon) center / contain no-repeat;
  }

  :is(
    [data-slot="calendar-previous"],
    [data-slot="calendar-next"],
    [data-slot="carousel-previous"],
    [data-slot="carousel-next"],
    [data-slot="pagination-previous"],
    [data-slot="pagination-next"],
    [data-slot="tree-indicator"]
  ) {
    --ui-icon: var(--ui-icon-chevron);
  }

  :is(
    [data-slot="calendar-previous"],
    [data-slot="carousel-previous"],
    [data-slot="pagination-previous"]
  )::before {
    rotate: 90deg;
  }

  :is(
    [data-slot="calendar-next"],
    [data-slot="carousel-next"],
    [data-slot="pagination-next"]
  )::before {
    rotate: -90deg;
  }

  :is(
      [data-slot="calendar-previous"],
      [data-slot="carousel-previous"],
      [data-slot="pagination-previous"]
    ):is([dir="rtl"] *)::before {
    rotate: -90deg;
  }

  :is(
      [data-slot="calendar-next"],
      [data-slot="carousel-next"],
      [data-slot="pagination-next"]
    ):is([dir="rtl"] *)::before {
    rotate: 90deg;
  }

  [data-slot="carousel"][data-orientation="vertical"]
    [data-slot="carousel-previous"]::before {
    rotate: 180deg;
  }

  [data-slot="carousel"][data-orientation="vertical"]
    [data-slot="carousel-next"]::before {
    rotate: none;
  }

  [data-slot="password-input-toggle"] {
    --ui-icon: var(--ui-icon-eye);

    &[data-visible] {
      --ui-icon: var(--ui-icon-eye-off);
    }
  }

  [data-slot="date-picker-trigger"] {
    --ui-icon: var(--ui-icon-calendar);
  }

  [data-slot="color-picker-eye-dropper"] {
    --ui-icon: var(--ui-icon-pipette);
  }

  :is(
    [data-slot="date-picker-clear"],
    [data-slot="file-input-item-remove"],
    [data-slot="token-input-token-remove"],
    [data-slot="toast-close"]
  ) {
    --ui-icon: var(--ui-icon-x);
  }

  [data-slot="otp-input-separator"] {
    --ui-icon: var(--ui-icon-minus);
  }

  :is(
    [data-slot="carousel-previous"],
    [data-slot="carousel-next"],
    [data-slot="pagination-previous"],
    [data-slot="pagination-next"],
    [data-slot="pagination-link"],
    [data-slot="color-picker-eye-dropper"],
    [data-slot="file-input-trigger"],
    [data-slot="toast-action"],
    [data-slot="toolbar-button"],
    [data-slot="toolbar-link"]
  ) {
    display: inline-flex;
    flex-shrink: 0;
    align-items: center;
    justify-content: center;
    gap: calc(var(--ui-spacing) * 1.5);
    min-width: calc(var(--ui-spacing) * 8);
    height: calc(var(--ui-spacing) * 8);
    padding-inline: calc(var(--ui-spacing) * 3);
    border: 1px solid var(--ui-input);
    border-radius: var(--ui-radius);
    background: var(--ui-background);
    color: var(--ui-foreground);
    font: inherit;
    font-size: var(--ui-font-size);
    font-weight: 500;
    font-variant-numeric: tabular-nums;
    text-decoration: none;
    white-space: nowrap;
    cursor: pointer;
    user-select: none;

    &:hover:not([data-disabled]) {
      background: var(--ui-muted);
    }

    &[data-disabled] {
      opacity: 0.5;
      cursor: not-allowed;
    }

    &[data-variant="solid"] {
      border-color: var(--ui-primary);
      background: var(--ui-primary);
      color: var(--ui-primary-foreground);

      &:hover:not([data-disabled]) {
        background: color-mix(
          in oklab,
          var(--ui-primary) 85%,
          var(--ui-background)
        );
      }
    }
  }

  :is(
    [data-slot="carousel-previous"],
    [data-slot="carousel-next"],
    [data-slot="pagination-previous"],
    [data-slot="pagination-next"],
    [data-slot="color-picker-eye-dropper"]
  ):not(:has(:not(svg, [data-slot="visually-hidden"]))) {
    width: calc(var(--ui-spacing) * 8);
    padding: 0;
  }

  /* Small icon buttons that sit inside another part, so they have no border of their own. */
  :is(
    [data-slot="calendar-previous"],
    [data-slot="calendar-next"],
    [data-slot="date-picker-trigger"],
    [data-slot="date-picker-clear"],
    [data-slot="password-input-toggle"],
    [data-slot="input-clear"],
    [data-slot="file-input-item-remove"],
    [data-slot="toast-close"]
  ) {
    display: inline-flex;
    flex-shrink: 0;
    align-items: center;
    justify-content: center;
    width: calc(var(--ui-spacing) * 7);
    height: calc(var(--ui-spacing) * 7);
    padding: 0;
    border: 0;
    border-radius: max(0px, calc(var(--ui-radius) - 2px));
    background: transparent;
    color: var(--ui-muted-foreground);
    font: inherit;
    cursor: pointer;

    &:hover:not([data-disabled]) {
      background: var(--ui-muted);
      color: var(--ui-foreground);
    }

    &[data-disabled] {
      opacity: 0.5;
      cursor: not-allowed;
    }
  }

  :is(
    [data-slot="date-picker-trigger"],
    [data-slot="date-picker-clear"],
    [data-slot="password-input-toggle"],
    [data-slot="input-clear"]
  ) {
    width: calc(var(--ui-spacing) * 6);
    height: calc(var(--ui-spacing) * 6);
  }

  [data-slot="date-picker-clear"][data-empty],
  [data-slot="input-clear"]:not([data-filled]) {
    visibility: hidden;
  }

  /* Inputs made of a box around their own parts. */
  :is(
    [data-slot="date-input"],
    [data-slot="time-input"],
    [data-slot="password-input"],
    [data-slot="input-group"]
  ) {
    display: inline-flex;
    align-items: center;
    gap: calc(var(--ui-spacing) * 1);
    min-width: 0;
    height: calc(var(--ui-spacing) * 8);
    padding-inline: calc(var(--ui-spacing) * 2.5);
    border: 1px solid var(--ui-input);
    border-radius: var(--ui-radius);
    background: var(--ui-background);
    color: var(--ui-foreground);
    font-size: var(--ui-font-size);

    &:has(:focus-visible) {
      border-color: var(--ui-ring-border);
      outline: 4px solid var(--ui-ring);
    }

    &:is([data-invalid], :has([aria-invalid="true"])) {
      border-color: var(--ui-destructive);
    }

    &:is([data-disabled], :has(input:disabled)) {
      opacity: 0.5;
      cursor: not-allowed;
    }
  }

  :is([data-slot="date-input"], [data-slot="time-input"]) {
    align-self: flex-start;
    gap: 0;
    font-variant-numeric: tabular-nums;
  }

  :is([data-slot="date-input-segment"], [data-slot="time-input-segment"]) {
    &[data-type="literal"] {
      padding-inline: 1px;
      color: var(--ui-muted-foreground);
      white-space: pre;
    }

    &:not([data-type="literal"]) {
      width: calc(2ch + 4px);
      height: calc(var(--ui-spacing) * 5.5);
      padding: 0 2px;
      border: 0;
      border-radius: calc(var(--ui-radius) / 2);
      background: transparent;
      color: inherit;
      font: inherit;
      text-align: center;
      caret-color: transparent;
      outline: none;

      &::placeholder {
        color: var(--ui-muted-foreground);
      }

      &::selection {
        background: transparent;
      }

      &:focus {
        background: var(--ui-primary);
        color: var(--ui-primary-foreground);

        &::placeholder {
          color: var(--ui-primary-foreground);
        }

        /* A page's own ::selection color would paint the text in the fill's color. */
        &::selection {
          color: var(--ui-primary-foreground);
        }
      }
    }

    &[data-type="year"] {
      width: calc(4ch + 4px);
    }

    &[data-type="dayPeriod"] {
      width: calc(2.6ch + 4px);
    }
  }

  [data-slot="password-input"] {
    display: flex;
    padding-inline-end: calc(var(--ui-spacing) * 1);
  }

  [data-slot="input-group"] {
    display: flex;
    color: var(--ui-muted-foreground);

    &:has([data-slot="input-clear"]) {
      padding-inline-end: calc(var(--ui-spacing) * 1);
    }

    & [data-slot="input"] {
      flex: 1;
      height: 100%;
      padding: 0;
      border: 0;
      background: transparent;
      color: var(--ui-foreground);
      outline: none;
    }

    /* The group dims itself when its field is disabled. */
    & :is([data-slot="input"], [data-slot="textarea"]) {
      opacity: 1;
    }
  }

  [data-slot="password-input-control"] {
    flex: 1;
    min-width: 0;
    height: 100%;
    padding: 0;
    border: 0;
    background: transparent;
    color: inherit;
    font: inherit;
    outline: none;

    &::placeholder {
      color: var(--ui-muted-foreground);
    }
  }

  [data-slot="date-picker"] {
    display: inline-flex;
    flex-direction: column;
    gap: calc(var(--ui-spacing) * 1.5);
    width: 14rem;
    max-width: 100%;
  }

  [data-slot="date-picker-input"] {
    width: 100%;
    min-width: 0;
    height: calc(var(--ui-spacing) * 8);
    padding-inline: calc(var(--ui-spacing) * 2.5);
    border: 1px solid var(--ui-input);
    border-radius: var(--ui-radius);
    background: var(--ui-background);
    color: var(--ui-foreground);
    font: inherit;
    font-size: var(--ui-font-size);
    font-variant-numeric: tabular-nums;

    &::placeholder {
      color: var(--ui-muted-foreground);
    }

    &:focus-visible {
      border-color: var(--ui-ring-border);
    }

    &[aria-invalid="true"] {
      border-color: var(--ui-destructive);
    }

    &[data-disabled] {
      opacity: 0.5;
      cursor: not-allowed;
    }
  }

  /* The trigger and clear button right after the input sit inside the input's end. */
  :not([data-slot="field"]):has(
    > [data-slot="date-picker-input"]
      + :is([data-slot="date-picker-trigger"], [data-slot="date-picker-clear"])
  ),
  :not([data-slot="field"]):has(
    > ui-date-picker-input + :is(ui-date-picker-trigger, ui-date-picker-clear)
  ) {
    display: flex;
    align-items: center;

    & > [data-slot="date-picker-input"],
    & > * > [data-slot="date-picker-input"] {
      flex: 1;
      padding-inline-end: calc(var(--ui-spacing) * 8);
    }

    /* The Date Picker stacks its parts. Here they share a row, and the hint takes the next one. */
    &[data-slot="date-picker"]:not([data-mode="range"]) {
      flex-flow: row wrap;
      column-gap: 0;

      /* With no width of its own to start from, the row would have room for the hint. */
      & > [data-slot="date-picker-input"],
      & > * > [data-slot="date-picker-input"] {
        flex-basis: calc(var(--ui-spacing) * 8);
      }

      & > [data-slot="date-picker-hint"] {
        flex-basis: 100%;
      }
    }

    /* The last button's end margin gives back the step its start margin takes beyond its width. */
    & > [data-slot="date-picker-trigger"],
    & > * > [data-slot="date-picker-trigger"] {
      position: relative;
      margin-inline: calc(var(--ui-spacing) * -7) var(--ui-spacing);
    }

    &:has([data-slot="date-picker-clear"]) {
      & > [data-slot="date-picker-input"],
      & > * > [data-slot="date-picker-input"] {
        padding-inline-end: calc(var(--ui-spacing) * 14);
      }

      & > [data-slot="date-picker-clear"],
      & > * > [data-slot="date-picker-clear"] {
        position: relative;
        margin-inline-start: calc(var(--ui-spacing) * -13);
      }

      & > [data-slot="date-picker-trigger"],
      & > * > [data-slot="date-picker-trigger"] {
        margin-inline-start: 0;
      }

      &:not(:has([data-slot="date-picker-trigger"])) {
        & > [data-slot="date-picker-clear"],
        & > * > [data-slot="date-picker-clear"] {
          margin-inline: calc(var(--ui-spacing) * -7) var(--ui-spacing);
        }
      }

      /* Written trigger first, the trigger takes the offset and the clear button follows it. */
      &:has(
        > :is([data-slot="date-picker-trigger"], ui-date-picker-trigger)
          ~ :is([data-slot="date-picker-clear"], ui-date-picker-clear)
      ) {
        & > [data-slot="date-picker-trigger"],
        & > * > [data-slot="date-picker-trigger"] {
          margin-inline: calc(var(--ui-spacing) * -13) 0;
        }

        & > [data-slot="date-picker-clear"],
        & > * > [data-slot="date-picker-clear"] {
          margin-inline: 0 var(--ui-spacing);
        }
      }
    }
  }

  [data-slot="date-picker-hint"] {
    color: var(--ui-muted-foreground);
    font-size: calc(var(--ui-font-size) - 0.0625rem);
    font-variant-numeric: tabular-nums;
  }

  [data-slot="otp-input"] {
    display: inline-flex;
    align-items: center;
    gap: calc(var(--ui-spacing) * 2);
  }

  [data-slot="otp-input-group"] {
    display: flex;
  }

  [data-slot="otp-input-slot"] {
    position: relative;
    display: grid;
    place-items: center;
    width: calc(var(--ui-spacing) * 8);
    height: calc(var(--ui-spacing) * 8);
    border: 1px solid var(--ui-input);
    background: var(--ui-background);
    color: var(--ui-foreground);
    font-size: var(--ui-font-size);
    font-variant-numeric: tabular-nums;

    & + & {
      margin-inline-start: -1px;
    }

    &:first-child {
      border-start-start-radius: var(--ui-radius);
      border-end-start-radius: var(--ui-radius);
    }

    &:last-child {
      border-start-end-radius: var(--ui-radius);
      border-end-end-radius: var(--ui-radius);
    }

    &[data-active] {
      z-index: 1;
      border-color: var(--ui-ring-border);
      outline: 4px solid var(--ui-ring);
    }

    &[data-fake-caret]:empty::after {
      width: 1px;
      height: 1em;
      background: currentColor;
      content: "";
    }

    &[data-disabled] {
      opacity: 0.5;
    }
  }

  [data-slot="otp-input"]:has([aria-invalid="true"])
    [data-slot="otp-input-slot"] {
    border-color: var(--ui-destructive);
  }

  [data-slot="otp-input-separator"] {
    display: flex;
    color: var(--ui-muted-foreground);
  }

  [data-slot="token-input-editor"] {
    position: relative;
    display: block;
    width: 100%;
    min-height: calc(var(--ui-spacing) * 20);
    padding: calc(var(--ui-spacing) * 2) calc(var(--ui-spacing) * 2.5);
    border: 1px solid var(--ui-input);
    border-radius: var(--ui-radius);
    background: var(--ui-background);
    color: var(--ui-foreground);
    font-size: var(--ui-font-size);
    line-height: calc(var(--ui-spacing) * 6);

    &:focus-visible {
      border-color: var(--ui-ring-border);
    }

    &[data-empty]::before {
      position: absolute;
      color: var(--ui-muted-foreground);
      content: attr(aria-placeholder);
      pointer-events: none;
    }

    &[data-disabled] {
      opacity: 0.5;
      cursor: not-allowed;
    }
  }

  /* The editor keeps typed spaces, so a token template's indentation would show. */
  [data-slot="token-input-host"] {
    white-space: normal;
  }

  [data-slot="token-input-token"] {
    display: inline-flex;
    align-items: center;
    gap: calc(var(--ui-spacing) * 1);
    height: calc(var(--ui-spacing) * 5.5);
    padding-inline: calc(var(--ui-spacing) * 1.5);
    border: 1px solid var(--ui-input);
    border-radius: calc(var(--ui-radius) / 2);
    background: var(--ui-muted);
    font-size: calc(var(--ui-font-size) - 0.0625rem);
    line-height: 1;
    white-space: nowrap;
    vertical-align: 1px;

    &:has(
      [data-slot="token-input-token-remove"]:not(
        [data-disabled],
        [data-readonly]
      )
    ) {
      padding-inline-end: 2px;
    }

    &[data-selected] {
      border-color: var(--ui-foreground);
    }

    &:is([data-pending], [data-unresolved]) {
      color: var(--ui-muted-foreground);
    }
  }

  [data-slot="token-input-token-remove"] {
    --ui-icon-size: 0.75rem;
    display: inline-flex;
    align-items: center;
    justify-content: center;
    width: 1rem;
    height: 1rem;
    color: var(--ui-muted-foreground);
    cursor: pointer;

    &:hover {
      color: var(--ui-foreground);
    }

    &:is([data-disabled], [data-readonly]) {
      display: none;
    }
  }

  [data-slot="file-input"] {
    display: flex;
    flex-direction: column;
    gap: calc(var(--ui-spacing) * 3);
    width: 100%;
    max-width: 24rem;
  }

  [data-slot="file-input-dropzone"] {
    display: flex;
    flex-direction: column;
    align-items: center;
    gap: calc(var(--ui-spacing) * 1);
    padding: calc(var(--ui-spacing) * 8) calc(var(--ui-spacing) * 6);
    border: 1px dashed var(--ui-input);
    border-radius: var(--ui-radius);
    color: var(--ui-muted-foreground);
    font-size: var(--ui-font-size);
    text-align: center;

    & > p {
      margin: 0;
    }

    & > p:first-of-type {
      color: var(--ui-foreground);
      font-weight: 500;
    }

    & > svg {
      width: 1.5rem;
      height: 1.5rem;
      margin-bottom: calc(var(--ui-spacing) * 2);
    }

    & > :has(> [data-slot="file-input-trigger"]),
    & > [data-slot="file-input-trigger"],
    & > ui-file-input-trigger > [data-slot="file-input-trigger"] {
      margin-top: calc(var(--ui-spacing) * 3);
    }

    &[data-dragging] {
      border-style: solid;
      border-color: var(--ui-foreground);
      background: var(--ui-muted);
    }

    &[data-drag-reject] {
      border-color: var(--ui-destructive);
      color: var(--ui-destructive);
    }

    &[data-disabled] {
      opacity: 0.5;
    }
  }

  [data-slot="file-input-list"] {
    display: flex;
    flex-direction: column;
    margin: 0;
    padding: 0;
    border: 1px solid var(--ui-border);
    border-radius: var(--ui-radius);
    font-size: var(--ui-font-size);
    list-style: none;

    &:not(:has([data-slot="file-input-item"])) {
      display: none;
    }
  }

  [data-slot="file-input-item"] {
    display: flex;
    align-items: center;
    gap: calc(var(--ui-spacing) * 2);
    min-height: calc(var(--ui-spacing) * 9);
    padding-inline: calc(var(--ui-spacing) * 3) calc(var(--ui-spacing) * 1);

    & + & {
      border-top: 1px solid var(--ui-border);
    }

    & > :first-of-type:not(svg, [data-slot]) {
      flex: 1;
      min-width: 0;
      overflow: hidden;
      text-overflow: ellipsis;
      white-space: nowrap;
    }

    & > :not(:first-of-type):not([data-slot], svg) {
      color: var(--ui-muted-foreground);
      font-size: calc(var(--ui-font-size) - 0.0625rem);
      font-variant-numeric: tabular-nums;
    }

    & > svg {
      color: var(--ui-muted-foreground);
    }
  }

  [data-slot="calendar"] {
    display: inline-grid;
    grid-template-columns: auto 1fr auto;
    align-items: center;
    gap: calc(var(--ui-spacing) * 2) 0;
    padding: calc(var(--ui-spacing) * 3);
    border: 1px solid var(--ui-border);
    border-radius: calc(var(--ui-radius) * 1.5);
    background: var(--ui-background);
    color: var(--ui-foreground);
    font-size: var(--ui-font-size);

    &
      > :not(
        :has(
          > :is([data-slot="calendar-previous"], [data-slot="calendar-next"])
        )
      ):not(
        [data-slot="calendar-heading"],
        [data-slot="calendar-previous"],
        [data-slot="calendar-next"]
      ) {
      grid-column: 1 / -1;
    }

    /* A header that wraps the buttons and heading, like the default one, still lays them out in a row.
       Web components keep each button in its own element. */
    &
      > :has(> :is([data-slot="calendar-previous"], ui-calendar-previous)):has(
        > :is([data-slot="calendar-next"], ui-calendar-next)
      ) {
      display: contents;
    }

    &[data-disabled] {
      opacity: 0.5;
    }
  }

  [data-slot="calendar-heading"] {
    margin: 0;
    font-size: var(--ui-font-size);
    font-weight: 600;
    text-align: center;
  }

  [data-slot="calendar-grid"] {
    border-collapse: collapse;

    &:not(table) {
      display: flex;
      flex-direction: column;
    }

    & :is(th, td) {
      padding: 0;
    }
  }

  :is([data-slot="calendar-weekdays"], [data-slot="calendar-week"]):not(tr) {
    display: flex;
  }

  :is([data-slot="calendar-weekday"], [data-slot="calendar-day"]) {
    display: inline-flex;
    align-items: center;
    justify-content: center;
    width: calc(var(--ui-spacing) * 8.5);
    height: calc(var(--ui-spacing) * 8.5);
    padding: 0;
    border: 0;
    font-size: var(--ui-font-size);
    text-align: center;
  }

  :is(th, td):is([data-slot="calendar-weekday"], [data-slot="calendar-day"]) {
    display: table-cell;
    vertical-align: middle;
  }

  [data-slot="calendar-weekday"] {
    height: calc(var(--ui-spacing) * 7);
    color: var(--ui-muted-foreground);
    font-size: calc(var(--ui-font-size) - 0.0625rem);
    font-weight: 400;

    & abbr {
      text-decoration: none;
    }
  }

  [data-slot="calendar-day"] {
    border-radius: var(--ui-radius);
    font-variant-numeric: tabular-nums;
    cursor: pointer;
    user-select: none;

    &:hover:not(
        [data-outside],
        [data-disabled],
        [data-unavailable],
        [data-selected]
      ) {
      background: var(--ui-muted);
    }

    &[data-today] {
      font-weight: 600;
      text-decoration: underline;
      text-underline-offset: 0.25em;
    }

    &:is([data-outside], [data-disabled]) {
      color: var(--ui-muted-foreground);
      cursor: default;
    }

    &[data-disabled] {
      opacity: 0.5;
    }

    &[data-unavailable] {
      color: var(--ui-muted-foreground);
      text-decoration: line-through;
      cursor: not-allowed;
    }

    &[data-range-middle] {
      border-radius: 0;
      background: var(--ui-muted);
      box-shadow:
        inset 0 2px var(--ui-ring),
        inset 0 -2px var(--ui-ring);
    }

    &:is(
      [data-selected]:not([data-range-middle]),
      [data-range-start],
      [data-range-end]
    ) {
      background: var(--ui-primary);
      color: var(--ui-primary-foreground);
    }

    &[data-range-start]:not([data-range-end]) {
      border-start-end-radius: 0;
      border-end-end-radius: 0;
    }

    &[data-range-end]:not([data-range-start]) {
      border-start-start-radius: 0;
      border-end-start-radius: 0;
    }

    &:focus-visible {
      position: relative;
      z-index: 1;
    }
  }

  [data-slot="date-picker-content"] {
    display: grid;
    grid-template-columns: auto 1fr auto;
    align-items: center;
    gap: calc(var(--ui-spacing) * 2) 0;
    max-width: var(--available-width);
    max-height: var(--available-height);
    margin: 0;
    padding: calc(var(--ui-spacing) * 3);
    overflow-y: auto;
    overscroll-behavior: contain;
    border: 1px solid var(--ui-border);
    border-radius: calc(var(--ui-radius) * 1.5);
    background: var(--ui-background);
    box-shadow: var(--ui-shadow);
    color: var(--ui-foreground);
    font-size: var(--ui-font-size);
    outline: none;

    &
      > :not(
        :has(
          > :is([data-slot="calendar-previous"], [data-slot="calendar-next"])
        )
      ):not(
        [data-slot="calendar-heading"],
        [data-slot="calendar-previous"],
        [data-slot="calendar-next"]
      ) {
      grid-column: 1 / -1;
    }

    /* A header that wraps the buttons and heading, like the default one, still lays them out in a row.
       Web components keep each button in its own element. */
    &
      > :has(> :is([data-slot="calendar-previous"], ui-calendar-previous)):has(
        > :is([data-slot="calendar-next"], ui-calendar-next)
      ) {
      display: contents;
    }

    & [data-slot="calendar"] {
      padding: 0;
      border: 0;
    }
  }

  [data-slot="date-picker-preset"] {
    height: calc(var(--ui-spacing) * 7);
    padding-inline: calc(var(--ui-spacing) * 2.5);
    border: 1px solid var(--ui-input);
    border-radius: var(--ui-radius);
    background: var(--ui-background);
    color: inherit;
    font: inherit;
    cursor: pointer;

    &:hover,
    &[data-selected] {
      background: var(--ui-muted);
    }

    &[data-selected] {
      border-color: var(--ui-foreground);
    }
  }

  [data-slot="color-picker"] {
    --ui-checker: repeating-conic-gradient(
        var(--ui-muted) 0 25%,
        var(--ui-background) 0 50%
      )
      0 0 / 8px 8px;
    display: flex;
    flex-direction: column;
    gap: calc(var(--ui-spacing) * 3);
    width: 16rem;
    max-width: 100%;

    & > div:not([data-slot]) {
      display: flex;
      align-items: center;
      gap: calc(var(--ui-spacing) * 2);

      & > div:not([data-slot]) {
        display: flex;
        flex: 1;
        flex-direction: column;
        gap: calc(var(--ui-spacing) * 3);
        min-width: 0;
      }
    }
  }

  [data-slot="color-picker-area"] {
    position: relative;
    height: 10rem;
    border-radius: var(--ui-radius);
    background: var(--color-area-background, var(--ui-checker));
    box-shadow: inset 0 0 0 1px var(--ui-border);
    cursor: crosshair;
    touch-action: none;

    &[data-disabled] {
      opacity: 0.5;
      cursor: not-allowed;
    }
  }

  [data-slot="color-picker-slider"] {
    position: relative;
    height: 0.75rem;
    border-radius: calc(var(--ui-radius) * 999);
    background: var(--color-slider-background);
    box-shadow: inset 0 0 0 1px var(--ui-border);
    touch-action: none;

    &[data-channel="alpha"] {
      background: var(--color-slider-background), var(--ui-checker);
    }

    &[data-orientation="vertical"] {
      width: 0.75rem;
      height: 10rem;
    }

    &[data-disabled] {
      opacity: 0.5;
    }
  }

  :is(
    [data-slot="color-picker-area-thumb"],
    [data-slot="color-picker-slider-thumb"]
  ) {
    width: 1rem;
    height: 1rem;
    border: 2px solid oklch(1 0 0);
    border-radius: calc(var(--ui-radius) * 999);
    background: var(--color-picker-color);
    box-shadow: 0 0 0 1px oklch(0 0 0 / 0.4);
    translate: -50% -50%;

    &:is([dir="rtl"] *) {
      translate: 50% -50%;
    }

    &[data-out-of-gamut] {
      border-style: dashed;
    }
  }

  [data-slot="color-picker-slider-thumb"] {
    &[data-orientation="horizontal"] {
      top: 50%;
      translate: calc(var(--color-slider-thumb-position) * -1) -50%;

      &:is([dir="rtl"] *) {
        translate: var(--color-slider-thumb-position) -50%;
      }
    }

    &[data-orientation="vertical"] {
      left: 50%;
      translate: -50% var(--color-slider-thumb-position);
    }
  }

  :is(
    [data-slot="color-picker-swatch"],
    [data-slot="color-picker-swatch-item"]
  ) {
    flex-shrink: 0;
    width: calc(var(--ui-spacing) * 8);
    height: calc(var(--ui-spacing) * 8);
    padding: 0;
    border: 0;
    border-radius: var(--ui-radius);
    background:
      linear-gradient(var(--color-picker-color), var(--color-picker-color)),
      var(--ui-checker);
    box-shadow: inset 0 0 0 1px oklch(0 0 0 / 0.1);
  }

  [data-slot="color-picker-swatches"] {
    display: grid;
    grid-template-columns: repeat(8, 1fr);
    gap: calc(var(--ui-spacing) * 2);
  }

  [data-slot="color-picker-swatch-item"] {
    width: auto;
    height: auto;
    aspect-ratio: 1;
    cursor: pointer;

    &[data-selected] {
      outline: 2px solid var(--ui-foreground);
      outline-offset: 2px;
    }

    &:focus-visible {
      outline: 4px solid var(--ui-ring);
      outline-offset: 2px;
    }
  }

  :is(
    [data-slot="color-picker-input"],
    [data-slot="color-picker-channel-input"]
  ) {
    width: 100%;
    min-width: 0;
    height: calc(var(--ui-spacing) * 8);
    padding-inline: calc(var(--ui-spacing) * 2.5);
    border: 1px solid var(--ui-input);
    border-radius: var(--ui-radius);
    background: var(--ui-background);
    color: var(--ui-foreground);
    font: inherit;
    font-family: var(--ui-font-mono);
    font-size: var(--ui-font-size);

    &:focus-visible {
      border-color: var(--ui-ring-border);
    }
  }

  [data-slot="color-picker-channel-input"] {
    font-family: inherit;
    font-variant-numeric: tabular-nums;
  }

  [data-slot="image-cropper"] {
    display: flex;
    flex-direction: column;
    gap: calc(var(--ui-spacing) * 3);
    width: 100%;
    max-width: 28rem;
  }

  [data-slot="image-cropper-viewport"] {
    position: relative;
    aspect-ratio: var(--image-cropper-aspect-ratio, 32 / 21);
    overflow: hidden;
    border-radius: var(--ui-radius);
    background: var(--ui-muted);
    touch-action: none;

    &[data-mode="frame"] {
      aspect-ratio: 1;
      padding: calc(var(--ui-spacing) * 6);
      background: oklch(0.145 0 0);
    }

    &[data-disabled] {
      opacity: 0.5;
    }
  }

  [data-slot="image-cropper-image"] {
    display: block;
    width: 100%;
    height: 100%;
    object-fit: contain;
  }

  [data-slot="image-cropper-selection"] {
    outline: 1px solid oklch(1 0 0);
    box-shadow: 0 0 0 100vmax oklch(0 0 0 / 0.5);

    &[data-shape="circle"] {
      border-radius: 50%;
    }

    &:focus-visible {
      outline: 2px solid oklch(1 0 0);
    }
  }

  [data-slot="image-cropper-grid"] {
    --ui-grid-line: oklch(1 0 0 / 0.6);
    position: absolute;
    inset: 0;
    border-radius: inherit;
    background:
      linear-gradient(
        to right,
        transparent calc(100% / 3 - 0.5px),
        var(--ui-grid-line) 0 calc(100% / 3 + 0.5px),
        transparent 0 calc(200% / 3 - 0.5px),
        var(--ui-grid-line) 0 calc(200% / 3 + 0.5px),
        transparent 0
      ),
      linear-gradient(
        to bottom,
        transparent calc(100% / 3 - 0.5px),
        var(--ui-grid-line) 0 calc(100% / 3 + 0.5px),
        transparent 0 calc(200% / 3 - 0.5px),
        var(--ui-grid-line) 0 calc(200% / 3 + 0.5px),
        transparent 0
      );
    pointer-events: none;
    visibility: hidden;

    &[data-dragging] {
      visibility: visible;
    }
  }

  [data-slot="image-cropper-handle"] {
    width: 1.5rem;
    height: 1.5rem;
    translate: -50% -50%;

    &::after {
      position: absolute;
      inset: calc(50% - 0.3125rem);
      background: oklch(1 0 0);
      box-shadow: 0 0 0 1px oklch(0 0 0 / 0.4);
      content: "";
    }

    &:focus-visible {
      outline: none;

      &::after {
        outline: 4px solid var(--ui-ring);
      }
    }
  }

  [data-slot="carousel"] {
    display: grid;
    grid-template-columns: auto minmax(0, 1fr) auto;
    align-items: center;
    gap: calc(var(--ui-spacing) * 3) calc(var(--ui-spacing) * 2);
    width: 100%;
    max-width: 28rem;

    & > :is([data-slot="carousel-viewport"], ui-carousel-viewport) {
      grid-row: 1;
      grid-column: 2;
    }

    & > :is([data-slot="carousel-previous"], ui-carousel-previous > *) {
      grid-row: 1;
      grid-column: 1;
    }

    & > :is([data-slot="carousel-next"], ui-carousel-next > *) {
      grid-row: 1;
      grid-column: 3;
    }

    & > [data-slot="carousel-indicator-group"] {
      grid-column: 2;
    }
  }

  [data-slot="carousel-viewport"] {
    overflow: hidden;
    scrollbar-width: none;
  }

  [data-slot="carousel-content"] {
    display: flex;
    gap: calc(var(--ui-spacing) * 4);

    &[data-orientation="vertical"] {
      flex-direction: column;
    }
  }

  [data-slot="carousel-item"] {
    flex: 0 0 100%;
    min-width: 0;
  }

  [data-slot="carousel-indicator-group"] {
    display: flex;
    justify-content: center;
    gap: calc(var(--ui-spacing) * 2);
  }

  [data-slot="carousel-indicator"] {
    width: 0.5rem;
    height: 0.5rem;
    padding: 0;
    border: 1px solid var(--ui-input);
    border-radius: calc(var(--ui-radius) * 999);
    background: var(--ui-background);
    cursor: pointer;

    &[data-selected] {
      border-color: var(--ui-primary);
      background: var(--ui-primary);
    }
  }

  [data-slot="pagination-list"] {
    display: flex;
    flex-wrap: wrap;
    align-items: center;
    margin: 0;
    padding: 0;
    list-style: none;
  }

  :is(
    [data-slot="pagination-link"],
    [data-slot="pagination-previous"],
    [data-slot="pagination-next"]
  ) {
    padding-inline: calc(var(--ui-spacing) * 2);
    border-color: transparent;
    background: transparent;

    &:is([aria-current="page"], [data-current]) {
      border-color: var(--ui-input);
      background: var(--ui-background);
    }
  }

  [data-slot="pagination-ellipsis"] {
    display: inline-flex;
    align-items: center;
    justify-content: center;
    width: calc(var(--ui-spacing) * 8);
    height: calc(var(--ui-spacing) * 8);
    color: var(--ui-muted-foreground);

    &:empty::before {
      content: "…";
    }
  }

  [data-slot="rating"] {
    display: inline-flex;
    gap: 2px;

    &[data-disabled] {
      opacity: 0.5;
    }
  }

  /* The star fills from the start edge up to --rating-fill, so half stars work. */
  [data-slot="rating-item"] {
    --ui-rating-direction: to right;
    --ui-rating-color: var(--ui-primary);
    position: relative;
    display: inline-flex;
    width: 1.25rem;
    height: 1.25rem;

    &:is([dir="rtl"] *) {
      --ui-rating-direction: to left;
    }

    &[data-highlighted] {
      --ui-rating-color: var(--ui-muted-foreground);
    }

    &::before {
      position: absolute;
      inset: 0;
      background: linear-gradient(
        var(--ui-rating-direction),
        var(--ui-rating-color) calc(var(--rating-fill, 0) * 100%),
        var(--ui-input) 0
      );
      content: "";
      mask: var(--ui-icon-star) center / contain no-repeat;
      pointer-events: none;
    }

    & > svg {
      width: 100%;
      height: 100%;
      visibility: hidden;
    }
  }

  [data-slot="rating-radio"] {
    position: absolute;
    inset: 0;
    border-radius: var(--ui-radius);
    cursor: pointer;

    [data-slot="rating"]:is([data-disabled], [data-readonly]) & {
      cursor: default;
    }
  }

  [data-slot="resizable"] {
    width: 100%;
    min-height: 12rem;
    overflow: hidden;
    border: 1px solid var(--ui-border);
    border-radius: var(--ui-radius);
    font-size: var(--ui-font-size);

    & & {
      min-height: 0;
      border: 0;
      border-radius: 0;
    }
  }

  [data-slot="resizable-panel"] {
    overflow: hidden;

    &:not(:has(> [data-slot="resizable"])) {
      padding: calc(var(--ui-spacing) * 4);
    }
  }

  [data-slot="resizable-handle"] {
    position: relative;
    z-index: 1;
    flex-shrink: 0;
    width: 1px;
    background: var(--ui-border);
    outline: none;
    cursor: col-resize;
    touch-action: none;

    &::before {
      position: absolute;
      inset: 0 -0.375rem;
      content: "";
    }

    &[aria-orientation="horizontal"] {
      width: auto;
      height: 1px;
      cursor: row-resize;

      &::before {
        inset: -0.375rem 0;
      }
    }

    &:is(:hover, [data-hovering], [data-dragging], :focus-visible) {
      background: var(--ui-foreground);
    }

    &:focus-visible {
      box-shadow: 0 0 0 3px var(--ui-ring);
    }

    &[data-disabled] {
      background: var(--ui-border);
      cursor: default;
    }
  }

  [data-slot="scroll-area"] {
    position: relative;
    overflow: hidden;
    border: 1px solid var(--ui-border);
    border-radius: var(--ui-radius);
    font-size: var(--ui-font-size);
  }

  [data-slot="scroll-area-viewport"] {
    width: 100%;
    height: 100%;
    border-radius: inherit;
    outline-offset: -4px;
  }

  [data-slot="scroll-area-content"] {
    padding: calc(var(--ui-spacing) * 3) calc(var(--ui-spacing) * 4);
  }

  [data-slot="scroll-area-scrollbar"] {
    display: flex;
    padding: 2px;
    visibility: hidden;

    &[data-orientation="vertical"] {
      flex-direction: column;
      width: 0.625rem;
    }

    &[data-orientation="horizontal"] {
      height: 0.625rem;
    }

    &:is([data-visible], [data-hovering], [data-scrolling]) {
      visibility: visible;
    }
  }

  [data-slot="scroll-area-thumb"] {
    position: relative;
    border-radius: calc(var(--ui-radius) * 999);
    background: var(--ui-input);

    &[data-dragging] {
      background: var(--ui-muted-foreground);
    }
  }

  [data-slot="segmented-control"] {
    position: relative;
    display: inline-flex;
    gap: 2px;
    padding: 2px;
    border: 1px solid var(--ui-border);
    border-radius: var(--ui-radius);
    background: var(--ui-muted);
    isolation: isolate;

    &[data-orientation="vertical"] {
      flex-direction: column;
    }

    &[data-disabled] {
      opacity: 0.5;
    }
  }

  [data-slot="segmented-control-item"] {
    position: relative;
    z-index: 1;
    display: inline-flex;
    flex: 1;
    align-items: center;
    justify-content: center;
    height: calc(var(--ui-spacing) * 7);
    padding-inline: calc(var(--ui-spacing) * 3);
    border: 0;
    border-radius: max(0px, calc(var(--ui-radius) - 3px));
    background: transparent;
    color: var(--ui-muted-foreground);
    font: inherit;
    font-size: var(--ui-font-size);
    font-weight: 500;
    white-space: nowrap;
    cursor: pointer;
    user-select: none;

    &:is(:hover, [data-checked]) {
      color: var(--ui-foreground);
    }

    &[data-disabled] {
      opacity: 0.5;
      cursor: not-allowed;
    }
  }

  [data-slot="segmented-control-indicator"] {
    position: absolute;
    top: var(--segmented-control-indicator-top);
    left: var(--segmented-control-indicator-left);
    width: var(--segmented-control-indicator-width);
    height: var(--segmented-control-indicator-height);
    border: 1px solid var(--ui-input);
    border-radius: max(0px, calc(var(--ui-radius) - 3px));
    background: var(--ui-background);
  }

  [data-slot="toolbar"] {
    display: inline-flex;
    flex-wrap: wrap;
    align-items: center;
    gap: 2px;
    max-width: 100%;
    padding: 2px;
    border: 1px solid var(--ui-border);
    border-radius: var(--ui-radius);
    background: var(--ui-background);

    &[data-orientation="vertical"] {
      flex-direction: column;
    }

    &
      :is(
        [data-slot="toolbar-button"],
        [data-slot="toolbar-link"],
        [data-slot="toggle"]
      ) {
      min-width: calc(var(--ui-spacing) * 7);
      height: calc(var(--ui-spacing) * 7);
      padding-inline: calc(var(--ui-spacing) * 2.5);
      border-color: transparent;
      border-radius: max(0px, calc(var(--ui-radius) - 3px));

      &[data-pressed] {
        border-color: var(--ui-foreground);
      }

      &[aria-label]:has(> svg:only-child, > [data-slot$="-icon"]:only-child) {
        width: calc(var(--ui-spacing) * 7);
        padding: 0;
      }
    }

    & [data-slot="toolbar-link"] {
      font-weight: 400;
      text-decoration: underline;
      text-decoration-color: var(--ui-input);
      text-underline-offset: 0.1875rem;
    }

    & [data-slot="toolbar-input"] {
      width: 9rem;
      height: calc(var(--ui-spacing) * 7);
      padding-inline: calc(var(--ui-spacing) * 2);
      border: 1px solid var(--ui-input);
      border-radius: max(0px, calc(var(--ui-radius) - 3px));
      background: var(--ui-background);
      color: var(--ui-foreground);
      font: inherit;
      font-size: var(--ui-font-size);
    }
  }

  :is(
    [data-slot="toolbar-group"],
    [data-slot="toolbar"] [data-slot="toggle-group"]
  ) {
    display: flex;
    align-items: center;
    gap: 2px;
    padding: 0;

    &[data-orientation="vertical"] {
      flex-direction: column;
    }

    & [data-slot="toggle"] {
      margin: 0;
    }
  }

  [data-slot="toolbar-separator"] {
    flex-shrink: 0;
    align-self: stretch;
    width: 1px;
    margin: calc(var(--ui-spacing) * 1) calc(var(--ui-spacing) * 1);
    background: var(--ui-border);

    &[data-orientation="horizontal"] {
      width: auto;
      height: 1px;
    }
  }

  [data-slot="tree"] {
    display: flex;
    flex-direction: column;
    gap: 1px;
    width: 100%;
    max-width: 18rem;
    color: var(--ui-foreground);
    font-size: var(--ui-font-size);
  }

  [data-slot="tree-item"] {
    outline: none;

    &:focus-visible > [data-slot="tree-label"],
    &:focus-visible > :not([data-slot]) > [data-slot="tree-label"] {
      outline: 4px solid var(--ui-ring);
    }
  }

  [data-slot="tree-group"] {
    display: flex;
    flex-direction: column;
    gap: 1px;
    margin-top: 1px;
  }

  [data-slot="tree-label"] {
    --ui-tree-indent: calc((var(--tree-level, 1) - 1) * var(--ui-spacing) * 4);
    display: flex;
    align-items: center;
    gap: calc(var(--ui-spacing) * 2);
    min-width: 0;
    height: calc(var(--ui-spacing) * 7.5);
    padding-inline: calc(var(--ui-spacing) * 2 + var(--ui-tree-indent))
      calc(var(--ui-spacing) * 2);
    border-radius: var(--ui-radius);
    color: inherit;
    text-decoration: none;
    white-space: nowrap;
    cursor: pointer;
    user-select: none;

    &:not([data-branch]) {
      padding-inline-start: calc(
        var(--ui-spacing) * 4 + 1rem + var(--ui-tree-indent)
      );
    }

    &:hover:not([data-disabled]) {
      background: var(--ui-muted);
    }

    &:is([data-selected], [data-current]) {
      background: var(--ui-muted);
      font-weight: 500;
    }

    &[data-disabled] {
      opacity: 0.5;
      cursor: not-allowed;
    }

    & > svg {
      color: var(--ui-muted-foreground);
    }

    & > span:not([data-slot]) {
      overflow: hidden;
      text-overflow: ellipsis;
    }
  }

  [data-slot="tree-indicator"] {
    display: inline-flex;
    flex-shrink: 0;
    color: var(--ui-muted-foreground);
    rotate: -90deg;

    &:is([dir="rtl"] *) {
      rotate: 90deg;
    }

    &[data-expanded] {
      rotate: none;
    }
  }

  [data-slot="toast-region"] {
    position: fixed;
    inset: auto;
    z-index: 60;
    width: 22rem;
    max-width: calc(100vw - 2rem);
    margin: 1rem;
    padding: 0;
    overflow: visible;
    border: 0;
    background: transparent;

    &[data-side="bottom"] {
      bottom: 0;
    }

    &[data-side="top"] {
      top: 0;
    }

    &[data-align="end"] {
      inset-inline-end: 0;
    }

    &[data-align="start"] {
      inset-inline-start: 0;
    }

    &[data-align="center"] {
      left: 50%;
      margin-inline: 0;
      translate: -50%;
    }
  }

  [data-slot="toast-list"] {
    display: flex;
    flex-direction: column;
    gap: calc(var(--ui-spacing) * 2);
    margin: 0;
    padding: 0;
    list-style: none;

    [data-side="bottom"] > & {
      flex-direction: column-reverse;
    }
  }

  [data-slot="toast"] {
    position: relative;
    display: flex;
    flex-wrap: wrap;
    align-items: center;
    gap: calc(var(--ui-spacing) * 1) calc(var(--ui-spacing) * 3);
    padding: calc(var(--ui-spacing) * 4);
    border: 1px solid var(--ui-border);
    border-radius: calc(var(--ui-radius) * 1.5);
    background: var(--ui-background);
    box-shadow: var(--ui-shadow);
    color: var(--ui-foreground);
    font-size: var(--ui-font-size);

    &[data-type="error"] {
      border-color: color-mix(
        in oklab,
        var(--ui-destructive) 30%,
        var(--ui-background)
      );
    }
  }

  [data-slot="toast-title"] {
    flex: 1 1 60%;
    margin: 0;
    font-size: var(--ui-font-size);
    font-weight: 600;
  }

  [data-slot="toast-description"] {
    flex: 1 1 100%;
    order: 1;
    margin: 0;
    color: var(--ui-muted-foreground);
    font-size: calc(var(--ui-font-size) - 0.0625rem);
  }

  [data-slot="toast-action"] {
    height: calc(var(--ui-spacing) * 7);
    padding-inline: calc(var(--ui-spacing) * 2.5);
  }

  /* Runs out with the toast's timer, and stops while the timer is paused. */
  [data-slot="toast-progress"] {
    position: absolute;
    inset-block-end: 0;
    inset-inline-start: 0;
    width: 100%;
    height: 2px;
    background: var(--ui-muted-foreground);
    animation: ui-toast-progress var(--toast-duration) linear forwards;

    &[data-paused] {
      animation-play-state: paused;
    }
  }

  @keyframes ui-toast-progress {
    to {
      width: 0;
    }
  }

  /* Shows only after 150ms, so a quick action never flickers. A delay on the
     element itself would also hold back a hover transition of the author's. */
  [data-slot][data-pending] {
    filter: opacity(0.6);
    cursor: progress;
    transition: filter 0s linear 0.15s;
  }

  /* Touch: inputs at 16px stop iOS from zooming on focus, and small targets get a 44px hit area. */
  @media (pointer: coarse) {
    :is(
      input:not(
        [type="checkbox"],
        [type="radio"],
        [type="range"],
        [type="file"]
      ),
      textarea,
      select,
      [contenteditable="true"]
    ):is([data-slot], [data-slot] *) {
      font-size: max(1rem, var(--ui-font-size));
    }

    :is(
      [data-slot="menu-item"],
      [data-slot="menu-checkbox-item"],
      [data-slot="menu-radio-item"],
      [data-slot="select-item"],
      [data-slot="select-select-all"],
      [data-slot="combobox-item"],
      [data-slot="combobox-select-all"],
      [data-slot="combobox-create"],
      [data-slot="autocomplete-item"],
      [data-slot="command-item"],
      [data-slot="listbox-item"],
      [data-slot="trigger-menu-item"],
      :where([data-slot="menu-content"]) [data-slot="menu-trigger"]
    ) {
      min-height: 2.75rem;
    }

    [data-slot="tree-label"] {
      height: 2.75rem;
    }

    [data-slot="rating-item"] {
      width: 1.5rem;
      height: 1.5rem;
    }

    [data-slot="carousel-indicator-group"] {
      gap: 1rem;
    }

    [data-slot="image-cropper-handle"] {
      width: 2.75rem;
      height: 2.75rem;
    }

    :where(
      button[data-slot],
      [data-slot="navigation-menu-link"],
      [data-slot="segmented-control-item"],
      :is(label, [data-slot="label"]):has(
        > :is([data-slot="checkbox"], [data-slot="radio"], [data-slot="switch"])
      ),
      :not(label, [data-slot="label"])
        > :is([data-slot="checkbox"], [data-slot="radio"], [data-slot="switch"])
    ) {
      position: relative;
    }

    :is(
        button[data-slot],
        [data-slot="navigation-menu-link"],
        [data-slot="segmented-control-item"],
        [data-slot="rating-radio"]
      ):not(
        [data-slot="select-trigger"],
        [data-slot="combobox-trigger"],
        [data-slot="navigation-menu-trigger"],
        [data-slot="accordion-trigger"],
        [data-slot="collapsible-trigger"],
        [data-slot="menu-content"] [data-slot="menu-trigger"],
        [data-slot="carousel-indicator"],
        [data-slot="color-picker-eye-dropper"],
        [data-slot="carousel-previous"],
        [data-slot="carousel-next"],
        [data-slot="calendar-previous"],
        [data-slot="calendar-next"],
        [data-slot="password-input-toggle"],
        [data-slot="file-input-item-remove"],
        [data-slot="token-input-token-remove"],
        [data-slot="toast-close"],
        [data-slot="slider-thumb"],
        [data-slot="color-picker-area-thumb"],
        [data-slot="color-picker-slider-thumb"],
        :not(label, [data-slot="label"])
          > :is(
            [data-slot="checkbox"],
            [data-slot="radio"],
            [data-slot="switch"]
          )
      )::after,
    :is(label, [data-slot="label"]):has(
        > :is([data-slot="checkbox"], [data-slot="radio"], [data-slot="switch"])
      )::after,
    :is(
      [data-slot="select-trigger"],
      [data-slot="combobox-trigger"],
      [data-slot="navigation-menu-trigger"],
      [data-slot="accordion-trigger"],
      [data-slot="collapsible-trigger"]
    )::before {
      position: absolute;
      inset-block: min(0px, calc((100% - 2.75rem) / 2));
      inset-inline: 0;
      content: "";
    }

    [data-slot="carousel-indicator"]::after {
      position: absolute;
      inset: min(0px, calc((100% - 2.75rem) / 2)) -0.5rem;
      content: "";
    }

    :is(
      [data-slot="color-picker-eye-dropper"],
      [data-slot="carousel-previous"],
      [data-slot="carousel-next"],
      [data-slot="calendar-previous"],
      [data-slot="calendar-next"],
      [data-slot="password-input-toggle"],
      [data-slot="file-input-item-remove"],
      [data-slot="token-input-token-remove"],
      [data-slot="toast-close"],
      [data-slot="slider-thumb"],
      [data-slot="color-picker-area-thumb"],
      [data-slot="color-picker-slider-thumb"],
      :not(label, [data-slot="label"])
        > :is([data-slot="checkbox"], [data-slot="radio"], [data-slot="switch"])
    )::after {
      position: absolute;
      inset: min(0px, calc((100% - 2.75rem) / 2));
      content: "";
    }
  }
}
`;function It(e){if(e?.structuredContent!==void 0)return e.structuredContent;let t=Lt(e);if(t===void 0)return e??null;try{return JSON.parse(t)}catch{return t}}function Lt(e){return(Array.isArray(e?.content)?e.content:[]).find(e=>typeof e?.text==`string`)?.text}var Rt=`@layer ui-sdk {
  *, ::before, ::after { box-sizing: border-box; }
  body { font-size: var(--ui-font-size); line-height: var(--ui-line-height); }
  :where(button, input, select, textarea) { font: inherit; }
  .av-actions { display: flex; flex-wrap: wrap; justify-content: flex-end; gap: calc(var(--ui-spacing) * 2); }
}`,zt=document.createElement(`style`);zt.textContent=Ft+Rt,document.head.prepend(zt),document.body.append(document.createElement(`ui-toast-region`));var Bt=function(e=window){let t=e.parent,n=new Map,r={context:new Set,result:new Set,input:new Set,close:new Set},i={},a={},o=!1,s=1,c=e=>t.postMessage({jsonrpc:`2.0`,...e},`*`),l=(e,t={})=>c({method:e,params:t}),u=(e,t={})=>new Promise((r,i)=>{let a=s++;n.set(a,{resolve:r,reject:i}),c({id:a,method:e,params:t})}),d=(e,t)=>(async()=>e(t))(),f=(e,t)=>{r[e].size||(i[e]=t);for(let n of r[e])d(n,t)};function p(t){let{theme:n,locale:i,displayMode:s,projectId:c}=t,l=t[`agent-vision/panel`],u=Object.entries({theme:n,locale:i,displayMode:s,projectId:c,panel:l}).filter(([,e])=>e!==void 0);if(!(o&&u.every(([e,t])=>a[e]===t))){a={...a,...Object.fromEntries(u)},o=!0,a.locale&&(e.document.documentElement.lang=a.locale);for(let e of r.context)d(e,a)}}return e.addEventListener(`message`,e=>{let i=e.data;if(e.source!==t||!i||i.jsonrpc!==`2.0`)return;if(typeof i.method!=`string`){let e=n.get(i.id);if(!e)return;n.delete(i.id);let t=i.error;t?e.reject(Error(t.message||`O app recusou o pedido.`)):e.resolve(i.result);return}let a=i.params??{};if(i.method===`ui/notifications/host-context-changed`)p(a);else if(i.method===`ui/notifications/tool-result`)f(`result`,It(a));else if(i.method===`ui/notifications/tool-input`)f(`input`,a.arguments??{});else if(i.method===`ui/resource-teardown`){let e=[...r.close].map(e=>d(e,void 0));Promise.allSettled(e).then(()=>c({id:i.id,result:{}}))}else i.id!==void 0&&c({id:i.id,error:{code:-32601,message:`método não suportado`}})}),{ready:u(`ui/initialize`,{protocolVersion:`2025-11-21`,appInfo:{name:`agent-vision-ui`,version:`1`},appCapabilities:{}}).then(e=>(p(e?.hostContext??{}),l(`ui/notifications/initialized`),a)),get context(){return a},on(e,t){if(!r[e])throw Error(`av.on: "${e}" não existe. Use ${Object.keys(r).join(`, `)}.`);if(r[e].add(t),e===`context`)o&&d(t,a);else if(e in i){let n=i[e];delete i[e],d(t,n)}return()=>void r[e].delete(t)},async call(e,t={}){let n=await u(`tools/call`,{name:e,arguments:t});if(n?.isError)throw Error(Lt(n)||`A ferramenta falhou.`);return It(n)},message:e=>u(`ui/message`,{role:`user`,content:[{type:`text`,text:e}]}),openLink:e=>u(`ui/open-link`,{url:e}),fullscreen:(e=!0)=>u(`ui/request-display-mode`,{mode:e?`fullscreen`:`inline`}),height:e=>l(`ui/notifications/size-changed`,{height:e}),showing:e=>l(`ui/notifications/agent-vision/item`,{id:e})}}(),Vt=function({overlays:e=y8}={}){let t=b8(),n=Promise.resolve(),r=0,i=!1,a=()=>S(t)&&!i,o=(n,r)=>new Promise(a=>{let o=!1,s=()=>{o||(i=!1,e.unmount(c),a(!1))},c=e.mount(`confirm`,{controller:t,payload:n,open:()=>{o||(o=!0,t.open({payload:n,signal:r}).then(({returnValue:e})=>a(e===`confirm`)))},done:()=>{r?.removeEventListener(`abort`,s),i=!1,e.unmount(c),o||a(!1)}});i=!0,r?.addEventListener(`abort`,s,{once:!0})}),s=(e,n)=>n?.aborted?Promise.resolve(!1):a()?t.open({payload:e,signal:n}).then(({returnValue:e})=>e===`confirm`):o(e,n),c=(e,t)=>new Promise(n=>{if(t.aborted){n(!1);return}let r=()=>n(!1);t.addEventListener(`abort`,r,{once:!0}),e.then(e=>{t.removeEventListener(`abort`,r),n(e)})});return Object.assign((e,{signal:t}={})=>{let i=!r&&a()?s(e,t):n.then(()=>s(e,t));return r++,i.then(()=>r--),n=i,t?c(i,t):i},{controller:t})}(),Ht=document.createElement(`div`);Ht.innerHTML=`<ui-alert-dialog>
  <ui-alert-dialog-backdrop hidden></ui-alert-dialog-backdrop>
  <ui-alert-dialog-content hidden>
    <ui-alert-dialog-title></ui-alert-dialog-title>
    <ui-alert-dialog-description></ui-alert-dialog-description>
    <div class="av-actions">
      <ui-alert-dialog-close><button type="button"></button></ui-alert-dialog-close>
      <ui-alert-dialog-close value="confirm"><button type="button"></button></ui-alert-dialog-close>
    </div>
  </ui-alert-dialog-content>
</ui-alert-dialog>`,document.body.append(Ht);var Ut=Ht.querySelector(`ui-alert-dialog`);Ut.controller=Vt.controller,Ut.addEventListener(`payloadchange`,e=>{let t=e.detail.value;if(!t)return;let n=(Bt.context.locale??`pt`).startsWith(`pt`),[r,i]=Ht.querySelectorAll(`button`);Ht.querySelector(`ui-alert-dialog-title`).textContent=t.title;let a=Ht.querySelector(`ui-alert-dialog-description`);a.textContent=t.text??``,a.hidden=!t.text,r.textContent=t.cancel??(n?`Cancelar`:`Cancel`),i.textContent=t.action??(n?`Confirmar`:`Confirm`),i.dataset.variant=t.danger?`destructive`:`solid`});var Wt=Object.assign(Object.create(null,Object.getOwnPropertyDescriptors(Bt)),{toast(e,{error:t=!1,description:n}={}){(t?o$.error:o$)(e,{description:n})},confirm:e=>Vt(e)});Object.defineProperty(window,"av",{value:Wt})})();