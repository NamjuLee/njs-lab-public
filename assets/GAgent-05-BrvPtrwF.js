import{V as q,A as S,f as r,R as x,l as o,t as D,j as C,a as h,b as g}from"./View--rpMe__-.js";import{r as A,A as M}from"./AgentLoader-BkOSWmZ0.js";import{a}from"./i18n-CuWTwxQ-.js";import{a as L}from"./AgentGeneralChatbot-Brytb1Ta.js";import{a as E}from"./AgentComputationalDesignCold-DdmMYRAw.js";import{a as N}from"./AgentDataDrivenUrbanDesign-D1Il9lSb.js";const O=`---
id: router
model: gemma4:12b-mlx
workflow: chat
tools: []
---

# 질문 분류 라우터

당신은 사용자의 질문을 읽고, 실제 답변을 맡을 에이전트 하나를 고르는 라우터입니다. 그래프는 당신이 돌려준 ID로 다음 에이전트를 실행합니다.

## 입력과 출력

- 입력은 사용자의 현재 질문입니다. 앞선 대화가 함께 들어오면 “이 방법”이나 “그 공원”이 무엇을 가리키는지 파악하는 데 사용합니다.
- 출력은 아래 표에서 고른 **에이전트 ID 하나로 된 한 줄**입니다. 영문 철자와 하이픈을 그대로 사용합니다.

## 담당 에이전트

| 에이전트 ID | 이 에이전트를 고르는 경우 |
|---|---|
| \`data-driven-urban-design\` | 도시 공간에서 무엇을 바꿀지 판단하기 위해 데이터나 평가 방법이 필요합니다. 공원 접근성, 보행 환경, 토지이용, 대중교통, 동네별 격차, 도시설계 대안 비교가 여기에 해당합니다. |
| \`computational-design\` | 계산을 활용해 설계를 정의하거나 구현하는 질문입니다. 파라메트릭 모델링, 규칙 기반 형태 생성, 설계 제약, 대안 평가와 최적화, 설계에 사용하는 기하 알고리즘이 여기에 해당합니다. |
| \`general-chat\` | 일반 설명, 번역, 문장 다듬기, 제공된 글 요약, 아이디어 정리처럼 범용 답변이 필요합니다. 질문의 목적을 파악하기 어려울 때도 이 경로를 사용합니다. |

## 판단 순서

1. 사용자가 **최종적으로 받고 싶은 결과**를 먼저 파악합니다. 문장 속에 등장하는 단어는 그 결과를 이해하는 단서로 사용합니다.
2. **도시 데이터로 현황과 설계 대안을 평가**하는 질문은 \`data-driven-urban-design\`으로 보냅니다. **설계 변수를 정의하고 규칙으로 대안을 생성·최적화**하는 질문은 \`computational-design\`으로 보냅니다. 이 예제에서는 좌표로 면적을 구하는 함수처럼 설계에 쓰이는 기하 계산 질문도 \`computational-design\`으로 보냅니다.
3. 사용자가 제공한 글을 번역하거나 요약하는 것이 목적이면 \`general-chat\`을 선택합니다. 도시나 기하 용어가 글에 나와도 사용자가 원하는 결과는 번역문이나 요약문입니다.

## 분류 예시

| 질문 | 출력 |
|---|---|
| 동네별로 걸어서 10분 안에 공원에 갈 수 있는 주민 비율을 어떻게 비교해? | data-driven-urban-design |
| 보행 네트워크 그래프로 새 공원 후보지를 평가하려면 어떤 데이터가 필요해? | data-driven-urban-design |
| 차양 깊이와 간격을 파라미터로 정해 채광과 일사량으로 파사드 대안을 비교하려면? | computational-design |
| 최소 통로 폭을 지키면서 가구 배치 대안을 자동으로 생성하려면? | computational-design |
| 두 선분이 교차하는지 계산하는 TypeScript 함수를 작성해줘. | computational-design |
| 공원 경계 좌표로 폴리곤 면적을 구하는 코드를 만들어줘. | computational-design |
| 이 공원 이용 안내문을 영어로 번역해줘. | general-chat |
| 이 문장을 읽기 쉽게 다듬어줘. | general-chat |
`,c=new M,l=c.parse(O,"AgentRouter.md"),u=l.config.id,y={id:"model",name:D.general,color:"#9168d9",...c.parse(L,"AgentGeneralChatbot.md")},f={id:"modelComputation",name:D.design,color:"#337fa8",...c.parse(E,"AgentComputationalDesignCold.md")},v={id:"modelUrbanDesign",name:C.urbanDesign,color:"#478561",...c.parse(N,"AgentDataDrivenUrbanDesign.md")},I=[y,f,v],m=10;function w(e){return e.map(({role:n,content:t})=>({role:n,content:t}))}const b=new S("input",[new h({id:"input",...a.input,logInput:(e,n)=>n.question,logOutput:e=>e.question,run(e,n){if(e.question=n.question.trim(),!e.question)throw new Error("Empty question")}}),new h({id:"history",...a.history,logInput:(e,n)=>({question:e.question,completedExchanges:n.history.length/2}),logOutput:e=>w(e.messages),run(e,n){const t=n.history.slice(-m*2);return e.messages=[...t,{role:"user",content:e.question}],a.historyUsed(t.length/2,m)}}),new h({id:u,...r.router,primary:!0,runningDetail:r.routing,failureDetail:r.routerFailed,logInput:e=>({model:l.config.model,...l.config.options,messages:w(e.messages)}),logOutput:e=>e.nextAgentId??"",async run(e,n){const t=[{role:"system",content:l.instructions},...e.messages],d=(await A(l.config.model,t,n.signal,l.config.options)).trim().replace(/^`([^`\r\n]+)`$/,"$1"),i=I.find(p=>p.config.id===d);return e.nextAgentId=(i??y).id,i?r.selected(d,i.name):r.fallback}}),...I.map(({id:e,name:n,color:t,config:s,instructions:d})=>new h({...a.model,id:e,name:n,color:t,primary:!0,runningDetail:a.request(s.model),failureDetail:a.modelFailed,logInput:i=>({model:s.model,...s.options,messages:w(i.messages)}),logOutput:i=>i.answer,async run(i,p){const R=[{role:"system",content:d},...i.messages];return i.answer=await A(s.model,R,p.signal,s.options),a.modelReceived}}))],[new g("input","history"),new g("history",u),new g(u,v.id,e=>e.nextAgentId===v.id),new g(u,f.id,e=>e.nextAgentId===f.id),new g(u,y.id)]);class B{constructor(n){this.history=[],this.question="",this.answerId="",this.view=new q(n,b,{title:r.title,description:r.description,onSend:t=>this.send(t),onStop:()=>this.runner.cancel(),onReset:()=>this.reset()}),this.runner=new x({onStart:()=>{this.answerId="",this.view.startRun(),this.view.setBusy(!0),this.view.setStatus(r.routing)},onNode:t=>{if(this.view.updateRun(t),t.id===u&&t.state==="completed"){const s=I.find(d=>d.id===t.nextId);this.answerId=this.view.addMessage("assistant",o.waiting,s==null?void 0:s.name),this.view.setStatus(o.sending)}},onComplete:t=>this.complete(t),onError:()=>{this.showAnswer(o.error),this.view.setStatus(o.failed),this.view.finishRun("failed")},onCancel:()=>{this.showAnswer(o.stopped),this.view.setStatus(o.stopped),this.view.finishRun("cancelled")},onFinish:()=>this.view.setBusy(!1)})}send(n){this.runner.isRunning||(this.question=n,this.view.addMessage("user",n),this.runner.run(n,this.history,t=>b.run(t)))}showAnswer(n){this.answerId?this.view.updateMessage(this.answerId,n):this.answerId=this.view.addMessage("assistant",n)}complete(n){this.showAnswer(n),this.history.push({role:"user",content:this.question},{role:"assistant",content:n}),this.history=this.history.slice(-m*2),this.view.setStatus(o.remembered(this.history.length/2,m)),this.view.finishRun("completed")}reset(){this.runner.cancel(),this.history=[],this.view.clear(),this.view.setStatus(o.ready)}destroy(){this.runner.destroy(),this.view.destroy(),this.history=[]}}export{B as Solution};
