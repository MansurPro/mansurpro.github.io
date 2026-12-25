(globalThis.TURBOPACK||(globalThis.TURBOPACK=[])).push(["object"==typeof document?document.currentScript:void 0,95799,e=>{"use strict";let t,r,n,i;var a=e.i(4822),o=e.i(20756),s=e.i(52011),l=e.i(92115),c=e.i(6399),u=e.i(548),d=e.i(83107),f=e.i(70887);let p=new f.Vector3,h=new f.Vector3,m=new f.Vector3,v=new f.Vector2;function g(e,t,r){let n=p.setFromMatrixPosition(e.matrixWorld);n.project(t);let i=r.width/2,a=r.height/2;return[n.x*i+i,-(n.y*a)+a]}let x=e=>1e-10>Math.abs(e)?0:e;function y(e,t,r=""){let n="matrix3d(";for(let r=0;16!==r;r++)n+=x(t[r]*e.elements[r])+(15!==r?",":")");return r+n}let b=(n=[1,-1,1,1,1,-1,1,1,1,-1,1,1,1,-1,1,1],e=>y(e,n)),w=(i=e=>[1/e,1/e,1/e,1,-1/e,-1/e,-1/e,-1,1/e,1/e,1/e,1,1,1,1,1],(e,t)=>y(e,i(t),"translate(-50%,-50%)")),M=u.forwardRef(({children:e,eps:t=.001,style:r,className:n,prepend:i,center:a,fullscreen:o,portal:y,distanceFactor:M,sprite:S=!1,transform:E=!1,occlude:A,onOcclude:L,castShadow:z,receiveShadow:_,material:U,geometry:R,zIndexRange:C=[0x1000037,0],calculatePosition:P=g,as:j="div",wrapperClass:I,pointerEvents:B="auto",...O},T)=>{let{gl:D,camera:W,scene:k,size:F,raycaster:N,events:V,viewport:H}=(0,l.useThree)(),[G]=u.useState(()=>document.createElement(j)),$=u.useRef(null),q=u.useRef(null),K=u.useRef(0),X=u.useRef([0,0]),J=u.useRef(null),Y=u.useRef(null),Z=(null==y?void 0:y.current)||V.connected||D.domElement.parentNode,Q=u.useRef(null),ee=u.useRef(!1),et=u.useMemo(()=>{var e;return A&&"blending"!==A||Array.isArray(A)&&A.length&&(e=A[0])&&"object"==typeof e&&"current"in e},[A]);u.useLayoutEffect(()=>{let e=D.domElement;A&&"blending"===A?(e.style.zIndex=`${Math.floor(C[0]/2)}`,e.style.position="absolute",e.style.pointerEvents="none"):(e.style.zIndex=null,e.style.position=null,e.style.pointerEvents=null)},[A]),u.useLayoutEffect(()=>{if(q.current){let e=$.current=d.createRoot(G);if(k.updateMatrixWorld(),E)G.style.cssText="position:absolute;top:0;left:0;pointer-events:none;overflow:hidden;";else{let e=P(q.current,W,F);G.style.cssText=`position:absolute;top:0;left:0;transform:translate3d(${e[0]}px,${e[1]}px,0);transform-origin:0 0;`}return Z&&(i?Z.prepend(G):Z.appendChild(G)),()=>{Z&&Z.removeChild(G),e.unmount()}}},[Z,E]),u.useLayoutEffect(()=>{I&&(G.className=I)},[I]);let er=u.useMemo(()=>E?{position:"absolute",top:0,left:0,width:F.width,height:F.height,transformStyle:"preserve-3d",pointerEvents:"none"}:{position:"absolute",transform:a?"translate3d(-50%,-50%,0)":"none",...o&&{top:-F.height/2,left:-F.width/2,width:F.width,height:F.height},...r},[r,a,o,F,E]),en=u.useMemo(()=>({position:"absolute",pointerEvents:B}),[B]);u.useLayoutEffect(()=>{var t,i;ee.current=!1,E?null==(t=$.current)||t.render(u.createElement("div",{ref:J,style:er},u.createElement("div",{ref:Y,style:en},u.createElement("div",{ref:T,className:n,style:r,children:e})))):null==(i=$.current)||i.render(u.createElement("div",{ref:T,style:er,className:n,children:e}))});let ei=u.useRef(!0);(0,s.useFrame)(e=>{if(q.current){W.updateMatrixWorld(),q.current.updateWorldMatrix(!0,!1);let e=E?X.current:P(q.current,W,F);if(E||Math.abs(K.current-W.zoom)>t||Math.abs(X.current[0]-e[0])>t||Math.abs(X.current[1]-e[1])>t){var r;let t,n,i,a,o=(r=q.current,t=p.setFromMatrixPosition(r.matrixWorld),n=h.setFromMatrixPosition(W.matrixWorld),i=t.sub(n),a=W.getWorldDirection(m),i.angleTo(a)>Math.PI/2),s=!1;et&&(Array.isArray(A)?s=A.map(e=>e.current):"blending"!==A&&(s=[k]));let l=ei.current;s?ei.current=function(e,t,r,n){let i=p.setFromMatrixPosition(e.matrixWorld),a=i.clone();a.project(t),v.set(a.x,a.y),r.setFromCamera(v,t);let o=r.intersectObjects(n,!0);if(o.length){let e=o[0].distance;return i.distanceTo(r.ray.origin)<e}return!0}(q.current,W,N,s)&&!o:ei.current=!o,l!==ei.current&&(L?L(!ei.current):G.style.display=ei.current?"block":"none");let c=Math.floor(C[0]/2),u=A?et?[C[0],c]:[c-1,0]:C;if(G.style.zIndex=`${function(e,t,r){if(t instanceof f.PerspectiveCamera||t instanceof f.OrthographicCamera){let n=p.setFromMatrixPosition(e.matrixWorld),i=h.setFromMatrixPosition(t.matrixWorld),a=n.distanceTo(i),o=(r[1]-r[0])/(t.far-t.near),s=r[1]-o*t.far;return Math.round(o*a+s)}}(q.current,W,u)}`,E){let[e,t]=[F.width/2,F.height/2],r=W.projectionMatrix.elements[5]*t,{isOrthographicCamera:n,top:i,left:a,bottom:o,right:s}=W,l=b(W.matrixWorldInverse),c=n?`scale(${r})translate(${x(-(s+a)/2)}px,${x((i+o)/2)}px)`:`translateZ(${r}px)`,u=q.current.matrixWorld;S&&((u=W.matrixWorldInverse.clone().transpose().copyPosition(u).scale(q.current.scale)).elements[3]=u.elements[7]=u.elements[11]=0,u.elements[15]=1),G.style.width=F.width+"px",G.style.height=F.height+"px",G.style.perspective=n?"":`${r}px`,J.current&&Y.current&&(J.current.style.transform=`${c}${l}translate(${e}px,${t}px)`,Y.current.style.transform=w(u,1/((M||10)/400)))}else{let t=void 0===M?1:function(e,t){if(t instanceof f.OrthographicCamera)return t.zoom;if(!(t instanceof f.PerspectiveCamera))return 1;{let r=p.setFromMatrixPosition(e.matrixWorld),n=h.setFromMatrixPosition(t.matrixWorld);return 1/(2*Math.tan(t.fov*Math.PI/180/2)*r.distanceTo(n))}}(q.current,W)*M;G.style.transform=`translate3d(${e[0]}px,${e[1]}px,0) scale(${t})`}X.current=e,K.current=W.zoom}}if(!et&&Q.current&&!ee.current)if(E){if(J.current){let e=J.current.children[0];if(null!=e&&e.clientWidth&&null!=e&&e.clientHeight){let{isOrthographicCamera:t}=W;if(t||R)O.scale&&(Array.isArray(O.scale)?O.scale instanceof f.Vector3?Q.current.scale.copy(O.scale.clone().divideScalar(1)):Q.current.scale.set(1/O.scale[0],1/O.scale[1],1/O.scale[2]):Q.current.scale.setScalar(1/O.scale));else{let t=(M||10)/400,r=e.clientWidth*t,n=e.clientHeight*t;Q.current.scale.set(r,n,1)}ee.current=!0}}}else{let t=G.children[0];if(null!=t&&t.clientWidth&&null!=t&&t.clientHeight){let e=1/H.factor,r=t.clientWidth*e,n=t.clientHeight*e;Q.current.scale.set(r,n,1),ee.current=!0}Q.current.lookAt(e.camera.position)}});let ea=u.useMemo(()=>({vertexShader:E?void 0:`
          /*
            This shader is from the THREE's SpriteMaterial.
            We need to turn the backing plane into a Sprite
            (make it always face the camera) if "transfrom"
            is false.
          */
          #include <common>

          void main() {
            vec2 center = vec2(0., 1.);
            float rotation = 0.0;

            // This is somewhat arbitrary, but it seems to work well
            // Need to figure out how to derive this dynamically if it even matters
            float size = 0.03;

            vec4 mvPosition = modelViewMatrix * vec4( 0.0, 0.0, 0.0, 1.0 );
            vec2 scale;
            scale.x = length( vec3( modelMatrix[ 0 ].x, modelMatrix[ 0 ].y, modelMatrix[ 0 ].z ) );
            scale.y = length( vec3( modelMatrix[ 1 ].x, modelMatrix[ 1 ].y, modelMatrix[ 1 ].z ) );

            bool isPerspective = isPerspectiveMatrix( projectionMatrix );
            if ( isPerspective ) scale *= - mvPosition.z;

            vec2 alignedPosition = ( position.xy - ( center - vec2( 0.5 ) ) ) * scale * size;
            vec2 rotatedPosition;
            rotatedPosition.x = cos( rotation ) * alignedPosition.x - sin( rotation ) * alignedPosition.y;
            rotatedPosition.y = sin( rotation ) * alignedPosition.x + cos( rotation ) * alignedPosition.y;
            mvPosition.xy += rotatedPosition;

            gl_Position = projectionMatrix * mvPosition;
          }
      `,fragmentShader:`
        void main() {
          gl_FragColor = vec4(0.0, 0.0, 0.0, 0.0);
        }
      `}),[E]);return u.createElement("group",(0,c.default)({},O,{ref:q}),A&&!et&&u.createElement("mesh",{castShadow:z,receiveShadow:_,ref:Q},R||u.createElement("planeGeometry",null),U||u.createElement("shaderMaterial",{side:f.DoubleSide,vertexShader:ea.vertexShader,fragmentShader:ea.fragmentShader})))});var S=f,E=f;let A=new E.Box3,L=new E.Vector3;class z extends E.InstancedBufferGeometry{constructor(){super(),this.isLineSegmentsGeometry=!0,this.type="LineSegmentsGeometry",this.setIndex([0,2,1,2,3,1,2,4,3,4,5,3,4,6,5,6,7,5]),this.setAttribute("position",new E.Float32BufferAttribute([-1,2,0,1,2,0,-1,1,0,1,1,0,-1,0,0,1,0,0,-1,-1,0,1,-1,0],3)),this.setAttribute("uv",new E.Float32BufferAttribute([-1,2,1,2,-1,1,1,1,-1,-1,1,-1,-1,-2,1,-2],2))}applyMatrix4(e){let t=this.attributes.instanceStart,r=this.attributes.instanceEnd;return void 0!==t&&(t.applyMatrix4(e),r.applyMatrix4(e),t.needsUpdate=!0),null!==this.boundingBox&&this.computeBoundingBox(),null!==this.boundingSphere&&this.computeBoundingSphere(),this}setPositions(e){let t;e instanceof Float32Array?t=e:Array.isArray(e)&&(t=new Float32Array(e));let r=new E.InstancedInterleavedBuffer(t,6,1);return this.setAttribute("instanceStart",new E.InterleavedBufferAttribute(r,3,0)),this.setAttribute("instanceEnd",new E.InterleavedBufferAttribute(r,3,3)),this.computeBoundingBox(),this.computeBoundingSphere(),this}setColors(e,t=3){let r;e instanceof Float32Array?r=e:Array.isArray(e)&&(r=new Float32Array(e));let n=new E.InstancedInterleavedBuffer(r,2*t,1);return this.setAttribute("instanceColorStart",new E.InterleavedBufferAttribute(n,t,0)),this.setAttribute("instanceColorEnd",new E.InterleavedBufferAttribute(n,t,t)),this}fromWireframeGeometry(e){return this.setPositions(e.attributes.position.array),this}fromEdgesGeometry(e){return this.setPositions(e.attributes.position.array),this}fromMesh(e){return this.fromWireframeGeometry(new E.WireframeGeometry(e.geometry)),this}fromLineSegments(e){let t=e.geometry;return this.setPositions(t.attributes.position.array),this}computeBoundingBox(){null===this.boundingBox&&(this.boundingBox=new E.Box3);let e=this.attributes.instanceStart,t=this.attributes.instanceEnd;void 0!==e&&void 0!==t&&(this.boundingBox.setFromBufferAttribute(e),A.setFromBufferAttribute(t),this.boundingBox.union(A))}computeBoundingSphere(){null===this.boundingSphere&&(this.boundingSphere=new E.Sphere),null===this.boundingBox&&this.computeBoundingBox();let e=this.attributes.instanceStart,t=this.attributes.instanceEnd;if(void 0!==e&&void 0!==t){let r=this.boundingSphere.center;this.boundingBox.getCenter(r);let n=0;for(let i=0,a=e.count;i<a;i++)L.fromBufferAttribute(e,i),n=Math.max(n,r.distanceToSquared(L)),L.fromBufferAttribute(t,i),n=Math.max(n,r.distanceToSquared(L));this.boundingSphere.radius=Math.sqrt(n),isNaN(this.boundingSphere.radius)&&console.error("THREE.LineSegmentsGeometry.computeBoundingSphere(): Computed radius is NaN. The instanced position data is likely to have NaN values.",this)}}toJSON(){}applyMatrix(e){return console.warn("THREE.LineSegmentsGeometry: applyMatrix() has been renamed to applyMatrix4()."),this.applyMatrix4(e)}}var _=f,U=e.i(52971);let R=parseInt(f.REVISION.replace(/\D+/g,""));class C extends _.ShaderMaterial{constructor(e){super({type:"LineMaterial",uniforms:_.UniformsUtils.clone(_.UniformsUtils.merge([U.UniformsLib.common,U.UniformsLib.fog,{worldUnits:{value:1},linewidth:{value:1},resolution:{value:new _.Vector2(1,1)},dashOffset:{value:0},dashScale:{value:1},dashSize:{value:1},gapSize:{value:1}}])),vertexShader:`
				#include <common>
				#include <fog_pars_vertex>
				#include <logdepthbuf_pars_vertex>
				#include <clipping_planes_pars_vertex>

				uniform float linewidth;
				uniform vec2 resolution;

				attribute vec3 instanceStart;
				attribute vec3 instanceEnd;

				#ifdef USE_COLOR
					#ifdef USE_LINE_COLOR_ALPHA
						varying vec4 vLineColor;
						attribute vec4 instanceColorStart;
						attribute vec4 instanceColorEnd;
					#else
						varying vec3 vLineColor;
						attribute vec3 instanceColorStart;
						attribute vec3 instanceColorEnd;
					#endif
				#endif

				#ifdef WORLD_UNITS

					varying vec4 worldPos;
					varying vec3 worldStart;
					varying vec3 worldEnd;

					#ifdef USE_DASH

						varying vec2 vUv;

					#endif

				#else

					varying vec2 vUv;

				#endif

				#ifdef USE_DASH

					uniform float dashScale;
					attribute float instanceDistanceStart;
					attribute float instanceDistanceEnd;
					varying float vLineDistance;

				#endif

				void trimSegment( const in vec4 start, inout vec4 end ) {

					// trim end segment so it terminates between the camera plane and the near plane

					// conservative estimate of the near plane
					float a = projectionMatrix[ 2 ][ 2 ]; // 3nd entry in 3th column
					float b = projectionMatrix[ 3 ][ 2 ]; // 3nd entry in 4th column
					float nearEstimate = - 0.5 * b / a;

					float alpha = ( nearEstimate - start.z ) / ( end.z - start.z );

					end.xyz = mix( start.xyz, end.xyz, alpha );

				}

				void main() {

					#ifdef USE_COLOR

						vLineColor = ( position.y < 0.5 ) ? instanceColorStart : instanceColorEnd;

					#endif

					#ifdef USE_DASH

						vLineDistance = ( position.y < 0.5 ) ? dashScale * instanceDistanceStart : dashScale * instanceDistanceEnd;
						vUv = uv;

					#endif

					float aspect = resolution.x / resolution.y;

					// camera space
					vec4 start = modelViewMatrix * vec4( instanceStart, 1.0 );
					vec4 end = modelViewMatrix * vec4( instanceEnd, 1.0 );

					#ifdef WORLD_UNITS

						worldStart = start.xyz;
						worldEnd = end.xyz;

					#else

						vUv = uv;

					#endif

					// special case for perspective projection, and segments that terminate either in, or behind, the camera plane
					// clearly the gpu firmware has a way of addressing this issue when projecting into ndc space
					// but we need to perform ndc-space calculations in the shader, so we must address this issue directly
					// perhaps there is a more elegant solution -- WestLangley

					bool perspective = ( projectionMatrix[ 2 ][ 3 ] == - 1.0 ); // 4th entry in the 3rd column

					if ( perspective ) {

						if ( start.z < 0.0 && end.z >= 0.0 ) {

							trimSegment( start, end );

						} else if ( end.z < 0.0 && start.z >= 0.0 ) {

							trimSegment( end, start );

						}

					}

					// clip space
					vec4 clipStart = projectionMatrix * start;
					vec4 clipEnd = projectionMatrix * end;

					// ndc space
					vec3 ndcStart = clipStart.xyz / clipStart.w;
					vec3 ndcEnd = clipEnd.xyz / clipEnd.w;

					// direction
					vec2 dir = ndcEnd.xy - ndcStart.xy;

					// account for clip-space aspect ratio
					dir.x *= aspect;
					dir = normalize( dir );

					#ifdef WORLD_UNITS

						// get the offset direction as perpendicular to the view vector
						vec3 worldDir = normalize( end.xyz - start.xyz );
						vec3 offset;
						if ( position.y < 0.5 ) {

							offset = normalize( cross( start.xyz, worldDir ) );

						} else {

							offset = normalize( cross( end.xyz, worldDir ) );

						}

						// sign flip
						if ( position.x < 0.0 ) offset *= - 1.0;

						float forwardOffset = dot( worldDir, vec3( 0.0, 0.0, 1.0 ) );

						// don't extend the line if we're rendering dashes because we
						// won't be rendering the endcaps
						#ifndef USE_DASH

							// extend the line bounds to encompass  endcaps
							start.xyz += - worldDir * linewidth * 0.5;
							end.xyz += worldDir * linewidth * 0.5;

							// shift the position of the quad so it hugs the forward edge of the line
							offset.xy -= dir * forwardOffset;
							offset.z += 0.5;

						#endif

						// endcaps
						if ( position.y > 1.0 || position.y < 0.0 ) {

							offset.xy += dir * 2.0 * forwardOffset;

						}

						// adjust for linewidth
						offset *= linewidth * 0.5;

						// set the world position
						worldPos = ( position.y < 0.5 ) ? start : end;
						worldPos.xyz += offset;

						// project the worldpos
						vec4 clip = projectionMatrix * worldPos;

						// shift the depth of the projected points so the line
						// segments overlap neatly
						vec3 clipPose = ( position.y < 0.5 ) ? ndcStart : ndcEnd;
						clip.z = clipPose.z * clip.w;

					#else

						vec2 offset = vec2( dir.y, - dir.x );
						// undo aspect ratio adjustment
						dir.x /= aspect;
						offset.x /= aspect;

						// sign flip
						if ( position.x < 0.0 ) offset *= - 1.0;

						// endcaps
						if ( position.y < 0.0 ) {

							offset += - dir;

						} else if ( position.y > 1.0 ) {

							offset += dir;

						}

						// adjust for linewidth
						offset *= linewidth;

						// adjust for clip-space to screen-space conversion // maybe resolution should be based on viewport ...
						offset /= resolution.y;

						// select end
						vec4 clip = ( position.y < 0.5 ) ? clipStart : clipEnd;

						// back to clip space
						offset *= clip.w;

						clip.xy += offset;

					#endif

					gl_Position = clip;

					vec4 mvPosition = ( position.y < 0.5 ) ? start : end; // this is an approximation

					#include <logdepthbuf_vertex>
					#include <clipping_planes_vertex>
					#include <fog_vertex>

				}
			`,fragmentShader:`
				uniform vec3 diffuse;
				uniform float opacity;
				uniform float linewidth;

				#ifdef USE_DASH

					uniform float dashOffset;
					uniform float dashSize;
					uniform float gapSize;

				#endif

				varying float vLineDistance;

				#ifdef WORLD_UNITS

					varying vec4 worldPos;
					varying vec3 worldStart;
					varying vec3 worldEnd;

					#ifdef USE_DASH

						varying vec2 vUv;

					#endif

				#else

					varying vec2 vUv;

				#endif

				#include <common>
				#include <fog_pars_fragment>
				#include <logdepthbuf_pars_fragment>
				#include <clipping_planes_pars_fragment>

				#ifdef USE_COLOR
					#ifdef USE_LINE_COLOR_ALPHA
						varying vec4 vLineColor;
					#else
						varying vec3 vLineColor;
					#endif
				#endif

				vec2 closestLineToLine(vec3 p1, vec3 p2, vec3 p3, vec3 p4) {

					float mua;
					float mub;

					vec3 p13 = p1 - p3;
					vec3 p43 = p4 - p3;

					vec3 p21 = p2 - p1;

					float d1343 = dot( p13, p43 );
					float d4321 = dot( p43, p21 );
					float d1321 = dot( p13, p21 );
					float d4343 = dot( p43, p43 );
					float d2121 = dot( p21, p21 );

					float denom = d2121 * d4343 - d4321 * d4321;

					float numer = d1343 * d4321 - d1321 * d4343;

					mua = numer / denom;
					mua = clamp( mua, 0.0, 1.0 );
					mub = ( d1343 + d4321 * ( mua ) ) / d4343;
					mub = clamp( mub, 0.0, 1.0 );

					return vec2( mua, mub );

				}

				void main() {

					#include <clipping_planes_fragment>

					#ifdef USE_DASH

						if ( vUv.y < - 1.0 || vUv.y > 1.0 ) discard; // discard endcaps

						if ( mod( vLineDistance + dashOffset, dashSize + gapSize ) > dashSize ) discard; // todo - FIX

					#endif

					float alpha = opacity;

					#ifdef WORLD_UNITS

						// Find the closest points on the view ray and the line segment
						vec3 rayEnd = normalize( worldPos.xyz ) * 1e5;
						vec3 lineDir = worldEnd - worldStart;
						vec2 params = closestLineToLine( worldStart, worldEnd, vec3( 0.0, 0.0, 0.0 ), rayEnd );

						vec3 p1 = worldStart + lineDir * params.x;
						vec3 p2 = rayEnd * params.y;
						vec3 delta = p1 - p2;
						float len = length( delta );
						float norm = len / linewidth;

						#ifndef USE_DASH

							#ifdef USE_ALPHA_TO_COVERAGE

								float dnorm = fwidth( norm );
								alpha = 1.0 - smoothstep( 0.5 - dnorm, 0.5 + dnorm, norm );

							#else

								if ( norm > 0.5 ) {

									discard;

								}

							#endif

						#endif

					#else

						#ifdef USE_ALPHA_TO_COVERAGE

							// artifacts appear on some hardware if a derivative is taken within a conditional
							float a = vUv.x;
							float b = ( vUv.y > 0.0 ) ? vUv.y - 1.0 : vUv.y + 1.0;
							float len2 = a * a + b * b;
							float dlen = fwidth( len2 );

							if ( abs( vUv.y ) > 1.0 ) {

								alpha = 1.0 - smoothstep( 1.0 - dlen, 1.0 + dlen, len2 );

							}

						#else

							if ( abs( vUv.y ) > 1.0 ) {

								float a = vUv.x;
								float b = ( vUv.y > 0.0 ) ? vUv.y - 1.0 : vUv.y + 1.0;
								float len2 = a * a + b * b;

								if ( len2 > 1.0 ) discard;

							}

						#endif

					#endif

					vec4 diffuseColor = vec4( diffuse, alpha );
					#ifdef USE_COLOR
						#ifdef USE_LINE_COLOR_ALPHA
							diffuseColor *= vLineColor;
						#else
							diffuseColor.rgb *= vLineColor;
						#endif
					#endif

					#include <logdepthbuf_fragment>

					gl_FragColor = diffuseColor;

					#include <tonemapping_fragment>
					#include <${R>=154?"colorspace_fragment":"encodings_fragment"}>
					#include <fog_fragment>
					#include <premultiplied_alpha_fragment>

				}
			`,clipping:!0}),this.isLineMaterial=!0,this.onBeforeCompile=function(){this.transparent?this.defines.USE_LINE_COLOR_ALPHA="1":delete this.defines.USE_LINE_COLOR_ALPHA},Object.defineProperties(this,{color:{enumerable:!0,get:function(){return this.uniforms.diffuse.value},set:function(e){this.uniforms.diffuse.value=e}},worldUnits:{enumerable:!0,get:function(){return"WORLD_UNITS"in this.defines},set:function(e){!0===e?this.defines.WORLD_UNITS="":delete this.defines.WORLD_UNITS}},linewidth:{enumerable:!0,get:function(){return this.uniforms.linewidth.value},set:function(e){this.uniforms.linewidth.value=e}},dashed:{enumerable:!0,get:function(){return"USE_DASH"in this.defines},set(e){!!e!="USE_DASH"in this.defines&&(this.needsUpdate=!0),!0===e?this.defines.USE_DASH="":delete this.defines.USE_DASH}},dashScale:{enumerable:!0,get:function(){return this.uniforms.dashScale.value},set:function(e){this.uniforms.dashScale.value=e}},dashSize:{enumerable:!0,get:function(){return this.uniforms.dashSize.value},set:function(e){this.uniforms.dashSize.value=e}},dashOffset:{enumerable:!0,get:function(){return this.uniforms.dashOffset.value},set:function(e){this.uniforms.dashOffset.value=e}},gapSize:{enumerable:!0,get:function(){return this.uniforms.gapSize.value},set:function(e){this.uniforms.gapSize.value=e}},opacity:{enumerable:!0,get:function(){return this.uniforms.opacity.value},set:function(e){this.uniforms.opacity.value=e}},resolution:{enumerable:!0,get:function(){return this.uniforms.resolution.value},set:function(e){this.uniforms.resolution.value.copy(e)}},alphaToCoverage:{enumerable:!0,get:function(){return"USE_ALPHA_TO_COVERAGE"in this.defines},set:function(e){!!e!="USE_ALPHA_TO_COVERAGE"in this.defines&&(this.needsUpdate=!0),!0===e?(this.defines.USE_ALPHA_TO_COVERAGE="",this.extensions.derivatives=!0):(delete this.defines.USE_ALPHA_TO_COVERAGE,this.extensions.derivatives=!1)}}}),this.setValues(e)}}let P=R>=125?"uv1":"uv2",j=new S.Vector4,I=new S.Vector3,B=new S.Vector3,O=new S.Vector4,T=new S.Vector4,D=new S.Vector4,W=new S.Vector3,k=new S.Matrix4,F=new S.Line3,N=new S.Vector3,V=new S.Box3,H=new S.Sphere,G=new S.Vector4;function $(e,t,n){return G.set(0,0,-t,1).applyMatrix4(e.projectionMatrix),G.multiplyScalar(1/G.w),G.x=r/n.width,G.y=r/n.height,G.applyMatrix4(e.projectionMatrixInverse),G.multiplyScalar(1/G.w),Math.abs(Math.max(G.x,G.y))}class q extends S.Mesh{constructor(e=new z,t=new C({color:0xffffff*Math.random()})){super(e,t),this.isLineSegments2=!0,this.type="LineSegments2"}computeLineDistances(){let e=this.geometry,t=e.attributes.instanceStart,r=e.attributes.instanceEnd,n=new Float32Array(2*t.count);for(let e=0,i=0,a=t.count;e<a;e++,i+=2)I.fromBufferAttribute(t,e),B.fromBufferAttribute(r,e),n[i]=0===i?0:n[i-1],n[i+1]=n[i]+I.distanceTo(B);let i=new S.InstancedInterleavedBuffer(n,2,1);return e.setAttribute("instanceDistanceStart",new S.InterleavedBufferAttribute(i,1,0)),e.setAttribute("instanceDistanceEnd",new S.InterleavedBufferAttribute(i,1,1)),this}raycast(e,n){let i,a,o=this.material.worldUnits,s=e.camera;null!==s||o||console.error('LineSegments2: "Raycaster.camera" needs to be set in order to raycast against LineSegments2 while worldUnits is set to false.');let l=void 0!==e.params.Line2&&e.params.Line2.threshold||0;t=e.ray;let c=this.matrixWorld,u=this.geometry,d=this.material;if(r=d.linewidth+l,null===u.boundingSphere&&u.computeBoundingSphere(),H.copy(u.boundingSphere).applyMatrix4(c),o)i=.5*r;else{let e=Math.max(s.near,H.distanceToPoint(t.origin));i=$(s,e,d.resolution)}if(H.radius+=i,!1!==t.intersectsSphere(H)){if(null===u.boundingBox&&u.computeBoundingBox(),V.copy(u.boundingBox).applyMatrix4(c),o)a=.5*r;else{let e=Math.max(s.near,V.distanceToPoint(t.origin));a=$(s,e,d.resolution)}V.expandByScalar(a),!1!==t.intersectsBox(V)&&(o?function(e,n){let i=e.matrixWorld,a=e.geometry,o=a.attributes.instanceStart,s=a.attributes.instanceEnd,l=Math.min(a.instanceCount,o.count);for(let a=0;a<l;a++){F.start.fromBufferAttribute(o,a),F.end.fromBufferAttribute(s,a),F.applyMatrix4(i);let l=new S.Vector3,c=new S.Vector3;t.distanceSqToSegment(F.start,F.end,c,l),c.distanceTo(l)<.5*r&&n.push({point:c,pointOnLine:l,distance:t.origin.distanceTo(c),object:e,face:null,faceIndex:a,uv:null,[P]:null})}}(this,n):function(e,n,i){let a=n.projectionMatrix,o=e.material.resolution,s=e.matrixWorld,l=e.geometry,c=l.attributes.instanceStart,u=l.attributes.instanceEnd,d=Math.min(l.instanceCount,c.count),f=-n.near;t.at(1,D),D.w=1,D.applyMatrix4(n.matrixWorldInverse),D.applyMatrix4(a),D.multiplyScalar(1/D.w),D.x*=o.x/2,D.y*=o.y/2,D.z=0,W.copy(D),k.multiplyMatrices(n.matrixWorldInverse,s);for(let n=0;n<d;n++){if(O.fromBufferAttribute(c,n),T.fromBufferAttribute(u,n),O.w=1,T.w=1,O.applyMatrix4(k),T.applyMatrix4(k),O.z>f&&T.z>f)continue;if(O.z>f){let e=O.z-T.z,t=(O.z-f)/e;O.lerp(T,t)}else if(T.z>f){let e=T.z-O.z,t=(T.z-f)/e;T.lerp(O,t)}O.applyMatrix4(a),T.applyMatrix4(a),O.multiplyScalar(1/O.w),T.multiplyScalar(1/T.w),O.x*=o.x/2,O.y*=o.y/2,T.x*=o.x/2,T.y*=o.y/2,F.start.copy(O),F.start.z=0,F.end.copy(T),F.end.z=0;let l=F.closestPointToPointParameter(W,!0);F.at(l,N);let d=S.MathUtils.lerp(O.z,T.z,l),p=d>=-1&&d<=1,h=W.distanceTo(N)<.5*r;if(p&&h){F.start.fromBufferAttribute(c,n),F.end.fromBufferAttribute(u,n),F.start.applyMatrix4(s),F.end.applyMatrix4(s);let r=new S.Vector3,a=new S.Vector3;t.distanceSqToSegment(F.start,F.end,a,r),i.push({point:a,pointOnLine:r,distance:t.origin.distanceTo(a),object:e,face:null,faceIndex:n,uv:null,[P]:null})}}}(this,s,n))}}onBeforeRender(e){let t=this.material.uniforms;t&&t.resolution&&(e.getViewport(j),this.material.uniforms.resolution.value.set(j.z,j.w))}}class K extends z{constructor(){super(),this.isLineGeometry=!0,this.type="LineGeometry"}setPositions(e){let t=e.length-3,r=new Float32Array(2*t);for(let n=0;n<t;n+=3)r[2*n]=e[n],r[2*n+1]=e[n+1],r[2*n+2]=e[n+2],r[2*n+3]=e[n+3],r[2*n+4]=e[n+4],r[2*n+5]=e[n+5];return super.setPositions(r),this}setColors(e,t=3){let r=e.length-t,n=new Float32Array(2*r);if(3===t)for(let i=0;i<r;i+=t)n[2*i]=e[i],n[2*i+1]=e[i+1],n[2*i+2]=e[i+2],n[2*i+3]=e[i+3],n[2*i+4]=e[i+4],n[2*i+5]=e[i+5];else for(let i=0;i<r;i+=t)n[2*i]=e[i],n[2*i+1]=e[i+1],n[2*i+2]=e[i+2],n[2*i+3]=e[i+3],n[2*i+4]=e[i+4],n[2*i+5]=e[i+5],n[2*i+6]=e[i+6],n[2*i+7]=e[i+7];return super.setColors(n,t),this}fromLine(e){let t=e.geometry;return this.setPositions(t.attributes.position.array),this}}class X extends q{constructor(e=new K,t=new C({color:0xffffff*Math.random()})){super(e,t),this.isLine2=!0,this.type="Line2"}}let J=u.forwardRef(function({points:e,color:t=0xffffff,vertexColors:r,linewidth:n,lineWidth:i,segments:a,dashed:o,...s},d){var p,h;let m=(0,l.useThree)(e=>e.size),v=u.useMemo(()=>a?new q:new X,[a]),[g]=u.useState(()=>new C),x=(null==r||null==(p=r[0])?void 0:p.length)===4?4:3,y=u.useMemo(()=>{let n=a?new z:new K,i=e.map(e=>{let t=Array.isArray(e);return e instanceof f.Vector3||e instanceof f.Vector4?[e.x,e.y,e.z]:e instanceof f.Vector2?[e.x,e.y,0]:t&&3===e.length?[e[0],e[1],e[2]]:t&&2===e.length?[e[0],e[1],0]:e});if(n.setPositions(i.flat()),r){t=0xffffff;let e=r.map(e=>e instanceof f.Color?e.toArray():e);n.setColors(e.flat(),x)}return n},[e,a,r,x]);return u.useLayoutEffect(()=>{v.computeLineDistances()},[e,v]),u.useLayoutEffect(()=>{o?g.defines.USE_DASH="":delete g.defines.USE_DASH,g.needsUpdate=!0},[o,g]),u.useEffect(()=>()=>{y.dispose(),g.dispose()},[y]),u.createElement("primitive",(0,c.default)({object:v,ref:d},s),u.createElement("primitive",{object:y,attach:"geometry"}),u.createElement("primitive",(0,c.default)({object:g,attach:"material",color:t,vertexColors:!!r,resolution:[m.width,m.height],linewidth:null!=(h=null!=n?n:i)?h:1,dashed:o,transparent:4===x},s)))}),Y=(0,u.createContext)(null);function Z({iterations:e=10,ms:t=250,threshold:r=.75,step:n=.1,factor:i=.5,flipflops:a=1/0,bounds:o=e=>e>100?[60,100]:[40,60],onIncline:l,onDecline:c,onChange:d,onFallback:f,children:p}){let[h,m]=(0,u.useState)(()=>({fps:0,index:0,factor:i,flipped:0,refreshrate:0,fallback:!1,frames:[],averages:[],subscriptions:new Map,subscribe:e=>{let t=Symbol();return h.subscriptions.set(t,e.current),()=>void h.subscriptions.delete(t)}})),v=0;return(0,s.useFrame)(()=>{let{frames:i,averages:s}=h;if(!h.fallback&&s.length<e){i.push(performance.now());let u=i[i.length-1]-i[0];if(u>=t){if(h.fps=Math.round(i.length/u*1e3)/1,h.refreshrate=Math.max(h.refreshrate,h.fps),s[h.index++%e]=h.fps,s.length===e){let[t,i]=o(h.refreshrate),u=s.filter(e=>e>=i),p=s.filter(e=>e<t);u.length>e*r&&(h.factor=Math.min(1,h.factor+n),h.flipped++,l&&l(h),h.subscriptions.forEach(e=>e.onIncline&&e.onIncline(h))),p.length>e*r&&(h.factor=Math.max(0,h.factor-n),h.flipped++,c&&c(h),h.subscriptions.forEach(e=>e.onDecline&&e.onDecline(h))),v!==h.factor&&(v=h.factor,d&&d(h),h.subscriptions.forEach(e=>e.onChange&&e.onChange(h))),h.flipped>a&&!h.fallback&&(h.fallback=!0,f&&f(h),h.subscriptions.forEach(e=>e.onFallback&&e.onFallback(h))),h.averages=[]}h.frames=[]}}}),u.createElement(Y.Provider,{value:h},p)}let Q=[.62,.98,1.34,1.7],ee=[16,24,32,40],et=2+.72+.02;function er(e,t=0){let r=0x811c9dc5^t;for(let t=0;t<e.length;t++)r^=e.charCodeAt(t),r=Math.imul(r,0x1000193);return r^=r>>>13,r=Math.imul(r,0x5bd1e995),((r^=r>>>15)>>>0)/0x100000000}var en=e.i(1844),ei=e.i(27225);let ea={hero:{x:2.3,y:.6,scale:1.12,rx:.42,ry:-.72,spin:0,explode:0,rings:1,tracks:1,bars:.85,opacity:1},statement:{x:0,y:0,scale:1.55,rx:0,ry:0,spin:.02,explode:0,rings:.8,tracks:.9,bars:.5,opacity:.16},evidence:{x:2.55,y:0,scale:.55,rx:0,ry:0,spin:.02,explode:0,rings:1,tracks:1,bars:1,opacity:.95},research:{x:-2.82,y:-.2,scale:.44,rx:1.22,ry:0,spin:0,explode:1,rings:1.25,tracks:.5,bars:.5,opacity:1},work:{x:2.55,y:0,scale:.56,rx:.2,ry:-.35,spin:.03,explode:0,rings:.4,tracks:1.3,bars:.2,opacity:1},network:{x:2.6,y:.05,scale:.5,rx:.95,ry:0,spin:.09,explode:0,rings:.5,tracks:.4,bars:1.7,opacity:1},playground:{x:-2.5,y:0,scale:.5,rx:.5,ry:.6,spin:.3,explode:.25,rings:1,tracks:1,bars:1,opacity:.95},history:{x:0,y:.4,scale:.9,rx:1.2,ry:0,spin:.03,explode:0,rings:.7,tracks:.6,bars:.6,opacity:0},contact:{x:0,y:1.42,scale:.46,rx:1.12,ry:0,spin:.05,explode:0,rings:1,tracks:1,bars:1,opacity:.95}},eo=Object.keys(ea.hero),es=`
attribute float aRing; attribute float aLit; attribute float aSeed;
uniform float uExplode;
varying float vLit; varying float vRing; varying float vSeed; varying vec3 vN; varying float vDepth;
void main(){
  vec4 p = instanceMatrix * vec4(position, 1.0);
  p.z = p.z * mix(1.0, 0.3, uExplode) + (aRing - 1.5) * uExplode * 2.1;
  vN = normalize(normalMatrix * mat3(instanceMatrix) * normal);
  vLit = aLit; vRing = aRing; vSeed = aSeed;
  vec4 mv = modelViewMatrix * p;
  vDepth = -mv.z;
  gl_Position = projectionMatrix * mv;
}`,el=`
uniform vec3 uSteel; uniform vec3 uLitCol; uniform float uGain; uniform float uTime;
uniform float uFocus; uniform float uIntro; uniform vec2 uDepth;
varying float vLit; varying float vRing; varying float vSeed; varying vec3 vN; varying float vDepth;
void main(){
  float l = 0.55 + 0.45 * abs(dot(normalize(vN), normalize(vec3(0.35, 0.6, 0.72))));
  float pulse = 0.78 + 0.22 * sin(uTime * 1.4 + vSeed * 6.2831);
  vec3 col = mix(uSteel * l * mix(1.25, 0.8, vRing / 3.0), uLitCol * pulse, vLit);
  // Near staves keep their strength; far ones sink toward the ground, so layers separate.
  float near = 1.0 - smoothstep(uDepth.x - uDepth.y, uDepth.x + uDepth.y, vDepth);
  col *= mix(0.55, 1.0, near);
  float a = mix(0.62, 1.0, vLit) * mix(0.2, 1.0, near) * uGain;
  // A focused ring keeps its strength; the others stand back.
  if (uFocus > -0.5) a *= abs(vRing - uFocus) < 0.5 ? 1.2 : 0.22;
  // The event lands: layers switch on from the inside out.
  a *= smoothstep(vRing * 0.14, vRing * 0.14 + 0.3, uIntro);
  gl_FragColor = vec4(col, min(a, 1.0));
  #include <colorspace_fragment>
}`,ec=`
attribute float aH;
uniform float uBar; uniform float uExplode;
varying float vT; varying float vLen; varying vec3 vN;
void main(){
  vec3 q = position;
  vT = q.x + 0.5;
  vLen = aH * uBar;
  q.x = vT * vLen;
  vN = normalize(normalMatrix * mat3(instanceMatrix) * normal);
  vec4 p = instanceMatrix * vec4(q, 1.0);
  p.z = p.z * mix(1.0, 0.3, uExplode) + 1.5 * uExplode * 2.1;
  gl_Position = projectionMatrix * modelViewMatrix * p;
}`,eu=`
uniform vec3 uEnergy; uniform float uGain;
varying float vT; varying float vLen; varying vec3 vN;
void main(){
  float l = 0.5 + 0.5 * abs(dot(normalize(vN), normalize(vec3(0.35, 0.6, 0.72))));
  // Calorimeter cells: the deposit is a stack of read-out cells, not one slab.
  float cell = step(0.16, fract(vT * vLen / 0.085));
  gl_FragColor = vec4(uEnergy * l, min(1.0, uGain) * mix(0.18, 1.0, cell));
  #include <colorspace_fragment>
}`;function ed(e,t,r=128){let n=[];for(let i=0;i<=r;i++){let a=i/r*Math.PI*2;n.push([Math.cos(a)*e,Math.sin(a)*e,t])}return n}function ef({input:e,rows:t,onFirstFrame:r}){let n=(0,u.useMemo)(()=>{let t,r,n,i,a;return t=e.groups.slice(0,Q.length).map((e,t)=>{let r=ee[t],n=r/Math.max(1,e.areas.length),i=er(e.id)*n;return{id:e.id,name:e.name,radius:Q[t],modules:r,lit:e.areas.slice(0,r).map((e,t)=>({index:Math.floor(i+t*n)%r,id:e.id,name:e.name}))}}),r=e.projects.map(e=>({...e,...function(e,t){let r=er(e,1)*Math.PI*2,n=.5>er(e,2)?-1:1,i=t?1.6+2.4*er(e,3):.32+1.3*er(e,3),a=t?2:Q[1+Math.floor(3*er(e,4))],o=(er(e,5)-.5)*.7,s=a<=2*i?2*i*Math.asin(a/(2*i)):2*Math.PI*i*1.1,l=[];for(let e=0;e<48;e++){let t=e/47*s,a=r+n*t/i;l.push([i*n*(Math.sin(a)-Math.sin(r)),-i*n*(Math.cos(a)-Math.cos(r)),Math.max(-.8,Math.min(.8,t*o))])}return{points:l,length:s}}(e.slug,e.featured)})),n=Math.max(1,...e.repos.map(e=>e.commits)),i=e.repos.map((t,r)=>({name:t.name,angle:(r+.5)/e.repos.length*Math.PI*2,height:.1+.62*Math.sqrt(t.commits/n),commits:t.commits})),a=er("upstream")*Math.PI*2,{rings:t,tracks:r,deposits:i,muons:e.upstream.map((t,r)=>{let n=a+r/e.upstream.length*Math.PI*2+(er(t.repo)-.5)*.25,i=Math.cos(n),o=Math.sin(n),s=(er(t.repo,1)-.5)*.5,l=[],c=Math.min(.032,(2.84-et)/Math.max(1,t.prs-1));for(let e=0;e<t.prs;e++){let t=et+e*c,r=t/2.86*s;l.push([t*i-.06*o,t*o+.06*i,r],[t*i+.06*o,t*o-.06*i,r])}return{repo:t.repo,prs:t.prs,points:[[0,0,0],[2.86*i,2.86*o,s]],hits:l}})}},[e]),i=(0,u.useMemo)(()=>n.muons.flatMap(e=>e.hits),[n]),o=(0,en.useTheme)(),l=(0,u.useRef)(null),c=(0,u.useRef)(null),d=(0,u.useRef)(null),p=(0,u.useRef)(null),h=(0,u.useRef)(null),m=(0,u.useRef)(null),v=(0,u.useRef)([]),g=(0,u.useRef)([]),x=(0,u.useRef)(null),y=(0,u.useRef)([]),b=(0,u.useRef)([]),w=(0,u.useRef)([]),S=(0,u.useRef)([]),E=(0,u.useRef)([]),A=(0,u.useRef)(null),L=(0,u.useRef)(null),z=(0,u.useRef)(new f.Vector3),_=(0,u.useRef)({...ea.hero}),U=(0,u.useRef)({...ea.hero}),R=(0,u.useRef)({x:0,y:0}),C=(0,u.useRef)(null),P=(0,u.useRef)(!1),j=(0,u.useRef)(0),I=(0,u.useRef)(null),B=(0,u.useRef)({ring:new f.Color,lit:new f.Color,track:new f.Color,track2:new f.Color,energy:new f.Color,muon:new f.Color});(0,u.useEffect)(()=>{let e=e=>{R.current.x=(e.clientX/window.innerWidth-.5)*2,R.current.y=(e.clientY/window.innerHeight-.5)*2};return window.addEventListener("pointermove",e,{passive:!0}),()=>window.removeEventListener("pointermove",e)},[]);let O=n.rings.reduce((e,r)=>e+r.modules*t,0);(0,u.useLayoutEffect)(()=>{let e=d.current;if(!e)return;let r=new Float32Array(O),i=new Float32Array(O),a=new Float32Array(O),o=new f.Object3D,s=1.7/t,l=0;n.rings.forEach((n,c)=>{let u=new Set(n.lit.map(e=>e.index)),d=2*Math.PI*n.radius/n.modules*.72;for(let f=0;f<n.modules;f++){let p=f/n.modules*Math.PI*2;for(let h=0;h<t;h++)o.position.set(Math.cos(p)*n.radius,Math.sin(p)*n.radius,(h+.5)*s-.85),o.rotation.set(0,0,p),o.scale.set(.04,d,.8*s),o.updateMatrix(),e.setMatrixAt(l,o.matrix),r[l]=c,i[l]=u.has(f)&&h===t-1?1:0,a[l]=(.618*f+.37*c)%1,l++}}),e.geometry.setAttribute("aRing",new f.InstancedBufferAttribute(r,1)),e.geometry.setAttribute("aLit",new f.InstancedBufferAttribute(i,1)),e.geometry.setAttribute("aSeed",new f.InstancedBufferAttribute(a,1)),e.instanceMatrix.needsUpdate=!0},[n,t,O]),(0,u.useLayoutEffect)(()=>{let e=h.current;if(!e)return;let t=n.deposits.length,r=new Float32Array(t),i=new f.Object3D,a=2*Math.PI*2/Math.max(1,t)*.42;n.deposits.forEach((t,n)=>{i.position.set(2.03*Math.cos(t.angle),2.03*Math.sin(t.angle),0),i.rotation.set(0,0,t.angle),i.scale.set(1,a,.16),i.updateMatrix(),e.setMatrixAt(n,i.matrix),r[n]=t.height}),e.geometry.setAttribute("aH",new f.InstancedBufferAttribute(r,1)),e.instanceMatrix.needsUpdate=!0},[n]);let T=(0,u.useMemo)(()=>({uExplode:{value:0},uSteel:{value:new f.Color},uLitCol:{value:new f.Color},uGain:{value:1},uTime:{value:0},uFocus:{value:-1},uIntro:{value:0},uDepth:{value:new f.Vector2(9,2)}}),[]),D=(0,u.useMemo)(()=>({uBar:{value:0},uExplode:{value:0},uEnergy:{value:new f.Color},uGain:{value:1}}),[]),W=(0,u.useMemo)(()=>{let e=[],t=n.tracks.find(e=>e.featured&&e.verified);t&&e.push({at:t.points[Math.floor(.72*t.points.length)],name:t.name,data:"project · public repository"});let r=n.rings[2],i=r?.lit[0];if(r&&i){let t=i.index/r.modules*Math.PI*2;e.push({at:[Math.cos(t)*r.radius,Math.sin(t)*r.radius,.85],name:i.name,data:"research area · ring 3"})}let a=n.deposits.filter(e=>e.angle>2.4&&e.angle<4.4).sort((e,t)=>t.commits-e.commits)[0];if(a){let t=2+a.height+.08;e.push({at:[Math.cos(a.angle)*t,Math.sin(a.angle)*t,0],name:a.name,data:`repository \xb7 ${a.commits} commits`})}return e},[n]),k=(0,u.useMemo)(()=>[...n.rings.map(e=>e.radius),2].map(e=>[ed(e,-.85),ed(e,.85)]),[n]);return(0,s.useFrame)(({clock:e,size:t,camera:i},a)=>{P.current||(P.current=!0,requestAnimationFrame(r));let s=e.elapsedTime;null===C.current&&(C.current=s);let u=Math.min(1,(s-C.current)/2.6);!function(e){let t=document.querySelectorAll("[data-chapter]");if(0===t.length)return Object.assign(e,ea.hero);let r=.5*window.innerHeight,n=0,i=0;for(let e=0;e<t.length;e++){let a=t[e].getBoundingClientRect();a.top<=r&&(n=e,i=a.height>0?f.MathUtils.clamp((r-a.top)/a.height,0,1):0)}let a=ea[t[n].dataset.chapter??"hero"]??ea.hero,o=t[n+1],s=o?ea[o.dataset.chapter??"hero"]??a:a,l=f.MathUtils.smoothstep(i,.6,1);for(let t of eo)e[t]=f.MathUtils.lerp(a[t],s[t],l)}(U.current);let d=Math.min(1,2.4*a),h=_.current;for(let e of eo)h[e]=f.MathUtils.lerp(h[e],U.current[e],d);let M=t.width/Math.max(1,t.height),O=f.MathUtils.clamp((1.15-M)/.5,0,1),T=Math.min(1,M/1.6),D=h.x*(1-O)*T,k=f.MathUtils.lerp(h.y,1.12,O),F=f.MathUtils.lerp(h.scale,.42*Math.min(h.scale,1),O),N=+(Math.abs(h.x)>1.2&&h.scale<.8),V=h.opacity*f.MathUtils.lerp(1,+!N,O),H=R.current;if(l.current){let e=l.current;e.position.x=f.MathUtils.lerp(e.position.x,D,d),e.position.y=f.MathUtils.lerp(e.position.y,k,d),e.scale.setScalar(F),e.rotation.x=f.MathUtils.lerp(e.rotation.x,-h.rx+.1*H.y,.08),e.rotation.y=f.MathUtils.lerp(e.rotation.y,h.ry+.16*H.x+.05*Math.sin(.22*s),.08)}j.current+=a*h.spin,c.current&&(c.current.rotation.z=j.current);let G=B.current;if(I.current!==o){let e=getComputedStyle(document.documentElement),t=t=>e.getPropertyValue(t).trim()||"#888888";G.ring.set(t("--ring")),G.lit.set(t("--ring-lit")),G.track.set(t("--track")),G.track2.set(t("--track-2")),G.energy.set(t("--energy")),G.muon.set(t("--muon")),I.current=o}let $=ei.useUIStore.getState().focus,q=$?.startsWith("ring:")?n.rings.findIndex(e=>e.id===$.slice(5)):-1,K=$?.startsWith("track:")?$.slice(6):null,X=p.current?.uniforms;X&&(X.uExplode.value=h.explode,X.uSteel.value.copy(G.ring),X.uLitCol.value.copy(G.lit),X.uGain.value=h.rings*V*(K?.4:1),X.uTime.value=s,X.uFocus.value=q,X.uIntro.value=u,X.uDepth.value.set(9,1.7*F*(1+1.5*h.explode)));let J=m.current?.uniforms;if(J){let e=f.MathUtils.smoothstep(u,.55,1);J.uBar.value=e*Math.max(.35,h.bars),J.uExplode.value=h.explode,J.uEnergy.value.copy(G.energy),J.uGain.value=Math.min(1,.35+h.bars)*V*($?.4:1)}y.current.forEach((e,t)=>{e&&(e.position.z=(Math.min(t,3)-1.5)*h.explode*2.1,e.scale.z=f.MathUtils.lerp(1,.3,h.explode))}),b.current.forEach(e=>{e&&(e.material.color.copy(G.ring),e.material.opacity=Math.min(1,.9*h.rings*V*u))}),n.tracks.forEach((e,t)=>{let r=v.current[t];if(!r)return;let n=r.material,i=1.01*e.length,a=f.MathUtils.clamp(2.4*u-.25-.03*t,0,1);a>=1&&!e.verified?(n.dashSize=.075,n.gapSize=.055,n.dashOffset=0):n.dashOffset=i*Math.pow(1-a,3),n.color.copy(e.verified?G.track:G.track2);let o=K?K===e.slug?1.6:.12:q>=0?.3:1;n.opacity=Math.min(1,(e.featured?1:.8)*h.tracks*V*o),n.linewidth=(e.featured?1.9:1.25)*(K===e.slug?1.8:1)});let Y=Math.min(1,Math.max(h.tracks,.6*h.bars))*V*($?.25:1),Z=f.MathUtils.clamp(2.4*u-.9,0,1);g.current.forEach(e=>{e&&(e.material.dashOffset=2.8886*Math.pow(1-Z,3),e.material.color.copy(G.muon),e.material.opacity=Y)}),x.current&&(x.current.material.color.copy(G.muon),x.current.material.opacity=Y*f.MathUtils.smoothstep(Z,.85,1));let Q=1-O,ee=(u>=1)*Q*f.MathUtils.clamp((h.scale-.85)/.15,0,1)*f.MathUtils.clamp((h.opacity-.8)/.2,0,1);W.forEach((e,t)=>{let r=w.current[t];r&&c.current&&(z.current.set(...e.at).applyMatrix4(c.current.matrixWorld).project(i),r.classList.toggle("event-note-left",z.current.x>.5),r.style.opacity=String(z.current.x>.05&&z.current.x<.97&&.9>Math.abs(z.current.y)?ee:0))});let et=Q*f.MathUtils.smoothstep(h.explode,.7,1);S.current.forEach((e,t)=>{e&&(e.style.opacity=String(et*(q>=0&&q!==t?.3:1)));let r=E.current[t];r&&(r.position.z=(t-1.5)*h.explode*2.1)});let er=K?n.tracks.find(e=>e.slug===K):void 0;A.current&&L.current&&(er&&(L.current.position.set(...er.points.at(-1)),A.current.textContent=er.name),A.current.parentElement.style.opacity=String(er?Q:0))}),(0,a.jsxs)("group",{ref:l,children:[n.rings.map((e,t)=>(0,a.jsx)("group",{ref:e=>{E.current[t]=e},children:(0,a.jsx)(M,{position:[3===t?2.85:e.radius+.12,0,0],zIndexRange:[4,0],style:{pointerEvents:"none"},children:(0,a.jsx)("div",{ref:e=>{S.current[t]=e},className:"event-note event-note-ring",children:(0,a.jsxs)("span",{className:"event-note-data",children:["ring ",t+1," · ",e.lit.length," areas"]})})})},e.id)),(0,a.jsxs)("group",{ref:c,children:[W.map((e,t)=>(0,a.jsx)(M,{position:e.at,zIndexRange:[4,0],style:{pointerEvents:"none"},children:(0,a.jsx)("div",{ref:e=>{w.current[t]=e},className:"event-note",children:(0,a.jsxs)("span",{children:[e.name,(0,a.jsx)("span",{className:"event-note-data",children:e.data})]})})},e.name)),(0,a.jsx)("group",{ref:L,children:(0,a.jsx)(M,{zIndexRange:[4,0],style:{pointerEvents:"none"},children:(0,a.jsx)("div",{className:"event-note",children:(0,a.jsx)("span",{ref:A,className:"event-note-data"})})})}),(0,a.jsxs)("instancedMesh",{ref:d,args:[void 0,void 0,O],frustumCulled:!1,children:[(0,a.jsx)("boxGeometry",{args:[1,1,1]}),(0,a.jsx)("shaderMaterial",{ref:p,vertexShader:es,fragmentShader:el,uniforms:T,transparent:!0,depthWrite:!1})]}),(0,a.jsxs)("instancedMesh",{ref:h,args:[void 0,void 0,n.deposits.length],frustumCulled:!1,children:[(0,a.jsx)("boxGeometry",{args:[1,1,1]}),(0,a.jsx)("shaderMaterial",{ref:m,vertexShader:ec,fragmentShader:eu,uniforms:D,transparent:!0,depthWrite:!1})]}),k.map((e,t)=>(0,a.jsx)("group",{ref:e=>{y.current[t]=e},children:e.map((e,r)=>(0,a.jsx)(J,{ref:e=>{b.current[2*t+r]=e},points:e,lineWidth:1,transparent:!0,opacity:0,depthWrite:!1},r))},t)),n.muons.map((e,t)=>(0,a.jsx)(J,{ref:e=>{g.current[t]=e},points:e.points,lineWidth:1.6,dashed:!0,dashSize:2.8886,gapSize:2.8886,transparent:!0,opacity:0,depthTest:!1,depthWrite:!1,renderOrder:2},e.repo)),i.length>0&&(0,a.jsx)(J,{ref:e=>{x.current=e},points:i,segments:!0,lineWidth:2.6,transparent:!0,opacity:0,depthTest:!1,depthWrite:!1,renderOrder:2}),n.tracks.map((e,t)=>(0,a.jsx)(J,{ref:e=>{v.current[t]=e},points:e.points,lineWidth:1.5,dashed:!0,dashSize:1.01*e.length,gapSize:1.01*e.length,transparent:!0,opacity:0,depthTest:!1,depthWrite:!1,renderOrder:2},e.slug))]})]})}function ep(){let e=(0,l.useThree)(e=>e.setFrameloop);return(0,u.useEffect)(()=>{let t=()=>e(document.hidden?"never":"always");return document.addEventListener("visibilitychange",t),()=>document.removeEventListener("visibilitychange",t)},[e]),null}e.s(["default",0,function({quality:e,input:t,onGiveUp:r,onFirstFrame:n}){let i="ultra"===e,[s,l]=(0,u.useState)(i?1.75:1.25);return(0,a.jsxs)(o.Canvas,{dpr:s,flat:!0,camera:{position:[0,0,9],fov:35},gl:{antialias:!0,alpha:!0,powerPreference:"high-performance"},style:{pointerEvents:"none"},"aria-hidden":"true",children:[(0,a.jsx)(Z,{onIncline:()=>l(Math.min(window.devicePixelRatio,i?2:1.5)),onDecline:()=>l(e=>Math.max(.75,e-.25)),onFallback:r,children:(0,a.jsx)(ef,{input:t,rows:i?5:3,onFirstFrame:n})}),(0,a.jsx)(ep,{})]})}],95799)},93361,e=>{e.n(e.i(95799))}]);