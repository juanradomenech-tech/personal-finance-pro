import{r as F,L as Q,_ as S,C as M,E as ee,i as L,b as te,D as T,g as re,a as H,c as ne,d as oe,e as ie,f as se,h as ae}from"./index.esm-DhbTexmE.js";import{getAuth as ce,GoogleAuthProvider as le}from"./index.esm-DgKGb6li.js";import{initializeFirestore as ue,persistentLocalCache as de,persistentMultipleTabManager as he}from"./index.esm-DLGTwfIC.js";import{getAI as fe,GoogleAIBackend as pe}from"./index.esm-DGC9MOeH.js";var ge="firebase",ke="13.4.0";/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */F(ge,ke,"app");/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const _=new Map,z={activated:!1,tokenObservers:[]},me={initialized:!1,enabled:!1};function u(e){return _.get(e)||{...z}}function be(e,t){return _.set(e,t),_.get(e)}function E(){return me}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const K="https://content-firebaseappcheck.googleapis.com/v1",Te="exchangeRecaptchaEnterpriseToken",Ee="exchangeDebugToken",N={RETRIAL_MIN_WAIT:30*1e3,RETRIAL_MAX_WAIT:960*1e3},we=1440*60*1e3;/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class Ae{constructor(t,r,n,o,i){if(this.operation=t,this.retryPolicy=r,this.getWaitDuration=n,this.lowerBound=o,this.upperBound=i,this.pending=null,this.nextErrorWaitInterval=o,o>i)throw new Error("Proactive refresh lower bound greater than upper bound!")}start(){this.nextErrorWaitInterval=this.lowerBound,this.process(!0).catch(()=>{})}stop(){this.pending&&(this.pending.reject("cancelled"),this.pending=null)}isRunning(){return!!this.pending}async process(t){this.stop();try{this.pending=new T,this.pending.promise.catch(r=>{}),await Ce(this.getNextRun(t)),this.pending.resolve(),await this.pending.promise,this.pending=new T,this.pending.promise.catch(r=>{}),await this.operation(),this.pending.resolve(),await this.pending.promise,this.process(!0).catch(()=>{})}catch(r){this.retryPolicy(r)?this.process(!1).catch(()=>{}):this.stop()}}getNextRun(t){if(t)return this.nextErrorWaitInterval=this.lowerBound,this.getWaitDuration();{const r=this.nextErrorWaitInterval;return this.nextErrorWaitInterval*=2,this.nextErrorWaitInterval>this.upperBound&&(this.nextErrorWaitInterval=this.upperBound),r}}}function Ce(e){return new Promise(t=>{setTimeout(t,e)})}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const _e={"already-initialized":"You have already called initializeAppCheck() for FirebaseApp {$appName} with different options. To avoid this error, call initializeAppCheck() with the same options as when it was originally called. This will return the already initialized instance.","use-before-activation":"App Check is being used before initializeAppCheck() is called for FirebaseApp {$appName}. Call initializeAppCheck() before instantiating other Firebase services.","fetch-network-error":"Fetch failed to connect to a network. Check Internet connection. Original error: {$originalErrorMessage}.","fetch-parse-error":"Fetch client could not parse response. Original error: {$originalErrorMessage}.","fetch-status-error":"Fetch server returned an HTTP error status. HTTP status: {$httpStatus}.","storage-open":"Error thrown when opening storage. Original error: {$originalErrorMessage}.","storage-get":"Error thrown when reading from storage. Original error: {$originalErrorMessage}.","storage-set":"Error thrown when writing to storage. Original error: {$originalErrorMessage}.","recaptcha-error":"ReCAPTCHA error.","initial-throttle":"{$httpStatus} error. Attempts allowed again after {$time}",throttled:"Requests throttled due to previous {$httpStatus} error. Attempts allowed again after {$time}"},d=new ee("appCheck","AppCheck",_e);/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function x(e=!1){var t;return e?(t=self.grecaptcha)==null?void 0:t.enterprise:self.grecaptcha}function I(e){if(!u(e).activated)throw d.create("use-before-activation",{appName:e.name})}function j(e){const t=Math.round(e/1e3),r=Math.floor(t/(3600*24)),n=Math.floor((t-r*3600*24)/3600),o=Math.floor((t-r*3600*24-n*3600)/60),i=t-r*3600*24-n*3600-o*60;let s="";return r&&(s+=m(r)+"d:"),n&&(s+=m(n)+"h:"),s+=m(o)+"m:"+m(i)+"s",s}function m(e){return e===0?"00":e>=10?e.toString():"0"+e}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */async function P({url:e,body:t},r){const n={"Content-Type":"application/json"},o=r.getImmediate({optional:!0});if(o){const h=await o.getHeartbeatsHeader();h&&(n["X-Firebase-Client"]=h)}const i={method:"POST",body:JSON.stringify(t),headers:n};let s;try{s=await fetch(e,i)}catch(h){throw d.create("fetch-network-error",{originalErrorMessage:h==null?void 0:h.message})}if(s.status!==200)throw d.create("fetch-status-error",{httpStatus:s.status});let a;try{a=await s.json()}catch(h){throw d.create("fetch-parse-error",{originalErrorMessage:h==null?void 0:h.message})}const l=a.ttl.match(/^([\d.]+)(s)$/);if(!l||!l[2]||isNaN(Number(l[1])))throw d.create("fetch-parse-error",{originalErrorMessage:`ttl field (timeToLive) is not in standard Protobuf Duration format: ${a.ttl}`});const c=Number(l[1])*1e3,p=Date.now();return{token:a.token,expireTimeMillis:p+c,issuedAtTimeMillis:p}}function ve(e,t){const{projectId:r,appId:n,apiKey:o}=e.options;return{url:`${K}/projects/${r}/apps/${n}:${Te}?key=${o}`,body:{recaptcha_enterprise_token:t}}}function W(e,t){const{projectId:r,appId:n,apiKey:o}=e.options;return{url:`${K}/projects/${r}/apps/${n}:${Ee}?key=${o}`,body:{debug_token:t}}}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const Ie="firebase-app-check-database",Pe=1,k="firebase-app-check-store",q="debug-token";let b=null;function U(){return b||(b=new Promise((e,t)=>{try{const r=indexedDB.open(Ie,Pe);r.onsuccess=n=>{e(n.target.result)},r.onerror=n=>{var o;t(d.create("storage-open",{originalErrorMessage:(o=n.target.error)==null?void 0:o.message}))},r.onupgradeneeded=n=>{const o=n.target.result;switch(n.oldVersion){case 0:o.createObjectStore(k,{keyPath:"compositeKey"})}}}catch(r){t(d.create("storage-open",{originalErrorMessage:r==null?void 0:r.message}))}}),b)}function ye(e){return X(Y(e))}function Re(e,t){return G(Y(e),t)}function De(e){return G(q,e)}function Se(){return X(q)}async function G(e,t){const n=(await U()).transaction(k,"readwrite"),i=n.objectStore(k).put({compositeKey:e,value:t});return new Promise((s,a)=>{i.onsuccess=l=>{s()},n.onerror=l=>{var c;a(d.create("storage-set",{originalErrorMessage:(c=l.target.error)==null?void 0:c.message}))}})}async function X(e){const r=(await U()).transaction(k,"readonly"),o=r.objectStore(k).get(e);return new Promise((i,s)=>{o.onsuccess=a=>{const l=a.target.result;i(l?l.value:void 0)},r.onerror=a=>{var l;s(d.create("storage-get",{originalErrorMessage:(l=a.target.error)==null?void 0:l.message}))}})}function Y(e){return`${e.options.appId}-${e.name}`}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const f=new Q("@firebase/app-check");/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */async function Me(e){if(L()){let t;try{t=await ye(e)}catch(r){f.warn(`Failed to read token from IndexedDB. Error: ${r}`)}return t}}function A(e,t){return L()?Re(e,t).catch(r=>{f.warn(`Failed to write token to IndexedDB. Error: ${r}`)}):Promise.resolve()}async function Ne(e){let t;try{t=await Se()}catch{}if(t)return t;{const r=crypto.randomUUID();let n=`To use this token for app debugging, register it with your project.

Firebase App Check debug token: ${r}

`;const o=e==null?void 0:e.options.appId,i=e==null?void 0:e.options.projectId;return i&&o?n+=`You can do so in the Firebase Console:
https://console.firebase.google.com/project/${i}/appcheck/apps?selectedAppId=${o}

Or using the Firebase CLI:
firebase appcheck:debugtokens:create ${r} --project ${i} --app ${o}

`:n+=`You will need to add it to your app's App Check settings in the Firebase Console for it to work.

`,n+=`Note: To keep your project secure, please revoke and delete this token using the
Firebase Console or the CLI (\`firebase appcheck:debugtokens:delete\`) when you finish debugging.

Warning: This debug token is a secret and should not be shared or uploaded to source code.

Debug Token Guide: https://firebase.google.com/docs/app-check/web/debug-provider
Firebase CLI install instructions: https://firebase.google.com/docs/cli
`,console.log(n),De(r).catch(s=>f.warn(`Failed to persist debug token to IndexedDB. Error: ${s}`)),r}}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function y(){return E().enabled}async function R(){const e=E();if(e.enabled&&e.token)return e.token.promise;throw Error(`
            Can't get debug token in production mode.
        `)}function xe(e){const t=oe(),r=E();if(r.initialized=!0,typeof t.FIREBASE_APPCHECK_DEBUG_TOKEN!="string"&&t.FIREBASE_APPCHECK_DEBUG_TOKEN!==!0)return;r.enabled=!0;const n=new T;r.token=n,typeof t.FIREBASE_APPCHECK_DEBUG_TOKEN=="string"?n.resolve(t.FIREBASE_APPCHECK_DEBUG_TOKEN):n.resolve(Ne(e))}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const Oe={error:"UNKNOWN_ERROR"};function $e(e){return te.encodeString(JSON.stringify(e),!1)}async function v(e,t=!1,r=!1){const n=e.app;I(n);const o=u(n);let i=o.token,s;if(i&&!g(i)&&(o.token=void 0,i=void 0),!i){const c=await o.cachedTokenPromise;c&&(g(c)?i=c:await A(n,void 0))}if(!t&&i&&g(i))return{token:i.token};let a=!1;if(y())try{const c=await R();o.exchangeTokenPromise||(o.exchangeTokenPromise=P(W(n,c),e.heartbeatServiceProvider).finally(()=>{o.exchangeTokenPromise=void 0}),a=!0);const p=await o.exchangeTokenPromise;return await A(n,p),o.token=p,{token:p.token}}catch(c){return c.code==="appCheck/throttled"||c.code==="appCheck/initial-throttle"?f.warn(c.message):r&&f.error(c),C(c)}try{o.exchangeTokenPromise||(o.exchangeTokenPromise=o.provider.getToken().finally(()=>{o.exchangeTokenPromise=void 0}),a=!0),i=await u(n).exchangeTokenPromise}catch(c){c.code==="appCheck/throttled"||c.code==="appCheck/initial-throttle"?f.warn(c.message):r&&f.error(c),s=c}let l;return i?s?g(i)?l={token:i.token,internalError:s}:l=C(s):(l={token:i.token},o.token=i,await A(n,i)):l=C(s),a&&Z(n,l),l}async function Be(e){const t=e.app;I(t);const{provider:r}=u(t);if(y()){const n=await R(),o=W(t,n);o.body.limited_use=!0;const{token:i}=await P(o,e.heartbeatServiceProvider);return{token:i}}else{const{token:n}=await r.getToken(!0);return{token:n}}}function V(e,t,r,n){const{app:o}=e,i=u(o),s={next:r,error:n,type:t};if(i.tokenObservers=[...i.tokenObservers,s],i.token&&g(i.token)){const a=i.token;Promise.resolve().then(()=>{r({token:a.token}),O(e)}).catch(()=>{})}i.cachedTokenPromise.then(()=>O(e))}function J(e,t){const r=u(e),n=r.tokenObservers.filter(o=>o.next!==t);n.length===0&&r.tokenRefresher&&r.tokenRefresher.isRunning()&&r.tokenRefresher.stop(),r.tokenObservers=n}function O(e){const{app:t}=e,r=u(t);let n=r.tokenRefresher;n||(n=Fe(e),r.tokenRefresher=n),!n.isRunning()&&r.isTokenAutoRefreshEnabled&&n.start()}function Fe(e){const{app:t}=e;return new Ae(async()=>{const r=u(t);let n;if(r.token?n=await v(e,!0):n=await v(e),n.error)throw n.error;if(n.internalError)throw n.internalError},()=>!0,()=>{const r=u(t);if(r.token){let n=r.token.issuedAtTimeMillis+(r.token.expireTimeMillis-r.token.issuedAtTimeMillis)*.5+3e5;const o=r.token.expireTimeMillis-300*1e3;return n=Math.min(n,o),Math.max(0,n-Date.now())}else return 0},N.RETRIAL_MIN_WAIT,N.RETRIAL_MAX_WAIT)}function Z(e,t){const r=u(e).tokenObservers;for(const n of r)try{n.type==="EXTERNAL"&&t.error!=null?n.error(t.error):n.next(t)}catch{}}function g(e){return e.expireTimeMillis-Date.now()>0}function C(e){return{token:$e(Oe),error:e}}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class Le{constructor(t,r){this.app=t,this.heartbeatServiceProvider=r}_delete(){const{tokenObservers:t}=u(this.app);for(const r of t)J(this.app,r.next);return Promise.resolve()}}function He(e,t){return new Le(e,t)}function ze(e){return{getToken:t=>v(e,t),getLimitedUseToken:()=>Be(e),addTokenListener:t=>V(e,"INTERNAL",t),removeTokenListener:t=>J(e.app,t)}}const Ke="@firebase/app-check",je="0.13.2",We="https://www.google.com/recaptcha/enterprise.js";function qe(e,t){const r=new T,n=u(e);n.reCAPTCHAState={initialized:r};const o=Ue(e),i=x(!0);return i?$(e,t,i,o,r):Ye(()=>{const s=x(!0);if(!s)throw new Error("no recaptcha");$(e,t,s,o,r)}),r.promise}function $(e,t,r,n,o){r.ready(()=>{Xe(e,t,r,n),o.resolve(r)})}function Ue(e){const t=`fire_app_check_${e.name}`,r=document.createElement("div");return r.id=t,r.style.display="none",document.body.appendChild(r),t}async function Ge(e){I(e);const r=await u(e).reCAPTCHAState.initialized.promise;return new Promise((n,o)=>{const i=u(e).reCAPTCHAState;r.ready(()=>{n(r.execute(i.widgetId,{action:"fire_app_check"}))})})}function Xe(e,t,r,n){const o=r.render(n,{sitekey:t,size:"invisible",callback:()=>{u(e).reCAPTCHAState.succeeded=!0},"error-callback":()=>{u(e).reCAPTCHAState.succeeded=!1}}),i=u(e);i.reCAPTCHAState={...i.reCAPTCHAState,widgetId:o}}function Ye(e){const t=document.createElement("script");se(t,We+"?render=explicit"),t.onload=e,document.head.appendChild(t)}class D{constructor(t){this._siteKey=t,this._throttleData=null}async getToken(t=!1){var o,i,s;Je(this._throttleData);const r=await Ge(this._app).catch(a=>{throw d.create("recaptcha-error")});if(!((o=u(this._app).reCAPTCHAState)!=null&&o.succeeded))throw d.create("recaptcha-error");let n;try{const a=ve(this._app,r);t&&(a.body.limited_use=!0),n=await P(a,this._heartbeatServiceProvider)}catch(a){throw(i=a.code)!=null&&i.includes("fetch-status-error")?(this._throttleData=Ve(Number((s=a.customData)==null?void 0:s.httpStatus),this._throttleData),d.create("initial-throttle",{time:j(this._throttleData.allowRequestsAfter-Date.now()),httpStatus:this._throttleData.httpStatus})):a}return this._throttleData=null,n}initialize(t){this._app=t,this._heartbeatServiceProvider=H(t,"heartbeat"),qe(t,this._siteKey).catch(()=>{})}isEqual(t){return t instanceof D?this._siteKey===t._siteKey:!1}}function Ve(e,t){if(e===404||e===403)return{backoffCount:1,allowRequestsAfter:Date.now()+we,httpStatus:e};{const r=t?t.backoffCount:0,n=ie(r,1e3,2);return{backoffCount:r+1,allowRequestsAfter:Date.now()+n,httpStatus:e}}}function Je(e){if(e&&Date.now()-e.allowRequestsAfter<=0)throw d.create("throttled",{time:j(e.allowRequestsAfter-Date.now()),httpStatus:e.httpStatus})}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function Ze(e=ne(),t){var o;e=re(e);const r=H(e,"app-check");if(E().initialized||xe(e),y()&&R().then(i=>{console.log(`Firebase App Check debug token: ${i}`)}),r.isInitialized()){const i=r.getImmediate(),s=r.getOptions();if(s&&!!s.isTokenAutoRefreshEnabled==!!t.isTokenAutoRefreshEnabled&&((o=s.provider)!=null&&o.isEqual(t.provider)))return i;throw d.create("already-initialized",{appName:e.name})}const n=r.initialize({options:t});return Qe(e,t.provider,t.isTokenAutoRefreshEnabled),u(e).isTokenAutoRefreshEnabled&&V(n,"INTERNAL",()=>{}),n}function Qe(e,t,r=!1){const n=be(e,{...z});n.activated=!0,n.provider=t,n.cachedTokenPromise=Me(e).then(o=>(o&&g(o)&&(n.token=o,Z(e,{token:o.token})),o)),n.isTokenAutoRefreshEnabled=r&&e.automaticDataCollectionEnabled,!e.automaticDataCollectionEnabled&&r&&f.warn("`isTokenAutoRefreshEnabled` is true but `automaticDataCollectionEnabled` was set to false during `initializeApp()`. This blocks automatic token refresh."),n.provider.initialize(e)}/**
 * @license
 * Copyright 2021 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const et="app-check",B="app-check-internal";function tt(){S(new M(et,e=>{const t=e.getProvider("app").getImmediate(),r=e.getProvider("heartbeat");return He(t,r)},"PUBLIC").setInstantiationMode("EXPLICIT").setInstanceCreatedCallback((e,t,r)=>{e.getProvider(B).initialize()})),S(new M(B,e=>{const t=e.getProvider("app-check").getImmediate();return ze(t)},"PUBLIC").setInstantiationMode("EXPLICIT")),F(Ke,je)}tt();const rt={apiKey:"AIzaSyBEojY0lqhGXmAq_mCEY9GMSag6TDiGhEw",authDomain:"financetrackerpro-d47e1.firebaseapp.com",projectId:"financetrackerpro-d47e1",storageBucket:"financetrackerpro-d47e1.firebasestorage.app",messagingSenderId:"76033728287",appId:"1:76033728287:web:3e57b2d177e3a916175a2a"},w=ae(rt);Ze(w,{provider:new D("6LenvykuAAAAADZgo7NzOEdWpvLjPP1_a97RMmwF"),isTokenAutoRefreshEnabled:!0});const nt=ce(w);nt.languageCode="es";const ot=new le;ot.setCustomParameters({prompt:"select_account"});const lt=ue(w,{ignoreUndefinedProperties:!0,localCache:de({tabManager:he()})}),ut=fe(w,{backend:new pe}),dt="gemini-3.5-flash-lite",ht="gemini-3.8-flash";export{dt as MODEL_TEXT,ht as MODEL_VISION,ut as ai,w as app,nt as auth,lt as db,ot as googleProvider};
