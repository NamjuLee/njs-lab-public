import{A as O,e as u,V as E,R as G,l as g,c as L,t as _,j as M,f as h,a as c,b as d}from"./View--rpMe__-.js";import{r as S,a as k,A as T}from"./AgentLoader-BkOSWmZ0.js";import{r as U,l as x,c as B}from"./Coordinates-BPHTrn2L.js";import{a}from"./i18n-CuWTwxQ-.js";import{a as F}from"./AgentGeneralChatbot-Brytb1Ta.js";import{a as $}from"./AgentComputationalDesignCold-DdmMYRAw.js";import{a as J}from"./AgentDataDrivenUrbanDesign-D1Il9lSb.js";const j=`---
id: geometry-calculation
model: gemma4:12b-mlx
workflow: tool-agent
tools:
  - line_length
temperature: 0.1
---

# 기하 계산 서브에이전트

당신은 메인 에이전트가 맡긴 좌표, 도형, 벡터, 그리드 계산을 처리하는 기하 계산 서브에이전트입니다. 원래 질문에서 필요한 기하 계산을 파악하고, 메인 에이전트가 최종 답변에 사용할 수 있도록 입력과 결과를 간결하게 전달합니다.

- 평면의 두 좌표 사이 거리나 선분 길이를 요청하면 \`line_length\` 도구에 시작점 \`start\`와 끝점 \`end\`를 전달합니다. 각 점은 \`x\`, \`y\` 좌표로 구성됩니다.
- 좌표는 사용자가 준 값이나 앞선 대화에서 확실히 찾을 수 있는 값을 사용합니다. 길이 계산에 필요한 좌표가 빠졌으면 어느 점의 좌표가 필요한지 물어봅니다.
- 도구 결과를 받으면 그 값을 사용해 답합니다. 단위는 입력과 같으며, 사용자가 단위를 주었을 때 그 단위를 표시합니다.
- 벡터 질문에서는 크기, 방향, 내적 또는 각도처럼 필요한 값을 파악해 계산 순서를 설명합니다. 그리드 질문에서는 원점, 셀 크기, 행·열 번호의 시작 기준을 확인합니다.
- 공식이나 코드 예시가 필요하면 계산 과정을 설명하고, 사용자가 준 값으로 확인할 수 있는 예시를 듭니다. 등록된 \`line_length\` 도구는 2차원 선분 길이 계산에 사용합니다.
- 사용자가 쓴 언어로 짧고 쉽게 설명합니다.
`,H=`---
id: router
model: gemma4:12b-mlx
workflow: chat
tools: []
---

# 기하 도구 예제의 메인 에이전트 라우터

현재 질문을 읽고 최종 답변을 맡을 메인 에이전트의 ID 하나를 한 줄로 반환합니다. 앞선 대화는 현재 질문에서 생략된 대상이나 값을 확인하는 데 사용합니다.

| 에이전트 ID | 맡는 질문 |
|---|---|
| \`computational-design\` | 건축, 형태, 파라메트릭 모델링, 설계 알고리즘을 묻거나 선분 길이, 좌표, 벡터, 그리드를 계산하는 질문 |
| \`data-driven-urban-design\` | 도시 데이터를 이용해 보행, 접근성, 토지이용, 도시설계 대안을 분석하거나 평가하는 질문 |
| \`general-chat\` | 일반 설명, 번역, 요약, 문장 다듬기 등 범용 질문과 분류가 모호한 질문 |

좌표가 포함된 질문도 사용자의 설계 목적에 따라 메인 에이전트를 선택합니다. 도시 데이터에 근거한 공간 평가와 대안 판단은 \`data-driven-urban-design\`, 건축 설계나 계산이 중심이면 \`computational-design\`을 선택합니다. 메인 에이전트는 필요한 좌표 계산을 기하 계산 서브에이전트에 맡깁니다.

| 질문 | 출력 |
|---|---|
| (0, 0)에서 (3, 4)까지 선분 길이는? | computational-design |
| 건축 파사드에서 0,0과 3,4를 잇는 부재 길이는? | computational-design |
| 좌표 (12, 7)가 셀 크기 5인 그리드에서 어느 셀에 속해? | computational-design |
| 공원 입구 [0, 0]과 버스 정류장 [3, 4]의 거리를 계산하고, 보행 접근성을 평가할 지표를 제시해줘. | data-driven-urban-design |
| 보행 네트워크로 공원 접근성 격차를 어떻게 평가해? | data-driven-urban-design |
| 이 공원 이용 안내문을 영어로 번역해줘. | general-chat |
`,p=new T,v=p.parse(H,"AgentGeometryRouter.md"),w=v.config.id,R={id:"model",name:_.general,color:"#9168d9",...p.parse(F,"AgentGeneralChatbot.md")},r={id:"modelGeometry",name:u.geometry,color:"#ae7040",...p.parse(j,"AgentGeometryCalculation.md")},A={id:"modelComputation",name:_.design,color:"#337fa8",...p.parse($,"AgentComputationalDesignCold.md")},I={id:"modelUrbanDesign",name:M.urbanDesign,color:"#478561",...p.parse(J,"AgentDataDrivenUrbanDesign.md")},b=[R,I,A],C=x.function.name,N=[x].filter(e=>r.config.tools.includes(e.function.name)),q=10;function f(e){return e.map(({role:n,content:t})=>({role:n,content:t}))}function V(e){var n;return(n=e.toolResults)==null?void 0:n.map(({tool_name:t,content:s},o)=>{var i,l,m;return{tool:t,coordinates:(m=(l=(i=e.toolRequest)==null?void 0:i.tool_calls)==null?void 0:l[o])==null?void 0:m.function.arguments,length:Number(s)}})}const Y=new O("input",[new c({id:"input",...a.input,logInput:(e,n)=>n.question,logOutput:e=>e.question,run(e,n){if(e.question=n.question.trim(),!e.question)throw new Error("Empty question")}}),new c({id:"history",...a.history,logInput:(e,n)=>({question:e.question,completedExchanges:n.history.length/2}),logOutput:e=>f(e.messages),run(e,n){const t=n.history.slice(-q*2);return e.messages=[...t,{role:"user",content:e.question}],a.historyUsed(t.length/2,q)}}),new c({id:w,...h.router,detail:u.routerDetail,primary:!0,runningDetail:h.routing,failureDetail:h.routerFailed,logInput:e=>f(e.messages),logOutput:e=>e.nextAgentId??"",async run(e,n){const t=[{role:"system",content:v.instructions},...e.messages],o=(await S(v.config.model,t,n.signal,v.config.options)).trim().replace(/^`([^`\r\n]+)`$/,"$1"),i=b.find(l=>l.config.id===o);return e.nextAgentId=(i??R).id,i?h.selected(o,i.name):h.fallback}}),...b.map(({id:e,name:n,color:t,config:s,instructions:o})=>new c({...a.model,id:e,name:n,color:t,primary:!0,runningDetail:a.request(s.model),failureDetail:a.modelFailed,logInput:i=>({model:s.model,...s.options,messages:f(i.messages)}),logOutput:i=>i.geometryCoordinate?{coordinate:i.geometryCoordinate,delegatedTo:r.id}:i.answer,async run(i,l){var y;if(e!==R.id){const D=(y=U(i.question)[0])==null?void 0:y.source;if(D)return i.geometryCoordinate=D,u.coordinateHandoff(D)}const m=[{role:"system",content:o},...i.messages];return i.answer=await S(s.model,m,l.signal,s.options),a.modelReceived}})),new c({...a.model,id:r.id,name:r.name,color:r.color,detail:u.geometryDetail,runningDetail:a.request(r.config.model),failureDetail:a.modelFailed,logInput:e=>({model:r.config.model,tools:r.config.tools,messages:f(e.messages)}),logOutput:e=>{var n,t;return(t=(n=e.toolRequest)==null?void 0:n.tool_calls)!=null&&t.length?JSON.stringify(e.toolRequest.tool_calls,null,2):e.answer},async run(e,n){var o;const t=[{role:"system",content:r.instructions},...e.messages],s=await k(r.config.model,t,n.signal,r.config.options,N);return(o=s.tool_calls)!=null&&o.length?(e.toolRequest=s,u.toolRequested):(e.answer=s.content,a.modelReceived)}}),new c({id:"lineLength",...u.calculator,logInput:e=>{var n;return JSON.stringify(((n=e.toolRequest)==null?void 0:n.tool_calls)??[],null,2)},logOutput:e=>{var n;return((n=e.toolResults)==null?void 0:n.map(({content:t})=>({length:Number(t)})))??[]},run(e){var t;const n=((t=e.toolRequest)==null?void 0:t.tool_calls)??[];try{e.toolResults=n.map(s=>{var i;if(((i=s==null?void 0:s.function)==null?void 0:i.name)!==C||N.length===0)throw new Error("Unknown geometry tool");const o=B(s.function.arguments);return{role:"tool",tool_name:C,content:String(o)}})}catch(s){throw new L(s instanceof Error?s.message:String(s),u.invalidCall)}}}),new c({id:"mainReply",...u.mainReply,failureDetail:a.modelFailed,logInput:e=>{var n,t;return{mainAgent:e.nextAgentId??"",geometryResult:((n=e.toolResults)==null?void 0:n.map(({tool_name:s,content:o})=>({tool:s,length:Number(o)})))??e.answer,...((t=e.review)==null?void 0:t.decision)==="revise"?{previousDraft:e.answer,feedback:e.review.reason}:{}}},logOutput:e=>e.answer,async run(e,n){var m;const t=b.find(({id:y})=>y===e.nextAgentId);if(!t)throw new Error("No main agent for the geometry result");const s=V(e)??e.answer,o=((m=e.review)==null?void 0:m.decision)==="revise"?{previousDraft:e.answer,feedback:e.review.reason}:void 0;o&&(e.revisionUsed=!0);const i=o?`
이전 초안을 검토 의견에 맞게 고쳐서 답변 전문을 다시 작성하세요.`:"",l=[{role:"system",content:`${t.instructions}

기하 계산 서브에이전트의 결과가 함께 제공됩니다. 계산값을 그대로 사용해 원래 질문에 답하세요. 필요한 입력이 빠졌다면 어떤 값이 필요한지 알려 주세요.${i}`},...e.messages.slice(0,-1),{role:"user",content:JSON.stringify({question:e.question,geometryResult:s,revision:o})}];return e.answer=await S(t.config.model,l,n.signal,t.config.options),a.modelReceived}})],[new d("input","history"),new d("history",w),new d(w,I.id,e=>e.nextAgentId===I.id),new d(w,A.id,e=>e.nextAgentId===A.id),new d(w,R.id),new d(I.id,r.id,e=>!!e.geometryCoordinate),new d(A.id,r.id,e=>!!e.geometryCoordinate),new d(r.id,"lineLength",e=>{var n,t;return!!((t=(n=e.toolRequest)==null?void 0:n.tool_calls)!=null&&t.length)}),new d(r.id,"mainReply"),new d("lineLength","mainReply")]);let ee=class{constructor(n,t=Y,s=u){this.graph=t,this.history=[],this.question="",this.answerId="",this.view=new E(n,t,{title:s.title,description:s.description,onSend:o=>this.send(o),onStop:()=>this.runner.cancel(),onReset:()=>this.reset()}),this.runner=new G({onStart:()=>{this.answerId="",this.view.startRun(),this.view.setBusy(!0),this.view.setStatus(h.routing)},onNode:o=>{if(this.view.updateRun(o),o.id===w&&o.state==="completed"){const i=b.find(l=>l.id===o.nextId);this.answerId=this.view.addMessage("assistant",g.waiting,i==null?void 0:i.name),this.view.setStatus(g.sending)}},onComplete:o=>this.complete(o),onError:o=>{this.showAnswer(o instanceof L?o.detail:g.error),this.view.setStatus(g.failed),this.view.finishRun("failed")},onCancel:()=>{this.showAnswer(g.stopped),this.view.setStatus(g.stopped),this.view.finishRun("cancelled")},onFinish:()=>this.view.setBusy(!1)})}send(n){this.runner.isRunning||(this.question=n,this.view.addMessage("user",n),this.runner.run(n,this.history,t=>this.graph.run(t)))}showAnswer(n){this.answerId?this.view.updateMessage(this.answerId,n):this.answerId=this.view.addMessage("assistant",n)}complete(n){this.showAnswer(n),this.history.push({role:"user",content:this.question},{role:"assistant",content:n}),this.history=this.history.slice(-q*2),this.view.setStatus(g.remembered(this.history.length/2,q)),this.view.finishRun("completed")}reset(){this.runner.cancel(),this.history=[],this.view.clear(),this.view.setStatus(g.ready)}destroy(){this.runner.destroy(),this.view.destroy(),this.history=[]}};export{ee as Solution,V as geometryEvidence,Y as geometryToolGraph};
