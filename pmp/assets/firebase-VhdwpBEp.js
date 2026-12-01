const __vite__mapDeps=(i,m=__vite__mapDeps,d=(m.f||(m.f=["assets/index-DsLs3vyH.js","assets/index-DXIVm1Te.js","assets/index-DGFsHL2h.css"])))=>i.map(i=>d[i]);
import{C as ge,_ as ke}from"./index-DXIVm1Te.js";import{r as G,L as me,_ as z,C as K,E as Te,i as X,b as be,D as m,a as we,c as D,g as Ee,d as Ae,e as _e,f as Ce,h as V,j as Y}from"./index.esm-CZ4QETyw.js";import{GoogleAuthProvider as Pe,initializeAuth as ve,getAuth as Ie,browserLocalPersistence as ye,indexedDBLocalPersistence as Re}from"./index.esm-C7ia7X5r.js";import{initializeFirestore as De,persistentLocalCache as Se,persistentMultipleTabManager as Me}from"./index.esm-Yk-SJL_I.js";import{getAI as $e,GoogleAIBackend as xe}from"./index.esm-BPphy_09.js";import{getFunctions as Ne}from"./index.esm-n-9YtRf0.js";var Oe="firebase",He="13.4.0";/**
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
 */G(Oe,He,"app");/**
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
 */const y=new Map,J={activated:!1,tokenObservers:[]},Fe={initialized:!1,enabled:!1};function l(e){return y.get(e)||{...J}}function Le(e,t){return y.set(e,t),y.get(e)}function C(){return Fe}/**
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
 */const S="https://content-firebaseappcheck.googleapis.com/v1",Be="exchangeRecaptchaV3Token",ze="exchangeRecaptchaEnterpriseToken",Ke="exchangeDebugToken",j={RETRIAL_MIN_WAIT:30*1e3,RETRIAL_MAX_WAIT:960*1e3},je=1440*60*1e3;/**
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
 */class qe{constructor(t,r,n,o,i){if(this.operation=t,this.retryPolicy=r,this.getWaitDuration=n,this.lowerBound=o,this.upperBound=i,this.pending=null,this.nextErrorWaitInterval=o,o>i)throw new Error("Proactive refresh lower bound greater than upper bound!")}start(){this.nextErrorWaitInterval=this.lowerBound,this.process(!0).catch(()=>{})}stop(){this.pending&&(this.pending.reject("cancelled"),this.pending=null)}isRunning(){return!!this.pending}async process(t){this.stop();try{this.pending=new m,this.pending.promise.catch(r=>{}),await We(this.getNextRun(t)),this.pending.resolve(),await this.pending.promise,this.pending=new m,this.pending.promise.catch(r=>{}),await this.operation(),this.pending.resolve(),await this.pending.promise,this.process(!0).catch(()=>{})}catch(r){this.retryPolicy(r)?this.process(!1).catch(()=>{}):this.stop()}}getNextRun(t){if(t)return this.nextErrorWaitInterval=this.lowerBound,this.getWaitDuration();{const r=this.nextErrorWaitInterval;return this.nextErrorWaitInterval*=2,this.nextErrorWaitInterval>this.upperBound&&(this.nextErrorWaitInterval=this.upperBound),r}}}function We(e){return new Promise(t=>{setTimeout(t,e)})}/**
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
 */const Ue={"already-initialized":"You have already called initializeAppCheck() for FirebaseApp {$appName} with different options. To avoid this error, call initializeAppCheck() with the same options as when it was originally called. This will return the already initialized instance.","use-before-activation":"App Check is being used before initializeAppCheck() is called for FirebaseApp {$appName}. Call initializeAppCheck() before instantiating other Firebase services.","fetch-network-error":"Fetch failed to connect to a network. Check Internet connection. Original error: {$originalErrorMessage}.","fetch-parse-error":"Fetch client could not parse response. Original error: {$originalErrorMessage}.","fetch-status-error":"Fetch server returned an HTTP error status. HTTP status: {$httpStatus}.","storage-open":"Error thrown when opening storage. Original error: {$originalErrorMessage}.","storage-get":"Error thrown when reading from storage. Original error: {$originalErrorMessage}.","storage-set":"Error thrown when writing to storage. Original error: {$originalErrorMessage}.","recaptcha-error":"ReCAPTCHA error.","initial-throttle":"{$httpStatus} error. Attempts allowed again after {$time}",throttled:"Requests throttled due to previous {$httpStatus} error. Attempts allowed again after {$time}"},d=new Te("appCheck","AppCheck",Ue);/**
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
 */function E(e=!1){var t;return e?(t=self.grecaptcha)==null?void 0:t.enterprise:self.grecaptcha}function M(e){if(!l(e).activated)throw d.create("use-before-activation",{appName:e.name})}function $(e){const t=Math.round(e/1e3),r=Math.floor(t/(3600*24)),n=Math.floor((t-r*3600*24)/3600),o=Math.floor((t-r*3600*24-n*3600)/60),i=t-r*3600*24-n*3600-o*60;let s="";return r&&(s+=b(r)+"d:"),n&&(s+=b(n)+"h:"),s+=b(o)+"m:"+b(i)+"s",s}function b(e){return e===0?"00":e>=10?e.toString():"0"+e}/**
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
 */async function P({url:e,body:t},r){const n={"Content-Type":"application/json"},o=r.getImmediate({optional:!0});if(o){const h=await o.getHeartbeatsHeader();h&&(n["X-Firebase-Client"]=h)}const i={method:"POST",body:JSON.stringify(t),headers:n};let s;try{s=await fetch(e,i)}catch(h){throw d.create("fetch-network-error",{originalErrorMessage:h==null?void 0:h.message})}if(s.status!==200)throw d.create("fetch-status-error",{httpStatus:s.status});let a;try{a=await s.json()}catch(h){throw d.create("fetch-parse-error",{originalErrorMessage:h==null?void 0:h.message})}const u=a.ttl.match(/^([\d.]+)(s)$/);if(!u||!u[2]||isNaN(Number(u[1])))throw d.create("fetch-parse-error",{originalErrorMessage:`ttl field (timeToLive) is not in standard Protobuf Duration format: ${a.ttl}`});const c=Number(u[1])*1e3,g=Date.now();return{token:a.token,expireTimeMillis:g+c,issuedAtTimeMillis:g}}function Ge(e,t){const{projectId:r,appId:n,apiKey:o}=e.options;return{url:`${S}/projects/${r}/apps/${n}:${Be}?key=${o}`,body:{recaptcha_v3_token:t}}}function Xe(e,t){const{projectId:r,appId:n,apiKey:o}=e.options;return{url:`${S}/projects/${r}/apps/${n}:${ze}?key=${o}`,body:{recaptcha_enterprise_token:t}}}function Z(e,t){const{projectId:r,appId:n,apiKey:o}=e.options;return{url:`${S}/projects/${r}/apps/${n}:${Ke}?key=${o}`,body:{debug_token:t}}}/**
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
 */const Ve="firebase-app-check-database",Ye=1,T="firebase-app-check-store",Q="debug-token";let w=null;function ee(){return w||(w=new Promise((e,t)=>{try{const r=indexedDB.open(Ve,Ye);r.onsuccess=n=>{e(n.target.result)},r.onerror=n=>{var o;t(d.create("storage-open",{originalErrorMessage:(o=n.target.error)==null?void 0:o.message}))},r.onupgradeneeded=n=>{const o=n.target.result;switch(n.oldVersion){case 0:o.createObjectStore(T,{keyPath:"compositeKey"})}}}catch(r){t(d.create("storage-open",{originalErrorMessage:r==null?void 0:r.message}))}}),w)}function Je(e){return re(ne(e))}function Ze(e,t){return te(ne(e),t)}function Qe(e){return te(Q,e)}function et(){return re(Q)}async function te(e,t){const n=(await ee()).transaction(T,"readwrite"),i=n.objectStore(T).put({compositeKey:e,value:t});return new Promise((s,a)=>{i.onsuccess=u=>{s()},n.onerror=u=>{var c;a(d.create("storage-set",{originalErrorMessage:(c=u.target.error)==null?void 0:c.message}))}})}async function re(e){const r=(await ee()).transaction(T,"readonly"),o=r.objectStore(T).get(e);return new Promise((i,s)=>{o.onsuccess=a=>{const u=a.target.result;i(u?u.value:void 0)},r.onerror=a=>{var u;s(d.create("storage-get",{originalErrorMessage:(u=a.target.error)==null?void 0:u.message}))}})}function ne(e){return`${e.options.appId}-${e.name}`}/**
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
 */const f=new me("@firebase/app-check");/**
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
 */async function tt(e){if(X()){let t;try{t=await Je(e)}catch(r){f.warn(`Failed to read token from IndexedDB. Error: ${r}`)}return t}}function v(e,t){return X()?Ze(e,t).catch(r=>{f.warn(`Failed to write token to IndexedDB. Error: ${r}`)}):Promise.resolve()}async function rt(e){let t;try{t=await et()}catch{}if(t)return t;{const r=crypto.randomUUID();let n=`To use this token for app debugging, register it with your project.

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
`,console.log(n),Qe(r).catch(s=>f.warn(`Failed to persist debug token to IndexedDB. Error: ${s}`)),r}}/**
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
 */function x(){return C().enabled}async function N(){const e=C();if(e.enabled&&e.token)return e.token.promise;throw Error(`
            Can't get debug token in production mode.
        `)}function nt(e){const t=Ae(),r=C();if(r.initialized=!0,typeof t.FIREBASE_APPCHECK_DEBUG_TOKEN!="string"&&t.FIREBASE_APPCHECK_DEBUG_TOKEN!==!0)return;r.enabled=!0;const n=new m;r.token=n,typeof t.FIREBASE_APPCHECK_DEBUG_TOKEN=="string"?n.resolve(t.FIREBASE_APPCHECK_DEBUG_TOKEN):n.resolve(rt(e))}/**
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
 */const ot={error:"UNKNOWN_ERROR"};function it(e){return be.encodeString(JSON.stringify(e),!1)}async function A(e,t=!1,r=!1){const n=e.app;M(n);const o=l(n);let i=o.token,s;if(i&&!k(i)&&(o.token=void 0,i=void 0),!i){const c=await o.cachedTokenPromise;c&&(k(c)?i=c:await v(n,void 0))}if(!t&&i&&k(i))return{token:i.token};let a=!1;if(x())try{const c=await N();o.exchangeTokenPromise||(o.exchangeTokenPromise=P(Z(n,c),e.heartbeatServiceProvider).finally(()=>{o.exchangeTokenPromise=void 0}),a=!0);const g=await o.exchangeTokenPromise;return await v(n,g),o.token=g,{token:g.token}}catch(c){return c.code==="appCheck/throttled"||c.code==="appCheck/initial-throttle"?f.warn(c.message):r&&f.error(c),I(c)}try{o.exchangeTokenPromise||(o.exchangeTokenPromise=o.provider.getToken().finally(()=>{o.exchangeTokenPromise=void 0}),a=!0),i=await l(n).exchangeTokenPromise}catch(c){c.code==="appCheck/throttled"||c.code==="appCheck/initial-throttle"?f.warn(c.message):r&&f.error(c),s=c}let u;return i?s?k(i)?u={token:i.token,internalError:s}:u=I(s):(u={token:i.token},o.token=i,await v(n,i)):u=I(s),a&&oe(n,u),u}async function st(e){const t=e.app;M(t);const{provider:r}=l(t);if(x()){const n=await N(),o=Z(t,n);o.body.limited_use=!0;const{token:i}=await P(o,e.heartbeatServiceProvider);return{token:i}}else{const{token:n}=await r.getToken(!0);return{token:n}}}function O(e,t,r,n){const{app:o}=e,i=l(o),s={next:r,error:n,type:t};if(i.tokenObservers=[...i.tokenObservers,s],i.token&&k(i.token)){const a=i.token;Promise.resolve().then(()=>{r({token:a.token}),q(e)}).catch(()=>{})}i.cachedTokenPromise.then(()=>q(e))}function H(e,t){const r=l(e),n=r.tokenObservers.filter(o=>o.next!==t);n.length===0&&r.tokenRefresher&&r.tokenRefresher.isRunning()&&r.tokenRefresher.stop(),r.tokenObservers=n}function q(e){const{app:t}=e,r=l(t);let n=r.tokenRefresher;n||(n=at(e),r.tokenRefresher=n),!n.isRunning()&&r.isTokenAutoRefreshEnabled&&n.start()}function at(e){const{app:t}=e;return new qe(async()=>{const r=l(t);let n;if(r.token?n=await A(e,!0):n=await A(e),n.error)throw n.error;if(n.internalError)throw n.internalError},()=>!0,()=>{const r=l(t);if(r.token){let n=r.token.issuedAtTimeMillis+(r.token.expireTimeMillis-r.token.issuedAtTimeMillis)*.5+3e5;const o=r.token.expireTimeMillis-300*1e3;return n=Math.min(n,o),Math.max(0,n-Date.now())}else return 0},j.RETRIAL_MIN_WAIT,j.RETRIAL_MAX_WAIT)}function oe(e,t){const r=l(e).tokenObservers;for(const n of r)try{n.type==="EXTERNAL"&&t.error!=null?n.error(t.error):n.next(t)}catch{}}function k(e){return e.expireTimeMillis-Date.now()>0}function I(e){return{token:it(ot),error:e}}/**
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
 */class ct{constructor(t,r){this.app=t,this.heartbeatServiceProvider=r}_delete(){const{tokenObservers:t}=l(this.app);for(const r of t)H(this.app,r.next);return Promise.resolve()}}function lt(e,t){return new ct(e,t)}function ut(e){return{getToken:t=>A(e,t),getLimitedUseToken:()=>st(e),addTokenListener:t=>O(e,"INTERNAL",t),removeTokenListener:t=>H(e.app,t)}}const dt="@firebase/app-check",ht="0.13.2";/**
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
 */const ft="https://www.google.com/recaptcha/api.js",pt="https://www.google.com/recaptcha/enterprise.js";function gt(e,t){const r=new m,n=l(e);n.reCAPTCHAState={initialized:r};const o=ie(e),i=E(!1);return i?_(e,t,i,o,r):Tt(()=>{const s=E(!1);if(!s)throw new Error("no recaptcha");_(e,t,s,o,r)}),r.promise}function kt(e,t){const r=new m,n=l(e);n.reCAPTCHAState={initialized:r};const o=ie(e),i=E(!0);return i?_(e,t,i,o,r):bt(()=>{const s=E(!0);if(!s)throw new Error("no recaptcha");_(e,t,s,o,r)}),r.promise}function _(e,t,r,n,o){r.ready(()=>{mt(e,t,r,n),o.resolve(r)})}function ie(e){const t=`fire_app_check_${e.name}`,r=document.createElement("div");return r.id=t,r.style.display="none",document.body.appendChild(r),t}async function se(e){M(e);const r=await l(e).reCAPTCHAState.initialized.promise;return new Promise((n,o)=>{const i=l(e).reCAPTCHAState;r.ready(()=>{n(r.execute(i.widgetId,{action:"fire_app_check"}))})})}function mt(e,t,r,n){const o=r.render(n,{sitekey:t,size:"invisible",callback:()=>{l(e).reCAPTCHAState.succeeded=!0},"error-callback":()=>{l(e).reCAPTCHAState.succeeded=!1}}),i=l(e);i.reCAPTCHAState={...i.reCAPTCHAState,widgetId:o}}function Tt(e){const t=document.createElement("script");V(t,ft),t.onload=e,document.head.appendChild(t)}function bt(e){const t=document.createElement("script");V(t,pt+"?render=explicit"),t.onload=e,document.head.appendChild(t)}/**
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
 */class ae{constructor(t){this._siteKey=t,this._throttleData=null}async getToken(t=!1){var o,i,s;le(this._throttleData);const r=await se(this._app).catch(a=>{throw d.create("recaptcha-error")});if(!((o=l(this._app).reCAPTCHAState)!=null&&o.succeeded))throw d.create("recaptcha-error");let n;try{const a=Ge(this._app,r);t&&(a.body.limited_use=!0),n=await P(a,this._heartbeatServiceProvider)}catch(a){throw(i=a.code)!=null&&i.includes("fetch-status-error")?(this._throttleData=ce(Number((s=a.customData)==null?void 0:s.httpStatus),this._throttleData),d.create("initial-throttle",{time:$(this._throttleData.allowRequestsAfter-Date.now()),httpStatus:this._throttleData.httpStatus})):a}return this._throttleData=null,n}initialize(t){this._app=t,this._heartbeatServiceProvider=D(t,"heartbeat"),gt(t,this._siteKey).catch(()=>{})}isEqual(t){return t instanceof ae?this._siteKey===t._siteKey:!1}}class F{constructor(t){this._siteKey=t,this._throttleData=null}async getToken(t=!1){var o,i,s;le(this._throttleData);const r=await se(this._app).catch(a=>{throw d.create("recaptcha-error")});if(!((o=l(this._app).reCAPTCHAState)!=null&&o.succeeded))throw d.create("recaptcha-error");let n;try{const a=Xe(this._app,r);t&&(a.body.limited_use=!0),n=await P(a,this._heartbeatServiceProvider)}catch(a){throw(i=a.code)!=null&&i.includes("fetch-status-error")?(this._throttleData=ce(Number((s=a.customData)==null?void 0:s.httpStatus),this._throttleData),d.create("initial-throttle",{time:$(this._throttleData.allowRequestsAfter-Date.now()),httpStatus:this._throttleData.httpStatus})):a}return this._throttleData=null,n}initialize(t){this._app=t,this._heartbeatServiceProvider=D(t,"heartbeat"),kt(t,this._siteKey).catch(()=>{})}isEqual(t){return t instanceof F?this._siteKey===t._siteKey:!1}}class L{constructor(t){this._customProviderOptions=t}async getToken(){const t=await this._customProviderOptions.getToken(),r=_e(t.token),n=r!==null&&r<Date.now()&&r>0?r*1e3:Date.now();return{...t,issuedAtTimeMillis:n}}initialize(t){this._app=t}isEqual(t){return t instanceof L?this._customProviderOptions.getToken.toString()===t._customProviderOptions.getToken.toString():!1}}function ce(e,t){if(e===404||e===403)return{backoffCount:1,allowRequestsAfter:Date.now()+je,httpStatus:e};{const r=t?t.backoffCount:0,n=Ce(r,1e3,2);return{backoffCount:r+1,allowRequestsAfter:Date.now()+n,httpStatus:e}}}function le(e){if(e&&Date.now()-e.allowRequestsAfter<=0)throw d.create("throttled",{time:$(e.allowRequestsAfter-Date.now()),httpStatus:e.httpStatus})}/**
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
 */function W(e=Ee(),t){var o;e=we(e);const r=D(e,"app-check");if(C().initialized||nt(e),x()&&N().then(i=>{console.log(`Firebase App Check debug token: ${i}`)}),r.isInitialized()){const i=r.getImmediate(),s=r.getOptions();if(s&&!!s.isTokenAutoRefreshEnabled==!!t.isTokenAutoRefreshEnabled&&((o=s.provider)!=null&&o.isEqual(t.provider)))return i;throw d.create("already-initialized",{appName:e.name})}const n=r.initialize({options:t});return wt(e,t.provider,t.isTokenAutoRefreshEnabled),l(e).isTokenAutoRefreshEnabled&&O(n,"INTERNAL",()=>{}),n}function wt(e,t,r=!1){const n=Le(e,{...J});n.activated=!0,n.provider=t,n.cachedTokenPromise=tt(e).then(o=>(o&&k(o)&&(n.token=o,oe(e,{token:o.token})),o)),n.isTokenAutoRefreshEnabled=r&&e.automaticDataCollectionEnabled,!e.automaticDataCollectionEnabled&&r&&f.warn("`isTokenAutoRefreshEnabled` is true but `automaticDataCollectionEnabled` was set to false during `initializeApp()`. This blocks automatic token refresh."),n.provider.initialize(e)}function Ot(e,t){const r=e.app,n=l(r);n.tokenRefresher&&(t===!0?n.tokenRefresher.start():n.tokenRefresher.stop()),n.isTokenAutoRefreshEnabled=t}async function Et(e,t){const r=await A(e,t);if(r.error)throw r.error;if(r.internalError)throw r.internalError;return{token:r.token}}function Ht(e,t,r,n){let o=()=>{},i=()=>{};return t.next!=null?o=t.next.bind(t):o=t,t.error!=null&&(i=t.error.bind(t)),O(e,"EXTERNAL",o,i),()=>H(e.app,o)}/**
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
 */const At="app-check",U="app-check-internal";function _t(){z(new K(At,e=>{const t=e.getProvider("app").getImmediate(),r=e.getProvider("heartbeat");return lt(t,r)},"PUBLIC").setInstantiationMode("EXPLICIT").setInstanceCreatedCallback((e,t,r)=>{e.getProvider(U).initialize()})),z(new K(U,e=>{const t=e.getProvider("app-check").getImmediate();return ut(t)},"PUBLIC").setInstantiationMode("EXPLICIT")),G(dt,ht)}_t();const ue={apiKey:"AIzaSyBEojY0lqhGXmAq_mCEY9GMSag6TDiGhEw",authDomain:"financetrackerpro-d47e1.firebaseapp.com",projectId:"financetrackerpro-d47e1",storageBucket:"financetrackerpro-d47e1.firebasestorage.app",messagingSenderId:"76033728287",appId:"1:76033728287:web:3e57b2d177e3a916175a2a"},p=Y(ue),B=ge.getPlatform()==="ios",de={apiKey:"IOS_API_KEY_PMP",appId:"IOS_APP_ID_PMP"},he=B?Y({...ue,...de},"ia"):p;let R=null;if(B){let e=null;const t=async()=>{const{FirebaseAppCheck:r}=await ke(async()=>{const{FirebaseAppCheck:n}=await import("./index-DsLs3vyH.js").then(o=>o.a);return{FirebaseAppCheck:n}},__vite__mapDeps([0,1,2]));return e||(e=r.initialize({isTokenAutoRefreshEnabled:!0})),await e,r};R=W(he,{provider:new L({getToken:async()=>{const r=await Promise.race([(async()=>(await t()).getToken())(),new Promise((n,o)=>setTimeout(()=>o(new Error("App Check sin respuesta")),8e3))]);return{token:r.token,expireTimeMillis:r.expireTimeMillis??Date.now()+1800*1e3}}}),isTokenAutoRefreshEnabled:!0})}else W(p,{provider:new F("6LenvykuAAAAADZgo7NzOEdWpvLjPP1_a97RMmwF"),isTokenAutoRefreshEnabled:!0});const Ct=()=>{R&&Et(R).catch(()=>{})},fe=B?ve(p,{persistence:[ye,Re]}):Ie(p);fe.languageCode="es";const pe=new Pe;pe.setCustomParameters({prompt:"select_account"});const Pt=De(p,{ignoreUndefinedProperties:!0,localCache:Se({tabManager:Me()})}),vt=Ne(p,"europe-west1"),It=$e(he,{backend:new xe}),yt="gemini-3.5-flash-lite",Rt="gemini-3.8-flash",Ft=Object.freeze(Object.defineProperty({__proto__:null,IOS_APP:de,MODEL_TEXT:yt,MODEL_VISION:Rt,ai:It,app:p,auth:fe,db:Pt,functions:vt,googleProvider:pe,precalentarIA:Ct},Symbol.toStringTag,{value:"Module"}));export{L as C,ae as R,F as a,Ft as f,Et as g,W as i,Ht as o,Ot as s};
