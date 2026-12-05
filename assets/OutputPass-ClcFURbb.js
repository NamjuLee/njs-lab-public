import{ox as At,n4 as J,rt as Ft,n6 as st,sn as nt,cj as Lt,ah as kt,a8 as Ut,aj as Bt,cz as Dt,cy as Ht,cx as qt,cw as Xt,cv as $t,cu as Qt,ct as Wt}from"./index-B-8MaEga.js";import"./three.module-QKfwncFN.js";import{P as Vt,F as Yt}from"./Pass-sAc-UHhB.js";var it={},jt;function Zt(){if(jt)return it;jt=1,Object.defineProperty(it,"__esModule",{value:!0});var s={icon:{tag:"svg",attrs:{viewBox:"64 64 896 896",focusable:"false"},children:[{tag:"path",attrs:{d:"M300 276.5a56 56 0 1056-97 56 56 0 00-56 97zm0 284a56 56 0 1056-97 56 56 0 00-56 97zM640 228a56 56 0 10112 0 56 56 0 00-112 0zm0 284a56 56 0 10112 0 56 56 0 00-112 0zM300 844.5a56 56 0 1056-97 56 56 0 00-56 97zM640 796a56 56 0 10112 0 56 56 0 00-112 0z"}}]},name:"holder",theme:"outlined"};return it.default=s,it}var Jt=Zt();const Kt=At(Jt);function Tt(){return Tt=Object.assign?Object.assign.bind():function(s){for(var t=1;t<arguments.length;t++){var e=arguments[t];for(var o in e)Object.prototype.hasOwnProperty.call(e,o)&&(s[o]=e[o])}return s},Tt.apply(this,arguments)}const t0=(s,t)=>J.createElement(Ft,Tt({},s,{ref:t,icon:Kt})),p0=J.forwardRef(t0);var rt={},St;function e0(){if(St)return rt;St=1,Object.defineProperty(rt,"__esModule",{value:!0});var s={icon:{tag:"svg",attrs:{viewBox:"64 64 896 896",focusable:"false"},children:[{tag:"path",attrs:{d:"M257.7 752c2 0 4-.2 6-.5L431.9 722c2-.4 3.9-1.3 5.3-2.8l423.9-423.9a9.96 9.96 0 000-14.1L694.9 114.9c-1.9-1.9-4.4-2.9-7.1-2.9s-5.2 1-7.1 2.9L256.8 538.8c-1.5 1.5-2.4 3.3-2.8 5.3l-29.5 168.2a33.5 33.5 0 009.4 29.8c6.6 6.4 14.9 9.9 23.8 9.9zm67.4-174.4L687.8 215l73.3 73.3-362.7 362.6-88.9 15.7 15.6-89zM880 836H144c-17.7 0-32 14.3-32 32v36c0 4.4 3.6 8 8 8h784c4.4 0 8-3.6 8-8v-36c0-17.7-14.3-32-32-32z"}}]},name:"edit",theme:"outlined"};return rt.default=s,rt}var o0=e0();const s0=At(o0);function Pt(){return Pt=Object.assign?Object.assign.bind():function(s){for(var t=1;t<arguments.length;t++){var e=arguments[t];for(var o in e)Object.prototype.hasOwnProperty.call(e,o)&&(s[o]=e[o])}return s},Pt.apply(this,arguments)}const n0=(s,t)=>J.createElement(Ft,Pt({},s,{ref:t,icon:s0})),f0=J.forwardRef(n0);function xt(){return xt=Object.assign||function(s){for(var t=1;t<arguments.length;t++){var e=arguments[t];for(var o in e)Object.prototype.hasOwnProperty.call(e,o)&&(s[o]=e[o])}return s},xt.apply(this,arguments)}function i0(s,t){if(s==null)return{};var e=r0(s,t),o,n;if(Object.getOwnPropertySymbols){var r=Object.getOwnPropertySymbols(s);for(n=0;n<r.length;n++)o=r[n],!(t.indexOf(o)>=0)&&Object.prototype.propertyIsEnumerable.call(s,o)&&(e[o]=s[o])}return e}function r0(s,t){if(s==null)return{};var e={},o=Object.keys(s),n,r;for(r=0;r<o.length;r++)n=o[r],!(t.indexOf(n)>=0)&&(e[n]=s[n]);return e}var Rt=J.forwardRef(function(s,t){var e=s.color,o=e===void 0?"currentColor":e,n=s.size,r=n===void 0?24:n,p=i0(s,["color","size"]);return st.createElement("svg",xt({ref:t,xmlns:"http://www.w3.org/2000/svg",width:r,height:r,viewBox:"0 0 24 24",fill:"none",stroke:o,strokeWidth:"2",strokeLinecap:"round",strokeLinejoin:"round"},p),st.createElement("path",{d:"M21 16V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16z"}),st.createElement("polyline",{points:"3.27 6.96 12 12.01 20.73 6.96"}),st.createElement("line",{x1:"12",y1:"22.08",x2:"12",y2:"12"}))});Rt.propTypes={color:nt.string,size:nt.oneOfType([nt.string,nt.number])};Rt.displayName="Box";class g0{constructor(t=Math){this.grad3=[[1,1,0],[-1,1,0],[1,-1,0],[-1,-1,0],[1,0,1],[-1,0,1],[1,0,-1],[-1,0,-1],[0,1,1],[0,-1,1],[0,1,-1],[0,-1,-1]],this.grad4=[[0,1,1,1],[0,1,1,-1],[0,1,-1,1],[0,1,-1,-1],[0,-1,1,1],[0,-1,1,-1],[0,-1,-1,1],[0,-1,-1,-1],[1,0,1,1],[1,0,1,-1],[1,0,-1,1],[1,0,-1,-1],[-1,0,1,1],[-1,0,1,-1],[-1,0,-1,1],[-1,0,-1,-1],[1,1,0,1],[1,1,0,-1],[1,-1,0,1],[1,-1,0,-1],[-1,1,0,1],[-1,1,0,-1],[-1,-1,0,1],[-1,-1,0,-1],[1,1,1,0],[1,1,-1,0],[1,-1,1,0],[1,-1,-1,0],[-1,1,1,0],[-1,1,-1,0],[-1,-1,1,0],[-1,-1,-1,0]],this.p=[];for(let e=0;e<256;e++)this.p[e]=Math.floor(t.random()*256);this.perm=[];for(let e=0;e<512;e++)this.perm[e]=this.p[e&255];this.simplex=[[0,1,2,3],[0,1,3,2],[0,0,0,0],[0,2,3,1],[0,0,0,0],[0,0,0,0],[0,0,0,0],[1,2,3,0],[0,2,1,3],[0,0,0,0],[0,3,1,2],[0,3,2,1],[0,0,0,0],[0,0,0,0],[0,0,0,0],[1,3,2,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[1,2,0,3],[0,0,0,0],[1,3,0,2],[0,0,0,0],[0,0,0,0],[0,0,0,0],[2,3,0,1],[2,3,1,0],[1,0,2,3],[1,0,3,2],[0,0,0,0],[0,0,0,0],[0,0,0,0],[2,0,3,1],[0,0,0,0],[2,1,3,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[2,0,1,3],[0,0,0,0],[0,0,0,0],[0,0,0,0],[3,0,1,2],[3,0,2,1],[0,0,0,0],[3,1,2,0],[2,1,0,3],[0,0,0,0],[0,0,0,0],[0,0,0,0],[3,1,0,2],[0,0,0,0],[3,2,0,1],[3,2,1,0]]}noise(t,e){let o,n,r;const p=.5*(Math.sqrt(3)-1),i=(t+e)*p,z=Math.floor(t+i),a=Math.floor(e+i),C=(3-Math.sqrt(3))/6,x=(z+a)*C,S=z-x,m=a-x,M=t-S,N=e-m;let b,j;M>N?(b=1,j=0):(b=0,j=1);const u=M-b+C,d=N-j+C,h=M-1+2*C,v=N-1+2*C,O=z&255,E=a&255,T=this.perm[O+this.perm[E]]%12,l=this.perm[O+b+this.perm[E+j]]%12,c=this.perm[O+1+this.perm[E+1]]%12;let f=.5-M*M-N*N;f<0?o=0:(f*=f,o=f*f*this._dot(this.grad3[T],M,N));let g=.5-u*u-d*d;g<0?n=0:(g*=g,n=g*g*this._dot(this.grad3[l],u,d));let P=.5-h*h-v*v;return P<0?r=0:(P*=P,r=P*P*this._dot(this.grad3[c],h,v)),70*(o+n+r)}noise3d(t,e,o){let n,r,p,i;const a=(t+e+o)*.3333333333333333,C=Math.floor(t+a),x=Math.floor(e+a),S=Math.floor(o+a),m=1/6,M=(C+x+S)*m,N=C-M,b=x-M,j=S-M,u=t-N,d=e-b,h=o-j;let v,O,E,T,l,c;u>=d?d>=h?(v=1,O=0,E=0,T=1,l=1,c=0):u>=h?(v=1,O=0,E=0,T=1,l=0,c=1):(v=0,O=0,E=1,T=1,l=0,c=1):d<h?(v=0,O=0,E=1,T=0,l=1,c=1):u<h?(v=0,O=1,E=0,T=0,l=1,c=1):(v=0,O=1,E=0,T=1,l=1,c=0);const f=u-v+m,g=d-O+m,P=h-E+m,L=u-T+2*m,k=d-l+2*m,U=h-c+2*m,B=u-1+3*m,D=d-1+3*m,_=h-1+3*m,I=C&255,w=x&255,G=S&255,K=this.perm[I+this.perm[w+this.perm[G]]]%12,tt=this.perm[I+v+this.perm[w+O+this.perm[G+E]]]%12,et=this.perm[I+T+this.perm[w+l+this.perm[G+c]]]%12,ot=this.perm[I+1+this.perm[w+1+this.perm[G+1]]]%12;let A=.6-u*u-d*d-h*h;A<0?n=0:(A*=A,n=A*A*this._dot3(this.grad3[K],u,d,h));let F=.6-f*f-g*g-P*P;F<0?r=0:(F*=F,r=F*F*this._dot3(this.grad3[tt],f,g,P));let R=.6-L*L-k*k-U*U;R<0?p=0:(R*=R,p=R*R*this._dot3(this.grad3[et],L,k,U));let y=.6-B*B-D*D-_*_;return y<0?i=0:(y*=y,i=y*y*this._dot3(this.grad3[ot],B,D,_)),32*(n+r+p+i)}noise4d(t,e,o,n){const r=this.grad4,p=this.simplex,i=this.perm,z=(Math.sqrt(5)-1)/4,a=(5-Math.sqrt(5))/20;let C,x,S,m,M;const N=(t+e+o+n)*z,b=Math.floor(t+N),j=Math.floor(e+N),u=Math.floor(o+N),d=Math.floor(n+N),h=(b+j+u+d)*a,v=b-h,O=j-h,E=u-h,T=d-h,l=t-v,c=e-O,f=o-E,g=n-T,P=l>c?32:0,L=l>f?16:0,k=c>f?8:0,U=l>g?4:0,B=c>g?2:0,D=f>g?1:0,_=P+L+k+U+B+D,I=p[_][0]>=3?1:0,w=p[_][1]>=3?1:0,G=p[_][2]>=3?1:0,K=p[_][3]>=3?1:0,tt=p[_][0]>=2?1:0,et=p[_][1]>=2?1:0,ot=p[_][2]>=2?1:0,A=p[_][3]>=2?1:0,F=p[_][0]>=1?1:0,R=p[_][1]>=1?1:0,y=p[_][2]>=1?1:0,bt=p[_][3]>=1?1:0,lt=l-I+a,ct=c-w+a,pt=f-G+a,ft=g-K+a,gt=l-tt+2*a,ht=c-et+2*a,ut=f-ot+2*a,dt=g-A+2*a,mt=l-F+3*a,_t=c-R+3*a,Mt=f-y+3*a,vt=g-bt+3*a,Ot=l-1+4*a,Et=c-1+4*a,Ct=f-1+4*a,Nt=g-1+4*a,H=b&255,q=j&255,X=u&255,$=d&255,yt=i[H+i[q+i[X+i[$]]]]%32,It=i[H+I+i[q+w+i[X+G+i[$+K]]]]%32,wt=i[H+tt+i[q+et+i[X+ot+i[$+A]]]]%32,Gt=i[H+F+i[q+R+i[X+y+i[$+bt]]]]%32,zt=i[H+1+i[q+1+i[X+1+i[$+1]]]]%32;let Q=.6-l*l-c*c-f*f-g*g;Q<0?C=0:(Q*=Q,C=Q*Q*this._dot4(r[yt],l,c,f,g));let W=.6-lt*lt-ct*ct-pt*pt-ft*ft;W<0?x=0:(W*=W,x=W*W*this._dot4(r[It],lt,ct,pt,ft));let V=.6-gt*gt-ht*ht-ut*ut-dt*dt;V<0?S=0:(V*=V,S=V*V*this._dot4(r[wt],gt,ht,ut,dt));let Y=.6-mt*mt-_t*_t-Mt*Mt-vt*vt;Y<0?m=0:(Y*=Y,m=Y*Y*this._dot4(r[Gt],mt,_t,Mt,vt));let Z=.6-Ot*Ot-Et*Et-Ct*Ct-Nt*Nt;return Z<0?M=0:(Z*=Z,M=Z*Z*this._dot4(r[zt],Ot,Et,Ct,Nt)),27*(C+x+S+m+M)}_dot(t,e,o){return t[0]*e+t[1]*o}_dot3(t,e,o,n){return t[0]*e+t[1]*o+t[2]*n}_dot4(t,e,o,n,r){return t[0]*e+t[1]*o+t[2]*n+t[3]*r}}const at={name:"OutputShader",uniforms:{tDiffuse:{value:null},toneMappingExposure:{value:1}},vertexShader:`
		precision highp float;

		uniform mat4 modelViewMatrix;
		uniform mat4 projectionMatrix;

		attribute vec3 position;
		attribute vec2 uv;

		varying vec2 vUv;

		void main() {

			vUv = uv;
			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

		}`,fragmentShader:`

		precision highp float;

		uniform sampler2D tDiffuse;

		#include <tonemapping_pars_fragment>
		#include <colorspace_pars_fragment>

		varying vec2 vUv;

		void main() {

			gl_FragColor = texture2D( tDiffuse, vUv );

			// tone mapping

			#ifdef LINEAR_TONE_MAPPING

				gl_FragColor.rgb = LinearToneMapping( gl_FragColor.rgb );

			#elif defined( REINHARD_TONE_MAPPING )

				gl_FragColor.rgb = ReinhardToneMapping( gl_FragColor.rgb );

			#elif defined( CINEON_TONE_MAPPING )

				gl_FragColor.rgb = CineonToneMapping( gl_FragColor.rgb );

			#elif defined( ACES_FILMIC_TONE_MAPPING )

				gl_FragColor.rgb = ACESFilmicToneMapping( gl_FragColor.rgb );

			#elif defined( AGX_TONE_MAPPING )

				gl_FragColor.rgb = AgXToneMapping( gl_FragColor.rgb );

			#elif defined( NEUTRAL_TONE_MAPPING )

				gl_FragColor.rgb = NeutralToneMapping( gl_FragColor.rgb );

			#elif defined( CUSTOM_TONE_MAPPING )

				gl_FragColor.rgb = CustomToneMapping( gl_FragColor.rgb );

			#endif

			// color space

			#ifdef SRGB_TRANSFER

				gl_FragColor = sRGBTransferOETF( gl_FragColor );

			#endif

		}`};class h0 extends Vt{constructor(){super(),this.isOutputPass=!0,this.uniforms=Lt.clone(at.uniforms),this.material=new kt({name:at.name,uniforms:this.uniforms,vertexShader:at.vertexShader,fragmentShader:at.fragmentShader}),this._fsQuad=new Yt(this.material),this._outputColorSpace=null,this._toneMapping=null}render(t,e,o){this.uniforms.tDiffuse.value=o.texture,this.uniforms.toneMappingExposure.value=t.toneMappingExposure,(this._outputColorSpace!==t.outputColorSpace||this._toneMapping!==t.toneMapping)&&(this._outputColorSpace=t.outputColorSpace,this._toneMapping=t.toneMapping,this.material.defines={},Ut.getTransfer(this._outputColorSpace)===Bt&&(this.material.defines.SRGB_TRANSFER=""),this._toneMapping===Dt?this.material.defines.LINEAR_TONE_MAPPING="":this._toneMapping===Ht?this.material.defines.REINHARD_TONE_MAPPING="":this._toneMapping===qt?this.material.defines.CINEON_TONE_MAPPING="":this._toneMapping===Xt?this.material.defines.ACES_FILMIC_TONE_MAPPING="":this._toneMapping===$t?this.material.defines.AGX_TONE_MAPPING="":this._toneMapping===Qt?this.material.defines.NEUTRAL_TONE_MAPPING="":this._toneMapping===Wt&&(this.material.defines.CUSTOM_TONE_MAPPING=""),this.material.needsUpdate=!0),this.renderToScreen===!0?(t.setRenderTarget(null),this._fsQuad.render(t)):(t.setRenderTarget(e),this.clear&&t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil),this._fsQuad.render(t))}dispose(){this.material.dispose(),this._fsQuad.dispose()}}export{Rt as B,h0 as O,p0 as R,g0 as S,f0 as a};
