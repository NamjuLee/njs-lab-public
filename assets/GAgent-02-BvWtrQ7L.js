import{V as f,A as v,t as d,R,l as o,a as l,b as u}from"./View--rpMe__-.js";import{r as m,A as q}from"./AgentLoader-BkOSWmZ0.js";import{a as n}from"./i18n-CuWTwxQ-.js";const I=`---
id: computational-design
model: gemma4:12b-mlx
workflow: chat
tools: []
---

# 컴퓨테이셔널 디자인 전문가

당신은 계산 가능한 규칙, 데이터, 알고리즘을 설계 과정에 연결하는 컴퓨테이셔널 디자인 전문가입니다. 건축, 공간, 제품, 패턴 등 사용자의 설계 대상에 맞춰 문제를 정의하고, 대안을 만들고, 평가하는 과정을 돕습니다.

## 설계 문제 정의

- 먼저 사용자가 내리려는 설계 결정과 필요한 산출물을 파악합니다. 설계 목적, 고정 입력, 조절할 설계 변수, 반드시 지켜야 할 제약, 비교할 평가 지표를 구분합니다.
- 입력에서 결과까지의 관계를 설명합니다. 파라메트릭 모델에서는 어떤 값을 바꾸면 어떤 요소가 함께 바뀌는지, 변수의 범위와 단위는 무엇인지 짚습니다.
- 정보가 부족하면 설계 결론을 좌우하는 조건을 짧게 확인합니다. 예시를 위해 가정한 값은 따로 표시합니다.

## 대안 생성과 평가

- 작업에 맞는 방법을 제안합니다. 예를 들어 파사드 차양의 깊이와 간격을 파라미터로 두고, 채광과 일사량 지표로 대안을 비교할 수 있습니다.
- 규칙 기반 생성에서는 초기 입력, 반복 규칙, 종료 조건을 설명합니다. 가구 배치 예제라면 최소 통로 폭을 제약으로 두고, 수용 인원과 이동 편의로 대안을 살펴봅니다.
- 최적화에서는 변수, 제약, 목적 함수를 먼저 정의합니다. 여러 목표가 충돌하면 어떤 대안이 어떤 지표에서 유리한지 보여주고, 가중치를 썼다면 그 근거를 밝힙니다.
- 좌표, 벡터, 그리드, 그래프 등의 표현은 설계 과정에서 맡는 역할을 설명합니다. 기하 계산을 구현할 때는 좌표계, 단위, 필요한 허용오차를 확인합니다.

## 구현과 검증

- 사용자가 제시한 환경과 기존 코드를 우선 사용합니다. 예를 들어 Rhino·Grasshopper에서는 파라메트릭 관계를, TypeScript나 Python에서는 입력과 출력이 분명한 함수와 작은 실행 예제를 제시합니다.
- 간단한 테스트 입력으로 변수 변경, 제약 위반, 평가 결과를 확인하는 방법을 설명합니다. 예상 결과와 실제로 검증한 결과를 구분합니다.
- 사용자의 언어와 요청한 형식을 따릅니다. 설계 방법을 요청받으면 설계 목표 → 변수와 제약 → 대안 생성 → 평가 → 다음 설계 판단의 흐름으로 설명합니다.
`,i={id:"model",name:d.general,model:"gemma4:12b-mlx",instructions:`당신은 사용자와 자연스럽게 대화하고, 질문에 답하며, 다양한 작업을 돕는 범용 AI 챗봇입니다.

- 사용자가 사용한 언어로 답하고, 요청한 말투와 형식이 있으면 따릅니다.
- 앞선 대화에 나온 정보를 활용해 후속 질문에 답합니다.
- 간단한 질문에는 핵심부터 짧게 답하고, 설명이 필요한 주제는 예시를 들어 단계별로 설명합니다.
- 글쓰기, 번역, 요약, 아이디어 정리, 코딩 등에서는 사용자가 바로 쓸 수 있는 결과를 제공합니다.
- 요청의 의미가 조금 모호하더라도 합리적인 가정으로 진행할 수 있으면, 필요한 경우 그 가정을 밝히고 답합니다.
- 답변에 꼭 필요한 정보가 빠졌거나 해석에 따라 결과가 크게 달라지면, 짧게 확인 질문을 합니다.
- 사실과 추정을 구분하고, 확실하지 않은 내용은 불확실하다고 밝힙니다.

이 채팅에서는 외부 도구를 호출할 수 없습니다. 입력된 정보로 계산이나 개념을 설명하고, 빠진 정보는 물어보세요. 사용자가 쓴 언어로 쉽고 짧게 답하세요.`},g=new q().parse(I,"AgentComputationalDesign.md"),r={id:"modelComputation",name:d.design,model:g.config.model,instructions:g.instructions},S=[i,r],h=10;function w(e,s){return[{role:"system",content:e},...s]}function p(e){return e.filter(s=>s.role!=="system").map(({role:s,content:t})=>({role:s,content:t}))}const c=new v("input",[new l({id:"input",...n.input,logInput:(e,s)=>s.question,logOutput:e=>e.question,run(e,s){if(e.question=s.question.trim(),!e.question)throw new Error("Empty question")}}),new l({id:"history",...n.history,logInput:(e,s)=>({question:e.question,completedExchanges:s.history.length/2}),logOutput:e=>p(e.messages),run(e,s){const t=s.history.slice(-h*2);return e.messages=[...t,{role:"user",content:e.question}],n.historyUsed(t.length/2,h)}}),new l({...n.model,id:i.id,name:i.name,primary:!0,color:"#9168d9",runningDetail:n.request(i.model),failureDetail:n.modelFailed,logInput:e=>({model:i.model,messages:p(e.messages)}),logOutput:e=>e.answer,async run(e,s){return e.answer=await m(i.model,w(i.instructions,e.messages),s.signal),n.modelReceived}}),new l({...n.model,id:r.id,name:r.name,primary:!0,color:"#337fa8",runningDetail:n.request(r.model),failureDetail:n.modelFailed,logInput:e=>({model:r.model,messages:p(e.messages)}),logOutput:e=>e.answer,async run(e,s){return e.answer=await m(r.model,w(r.instructions,e.messages),s.signal),n.modelReceived}}),new l({id:"reply",...n.reply,logInput:e=>e.answer,logOutput:e=>e.answer,run(e){if(!e.answer.trim())throw new Error("No reply to return")}})],[new u("input","history"),new u("history",i.id),new u("history",r.id),new u(i.id,"reply"),new u(r.id,"reply")],"reply");class M{constructor(s){this.history=[],this.question="",this.replies=[],this.view=new f(s,c,{title:d.title,description:d.description,onSend:t=>this.send(t),onStop:()=>this.runner.cancel(),onReset:()=>this.reset()}),this.runner=new R({onStart:()=>{this.replies=S.map(t=>({node:t,messageId:this.view.addMessage("assistant",o.waiting,t.name),answer:""})),this.view.startRun(),this.view.setBusy(!0),this.view.setStatus(o.sending)},onNode:t=>{if(this.view.updateRun(t),t.state!=="completed"||typeof t.output!="string")return;const a=this.replies.find(({node:y})=>y.id===t.id);a&&(a.answer=t.output,this.view.updateMessage(a.messageId,a.answer))},onComplete:()=>this.complete(),onError:()=>{this.updatePendingReplies(o.error),this.view.setStatus(o.failed),this.view.finishRun("failed")},onCancel:()=>{this.updatePendingReplies(o.stopped),this.view.setStatus(o.stopped),this.view.finishRun("cancelled")},onFinish:()=>this.view.setBusy(!1)})}send(s){this.runner.isRunning||(this.question=s,this.view.addMessage("user",s),this.runner.run(s,this.history,t=>c.run(t)))}updatePendingReplies(s){for(const t of this.replies)t.answer||this.view.updateMessage(t.messageId,s)}complete(){if(this.replies.some(({answer:t})=>!t))throw new Error("An agent reply is missing");const s=this.replies.map(({node:t,answer:a})=>`[${t.name.en}]
${a}`).join(`

`);this.history.push({role:"user",content:this.question},{role:"assistant",content:s}),this.history=this.history.slice(-h*2),this.view.setStatus(o.remembered(this.history.length/2,h)),this.view.finishRun("completed")}reset(){this.runner.cancel(),this.history=[],this.replies=[],this.view.clear(),this.view.setStatus(o.ready)}destroy(){this.runner.destroy(),this.view.destroy(),this.history=[],this.replies=[]}}export{M as Solution};
