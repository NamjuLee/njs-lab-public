var k=Object.defineProperty;var C=(r,t,i)=>t in r?k(r,t,{enumerable:!0,configurable:!0,writable:!0,value:i}):r[t]=i;var e=(r,t,i)=>C(r,typeof t!="symbol"?t+"":t,i);const E=`
.llm-tutorial {
	display: flex;
	flex-direction: column;
	width: 100%;
	height: 100%;
	min-height: 0;
	background: var(--shell-bg, var(--mainBGColor, #232323));
	color: var(--shell-text, var(--mainFontColor, #bebebe));
	font: 14px/1.5 sans-serif;
}

.llm-tutorial * {
	box-sizing: border-box;
}

.llm-tutorial header {
	padding: 12px;
	border-bottom: 1px solid var(--shell-border, var(--borderColor, #555));
}

.llm-tutorial h2 {
	margin: 0 0 6px;
	color: var(--shell-text, var(--mainFontColorHighlight, #eee));
	font-size: 16px;
	font-weight: 400;
}

.llm-tutorial .llm-title-row {
	display: flex;
	align-items: center;
	justify-content: space-between;
	gap: 12px;
}

.llm-tutorial [data-action="language"] {
	flex-shrink: 0;
	font-size: 12px;
}

.llm-tutorial p {
	margin: 4px 0 0;
}

.llm-tutorial .llm-status {
	font-size: 12px;
}

.llm-tutorial .llm-messages {
	flex: 1;
	min-height: 0;
	overflow-y: auto;
	padding: 0 12px;
}

.llm-tutorial .llm-message {
	padding: 12px 0;
	border-bottom: 1px solid var(--shell-border, var(--borderColor, #555));
	white-space: pre-wrap;
	overflow-wrap: anywhere;
}

.llm-tutorial .llm-message strong {
	color: var(--shell-text, var(--mainFontColorHighlight, #eee));
	font-weight: 400;
}

.llm-tutorial .llm-content {
	margin-top: 4px;
}

.llm-tutorial details {
	padding: 0 12px;
	border-top: 1px solid var(--shell-border, var(--borderColor, #555));
	font-size: 12px;
}

.llm-tutorial summary {
	padding: 8px 0;
	cursor: pointer;
}

.llm-tutorial ol {
	max-height: 120px;
	overflow: auto;
	margin: 0 0 8px;
	padding-left: 24px;
	overflow-wrap: anywhere;
}

.llm-tutorial form {
	display: flex;
	flex-wrap: wrap;
	align-items: center;
	gap: 6px;
	padding: 12px;
	border-top: 1px solid var(--shell-border, var(--borderColor, #555));
}

.llm-tutorial textarea,
.llm-tutorial button {
	margin: 0;
	border: 1px solid var(--shell-border, var(--borderColor, #777));
	border-radius: 4px;
	background: var(--shell-panel, var(--secondBGColor, #3c3c3c));
	color: inherit;
	font: inherit;
}

.llm-tutorial .llm-controls {
	display: flex;
	gap: 6px;
}

.llm-tutorial textarea {
	flex: 1 1 180px;
	min-width: 0;
	padding: 8px;
	resize: none;
}

.llm-tutorial textarea::placeholder {
	color: inherit;
	opacity: .65;
}

.llm-tutorial button {
	padding: 5px 9px;
	cursor: pointer;
}

.llm-tutorial button:hover:not(:disabled) {
	border-color: currentColor;
}

.llm-tutorial button:disabled {
	opacity: .45;
	cursor: default;
}

.llm-tutorial :focus-visible {
	outline: 1px solid var(--shell-accent, currentColor);
	outline-offset: 2px;
}
`,o=(r,t)=>typeof r=="string"?r:r[t],l={title:{en:"LLM tutorial",ko:"LLM 학습"},description:{en:"Enter a message to start.",ko:"메시지를 입력해 시작하세요."},ready:{en:"Ready",ko:"준비"},send:{en:"Send",ko:"전송"},sending:{en:"Responding",ko:"응답 중"},stop:{en:"Stop",ko:"중단"},reset:{en:"New chat",ko:"새 대화"},message:{en:"Message",ko:"메시지"},placeholder:{en:"Message · Shift+Enter for a new line",ko:"메시지 입력 · Shift+Enter 줄바꿈"},messages:{en:"Conversation",ko:"대화 기록"},steps:{en:"Execution steps",ko:"실행 과정"},user:{en:"You",ko:"나"},assistant:{en:"AI",ko:"AI"},system:{en:"System",ko:"시스템"}};class M{constructor(t,i={}){e(this,"divHost");e(this,"divMain",document.createElement("div"));e(this,"divMessages",document.createElement("div"));e(this,"divStatus",document.createElement("p"));e(this,"title",document.createElement("h2"));e(this,"description",document.createElement("p"));e(this,"summary",document.createElement("summary"));e(this,"listSteps",document.createElement("ol"));e(this,"form",document.createElement("form"));e(this,"input",document.createElement("textarea"));e(this,"buttonSend",document.createElement("button"));e(this,"buttonStop",document.createElement("button"));e(this,"buttonReset",document.createElement("button"));e(this,"buttonLanguage",document.createElement("button"));e(this,"contents",new Map);e(this,"steps",[]);e(this,"language","en");e(this,"statusText",l.ready);e(this,"nextMessage",0);e(this,"busy",!1);e(this,"destroyed",!1);e(this,"options");this.options=i;const s=typeof t=="string"?document.getElementById(t):t;if(!(s instanceof HTMLDivElement))throw new Error(`div를 찾을 수 없습니다: ${t}`);this.divHost=s,this.divMain.className="llm-tutorial";const n=document.createElement("style");n.textContent=E;const u=document.createElement("header"),d=document.createElement("div");d.className="llm-title-row",this.buttonLanguage.type="button",this.buttonLanguage.dataset.action="language",d.append(this.title,this.buttonLanguage),this.divStatus.className="llm-status",this.divStatus.setAttribute("role","status"),u.append(d,this.description,this.divStatus),this.divMessages.className="llm-messages",this.divMessages.setAttribute("role","log");const g=document.createElement("details");this.listSteps.dataset.role="steps",g.append(this.summary,this.listSteps),this.input.rows=2,this.buttonSend.type="submit",this.buttonStop.type="button",this.buttonStop.disabled=!0,this.buttonReset.type="button";const p=document.createElement("div");p.className="llm-controls",p.append(this.buttonSend,this.buttonStop,this.buttonReset),this.form.append(this.input,p),this.divMain.append(n,u,this.divMessages,g,this.form),this.divHost.append(this.divMain),this.form.onsubmit=a=>{a.preventDefault(),this.submit()},this.input.onkeydown=a=>{a.key==="Enter"&&!a.shiftKey&&!a.isComposing&&a.keyCode!==229&&(a.preventDefault(),this.submit())},this.buttonStop.onclick=()=>{var a,c;return(c=(a=this.options).onStop)==null?void 0:c.call(a)},this.buttonReset.onclick=()=>{var a,c;return(c=(a=this.options).onReset)==null?void 0:c.call(a)},this.buttonLanguage.onclick=()=>{this.language=this.language==="en"?"ko":"en",this.refreshLanguage()},this.refreshLanguage()}refreshLanguage(){this.divMain.lang=this.language,this.title.textContent=o(this.options.title??l.title,this.language),this.description.textContent=o(this.options.description??l.description,this.language),this.summary.textContent=o(l.steps,this.language),this.divStatus.textContent=o(this.statusText,this.language),this.buttonLanguage.textContent=this.language==="en"?"한국어":"English",this.buttonLanguage.lang=this.language==="en"?"ko":"en",this.buttonLanguage.title=this.language==="en"?"Switch to Korean":"영어로 전환",this.buttonSend.textContent=o(this.busy?l.sending:l.send,this.language),this.buttonStop.textContent=o(l.stop,this.language),this.buttonReset.textContent=o(l.reset,this.language),this.input.placeholder=o(l.placeholder,this.language),this.input.setAttribute("aria-label",o(l.message,this.language)),this.divMessages.setAttribute("aria-label",o(l.messages,this.language));for(const t of this.contents.values())t.label.textContent=o(l[t.role],this.language),t.body.textContent=o(t.text,this.language);for(const t of this.steps)t.item.textContent=`${t.id} · ${o(t.detail,this.language)}`}submit(){const t=this.input.value.trim();!t||this.busy||this.destroyed||!this.options.onSend||(this.input.value="",this.options.onSend(t))}addMessage(t,i){if(this.destroyed)return"";const s=String(++this.nextMessage),n=document.createElement("div");n.className="llm-message",n.dataset.role=t;const u=document.createElement("strong");u.textContent=o(l[t],this.language);const d=document.createElement("div");return d.className="llm-content",d.textContent=o(i,this.language),n.append(u,d),this.contents.set(s,{body:d,label:u,role:t,text:i}),this.divMessages.append(n),this.scrollToEnd(),s}updateMessage(t,i){if(this.destroyed)return;const s=this.contents.get(t);s&&(s.text=i,s.body.textContent=o(i,this.language)),this.scrollToEnd()}setBusy(t){this.destroyed||(this.busy=t,this.buttonSend.disabled=t,this.buttonSend.textContent=o(t?l.sending:l.send,this.language),this.buttonStop.disabled=!t,this.divMessages.setAttribute("aria-busy",String(t)),t||this.input.focus())}setStatus(t){this.destroyed||(this.statusText=t,this.divStatus.textContent=o(t,this.language))}addStep(t,i){var n;if(this.destroyed)return;const s=document.createElement("li");s.dataset.step=t,s.textContent=`${t} · ${o(i,this.language)}`,this.listSteps.append(s),this.steps.push({item:s,id:t,detail:i}),this.steps.length>100&&((n=this.steps.shift())==null||n.item.remove())}clearSteps(){this.listSteps.replaceChildren(),this.steps=[]}clear(){this.divMessages.replaceChildren(),this.contents.clear(),this.clearSteps(),this.input.value=""}scrollToEnd(){this.divMessages.scrollTop=this.divMessages.scrollHeight}destroy(){this.destroyed||(this.destroyed=!0,this.form.onsubmit=null,this.input.onkeydown=null,this.buttonStop.onclick=null,this.buttonReset.onclick=null,this.buttonLanguage.onclick=null,this.contents.clear(),this.steps=[],this.divMain.remove())}}class L{constructor(t={}){e(this,"active");e(this,"destroyed",!1);e(this,"callbacks");this.callbacks=t}get isRunning(){return this.active!==void 0}async run(t,i){var d,g,p,a,c,v,x,y;if(this.destroyed||this.active)return;const s=new AbortController;this.active=s;const n=()=>!this.destroyed&&this.active===s,u=Object.freeze(t.map(h=>Object.freeze({...h})));try{if((g=(d=this.callbacks).onStart)==null||g.call(d),!n())return;const h=await i({messages:u,signal:s.signal,emitToken:f=>{var b,m;n()&&((m=(b=this.callbacks).onToken)==null||m.call(b,f))},reportStep:(f,b)=>{var m,S;n()&&((S=(m=this.callbacks).onStep)==null||S.call(m,f,b))}});if(!n())return;if(typeof h!="string"||!h.trim())throw new Error("응답이 비어 있습니다.");(a=(p=this.callbacks).onComplete)==null||a.call(p,h)}catch(h){n()&&((v=(c=this.callbacks).onError)==null||v.call(c,h instanceof Error?h:new Error(String(h))))}finally{n()&&(this.active=void 0,(y=(x=this.callbacks).onFinish)==null||y.call(x))}}cancel(){var i,s,n,u;if(!this.active)return;const t=this.active;this.active=void 0,t.abort();try{(s=(i=this.callbacks).onCancel)==null||s.call(i)}finally{(u=(n=this.callbacks).onFinish)==null||u.call(n)}}destroy(){if(this.destroyed)return;this.destroyed=!0;const t=this.active;this.active=void 0,t==null||t.abort()}}export{L as R,M as V};
