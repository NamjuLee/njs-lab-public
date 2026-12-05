class T extends Error{constructor(t,s){super(t),this.detail=s}}class K{constructor(t){this.id=t.id,this.name=t.name,this.detail=t.detail,this.primary=t.primary,this.color=t.color,this.join=t.join,this.runningDetail=t.runningDetail,this.failureDetail=t.failureDetail,this.logInput=t.logInput,this.logOutput=t.logOutput,this.run=t.run}}class U{constructor(t,s,e){this.from=t,this.to=s,this.when=e}}class Z{constructor(t,s,e,i){this.start=t,this.nodes=s,this.edges=e,this.outputId=i}async run(t,s="sequential",e){const i={question:"",messages:[],answer:"",branchAnswers:{}},o=new Map(this.nodes.map(d=>[d.id,d])),r=e?[{id:e.nodeId,state:structuredClone(e.state)}]:[{id:this.start,state:i}],a=new Map,n=d=>{var f;if(!((f=o.get(d.id))!=null&&f.join)){r.push(d);return}const c=(a.get(d.id)??[]).filter(b=>b.from!==d.from);c.push(d);const m=new Set(this.edges.filter(b=>b.to===d.id).map(b=>b.from));if(c.length<m.size){a.set(d.id,c);return}const p=Object.fromEntries(c.map(({from:b,state:w})=>[b,w.answer]));r.push({id:d.id,state:{...c[0].state,answer:"",branchAnswers:p}}),a.delete(d.id)},l=async({id:d,state:c})=>{t.signal.throwIfAborted();const m=o.get(d);if(!m)throw new Error(`Unknown agent node: ${d}`);const p=I(m.logInput,c,t);t.reportNode({id:m.id,state:"running",detail:m.runningDetail,input:p});try{const f=await m.run(c,t);t.signal.throwIfAborted();const b=this.edges.filter(k=>k.from===m.id),w=b.filter(k=>{var S;return(S=k.when)==null?void 0:S.call(k,c)}),C=w.length>0?w:b.filter(k=>!k.when),y=[...new Set(C.map(k=>k.to))],A=m.id===this.outputId||this.outputId===void 0&&y.length===0&&c.answer.trim(),L=y.map(k=>({id:k,from:d,state:y.length===1?c:structuredClone(c)})),R=I(m.logOutput,c,t);return t.reportNode({id:m.id,state:"completed",detail:f??void 0,nextId:y[0],nextIds:y,output:R}),{answer:A?c.answer:void 0,next:L}}catch(f){if(!t.signal.aborted){const b=f instanceof T?f.detail:m.failureDetail;t.reportNode({id:m.id,state:"failed",detail:b})}throw f}};let h="";const u=Math.max(20,this.nodes.length*2);for(let d=0;d<r.length;){t.signal.throwIfAborted();const c=s==="parallel"?r.length:d+1;if(c>u)throw new Error("Agent graph exceeded its step limit");let m;if(c===d+1)m=[await l(r[d])];else{const p=await Promise.allSettled(r.slice(d,c).map(l));t.signal.throwIfAborted(),m=p.map(f=>{if(f.status==="rejected")throw f.reason;return f.value})}for(const p of m){h=p.answer??h;for(const f of p.next)n(f)}d=c}if(a.size>0)throw new Error(`Missing inputs for join: ${[...a.keys()].join(", ")}`);return h}}function I(g,t,s){try{return g&&structuredClone(g(t,s))}catch{return}}class J{constructor(t={}){this.destroyed=!1,this.callbacks=t}get isRunning(){return this.active!==void 0}async run(t,s,e){var a,n,l,h,u,d,c,m;if(this.destroyed||this.active)return;const i=new AbortController;this.active=i;const o=()=>!this.destroyed&&this.active===i,r=Object.freeze(s.map(p=>Object.freeze({...p})));try{if((n=(a=this.callbacks).onStart)==null||n.call(a),!o())return;const p=await e({question:t,history:r,signal:i.signal,reportNode:f=>{var b,w;o()&&((w=(b=this.callbacks).onNode)==null||w.call(b,f))},waitForInput:f=>{if(i.signal.throwIfAborted(),this.pendingInput)throw new Error("A question is already waiting for input");return new Promise((b,w)=>{var y,A;const C=()=>{this.pendingInput=void 0,w(i.signal.reason)};i.signal.addEventListener("abort",C,{once:!0}),this.pendingInput=L=>{i.signal.removeEventListener("abort",C),b(L)},(A=(y=this.callbacks).onInputRequested)==null||A.call(y,f)})}});if(!o())return;if(typeof p!="string"||!p.trim())throw new Error("응답이 비어 있습니다.");(h=(l=this.callbacks).onComplete)==null||h.call(l,p)}catch(p){o()&&((d=(u=this.callbacks).onError)==null||d.call(u,p instanceof Error?p:new Error(String(p))))}finally{o()&&(this.active=void 0,this.pendingInput=void 0,(m=(c=this.callbacks).onFinish)==null||m.call(c))}}resume(t){const s=this.pendingInput;return!s||!t.trim()?!1:(this.pendingInput=void 0,s(t),!0)}cancel(){var s,e,i,o;if(!this.active)return;const t=this.active;this.active=void 0,t.abort();try{(e=(s=this.callbacks).onCancel)==null||e.call(s)}finally{(o=(i=this.callbacks).onFinish)==null||o.call(i)}}destroy(){if(this.destroyed)return;this.destroyed=!0;const t=this.active;this.active=void 0,t==null||t.abort()}}function z(g,t){return typeof g=="string"?g:g[t]}const M={title:{en:"Execution graph",ko:"실행 그래프"},controls:{viewport:{en:"Graph viewport",ko:"그래프 화면"},toolbar:{en:"Graph view controls",ko:"그래프 화면 조작"},zoomIn:{en:"Zoom in",ko:"확대"},zoomOut:{en:"Zoom out",ko:"축소"},reset:{en:"Reset view",ko:"화면 초기화"},resetDetail:{en:"Reset zoom, pan, and node positions",ko:"확대·축소, 화면 이동, 노드 위치를 초기화합니다"},hint:{en:"Drag the background to pan. Drag a node to move it.",ko:"빈 공간을 끌어 화면을 이동하고, 노드를 끌어 위치를 바꿉니다."}},legend:{title:{en:"Legend",ko:"범례"},agents:{en:"Agent nodes",ko:"에이전트 노드"},statuses:{en:"Status rings",ko:"상태 테두리"}},status:{idle:{en:"Waiting",ko:"대기"},running:{en:"Running",ko:"실행 중"},waiting:{en:"Waiting for input",ko:"입력 대기"},completed:{en:"Completed",ko:"완료"},failed:{en:"Failed",ko:"실패"},cancelled:{en:"Stopped",ko:"중단"},skipped:{en:"Skipped",ko:"건너뜀"}}},D=[{state:"running",color:"#c89938"},{state:"waiting",color:"#5f87b4"},{state:"completed",color:"#4d9d79"},{state:"failed",color:"#c56262"},{state:"cancelled",color:"#b0804e"}],B=Object.fromEntries(D.map(({state:g,color:t})=>[g,t]));class H{constructor(t){this.nodes=t,this.element=document.createElement("details"),this.summary=document.createElement("summary"),this.panel=document.createElement("div"),this.element.className="ga-canvas-legend",this.panel.className="ga-canvas-legend-panel",this.element.append(this.summary,this.panel)}setLanguage(t){this.summary.textContent=z(M.legend.title,t);const s=this.nodes.flatMap(({id:i,name:o,color:r})=>{if(!r)return[];const a=z(o,t);return[{label:a===i?i:`${a} · ${i}`,color:r}]}),e=D.map(({state:i,color:o})=>({label:z(M.status[i],t),color:o}));this.panel.replaceChildren(),s.length>0&&this.panel.append(this.group(z(M.legend.agents,t),s)),this.panel.append(this.group(z(M.legend.statuses,t),e,!0))}group(t,s,e=!1){const i=document.createElement("section"),o=document.createElement("strong");o.textContent=t;const r=document.createElement("ul");r.setAttribute("role","list");for(const{label:a,color:n}of s){const l=document.createElement("li"),h=document.createElement("span");h.className="ga-legend-swatch",e&&(h.dataset.ring="true"),h.style.color=n,h.setAttribute("aria-hidden","true"),l.append(h,a),r.append(l)}return i.append(o,r),i}}class q{constructor(t){this.nodes=[],this.gap=0,this.connections=new Set(t.map(({from:s,to:e})=>`${Math.min(s,e)}:${Math.max(s,e)}`))}reset(t,s){this.gap=s,this.nodes=t.map(({x:e,y:i})=>({x:e,y:i,homeX:e,homeY:i,vx:0,vy:0}))}snapshot(){return this.nodes.map(t=>({...t}))}restore(t){this.nodes=t}move(t,s){const e=this.nodes[t];e.x=s.x,e.y=s.y,e.vx=0,e.vy=0}place(t,s){this.move(t,s),this.nodes[t].homeX=s.x,this.nodes[t].homeY=s.y}step(t,s=-1){const e=Math.max(0,Math.min(t,.05)),i=Math.max(1,Math.ceil(e*120)),o=e/i;let r=!1;for(let a=0;a<i;a++)r=this.integrate(o,s);return r}integrate(t,s){const e=this.nodes.map(a=>({x:(a.homeX-a.x)*4,y:(a.homeY-a.y)*4})),i=this.gap*.52;for(let a=0;a<this.nodes.length;a++)for(let n=a+1;n<this.nodes.length;n++){const l=this.nodes[a],h=this.nodes[n],u=h.x-l.x,d=h.y-l.y,c=Math.hypot(u,d),m=this.connections.has(`${a}:${n}`),p=h.homeX-l.homeX,f=h.homeY-l.homeY,b=m?(c-Math.hypot(p,f))*27:0,w=Math.max(0,i-c)*36,C=b-w;let y=c>.001?C*u/c:C,A=c>.001?C*d/c:0;m&&(y+=(u-p)*10,A+=(d-f)*10),e[a].x+=y,e[a].y+=A,e[n].x-=y,e[n].y-=A}const o=Math.exp(-8*t);let r=!1;for(const[a,n]of this.nodes.entries()){if(a===s)continue;const l=e[a];n.vx=(n.vx+l.x*t)*o,n.vy=(n.vy+l.y*t)*o,n.x+=n.vx*t,n.y+=n.vy*t,(Math.hypot(n.vx,n.vy)>.35||Math.hypot(l.x,l.y)>2)&&(r=!0)}return r}}function P(g,t,s,e){const i=Array(g).fill(-1);i[t]=0;const o=[t];for(const d of o)for(const c of s)c.from!==d||i[c.to]>=0||(i[c.to]=i[d]+1,o.push(c.to));const r=Math.max(...i)+1,a=[];for(const[d,c]of i.entries()){const m=c>=0?c:r;(a[m]??(a[m]=[])).push(d)}const n=e<500,l=Math.max(1,a.length-1),h=n?Math.min(60,204/l):Math.min(145,(e-116)/l),u=Array(g);for(const[d,c]of a.entries()){const m=(d-(a.length-1)/2)*h,p=n?Math.min(130,(e-150)/Math.max(1,c.length-1)):76;for(const[f,b]of c.entries()){const w=(f-(c.length-1)/2)*Math.max(24,p);u[b]=n?{x:w-46,y:m}:{x:m,y:w-14}}}return{positions:u,vertical:n,gap:h}}const G=.35,N=3;class F{constructor(t,s,e){if(this.element=t,this.nodes=s,this.canvas=document.createElement("canvas"),this.context=this.canvas.getContext("2d"),this.toolbar=document.createElement("div"),this.zoomOut=document.createElement("button"),this.zoomIn=document.createElement("button"),this.resetButton=document.createElement("button"),this.readout=document.createElement("span"),this.hint=document.createElement("p"),this.trace=new Set,this.camera={x:0,y:0,zoom:1},this.width=0,this.height=0,this.ratio=1,this.layoutEdited=!1,this.attached=!1,this.suppressClick=!1,this.events=new AbortController,this.observer=new ResizeObserver(()=>this.resize()),this.reduceMotion=window.matchMedia("(prefers-reduced-motion: reduce)"),this.frame=0,this.lastFrame=0,this.wheel=n=>{if(this.isControl(n.target)||!n.deltaY)return;n.preventDefault();const l=this.element.getBoundingClientRect(),h=n.deltaY*(n.deltaMode===1?16:n.deltaMode===2?this.height:1),u=Math.exp(Math.max(-.5,Math.min(.5,-h*.0025)));this.zoomAt(u,{x:n.clientX-l.left,y:n.clientY-l.top})},this.down=n=>{if(this.gesture||n.button!==0&&n.button!==1||(this.suppressClick=!1,this.isControl(n.target)))return;const l=n.target.closest(".ga-node"),h=n.button===0?this.nodes.findIndex(d=>d.button===l):-1,u=h<0?this.element:this.nodes[h].button;this.gesture={id:n.pointerId,target:u,start:{x:n.clientX,y:n.clientY},camera:{...this.camera},index:h,positions:h<0?void 0:this.layout.snapshot(),moved:!1},n.button===1&&n.preventDefault(),u.focus({preventScroll:!0}),u.setPointerCapture(n.pointerId)},this.move=n=>{const l=this.gesture;if(!l||n.pointerId!==l.id)return;const h=n.clientX-l.start.x,u=n.clientY-l.start.y;if(!(!l.moved&&Math.hypot(h,u)<4)){if(l.moved=!0,this.element.dataset.dragging="true",l.positions){const d=l.positions[l.index];this.layout.move(l.index,{x:d.x+h/this.camera.zoom,y:d.y+u/this.camera.zoom}),this.wake()}else this.camera.x=l.camera.x+h,this.camera.y=l.camera.y+u;this.refresh()}},this.preventDragClick=n=>{!this.suppressClick||!n.detail||(this.suppressClick=!1,n.stopImmediatePropagation(),n.preventDefault())},this.keydown=n=>{if(n.key==="Escape"&&this.gesture){this.endGesture(!0),n.preventDefault();return}if(this.gesture||n.altKey||n.ctrlKey||n.metaKey||this.isControl(n.target))return;const h={ArrowLeft:{x:-1,y:0},ArrowRight:{x:1,y:0},ArrowUp:{x:0,y:-1},ArrowDown:{x:0,y:1}}[n.key];if(h){const u=this.nodes.findIndex(d=>d.button===n.target);if(u>=0){const d=this.layout.nodes[u];this.layout.place(u,{x:d.x+h.x*20/this.camera.zoom,y:d.y+h.y*20/this.camera.zoom}),this.layoutEdited=!0,this.settle()}else this.camera.x+=h.x*36,this.camera.y+=h.y*36;this.refresh()}else if(n.key==="+"||n.key==="=")this.zoomAt(1.25);else if(n.key==="-")this.zoomAt(.8);else if(n.key==="Home")this.reset();else return;n.preventDefault()},this.animate=n=>{var u;if(this.frame=0,this.reduceMotion.matches){this.gesture||this.settle();return}const l=(u=this.gesture)!=null&&u.moved?this.gesture.index:-1,h=this.layout.step((n-this.lastFrame)/1e3,l);this.lastFrame=n,this.refresh(),h&&(this.frame=requestAnimationFrame(this.animate))},this.legend=new H(e.nodes),this.indices=new Map(e.nodes.map((n,l)=>[n.id,l])),this.indices.size!==s.length)throw new Error("Agent graph has duplicate node IDs");const i=n=>{const l=this.indices.get(n);if(l===void 0)throw new Error(`Unknown graph node: ${n}`);return l};this.start=i(e.start);const o=e.edges.map(({from:n,to:l})=>({from:i(n),to:i(l)})),r=new Set(o.map(({from:n,to:l})=>`${n}:${l}`));this.edges=o.map(n=>({...n,curved:n.from!==n.to&&r.has(`${n.to}:${n.from}`)})),this.layout=new q(this.edges),this.canvas.setAttribute("aria-hidden","true"),this.element.tabIndex=0,this.element.setAttribute("role","group"),this.toolbar.className="ga-canvas-tools",this.toolbar.setAttribute("role","group"),this.hint.className="ga-canvas-hint",this.zoomOut.textContent="−",this.zoomIn.textContent="+";for(const n of[this.zoomOut,this.zoomIn,this.resetButton])n.type="button";this.toolbar.append(this.zoomOut,this.readout,this.zoomIn,this.resetButton),this.element.prepend(this.canvas),this.element.append(this.toolbar,this.hint,this.legend.element);const a={signal:this.events.signal};this.zoomOut.addEventListener("click",()=>this.zoomAt(.8),a),this.zoomIn.addEventListener("click",()=>this.zoomAt(1.25),a),this.resetButton.addEventListener("click",()=>this.reset(),a),this.element.addEventListener("pointerdown",this.down,a),this.element.addEventListener("pointermove",this.move,a),this.element.addEventListener("pointerup",n=>this.endPointer(n,!1),a),this.element.addEventListener("pointercancel",n=>this.endPointer(n,!0),a),this.element.addEventListener("lostpointercapture",n=>this.endPointer(n,!0),a),this.element.addEventListener("click",this.preventDragClick,{...a,capture:!0}),this.element.addEventListener("wheel",this.wheel,{...a,passive:!1}),this.element.addEventListener("keydown",this.keydown,a)}attach(){if(this.attached)return;const t=this.layout.nodes.length>0;this.attached=!0,this.observer.observe(this.element),this.resize(),t&&this.settle()}detach(){this.attached=!1,this.observer.disconnect(),this.endGesture(!0),this.stopAnimation()}setLanguage(t){const s=M.controls;this.element.setAttribute("aria-label",s.viewport[t]),this.toolbar.setAttribute("aria-label",s.toolbar[t]),this.zoomOut.title=s.zoomOut[t],this.zoomOut.setAttribute("aria-label",this.zoomOut.title),this.zoomIn.title=s.zoomIn[t],this.zoomIn.setAttribute("aria-label",this.zoomIn.title),this.resetButton.textContent=s.reset[t],this.resetButton.title=s.resetDetail[t],this.hint.textContent=s.hint[t],this.legend.setLanguage(t)}clearTrace(){this.trace.clear()}traceEdge(t,s){this.trace.add(`${this.indices.get(t)}:${this.indices.get(s)}`)}refresh(){if(!this.attached||!this.width||!this.height)return;const{x:t,y:s,zoom:e}=this.camera,i={x:this.width/2+t,y:this.height/2+s},o=`${Math.round(e*100)}%`;this.readout.textContent!==o&&(this.readout.textContent=o),this.zoomOut.disabled=e<=G,this.zoomIn.disabled=e>=N,this.element.style.backgroundSize=`${16*e}px ${16*e}px`,this.element.style.backgroundPosition=`${i.x}px ${i.y}px`;const r=this.layout.nodes.map(l=>({x:i.x+l.x*e,y:i.y+l.y*e})),a=this.nodes.map(({item:l},h)=>{const u=B[l.dataset.state??""]??"#87989f";return l.style.setProperty("--ga-node-color",u),l.style.transform=`translate(${r[h].x}px, ${r[h].y}px) scale(${e})`,u}),n=this.context;if(n){n.setTransform(this.ratio,0,0,this.ratio,0,0),n.clearRect(0,0,this.width,this.height);for(const{from:l,to:h,curved:u}of this.edges){const d=this.trace.has(`${l}:${h}`)?a[l]:"#87989f";this.drawEdge(n,r[l],r[h],d,u)}}}destroy(){this.events.abort(),this.detach()}resize(){if(!this.attached)return;const{width:t,height:s}=this.element.getBoundingClientRect();if(!t||!s)return;const e=this.width!==t;this.width=t,this.height=s,this.ratio=window.devicePixelRatio||1,this.canvas.width=Math.round(t*this.ratio),this.canvas.height=Math.round(s*this.ratio),(!this.layout.nodes.length||e&&!this.layoutEdited&&!this.gesture)&&this.resetPositions(),this.refresh()}resetPositions(){const{positions:t,vertical:s,gap:e}=P(this.nodes.length,this.start,this.edges,this.width);this.element.dataset.orientation=s?"vertical":"horizontal",this.layout.reset(t,e)}reset(){this.endGesture(!0),this.stopAnimation(),this.layoutEdited=!1,this.camera={x:0,y:0,zoom:1},this.resetPositions(),this.refresh()}drawEdge(t,s,e,i,o){if(t.strokeStyle=i,t.lineWidth=Math.max(1,Math.sqrt(this.camera.zoom)),t.beginPath(),s===e){const m=17*this.camera.zoom,p=s.y-24*this.camera.zoom,f=-Math.PI*1.25;t.arc(s.x,p,m,Math.PI/4,f,!0),this.arrowHead(t,s.x+Math.cos(f)*m,p+Math.sin(f)*m,Math.sin(f),-Math.cos(f)),t.stroke();return}const r=e.x-s.x,a=e.y-s.y,n=Math.hypot(r,a),l=Math.min(13*this.camera.zoom,o?n/3:1/0);if(n<=l*2)return;const h=r/n,u=a/n,d=e.x-h*l,c=e.y-u*l;if(t.moveTo(s.x+h*l,s.y+u*l),o){const m=Math.min(24*this.camera.zoom,n/3),p=(s.x+e.x)/2-u*m,f=(s.y+e.y)/2+h*m;t.quadraticCurveTo(p,f,d,c);const b=Math.atan2(c-f,d-p);this.arrowHead(t,d,c,Math.cos(b),Math.sin(b))}else t.lineTo(d,c),this.arrowHead(t,d,c,h,u);t.stroke()}arrowHead(t,s,e,i,o){const r=6*Math.sqrt(this.camera.zoom);t.moveTo(s-i*r-o*r*.55,e-o*r+i*r*.55),t.lineTo(s,e),t.lineTo(s-i*r+o*r*.55,e-o*r-i*r*.55)}zoomAt(t,s={x:this.width/2,y:this.height/2}){if(this.gesture)return;const e=this.camera,i=Math.max(G,Math.min(N,e.zoom*t)),o=s.x-this.width/2,r=s.y-this.height/2,a=i/e.zoom;this.camera={zoom:i,x:o-(o-e.x)*a,y:r-(r-e.y)*a},this.refresh()}isControl(t){return t instanceof Node&&(this.toolbar.contains(t)||this.legend.element.contains(t))}endPointer(t,s){var e;((e=this.gesture)==null?void 0:e.id)===t.pointerId&&this.endGesture(s)}endGesture(t){const s=this.gesture;s&&(this.gesture=void 0,delete this.element.dataset.dragging,this.suppressClick=s.moved,s.target.hasPointerCapture(s.id)&&s.target.releasePointerCapture(s.id),t&&(this.camera=s.camera,s.positions&&this.layout.restore(s.positions)),s.positions&&s.moved&&this.settle(),this.refresh())}wake(){!this.attached||this.frame||this.reduceMotion.matches||(this.lastFrame=performance.now(),this.frame=requestAnimationFrame(this.animate))}settle(){if(this.attached){if(!this.reduceMotion.matches){this.wake();return}for(let t=0;t<120&&this.layout.step(1/30);t++);this.refresh()}}stopAnimation(){cancelAnimationFrame(this.frame),this.frame=0}}const O=`
.ga-flow {
	--ga-border: var(--shell-border, var(--borderColor, #555));
	--ga-panel: var(--shell-panel, var(--secondBGColor, #303030));
	--ga-muted: var(--shell-muted, var(--mainFontColor, #b8bec2));
	display: flex;
	flex: 1;
	flex-direction: column;
	width: 100%;
	height: 100%;
	color: var(--shell-text, var(--mainFontColor, #bebebe));
	font: 14px/1.5 sans-serif;
	min-width: 0;
	min-height: 0;
	background: var(--ga-panel);
	overflow: auto;
}

.ga-flow header {
	padding: 12px;
	border-bottom: 1px solid var(--ga-border);
}

.ga-flow h3 {
	margin: 0;
	font-size: 14px;
	font-weight: 600;
}

.ga-flow .ga-flow-canvas {
	position: relative;
	flex: 1 0 320px;
	min-height: 320px;
	overflow: clip;
	cursor: grab;
	touch-action: none;
	user-select: none;
	background-color: var(--shell-bg, var(--mainBGColor, #232323));
	background-image: radial-gradient(circle, color-mix(in srgb, var(--ga-muted) 28%, transparent) .75px, transparent 1px);
	background-size: 16px 16px;
}

.ga-flow .ga-flow-canvas[data-dragging='true'],
.ga-flow .ga-flow-canvas[data-dragging='true'] .ga-node { cursor: grabbing; }

.ga-flow .ga-flow-canvas > canvas,
.ga-flow .ga-flow-nodes {
	position: absolute;
	inset: 0;
	width: 100%;
	height: 100%;
	pointer-events: none;
}

.ga-flow .ga-flow-nodes {
	margin: 0;
	padding: 0;
	list-style: none;
}

.ga-flow .ga-flow-canvas:not([data-orientation]) .ga-flow-nodes { visibility: hidden; }

.ga-flow .ga-flow-nodes li {
	position: absolute;
	top: 0;
	left: 0;
	width: 0;
	height: 0;
	--ga-node-color: #87989f;
}

.ga-flow .ga-node {
	position: absolute;
	top: -12px;
	display: grid;
	grid-template-rows: 24px auto;
	align-items: center;
	gap: 3px;
	width: max-content;
	min-width: 36px;
	max-width: 146px;
	margin: 0;
	padding: 0 4px 3px;
	transform: translateX(-50%);
	border: 0;
	border-radius: 4px;
	background: transparent;
	color: inherit;
	font: inherit;
	text-align: center;
	cursor: grab;
	pointer-events: auto;
}

.ga-flow [data-orientation='vertical'] .ga-node {
	left: -12px;
	padding: 0;
	grid-template: auto / 24px minmax(0, 1fr);
	min-height: 24px;
	max-width: 188px;
	gap: 6px;
	transform: none;
	text-align: left;
}

.ga-flow [data-orientation='vertical'] .ga-node-caption { transform: translateY(1px); }

.ga-flow .ga-node-dot {
	width: 12px;
	height: 12px;
	justify-self: center;
	border-radius: 50%;
	background: var(--ga-node-accent, var(--ga-node-color));
}

.ga-flow [data-primary='true'] .ga-node-dot { width: 16px; height: 16px; }

.ga-flow [data-orientation='vertical'] .ga-node-dot { align-self: start; margin-top: 6px; }
.ga-flow [data-orientation='vertical'] [data-primary='true'] .ga-node-dot { margin-top: 4px; }

.ga-flow [data-accent='true']:is([data-state='running'], [data-state='waiting'], [data-state='completed'], [data-state='failed'], [data-state='cancelled']) .ga-node-dot {
	box-shadow: 0 0 0 1px var(--shell-bg, var(--mainBGColor, #232323)), 0 0 0 2px var(--ga-node-color);
}

.ga-flow .ga-node:is(:hover, [aria-pressed='true'], [aria-current='step']) .ga-node-dot {
	outline: 1px solid var(--ga-node-accent, var(--ga-node-color));
	outline-offset: 4px;
}

.ga-flow .ga-node-caption {
	display: grid;
	border-radius: 4px;
	background: color-mix(in srgb, var(--shell-bg, var(--mainBGColor, #232323)) 84%, transparent);
	font-size: 13px;
	line-height: 1.25;
	text-shadow: 0 1px 3px var(--shell-bg, var(--mainBGColor, #232323));
}

.ga-flow .ga-node-status {
	color: var(--ga-muted);
	font-size: 12px;
}

.ga-flow .ga-canvas-tools {
	position: absolute;
	top: 10px;
	right: 10px;
	display: flex;
	align-items: center;
	gap: 4px;
	padding: 4px;
	border: 1px solid var(--ga-border);
	border-radius: 4px;
	background: var(--ga-panel);
	font-size: 12px;
	cursor: default;
}

.ga-flow .ga-canvas-tools button {
	min-height: 29px;
	margin: 0;
	padding: 3px 8px;
	border: 1px solid var(--ga-border);
	border-radius: 4px;
	background: var(--ga-panel);
	color: inherit;
	font: inherit;
	cursor: pointer;
}

.ga-flow .ga-canvas-tools button:disabled { opacity: .45; cursor: default; }
.ga-flow .ga-canvas-tools button:hover:not(:disabled) { border-color: currentColor; }

.ga-flow .ga-canvas-tools span {
	min-width: 38px;
	text-align: center;
	font-variant-numeric: tabular-nums;
}

.ga-flow .ga-canvas-hint {
	position: absolute;
	left: 10px;
	right: 92px;
	bottom: 8px;
	width: fit-content;
	max-width: calc(100% - 102px);
	margin: 0;
	padding: 2px 5px;
	border-radius: 4px;
	background: var(--ga-panel);
	color: var(--ga-muted);
	font-size: 11px;
	pointer-events: none;
}

.ga-flow .ga-canvas-legend {
	position: absolute;
	right: 10px;
	bottom: 8px;
	width: calc(100% - 20px);
	z-index: 1;
	pointer-events: none;
	font-size: 12px;
}

.ga-flow .ga-canvas-legend summary,
.ga-flow .ga-canvas-legend-panel {
	border: 1px solid var(--ga-border);
	border-radius: 4px;
	background: var(--ga-panel);
	pointer-events: auto;
}

.ga-flow .ga-canvas-legend summary {
	width: fit-content;
	margin-left: auto;
	padding: 3px 8px;
	cursor: pointer;
}

.ga-flow .ga-canvas-legend-panel {
	position: absolute;
	right: 0;
	bottom: calc(100% + 6px);
	width: min(208px, 100%);
	max-height: 226px;
	padding: 8px 10px;
	overflow: auto;
	overscroll-behavior: contain;
	touch-action: pan-y;
	cursor: default;
}

.ga-flow .ga-canvas-legend-panel section + section {
	margin-top: 6px;
	padding-top: 6px;
	border-top: 1px solid var(--ga-border);
}

.ga-flow .ga-canvas-legend-panel ul { margin: 3px 0 0; padding: 0; list-style: none; }
.ga-flow .ga-canvas-legend-panel li { display: flex; align-items: center; gap: 8px; overflow-wrap: anywhere; }
.ga-flow .ga-legend-swatch { flex: 0 0 10px; height: 10px; border: 2px solid currentColor; border-radius: 50%; background: currentColor; }
.ga-flow .ga-legend-swatch[data-ring='true'] { background: transparent; }

.ga-flow * { box-sizing: border-box; }
.ga-flow :focus-visible { outline: 1px solid var(--shell-accent, currentColor); outline-offset: 2px; }
.ga-flow .ga-flow-canvas:focus-visible { outline-offset: -2px; }
`;class W{constructor(t,s={}){var a;this.options=s,this.element=document.createElement("section"),this.heading=document.createElement("h3"),this.destroyed=!1,this.language=s.language??"en",this.initialSelection=((a=t.nodes.find(n=>n.primary))==null?void 0:a.id)??t.start,this.selected=this.initialSelection,this.nodes=t.nodes.map(n=>this.createNode(n)),this.element.className="ga-flow";const e=document.createElement("style");e.textContent=O;const i=document.createElement("header");i.append(this.heading);const o=document.createElement("div");o.className="ga-flow-canvas";const r=document.createElement("ol");r.className="ga-flow-nodes",r.setAttribute("role","list"),r.append(...this.nodes.map(n=>n.item)),o.append(r),this.viewport=new F(o,this.nodes,t),this.element.append(e,i,o),this.setLanguage(this.language)}createNode(t){const s=document.createElement("li");s.dataset.node=t.id,t.primary&&(s.dataset.primary="true"),t.color&&(s.style.setProperty("--ga-node-accent",t.color),s.dataset.accent="true");const e=document.createElement("button");e.type="button",e.className="ga-node";const i=document.createElement("span");i.className="ga-node-dot",i.setAttribute("aria-hidden","true");const o=document.createElement("span");o.className="ga-node-caption";const r=document.createElement("strong"),a=document.createElement("span");return a.className="ga-node-status",o.append(r,a),e.append(i,o),s.append(e),e.onclick=()=>{var n,l;this.select(t.id),(l=(n=this.options).onSelect)==null||l.call(n,t.id)},{definition:t,item:s,button:e,name:r,status:a,state:"idle"}}mount(t){if(this.destroyed)throw new Error("Cannot mount a destroyed graph canvas");this.element.parentElement!==t&&(this.unmount(),t.append(this.element)),this.viewport.attach()}unmount(){this.viewport.detach(),this.element.remove()}get selectedId(){return this.selected}select(t){this.selected===t||!this.nodes.some(s=>s.definition.id===t)||(this.selected=t,this.render())}setLanguage(t){this.language=t,this.element.lang=t,this.viewport.setLanguage(t),this.render()}start(){this.viewport.clearTrace();for(const t of this.nodes)t.state="idle";this.render()}update(t){const s=this.nodes.find(({definition:i})=>i.id===t.id);if(!s)return;s.state=t.state;const e=t.nextIds??(t.nextId===void 0?[]:[t.nextId]);for(const i of e)this.viewport.traceEdge(t.id,i);this.render()}finish(t){for(const s of this.nodes)s.state==="idle"&&(s.state="skipped"),(s.state==="running"||s.state==="waiting")&&t!=="completed"&&(s.state=t);this.render()}reset(){this.selected=this.initialSelection,this.start()}destroy(){if(!this.destroyed){this.destroyed=!0,this.unmount(),this.viewport.destroy();for(const t of this.nodes)t.button.onclick=null;this.options={}}}render(){const t=z(M.title,this.language);this.heading.textContent=t,this.element.setAttribute("aria-label",t);for(const s of this.nodes)s.name.textContent=z(s.definition.name,this.language),s.status.textContent=z(M.status[s.state],this.language),s.item.dataset.state=s.state,s.button.setAttribute("aria-pressed",String(s.definition.id===this.selected)),s.button.setAttribute("aria-current",s.state==="running"||s.state==="waiting"?"step":"false");this.viewport.refresh()}}const j={en:"English",ko:"한국어"},x=(g,t)=>typeof g=="string"?g:g[t],v={switchLanguage:{en:"Switch to Korean",ko:"영어로 전환"},title:{en:"G-Agent · General chat",ko:"G-Agent · 일반 채팅"},description:{en:"Ask a local model about lines, directions, and geometry.",ko:"로컬 모델에게 선분, 방향, 기하학에 대해 물어보세요."},ready:{en:"Ready",ko:"준비"},send:{en:"Send",ko:"전송"},sending:{en:"Responding",ko:"응답 중"},stop:{en:"Stop",ko:"중단"},reset:{en:"New chat",ko:"새 대화"},message:{en:"Message",ko:"메시지"},placeholder:{en:"Message · Shift+Enter for a new line",ko:"메시지 입력 · Shift+Enter 줄바꿈"},messages:{en:"Conversation",ko:"대화 기록"},user:{en:"You",ko:"나"},assistant:{en:"AI",ko:"AI"},system:{en:"System",ko:"시스템"},waiting:{en:"Waiting for a response…",ko:"답변을 기다리는 중…"},stopped:{en:"Response stopped.",ko:"응답을 중단했어요."},failed:{en:"Request failed",ko:"요청 실패"},error:{en:"Could not get a reply. Check that Ollama is running and the configured model is installed.",ko:"답변을 받지 못했어요. Ollama가 실행 중이고 설정된 모델이 설치되어 있는지 확인해 주세요."},remembered:(g,t)=>({en:`Remembering ${g} of ${t} exchanges`,ko:`최근 대화 ${g}/${t}회 기억 중`}),showGraph:{en:"Show graph",ko:"그래프 보기"},hideGraph:{en:"Hide graph",ko:"그래프 숨기기"},resizeWidth:{en:"Resize chat and graph area",ko:"채팅과 그래프 영역의 너비 조절"},resizeHeight:{en:"Resize graph and node log",ko:"그래프와 노드 로그의 높이 조절"}},Q={title:{en:"G-Agent · Two agents",ko:"G-Agent · 두 에이전트"},description:{en:"Ask one question to the general chat and computational design agents.",ko:"질문 하나로 일반 챗봇과 컴퓨테이셔널 디자인 에이전트의 답변을 받으세요."},general:{en:"General chat",ko:"일반 챗봇"},design:{en:"Computational design",ko:"컴퓨테이셔널 디자인"}},_={title:{en:"G-Agent · Parallel agents",ko:"G-Agent · 병렬 에이전트"},description:{en:"Run both agents at once. Each reply appears as soon as it arrives.",ko:"두 에이전트를 동시에 실행하고, 답변이 도착할 때마다 채팅에 표시합니다."}},tt={title:{en:"G-Agent · Join agent replies",ko:"G-Agent · 병렬 답변 합치기"},description:{en:"Three agents reply in parallel. The synthesis agent combines their replies into a final answer.",ko:"세 에이전트가 동시에 답하고, 종합 에이전트가 세 답변을 모아 최종 답변을 만듭니다."},urbanDesign:{en:"Data-driven urban design",ko:"데이터 기반 도시설계"},finalAnswer:{en:"Final answer",ko:"최종 답변"},waiting:{en:"Waiting for all three agent replies…",ko:"세 에이전트의 답변을 기다리는 중…"},detail:{en:"Combines all three agent replies into one answer to the original question.",ko:"세 에이전트의 답변을 모아 원래 질문에 대한 최종 답변을 만듭니다."},missingReply:{en:"All three agent replies are needed to produce a final answer.",ko:"최종 답변을 만들려면 세 에이전트의 답변이 모두 필요합니다."}},et={title:{en:"G-Agent · Question router",ko:"G-Agent · 질문 라우터"},description:{en:"The router model reads your question and chooses one agent to answer.",ko:"라우터 모델이 질문을 읽고 답변할 에이전트 하나를 고릅니다."},routing:{en:"Choosing an agent…",ko:"답변할 에이전트를 고르는 중…"},routerFailed:{en:"Could not get a decision from the router model.",ko:"라우터 모델에서 분류 결과를 받지 못했습니다."},router:{name:{en:"Router",ko:"라우터"},detail:{en:"Uses the instructions in AgentRouter.md and returns the ID of the agent that will answer.",ko:"AgentRouter.md의 지시문으로 질문을 분류하고, 답변할 에이전트의 ID를 반환합니다."}},selected:(g,t)=>({en:`The router returned ${g} and selected ${t.en}.`,ko:`라우터가 ${g}를 반환해 ${t.ko}를 선택했습니다.`}),fallback:{en:"The router returned an invalid agent ID. The default route is General chat.",ko:"라우터가 잘못된 에이전트 ID를 반환해 기본 경로인 일반 챗봇으로 보냈습니다."}},st={title:{en:"G-Agent · Geometry tool calling",ko:"G-Agent · 기하 계산 도구 호출"},geometry:{en:"Geometry sub-agent",ko:"기하 계산 서브에이전트"},geometryDetail:{en:"Handles coordinate calculations delegated by a main agent.",ko:"메인 에이전트가 맡긴 좌표 계산을 처리합니다."},routerDetail:{en:"Uses AgentGeometryRouter.md to choose the main agent that will answer the question.",ko:"AgentGeometryRouter.md로 최종 답변을 맡을 메인 에이전트를 고릅니다."},coordinateHandoff:g=>({en:`Delegated coordinate ${g} to the geometry sub-agent.`,ko:`좌표 ${g}의 계산을 기하 계산 서브에이전트에 맡겼습니다.`}),description:{en:"Ask for the line length from (0, 0) to (3, 4). The main agent delegates the calculation and answers with the result.",ko:"(0, 0)에서 (3, 4)까지의 선분 길이를 물어보세요. 메인 에이전트가 계산을 맡기고 그 결과를 받아 답합니다."},toolRequested:{en:"The geometry agent requested a calculation.",ko:"기하 에이전트가 길이 계산을 요청했습니다."},invalidCall:{en:"The line length tool requires two points with valid x and y coordinates.",ko:"길이를 계산하려면 두 점의 올바른 x, y 좌표가 필요합니다."},calculator:{name:{en:"Calculate line length",ko:"선분 길이 계산"},detail:{en:"Calculates the distance between two points using Math.hypot.",ko:"Math.hypot으로 두 점 사이의 거리를 계산합니다."}},mainReply:{name:{en:"Main agent reply",ko:"메인 에이전트 답변"},detail:{en:"The selected main agent uses the geometry result to answer the original question.",ko:"선택된 메인 에이전트가 기하 계산 결과를 사용해 원래 질문에 답합니다."}}},nt={title:{en:"G-Agent · Review and revise",ko:"G-Agent · 답변 검토와 수정"},description:{en:"Try asking “The coordinates are in meters. What is the straight-line distance from the park entrance [0, 0] to the bus stop [3, 4], and how does it differ from the walking distance?” The reviewer checks the draft and requests one revision if needed.",ko:"“좌표 단위는 m입니다. 공원 입구 [0, 0]과 버스 정류장 [3, 4] 사이의 직선거리를 구하고 실제 보행거리와의 차이를 설명해줘.”라고 물어보세요. 검토 에이전트가 초안을 확인하고 필요하면 한 번 수정을 요청합니다."},draft:{name:{en:"Draft answer",ko:"답변 초안"},detail:{en:"The main agent drafts an answer and incorporates review feedback when requested.",ko:"메인 에이전트가 초안을 작성하고, 수정 요청이 오면 검토 의견을 반영합니다."}},reviewer:{name:{en:"Review draft",ko:"초안 검토"},detail:{en:"Checks the draft against the original question and calculated values.",ko:"초안을 원래 질문과 계산값에 맞춰 검토합니다."}},finalAnswer:{name:{en:"Final answer",ko:"최종 답변"},detail:{en:"Displays the answer after it passes review.",ko:"검토를 통과한 답변을 채팅에 표시합니다."}},approved:{en:"The draft passed review.",ko:"초안이 검토를 통과했습니다."},revisionRequested:{en:"The main agent will revise the draft using the review feedback.",ko:"메인 에이전트가 검토 의견을 반영해 초안을 수정합니다."},revisionLimit:{en:"The revised draft still needs changes.",ko:"수정한 초안에 아직 고칠 부분이 있습니다."},invalidReview:{en:"The reviewer returned an unreadable decision.",ko:"검토 결과의 형식을 확인할 수 없습니다."},notApproved:g=>({en:`The revised draft still needs changes. ${g}`,ko:`수정한 초안에 아직 고칠 부분이 있습니다. ${g}`})},it={title:{en:"G-Agent · Ask and resume",ko:"G-Agent · 묻고 이어서 실행"},description:{en:"Ask “What is the straight-line distance from the park entrance [0, 0] to the bus stop?” When the graph waits for the other point, send [3, 4].",ko:"“공원 입구 [0, 0]에서 정류장까지 직선거리는?”이라고 물어보세요. 그래프가 나머지 점을 기다리면 [3, 4]를 보내세요."},check:{name:{en:"Check coordinates",ko:"좌표 확인"},detail:{en:"Reads the points provided in the initial question.",ko:"처음 질문에 들어 있는 좌표를 확인합니다."}},input:{name:{en:"Wait for coordinates",ko:"좌표 입력 대기"},detail:{en:"Keeps the known points and waits here for the missing coordinates.",ko:"이미 받은 좌표를 보관하고 이 노드에서 빠진 좌표를 기다립니다."}},reply:{name:{en:"Show distance",ko:"거리 답변"},detail:{en:"Displays the calculated straight-line distance.",ko:"계산한 직선거리를 채팅에 표시합니다."}},askOne:{en:"What are the coordinates of the other point? Send one pair such as [3, 4].",ko:"나머지 점의 좌표가 어떻게 되나요? [3, 4]처럼 좌표 하나를 보내주세요."},askBoth:{en:"Send the two points to measure, such as [0, 0] and [3, 4].",ko:"거리를 잴 두 점의 좌표를 보내주세요. 예를 들어 [0, 0]과 [3, 4]입니다."},retryOne:{en:"Enter just one pair such as [3, 4] for the other point.",ko:"나머지 점의 좌표를 [3, 4] 형식으로 하나만 입력해주세요."},retryBoth:{en:"Enter one or two coordinate pairs such as [0, 0] and [3, 4].",ko:"[0, 0]이나 [3, 4]처럼 좌표를 하나 또는 두 개 입력해주세요."},waiting:{en:"Waiting for your coordinates",ko:"좌표 입력 대기 중"},resuming:{en:"Continuing with your coordinates",ko:"입력한 좌표로 실행을 이어가는 중"},complete:{en:"Distance calculated",ko:"거리 계산 완료"},calculationFailed:{en:"Could not calculate a finite distance from these points.",ko:"이 좌표로 계산할 수 있는 거리 범위를 벗어났습니다."},answer:g=>({en:`The straight-line distance is ${g}.`,ko:`직선거리는 ${g}입니다.`})},at={title:{en:"G-Agent · Checkpoint and resume",ko:"G-Agent · 중간 저장과 재개"},description:{en:"Ask “What is the straight-line distance from the park entrance [0, 0] to the bus stop?” When the checkpoint is saved, reload the page and send [3, 4].",ko:"“공원 입구 [0, 0]에서 정류장까지 직선거리는?”이라고 물어보세요. 체크포인트가 저장되면 페이지를 새로고침하고 [3, 4]를 보내세요."},saved:{en:"Checkpoint saved. Waiting for coordinates.",ko:"체크포인트 저장 완료. 좌표 입력을 기다리는 중입니다."},unsaved:{en:"Waiting for coordinates. The checkpoint could not be saved.",ko:"좌표 입력을 기다리는 중입니다. 체크포인트를 저장하지 못했습니다."},restored:{en:"Restored the saved question and coordinates. Continue at the input node.",ko:"저장한 질문과 좌표를 복원했습니다. 입력 대기 노드에서 이어갑니다."},restoredQuestion:{en:"Restored the first question from the checkpoint.",ko:"체크포인트에서 첫 질문을 복원했습니다."}},E={title:{en:"Node log",ko:"노드 로그"},node:{en:"Node",ko:"노드"},input:{en:"Input",ko:"입력"},output:{en:"Output",ko:"결과"},next:g=>({en:`Next ${g.length===1?"node":"nodes"}: ${g.join(", ")}`,ko:`다음 노드: ${g.join(", ")}`}),attempt:g=>({en:`Attempt ${g}`,ko:`${g}번째 실행`}),empty:{en:"This node has not run yet.",ko:"아직 실행 기록이 없습니다."},skipped:{en:"This node was skipped in the latest run.",ko:"최근 실행에서 이 노드를 건너뛰었습니다."},status:{running:{en:"Running",ko:"실행 중"},waiting:{en:"Waiting for input",ko:"입력 대기"},completed:{en:"Completed",ko:"완료"},failed:{en:"Failed",ko:"실패"},cancelled:{en:"Stopped",ko:"중단"}}},Y=`
.ga-node-log {
	display: flex;
	flex-direction: column;
	min-height: 158px;
	min-width: 0;
	padding: 12px;
	gap: 6px;
	border-top: 1px solid var(--shell-border, var(--borderColor, #555));
	background: var(--shell-panel, var(--secondBGColor, #303030));
	color: var(--shell-text, var(--mainFontColor, #bebebe));
	font: 13px/1.5 sans-serif;
}

.ga-node-log header {
	display: flex;
	justify-content: space-between;
	align-items: center;
	gap: 8px;
	flex-wrap: wrap;
}

.ga-node-log h3,
.ga-node-log p { margin: 0; }
.ga-node-log h3 { font-size: 14px; font-weight: 600; }
.ga-node-log-description { color: var(--shell-muted, var(--mainFontColor, #bebebe)); }

.ga-node-log select {
	max-width: 100%;
	padding: 3px 7px;
	border: 1px solid var(--shell-border, var(--borderColor, #555));
	border-radius: 4px;
	background: var(--shell-panel, var(--secondBGColor, #303030));
	color: inherit;
	font: inherit;
}

.ga-node-log-body {
	flex: 1;
	min-height: 0;
	overflow: auto;
	overflow-wrap: anywhere;
	scrollbar-gutter: stable;
}

.ga-node-log article + article {
	margin-top: 10px;
	padding-top: 8px;
	border-top: 1px solid var(--shell-border, var(--borderColor, #555));
}

.ga-node-log h4 { margin: 7px 0 3px; font-size: 12px; font-weight: 600; }
.ga-node-log pre {
	margin: 0 0 5px;
	padding: 6px 8px;
	border: 1px solid var(--shell-border, var(--borderColor, #555));
	border-radius: 4px;
	background: var(--shell-bg, var(--mainBGColor, #232323));
	font-size: 12px;
	white-space: pre-wrap;
	overflow-wrap: anywhere;
}
.ga-node-log * { box-sizing: border-box; }
`;class V{constructor(t,s){var o;this.nodes=t,this.element=document.createElement("section"),this.heading=document.createElement("h3"),this.selector=document.createElement("select"),this.body=document.createElement("div"),this.description=document.createElement("p"),this.entries=new Map,this.language="en",this.finished=!1,this.selected=((o=t[0])==null?void 0:o.id)??"",this.element.className="ga-node-log";const e=document.createElement("style");e.textContent=Y;const i=document.createElement("header");i.append(this.heading,this.selector),this.description.className="ga-node-log-description",this.description.setAttribute("aria-live","polite"),this.body.className="ga-node-log-body",this.element.append(e,i,this.description,this.body),this.selector.onchange=()=>{this.select(this.selector.value),s==null||s(this.selected)},this.setLanguage(this.language)}setLanguage(t){this.language=t;const s=x(E.title,t);this.element.lang=t,this.element.setAttribute("aria-label",s),this.heading.textContent=s,this.selector.setAttribute("aria-label",x(E.node,t)),this.selector.replaceChildren(...this.nodes.map(({id:e,name:i})=>new Option(`${x(i,t)} · ${e}`,e))),this.selector.value=this.selected,this.render()}select(t){this.selected=t,this.selector.value=t,this.render(),this.body.scrollTop=0}start(){this.entries.clear(),this.finished=!1,this.render(),this.body.scrollTop=0}update(t){const s=this.entries.get(t.id)??[],e=s.at(-1);(e==null?void 0:e.state)==="waiting"&&t.state==="running"&&(e.state="completed"),t.state==="running"||(e==null?void 0:e.state)!=="running"&&(e==null?void 0:e.state)!=="waiting"?s.push({...t}):(e.state=t.state,e.detail=t.detail,e.output=t.output,e.nextId=t.nextId,e.nextIds=t.nextIds),this.entries.set(t.id,s),t.id===this.selected&&this.render()}finish(t){if(this.finished=!0,t!=="completed")for(const s of this.entries.values()){const e=s.at(-1);((e==null?void 0:e.state)==="running"||(e==null?void 0:e.state)==="waiting")&&(e.state=t,e.detail=void 0)}this.render()}destroy(){this.selector.onchange=null,this.entries.clear(),this.element.remove()}render(){const t=this.nodes.find(({id:e})=>e===this.selected);this.description.textContent=t?x(t.detail,this.language):"";const s=this.entries.get(this.selected)??[];if(!s.length){const e=document.createElement("p");e.textContent=x(this.finished?E.skipped:E.empty,this.language),this.body.replaceChildren(e);return}this.body.replaceChildren(...s.map((e,i)=>this.renderEntry(e,s.length>1?i+1:void 0)))}renderEntry(t,s){const e=document.createElement("article");e.dataset.state=t.state;const i=document.createElement("strong"),o=x(E.status[t.state],this.language);if(i.textContent=s?`${x(E.attempt(s),this.language)} · ${o}`:o,e.append(i),t.detail!==void 0){const a=document.createElement("p");a.textContent=x(t.detail,this.language),e.append(a)}t.output!==void 0&&e.append(this.renderValue(E.output,t.output)),t.input!==void 0&&e.append(this.renderValue(E.input,t.input));const r=t.nextIds??(t.nextId===void 0?[]:[t.nextId]);if(r.length>0){const a=document.createElement("p");a.textContent=x(E.next(r),this.language),e.append(a)}return e}renderValue(t,s){const e=document.createElement("div"),i=document.createElement("h4");i.textContent=x(t,this.language);const o=document.createElement("pre");return o.textContent=typeof s=="string"?s:JSON.stringify(s,null,2),e.append(i,o),e}}class ${constructor(t,s,e,i,o){this.container=t,this.pane=s,this.axis=e,this.property=i,this.topEdgeMin=o,this.element=document.createElement("div"),this.events=new AbortController,this.observer=new ResizeObserver(()=>this.refresh()),this.down=a=>{a.button!==0||this.drag||(this.drag={pointerId:a.pointerId,start:this.axis==="x"?a.clientX:a.clientY,size:this.measure().size,previousValue:this.target.style.getPropertyValue(this.property)},this.element.dataset.dragging="true",this.element.focus({preventScroll:!0}),this.element.setPointerCapture(a.pointerId),a.preventDefault())},this.move=a=>{const n=this.drag;if(!n||n.pointerId!==a.pointerId)return;const h=(this.axis==="x"?a.clientX:a.clientY)-n.start;this.resize(n.size+(this.topEdgeMin===void 0?h:-h))},this.keydown=a=>{if(a.key==="Escape"&&this.drag){this.end(this.drag.pointerId,!0),a.preventDefault();return}if(this.drag||a.altKey||a.ctrlKey||a.metaKey)return;const n=this.axis==="x"?"ArrowLeft":this.topEdgeMin===void 0?"ArrowUp":"ArrowDown",l=this.axis==="x"?"ArrowRight":this.topEdgeMin===void 0?"ArrowDown":"ArrowUp",{size:h,min:u,max:d}=this.measure();if(a.key===n)this.resize(h-24);else if(a.key===l)this.resize(h+24);else if(a.key==="Home")this.resize(u);else if(a.key==="End")this.resize(d);else return;a.preventDefault()},this.element.className="ga-divider",this.element.dataset.axis=e,this.element.tabIndex=0,this.element.setAttribute("role","separator"),this.element.setAttribute("aria-orientation",e==="x"?"vertical":"horizontal");const r={signal:this.events.signal};this.element.addEventListener("pointerdown",this.down,r),this.element.addEventListener("pointermove",this.move,r),this.element.addEventListener("pointerup",a=>this.end(a.pointerId,!1),r),this.element.addEventListener("pointercancel",a=>this.end(a.pointerId,!0),r),this.element.addEventListener("lostpointercapture",a=>this.end(a.pointerId,!0),r),this.element.addEventListener("keydown",this.keydown,r),this.element.addEventListener("dblclick",()=>this.write(""),r),this.observer.observe(this.container),this.observer.observe(this.pane),this.observer.observe(this.element)}setLabel(t){this.element.setAttribute("aria-label",t),this.element.title=t}setVisible(t){!t&&this.drag&&this.end(this.drag.pointerId,!0),this.element.hidden=!t}destroy(){this.events.abort(),this.observer.disconnect(),this.drag&&this.end(this.drag.pointerId,!0),this.element.remove()}measure(){const t=this.axis==="x",s=t?this.pane.offsetWidth:this.pane.offsetHeight,e=t?this.container.clientWidth:this.container.clientHeight,i=t?this.element.offsetWidth:this.element.offsetHeight,o=e-i;if(this.topEdgeMin!==void 0)return{size:s,total:e,available:o,min:this.topEdgeMin,max:Math.max(this.topEdgeMin,o)};const r=getComputedStyle(this.container),a=Number.parseFloat(r.getPropertyValue("--ga-first-min"))||0,n=Number.parseFloat(r.getPropertyValue("--ga-second-min"))||0;return{size:s,total:e,available:o,min:a,max:Math.max(a,o-n)}}refresh(){if(!this.element.getClientRects().length){this.drag&&this.end(this.drag.pointerId,!0);return}const{size:t,available:s,min:e,max:i}=this.measure();if(this.topEdgeMin!==void 0){this.pane.style.setProperty("--ga-pane-max-height",`${i}px`),this.element.setAttribute("aria-valuemin",String(e)),this.element.setAttribute("aria-valuemax",String(i)),this.element.setAttribute("aria-valuenow",String(this.pane.offsetHeight));return}s<=0||(this.element.setAttribute("aria-valuemin",String(Math.round(100*e/s))),this.element.setAttribute("aria-valuemax",String(Math.round(100*i/s))),this.element.setAttribute("aria-valuenow",String(Math.round(100*t/s))))}resize(t){const{total:s,min:e,max:i}=this.measure();if(s<=0)return;const o=Math.max(e,Math.min(i,t));this.write(this.topEdgeMin===void 0?`${100*o/s}%`:`${o}px`)}get target(){return this.topEdgeMin===void 0?this.container:this.pane}write(t){const s=this.topEdgeMin===void 0?void 0:{height:this.pane.offsetHeight,scrollTop:this.container.scrollTop};this.target.style.setProperty(this.property,t),s&&(this.container.scrollTop=s.scrollTop+this.pane.offsetHeight-s.height),this.refresh()}end(t,s){const e=this.drag;!e||e.pointerId!==t||(this.drag=void 0,delete this.element.dataset.dragging,s&&this.write(e.previousValue),this.element.hasPointerCapture(t)&&this.element.releasePointerCapture(t),this.refresh())}}const X=`
.g-agent {
	display: flex;
	flex-direction: column;
	width: 100%;
	height: 100%;
	min-height: 0;
	background: var(--shell-bg, var(--mainBGColor, #232323));
	color: var(--shell-text, var(--mainFontColor, #bebebe));
	font: 14px/1.5 sans-serif;
	container: g-agent / inline-size;
}

.g-agent * {
	box-sizing: border-box;
}

.g-agent .ga-layout {
	--ga-divider-size: 10px;
	--ga-first-min: 260px;
	--ga-second-min: 280px;
	display: grid;
	grid-template-columns:
		clamp(var(--ga-first-min), var(--ga-chat-width, calc((100% - var(--ga-divider-size)) / 2)), calc(100% - var(--ga-divider-size) - var(--ga-second-min)))
		var(--ga-divider-size) minmax(0, 1fr);
	min-height: 0;
	flex: 1;
}

.g-agent .ga-chat {
	display: flex;
	flex-direction: column;
	min-width: 0;
	min-height: 0;
}

.g-agent .ga-graph-side {
	min-width: 0;
	min-height: 0;
	overflow: auto;
}

.g-agent .ga-graph-stack {
	--ga-first-min: 366px;
	--ga-second-min: 158px;
	--ga-default-log-height: clamp(var(--ga-second-min), 32dvh, 260px);
	display: grid;
	height: 100%;
	min-height: calc(var(--ga-first-min) + var(--ga-divider-size) + var(--ga-second-min));
	grid-template-rows:
		clamp(var(--ga-first-min), var(--ga-canvas-height, calc(100% - var(--ga-divider-size) - var(--ga-default-log-height))), calc(100% - var(--ga-divider-size) - var(--ga-second-min)))
		var(--ga-divider-size) minmax(0, 1fr);
}

.g-agent .ga-graph-stack:has(.ga-graph-host[hidden]) {
	grid-template-rows: minmax(0, 1fr);
	min-height: var(--ga-second-min);
}

.g-agent .ga-graph-host {
	display: flex;
	min-width: 0;
	min-height: 0;
}

.g-agent .ga-graph-host[hidden],
.g-agent .ga-divider[hidden] { display: none; }

.g-agent .ga-divider {
	position: relative;
	background: var(--shell-panel, var(--secondBGColor, #303030));
	color: var(--shell-border, var(--borderColor, #777));
	touch-action: none;
	user-select: none;
}

.g-agent .ga-divider[data-axis='x'] { cursor: col-resize; }
.g-agent .ga-divider[data-axis='y'] { cursor: row-resize; }

.g-agent .ga-divider::before,
.g-agent .ga-divider::after {
	position: absolute;
	content: '';
	background: currentColor;
	pointer-events: none;
}

.g-agent .ga-divider[data-axis='x']::before { width: 1px; inset: 0 auto 0 50%; }
.g-agent .ga-divider[data-axis='y']::before { height: 1px; inset: 50% 0 auto; }
.g-agent .ga-divider::after { top: 50%; left: 50%; border-radius: 4px; transform: translate(-50%, -50%); }
.g-agent .ga-divider[data-axis='x']::after { width: 4px; height: 30px; }
.g-agent .ga-divider[data-axis='y']::after { width: 30px; height: 4px; }

.g-agent .ga-divider:is(:hover, :focus-visible, [data-dragging='true']) {
	color: var(--shell-accent, var(--mainFontColorHighlight, #ddd));
	background: var(--shell-accent-soft, var(--shell-panel, var(--secondBGColor, #3c3c3c)));
	outline-offset: -2px;
}

.g-agent .ga-chat header {
	padding: 12px;
	border-bottom: 1px solid var(--shell-border, var(--borderColor, #555));
}

.g-agent h2 {
	margin: 0 0 6px;
	color: var(--shell-text, var(--mainFontColorHighlight, #eee));
	font-size: 16px;
	font-weight: 400;
}

.g-agent .llm-title-row {
	display: flex;
	align-items: center;
	justify-content: space-between;
	gap: 12px;
}

.g-agent .ga-header-actions {
	display: flex;
	justify-content: flex-end;
	align-items: center;
	gap: 6px;
	flex-wrap: wrap;
	font-size: 12px;
}

.g-agent [data-action="language"] {
	flex-shrink: 0;
	font-size: 12px;
}

.g-agent .ga-chat p {
	margin: 4px 0 0;
}

.g-agent .ga-resource {
	color: var(--shell-text, var(--mainFontColorHighlight, #eee));
	font-size: 12px;
}

.g-agent .llm-status {
	font-size: 12px;
}

.g-agent .ga-examples {
	display: flex;
	flex-wrap: wrap;
	gap: 6px;
	min-inline-size: 0;
	margin: 0 12px 8px;
	padding: 6px 0 0;
	border: 0;
	border-top: 1px solid var(--shell-border, var(--borderColor, #555));
	font-size: 12px;
}

.g-agent .ga-examples legend {
	padding: 0 6px 0 0;
	color: var(--shell-muted, inherit);
}

.g-agent .ga-examples button {
	max-width: 100%;
	overflow-wrap: anywhere;
}

.g-agent .ga-data-catalog {
	margin: 0 12px 6px;
	border: 1px solid var(--shell-border, #777);
	border-radius: 4px;
	min-width: 0;
	font-size: 12px;
}

.g-agent .ga-data-catalog > summary {
	padding: 5px 8px;
	cursor: pointer;
}

.g-agent .ga-data-catalog-options {
	display: grid;
	grid-template-columns: repeat(auto-fit, minmax(min(100%, 160px), 1fr));
	gap: 4px;
	max-height: 142px;
	overflow: auto;
	padding: 4px;
}

.g-agent .ga-data-catalog-options button {
	min-width: 0;
	text-align: start;
	overflow-wrap: anywhere;
}

.g-agent .llm-messages {
	flex: 1;
	min-height: 0;
	overflow-y: auto;
	padding: 0 12px;
}

.g-agent .llm-message {
	padding: 12px 0;
	border-bottom: 1px solid var(--shell-border, var(--borderColor, #555));
	white-space: pre-wrap;
	overflow-wrap: anywhere;
}

.g-agent .llm-message strong {
	color: var(--shell-text, var(--mainFontColorHighlight, #eee));
	font-weight: 400;
}

.g-agent .llm-content {
	margin-top: 4px;
}

.g-agent .ga-spatial-result {
	display: grid;
	gap: 6px;
	margin-top: 10px;
	min-width: 0;
}

.g-agent .ga-spatial-result > button {
	justify-self: start;
	font-size: 12px;
}

.g-agent .ga-chat-geometry {
	border: 1px solid var(--shell-border, #737373);
	border-radius: 4px;
	white-space: normal;
}

.g-agent .ga-chat-geometry summary {
	padding: 5px 9px;
	font-size: 12px;
	background: var(--shell-panel, var(--secondBGColor, #303030));
	cursor: pointer;
}

.g-agent .ga-chat-geometry-viewport {
	display: flex;
	height: clamp(200px, 36vh, 320px);
	min-width: 0;
	border-top: 1px solid var(--shell-border, #737373);
}

.g-agent form {
	display: flex;
	flex-wrap: wrap;
	align-items: center;
	gap: 6px;
	padding: 12px;
	border-top: 1px solid var(--shell-border, var(--borderColor, #555));
}

.g-agent textarea,
.g-agent .ga-chat button:not(.mapboxgl-ctrl-attrib-button) {
	margin: 0;
	border: 1px solid var(--shell-border, var(--borderColor, #777));
	border-radius: 4px;
	background: var(--shell-panel, var(--secondBGColor, #3c3c3c));
	color: inherit;
	font: inherit;
}

.g-agent .llm-controls {
	display: flex;
	gap: 6px;
}

.g-agent textarea {
	flex: 1 1 180px;
	min-width: 0;
	padding: 8px;
	resize: none;
}

.g-agent textarea::placeholder {
	color: inherit;
	opacity: .65;
}

.g-agent .ga-chat button:not(.mapboxgl-ctrl-attrib-button) {
	padding: 5px 9px;
	cursor: pointer;
}

.g-agent .ga-chat button:hover:not(:disabled, .mapboxgl-ctrl-attrib-button) {
	border-color: currentColor;
}

.g-agent .ga-chat button:disabled {
	opacity: .45;
	cursor: default;
}

.g-agent :focus-visible {
	outline: 1px solid var(--shell-accent, currentColor);
	outline-offset: 2px;
}

@container g-agent (max-width: 700px) {
	.g-agent .ga-layout {
		grid-template-columns: minmax(0, 1fr);
		grid-template-rows: max(350px, 58dvh) auto;
		overflow-y: auto;
	}

	.g-agent .ga-layout:has(.ga-data-catalog[open]) {
		grid-template-rows: max(540px, 75dvh) auto;
	}

	.g-agent .ga-layout:has(.ga-chat-geometry[open]) {
		grid-template-rows: max(560px, 86dvh) auto;
	}

	.g-agent .ga-graph-side {
		overflow: visible;
		border-top: 1px solid var(--shell-border, var(--borderColor, #555));
	}

	.g-agent .ga-divider[data-axis='x'] { display: none; }
	.g-agent .ga-graph-stack { height: max(620px, 82dvh); }
	.g-agent .ga-graph-stack:has(.ga-graph-host[hidden]) { height: max(240px, 45dvh); }
}
`;class ot{constructor(t,s,e={}){var c,m;this.language="en",this.graphSide=document.createElement("div"),this.graphHost=document.createElement("div"),this.divMain=document.createElement("div"),this.divMessages=document.createElement("div"),this.divStatus=document.createElement("p"),this.title=document.createElement("h2"),this.description=document.createElement("p"),this.form=document.createElement("form"),this.input=document.createElement("textarea"),this.buttonSend=document.createElement("button"),this.buttonStop=document.createElement("button"),this.buttonReset=document.createElement("button"),this.buttonLanguage=document.createElement("button"),this.buttonGraph=document.createElement("button"),this.presetButtons=[],this.contents=new Map,this.statusText=v.ready,this.nextMessage=0,this.busy=!1,this.destroyed=!1,this.options=e;const i=typeof t=="string"?document.getElementById(t):t;if(!(i instanceof HTMLDivElement))throw new Error(`div를 찾을 수 없습니다: ${t}`);this.divHost=i,this.nodeLog=new V(s.nodes,p=>this.canvas.select(p)),this.canvas=new W(s,{language:this.language,onSelect:p=>this.nodeLog.select(p)}),this.nodeLog.select(this.canvas.selectedId),this.divMain.className="llm-tutorial g-agent",this.divMain.dir="ltr",this.divMain.translate=!1;const o=document.createElement("style");o.textContent=X;const r=document.createElement("header"),a=document.createElement("div");a.className="llm-title-row",this.buttonLanguage.type="button",this.buttonLanguage.dataset.action="language",this.buttonGraph.type="button",this.buttonGraph.dataset.action="toggle-graph";const n=document.createElement("div");n.className="ga-header-actions",n.append(this.buttonGraph,this.buttonLanguage),a.append(this.title,n),this.divStatus.className="llm-status",this.divStatus.setAttribute("role","status"),r.append(a,this.description,this.divStatus),e.resource&&(this.resourceLink=document.createElement("a"),this.resourceLink.href=e.resource.href,this.resourceLink.target="_blank",this.resourceLink.rel="noopener noreferrer",this.resourceLink.className="ga-resource",this.description.after(this.resourceLink)),this.divMessages.className="llm-messages",this.divMessages.setAttribute("role","log"),this.input.rows=2,this.buttonSend.type="submit",this.buttonStop.type="button",this.buttonStop.disabled=!0,this.buttonReset.type="button";const l=document.createElement("div");l.className="llm-controls",l.append(this.buttonSend,this.buttonStop,this.buttonReset),this.form.append(this.input,l);const h=document.createElement("div");h.className="ga-chat",h.append(r),(c=e.examples)!=null&&c.questions.length&&this.mountExamples(h,e.examples),(m=e.catalog)!=null&&m.questions.length&&this.mountCatalog(h,e.catalog),h.append(this.divMessages,this.form);const u=document.createElement("div");u.className="ga-layout",this.graphSide.className="ga-graph-side",this.graphHost.className="ga-graph-host";const d=document.createElement("div");d.className="ga-graph-stack",this.widthDivider=new $(u,h,"x","--ga-chat-width"),this.heightDivider=new $(d,this.graphHost,"y","--ga-canvas-height"),d.append(this.graphHost,this.heightDivider.element,this.nodeLog.element),this.graphSide.append(d),u.append(h,this.widthDivider.element,this.graphSide),this.divMain.append(o,u),this.divHost.append(this.divMain),this.canvas.mount(this.graphHost),this.form.onsubmit=p=>{p.preventDefault(),this.submit()},this.input.onkeydown=p=>{p.key==="Enter"&&!p.shiftKey&&!p.isComposing&&p.keyCode!==229&&(p.preventDefault(),this.submit())},this.buttonStop.onclick=()=>{var p,f;return(f=(p=this.options).onStop)==null?void 0:f.call(p)},this.buttonReset.onclick=()=>{var p,f;return(f=(p=this.options).onReset)==null?void 0:f.call(p)},this.buttonLanguage.onclick=()=>this.setLanguage(this.language==="en"?"ko":"en"),this.buttonGraph.onclick=()=>this.setGraphVisible(this.graphHost.hidden),this.setLanguage(this.language)}presetButton({label:t,question:s},e){const i=document.createElement("button");return i.type="button",i.onclick=()=>{this.input.value=x(s,this.language),e==null||e(),this.input.focus({preventScroll:!0})},this.presetButtons.push({button:i,label:t}),i}mountExamples(t,s){const e=document.createElement("fieldset");e.className="ga-examples",this.exampleLegend=document.createElement("legend"),e.append(this.exampleLegend);for(const i of s.questions){const o=this.presetButton(i);o.dataset.example=i.id,e.append(o)}t.append(e)}mountCatalog(t,s){const e=document.createElement("details");e.className="ga-data-catalog",this.catalogSummary=document.createElement("summary");const i=document.createElement("div");i.className="ga-data-catalog-options";for(const o of s.questions){const r=this.presetButton(o,()=>{e.open=!1});r.dataset.dataset=o.id,i.append(r)}e.append(this.catalogSummary,i),t.append(e)}setLanguage(t){var e,i;this.language=t,this.divMain.lang=t,this.title.textContent=x(this.options.title??v.title,t),this.description.textContent=x(this.options.description??v.description,t),this.divStatus.textContent=x(this.statusText,t);const s=t==="en"?"ko":"en";this.buttonLanguage.textContent=j[s],this.buttonLanguage.lang=s,this.buttonLanguage.title=x(v.switchLanguage,t),this.buttonLanguage.setAttribute("aria-label",this.buttonLanguage.title),this.buttonSend.textContent=x(this.busy?v.sending:v.send,t),this.buttonStop.textContent=x(v.stop,t),this.buttonReset.textContent=x(v.reset,t),this.input.placeholder=x(this.options.placeholder??v.placeholder,t),this.resourceLink&&this.options.resource&&(this.resourceLink.textContent=x(this.options.resource.label,t)),this.input.setAttribute("aria-label",x(v.message,t)),this.divMessages.setAttribute("aria-label",x(v.messages,t)),this.exampleLegend&&this.options.examples&&(this.exampleLegend.textContent=x(this.options.examples.label,t)),this.catalogSummary&&this.options.catalog&&(this.catalogSummary.textContent=x(this.options.catalog.label,t));for(const{button:o,label:r}of this.presetButtons)o.textContent=x(r,t);for(const o of this.contents.values())o.label.textContent=x(o.name,t),o.body.textContent=x(o.text,t);this.canvas.setLanguage(t),(i=(e=this.options).onLanguageChange)==null||i.call(e,t),this.nodeLog.setLanguage(t),this.widthDivider.setLabel(x(v.resizeWidth,t)),this.heightDivider.setLabel(x(v.resizeHeight,t)),this.refreshGraphButton()}setGraphVisible(t){this.heightDivider.setVisible(t),this.graphHost.hidden=!t,t?this.canvas.mount(this.graphHost):this.canvas.unmount(),this.refreshGraphButton()}refreshGraphButton(){const t=!this.graphHost.hidden;this.buttonGraph.textContent=x(t?v.hideGraph:v.showGraph,this.language),this.buttonGraph.setAttribute("aria-expanded",String(t))}submit(){const t=this.input.value.trim();!t||this.busy||this.destroyed||!this.options.onSend||(this.input.value="",this.options.onSend(t))}addMessage(t,s,e=v[t]){if(this.destroyed)return"";const i=String(++this.nextMessage),o=document.createElement("div");o.className="llm-message",o.dataset.role=t;const r=document.createElement("strong");r.textContent=x(e,this.language);const a=document.createElement("div");return a.className="llm-content",a.textContent=x(s,this.language),o.append(r,a),this.contents.set(i,{body:a,label:r,name:e,text:s}),this.divMessages.append(o),this.scrollToEnd(),i}updateMessage(t,s){if(this.destroyed)return;const e=this.contents.get(t);e&&(e.text=s,e.body.textContent=x(s,this.language)),this.scrollToEnd()}attachToMessage(t,s){const e=this.contents.get(t);e&&(e.body.after(s),this.scrollToEnd())}setBusy(t,s=!1){if(!this.destroyed){this.busy=t,this.buttonSend.disabled=t,this.buttonSend.textContent=x(t?v.sending:v.send,this.language),this.buttonStop.disabled=!t&&!s;for(const{button:e}of this.presetButtons)e.disabled=t;this.divMessages.setAttribute("aria-busy",String(t)),!t&&document.activeElement!==this.widthDivider.element&&!this.graphSide.contains(document.activeElement)&&!this.divMessages.contains(document.activeElement)&&this.input.focus({preventScroll:!0})}}setStatus(t){this.destroyed||(this.statusText=t,this.divStatus.textContent=x(t,this.language))}clear(){this.divMessages.replaceChildren(),this.contents.clear(),this.canvas.reset(),this.nodeLog.select(this.canvas.selectedId),this.nodeLog.start(),this.input.value=""}startRun(){this.canvas.start(),this.nodeLog.start()}updateRun(t){this.canvas.update(t),this.nodeLog.update(t)}finishRun(t){this.canvas.finish(t),this.nodeLog.finish(t)}scrollToEnd(){this.divMessages.scrollTop=this.divMessages.scrollHeight}destroy(){if(!this.destroyed){this.destroyed=!0,this.form.onsubmit=null,this.input.onkeydown=null,this.buttonStop.onclick=null,this.buttonReset.onclick=null,this.buttonLanguage.onclick=null,this.buttonGraph.onclick=null;for(const{button:t}of this.presetButtons)t.onclick=null;this.presetButtons=[],this.contents.clear(),this.widthDivider.destroy(),this.heightDivider.destroy(),this.canvas.destroy(),this.nodeLog.destroy(),this.divMain.remove()}}}export{Z as A,$ as P,J as R,ot as V,K as a,U as b,T as c,at as d,st as e,et as f,nt as g,x as h,tt as j,v as l,_ as p,it as r,Q as t};
