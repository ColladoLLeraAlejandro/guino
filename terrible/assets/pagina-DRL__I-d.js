const __vite__mapDeps=(i,m=__vite__mapDeps,d=(m.f||(m.f=["./escena-huerto-C13hNCoj.js","./three.core-v7f2R6Dv.js","./mundo-huerto-aYlhOFh-.js","./ajustes-Dpa-T9_g.js","./nene-CN3StbYu.js","./mundo-base-BqJuXLA7.js","./escena-huerto-arte-BW8LWNv7.js","./BufferGeometryUtils-C36cKTzR.js","./canela-g2_0S6nI.js","./escena-casa-P5VnkZuU.js","./dormido-rwcwA9p4.js","./nene-altillo-BN_2stlo.js","./casa-BP8AdqpL.js","./a-la-vista-H8ttZ_bw.js","./escena-era-DP1ptOeJ.js","./invitados-CdtMSLzM.js","./mesa-BfBztPUn.js","./escena-tejado-DL4vbsUn.js","./mundo-tejado-CivwWhUY.js","./fin-mapa-BETKQTV9.js","./huerto-CDvU28Cc.js","./era-CQwa6I0D.js","./cartulina-era-VV8MP3Wv.js","./tejado-CTraeQ8n.js"])))=>i.map(i=>d[i]);
import{A as e,C as t,D as n,E as r,M as i,O as a,S as o,T as s,_ as c,a as l,b as u,d,f,h as p,i as m,j as h,k as g,m as _,o as v,r as y,w as b,x,y as S}from"./ajustes-Dpa-T9_g.js";import{$ as C,$n as w,A as T,An as E,Ar as D,At as O,B as k,Bn as A,C as j,Cn as M,Cr as N,Ct as P,D as F,Dr as I,Dt as L,E as ee,Er as te,Et as R,F as ne,Ft as re,G as ie,Gn as z,Gt as B,H as ae,I as oe,It as se,J as ce,Jn as le,Kn as V,Kt as ue,L as de,Ln as fe,Lt as pe,M as me,Mn as he,Mt as ge,N as _e,Nt as ve,O as ye,On as be,Or as xe,Ot as Se,P as Ce,Pt as we,Qn as Te,Rn as H,Rt as Ee,S as De,Sn as Oe,Sr as ke,St as U,T as Ae,Tn as W,Tr as G,Tt as je,U as Me,V as Ne,Vt as Pe,W as Fe,Wn as Ie,X as Le,Xn as Re,Y as ze,Yn as Be,Z as Ve,Zn as He,_r as Ue,_t as We,a as Ge,at as Ke,b as qe,br as Je,bt as Ye,c as Xe,cr as Ze,ct as Qe,d as $e,dr as et,dt as tt,et as nt,fr as rt,ft as it,g as at,gr as ot,gt as st,h as K,hr as ct,ht as lt,ir as ut,it as dt,j as ft,jn as pt,jt as mt,k as ht,kn as gt,kr as _t,kt as vt,l as yt,lr as bt,lt as xt,m as St,mr as Ct,mt as wt,n as Tt,nr as Et,nt as Dt,o as Ot,or as kt,ot as At,pr as q,pt as J,q as jt,qn as Mt,r as Nt,rr as Pt,rt as Ft,s as It,st as Lt,tr as Rt,tt as zt,ur as Bt,ut as Vt,v as Ht,vr as Ut,vt as Wt,w as Gt,wn as Kt,wr as qt,wt as Jt,x as Yt,xr as Xt,xt as Zt,y as Qt,yr as $t,yt as en,z as tn,zn as nn,zt as rn}from"./three.core-v7f2R6Dv.js";import{n as an,t as on}from"./BufferGeometryUtils-C36cKTzR.js";import{a as sn,c as cn,l as ln,o as un,r as dn,s as fn,t as pn}from"./mundo-base-BqJuXLA7.js";import{a as mn,c as hn,d as gn,n as _n,s as vn,t as yn,u as bn}from"./nene-CN3StbYu.js";var xn=Object.defineProperty,Sn=(e,t)=>{let n={};for(var r in e)xn(n,r,{get:e[r],enumerable:!0});return t||xn(n,Symbol.toStringTag,{value:`Module`}),n};(function(){let e=document.createElement(`link`).relList;if(e&&e.supports&&e.supports(`modulepreload`))return;for(let e of document.querySelectorAll(`link[rel="modulepreload"]`))n(e);new MutationObserver(e=>{for(let t of e)if(t.type===`childList`)for(let e of t.addedNodes)e.tagName===`LINK`&&e.rel===`modulepreload`&&n(e)}).observe(document,{childList:!0,subtree:!0});function t(e){let t={};return e.integrity&&(t.integrity=e.integrity),e.referrerPolicy&&(t.referrerPolicy=e.referrerPolicy),t.credentials=e.crossOrigin===`use-credentials`?`include`:e.crossOrigin===`anonymous`?`omit`:`same-origin`,t}function n(e){if(e.ep)return;e.ep=!0;let n=t(e);fetch(e.href,n)}})();function Cn(){let e=null,t=!1,n=null,r=null;function i(t,a){r=e.requestAnimationFrame(i),n(t,a)}return{start:function(){t!==!0&&n!==null&&e!==null&&(r=e.requestAnimationFrame(i),t=!0)},stop:function(){e!==null&&e.cancelAnimationFrame(r),t=!1},setAnimationLoop:function(e){n=e},setContext:function(t){e=t}}}function wn(e){let t=new WeakMap;function n(t,n){let r=t.array,i=t.usage,a=r.byteLength,o=e.createBuffer();e.bindBuffer(n,o),e.bufferData(n,r,i),t.onUploadCallback();let s;if(r instanceof Float32Array)s=e.FLOAT;else if(typeof Float16Array<`u`&&r instanceof Float16Array)s=e.HALF_FLOAT;else if(r instanceof Uint16Array)s=t.isFloat16BufferAttribute?e.HALF_FLOAT:e.UNSIGNED_SHORT;else if(r instanceof Int16Array)s=e.SHORT;else if(r instanceof Uint32Array)s=e.UNSIGNED_INT;else if(r instanceof Int32Array)s=e.INT;else if(r instanceof Int8Array)s=e.BYTE;else if(r instanceof Uint8Array)s=e.UNSIGNED_BYTE;else if(r instanceof Uint8ClampedArray)s=e.UNSIGNED_BYTE;else throw Error(`THREE.WebGLAttributes: Unsupported buffer data format: `+r);return{buffer:o,type:s,bytesPerElement:r.BYTES_PER_ELEMENT,version:t.version,size:a}}function r(t,n,r){let i=n.array,a=n.updateRanges;if(e.bindBuffer(r,t),a.length===0)e.bufferSubData(r,0,i);else{a.sort((e,t)=>e.start-t.start);let t=0;for(let e=1;e<a.length;e++){let n=a[t],r=a[e];r.start<=n.start+n.count+1?n.count=Math.max(n.count,r.start+r.count-n.start):(++t,a[t]=r)}a.length=t+1;for(let t=0,n=a.length;t<n;t++){let n=a[t];e.bufferSubData(r,n.start*i.BYTES_PER_ELEMENT,i,n.start,n.count)}n.clearUpdateRanges()}n.onUploadCallback()}function i(e){return e.isInterleavedBufferAttribute&&(e=e.data),t.get(e)}function a(n){n.isInterleavedBufferAttribute&&(n=n.data);let r=t.get(n);r&&(e.deleteBuffer(r.buffer),t.delete(n))}function o(e,i){if(e.isInterleavedBufferAttribute&&(e=e.data),e.isGLBufferAttribute){let n=t.get(e);(!n||n.version<e.version)&&t.set(e,{buffer:e.buffer,type:e.type,bytesPerElement:e.elementSize,version:e.version});return}let a=t.get(e);if(a===void 0)t.set(e,n(e,i));else if(a.version<e.version){if(a.size!==e.array.byteLength)throw Error(`THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.`);r(a.buffer,e,i),a.version=e.version}}return{get:i,remove:a,update:o}}var Y={alphahash_fragment:`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,alphahash_pars_fragment:`#ifdef USE_ALPHAHASH
	const float ALPHA_HASH_SCALE = 0.05;
	float hash2D( vec2 value ) {
		return fract( 1.0e4 * sin( 17.0 * value.x + 0.1 * value.y ) * ( 0.1 + abs( sin( 13.0 * value.y + value.x ) ) ) );
	}
	float hash3D( vec3 value ) {
		return hash2D( vec2( hash2D( value.xy ), value.z ) );
	}
	float getAlphaHashThreshold( vec3 position ) {
		float maxDeriv = max(
			length( dFdx( position.xyz ) ),
			length( dFdy( position.xyz ) )
		);
		float pixScale = 1.0 / ( ALPHA_HASH_SCALE * maxDeriv );
		vec2 pixScales = vec2(
			exp2( floor( log2( pixScale ) ) ),
			exp2( ceil( log2( pixScale ) ) )
		);
		vec2 alpha = vec2(
			hash3D( floor( pixScales.x * position.xyz ) ),
			hash3D( floor( pixScales.y * position.xyz ) )
		);
		float lerpFactor = fract( log2( pixScale ) );
		float x = ( 1.0 - lerpFactor ) * alpha.x + lerpFactor * alpha.y;
		float a = min( lerpFactor, 1.0 - lerpFactor );
		vec3 cases = vec3(
			x * x / ( 2.0 * a * ( 1.0 - a ) ),
			( x - 0.5 * a ) / ( 1.0 - a ),
			1.0 - ( ( 1.0 - x ) * ( 1.0 - x ) / ( 2.0 * a * ( 1.0 - a ) ) )
		);
		float threshold = ( x < ( 1.0 - a ) )
			? ( ( x < a ) ? cases.x : cases.y )
			: cases.z;
		return clamp( threshold , 1.0e-6, 1.0 );
	}
#endif`,alphamap_fragment:`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,alphamap_pars_fragment:`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,alphatest_fragment:`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,alphatest_pars_fragment:`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,aomap_fragment:`#ifdef USE_AOMAP
	float ambientOcclusion = ( texture2D( aoMap, vAoMapUv ).r - 1.0 ) * aoMapIntensity + 1.0;
	reflectedLight.indirectDiffuse *= ambientOcclusion;
	#if defined( USE_CLEARCOAT ) 
		clearcoatSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_SHEEN ) 
		sheenSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD )
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		reflectedLight.indirectSpecular *= computeSpecularOcclusion( dotNV, ambientOcclusion, material.roughness );
	#endif
#endif`,aomap_pars_fragment:`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,batching_pars_vertex:`#ifdef USE_BATCHING
	#if ! defined( GL_ANGLE_multi_draw )
	#define gl_DrawID _gl_DrawID
	uniform int _gl_DrawID;
	#endif
	uniform highp sampler2D batchingTexture;
	uniform highp usampler2D batchingIdTexture;
	mat4 getBatchingMatrix( const in float i ) {
		int size = textureSize( batchingTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( batchingTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( batchingTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( batchingTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( batchingTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
	float getIndirectIndex( const in int i ) {
		int size = textureSize( batchingIdTexture, 0 ).x;
		int x = i % size;
		int y = i / size;
		return float( texelFetch( batchingIdTexture, ivec2( x, y ), 0 ).r );
	}
#endif
#ifdef USE_BATCHING_COLOR
	uniform sampler2D batchingColorTexture;
	vec4 getBatchingColor( const in float i ) {
		int size = textureSize( batchingColorTexture, 0 ).x;
		int j = int( i );
		int x = j % size;
		int y = j / size;
		return texelFetch( batchingColorTexture, ivec2( x, y ), 0 );
	}
#endif`,batching_vertex:`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,begin_vertex:`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,beginnormal_vertex:`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,bsdfs:`float G_BlinnPhong_Implicit( ) {
	return 0.25;
}
float D_BlinnPhong( const in float shininess, const in float dotNH ) {
	return RECIPROCAL_PI * ( shininess * 0.5 + 1.0 ) * pow( dotNH, shininess );
}
vec3 BRDF_BlinnPhong( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 specularColor, const in float shininess ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( specularColor, 1.0, dotVH );
	float G = G_BlinnPhong_Implicit( );
	float D = D_BlinnPhong( shininess, dotNH );
	return F * ( G * D );
} // validated`,iridescence_fragment:`#ifdef USE_IRIDESCENCE
	const mat3 XYZ_TO_REC709 = mat3(
		 3.2404542, -0.9692660,  0.0556434,
		-1.5371385,  1.8760108, -0.2040259,
		-0.4985314,  0.0415560,  1.0572252
	);
	vec3 Fresnel0ToIor( vec3 fresnel0 ) {
		vec3 sqrtF0 = sqrt( fresnel0 );
		return ( vec3( 1.0 ) + sqrtF0 ) / ( vec3( 1.0 ) - sqrtF0 );
	}
	vec3 IorToFresnel0( vec3 transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - vec3( incidentIor ) ) / ( transmittedIor + vec3( incidentIor ) ) );
	}
	float IorToFresnel0( float transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - incidentIor ) / ( transmittedIor + incidentIor ));
	}
	vec3 evalSensitivity( float OPD, vec3 shift ) {
		float phase = 2.0 * PI * OPD * 1.0e-9;
		vec3 val = vec3( 5.4856e-13, 4.4201e-13, 5.2481e-13 );
		vec3 pos = vec3( 1.6810e+06, 1.7953e+06, 2.2084e+06 );
		vec3 var = vec3( 4.3278e+09, 9.3046e+09, 6.6121e+09 );
		vec3 xyz = val * sqrt( 2.0 * PI * var ) * cos( pos * phase + shift ) * exp( - pow2( phase ) * var );
		xyz.x += 9.7470e-14 * sqrt( 2.0 * PI * 4.5282e+09 ) * cos( 2.2399e+06 * phase + shift[ 0 ] ) * exp( - 4.5282e+09 * pow2( phase ) );
		xyz /= 1.0685e-7;
		vec3 rgb = XYZ_TO_REC709 * xyz;
		return rgb;
	}
	vec3 evalIridescence( float outsideIOR, float eta2, float cosTheta1, float thinFilmThickness, vec3 baseF0 ) {
		vec3 I;
		float iridescenceIOR = mix( outsideIOR, eta2, smoothstep( 0.0, 0.03, thinFilmThickness ) );
		float sinTheta2Sq = pow2( outsideIOR / iridescenceIOR ) * ( 1.0 - pow2( cosTheta1 ) );
		float cosTheta2Sq = 1.0 - sinTheta2Sq;
		if ( cosTheta2Sq < 0.0 ) {
			return vec3( 1.0 );
		}
		float cosTheta2 = sqrt( cosTheta2Sq );
		float R0 = IorToFresnel0( iridescenceIOR, outsideIOR );
		float R12 = F_Schlick( R0, 1.0, cosTheta1 );
		float T121 = 1.0 - R12;
		float phi12 = 0.0;
		if ( iridescenceIOR < outsideIOR ) phi12 = PI;
		float phi21 = PI - phi12;
		vec3 baseIOR = Fresnel0ToIor( clamp( baseF0, 0.0, 0.9999 ) );		vec3 R1 = IorToFresnel0( baseIOR, iridescenceIOR );
		vec3 R23 = F_Schlick( R1, 1.0, cosTheta2 );
		vec3 phi23 = vec3( 0.0 );
		if ( baseIOR[ 0 ] < iridescenceIOR ) phi23[ 0 ] = PI;
		if ( baseIOR[ 1 ] < iridescenceIOR ) phi23[ 1 ] = PI;
		if ( baseIOR[ 2 ] < iridescenceIOR ) phi23[ 2 ] = PI;
		float OPD = 2.0 * iridescenceIOR * thinFilmThickness * cosTheta2;
		vec3 phi = vec3( phi21 ) + phi23;
		vec3 R123 = clamp( R12 * R23, 1e-5, 0.9999 );
		vec3 r123 = sqrt( R123 );
		vec3 Rs = pow2( T121 ) * R23 / ( vec3( 1.0 ) - R123 );
		vec3 C0 = R12 + Rs;
		I = C0;
		vec3 Cm = Rs - T121;
		for ( int m = 1; m <= 2; ++ m ) {
			Cm *= r123;
			vec3 Sm = 2.0 * evalSensitivity( float( m ) * OPD, float( m ) * phi );
			I += Cm * Sm;
		}
		return max( I, vec3( 0.0 ) );
	}
#endif`,bumpmap_pars_fragment:`#ifdef USE_BUMPMAP
	uniform sampler2D bumpMap;
	uniform float bumpScale;
	vec2 dHdxy_fwd() {
		vec2 dSTdx = dFdx( vBumpMapUv );
		vec2 dSTdy = dFdy( vBumpMapUv );
		float Hll = bumpScale * texture2D( bumpMap, vBumpMapUv ).x;
		float dBx = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdx ).x - Hll;
		float dBy = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdy ).x - Hll;
		return vec2( dBx, dBy );
	}
	vec3 perturbNormalArb( vec3 surf_pos, vec3 surf_norm, vec2 dHdxy, float faceDirection ) {
		vec3 vSigmaX = normalize( dFdx( surf_pos.xyz ) );
		vec3 vSigmaY = normalize( dFdy( surf_pos.xyz ) );
		vec3 vN = surf_norm;
		vec3 R1 = cross( vSigmaY, vN );
		vec3 R2 = cross( vN, vSigmaX );
		float fDet = dot( vSigmaX, R1 ) * faceDirection;
		vec3 vGrad = sign( fDet ) * ( dHdxy.x * R1 + dHdxy.y * R2 );
		return normalize( abs( fDet ) * surf_norm - vGrad );
	}
#endif`,clipping_planes_fragment:`#if NUM_CLIPPING_PLANES > 0
	vec4 plane;
	#ifdef ALPHA_TO_COVERAGE
		float distanceToPlane, distanceGradient;
		float clipOpacity = 1.0;
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
			distanceGradient = fwidth( distanceToPlane ) / 2.0;
			clipOpacity *= smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			if ( clipOpacity == 0.0 ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			float unionClipOpacity = 1.0;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
				distanceGradient = fwidth( distanceToPlane ) / 2.0;
				unionClipOpacity *= 1.0 - smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			}
			#pragma unroll_loop_end
			clipOpacity *= 1.0 - unionClipOpacity;
		#endif
		diffuseColor.a *= clipOpacity;
		if ( diffuseColor.a == 0.0 ) discard;
	#else
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			if ( dot( vClipPosition, plane.xyz ) > plane.w ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			bool clipped = true;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				clipped = ( dot( vClipPosition, plane.xyz ) > plane.w ) && clipped;
			}
			#pragma unroll_loop_end
			if ( clipped ) discard;
		#endif
	#endif
#endif`,clipping_planes_pars_fragment:`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,clipping_planes_pars_vertex:`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,clipping_planes_vertex:`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,color_fragment:`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,color_pars_fragment:`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,color_pars_vertex:`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,color_vertex:`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	vColor = vec4( 1.0 );
#endif
#ifdef USE_COLOR_ALPHA
	vColor *= color;
#elif defined( USE_COLOR )
	vColor.rgb *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.rgb *= instanceColor.rgb;
#endif
#ifdef USE_BATCHING_COLOR
	vColor *= getBatchingColor( getIndirectIndex( gl_DrawID ) );
#endif`,common:`#define PI 3.141592653589793
#define PI2 6.283185307179586
#define PI_HALF 1.5707963267948966
#define RECIPROCAL_PI 0.3183098861837907
#define RECIPROCAL_PI2 0.15915494309189535
#define EPSILON 1e-6
#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
#define whiteComplement( a ) ( 1.0 - saturate( a ) )
float pow2( const in float x ) { return x*x; }
vec3 pow2( const in vec3 x ) { return x*x; }
float pow3( const in float x ) { return x*x*x; }
float pow4( const in float x ) { float x2 = x*x; return x2*x2; }
float max3( const in vec3 v ) { return max( max( v.x, v.y ), v.z ); }
float average( const in vec3 v ) { return dot( v, vec3( 0.3333333 ) ); }
highp float rand( const in vec2 uv ) {
	const highp float a = 12.9898, b = 78.233, c = 43758.5453;
	highp float dt = dot( uv.xy, vec2( a,b ) ), sn = mod( dt, PI );
	return fract( sin( sn ) * c );
}
#ifdef HIGH_PRECISION
	float precisionSafeLength( vec3 v ) { return length( v ); }
#else
	float precisionSafeLength( vec3 v ) {
		float maxComponent = max3( abs( v ) );
		return length( v / maxComponent ) * maxComponent;
	}
#endif
struct IncidentLight {
	vec3 color;
	vec3 direction;
	bool visible;
};
struct ReflectedLight {
	vec3 directDiffuse;
	vec3 directSpecular;
	vec3 indirectDiffuse;
	vec3 indirectSpecular;
};
#ifdef USE_ALPHAHASH
	varying vec3 vPosition;
#endif
vec3 transformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );
}
#define inverseTransformDirection transformDirectionByInverseViewMatrix
vec3 transformNormalByInverseViewMatrix( in vec3 normal, in mat4 viewMatrix ) {
	return normalize( ( vec4( normal, 0.0 ) * viewMatrix ).xyz );
}
vec3 transformDirectionByInverseViewMatrix( in vec3 dir, in mat4 viewMatrix ) {
	return normalize( ( vec4( dir, 0.0 ) * viewMatrix ).xyz );
}
bool isPerspectiveMatrix( mat4 m ) {
	return m[ 2 ][ 3 ] == - 1.0;
}
vec2 equirectUv( in vec3 dir ) {
	float u = atan( dir.z, dir.x ) * RECIPROCAL_PI2 + 0.5;
	float v = asin( clamp( dir.y, - 1.0, 1.0 ) ) * RECIPROCAL_PI + 0.5;
	return vec2( u, v );
}
vec3 BRDF_Lambert( const in vec3 diffuseColor ) {
	return RECIPROCAL_PI * diffuseColor;
}
vec3 F_Schlick( const in vec3 f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
}
float F_Schlick( const in float f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
} // validated`,defaultnormal_vertex:`vec3 transformedNormal = objectNormal;
#ifdef USE_TANGENT
	vec3 transformedTangent = objectTangent;
#endif
#ifdef USE_BATCHING
	mat3 bm = mat3( batchingMatrix );
	transformedNormal /= vec3( dot( bm[ 0 ], bm[ 0 ] ), dot( bm[ 1 ], bm[ 1 ] ), dot( bm[ 2 ], bm[ 2 ] ) );
	transformedNormal = bm * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = bm * transformedTangent;
	#endif
#endif
#ifdef USE_INSTANCING
	mat3 im = mat3( instanceMatrix );
	transformedNormal /= vec3( dot( im[ 0 ], im[ 0 ] ), dot( im[ 1 ], im[ 1 ] ), dot( im[ 2 ], im[ 2 ] ) );
	transformedNormal = im * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = im * transformedTangent;
	#endif
#endif
transformedNormal = normalMatrix * transformedNormal;
#ifdef FLIP_SIDED
	transformedNormal = - transformedNormal;
#endif
#ifdef USE_TANGENT
	transformedTangent = ( modelViewMatrix * vec4( transformedTangent, 0.0 ) ).xyz;
#endif`,displacementmap_pars_vertex:`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,displacementmap_vertex:`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,emissivemap_fragment:`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,emissivemap_pars_fragment:`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,colorspace_fragment:`gl_FragColor = linearToOutputTexel( gl_FragColor );`,colorspace_pars_fragment:`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,envmap_fragment:`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vec3 cameraToFrag;
		if ( isOrthographic ) {
			cameraToFrag = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToFrag = normalize( vWorldPosition - cameraPosition );
		}
		vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vec3 reflectVec = reflect( cameraToFrag, worldNormal );
		#else
			vec3 reflectVec = refract( cameraToFrag, worldNormal, refractionRatio );
		#endif
	#else
		vec3 reflectVec = vReflect;
	#endif
	#ifdef ENVMAP_TYPE_CUBE
		vec4 envColor = textureCube( envMap, envMapRotation * reflectVec );
		#ifdef ENVMAP_BLENDING_MULTIPLY
			outgoingLight = mix( outgoingLight, outgoingLight * envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_MIX )
			outgoingLight = mix( outgoingLight, envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_ADD )
			outgoingLight += envColor.xyz * specularStrength * reflectivity;
		#endif
	#endif
#endif`,envmap_common_pars_fragment:`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,envmap_pars_fragment:`#ifdef USE_ENVMAP
	uniform float reflectivity;
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		varying vec3 vWorldPosition;
		uniform float refractionRatio;
	#else
		varying vec3 vReflect;
	#endif
#endif`,envmap_pars_vertex:`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,envmap_physical_pars_fragment:`#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_PMREM
			vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
			vec4 envMapColor = textureLod( envMap, envMapRotation * worldNormal, ENVMAP_MAX_LOD );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_PMREM
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, pow4( roughness ) ) );
			reflectVec = transformDirectionByInverseViewMatrix( reflectVec, viewMatrix );
			vec4 envMapColor = textureLod( envMap, envMapRotation * reflectVec, roughnessToMip( roughness ) );
			return envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	#ifdef USE_RETROREFLECTION
		vec3 getIBLRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
			#ifdef ENVMAP_TYPE_PMREM
				vec3 retroVec = normalize( mix( viewDir, normal, pow4( roughness ) ) );
				retroVec = transformDirectionByInverseViewMatrix( retroVec, viewMatrix );
				vec4 envMapColor = textureLod( envMap, envMapRotation * retroVec, roughnessToMip( roughness ) );
				return envMapColor.rgb * envMapIntensity;
			#else
				return vec3( 0.0 );
			#endif
		}
	#endif
	#ifdef USE_ANISOTROPY
		vec3 getIBLAnisotropyRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
			#ifdef ENVMAP_TYPE_PMREM
				vec3 bentNormal = cross( bitangent, viewDir );
				bentNormal = normalize( cross( bentNormal, bitangent ) );
				bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
				return getIBLRadiance( viewDir, bentNormal, roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
		#ifdef USE_RETROREFLECTION
			vec3 getIBLAnisotropyRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
				#ifdef ENVMAP_TYPE_PMREM
					vec3 bentNormal = cross( bitangent, viewDir );
					bentNormal = normalize( cross( bentNormal, bitangent ) );
					bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
					return getIBLRetroRadiance( viewDir, bentNormal, roughness );
				#else
					return vec3( 0.0 );
				#endif
			}
		#endif
	#endif
#endif`,envmap_vertex:`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vWorldPosition = worldPosition.xyz;
	#else
		vec3 cameraToVertex;
		if ( isOrthographic ) {
			cameraToVertex = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToVertex = normalize( worldPosition.xyz - cameraPosition );
		}
		vec3 worldNormal = transformNormalByInverseViewMatrix( transformedNormal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vReflect = reflect( cameraToVertex, worldNormal );
		#else
			vReflect = refract( cameraToVertex, worldNormal, refractionRatio );
		#endif
	#endif
#endif`,fog_vertex:`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,fog_pars_vertex:`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,fog_fragment:`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,fog_pars_fragment:`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,gradientmap_pars_fragment:`#ifdef USE_GRADIENTMAP
	uniform sampler2D gradientMap;
#endif
vec3 getGradientIrradiance( vec3 normal, vec3 lightDirection ) {
	float dotNL = dot( normal, lightDirection );
	vec2 coord = vec2( dotNL * 0.5 + 0.5, 0.0 );
	#ifdef USE_GRADIENTMAP
		return vec3( texture2D( gradientMap, coord ).r );
	#else
		vec2 fw = fwidth( coord ) * 0.5;
		return mix( vec3( 0.7 ), vec3( 1.0 ), smoothstep( 0.7 - fw.x, 0.7 + fw.x, coord.x ) );
	#endif
}`,lightmap_pars_fragment:`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,lights_lambert_fragment:`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,lights_lambert_pars_fragment:`varying vec3 vViewPosition;
struct LambertMaterial {
	vec3 diffuseColor;
	float specularStrength;
};
void RE_Direct_Lambert( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Lambert( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Lambert
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,lights_pars_begin:`uniform bool receiveShadow;
uniform vec3 ambientLightColor;
#if defined( USE_LIGHT_PROBES )
	uniform vec3 lightProbe[ 9 ];
#endif
vec3 shGetIrradianceAt( in vec3 normal, in vec3 shCoefficients[ 9 ] ) {
	float x = normal.x, y = normal.y, z = normal.z;
	vec3 result = shCoefficients[ 0 ] * 0.886227;
	result += shCoefficients[ 1 ] * 2.0 * 0.511664 * y;
	result += shCoefficients[ 2 ] * 2.0 * 0.511664 * z;
	result += shCoefficients[ 3 ] * 2.0 * 0.511664 * x;
	result += shCoefficients[ 4 ] * 2.0 * 0.429043 * x * y;
	result += shCoefficients[ 5 ] * 2.0 * 0.429043 * y * z;
	result += shCoefficients[ 6 ] * ( 0.743125 * z * z - 0.247708 );
	result += shCoefficients[ 7 ] * 2.0 * 0.429043 * x * z;
	result += shCoefficients[ 8 ] * 0.429043 * ( x * x - y * y );
	return result;
}
vec3 getLightProbeIrradiance( const in vec3 lightProbe[ 9 ], const in vec3 normal ) {
	vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
	vec3 irradiance = shGetIrradianceAt( worldNormal, lightProbe );
	return irradiance;
}
vec3 getAmbientLightIrradiance( const in vec3 ambientLightColor ) {
	vec3 irradiance = ambientLightColor;
	return irradiance;
}
float getDistanceAttenuation( const in float lightDistance, const in float cutoffDistance, const in float decayExponent ) {
	float distanceFalloff = 1.0 / max( pow( lightDistance, decayExponent ), 0.01 );
	if ( cutoffDistance > 0.0 ) {
		distanceFalloff *= pow2( saturate( 1.0 - pow4( lightDistance / cutoffDistance ) ) );
	}
	return distanceFalloff;
}
float getSpotAttenuation( const in float coneCosine, const in float penumbraCosine, const in float angleCosine ) {
	return smoothstep( coneCosine, penumbraCosine, angleCosine );
}
#if NUM_SUN_LIGHTS > 0
	struct SunLight {
		vec3 direction;
		vec3 color;
	};
	uniform SunLight sunLights[ NUM_SUN_LIGHTS ];
	void getSunLightInfo( const in SunLight sunLight, out IncidentLight light ) {
		light.color = sunLight.color;
		light.direction = sunLight.direction;
		light.visible = true;
	}
#endif
#if NUM_DIR_LIGHTS > 0
	struct DirectionalLight {
		vec3 direction;
		vec3 color;
	};
	uniform DirectionalLight directionalLights[ NUM_DIR_LIGHTS ];
	void getDirectionalLightInfo( const in DirectionalLight directionalLight, out IncidentLight light ) {
		light.color = directionalLight.color;
		light.direction = directionalLight.direction;
		light.visible = true;
	}
#endif
#if NUM_POINT_LIGHTS > 0
	struct PointLight {
		vec3 position;
		vec3 color;
		float distance;
		float decay;
	};
	uniform PointLight pointLights[ NUM_POINT_LIGHTS ];
	void getPointLightInfo( const in PointLight pointLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = pointLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float lightDistance = length( lVector );
		light.color = pointLight.color;
		light.color *= getDistanceAttenuation( lightDistance, pointLight.distance, pointLight.decay );
		light.visible = ( light.color != vec3( 0.0 ) );
	}
#endif
#if NUM_SPOT_LIGHTS > 0
	struct SpotLight {
		vec3 position;
		vec3 direction;
		vec3 color;
		float distance;
		float decay;
		float coneCos;
		float penumbraCos;
	};
	uniform SpotLight spotLights[ NUM_SPOT_LIGHTS ];
	void getSpotLightInfo( const in SpotLight spotLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = spotLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float angleCos = dot( light.direction, spotLight.direction );
		float spotAttenuation = getSpotAttenuation( spotLight.coneCos, spotLight.penumbraCos, angleCos );
		if ( spotAttenuation > 0.0 ) {
			float lightDistance = length( lVector );
			light.color = spotLight.color * spotAttenuation;
			light.color *= getDistanceAttenuation( lightDistance, spotLight.distance, spotLight.decay );
			light.visible = ( light.color != vec3( 0.0 ) );
		} else {
			light.color = vec3( 0.0 );
			light.visible = false;
		}
	}
#endif
#if NUM_RECT_AREA_LIGHTS > 0
	struct RectAreaLight {
		vec3 color;
		vec3 position;
		vec3 halfWidth;
		vec3 halfHeight;
	};
	uniform sampler2D ltc_1;	uniform sampler2D ltc_2;
	uniform RectAreaLight rectAreaLights[ NUM_RECT_AREA_LIGHTS ];
#endif
#if NUM_HEMI_LIGHTS > 0
	struct HemisphereLight {
		vec3 direction;
		vec3 skyColor;
		vec3 groundColor;
	};
	uniform HemisphereLight hemisphereLights[ NUM_HEMI_LIGHTS ];
	vec3 getHemisphereLightIrradiance( const in HemisphereLight hemiLight, const in vec3 normal ) {
		float dotNL = dot( normal, hemiLight.direction );
		float hemiDiffuseWeight = 0.5 * dotNL + 0.5;
		vec3 irradiance = mix( hemiLight.groundColor, hemiLight.skyColor, hemiDiffuseWeight );
		return irradiance;
	}
#endif
#include <lightprobes_pars_fragment>`,lights_toon_fragment:`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,lights_toon_pars_fragment:`varying vec3 vViewPosition;
struct ToonMaterial {
	vec3 diffuseColor;
};
void RE_Direct_Toon( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 irradiance = getGradientIrradiance( geometryNormal, directLight.direction ) * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Toon( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Toon
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,lights_phong_fragment:`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,lights_phong_pars_fragment:`varying vec3 vViewPosition;
struct BlinnPhongMaterial {
	vec3 diffuseColor;
	vec3 specularColor;
	float specularShininess;
	float specularStrength;
};
void RE_Direct_BlinnPhong( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
	reflectedLight.directSpecular += irradiance * BRDF_BlinnPhong( directLight.direction, geometryViewDir, geometryNormal, material.specularColor, material.specularShininess ) * material.specularStrength;
}
void RE_IndirectDiffuse_BlinnPhong( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_BlinnPhong
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,lights_physical_fragment:`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.diffuseContribution = diffuseColor.rgb * ( 1.0 - metalnessFactor );
material.metalness = metalnessFactor;
vec3 dxy = max( abs( dFdx( nonPerturbedNormal ) ), abs( dFdy( nonPerturbedNormal ) ) );
float geometryRoughness = max( max( dxy.x, dxy.y ), dxy.z );
material.roughness = max( roughnessFactor, 0.045 );
material.roughness += geometryRoughness;
material.roughness = min( material.roughness, 1.0 );
#ifdef USE_DIFFUSE_ROUGHNESS
	float diffuseRoughnessFactor = diffuseRoughness;
	#ifdef USE_DIFFUSE_ROUGHNESSMAP
		diffuseRoughnessFactor *= texture2D( diffuseRoughnessMap, vDiffuseRoughnessMapUv ).r;
	#endif
	material.diffuseRoughness = saturate( diffuseRoughnessFactor );
#endif
#ifdef IOR
	material.ior = ior;
	#ifdef USE_SPECULAR
		float specularIntensityFactor = specularIntensity;
		vec3 specularColorFactor = specularColor;
		#ifdef USE_SPECULAR_COLORMAP
			specularColorFactor *= texture2D( specularColorMap, vSpecularColorMapUv ).rgb;
		#endif
		#ifdef USE_SPECULAR_INTENSITYMAP
			specularIntensityFactor *= texture2D( specularIntensityMap, vSpecularIntensityMapUv ).a;
		#endif
		material.specularF90 = mix( specularIntensityFactor, 1.0, metalnessFactor );
	#else
		float specularIntensityFactor = 1.0;
		vec3 specularColorFactor = vec3( 1.0 );
		material.specularF90 = 1.0;
	#endif
	material.specularColor = min( pow2( ( material.ior - 1.0 ) / ( material.ior + 1.0 ) ) * specularColorFactor, vec3( 1.0 ) ) * specularIntensityFactor;
	material.specularColorBlended = mix( material.specularColor, diffuseColor.rgb, metalnessFactor );
#else
	material.specularColor = vec3( 0.04 );
	material.specularColorBlended = mix( material.specularColor, diffuseColor.rgb, metalnessFactor );
	material.specularF90 = 1.0;
#endif
#ifdef USE_CLEARCOAT
	material.clearcoat = clearcoat;
	material.clearcoatRoughness = clearcoatRoughness;
	material.clearcoatF0 = vec3( 0.04 );
	material.clearcoatF90 = 1.0;
	#ifdef USE_CLEARCOATMAP
		material.clearcoat *= texture2D( clearcoatMap, vClearcoatMapUv ).x;
	#endif
	#ifdef USE_CLEARCOAT_ROUGHNESSMAP
		material.clearcoatRoughness *= texture2D( clearcoatRoughnessMap, vClearcoatRoughnessMapUv ).y;
	#endif
	material.clearcoat = saturate( material.clearcoat );	material.clearcoatRoughness = max( material.clearcoatRoughness, 0.045 );
	material.clearcoatRoughness += geometryRoughness;
	material.clearcoatRoughness = min( material.clearcoatRoughness, 1.0 );
#endif
#ifdef USE_DISPERSION
	material.dispersion = dispersion;
#endif
#ifdef USE_RETROREFLECTION
	material.retroreflectivity = retroreflectivity;
#endif
#ifdef USE_IRIDESCENCE
	material.iridescence = iridescence;
	material.iridescenceIOR = iridescenceIOR;
	#ifdef USE_IRIDESCENCEMAP
		material.iridescence *= texture2D( iridescenceMap, vIridescenceMapUv ).r;
	#endif
	#ifdef USE_IRIDESCENCE_THICKNESSMAP
		material.iridescenceThickness = (iridescenceThicknessMaximum - iridescenceThicknessMinimum) * texture2D( iridescenceThicknessMap, vIridescenceThicknessMapUv ).g + iridescenceThicknessMinimum;
	#else
		material.iridescenceThickness = iridescenceThicknessMaximum;
	#endif
#endif
#ifdef USE_SHEEN
	material.sheenColor = sheenColor;
	#ifdef USE_SHEEN_COLORMAP
		material.sheenColor *= texture2D( sheenColorMap, vSheenColorMapUv ).rgb;
	#endif
	material.sheenRoughness = clamp( sheenRoughness, 0.0001, 1.0 );
	#ifdef USE_SHEEN_ROUGHNESSMAP
		material.sheenRoughness *= texture2D( sheenRoughnessMap, vSheenRoughnessMapUv ).a;
	#endif
#endif
#ifdef USE_ANISOTROPY
	#ifdef USE_ANISOTROPYMAP
		mat2 anisotropyMat = mat2( anisotropyVector.x, anisotropyVector.y, - anisotropyVector.y, anisotropyVector.x );
		vec3 anisotropyPolar = texture2D( anisotropyMap, vAnisotropyMapUv ).rgb;
		vec2 anisotropyV = anisotropyMat * normalize( 2.0 * anisotropyPolar.rg - vec2( 1.0 ) ) * anisotropyPolar.b;
	#else
		vec2 anisotropyV = anisotropyVector;
	#endif
	material.anisotropy = length( anisotropyV );
	if( material.anisotropy == 0.0 ) {
		anisotropyV = vec2( 1.0, 0.0 );
	} else {
		anisotropyV /= material.anisotropy;
		material.anisotropy = saturate( material.anisotropy );
	}
	material.alphaT = mix( pow2( material.roughness ), 1.0, pow2( material.anisotropy ) );
	material.anisotropyT = tbn[ 0 ] * anisotropyV.x + tbn[ 1 ] * anisotropyV.y;
	material.anisotropyB = tbn[ 1 ] * anisotropyV.x - tbn[ 0 ] * anisotropyV.y;
#endif`,lights_physical_pars_fragment:`uniform sampler2D dfgLUT;
struct PhysicalMaterial {
	vec3 diffuseColor;
	vec3 diffuseContribution;
	vec3 specularColor;
	vec3 specularColorBlended;
	float roughness;
	float metalness;
	float specularF90;
	float dispersion;
	vec2 dfg;
	vec3 multiScatteringCompensation;
	#ifdef USE_DIFFUSE_ROUGHNESS
		float diffuseRoughness;
	#endif
	#ifdef USE_RETROREFLECTION
		float retroreflectivity;
	#endif
	#ifdef USE_CLEARCOAT
		float clearcoat;
		float clearcoatRoughness;
		vec3 clearcoatF0;
		float clearcoatF90;
	#endif
	#ifdef USE_IRIDESCENCE
		float iridescence;
		float iridescenceIOR;
		float iridescenceThickness;
		vec3 iridescenceFresnel;
		vec3 iridescenceF0Dielectric;
		vec3 iridescenceF0Metallic;
	#endif
	#ifdef USE_SHEEN
		vec3 sheenColor;
		float sheenRoughness;
	#endif
	#ifdef IOR
		float ior;
	#endif
	#ifdef USE_TRANSMISSION
		float transmission;
		float transmissionAlpha;
		float thickness;
		float attenuationDistance;
		vec3 attenuationColor;
	#endif
	#ifdef USE_ANISOTROPY
		float anisotropy;
		float alphaT;
		vec3 anisotropyT;
		vec3 anisotropyB;
	#endif
};
vec3 clearcoatSpecularDirect = vec3( 0.0 );
vec3 clearcoatSpecularIndirect = vec3( 0.0 );
vec3 sheenSpecularDirect = vec3( 0.0 );
vec3 sheenSpecularIndirect = vec3(0.0 );
vec3 Schlick_to_F0( const in vec3 f, const in float f90, const in float dotVH ) {
    float x = clamp( 1.0 - dotVH, 0.0, 1.0 );
    float x2 = x * x;
    float x5 = clamp( x * x2 * x2, 0.0, 0.9999 );
    return ( f - vec3( f90 ) * x5 ) / ( 1.0 - x5 );
}
#ifdef USE_DIFFUSE_ROUGHNESS
	const float EON_EPSILON = 1e-7;
	float FON_DirectionalAlbedo( const in float mu, const in float roughness, const in float A ) {
		float muComp = 1.0 - mu;
		float gOverPi = muComp * ( 0.0571085289 + muComp * ( 0.491881867 + muComp * ( - 0.332181442 + muComp * 0.0714429953 ) ) );
		return A * ( 1.0 + roughness * gOverPi );
	}
	vec3 BRDF_EON( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 diffuseColor, const in float roughness ) {
		vec3 rho = saturate( diffuseColor );
		if ( roughness <= EON_EPSILON ) return BRDF_Lambert( rho );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float s = dot( lightDir, viewDir ) - dotNL * dotNV;
		float sOverT = ( s > 0.0 ) ? s / max( max( dotNL, dotNV ), EON_EPSILON ) : s;
		float A = 1.0 / ( 1.0 + ( 0.5 - 2.0 / ( 3.0 * PI ) ) * roughness );
		vec3 singleScatter = rho * RECIPROCAL_PI * A * ( 1.0 + roughness * sOverT );
		float averageAlbedo = A * ( 1.0 + ( 2.0 / 3.0 - 28.0 / ( 15.0 * PI ) ) * roughness );
		float albedoV = FON_DirectionalAlbedo( dotNV, roughness, A );
		float albedoL = FON_DirectionalAlbedo( dotNL, roughness, A );
		vec3 rhoMultiScatter = rho * rho * averageAlbedo / max( vec3( EON_EPSILON ), vec3( 1.0 ) - rho * ( 1.0 - averageAlbedo ) );
		vec3 multiScatter = rhoMultiScatter * RECIPROCAL_PI
			* max( EON_EPSILON, 1.0 - albedoV )
			* max( EON_EPSILON, 1.0 - albedoL )
			/ max( EON_EPSILON, 1.0 - averageAlbedo );
		return singleScatter + multiScatter;
	}
	vec3 EON_DirectionalAlbedo( const in vec3 diffuseColor, const in float roughness, const in float dotNV ) {
		vec3 rho = saturate( diffuseColor );
		if ( roughness <= EON_EPSILON ) return rho;
		float A = 1.0 / ( 1.0 + ( 0.5 - 2.0 / ( 3.0 * PI ) ) * roughness );
		float directionalAlbedo = FON_DirectionalAlbedo( dotNV, roughness, A );
		float averageAlbedo = A * ( 1.0 + ( 2.0 / 3.0 - 28.0 / ( 15.0 * PI ) ) * roughness );
		vec3 rhoMultiScatter = rho * rho * averageAlbedo / max( vec3( EON_EPSILON ), vec3( 1.0 ) - rho * ( 1.0 - averageAlbedo ) );
		return rho * directionalAlbedo + rhoMultiScatter * ( 1.0 - directionalAlbedo );
	}
#endif
float V_GGX_SmithCorrelated( const in float alpha, const in float dotNL, const in float dotNV ) {
	float a2 = pow2( alpha );
	float gv = dotNL * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNV ) );
	float gl = dotNV * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNL ) );
	return 0.5 / max( gv + gl, EPSILON );
}
float D_GGX( const in float alpha, const in float dotNH ) {
	float a2 = pow2( alpha );
	float denom = pow2( dotNH ) * ( a2 - 1.0 ) + 1.0;
	return RECIPROCAL_PI * a2 / pow2( denom );
}
#ifdef USE_ANISOTROPY
	float V_GGX_SmithCorrelated_Anisotropic( const in float alphaT, const in float alphaB, const in float dotTV, const in float dotBV, const in float dotTL, const in float dotBL, const in float dotNV, const in float dotNL ) {
		float gv = dotNL * length( vec3( alphaT * dotTV, alphaB * dotBV, dotNV ) );
		float gl = dotNV * length( vec3( alphaT * dotTL, alphaB * dotBL, dotNL ) );
		return 0.5 / max( gv + gl, EPSILON );
	}
	float D_GGX_Anisotropic( const in float alphaT, const in float alphaB, const in float dotNH, const in float dotTH, const in float dotBH ) {
		float a2 = alphaT * alphaB;
		highp vec3 v = vec3( alphaB * dotTH, alphaT * dotBH, a2 * dotNH );
		highp float v2 = dot( v, v );
		float w2 = a2 / v2;
		return RECIPROCAL_PI * a2 * pow2 ( w2 );
	}
#endif
#ifdef USE_CLEARCOAT
	vec3 BRDF_GGX_Clearcoat( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material) {
		vec3 f0 = material.clearcoatF0;
		float f90 = material.clearcoatF90;
		float roughness = max( material.clearcoatRoughness, 0.045 );
		float alpha = pow2( roughness );
		vec3 halfDir = normalize( lightDir + viewDir );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float dotNH = saturate( dot( normal, halfDir ) );
		float dotVH = saturate( dot( viewDir, halfDir ) );
		vec3 F = F_Schlick( f0, f90, dotVH );
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
		return F * ( V * D );
	}
#endif
vec3 BRDF_GGX( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material ) {
	vec3 f0 = material.specularColorBlended;
	float f90 = material.specularF90;
	float roughness = max( material.roughness, 0.045 );
	float alpha = pow2( roughness );
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( f0, f90, dotVH );
	#ifdef USE_IRIDESCENCE
		F = mix( F, material.iridescenceFresnel, material.iridescence );
	#endif
	#ifdef USE_ANISOTROPY
		float dotTL = dot( material.anisotropyT, lightDir );
		float dotTV = dot( material.anisotropyT, viewDir );
		float dotTH = dot( material.anisotropyT, halfDir );
		float dotBL = dot( material.anisotropyB, lightDir );
		float dotBV = dot( material.anisotropyB, viewDir );
		float dotBH = dot( material.anisotropyB, halfDir );
		float alphaT = max( material.alphaT, alpha );
		float V = V_GGX_SmithCorrelated_Anisotropic( alphaT, alpha, dotTV, dotBV, dotTL, dotBL, dotNV, dotNL );
		float D = D_GGX_Anisotropic( alphaT, alpha, dotNH, dotTH, dotBH );
	#else
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
	#endif
	return F * ( V * D );
}
vec2 LTC_Uv( const in vec3 N, const in vec3 V, const in float roughness ) {
	const float LUT_SIZE = 64.0;
	const float LUT_SCALE = ( LUT_SIZE - 1.0 ) / LUT_SIZE;
	const float LUT_BIAS = 0.5 / LUT_SIZE;
	float dotNV = saturate( dot( N, V ) );
	vec2 uv = vec2( roughness, sqrt( 1.0 - dotNV ) );
	uv = uv * LUT_SCALE + LUT_BIAS;
	return uv;
}
float LTC_ClippedSphereFormFactor( const in vec3 f ) {
	float l = length( f );
	return max( ( l * l + f.z ) / ( l + 1.0 ), 0.0 );
}
vec3 LTC_EdgeVectorFormFactor( const in vec3 v1, const in vec3 v2 ) {
	float x = dot( v1, v2 );
	float y = abs( x );
	float a = 0.8543985 + ( 0.4965155 + 0.0145206 * y ) * y;
	float b = 3.4175940 + ( 4.1616724 + y ) * y;
	float v = a / b;
	float theta_sintheta = ( x > 0.0 ) ? v : 0.5 * inversesqrt( max( 1.0 - x * x, 1e-7 ) ) - v;
	return cross( v1, v2 ) * theta_sintheta;
}
vec3 LTC_Evaluate( const in vec3 N, const in vec3 V, const in vec3 P, const in mat3 mInv, const in vec3 rectCoords[ 4 ] ) {
	vec3 v1 = rectCoords[ 1 ] - rectCoords[ 0 ];
	vec3 v2 = rectCoords[ 3 ] - rectCoords[ 0 ];
	vec3 lightNormal = cross( v1, v2 );
	if( dot( lightNormal, P - rectCoords[ 0 ] ) < 0.0 ) return vec3( 0.0 );
	vec3 T1, T2;
	T1 = normalize( V - N * dot( V, N ) );
	T2 = - cross( N, T1 );
	mat3 mat = mInv * transpose( mat3( T1, T2, N ) );
	vec3 coords[ 4 ];
	coords[ 0 ] = mat * ( rectCoords[ 0 ] - P );
	coords[ 1 ] = mat * ( rectCoords[ 1 ] - P );
	coords[ 2 ] = mat * ( rectCoords[ 2 ] - P );
	coords[ 3 ] = mat * ( rectCoords[ 3 ] - P );
	coords[ 0 ] = normalize( coords[ 0 ] );
	coords[ 1 ] = normalize( coords[ 1 ] );
	coords[ 2 ] = normalize( coords[ 2 ] );
	coords[ 3 ] = normalize( coords[ 3 ] );
	vec3 vectorFormFactor = vec3( 0.0 );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 0 ], coords[ 1 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 1 ], coords[ 2 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 2 ], coords[ 3 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 3 ], coords[ 0 ] );
	float result = LTC_ClippedSphereFormFactor( vectorFormFactor );
	return vec3( result );
}
#if defined( USE_SHEEN )
float D_Charlie( float roughness, float dotNH ) {
	float alpha = pow2( roughness );
	float invAlpha = 1.0 / alpha;
	float cos2h = dotNH * dotNH;
	float sin2h = max( 1.0 - cos2h, 0.0078125 );
	return ( 2.0 + invAlpha ) * pow( sin2h, invAlpha * 0.5 ) / ( 2.0 * PI );
}
float V_Neubelt( float dotNV, float dotNL ) {
	return saturate( 1.0 / ( 4.0 * ( dotNL + dotNV - dotNL * dotNV ) ) );
}
vec3 BRDF_Sheen( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, vec3 sheenColor, const in float sheenRoughness ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float D = D_Charlie( sheenRoughness, dotNH );
	float V = V_Neubelt( dotNV, dotNL );
	return sheenColor * ( D * V );
}
#endif
float IBLSheenBRDF( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	float r2 = roughness * roughness;
	float rInv = 1.0 / ( roughness + 0.1 );
	float a = -1.9362 + 1.0678 * roughness + 0.4573 * r2 - 0.8469 * rInv;
	float b = -0.6014 + 0.5538 * roughness - 0.4670 * r2 - 0.1255 * rInv;
	float DG = exp( a * dotNV + b );
	return saturate( DG );
}
vec3 EnvironmentBRDF( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	vec2 fab = texture2D( dfgLUT, vec2( roughness, dotNV ) ).rg;
	return specularColor * fab.x + specularF90 * fab.y;
}
#ifdef USE_IRIDESCENCE
void computeMultiscatteringIridescence( const in vec2 fab, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec2 fab, const in vec3 specularColor, const in float specularF90, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
	#ifdef USE_IRIDESCENCE
		vec3 Fr = mix( specularColor, iridescenceF0, iridescence );
	#else
		vec3 Fr = specularColor;
	#endif
	vec3 FssEss = Fr * fab.x + specularF90 * fab.y;
	float Ess = fab.x + fab.y;
	float Ems = 1.0 - Ess;
	vec3 Favg = Fr + ( 1.0 - Fr ) * 0.047619;	vec3 Fms = FssEss * Favg / ( 1.0 - Ems * Favg );
	singleScatter += FssEss;
	multiScatter += Fms * Ems;
}
#if NUM_RECT_AREA_LIGHTS > 0
	void RE_Direct_RectArea_Physical( const in RectAreaLight rectAreaLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
		vec3 normal = geometryNormal;
		vec3 viewDir = geometryViewDir;
		vec3 position = geometryPosition;
		vec3 lightPos = rectAreaLight.position;
		vec3 halfWidth = rectAreaLight.halfWidth;
		vec3 halfHeight = rectAreaLight.halfHeight;
		vec3 lightColor = rectAreaLight.color;
		float roughness = material.roughness;
		vec3 rectCoords[ 4 ];
		rectCoords[ 0 ] = lightPos + halfWidth - halfHeight;		rectCoords[ 1 ] = lightPos - halfWidth - halfHeight;
		rectCoords[ 2 ] = lightPos - halfWidth + halfHeight;
		rectCoords[ 3 ] = lightPos + halfWidth + halfHeight;
		vec2 uv = LTC_Uv( normal, viewDir, roughness );
		vec4 t1 = texture2D( ltc_1, uv );
		vec4 t2 = texture2D( ltc_2, uv );
		mat3 mInv = mat3(
			vec3( t1.x, 0, t1.y ),
			vec3(    0, 1,    0 ),
			vec3( t1.z, 0, t1.w )
		);
		vec3 fresnel = ( material.specularColorBlended * t2.x + ( material.specularF90 - material.specularColorBlended ) * t2.y );
		reflectedLight.directSpecular += lightColor * fresnel * LTC_Evaluate( normal, viewDir, position, mInv, rectCoords );
		reflectedLight.directDiffuse += lightColor * material.diffuseContribution * LTC_Evaluate( normal, viewDir, position, mat3( 1.0 ), rectCoords );
		#ifdef USE_CLEARCOAT
			vec3 Ncc = geometryClearcoatNormal;
			vec2 uvClearcoat = LTC_Uv( Ncc, viewDir, material.clearcoatRoughness );
			vec4 t1Clearcoat = texture2D( ltc_1, uvClearcoat );
			vec4 t2Clearcoat = texture2D( ltc_2, uvClearcoat );
			mat3 mInvClearcoat = mat3(
				vec3( t1Clearcoat.x, 0, t1Clearcoat.y ),
				vec3(             0, 1,             0 ),
				vec3( t1Clearcoat.z, 0, t1Clearcoat.w )
			);
			vec3 fresnelClearcoat = material.clearcoatF0 * t2Clearcoat.x + ( material.clearcoatF90 - material.clearcoatF0 ) * t2Clearcoat.y;
			clearcoatSpecularDirect += lightColor * fresnelClearcoat * LTC_Evaluate( Ncc, viewDir, position, mInvClearcoat, rectCoords );
		#endif
	}
#endif
void RE_Direct_Physical( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	#ifdef USE_CLEARCOAT
		float dotNLcc = saturate( dot( geometryClearcoatNormal, directLight.direction ) );
		vec3 ccIrradiance = dotNLcc * directLight.color;
		clearcoatSpecularDirect += ccIrradiance * BRDF_GGX_Clearcoat( directLight.direction, geometryViewDir, geometryClearcoatNormal, material );
	#endif
	#ifdef USE_SHEEN
 
 		sheenSpecularDirect += irradiance * BRDF_Sheen( directLight.direction, geometryViewDir, geometryNormal, material.sheenColor, material.sheenRoughness );
 
 		float sheenAlbedoV = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
 		float sheenAlbedoL = IBLSheenBRDF( geometryNormal, directLight.direction, material.sheenRoughness );
 
 		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * max( sheenAlbedoV, sheenAlbedoL );
 
 		irradiance *= sheenEnergyComp;
 
 	#endif
	vec3 specularBRDF = BRDF_GGX( directLight.direction, geometryViewDir, geometryNormal, material );
	#ifdef USE_RETROREFLECTION
		vec3 retroViewDir = reflect( - geometryViewDir, geometryNormal );
		vec3 retroSpecularBRDF = BRDF_GGX( directLight.direction, retroViewDir, geometryNormal, material );
		specularBRDF = mix( specularBRDF, retroSpecularBRDF, saturate( material.retroreflectivity ) );
	#endif
	reflectedLight.directSpecular += irradiance * specularBRDF * material.multiScatteringCompensation;
	vec3 halfDir = normalize( directLight.direction + geometryViewDir );
	float dotVH = saturate( dot( geometryViewDir, halfDir ) );
	vec3 F = F_Schlick( material.specularColor, material.specularF90, dotVH );
	#ifdef USE_RETROREFLECTION
		vec3 retroHalfDir = normalize( directLight.direction + retroViewDir );
		float dotRetroVH = saturate( dot( retroViewDir, retroHalfDir ) );
		vec3 retroF = F_Schlick( material.specularColor, material.specularF90, dotRetroVH );
		F = mix( F, retroF, saturate( material.retroreflectivity ) );
	#endif
	#ifdef USE_DIFFUSE_ROUGHNESS
		vec3 diffuseBRDF = BRDF_EON( directLight.direction, geometryViewDir, geometryNormal, material.diffuseColor, material.diffuseRoughness ) * ( 1.0 - material.metalness );
	#else
		vec3 diffuseBRDF = BRDF_Lambert( material.diffuseContribution );
	#endif
	reflectedLight.directDiffuse += irradiance * diffuseBRDF * ( 1.0 - F );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 singleScattering = vec3( 0.0 );
	vec3 multiScattering = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( material.dfg, material.specularColor, material.specularF90, material.iridescence, material.iridescenceF0Dielectric, singleScattering, multiScattering );
	#else
		computeMultiscattering( material.dfg, material.specularColor, material.specularF90, singleScattering, multiScattering );
	#endif
	#ifdef USE_DIFFUSE_ROUGHNESS
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		vec3 diffuseAlbedo = EON_DirectionalAlbedo( material.diffuseColor, material.diffuseRoughness, dotNV ) * ( 1.0 - material.metalness );
		vec3 diffuse = irradiance * RECIPROCAL_PI * diffuseAlbedo * ( 1.0 - singleScattering - multiScattering );
	#else
		vec3 diffuse = irradiance * BRDF_Lambert( material.diffuseContribution ) * ( 1.0 - singleScattering - multiScattering );
	#endif
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		sheenSpecularIndirect += irradiance * material.sheenColor * sheenAlbedo * RECIPROCAL_PI;
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		diffuse *= sheenEnergyComp;
	#endif
	reflectedLight.indirectDiffuse += diffuse;
}
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 irradiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularIndirect += irradiance * material.sheenColor * IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness ) * RECIPROCAL_PI;
 	#endif
	vec3 singleScatteringDielectric = vec3( 0.0 );
	vec3 multiScatteringDielectric = vec3( 0.0 );
	vec3 singleScatteringMetallic = vec3( 0.0 );
	vec3 multiScatteringMetallic = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( material.dfg, material.specularColor, material.specularF90, material.iridescence, material.iridescenceF0Dielectric, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscatteringIridescence( material.dfg, material.diffuseColor, material.specularF90, material.iridescence, material.iridescenceF0Metallic, singleScatteringMetallic, multiScatteringMetallic );
	#else
		computeMultiscattering( material.dfg, material.specularColor, material.specularF90, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscattering( material.dfg, material.diffuseColor, material.specularF90, singleScatteringMetallic, multiScatteringMetallic );
	#endif
	vec3 singleScattering = mix( singleScatteringDielectric, singleScatteringMetallic, material.metalness );
	vec3 multiScattering = mix( multiScatteringDielectric, multiScatteringMetallic, material.metalness );
	vec3 totalScatteringDielectric = singleScatteringDielectric + multiScatteringDielectric;
	#ifdef USE_DIFFUSE_ROUGHNESS
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		vec3 diffuse = EON_DirectionalAlbedo( material.diffuseColor, material.diffuseRoughness, dotNV ) * ( 1.0 - material.metalness ) * ( 1.0 - totalScatteringDielectric );
	#else
		vec3 diffuse = material.diffuseContribution * ( 1.0 - totalScatteringDielectric );
	#endif
	vec3 cosineWeightedIrradiance = irradiance * RECIPROCAL_PI;
	vec3 indirectSpecular = radiance * singleScattering;
	indirectSpecular += multiScattering * cosineWeightedIrradiance;
	vec3 indirectDiffuse = diffuse * cosineWeightedIrradiance;
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		indirectSpecular *= sheenEnergyComp;
		indirectDiffuse *= sheenEnergyComp;
	#endif
	reflectedLight.indirectSpecular += indirectSpecular;
	reflectedLight.indirectDiffuse += indirectDiffuse;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}`,lights_fragment_begin:`
vec3 geometryPosition = - vViewPosition;
vec3 geometryNormal = normal;
vec3 geometryViewDir = ( isOrthographic ) ? vec3( 0, 0, 1 ) : normalize( vViewPosition );
vec3 geometryClearcoatNormal = vec3( 0.0 );
#ifdef USE_CLEARCOAT
	geometryClearcoatNormal = clearcoatNormal;
#endif
#ifdef USE_IRIDESCENCE
	float dotNVi = saturate( dot( normal, geometryViewDir ) );
	if ( material.iridescenceThickness == 0.0 ) {
		material.iridescence = 0.0;
	} else {
		material.iridescence = saturate( material.iridescence );
	}
	if ( material.iridescence > 0.0 ) {
		vec3 iridescenceFresnelDielectric = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
		vec3 iridescenceFresnelMetallic = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.diffuseColor );
		material.iridescenceFresnel = mix( iridescenceFresnelDielectric, iridescenceFresnelMetallic, material.metalness );
		material.iridescenceF0Dielectric = Schlick_to_F0( iridescenceFresnelDielectric, 1.0, dotNVi );
		material.iridescenceF0Metallic = Schlick_to_F0( iridescenceFresnelMetallic, 1.0, dotNVi );
	}
#endif
#ifdef STANDARD
	float dotNVms = saturate( dot( geometryNormal, geometryViewDir ) );
	material.dfg = texture2D( dfgLUT, vec2( material.roughness, dotNVms ) ).rg;
	#if ( NUM_SUN_LIGHTS > 0 || NUM_DIR_LIGHTS > 0 || NUM_POINT_LIGHTS > 0 || NUM_SPOT_LIGHTS > 0 )
		float EssMs = material.dfg.x + material.dfg.y;
		material.multiScatteringCompensation = 1.0 + material.specularColorBlended * ( 1.0 / EssMs - 1.0 );
	#endif
#endif
IncidentLight directLight;
#if ( NUM_POINT_LIGHTS > 0 ) && defined( RE_Direct )
	PointLight pointLight;
	#if defined( USE_SHADOWMAP ) && NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHTS; i ++ ) {
		pointLight = pointLights[ i ];
		getPointLightInfo( pointLight, geometryPosition, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_POINT_LIGHT_SHADOWS ) && ( defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_BASIC ) )
		pointLightShadow = pointLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getPointShadow( pointShadowMap[ i ], pointLightShadow.shadowMapSize, pointLightShadow.shadowIntensity, pointLightShadow.shadowBias, pointLightShadow.shadowRadius, vPointShadowCoord[ i ], pointLightShadow.shadowCameraNear, pointLightShadow.shadowCameraFar ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SPOT_LIGHTS > 0 ) && defined( RE_Direct )
	SpotLight spotLight;
	vec4 spotColor;
	vec3 spotLightCoord;
	bool inSpotLightMap;
	#if defined( USE_SHADOWMAP ) && NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHTS; i ++ ) {
		spotLight = spotLights[ i ];
		getSpotLightInfo( spotLight, geometryPosition, directLight );
		#if ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#define SPOT_LIGHT_MAP_INDEX UNROLLED_LOOP_INDEX
		#elif ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		#define SPOT_LIGHT_MAP_INDEX NUM_SPOT_LIGHT_MAPS
		#else
		#define SPOT_LIGHT_MAP_INDEX ( UNROLLED_LOOP_INDEX - NUM_SPOT_LIGHT_SHADOWS + NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#endif
		#if ( SPOT_LIGHT_MAP_INDEX < NUM_SPOT_LIGHT_MAPS )
			spotLightCoord = vSpotLightCoord[ i ].xyz / vSpotLightCoord[ i ].w;
			inSpotLightMap = all( lessThan( abs( spotLightCoord * 2. - 1. ), vec3( 1.0 ) ) );
			spotColor = texture2D( spotLightMap[ SPOT_LIGHT_MAP_INDEX ], spotLightCoord.xy );
			directLight.color = inSpotLightMap ? directLight.color * spotColor.rgb : directLight.color;
		#endif
		#undef SPOT_LIGHT_MAP_INDEX
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		spotLightShadow = spotLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( spotShadowMap[ i ], spotLightShadow.shadowMapSize, spotLightShadow.shadowIntensity, spotLightShadow.shadowBias, spotLightShadow.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SUN_LIGHTS > 0 ) && defined( RE_Direct )
	SunLight sunLight;
	#if defined( USE_SHADOWMAP ) && NUM_SUN_LIGHT_SHADOWS > 0
	SunLightShadow sunLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SUN_LIGHTS; i ++ ) {
		sunLight = sunLights[ i ];
		getSunLightInfo( sunLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SUN_LIGHT_SHADOWS )
		sunLightShadow = sunLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getSunShadow( sunShadowMap[ i ], sunLightShadow, UNROLLED_LOOP_INDEX ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_DIR_LIGHTS > 0 ) && defined( RE_Direct )
	DirectionalLight directionalLight;
	#if defined( USE_SHADOWMAP ) && NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHTS; i ++ ) {
		directionalLight = directionalLights[ i ];
		getDirectionalLightInfo( directionalLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_DIR_LIGHT_SHADOWS )
		directionalLightShadow = directionalLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( directionalShadowMap[ i ], directionalLightShadow.shadowMapSize, directionalLightShadow.shadowIntensity, directionalLightShadow.shadowBias, directionalLightShadow.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_RECT_AREA_LIGHTS > 0 ) && defined( RE_Direct_RectArea )
	RectAreaLight rectAreaLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_RECT_AREA_LIGHTS; i ++ ) {
		rectAreaLight = rectAreaLights[ i ];
		RE_Direct_RectArea( rectAreaLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if defined( RE_IndirectDiffuse )
	vec3 iblIrradiance = vec3( 0.0 );
	vec3 irradiance = getAmbientLightIrradiance( ambientLightColor );
	#if defined( USE_LIGHT_PROBES )
		irradiance += getLightProbeIrradiance( lightProbe, geometryNormal );
	#endif
	#if ( NUM_HEMI_LIGHTS > 0 )
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			irradiance += getHemisphereLightIrradiance( hemisphereLights[ i ], geometryNormal );
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_LIGHT_PROBE_GRIDS > 0
		vec3 probeWorldPos = ( ( vec4( geometryPosition, 1.0 ) - viewMatrix[ 3 ] ) * viewMatrix ).xyz;
		vec3 probeWorldNormal = transformNormalByInverseViewMatrix( geometryNormal, viewMatrix );
		int probeGrid = - 1;
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_LIGHT_PROBE_GRIDS; i ++ ) {
			if ( isInsideLightProbeGrid( probeWorldPos, probeWorldNormal, probesMin[ i ], probesMax[ i ], probesResolution[ i ] ) ) probeGrid = UNROLLED_LOOP_INDEX;
		}
		#pragma unroll_loop_end
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_LIGHT_PROBE_GRIDS; i ++ ) {
			if ( probeGrid == UNROLLED_LOOP_INDEX ) irradiance += getLightProbeGridIrradiance( probesSH[ i ], probesMin[ i ], probesMax[ i ], probesResolution[ i ], probeWorldPos, probeWorldNormal );
		}
		#pragma unroll_loop_end
	#endif
#endif
#if defined( RE_IndirectSpecular )
	vec3 radiance = vec3( 0.0 );
	vec3 clearcoatRadiance = vec3( 0.0 );
#endif`,lights_fragment_maps:`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( ENVMAP_TYPE_PMREM )
		#if defined( STANDARD ) || defined( LAMBERT ) || defined( PHONG )
			iblIrradiance += getIBLIrradiance( geometryNormal );
		#endif
	#endif
#endif
#if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		vec3 iblRadiance = getIBLAnisotropyRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		vec3 iblRadiance = getIBLRadiance( geometryViewDir, geometryNormal, material.roughness );
	#endif
	#ifdef USE_RETROREFLECTION
		#ifdef USE_ANISOTROPY
			vec3 retroIBLRadiance = getIBLAnisotropyRetroRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
		#else
			vec3 retroIBLRadiance = getIBLRetroRadiance( geometryViewDir, geometryNormal, material.roughness );
		#endif
		iblRadiance = mix( iblRadiance, retroIBLRadiance, saturate( material.retroreflectivity ) );
	#endif
	radiance += iblRadiance;
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIBLRadiance( geometryViewDir, geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,lights_fragment_end:`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,lightprobes_pars_fragment:`#if NUM_LIGHT_PROBE_GRIDS > 0
uniform highp sampler3D probesSH[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMin[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMax[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesResolution[ NUM_LIGHT_PROBE_GRIDS ];
bool isInsideLightProbeGrid( vec3 worldPos, vec3 worldNormal, vec3 probesMin, vec3 probesMax, vec3 probesResolution ) {
	vec3 spacing = ( probesMax - probesMin ) / probesResolution;
	vec3 samplePos = worldPos + worldNormal * spacing * 0.5;
	vec3 margin = spacing * 0.01;
	return all( greaterThanEqual( samplePos, probesMin - margin ) ) && all( lessThanEqual( samplePos, probesMax + margin ) );
}
vec3 getLightProbeGridIrradiance( highp sampler3D probesSH, vec3 probesMin, vec3 probesMax, vec3 probesResolution, vec3 worldPos, vec3 worldNormal ) {
	vec3 res = probesResolution;
	vec3 gridRange = probesMax - probesMin;
	vec3 probeSpacing = gridRange / res;
	vec3 samplePos = worldPos + worldNormal * probeSpacing * 0.5;
	vec3 uvw = clamp( ( samplePos - probesMin ) / gridRange, 0.5 / res, 1.0 - 0.5 / res );
	float nz          = res.z;
	float paddedSlices = nz + 2.0;
	float atlasDepth  = 7.0 * paddedSlices;
	float uvZBase     = uvw.z * nz + 1.0;
	vec4 s0 = texture( probesSH, vec3( uvw.xy, ( uvZBase                       ) / atlasDepth ) );
	vec4 s1 = texture( probesSH, vec3( uvw.xy, ( uvZBase +       paddedSlices   ) / atlasDepth ) );
	vec4 s2 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 2.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s3 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 3.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s4 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 4.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s5 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 5.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s6 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 6.0 * paddedSlices   ) / atlasDepth ) );
	vec3 c0 = s0.xyz;
	vec3 c1 = vec3( s0.w, s1.xy );
	vec3 c2 = vec3( s1.zw, s2.x );
	vec3 c3 = s2.yzw;
	vec3 c4 = s3.xyz;
	vec3 c5 = vec3( s3.w, s4.xy );
	vec3 c6 = vec3( s4.zw, s5.x );
	vec3 c7 = s5.yzw;
	vec3 c8 = s6.xyz;
	float x = worldNormal.x, y = worldNormal.y, z = worldNormal.z;
	vec3 result = c0 * 0.886227;
	result += c1 * 2.0 * 0.511664 * y;
	result += c2 * 2.0 * 0.511664 * z;
	result += c3 * 2.0 * 0.511664 * x;
	result += c4 * 2.0 * 0.429043 * x * y;
	result += c5 * 2.0 * 0.429043 * y * z;
	result += c6 * ( 0.743125 * z * z - 0.247708 );
	result += c7 * 2.0 * 0.429043 * x * z;
	result += c8 * 0.429043 * ( x * x - y * y );
	return max( result, vec3( 0.0 ) );
}
#endif`,logdepthbuf_fragment:`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,logdepthbuf_pars_fragment:`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,logdepthbuf_pars_vertex:`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,logdepthbuf_vertex:`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,map_fragment:`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,map_pars_fragment:`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,map_particle_fragment:`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
	#if defined( USE_POINTS_UV )
		vec2 uv = vUv;
	#else
		vec2 uv = ( uvTransform * vec3( gl_PointCoord.x, 1.0 - gl_PointCoord.y, 1 ) ).xy;
	#endif
#endif
#ifdef USE_MAP
	diffuseColor *= texture2D( map, uv );
#endif
#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, uv ).g;
#endif`,map_particle_pars_fragment:`#if defined( USE_POINTS_UV )
	varying vec2 vUv;
#else
	#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
		uniform mat3 uvTransform;
	#endif
#endif
#ifdef USE_MAP
	uniform sampler2D map;
#endif
#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,metalnessmap_fragment:`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,metalnessmap_pars_fragment:`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,morphinstance_vertex:`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,morphcolor_vertex:`#if defined( USE_MORPHCOLORS )
	#if defined( USE_COLOR_ALPHA )
		vColor *= morphTargetBaseInfluence;
	#elif defined( USE_COLOR )
		vColor.rgb *= morphTargetBaseInfluence;
	#endif
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor.rgb += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,morphnormal_vertex:`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,morphtarget_pars_vertex:`#ifdef USE_MORPHTARGETS
	#ifndef USE_INSTANCING_MORPH
		uniform float morphTargetBaseInfluence;
		uniform float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	#endif
	uniform sampler2DArray morphTargetsTexture;
	uniform ivec2 morphTargetsTextureSize;
	vec4 getMorph( const in int vertexIndex, const in int morphTargetIndex, const in int offset ) {
		int texelIndex = vertexIndex * MORPHTARGETS_TEXTURE_STRIDE + offset;
		int y = texelIndex / morphTargetsTextureSize.x;
		int x = texelIndex - y * morphTargetsTextureSize.x;
		ivec3 morphUV = ivec3( x, y, morphTargetIndex );
		return texelFetch( morphTargetsTexture, morphUV, 0 );
	}
#endif`,morphtarget_vertex:`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,normal_fragment_begin:`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
#ifdef FLAT_SHADED
	vec3 fdx = dFdx( vViewPosition );
	vec3 fdy = dFdy( vViewPosition );
	vec3 normal = normalize( cross( fdx, fdy ) );
#else
	vec3 normal = normalize( vNormal );
	#ifdef DOUBLE_SIDED
		normal *= faceDirection;
	#endif
#endif
#if defined( USE_NORMALMAP_TANGENTSPACE ) || defined( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY )
	#ifdef USE_TANGENT
		mat3 tbn = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn = getTangentFrame( - vViewPosition, normal,
		#if defined( USE_NORMALMAP )
			vNormalMapUv
		#elif defined( USE_CLEARCOAT_NORMALMAP )
			vClearcoatNormalMapUv
		#else
			vUv
		#endif
		);
	#endif
	#ifdef DOUBLE_SIDED
		tbn[0] *= faceDirection;
		tbn[1] *= faceDirection;
	#endif
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	#ifdef USE_TANGENT
		mat3 tbn2 = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn2 = getTangentFrame( - vViewPosition, normal, vClearcoatNormalMapUv );
	#endif
	#ifdef DOUBLE_SIDED
		tbn2[0] *= faceDirection;
		tbn2[1] *= faceDirection;
	#endif
#endif
vec3 nonPerturbedNormal = normal;`,normal_fragment_maps:`#ifdef USE_NORMALMAP_OBJECTSPACE
	normal = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#ifdef FLIP_SIDED
		normal = - normal;
	#endif
	#ifdef DOUBLE_SIDED
		normal = normal * faceDirection;
	#endif
	normal = normalize( normalMatrix * normal );
#elif defined( USE_NORMALMAP_TANGENTSPACE )
	vec3 mapN = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#if defined( USE_PACKED_NORMALMAP )
		mapN = vec3( mapN.xy, sqrt( saturate( 1.0 - dot( mapN.xy, mapN.xy ) ) ) );
	#endif
	mapN.xy *= normalScale;
	normal = normalize( tbn * mapN );
#elif defined( USE_BUMPMAP )
	normal = perturbNormalArb( - vViewPosition, normal, dHdxy_fwd(), faceDirection );
#endif`,normal_pars_fragment:`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,normal_pars_vertex:`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,normal_vertex:`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,normalmap_pars_fragment:`#ifdef USE_NORMALMAP
	uniform sampler2D normalMap;
	uniform vec2 normalScale;
#endif
#ifdef USE_NORMALMAP_OBJECTSPACE
	uniform mat3 normalMatrix;
#endif
#if ! defined ( USE_TANGENT ) && ( defined ( USE_NORMALMAP_TANGENTSPACE ) || defined ( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY ) )
	mat3 getTangentFrame( vec3 eye_pos, vec3 surf_norm, vec2 uv ) {
		vec3 q0 = dFdx( eye_pos.xyz );
		vec3 q1 = dFdy( eye_pos.xyz );
		vec2 st0 = dFdx( uv.st );
		vec2 st1 = dFdy( uv.st );
		vec3 N = surf_norm;
		vec3 q1perp = cross( q1, N );
		vec3 q0perp = cross( N, q0 );
		vec3 T = q1perp * st0.x + q0perp * st1.x;
		vec3 B = q1perp * st0.y + q0perp * st1.y;
		float det = max( dot( T, T ), dot( B, B ) );
		float scale = ( det == 0.0 ) ? 0.0 : inversesqrt( det );
		return mat3( T * scale, B * scale, N );
	}
#endif`,clearcoat_normal_fragment_begin:`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,clearcoat_normal_fragment_maps:`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,clearcoat_pars_fragment:`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,iridescence_pars_fragment:`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,opaque_fragment:`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,packing:`vec3 packNormalToRGB( const in vec3 normal ) {
	return normalize( normal ) * 0.5 + 0.5;
}
vec3 unpackRGBToNormal( const in vec3 rgb ) {
	return 2.0 * rgb.xyz - 1.0;
}
const float PackUpscale = 256. / 255.;const float UnpackDownscale = 255. / 256.;const float ShiftRight8 = 1. / 256.;
const float Inv255 = 1. / 255.;
const vec4 PackFactors = vec4( 1.0, 256.0, 256.0 * 256.0, 256.0 * 256.0 * 256.0 );
const vec2 UnpackFactors2 = vec2( UnpackDownscale, 1.0 / PackFactors.g );
const vec3 UnpackFactors3 = vec3( UnpackDownscale / PackFactors.rg, 1.0 / PackFactors.b );
const vec4 UnpackFactors4 = vec4( UnpackDownscale / PackFactors.rgb, 1.0 / PackFactors.a );
vec4 packDepthToRGBA( const in float v ) {
	if( v <= 0.0 )
		return vec4( 0., 0., 0., 0. );
	if( v >= 1.0 )
		return vec4( 1., 1., 1., 1. );
	float vuf;
	float af = modf( v * PackFactors.a, vuf );
	float bf = modf( vuf * ShiftRight8, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec4( vuf * Inv255, gf * PackUpscale, bf * PackUpscale, af );
}
vec3 packDepthToRGB( const in float v ) {
	if( v <= 0.0 )
		return vec3( 0., 0., 0. );
	if( v >= 1.0 )
		return vec3( 1., 1., 1. );
	float vuf;
	float bf = modf( v * PackFactors.b, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec3( vuf * Inv255, gf * PackUpscale, bf );
}
vec2 packDepthToRG( const in float v ) {
	if( v <= 0.0 )
		return vec2( 0., 0. );
	if( v >= 1.0 )
		return vec2( 1., 1. );
	float vuf;
	float gf = modf( v * 256., vuf );
	return vec2( vuf * Inv255, gf );
}
float unpackRGBAToDepth( const in vec4 v ) {
	return dot( v, UnpackFactors4 );
}
float unpackRGBToDepth( const in vec3 v ) {
	return dot( v, UnpackFactors3 );
}
float unpackRGToDepth( const in vec2 v ) {
	return v.r * UnpackFactors2.r + v.g * UnpackFactors2.g;
}
vec4 pack2HalfToRGBA( const in vec2 v ) {
	vec4 r = vec4( v.x, fract( v.x * 255.0 ), v.y, fract( v.y * 255.0 ) );
	return vec4( r.x - r.y / 255.0, r.y, r.z - r.w / 255.0, r.w );
}
vec2 unpackRGBATo2Half( const in vec4 v ) {
	return vec2( v.x + ( v.y / 255.0 ), v.z + ( v.w / 255.0 ) );
}
float viewZToOrthographicDepth( const in float viewZ, const in float near, const in float far ) {
	return ( viewZ + near ) / ( near - far );
}
float orthographicDepthToViewZ( const in float depth, const in float near, const in float far ) {
	#ifdef USE_REVERSED_DEPTH_BUFFER
	
		return depth * ( far - near ) - far;
	#else
		return depth * ( near - far ) - near;
	#endif
}
float viewZToPerspectiveDepth( const in float viewZ, const in float near, const in float far ) {
	return ( ( near + viewZ ) * far ) / ( ( far - near ) * viewZ );
}
float perspectiveDepthToViewZ( const in float depth, const in float near, const in float far ) {
	
	#ifdef USE_REVERSED_DEPTH_BUFFER
		return ( near * far ) / ( ( near - far ) * depth - near );
	#else
		return ( near * far ) / ( ( far - near ) * depth - far );
	#endif
}`,premultiplied_alpha_fragment:`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,project_vertex:`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,dithering_fragment:`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,dithering_pars_fragment:`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,roughnessmap_fragment:`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,roughnessmap_pars_fragment:`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,shadowmap_pars_fragment:`#if NUM_SPOT_LIGHT_COORDS > 0
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
		#define SUN_LIGHT_CASCADES 2
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow sunShadowMap[ NUM_SUN_LIGHT_SHADOWS ];
		#else
			uniform sampler2D sunShadowMap[ NUM_SUN_LIGHT_SHADOWS ];
		#endif
		uniform mat4 sunShadowMatrix[ NUM_SUN_LIGHT_SHADOWS * SUN_LIGHT_CASCADES ];
		uniform vec4 sunShadowCascade[ NUM_SUN_LIGHT_SHADOWS * SUN_LIGHT_CASCADES ];
		varying vec4 vSunShadowWorldPosition;
		varying vec3 vSunShadowWorldNormal;
		struct SunLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SunLightShadow sunLightShadows[ NUM_SUN_LIGHT_SHADOWS ];
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		#else
			uniform sampler2D directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		#endif
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		#else
			uniform sampler2D spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		#endif
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform samplerCubeShadow pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		#elif defined( SHADOWMAP_TYPE_BASIC )
			uniform samplerCube pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		#endif
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
	#if defined( SHADOWMAP_TYPE_PCF )
		float interleavedGradientNoise( vec2 position ) {
			return fract( 52.9829189 * fract( dot( position, vec2( 0.06711056, 0.00583715 ) ) ) );
		}
		vec2 vogelDiskSample( int sampleIndex, int samplesCount, float phi ) {
			const float goldenAngle = 2.399963229728653;
			float r = sqrt( ( float( sampleIndex ) + 0.5 ) / float( samplesCount ) );
			float theta = float( sampleIndex ) * goldenAngle + phi;
			return vec2( cos( theta ), sin( theta ) ) * r;
		}
	#endif
	#if defined( SHADOWMAP_TYPE_PCF )
		float getShadow( sampler2DShadow shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
				vec2 radius = shadowRadius * texelSize;
				float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
				shadow = (
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 0, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 1, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 2, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 3, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 4, 5, phi ) * radius, shadowCoord.z ) )
				) * 0.2;
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#elif defined( SHADOWMAP_TYPE_VSM )
		float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 distribution = texture2D( shadowMap, shadowCoord.xy ).rg;
				float mean = distribution.x;
				float variance = distribution.y * distribution.y;
				#ifdef USE_REVERSED_DEPTH_BUFFER
					float hard_shadow = step( mean, shadowCoord.z );
				#else
					float hard_shadow = step( shadowCoord.z, mean );
				#endif
				
				if ( hard_shadow == 1.0 ) {
					shadow = 1.0;
				} else {
					variance = max( variance, 0.0000001 );
					float d = shadowCoord.z - mean;
					float p_max = variance / ( variance + d * d );
					p_max = clamp( ( p_max - 0.3 ) / 0.65, 0.0, 1.0 );
					shadow = max( hard_shadow, p_max );
				}
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#else
		float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				float depth = texture2D( shadowMap, shadowCoord.xy ).r;
				#ifdef USE_REVERSED_DEPTH_BUFFER
					shadow = step( depth, shadowCoord.z );
				#else
					shadow = step( shadowCoord.z, depth );
				#endif
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#endif
	#if NUM_SUN_LIGHT_SHADOWS > 0
		float getSunShadow(
			#if defined( SHADOWMAP_TYPE_PCF )
				sampler2DShadow shadowMap,
			#else
				sampler2D shadowMap,
			#endif
			SunLightShadow sunLightShadow,
			int shadowIndex
		) {
			vec4 shadowWorldPosition = vec4( vSunShadowWorldPosition.xyz + vSunShadowWorldNormal * sunLightShadow.shadowNormalBias, 1.0 );
			float viewDepth = vSunShadowWorldPosition.w;
			int cascadeOffset = shadowIndex * SUN_LIGHT_CASCADES;
			float shadow = 1.0;
			for ( int i = SUN_LIGHT_CASCADES - 1; i >= 0; i -- ) {
				vec4 cascade = sunShadowCascade[ cascadeOffset + i ];
				if ( viewDepth >= cascade.x && viewDepth < cascade.y ) {
					float cascadeShadow = getShadow(
						shadowMap,
						sunLightShadow.shadowMapSize,
						sunLightShadow.shadowIntensity,
						sunLightShadow.shadowBias,
						sunLightShadow.shadowRadius,
						sunShadowMatrix[ cascadeOffset + i ] * shadowWorldPosition
					);
					shadow = mix( cascadeShadow, shadow, smoothstep( cascade.z, cascade.y, viewDepth ) );
				}
			}
			return shadow;
		}
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
	#if defined( SHADOWMAP_TYPE_PCF )
	float getPointShadow( samplerCubeShadow shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		vec3 bd3D = normalize( lightToPosition );
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );
		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {
			float lightDistance = length( lightToPosition );
			float depthRange = shadowCameraFar - shadowCameraNear;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				float depthA = - shadowCameraNear / depthRange - shadowBias;
				float depthB = shadowCameraNear * shadowCameraFar / ( depthRange * lightDistance );
			#else
				float depthA = shadowCameraFar / depthRange + shadowBias;
				float depthB = - shadowCameraNear * shadowCameraFar / ( depthRange * lightDistance );
			#endif
			float texelSize = shadowRadius / shadowMapSize.x;
			vec3 absDir = abs( bd3D );
			vec3 tangent = absDir.x > absDir.z ? vec3( 0.0, 1.0, 0.0 ) : vec3( 1.0, 0.0, 0.0 );
			tangent = normalize( cross( bd3D, tangent ) );
			vec3 bitangent = cross( bd3D, tangent );
			float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
			shadow = 0.0;
			for ( int i = 0; i < 5; i ++ ) {
				vec2 offset = vogelDiskSample( i, 5, phi );
				vec3 direction = bd3D + ( tangent * offset.x + bitangent * offset.y ) * texelSize;
				vec3 absDirection = abs( direction );
				float dp = depthA + depthB / max( max( absDirection.x, absDirection.y ), absDirection.z );
				shadow += texture( shadowMap, vec4( direction, dp ) );
			}
			shadow *= 0.2;
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#elif defined( SHADOWMAP_TYPE_BASIC )
	float getPointShadow( samplerCube shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );
		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {
			float dp = ( shadowCameraFar * ( viewSpaceZ - shadowCameraNear ) ) / ( viewSpaceZ * ( shadowCameraFar - shadowCameraNear ) );
			dp += shadowBias;
			vec3 bd3D = normalize( lightToPosition );
			float depth = textureCube( shadowMap, bd3D ).r;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				depth = 1.0 - depth;
			#endif
			shadow = step( dp, depth );
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#endif
	#endif
#endif`,shadowmap_pars_vertex:`#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
		varying vec4 vSunShadowWorldPosition;
		varying vec3 vSunShadowWorldNormal;
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform mat4 directionalShadowMatrix[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		uniform mat4 pointShadowMatrix[ NUM_POINT_LIGHT_SHADOWS ];
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
#endif`,shadowmap_vertex:`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
	#ifdef HAS_NORMAL
		vec3 shadowWorldNormal = transformNormalByInverseViewMatrix( transformedNormal, viewMatrix );
	#else
		vec3 shadowWorldNormal = vec3( 0.0 );
	#endif
	vec4 shadowWorldPosition;
#endif
#if defined( USE_SHADOWMAP )
	#if NUM_SUN_LIGHT_SHADOWS > 0
		vSunShadowWorldPosition = vec4( worldPosition.xyz, - mvPosition.z );
		vSunShadowWorldNormal = shadowWorldNormal;
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * directionalLightShadows[ i ].shadowNormalBias, 0 );
			vDirectionalShadowCoord[ i ] = directionalShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * pointLightShadows[ i ].shadowNormalBias, 0 );
			vPointShadowCoord[ i ] = pointShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
#endif
#if NUM_SPOT_LIGHT_COORDS > 0
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_COORDS; i ++ ) {
		shadowWorldPosition = worldPosition;
		#if ( defined( USE_SHADOWMAP ) && UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
			shadowWorldPosition.xyz += shadowWorldNormal * spotLightShadows[ i ].shadowNormalBias;
		#endif
		vSpotLightCoord[ i ] = spotLightMatrix[ i ] * shadowWorldPosition;
	}
	#pragma unroll_loop_end
#endif`,shadowmask_pars_fragment:`float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
	SunLightShadow sunLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SUN_LIGHT_SHADOWS; i ++ ) {
		sunLight = sunLightShadows[ i ];
		shadow *= receiveShadow ? getSunShadow( sunShadowMap[ i ], sunLight, UNROLLED_LOOP_INDEX ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
		directionalLight = directionalLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( directionalShadowMap[ i ], directionalLight.shadowMapSize, directionalLight.shadowIntensity, directionalLight.shadowBias, directionalLight.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_SHADOWS; i ++ ) {
		spotLight = spotLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( spotShadowMap[ i ], spotLight.shadowMapSize, spotLight.shadowIntensity, spotLight.shadowBias, spotLight.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0 && ( defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_BASIC ) )
	PointLightShadow pointLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
		pointLight = pointLightShadows[ i ];
		shadow *= receiveShadow ? getPointShadow( pointShadowMap[ i ], pointLight.shadowMapSize, pointLight.shadowIntensity, pointLight.shadowBias, pointLight.shadowRadius, vPointShadowCoord[ i ], pointLight.shadowCameraNear, pointLight.shadowCameraFar ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#endif
	return shadow;
}`,skinbase_vertex:`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,skinning_pars_vertex:`#ifdef USE_SKINNING
	uniform mat4 bindMatrix;
	uniform mat4 bindMatrixInverse;
	uniform highp sampler2D boneTexture;
	mat4 getBoneMatrix( const in float i ) {
		int size = textureSize( boneTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( boneTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( boneTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( boneTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( boneTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
#endif`,skinning_vertex:`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,skinnormal_vertex:`#ifdef USE_SKINNING
	mat4 skinMatrix = mat4( 0.0 );
	skinMatrix += skinWeight.x * boneMatX;
	skinMatrix += skinWeight.y * boneMatY;
	skinMatrix += skinWeight.z * boneMatZ;
	skinMatrix += skinWeight.w * boneMatW;
	skinMatrix = bindMatrixInverse * skinMatrix * bindMatrix;
	objectNormal = vec4( skinMatrix * vec4( objectNormal, 0.0 ) ).xyz;
	#ifdef USE_TANGENT
		objectTangent = vec4( skinMatrix * vec4( objectTangent, 0.0 ) ).xyz;
	#endif
#endif`,specularmap_fragment:`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,specularmap_pars_fragment:`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,tonemapping_fragment:`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,tonemapping_pars_fragment:`#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
uniform float toneMappingExposure;
vec3 LinearToneMapping( vec3 color ) {
	return saturate( toneMappingExposure * color );
}
vec3 ReinhardToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	return saturate( color / ( vec3( 1.0 ) + color ) );
}
vec3 CineonToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	color = max( vec3( 0.0 ), color - 0.004 );
	return pow( ( color * ( 6.2 * color + 0.5 ) ) / ( color * ( 6.2 * color + 1.7 ) + 0.06 ), vec3( 2.2 ) );
}
vec3 RRTAndODTFit( vec3 v ) {
	vec3 a = v * ( v + 0.0245786 ) - 0.000090537;
	vec3 b = v * ( 0.983729 * v + 0.4329510 ) + 0.238081;
	return a / b;
}
vec3 ACESFilmicToneMapping( vec3 color ) {
	const mat3 ACESInputMat = mat3(
		vec3( 0.59719, 0.07600, 0.02840 ),		vec3( 0.35458, 0.90834, 0.13383 ),
		vec3( 0.04823, 0.01566, 0.83777 )
	);
	const mat3 ACESOutputMat = mat3(
		vec3(  1.60475, -0.10208, -0.00327 ),		vec3( -0.53108,  1.10813, -0.07276 ),
		vec3( -0.07367, -0.00605,  1.07602 )
	);
	color *= toneMappingExposure / 0.6;
	color = ACESInputMat * color;
	color = RRTAndODTFit( color );
	color = ACESOutputMat * color;
	return saturate( color );
}
const mat3 LINEAR_REC2020_TO_LINEAR_SRGB = mat3(
	vec3( 1.6605, - 0.1246, - 0.0182 ),
	vec3( - 0.5876, 1.1329, - 0.1006 ),
	vec3( - 0.0728, - 0.0083, 1.1187 )
);
const mat3 LINEAR_SRGB_TO_LINEAR_REC2020 = mat3(
	vec3( 0.6274, 0.0691, 0.0164 ),
	vec3( 0.3293, 0.9195, 0.0880 ),
	vec3( 0.0433, 0.0113, 0.8956 )
);
vec3 agxDefaultContrastApprox( vec3 x ) {
	vec3 x2 = x * x;
	vec3 x4 = x2 * x2;
	return + 15.5 * x4 * x2
		- 40.14 * x4 * x
		+ 31.96 * x4
		- 6.868 * x2 * x
		+ 0.4298 * x2
		+ 0.1191 * x
		- 0.00232;
}
vec3 AgXToneMapping( vec3 color ) {
	const mat3 AgXInsetMatrix = mat3(
		vec3( 0.856627153315983, 0.137318972929847, 0.11189821299995 ),
		vec3( 0.0951212405381588, 0.761241990602591, 0.0767994186031903 ),
		vec3( 0.0482516061458583, 0.101439036467562, 0.811302368396859 )
	);
	const mat3 AgXOutsetMatrix = mat3(
		vec3( 1.1271005818144368, - 0.1413297634984383, - 0.14132976349843826 ),
		vec3( - 0.11060664309660323, 1.157823702216272, - 0.11060664309660294 ),
		vec3( - 0.016493938717834573, - 0.016493938717834257, 1.2519364065950405 )
	);
	const float AgxMinEv = - 12.47393;	const float AgxMaxEv = 4.026069;
	color *= toneMappingExposure;
	color = LINEAR_SRGB_TO_LINEAR_REC2020 * color;
	color = AgXInsetMatrix * color;
	color = max( color, 1e-10 );	color = log2( color );
	color = ( color - AgxMinEv ) / ( AgxMaxEv - AgxMinEv );
	color = clamp( color, 0.0, 1.0 );
	color = agxDefaultContrastApprox( color );
	color = AgXOutsetMatrix * color;
	color = pow( max( vec3( 0.0 ), color ), vec3( 2.2 ) );
	color = LINEAR_REC2020_TO_LINEAR_SRGB * color;
	color = clamp( color, 0.0, 1.0 );
	return color;
}
vec3 NeutralToneMapping( vec3 color ) {
	const float StartCompression = 0.8 - 0.04;
	const float Desaturation = 0.15;
	color *= toneMappingExposure;
	float x = min( color.r, min( color.g, color.b ) );
	float offset = x < 0.08 ? x - 6.25 * x * x : 0.04;
	color -= offset;
	float peak = max( color.r, max( color.g, color.b ) );
	if ( peak < StartCompression ) return color;
	float d = 1. - StartCompression;
	float newPeak = 1. - d * d / ( peak + d - StartCompression );
	color *= newPeak / peak;
	float g = 1. - 1. / ( Desaturation * ( peak - newPeak ) + 1. );
	return mix( color, vec3( newPeak ), g );
}
vec3 CustomToneMapping( vec3 color ) { return color; }`,transmission_fragment:`#ifdef USE_TRANSMISSION
	material.transmission = transmission;
	material.transmissionAlpha = 1.0;
	material.thickness = thickness;
	material.attenuationDistance = attenuationDistance;
	material.attenuationColor = attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		material.transmission *= texture2D( transmissionMap, vTransmissionMapUv ).r;
	#endif
	#ifdef USE_THICKNESSMAP
		material.thickness *= texture2D( thicknessMap, vThicknessMapUv ).g;
	#endif
	vec3 pos = vWorldPosition;
	vec3 v = normalize( cameraPosition - pos );
	vec3 n = transformNormalByInverseViewMatrix( normal, viewMatrix );
	vec4 transmitted = getIBLVolumeRefraction(
		n, v, material.roughness, material.diffuseContribution, material.specularColorBlended, material.specularF90,
		pos, modelMatrix, viewMatrix, projectionMatrix, material.dispersion, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,transmission_pars_fragment:`#ifdef USE_TRANSMISSION
	uniform float transmission;
	uniform float thickness;
	uniform float attenuationDistance;
	uniform vec3 attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		uniform sampler2D transmissionMap;
	#endif
	#ifdef USE_THICKNESSMAP
		uniform sampler2D thicknessMap;
	#endif
	uniform vec2 transmissionSamplerSize;
	uniform sampler2D transmissionSamplerMap;
	uniform mat4 modelMatrix;
	uniform mat4 projectionMatrix;
	varying vec3 vWorldPosition;
	float w0( float a ) {
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - a + 3.0 ) - 3.0 ) + 1.0 );
	}
	float w1( float a ) {
		return ( 1.0 / 6.0 ) * ( a *  a * ( 3.0 * a - 6.0 ) + 4.0 );
	}
	float w2( float a ){
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - 3.0 * a + 3.0 ) + 3.0 ) + 1.0 );
	}
	float w3( float a ) {
		return ( 1.0 / 6.0 ) * ( a * a * a );
	}
	float g0( float a ) {
		return w0( a ) + w1( a );
	}
	float g1( float a ) {
		return w2( a ) + w3( a );
	}
	float h0( float a ) {
		return - 1.0 + w1( a ) / ( w0( a ) + w1( a ) );
	}
	float h1( float a ) {
		return 1.0 + w3( a ) / ( w2( a ) + w3( a ) );
	}
	vec4 bicubic( sampler2D tex, vec2 uv, vec4 texelSize, float lod ) {
		uv = uv * texelSize.zw + 0.5;
		vec2 iuv = floor( uv );
		vec2 fuv = fract( uv );
		float g0x = g0( fuv.x );
		float g1x = g1( fuv.x );
		float h0x = h0( fuv.x );
		float h1x = h1( fuv.x );
		float h0y = h0( fuv.y );
		float h1y = h1( fuv.y );
		vec2 p0 = ( vec2( iuv.x + h0x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p1 = ( vec2( iuv.x + h1x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p2 = ( vec2( iuv.x + h0x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		vec2 p3 = ( vec2( iuv.x + h1x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		return g0( fuv.y ) * ( g0x * textureLod( tex, p0, lod ) + g1x * textureLod( tex, p1, lod ) ) +
			g1( fuv.y ) * ( g0x * textureLod( tex, p2, lod ) + g1x * textureLod( tex, p3, lod ) );
	}
	vec4 textureBicubic( sampler2D sampler, vec2 uv, float lod ) {
		vec2 fLodSize = vec2( textureSize( sampler, int( lod ) ) );
		vec2 cLodSize = vec2( textureSize( sampler, int( lod + 1.0 ) ) );
		vec2 fLodSizeInv = 1.0 / fLodSize;
		vec2 cLodSizeInv = 1.0 / cLodSize;
		vec4 fSample = bicubic( sampler, uv, vec4( fLodSizeInv, fLodSize ), floor( lod ) );
		vec4 cSample = bicubic( sampler, uv, vec4( cLodSizeInv, cLodSize ), ceil( lod ) );
		return mix( fSample, cSample, fract( lod ) );
	}
	vec3 getVolumeTransmissionRay( const in vec3 n, const in vec3 v, const in float thickness, const in float ior, const in mat4 modelMatrix ) {
		vec3 refractionVector = refract( - v, normalize( n ), 1.0 / ior );
		vec3 modelScale;
		modelScale.x = length( vec3( modelMatrix[ 0 ].xyz ) );
		modelScale.y = length( vec3( modelMatrix[ 1 ].xyz ) );
		modelScale.z = length( vec3( modelMatrix[ 2 ].xyz ) );
		return normalize( refractionVector ) * thickness * modelScale;
	}
	float applyIorToRoughness( const in float roughness, const in float ior ) {
		return roughness * clamp( ior * 2.0 - 2.0, 0.0, 1.0 );
	}
	vec4 getTransmissionSample( const in vec2 fragCoord, const in float roughness, const in float ior ) {
		float lod = log2( transmissionSamplerSize.x ) * applyIorToRoughness( roughness, ior );
		return textureBicubic( transmissionSamplerMap, fragCoord.xy, lod );
	}
	vec3 volumeAttenuation( const in float transmissionDistance, const in vec3 attenuationColor, const in float attenuationDistance ) {
		if ( isinf( attenuationDistance ) ) {
			return vec3( 1.0 );
		} else {
			vec3 attenuationCoefficient = -log( attenuationColor ) / attenuationDistance;
			vec3 transmittance = exp( - attenuationCoefficient * transmissionDistance );			return transmittance;
		}
	}
	vec4 getIBLVolumeRefraction( const in vec3 n, const in vec3 v, const in float roughness, const in vec3 diffuseColor,
		const in vec3 specularColor, const in float specularF90, const in vec3 position, const in mat4 modelMatrix,
		const in mat4 viewMatrix, const in mat4 projMatrix, const in float dispersion, const in float ior, const in float thickness,
		const in vec3 attenuationColor, const in float attenuationDistance ) {
		vec4 transmittedLight;
		vec3 transmittance;
		#ifdef USE_DISPERSION
			float halfSpread = ( ior - 1.0 ) * 0.025 * dispersion;
			vec3 iors = vec3( ior - halfSpread, ior, ior + halfSpread );
			for ( int i = 0; i < 3; i ++ ) {
				vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, iors[ i ], modelMatrix );
				vec3 refractedRayExit = position + transmissionRay;
				vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
				vec2 refractionCoords = ndcPos.xy / ndcPos.w;
				refractionCoords += 1.0;
				refractionCoords /= 2.0;
				vec4 transmissionSample = getTransmissionSample( refractionCoords, roughness, iors[ i ] );
				transmittedLight[ i ] = transmissionSample[ i ];
				transmittedLight.a += transmissionSample.a;
				transmittance[ i ] = diffuseColor[ i ] * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance )[ i ];
			}
			transmittedLight.a /= 3.0;
		#else
			vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, ior, modelMatrix );
			vec3 refractedRayExit = position + transmissionRay;
			vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
			vec2 refractionCoords = ndcPos.xy / ndcPos.w;
			refractionCoords += 1.0;
			refractionCoords /= 2.0;
			transmittedLight = getTransmissionSample( refractionCoords, roughness, ior );
			transmittance = diffuseColor * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance );
		#endif
		vec3 attenuatedColor = transmittance * transmittedLight.rgb;
		vec3 F = EnvironmentBRDF( n, v, specularColor, specularF90, roughness );
		float transmittanceFactor = ( transmittance.r + transmittance.g + transmittance.b ) / 3.0;
		return vec4( ( 1.0 - F ) * attenuatedColor, 1.0 - ( 1.0 - transmittedLight.a ) * transmittanceFactor );
	}
#endif`,uv_pars_fragment:`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	varying vec2 vDiffuseRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_SPECULARMAP
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,uv_pars_vertex:`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	uniform mat3 mapTransform;
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	uniform mat3 alphaMapTransform;
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	uniform mat3 lightMapTransform;
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	uniform mat3 aoMapTransform;
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	uniform mat3 bumpMapTransform;
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	uniform mat3 normalMapTransform;
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_DISPLACEMENTMAP
	uniform mat3 displacementMapTransform;
	varying vec2 vDisplacementMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	uniform mat3 emissiveMapTransform;
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	uniform mat3 metalnessMapTransform;
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	uniform mat3 roughnessMapTransform;
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	uniform mat3 diffuseRoughnessMapTransform;
	varying vec2 vDiffuseRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	uniform mat3 anisotropyMapTransform;
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	uniform mat3 clearcoatMapTransform;
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform mat3 clearcoatNormalMapTransform;
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform mat3 clearcoatRoughnessMapTransform;
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	uniform mat3 sheenColorMapTransform;
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	uniform mat3 sheenRoughnessMapTransform;
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	uniform mat3 iridescenceMapTransform;
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform mat3 iridescenceThicknessMapTransform;
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SPECULARMAP
	uniform mat3 specularMapTransform;
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	uniform mat3 specularColorMapTransform;
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	uniform mat3 specularIntensityMapTransform;
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,uv_vertex:`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	vUv = vec3( uv, 1 ).xy;
#endif
#ifdef USE_MAP
	vMapUv = ( mapTransform * vec3( MAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ALPHAMAP
	vAlphaMapUv = ( alphaMapTransform * vec3( ALPHAMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_LIGHTMAP
	vLightMapUv = ( lightMapTransform * vec3( LIGHTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_AOMAP
	vAoMapUv = ( aoMapTransform * vec3( AOMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_BUMPMAP
	vBumpMapUv = ( bumpMapTransform * vec3( BUMPMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_NORMALMAP
	vNormalMapUv = ( normalMapTransform * vec3( NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_DISPLACEMENTMAP
	vDisplacementMapUv = ( displacementMapTransform * vec3( DISPLACEMENTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_EMISSIVEMAP
	vEmissiveMapUv = ( emissiveMapTransform * vec3( EMISSIVEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_METALNESSMAP
	vMetalnessMapUv = ( metalnessMapTransform * vec3( METALNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ROUGHNESSMAP
	vRoughnessMapUv = ( roughnessMapTransform * vec3( ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	vDiffuseRoughnessMapUv = ( diffuseRoughnessMapTransform * vec3( DIFFUSE_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ANISOTROPYMAP
	vAnisotropyMapUv = ( anisotropyMapTransform * vec3( ANISOTROPYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOATMAP
	vClearcoatMapUv = ( clearcoatMapTransform * vec3( CLEARCOATMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	vClearcoatNormalMapUv = ( clearcoatNormalMapTransform * vec3( CLEARCOAT_NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	vClearcoatRoughnessMapUv = ( clearcoatRoughnessMapTransform * vec3( CLEARCOAT_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCEMAP
	vIridescenceMapUv = ( iridescenceMapTransform * vec3( IRIDESCENCEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	vIridescenceThicknessMapUv = ( iridescenceThicknessMapTransform * vec3( IRIDESCENCE_THICKNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_COLORMAP
	vSheenColorMapUv = ( sheenColorMapTransform * vec3( SHEEN_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	vSheenRoughnessMapUv = ( sheenRoughnessMapTransform * vec3( SHEEN_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULARMAP
	vSpecularMapUv = ( specularMapTransform * vec3( SPECULARMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_COLORMAP
	vSpecularColorMapUv = ( specularColorMapTransform * vec3( SPECULAR_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	vSpecularIntensityMapUv = ( specularIntensityMapTransform * vec3( SPECULAR_INTENSITYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_TRANSMISSIONMAP
	vTransmissionMapUv = ( transmissionMapTransform * vec3( TRANSMISSIONMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_THICKNESSMAP
	vThicknessMapUv = ( thicknessMapTransform * vec3( THICKNESSMAP_UV, 1 ) ).xy;
#endif`,worldpos_vertex:`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,background_vert:`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,background_frag:`uniform sampler2D t2D;
uniform float backgroundIntensity;
varying vec2 vUv;
void main() {
	vec4 texColor = texture2D( t2D, vUv );
	#ifdef DECODE_VIDEO_TEXTURE
		texColor = vec4( mix( pow( texColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), texColor.rgb * 0.0773993808, vec3( lessThanEqual( texColor.rgb, vec3( 0.04045 ) ) ) ), texColor.w );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,backgroundCube_vert:`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,backgroundCube_frag:`uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <envmap_common_pars_fragment>
void main() {
	#ifdef ENVMAP_TYPE_PMREM
		vec4 texColor = textureLod( envMap, backgroundRotation * vWorldDirection, roughnessToMip( backgroundBlurriness ) );
	#else
		vec4 texColor = textureCube( envMap, backgroundRotation * vWorldDirection );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,cube_vert:`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,cube_frag:`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,depth_vert:`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
varying vec2 vHighPrecisionZW;
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vHighPrecisionZW = gl_Position.zw;
}`,depth_frag:`#if DEPTH_PACKING == 3200
	uniform float opacity;
#endif
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
varying vec2 vHighPrecisionZW;
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#if DEPTH_PACKING == 3200
		diffuseColor.a = opacity;
	#endif
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <logdepthbuf_fragment>
	#ifdef USE_REVERSED_DEPTH_BUFFER
		float fragCoordZ = vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ];
	#else
		float fragCoordZ = 0.5 * vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ] + 0.5;
	#endif
	#if DEPTH_PACKING == 3200
		gl_FragColor = vec4( vec3( 1.0 - fragCoordZ ), opacity );
	#elif DEPTH_PACKING == 3201
		gl_FragColor = packDepthToRGBA( fragCoordZ );
	#elif DEPTH_PACKING == 3202
		gl_FragColor = vec4( packDepthToRGB( fragCoordZ ), 1.0 );
	#elif DEPTH_PACKING == 3203
		gl_FragColor = vec4( packDepthToRG( fragCoordZ ), 0.0, 1.0 );
	#endif
}`,distance_vert:`#define DISTANCE
varying vec3 vWorldPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <worldpos_vertex>
	#include <clipping_planes_vertex>
	vWorldPosition = worldPosition.xyz;
}`,distance_frag:`#define DISTANCE
uniform vec3 referencePosition;
uniform float nearDistance;
uniform float farDistance;
varying vec3 vWorldPosition;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	float dist = length( vWorldPosition - referencePosition );
	dist = ( dist - nearDistance ) / ( farDistance - nearDistance );
	dist = saturate( dist );
	gl_FragColor = vec4( dist, 0.0, 0.0, 1.0 );
}`,equirect_vert:`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,equirect_frag:`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,linedashed_vert:`uniform float scale;
attribute float lineDistance;
varying float vLineDistance;
#include <common>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	vLineDistance = scale * lineDistance;
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,linedashed_frag:`uniform vec3 diffuse;
uniform float opacity;
uniform float dashSize;
uniform float totalSize;
varying float vLineDistance;
#include <common>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	if ( mod( vLineDistance, totalSize ) > dashSize ) {
		discard;
	}
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,meshbasic_vert:`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#if defined ( USE_ENVMAP ) || defined ( USE_SKINNING )
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinbase_vertex>
		#include <skinnormal_vertex>
		#include <defaultnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <fog_vertex>
}`,meshbasic_frag:`uniform vec3 diffuse;
uniform float opacity;
#ifndef FLAT_SHADED
	varying vec3 vNormal;
#endif
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		reflectedLight.indirectDiffuse += lightMapTexel.rgb * lightMapIntensity * RECIPROCAL_PI;
	#else
		reflectedLight.indirectDiffuse += vec3( 1.0 );
	#endif
	#include <aomap_fragment>
	reflectedLight.indirectDiffuse *= diffuseColor.rgb;
	vec3 outgoingLight = reflectedLight.indirectDiffuse;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,meshlambert_vert:`#define LAMBERT
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,meshlambert_frag:`#define LAMBERT
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_lambert_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_lambert_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,meshmatcap_vert:`#define MATCAP
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <displacementmap_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
	vViewPosition = - mvPosition.xyz;
}`,meshmatcap_frag:`#define MATCAP
uniform vec3 diffuse;
uniform float opacity;
uniform sampler2D matcap;
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	vec3 viewDir = normalize( vViewPosition );
	vec3 x = normalize( vec3( viewDir.z, 0.0, - viewDir.x ) );
	vec3 y = cross( viewDir, x );
	vec2 uv = vec2( dot( x, normal ), dot( y, normal ) ) * 0.495 + 0.5;
	#ifdef USE_MATCAP
		vec4 matcapColor = texture2D( matcap, uv );
	#else
		vec4 matcapColor = vec4( vec3( mix( 0.2, 0.8, uv.y ) ), 1.0 );
	#endif
	vec3 outgoingLight = diffuseColor.rgb * matcapColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,meshnormal_vert:`#define NORMAL
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	vViewPosition = - mvPosition.xyz;
#endif
}`,meshnormal_frag:`#define NORMAL
uniform float opacity;
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <uv_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 0.0, 0.0, 0.0, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	gl_FragColor = vec4( normalize( normal ) * 0.5 + 0.5, diffuseColor.a );
	#ifdef OPAQUE
		gl_FragColor.a = 1.0;
	#endif
}`,meshphong_vert:`#define PHONG
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,meshphong_frag:`#define PHONG
uniform vec3 diffuse;
uniform vec3 emissive;
uniform vec3 specular;
uniform float shininess;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_phong_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_phong_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + reflectedLight.directSpecular + reflectedLight.indirectSpecular + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,meshphysical_vert:`#define STANDARD
varying vec3 vViewPosition;
#ifdef USE_TRANSMISSION
	varying vec3 vWorldPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
#ifdef USE_TRANSMISSION
	vWorldPosition = worldPosition.xyz;
#endif
}`,meshphysical_frag:`#define STANDARD
#ifdef PHYSICAL
	#define IOR
	#define USE_SPECULAR
#endif
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float roughness;
uniform float metalness;
uniform float opacity;
#ifdef IOR
	uniform float ior;
#endif
#ifdef USE_SPECULAR
	uniform float specularIntensity;
	uniform vec3 specularColor;
	#ifdef USE_SPECULAR_COLORMAP
		uniform sampler2D specularColorMap;
	#endif
	#ifdef USE_SPECULAR_INTENSITYMAP
		uniform sampler2D specularIntensityMap;
	#endif
#endif
#ifdef USE_CLEARCOAT
	uniform float clearcoat;
	uniform float clearcoatRoughness;
#endif
#ifdef USE_DIFFUSE_ROUGHNESS
	uniform float diffuseRoughness;
	#ifdef USE_DIFFUSE_ROUGHNESSMAP
		uniform sampler2D diffuseRoughnessMap;
	#endif
#endif
#ifdef USE_DISPERSION
	uniform float dispersion;
#endif
#ifdef USE_RETROREFLECTION
	uniform float retroreflectivity;
#endif
#ifdef USE_IRIDESCENCE
	uniform float iridescence;
	uniform float iridescenceIOR;
	uniform float iridescenceThicknessMinimum;
	uniform float iridescenceThicknessMaximum;
#endif
#ifdef USE_SHEEN
	uniform vec3 sheenColor;
	uniform float sheenRoughness;
	#ifdef USE_SHEEN_COLORMAP
		uniform sampler2D sheenColorMap;
	#endif
	#ifdef USE_SHEEN_ROUGHNESSMAP
		uniform sampler2D sheenRoughnessMap;
	#endif
#endif
#ifdef USE_ANISOTROPY
	uniform vec2 anisotropyVector;
	#ifdef USE_ANISOTROPYMAP
		uniform sampler2D anisotropyMap;
	#endif
#endif
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <iridescence_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_physical_pars_fragment>
#include <transmission_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <clearcoat_pars_fragment>
#include <iridescence_pars_fragment>
#include <roughnessmap_pars_fragment>
#include <metalnessmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <roughnessmap_fragment>
	#include <metalnessmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <clearcoat_normal_fragment_begin>
	#include <clearcoat_normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_physical_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 totalDiffuse = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse;
	vec3 totalSpecular = reflectedLight.directSpecular + reflectedLight.indirectSpecular;
	#include <transmission_fragment>
	vec3 outgoingLight = totalDiffuse + totalSpecular + totalEmissiveRadiance;
	#ifdef USE_SHEEN
 
		outgoingLight = outgoingLight + sheenSpecularDirect + sheenSpecularIndirect;
 
 	#endif
	#ifdef USE_CLEARCOAT
		float dotNVcc = saturate( dot( geometryClearcoatNormal, geometryViewDir ) );
		vec3 Fcc = F_Schlick( material.clearcoatF0, material.clearcoatF90, dotNVcc );
		outgoingLight = outgoingLight * ( 1.0 - material.clearcoat * Fcc ) + ( clearcoatSpecularDirect + clearcoatSpecularIndirect ) * material.clearcoat;
	#endif
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,meshtoon_vert:`#define TOON
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,meshtoon_frag:`#define TOON
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <gradientmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_toon_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_toon_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,points_vert:`uniform float size;
uniform float scale;
#include <common>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
#ifdef USE_POINTS_UV
	varying vec2 vUv;
	uniform mat3 uvTransform;
#endif
void main() {
	#ifdef USE_POINTS_UV
		vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	#endif
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	gl_PointSize = size;
	#ifdef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) gl_PointSize *= ( scale / - mvPosition.z );
	#endif
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <fog_vertex>
}`,points_frag:`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <color_pars_fragment>
#include <map_particle_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_particle_fragment>
	#include <color_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,shadow_vert:`#include <common>
#include <batching_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <shadowmap_pars_vertex>
void main() {
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,shadow_frag:`uniform vec3 color;
uniform float opacity;
#include <common>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <logdepthbuf_pars_fragment>
#include <shadowmap_pars_fragment>
#include <shadowmask_pars_fragment>
void main() {
	#include <logdepthbuf_fragment>
	gl_FragColor = vec4( color, opacity * ( 1.0 - getShadowMask() ) );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,sprite_vert:`uniform float rotation;
uniform vec2 center;
#include <common>
#include <uv_pars_vertex>
#include <fog_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	vec4 mvPosition = modelViewMatrix[ 3 ];
	vec2 scale = vec2( length( modelMatrix[ 0 ].xyz ), length( modelMatrix[ 1 ].xyz ) );
	#ifndef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) scale *= - mvPosition.z;
	#endif
	vec2 alignedPosition = ( position.xy - ( center - vec2( 0.5 ) ) ) * scale;
	vec2 rotatedPosition;
	rotatedPosition.x = cos( rotation ) * alignedPosition.x - sin( rotation ) * alignedPosition.y;
	rotatedPosition.y = sin( rotation ) * alignedPosition.x + cos( rotation ) * alignedPosition.y;
	mvPosition.xy += rotatedPosition;
	gl_Position = projectionMatrix * mvPosition;
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,sprite_frag:`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
}`},X={common:{diffuse:{value:new K(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new J},alphaMap:{value:null},alphaMapTransform:{value:new J},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new J}},envmap:{envMap:{value:null},envMapRotation:{value:new J},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new J}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new J}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new J},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new J},normalScale:{value:new rt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new J},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new J}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new J}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new J}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new K(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]}},points:{diffuse:{value:new K(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new J},alphaTest:{value:0},uvTransform:{value:new J}},sprite:{diffuse:{value:new K(16777215)},opacity:{value:1},center:{value:new rt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new J},alphaMap:{value:null},alphaMapTransform:{value:new J},alphaTest:{value:0}}},Tn={basic:{uniforms:I([X.common,X.specularmap,X.envmap,X.aomap,X.lightmap,X.fog]),vertexShader:Y.meshbasic_vert,fragmentShader:Y.meshbasic_frag},lambert:{uniforms:I([X.common,X.specularmap,X.envmap,X.aomap,X.lightmap,X.emissivemap,X.bumpmap,X.normalmap,X.displacementmap,X.fog,X.lights,{emissive:{value:new K(0)},envMapIntensity:{value:1}}]),vertexShader:Y.meshlambert_vert,fragmentShader:Y.meshlambert_frag},phong:{uniforms:I([X.common,X.specularmap,X.envmap,X.aomap,X.lightmap,X.emissivemap,X.bumpmap,X.normalmap,X.displacementmap,X.fog,X.lights,{emissive:{value:new K(0)},specular:{value:new K(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:Y.meshphong_vert,fragmentShader:Y.meshphong_frag},standard:{uniforms:I([X.common,X.envmap,X.aomap,X.lightmap,X.emissivemap,X.bumpmap,X.normalmap,X.displacementmap,X.roughnessmap,X.metalnessmap,X.fog,X.lights,{emissive:{value:new K(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Y.meshphysical_vert,fragmentShader:Y.meshphysical_frag},toon:{uniforms:I([X.common,X.aomap,X.lightmap,X.emissivemap,X.bumpmap,X.normalmap,X.displacementmap,X.gradientmap,X.fog,X.lights,{emissive:{value:new K(0)}}]),vertexShader:Y.meshtoon_vert,fragmentShader:Y.meshtoon_frag},matcap:{uniforms:I([X.common,X.bumpmap,X.normalmap,X.displacementmap,X.fog,{matcap:{value:null}}]),vertexShader:Y.meshmatcap_vert,fragmentShader:Y.meshmatcap_frag},points:{uniforms:I([X.points,X.fog]),vertexShader:Y.points_vert,fragmentShader:Y.points_frag},dashed:{uniforms:I([X.common,X.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Y.linedashed_vert,fragmentShader:Y.linedashed_frag},depth:{uniforms:I([X.common,X.displacementmap]),vertexShader:Y.depth_vert,fragmentShader:Y.depth_frag},normal:{uniforms:I([X.common,X.bumpmap,X.normalmap,X.displacementmap,{opacity:{value:1}}]),vertexShader:Y.meshnormal_vert,fragmentShader:Y.meshnormal_frag},sprite:{uniforms:I([X.sprite,X.fog]),vertexShader:Y.sprite_vert,fragmentShader:Y.sprite_frag},background:{uniforms:{uvTransform:{value:new J},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Y.background_vert,fragmentShader:Y.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new J}},vertexShader:Y.backgroundCube_vert,fragmentShader:Y.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Y.cube_vert,fragmentShader:Y.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Y.equirect_vert,fragmentShader:Y.equirect_frag},distance:{uniforms:I([X.common,X.displacementmap,{referencePosition:{value:new q},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Y.distance_vert,fragmentShader:Y.distance_frag},shadow:{uniforms:I([X.lights,X.fog,{color:{value:new K(0)},opacity:{value:1}}]),vertexShader:Y.shadow_vert,fragmentShader:Y.shadow_frag}};Tn.physical={uniforms:I([Tn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new J},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new J},clearcoatNormalScale:{value:new rt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new J},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new J},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new J},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new J},sheen:{value:0},sheenColor:{value:new K(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new J},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new J},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new J},transmissionSamplerSize:{value:new rt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new J},attenuationDistance:{value:0},attenuationColor:{value:new K(0)},specularColor:{value:new K(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new J},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new J},anisotropyVector:{value:new rt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new J}}]),vertexShader:Y.meshphysical_vert,fragmentShader:Y.meshphysical_frag};var En={r:0,b:0,g:0},Dn=new wt,On=new J;On.set(-1,0,0,0,1,0,0,0,1);function kn(e,t,n,r,i,a){let o=new K(0),s=i===!0?0:1,c,l,u=null,d=0,f=null;function p(e){let n=e.isScene===!0?e.background:null;if(n&&n.isTexture){let r=e.backgroundBlurriness>0;n=t.get(n,r)}return n}function m(t){let r=!1,i=p(t);i===null?g(o,s):i&&i.isColor&&(g(i,1),r=!0);let c=e.xr.getEnvironmentBlendMode();c===`additive`?n.buffers.color.setClear(0,0,0,1,a):c===`alpha-blend`&&n.buffers.color.setClear(0,0,0,0,a),(e.autoClear||r)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil))}function h(t,n){let i=p(n);i&&i.isCubeTexture?(l===void 0&&(l=new lt(new It(1,1,1),new A({name:`BackgroundCubeMaterial`,uniforms:$t(Tn.backgroundCube.uniforms),vertexShader:Tn.backgroundCube.vertexShader,fragmentShader:Tn.backgroundCube.fragmentShader,side:1,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute(`normal`),l.geometry.deleteAttribute(`uv`),l.onBeforeRender=function(e,t,n){this.matrixWorld.copyPosition(n.matrixWorld)},Object.defineProperty(l.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),r.update(l)),l.material.uniforms.envMap.value=i,l.material.uniforms.backgroundBlurriness.value=n.backgroundBlurriness,l.material.uniforms.backgroundIntensity.value=n.backgroundIntensity,l.material.uniforms.backgroundRotation.value.setFromMatrix4(Dn.makeRotationFromEuler(n.backgroundRotation)).transpose(),i.isRenderTargetTexture===!1&&l.material.uniforms.backgroundRotation.value.premultiply(On),l.material.toneMapped=at.getTransfer(i.colorSpace)!==H,(u!==i||d!==i.version||f!==e.toneMapping)&&(l.material.needsUpdate=!0,u=i,d=i.version,f=e.toneMapping),l.layers.enableAll(),t.unshift(l,l.geometry,l.material,0,0,null)):i&&i.isTexture&&(c===void 0&&(c=new lt(new ve(2,2),new A({name:`BackgroundMaterial`,uniforms:$t(Tn.background.uniforms),vertexShader:Tn.background.vertexShader,fragmentShader:Tn.background.fragmentShader,side:0,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute(`normal`),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),r.update(c)),c.material.uniforms.t2D.value=i,c.material.uniforms.backgroundIntensity.value=n.backgroundIntensity,c.material.toneMapped=at.getTransfer(i.colorSpace)!==H,i.matrixAutoUpdate===!0&&i.updateMatrix(),c.material.uniforms.uvTransform.value.copy(i.matrix),(u!==i||d!==i.version||f!==e.toneMapping)&&(c.material.needsUpdate=!0,u=i,d=i.version,f=e.toneMapping),c.layers.enableAll(),t.unshift(c,c.geometry,c.material,0,0,null))}function g(t,r){t.getRGB(En,G(e)),n.buffers.color.setClear(En.r,En.g,En.b,r,a)}function _(){l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0)}return{getClearColor:function(){return o},setClearColor:function(e,t=1){o.set(e),s=t,g(o,s)},getClearAlpha:function(){return s},setClearAlpha:function(e){s=e,g(o,s)},render:m,addToRenderList:h,dispose:_}}function An(e,t){let n=e.getParameter(e.MAX_VERTEX_ATTRIBS),r={},i=f(null),a=i,o=!1;function s(n,r,i,s,c){let u=!1,f=d(n,s,i,r);a!==f&&(a=f,l(a.object)),u=p(n,s,i,c),u&&m(n,s,i,c),c!==null&&t.update(c,e.ELEMENT_ARRAY_BUFFER),(u||o)&&(o=!1,b(n,r,i,s),c!==null&&e.bindBuffer(e.ELEMENT_ARRAY_BUFFER,t.get(c).buffer))}function c(){return e.createVertexArray()}function l(t){return e.bindVertexArray(t)}function u(t){return e.deleteVertexArray(t)}function d(e,t,n,i){let a=i.wireframe===!0,o=r[t.id];o===void 0&&(o={},r[t.id]=o);let s=e.isInstancedMesh===!0?e.id:0,l=o[s];l===void 0&&(l={},o[s]=l);let u=l[n.id];u===void 0&&(u={},l[n.id]=u);let d=u[a];return d===void 0&&(d=f(c()),u[a]=d),d}function f(e){let t=[],r=[],i=[];for(let e=0;e<n;e++)t[e]=0,r[e]=0,i[e]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:t,enabledAttributes:r,attributeDivisors:i,object:e,attributes:{},index:null}}function p(e,t,n,r){let i=a.attributes,o=t.attributes,s=0,c=n.getAttributes();for(let t in c)if(c[t].location>=0){let n=i[t],r=o[t];if(r===void 0&&(t===`instanceMatrix`&&e.instanceMatrix&&(r=e.instanceMatrix),t===`instanceColor`&&e.instanceColor&&(r=e.instanceColor)),n===void 0||n.attribute!==r||r&&n.data!==r.data)return!0;s++}return a.attributesNum!==s||a.index!==r}function m(e,t,n,r){let i={},o=t.attributes,s=0,c=n.getAttributes();for(let t in c)if(c[t].location>=0){let n=o[t];n===void 0&&(t===`instanceMatrix`&&e.instanceMatrix&&(n=e.instanceMatrix),t===`instanceColor`&&e.instanceColor&&(n=e.instanceColor));let r={};r.attribute=n,n&&n.data&&(r.data=n.data),i[t]=r,s++}a.attributes=i,a.attributesNum=s,a.index=r}function h(){let e=a.newAttributes;for(let t=0,n=e.length;t<n;t++)e[t]=0}function g(e){_(e,0)}function _(t,n){let r=a.newAttributes,i=a.enabledAttributes,o=a.attributeDivisors;r[t]=1,i[t]===0&&(e.enableVertexAttribArray(t),i[t]=1),o[t]!==n&&(e.vertexAttribDivisor(t,n),o[t]=n)}function v(){let t=a.newAttributes,n=a.enabledAttributes;for(let r=0,i=n.length;r<i;r++)n[r]!==t[r]&&(e.disableVertexAttribArray(r),n[r]=0)}function y(t,n,r,i,a,o,s){s===!0?e.vertexAttribIPointer(t,n,r,a,o):e.vertexAttribPointer(t,n,r,i,a,o)}function b(n,r,i,a){h();let o=a.attributes,s=i.getAttributes(),c=r.defaultAttributeValues;for(let r in s){let i=s[r];if(i.location>=0){let s=o[r];if(s===void 0&&(r===`instanceMatrix`&&n.instanceMatrix&&(s=n.instanceMatrix),r===`instanceColor`&&n.instanceColor&&(s=n.instanceColor)),s!==void 0){let r=s.normalized,o=s.itemSize,c=t.get(s);if(c===void 0)continue;let l=c.buffer,u=c.type,d=c.bytesPerElement,f=u===e.INT||u===e.UNSIGNED_INT||s.gpuType===1013;if(s.isInterleavedBufferAttribute){let t=s.data,c=t.isInterleavedBuffer===!0?t.stride:t.itemSize,p=s.offset;if(t.isInstancedInterleavedBuffer||t.isInstancedBufferAttribute){for(let e=0;e<i.locationSize;e++)_(i.location+e,t.meshPerAttribute);n.isInstancedMesh!==!0&&a._maxInstanceCount===void 0&&(a._maxInstanceCount=t.meshPerAttribute*t.count)}else for(let e=0;e<i.locationSize;e++)g(i.location+e);e.bindBuffer(e.ARRAY_BUFFER,l);for(let e=0;e<i.locationSize;e++)y(i.location+e,o/i.locationSize,u,r,c*d,(p+o/i.locationSize*e)*d,f)}else{if(s.isInstancedBufferAttribute){for(let e=0;e<i.locationSize;e++)_(i.location+e,s.meshPerAttribute);n.isInstancedMesh!==!0&&a._maxInstanceCount===void 0&&(a._maxInstanceCount=s.meshPerAttribute*s.count)}else for(let e=0;e<i.locationSize;e++)g(i.location+e);e.bindBuffer(e.ARRAY_BUFFER,l);for(let e=0;e<i.locationSize;e++)y(i.location+e,o/i.locationSize,u,r,o*d,o/i.locationSize*e*d,f)}}else if(c!==void 0){let t=c[r];if(t!==void 0)switch(t.length){case 2:e.vertexAttrib2fv(i.location,t);break;case 3:e.vertexAttrib3fv(i.location,t);break;case 4:e.vertexAttrib4fv(i.location,t);break;default:e.vertexAttrib1fv(i.location,t)}}}}v()}function x(){T();for(let e in r){let t=r[e];for(let e in t){let n=t[e];for(let e in n){let t=n[e];for(let e in t)u(t[e].object),delete t[e];delete n[e]}}delete r[e]}}function S(e){if(r[e.id]===void 0)return;let t=r[e.id];for(let e in t){let n=t[e];for(let e in n){let t=n[e];for(let e in t)u(t[e].object),delete t[e];delete n[e]}}delete r[e.id]}function C(e){for(let t in r){let n=r[t];for(let t in n){let r=n[t];if(r[e.id]===void 0)continue;let i=r[e.id];for(let e in i)u(i[e].object),delete i[e];delete r[e.id]}}}function w(e){for(let t in r){let n=r[t],i=e.isInstancedMesh===!0?e.id:0,a=n[i];if(a!==void 0){for(let e in a){let t=a[e];for(let e in t)u(t[e].object),delete t[e];delete a[e]}delete n[i],Object.keys(n).length===0&&delete r[t]}}}function T(){E(),o=!0,a!==i&&(a=i,l(a.object))}function E(){i.geometry=null,i.program=null,i.wireframe=!1}return{setup:s,reset:T,resetDefaultState:E,dispose:x,releaseStatesOfGeometry:S,releaseStatesOfObject:w,releaseStatesOfProgram:C,initAttributes:h,enableAttribute:g,disableUnusedAttributes:v}}function jn(e,t,n){let r;function i(e){r=e}function a(t,i){e.drawArrays(r,t,i),n.update(i,r,1)}function o(t,i,a){a!==0&&(e.drawArraysInstanced(r,t,i,a),n.update(i,r,a))}function s(e,i,a){if(a===0)return;t.get(`WEBGL_multi_draw`).multiDrawArraysWEBGL(r,e,0,i,0,a);let o=0;for(let e=0;e<a;e++)o+=i[e];n.update(o,r,1)}this.setMode=i,this.render=a,this.renderInstances=o,this.renderMultiDraw=s}function Mn(e,t,n,r){let i;function a(){if(i!==void 0)return i;if(t.has(`EXT_texture_filter_anisotropic`)===!0){let n=t.get(`EXT_texture_filter_anisotropic`);i=e.getParameter(n.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else i=0;return i}function o(t){return t===1023||r.convert(t)===e.getParameter(e.IMPLEMENTATION_COLOR_READ_FORMAT)}function s(n){let i=n===1016&&(t.has(`EXT_color_buffer_half_float`)||t.has(`EXT_color_buffer_float`));return!(n!==1009&&n!==1015&&!i&&r.convert(n)!==e.getParameter(e.IMPLEMENTATION_COLOR_READ_TYPE))}function c(t){if(t===`highp`){if(e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.HIGH_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.HIGH_FLOAT).precision>0)return`highp`;t=`mediump`}return t===`mediump`&&e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.MEDIUM_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.MEDIUM_FLOAT).precision>0?`mediump`:`lowp`}let l=n.precision===void 0?`highp`:n.precision,u=c(l);u!==l&&(_t(`WebGLRenderer:`,l,`not supported, using`,u,`instead.`),l=u);let d=n.reversedDepthBuffer===!0&&t.has(`EXT_clip_control`),f=n.logarithmicDepthBuffer===!0&&d===!1;n.reversedDepthBuffer===!0&&d===!1&&_t(`WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer.`),n.logarithmicDepthBuffer===!0&&d===!0&&_t(`WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.`);let p=e.getParameter(e.MAX_TEXTURE_IMAGE_UNITS),m=e.getParameter(e.MAX_VERTEX_TEXTURE_IMAGE_UNITS),h=e.getParameter(e.MAX_TEXTURE_SIZE),g=e.getParameter(e.MAX_CUBE_MAP_TEXTURE_SIZE),_=e.getParameter(e.MAX_VERTEX_ATTRIBS),v=e.getParameter(e.MAX_VERTEX_UNIFORM_VECTORS),y=e.getParameter(e.MAX_VARYING_VECTORS),b=e.getParameter(e.MAX_FRAGMENT_UNIFORM_VECTORS),x=e.getParameter(e.MAX_SAMPLES),S=e.getParameter(e.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:a,getMaxPrecision:c,textureFormatReadable:o,textureTypeReadable:s,precision:l,logarithmicDepthBuffer:f,reversedDepthBuffer:d,maxTextures:p,maxVertexTextures:m,maxTextureSize:h,maxCubemapSize:g,maxAttributes:_,maxVertexUniforms:v,maxVaryings:y,maxFragmentUniforms:b,maxSamples:x,samples:S}}function Nn(e){let t=this,n=null,r=0,i=!1,a=!1,o=new ge,s=new J,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(e,t){let n=e.length!==0||t||r!==0||i;return i=t,r=e.length,n},this.beginShadows=function(){a=!0,u(null)},this.endShadows=function(){a=!1},this.setGlobalState=function(e,t){n=u(e,t,0)},this.setState=function(t,o,s){let d=t.clippingPlanes,f=t.clipIntersection,p=t.clipShadows,m=e.get(t);if(!i||d===null||d.length===0||a&&!p)a?u(null):l();else{let e=a?0:r,t=e*4,i=m.clippingState||null;c.value=i,i=u(d,o,t,s);for(let e=0;e!==t;++e)i[e]=n[e];m.clippingState=i,this.numIntersection=f?this.numPlanes:0,this.numPlanes+=e}};function l(){c.value!==n&&(c.value=n,c.needsUpdate=r>0),t.numPlanes=r,t.numIntersection=0}function u(e,n,r,i){let a=e===null?0:e.length,l=null;if(a!==0){if(l=c.value,i!==!0||l===null){let t=r+a*4,i=n.matrixWorldInverse;s.getNormalMatrix(i),(l===null||l.length<t)&&(l=new Float32Array(t));for(let t=0,n=r;t!==a;++t,n+=4)o.copy(e[t]).applyMatrix4(i,s),o.normal.toArray(l,n),l[n+3]=o.constant}c.value=l,c.needsUpdate=!0}return t.numPlanes=a,t.numIntersection=0,l}}var Pn=class extends Ue{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},r=[n,n,n,n,n,n];this.texture=new qe(r),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

				varying vec3 vWorldDirection;

				vec3 transformDirection( in vec3 dir, in mat4 matrix ) {

					return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );

				}

				void main() {

					vWorldDirection = transformDirection( position, modelMatrix );

					#include <begin_vertex>
					#include <project_vertex>

				}
			`,fragmentShader:`

				uniform sampler2D tEquirect;

				varying vec3 vWorldDirection;

				#include <common>

				void main() {

					vec3 direction = normalize( vWorldDirection );

					vec2 sampleUV = equirectUv( direction );

					gl_FragColor = texture2D( tEquirect, sampleUV );

				}
			`},r=new It(5,5,5),i=new A({name:`CubemapFromEquirect`,uniforms:$t(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:1,blending:0});i.uniforms.tEquirect.value=t;let a=new lt(r,i),o=t.minFilter;return t.minFilter===1008&&(t.minFilter=dt),new Ht(1,10,this).update(e,a),t.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(e,t=!0,n=!0,r=!0){let i=e.getRenderTarget();for(let i=0;i<6;i++)e.setRenderTarget(this,i),e.clear(t,n,r);e.setRenderTarget(i)}},Fn=256,In=3,Ln=20,Rn=256,zn=16,Bn=3,Vn=new q,Hn=new K,Un=class e{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeCamera=new Ht(1,10,null),this._boxMesh=new lt(new It(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,n=.1,r=100,i={}){let{size:a=256,position:o=Vn}=i,s=this._renderer;this._setSize(a);let c=this._allocateTarget(),l=this._getSourceTarget(!0);t>0&&(l.texture.mipmapsAutoUpdate=!1);let u=s.autoClear,d=s.autoClearColor,f=s.autoClearDepth,p=s.autoClearStencil,m=e.background;s.autoClear=!0,s.autoClearColor=!0,s.autoClearDepth=!0,s.autoClearStencil=!0,m===null&&(e.background=s.getClearColor(Hn));let h=new Ht(n,r,l);return h.position.copy(o),h.update(s,e),s.autoClear=u,s.autoClearColor=d,s.autoClearDepth=f,s.autoClearStencil=p,e.background=m,t>0&&(l.texture.mipmapsAutoUpdate=!0,this._blur(c,t)),this._applyPMREM(c),c}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Xn(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Yn(),this._compileMaterial(this._equirectMaterial))}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._boxMesh.geometry.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(Fn,N(e))}_fromTexture(e,t){e.mapping===301||e.mapping===302?this._setSize(e.image.length===0?Fn:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);let n=t||this._allocateTarget();return this._textureToCubemap(e),this._applyPMREM(n),n}_allocateTarget(){let e=this._cubeSize,t=Wn(e,!1,!1),n=Math.log2(e)-In;for(let r=0;r<=n;r++)t.texture.mipmaps.push({width:e>>r,height:e>>r});return t.texture.name=`PMREM`,t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){let t=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==t||e&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=Wn(t,!0,e)),this._sourceTarget}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}_renderCube(e,t,n){let r=this._boxMesh,i=this._cubeCamera;r.material=n,i.renderTarget=e,i.activeMipmapLevel=t;let a=e.width>>t;e.viewport.set(0,0,a,a),i.update(this._renderer,r),e.viewport.set(0,0,e.width,e.height)}_textureToCubemap(e){let t;e.mapping===301||e.mapping===302?(this._cubemapMaterial===null&&(this._cubemapMaterial=Xn()),t=this._cubemapMaterial,t.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=Yn()),t=this._equirectMaterial),t.uniforms.envMap.value=e,this._renderCube(this._getSourceTarget(),0,t)}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=Kn(),this._integrationMaterial=qn());let n=this._cubeSize,r=t.texture.mipmaps.length-1,i=this._ggxMaterial.uniforms;i.envMap.value=this._sourceTarget.texture;let a=this._integrationMaterial.uniforms;a.envMap.value=this._sourceTarget.texture,a.sourceLod.value=Math.log2(n/zn);for(let o=0;o<=r;o++){let s=e.lodToRoughness(o,r);if(o>r-Bn)a.roughness.value=s,this._renderCube(t,o,this._integrationMaterial);else{let e=s>0?Math.log2(n)+.5*Math.log2(6/(Rn*s**4))+.5:0;i.roughness.value=s,i.lodBias.value=e,this._renderCube(t,o,this._ggxMaterial)}}}_blur(e,t){this._blurMaterial===null&&(this._blurMaterial=Jn());let n=this._blurMaterial,r=n.uniforms,i=this._sourceTarget;r.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,r.envMap.value=i.texture,this._renderCube(e,0,n),r.envMap.value=e.texture,this._renderCube(i,0,n)}};function Wn(e,t,n){return new Pn(e,{minFilter:Ke,generateMipmaps:t,type:k,colorSpace:Lt,depthBuffer:n})}function Gn(e,t,n){return new A({name:e,uniforms:t,vertexShader:Y.cube_vert,fragmentShader:n,side:1,blending:0,depthTest:!1,depthWrite:!1})}function Kn(){return Gn(`PMREMGGXConvolution`,{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${Rn}u

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float roughness;
		uniform float lodBias;

		#include <common>

		// Van der Corput radical inverse
		float radicalInverse_VdC( uint bits ) {

			bits = ( bits << 16u ) | ( bits >> 16u );
			bits = ( ( bits & 0x55555555u ) << 1u ) | ( ( bits & 0xAAAAAAAAu ) >> 1u );
			bits = ( ( bits & 0x33333333u ) << 2u ) | ( ( bits & 0xCCCCCCCCu ) >> 2u );
			bits = ( ( bits & 0x0F0F0F0Fu ) << 4u ) | ( ( bits & 0xF0F0F0F0u ) >> 4u );
			bits = ( ( bits & 0x00FF00FFu ) << 8u ) | ( ( bits & 0xFF00FF00u ) >> 8u );
			return float( bits ) * 2.3283064365386963e-10; // / 0x100000000

		}

		// Hammersley sequence
		vec2 hammersley( uint i, uint N ) {

			return vec2( float( i ) / float( N ), radicalInverse_VdC( i ) );

		}

		void main() {

			vec3 N = normalize( vWorldDirection );

			// For very low roughness, just sample the environment directly
			if ( roughness < 0.001 ) {

				gl_FragColor = vec4( textureLod( envMap, N, 0.0 ).rgb, 1.0 );
				return;

			}

			float alpha = roughness * roughness;
			float alpha2 = alpha * alpha;

			// Tangent space basis for VNDF sampling
			vec3 up = abs( N.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
			vec3 tangent = normalize( cross( up, N ) );
			vec3 bitangent = cross( N, tangent );

			vec3 prefilteredColor = vec3( 0.0 );
			float totalWeight = 0.0;

			for ( uint i = 0u; i < GGX_SAMPLES; i ++ ) {

				vec2 Xi = hammersley( i, GGX_SAMPLES );

				// With V = N, sample the reflected direction directly.
				float invQ = 1.0 / ( 1.0 - Xi.x + alpha2 * Xi.x );
				float NdotL = ( 1.0 - Xi.x - alpha2 * Xi.x ) * invQ;

				if ( NdotL > 0.0 ) {

					float phi = 2.0 * PI * Xi.y;
					float sinTheta = 2.0 * alpha * sqrt( Xi.x * ( 1.0 - Xi.x ) ) * invQ;
					vec3 L = N * NdotL + ( tangent * cos( phi ) + bitangent * sin( phi ) ) * sinTheta;

					// Match the source mip to the sample's solid angle. The terms
					// independent of the sample are precomputed in lodBias.
					float d = alpha2 * invQ;
					float lod = max( log2( d ) + lodBias, 0.0 );

					// Weight by NdotL for the split-sum approximation
					prefilteredColor += textureLod( envMap, L, lod ).rgb * NdotL;
					totalWeight += NdotL;

				}

			}

			gl_FragColor = vec4( prefilteredColor / totalWeight, 1.0 );

		}
	`)}function qn(){return Gn(`PMREMGGXIntegration`,{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:zn}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float roughness;
		uniform float sourceLod;
		uniform int sourceSize;

		void main() {

			vec3 N = normalize( vWorldDirection );

			float alpha = roughness * roughness;
			float alpha2 = alpha * alpha;

			float texelSize = 2.0 / float( sourceSize );

			vec3 prefilteredColor = vec3( 0.0 );
			float totalWeight = 0.0;

			// Pair opposite texels: only the one in N's hemisphere contributes.
			for ( int face = 0; face < 3; face ++ ) {

				for ( int y = 0; y < sourceSize; y ++ ) {

					for ( int x = 0; x < sourceSize; x ++ ) {

						vec2 uv = ( vec2( x, y ) + 0.5 ) * texelSize - 1.0;
						vec3 texelDirection = face == 0 ? vec3( 1.0, uv ) : ( face == 1 ? vec3( uv.x, 1.0, uv.y ) : vec3( uv, 1.0 ) );

						float invDistance = inversesqrt( 1.0 + dot( uv, uv ) );
						float NdotL = dot( N, texelDirection );
						texelDirection *= NdotL < 0.0 ? - 1.0 : 1.0;
						NdotL = abs( NdotL ) * invDistance;

						// With V = N, NdotH squared is ( 1 + NdotL ) / 2. Common factors
						// in the GGX distribution and texel solid angle cancel when normalized.
						float d = 1.0 + alpha2 + ( alpha2 - 1.0 ) * NdotL;
						float weight = NdotL * invDistance * invDistance * invDistance / ( d * d );

						prefilteredColor += textureLod( envMap, texelDirection, sourceLod ).rgb * weight;
						totalWeight += weight;

					}

				}

			}

			gl_FragColor = vec4( prefilteredColor / totalWeight, 1.0 );

		}
	`)}function Jn(){return Gn(`PMREMSphericalGaussianBlur`,{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${Ln}
		#define GOLDEN_ANGLE 2.39996322973

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float sigma;

		#include <common>

		void main() {

			vec3 outputDirection = normalize( vWorldDirection );

			vec3 up = abs( outputDirection.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
			vec3 tangent = normalize( cross( up, outputDirection ) );
			vec3 bitangent = cross( outputDirection, tangent );

			// Truncate the kernel at three standard deviations or at the antipode.
			float thetaMax = min( 3.0 * sigma, PI );
			float truncation = 1.0 - exp( - 0.5 * thetaMax * thetaMax / ( sigma * sigma ) );

			vec3 accumColor = vec3( 0.0 );
			float accumWeight = 0.0;

			for ( int i = 0; i < SAMPLES; i ++ ) {

				// Stratified inverse-CDF sampling of the Gaussian, placed on a golden-angle spiral.
				float stratum = ( float( i ) + 0.5 ) / float( SAMPLES );
				float theta = sigma * sqrt( - 2.0 * log( 1.0 - stratum * truncation ) );
				float phi = float( i ) * GOLDEN_ANGLE;

				vec3 offset = cos( phi ) * tangent + sin( phi ) * bitangent;
				vec3 sampleDirection = cos( theta ) * outputDirection + sin( theta ) * offset;

				// Correct the planar sample density to solid angle.
				float weight = sin( theta ) / theta;

				accumColor += weight * textureLod( envMap, sampleDirection, 0.0 ).rgb;
				accumWeight += weight;

			}

			gl_FragColor = vec4( accumColor / accumWeight, 1.0 );

		}
	`)}function Yn(){return Gn(`PMREMEquirectangularToCubemap`,{envMap:{value:null}},`

		varying vec3 vWorldDirection;

		uniform sampler2D envMap;

		#include <common>

		void main() {

			// Average four subpixel samples to preserve small, bright features.
			vec3 direction = normalize( vWorldDirection );
			vec3 dx = dFdx( direction ) * 0.25;
			vec3 dy = dFdy( direction ) * 0.25;

			vec3 color = textureLod( envMap, equirectUv( normalize( direction - dx - dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction + dx - dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction - dx + dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction + dx + dy ) ), 0.0 ).rgb;
			gl_FragColor = vec4( color * 0.25, 1.0 );

		}
	`)}function Xn(){return Gn(`PMREMCubemapToCubemap`,{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureCube( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) ).rgb, 1.0 );

		}
	`)}function Zn(e){let t=new WeakMap,n=new WeakMap,r=null;function i(e,t=!1){return e==null?null:t?o(e):a(e)}function a(n){if(n&&n.isTexture){let r=n.mapping;if(r===303||r===304){if(t.has(n)){let e=t.get(n).texture;return s(e,n.mapping)}{let r=n.image;if(r&&r.height>0){let i=new Pn(r.height);return i.fromEquirectangularTexture(e,n),t.set(n,i),n.addEventListener(`dispose`,l),s(i.texture,n.mapping)}return null}}}return n}function o(t){if(t&&t.isTexture&&t.isPMREMTexture!==!0){let i=t.mapping,a=i===303||i===304,o=i===301||i===302;if(a||o){let i=n.get(t),s=i===void 0?0:i.texture.pmremVersion;if(t.isRenderTargetTexture&&t.pmremVersion!==s)return r===null&&(r=new Un(e)),i=a?r.fromEquirectangular(t,i):r.fromCubemap(t,i),i.texture.pmremVersion=t.pmremVersion,n.set(t,i),i.texture;if(i!==void 0)return i.texture;{let s=t.image;return a&&s&&s.height>0||o&&s&&c(s)?(r===null&&(r=new Un(e)),i=a?r.fromEquirectangular(t):r.fromCubemap(t),i.texture.pmremVersion=t.pmremVersion,n.set(t,i),t.addEventListener(`dispose`,u),i.texture):null}}}return t}function s(e,t){return t===303?e.mapping=301:t===304&&(e.mapping=302),e}function c(e){let t=0;for(let n=0;n<6;n++)e[n]!==void 0&&t++;return t===6}function l(e){let n=e.target;n.removeEventListener(`dispose`,l);let r=t.get(n);r!==void 0&&(t.delete(n),r.dispose())}function u(e){let t=e.target;t.removeEventListener(`dispose`,u);let r=n.get(t);r!==void 0&&(n.delete(t),r.dispose())}function d(){t=new WeakMap,n=new WeakMap,r!==null&&(r.dispose(),r=null)}return{get:i,dispose:d}}function Qn(e){let t={};function n(n){if(t[n]!==void 0)return t[n];let r=e.getExtension(n);return t[n]=r,r}return{has:function(e){return n(e)!==null},init:function(){n(`EXT_color_buffer_float`),n(`WEBGL_clip_cull_distance`),n(`OES_texture_float_linear`),n(`EXT_color_buffer_half_float`),n(`WEBGL_multisampled_render_to_texture`),n(`WEBGL_render_shared_exponent`)},get:function(e){let t=n(e);return t===null&&D(`WebGLRenderer: `+e+` extension not supported.`),t}}}function $n(e,t,n,r){let i={},a=new WeakMap,o=new FinalizationRegistry(e=>delete i[e]);function s(e){c(e.target)}function c(e){e.index!==null&&t.remove(e.index);for(let n in e.attributes)t.remove(e.attributes[n]);e.removeEventListener(`dispose`,s),delete i[e.id],o.unregister(e);let c=a.get(e);c&&(t.remove(c),a.delete(e)),r.releaseStatesOfGeometry(e),e.isInstancedBufferGeometry===!0&&delete e._maxInstanceCount,n.memory.geometries--}function l(e,t){return i[t.id]===void 0&&(t.addEventListener(`dispose`,s),i[t.id]=new WeakRef(t),o.register(t,t.id,t),n.memory.geometries++),t}function u(n){let r=n.attributes;for(let n in r)t.update(r[n],e.ARRAY_BUFFER)}function d(e){let n=e.index,r=e.attributes.position,i=0;if(r===void 0)return;let o=n===null?r.array.length/3-1:n.array.length,s=new(r.count>=65535?Et:Rt)(Math.ceil(o/3)*6,1),c=s.array;if(n!==null){let e=n.array;i=n.version;for(let t=0,n=0;t<o;t+=3){let r=e[t+0],i=e[t+1],a=e[t+2];c[n++]=r,c[n++]=i,c[n++]=i,c[n++]=a,c[n++]=a,c[n++]=r}}else{i=r.version;for(let e=0,t=0;e<o;e+=3){let n=e+0,r=e+1,i=e+2;c[t++]=n,c[t++]=r,c[t++]=r,c[t++]=i,c[t++]=i,c[t++]=n}}s.version=i;let l=a.get(e);l&&t.remove(l),a.set(e,s)}function f(e){let t=a.get(e);if(t){let n=e.index;n!==null&&t.version<n.version&&d(e)}else d(e);return a.get(e)}function p(){for(let e in i){let t=i[e].deref();t!==void 0&&c(t)}}return{get:l,update:u,getWireframeAttribute:f,dispose:p}}function er(e,t,n){let r;function i(e){r=e}let a,o;function s(e){a=e.type,o=e.bytesPerElement}function c(t,i){e.drawElements(r,i,a,t*o),n.update(i,r,1)}function l(t,i,s){s!==0&&(e.drawElementsInstanced(r,i,a,t*o,s),n.update(i,r,s))}function u(e,i,o){if(o===0)return;t.get(`WEBGL_multi_draw`).multiDrawElementsWEBGL(r,i,0,a,e,0,o);let s=0;for(let e=0;e<o;e++)s+=i[e];n.update(s,r,1)}this.setMode=i,this.setIndex=s,this.render=c,this.renderInstances=l,this.renderMultiDraw=u}function tr(e){let t={geometries:0,textures:0},n={frame:0,calls:0,triangles:0,points:0,lines:0};function r(t,r,i){switch(n.calls++,r){case e.TRIANGLES:n.triangles+=t/3*i;break;case e.LINES:n.lines+=t/2*i;break;case e.LINE_STRIP:n.lines+=i*(t-1);break;case e.LINE_LOOP:n.lines+=i*t;break;case e.POINTS:n.points+=i*t;break;default:ke(`WebGLInfo: Unknown draw mode:`,r)}}function i(){n.calls=0,n.triangles=0,n.points=0,n.lines=0}return{memory:t,render:n,programs:null,autoReset:!0,reset:i,update:r}}function nr(e,t,n){let r=new WeakMap,i=new Ct;function a(a,o,s){let c=a.morphTargetInfluences,l=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,u=l===void 0?0:l.length,d=r.get(o);if(d===void 0||d.count!==u){d!==void 0&&d.texture.dispose();let e=o.morphAttributes.position!==void 0,n=o.morphAttributes.normal!==void 0,a=o.morphAttributes.color!==void 0,s=o.morphAttributes.position||[],c=o.morphAttributes.normal||[],l=o.morphAttributes.color||[],f=0;e===!0&&(f=1),n===!0&&(f=2),a===!0&&(f=3);let p=o.attributes.position.count*f,m=1;p>t.maxTextureSize&&(m=Math.ceil(p/t.maxTextureSize),p=t.maxTextureSize);let h=new Float32Array(p*m*4*u),g=new j(h,p,m,u);g.type=ne,g.needsUpdate=!0;let _=f*4;for(let t=0;t<u;t++){let r=s[t],o=c[t],u=l[t],d=p*m*4*t;for(let t=0;t<r.count;t++){let s=t*_;e===!0&&(i.fromBufferAttribute(r,t),h[d+s+0]=i.x,h[d+s+1]=i.y,h[d+s+2]=i.z,h[d+s+3]=0),n===!0&&(i.fromBufferAttribute(o,t),h[d+s+4]=i.x,h[d+s+5]=i.y,h[d+s+6]=i.z,h[d+s+7]=0),a===!0&&(i.fromBufferAttribute(u,t),h[d+s+8]=i.x,h[d+s+9]=i.y,h[d+s+10]=i.z,h[d+s+11]=u.itemSize===4?i.w:1)}}d={count:u,texture:g,size:new rt(p,m)},r.set(o,d);function v(){g.dispose(),r.delete(o),o.removeEventListener(`dispose`,v)}o.addEventListener(`dispose`,v)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)s.getUniforms().setValue(e,`morphTexture`,a.morphTexture,n);else{let t=0;for(let e=0;e<c.length;e++)t+=c[e];let n=o.morphTargetsRelative?1:1-t;s.getUniforms().setValue(e,`morphTargetBaseInfluence`,n),s.getUniforms().setValue(e,`morphTargetInfluences`,c)}s.getUniforms().setValue(e,`morphTargetsTexture`,d.texture,n),s.getUniforms().setValue(e,`morphTargetsTextureSize`,d.size)}return{update:a}}function rr(e,t,n,r,i){let a=new WeakMap;function o(r){let o=i.render.frame,s=r.geometry,l=t.get(r,s);if(a.get(l)!==o&&(t.update(l),a.set(l,o)),r.isInstancedMesh&&(r.hasEventListener(`dispose`,c)===!1&&r.addEventListener(`dispose`,c),a.get(r)!==o&&(n.update(r.instanceMatrix,e.ARRAY_BUFFER),r.instanceColor!==null&&n.update(r.instanceColor,e.ARRAY_BUFFER),a.set(r,o))),r.isSkinnedMesh){let e=r.skeleton;a.get(e)!==o&&(e.update(),a.set(e,o))}return l}function s(){a=new WeakMap}function c(e){let t=e.target;t.removeEventListener(`dispose`,c),r.releaseStatesOfObject(t),n.remove(t.instanceMatrix),t.instanceColor!==null&&n.remove(t.instanceColor)}return{update:o,dispose:s}}var ir={1:`LINEAR_TONE_MAPPING`,2:`REINHARD_TONE_MAPPING`,3:`CINEON_TONE_MAPPING`,4:`ACES_FILMIC_TONE_MAPPING`,6:`AGX_TONE_MAPPING`,7:`NEUTRAL_TONE_MAPPING`,5:`CUSTOM_TONE_MAPPING`};function ar(e,t,n,r,i,a){let o=new Ue(t,n,{type:e,depthBuffer:i,stencilBuffer:a,samples:r?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),s=null,c=null,l=null,u=new yt;u.setAttribute(`position`,new Ce([-1,3,0,-1,-1,0,3,-1,0],3)),u.setAttribute(`uv`,new Ce([0,2,0,0,2,0],2));let d=new Kt({uniforms:{tDiffuse:{value:null}},vertexShader:`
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

			varying vec2 vUv;

			#include <tonemapping_pars_fragment>
			#include <colorspace_pars_fragment>

			void main() {
				gl_FragColor = texture2D( tDiffuse, vUv );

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

				#ifdef SRGB_TRANSFER
					gl_FragColor = sRGBTransferOETF( gl_FragColor );
				#endif
			}`,depthTest:!1,depthWrite:!1}),f=new lt(u,d),p=new O(-1,1,1,-1,0,1),m=null,h=null,g=!1,_,v=null,y=[],b=!1;this.setSize=function(e,t){o.setSize(e,t),s!==null&&s.setSize(e,t),c!==null&&c.setSize(e,t);for(let n=0;n<y.length;n++){let r=y[n];r.setSize&&r.setSize(e,t)}},this.setEffects=function(e){y=e,b=y.length>0&&y[0].isRenderPass===!0;let t=o.width,n=o.height;y.length>0&&s===null&&(s=new Ue(t,n,{type:k,depthBuffer:!1,stencilBuffer:!1}),c=new Ue(t,n,{type:k,depthBuffer:!1,stencilBuffer:!1}));let r=i===!0&&y.some(e=>e.needsDepthTexture===!0);r!==(o.depthTexture!==null)&&(r===!0&&l===null&&(l=new F(t,n),a===!0&&(l.format=ee,l.type=kt)),o.dispose(),o.depthTexture=r?l:null,o.resolveDepthBuffer=r,o.storeMultisampledDepthBuffer=r);for(let e=0;e<y.length;e++){let i=y[e];i.setSize&&i.setSize(t,n),r&&i.needsDepthTexture===!0&&i.setDepthTexture&&i.setDepthTexture(l)}},this.begin=function(e,t){if(g||e.toneMapping===0&&y.length===0)return!1;if(v=t,t!==null){let e=t.width,n=t.height;(o.width!==e||o.height!==n)&&this.setSize(e,n)}return b===!1&&e.setRenderTarget(o),_=e.toneMapping,e.toneMapping=0,!0},this.hasRenderPass=function(){return b},this.end=function(e,t){e.toneMapping=_,g=!0;let n=o,r=s;for(let i=0;i<y.length;i++){let a=y[i];a.enabled!==!1&&(a.render(e,r,n,t),a.needsSwap!==!1&&(n=r,r=r===s?c:s))}if(m!==e.outputColorSpace||h!==e.toneMapping){m=e.outputColorSpace,h=e.toneMapping,d.defines={},at.getTransfer(m)===`srgb`&&(d.defines.SRGB_TRANSFER=``);let t=ir[h];t&&(d.defines[t]=``),d.needsUpdate=!0}d.uniforms.tDiffuse.value=n.texture,e.setRenderTarget(v),e.render(f,p),v=null,g=!1},this.isCompositing=function(){return g},this.dispose=function(){o.dispose(),s!==null&&s.dispose(),c!==null&&c.dispose(),u.dispose(),d.dispose()}}var or=new He,sr=new F(1,1),cr=new Qt(1),lr=new j,ur=new De,dr=new qe,fr=[],pr=[],mr=new Float32Array(16),hr=new Float32Array(9),gr=new Float32Array(4);function _r(e,t,n){let r=e[0];if(r<=0||r>0)return e;let i=t*n,a=fr[i];if(a===void 0&&(a=new Float32Array(i),fr[i]=a),t!==0){r.toArray(a,0);for(let r=1,i=0;r!==t;++r)i+=n,e[r].toArray(a,i)}return a}function vr(e,t){if(e.length!==t.length)return!1;for(let n=0,r=e.length;n<r;n++)if(e[n]!==t[n])return!1;return!0}function yr(e,t){for(let n=0,r=t.length;n<r;n++)e[n]=t[n]}function br(e,t){let n=pr[t];n===void 0&&(n=new Int32Array(t),pr[t]=n);for(let r=0;r!==t;++r)n[r]=e.allocateTextureUnit();return n}function xr(e,t){let n=this.cache;n[0]!==t&&(e.uniform1f(this.addr,t),n[0]=t)}function Sr(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2f(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(vr(n,t))return;e.uniform2fv(this.addr,t),yr(n,t)}}function Cr(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3f(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else if(t.r!==void 0)(n[0]!==t.r||n[1]!==t.g||n[2]!==t.b)&&(e.uniform3f(this.addr,t.r,t.g,t.b),n[0]=t.r,n[1]=t.g,n[2]=t.b);else{if(vr(n,t))return;e.uniform3fv(this.addr,t),yr(n,t)}}function wr(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4f(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(vr(n,t))return;e.uniform4fv(this.addr,t),yr(n,t)}}function Tr(e,t){let n=this.cache,r=t.elements;if(r===void 0){if(vr(n,t))return;e.uniformMatrix2fv(this.addr,!1,t),yr(n,t)}else{if(vr(n,r))return;gr.set(r),e.uniformMatrix2fv(this.addr,!1,gr),yr(n,r)}}function Er(e,t){let n=this.cache,r=t.elements;if(r===void 0){if(vr(n,t))return;e.uniformMatrix3fv(this.addr,!1,t),yr(n,t)}else{if(vr(n,r))return;hr.set(r),e.uniformMatrix3fv(this.addr,!1,hr),yr(n,r)}}function Dr(e,t){let n=this.cache,r=t.elements;if(r===void 0){if(vr(n,t))return;e.uniformMatrix4fv(this.addr,!1,t),yr(n,t)}else{if(vr(n,r))return;mr.set(r),e.uniformMatrix4fv(this.addr,!1,mr),yr(n,r)}}function Or(e,t){let n=this.cache;n[0]!==t&&(e.uniform1i(this.addr,t),n[0]=t)}function kr(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2i(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(vr(n,t))return;e.uniform2iv(this.addr,t),yr(n,t)}}function Ar(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3i(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else{if(vr(n,t))return;e.uniform3iv(this.addr,t),yr(n,t)}}function jr(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4i(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(vr(n,t))return;e.uniform4iv(this.addr,t),yr(n,t)}}function Mr(e,t){let n=this.cache;n[0]!==t&&(e.uniform1ui(this.addr,t),n[0]=t)}function Nr(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2ui(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(vr(n,t))return;e.uniform2uiv(this.addr,t),yr(n,t)}}function Pr(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3ui(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else{if(vr(n,t))return;e.uniform3uiv(this.addr,t),yr(n,t)}}function Fr(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4ui(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(vr(n,t))return;e.uniform4uiv(this.addr,t),yr(n,t)}}function Ir(e){return e.version===0&&(e.compareFunction=519,e.needsUpdate=!0),e}function Lr(e,t,n){let r=this.cache,i=n.allocateTextureUnit();r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i);let a;a=this.type===e.SAMPLER_2D_SHADOW?Ir(sr):or,n.setTexture2D(t||a,i)}function Rr(e,t,n){let r=this.cache,i=n.allocateTextureUnit();r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),n.setTexture3D(t||ur,i)}function zr(e,t,n){let r=this.cache,i=n.allocateTextureUnit();r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i);let a;a=this.type===e.SAMPLER_CUBE_SHADOW?Ir(cr):dr,n.setTextureCube(t||a,i)}function Br(e,t,n){let r=this.cache,i=n.allocateTextureUnit();r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),n.setTexture2DArray(t||lr,i)}function Vr(e){switch(e){case 5126:return xr;case 35664:return Sr;case 35665:return Cr;case 35666:return wr;case 35674:return Tr;case 35675:return Er;case 35676:return Dr;case 5124:case 35670:return Or;case 35667:case 35671:return kr;case 35668:case 35672:return Ar;case 35669:case 35673:return jr;case 5125:return Mr;case 36294:return Nr;case 36295:return Pr;case 36296:return Fr;case 35678:case 36198:case 36298:case 36306:case 35682:return Lr;case 35679:case 36299:case 36307:return Rr;case 35680:case 36300:case 36308:case 36293:return zr;case 36289:case 36303:case 36311:case 36292:return Br}}function Hr(e,t){e.uniform1fv(this.addr,t)}function Ur(e,t){let n=_r(t,this.size,2);e.uniform2fv(this.addr,n)}function Wr(e,t){let n=_r(t,this.size,3);e.uniform3fv(this.addr,n)}function Gr(e,t){let n=_r(t,this.size,4);e.uniform4fv(this.addr,n)}function Kr(e,t){let n=_r(t,this.size,4);e.uniformMatrix2fv(this.addr,!1,n)}function qr(e,t){let n=_r(t,this.size,9);e.uniformMatrix3fv(this.addr,!1,n)}function Jr(e,t){let n=_r(t,this.size,16);e.uniformMatrix4fv(this.addr,!1,n)}function Yr(e,t){e.uniform1iv(this.addr,t)}function Xr(e,t){e.uniform2iv(this.addr,t)}function Zr(e,t){e.uniform3iv(this.addr,t)}function Qr(e,t){e.uniform4iv(this.addr,t)}function $r(e,t){e.uniform1uiv(this.addr,t)}function ei(e,t){e.uniform2uiv(this.addr,t)}function ti(e,t){e.uniform3uiv(this.addr,t)}function ni(e,t){e.uniform4uiv(this.addr,t)}function ri(e,t,n){let r=this.cache,i=t.length,a=br(n,i);vr(r,a)||(e.uniform1iv(this.addr,a),yr(r,a));let o;o=this.type===e.SAMPLER_2D_SHADOW?Ir(sr):or;for(let e=0;e!==i;++e)n.setTexture2D(t[e]||o,a[e])}function ii(e,t,n){let r=this.cache,i=t.length,a=br(n,i);vr(r,a)||(e.uniform1iv(this.addr,a),yr(r,a));for(let e=0;e!==i;++e)n.setTexture3D(t[e]||ur,a[e])}function ai(e,t,n){let r=this.cache,i=t.length,a=br(n,i);vr(r,a)||(e.uniform1iv(this.addr,a),yr(r,a));let o;o=this.type===e.SAMPLER_CUBE_SHADOW?Ir(cr):dr;for(let e=0;e!==i;++e)n.setTextureCube(t[e]||o,a[e])}function oi(e,t,n){let r=this.cache,i=t.length,a=br(n,i);vr(r,a)||(e.uniform1iv(this.addr,a),yr(r,a));for(let e=0;e!==i;++e)n.setTexture2DArray(t[e]||lr,a[e])}function si(e){switch(e){case 5126:return Hr;case 35664:return Ur;case 35665:return Wr;case 35666:return Gr;case 35674:return Kr;case 35675:return qr;case 35676:return Jr;case 5124:case 35670:return Yr;case 35667:case 35671:return Xr;case 35668:case 35672:return Zr;case 35669:case 35673:return Qr;case 5125:return $r;case 36294:return ei;case 36295:return ti;case 36296:return ni;case 35678:case 36198:case 36298:case 36306:case 35682:return ri;case 35679:case 36299:case 36307:return ii;case 35680:case 36300:case 36308:case 36293:return ai;case 36289:case 36303:case 36311:case 36292:return oi}}var ci=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=Vr(t.type)}},li=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=si(t.type)}},ui=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let r=this.seq;for(let i=0,a=r.length;i!==a;++i){let a=r[i];a.setValue(e,t[a.id],n)}}},di=/(\w+)(\])?(\[|\.)?/g;function fi(e,t){e.seq.push(t),e.map[t.id]=t}function pi(e,t,n){let r=e.name,i=r.length;for(di.lastIndex=0;;){let a=di.exec(r),o=di.lastIndex,s=a[1],c=a[2]===`]`,l=a[3];if(c&&(s|=0),l===void 0||l===`[`&&o+2===i){fi(n,l===void 0?new ci(s,e,t):new li(s,e,t));break}{let e=n.map[s];e===void 0&&(e=new ui(s),fi(n,e)),n=e}}}var mi=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let r=0;r<n;++r){let n=e.getActiveUniform(t,r);pi(n,e.getUniformLocation(t,n.name),this)}let r=[],i=[];for(let t of this.seq)t.type===e.SAMPLER_2D_SHADOW||t.type===e.SAMPLER_CUBE_SHADOW||t.type===e.SAMPLER_2D_ARRAY_SHADOW?r.push(t):i.push(t);r.length>0&&(this.seq=r.concat(i))}setValue(e,t,n,r){let i=this.map[t];i!==void 0&&i.setValue(e,n,r)}setOptional(e,t,n){let r=t[n];r!==void 0&&this.setValue(e,n,r)}static upload(e,t,n,r){for(let i=0,a=t.length;i!==a;++i){let a=t[i],o=n[a.id];o.needsUpdate!==!1&&a.setValue(e,o.value,r)}}static seqWithValue(e,t){let n=[];for(let r=0,i=e.length;r!==i;++r){let i=e[r];i.id in t&&n.push(i)}return n}};function hi(e,t,n){let r=e.createShader(t);return e.shaderSource(r,n),e.compileShader(r),r}var gi=37297,_i=0;function vi(e,t){let n=e.split(`
`),r=[],i=Math.max(t-6,0),a=Math.min(t+6,n.length);for(let e=i;e<a;e++){let i=e+1;r.push(`${i===t?`>`:` `} ${i}: ${n[e]}`)}return r.join(`
`)}var yi=new J;function bi(e){at._getMatrix(yi,at.workingColorSpace,e);let t=`mat3( ${yi.elements.map(e=>e.toFixed(4))} )`;switch(at.getTransfer(e)){case Qe:return[t,`LinearTransferOETF`];case H:return[t,`sRGBTransferOETF`];default:return _t(`WebGLProgram: Unsupported color space: `,e),[t,`LinearTransferOETF`]}}function xi(e,t,n){let r=e.getShaderParameter(t,e.COMPILE_STATUS),i=(e.getShaderInfoLog(t)||``).trim();if(r&&i===``)return``;let a=/ERROR: 0:(\d+)/.exec(i);if(a){let r=parseInt(a[1]);return n.toUpperCase()+`

`+i+`

`+vi(e.getShaderSource(t),r)}return i}function Si(e,t){let n=bi(t);return[`vec4 ${e}( vec4 value ) {`,`	return ${n[1]}( vec4( ${n[0]} * value.rgb, value.a ) );`,`}`].join(`
`)}var Ci={1:`Linear`,2:`Reinhard`,3:`Cineon`,4:`ACESFilmic`,6:`AgX`,7:`Neutral`,5:`Custom`};function wi(e,t){let n=Ci[t];return n===void 0?(_t(`WebGLProgram: Unsupported toneMapping:`,t),`vec3 `+e+`( vec3 color ) { return LinearToneMapping( color ); }`):`vec3 `+e+`( vec3 color ) { return `+n+`ToneMapping( color ); }`}var Ti=new q;function Ei(){return at.getLuminanceCoefficients(Ti),[`float luminance( const in vec3 rgb ) {`,`	const vec3 weights = vec3( ${Ti.x.toFixed(4)}, ${Ti.y.toFixed(4)}, ${Ti.z.toFixed(4)} );`,`	return dot( weights, rgb );`,`}`].join(`
`)}function Di(e){return[e.extensionClipCullDistance?`#extension GL_ANGLE_clip_cull_distance : require`:``,e.extensionMultiDraw?`#extension GL_ANGLE_multi_draw : require`:``].filter(Ai).join(`
`)}function Oi(e){let t=[];for(let n in e){let r=e[n];r!==!1&&t.push(`#define `+n+` `+r)}return t.join(`
`)}function ki(e,t){let n={},r=e.getProgramParameter(t,e.ACTIVE_ATTRIBUTES);for(let i=0;i<r;i++){let r=e.getActiveAttrib(t,i),a=r.name,o=1;r.type===e.FLOAT_MAT2&&(o=2),r.type===e.FLOAT_MAT3&&(o=3),r.type===e.FLOAT_MAT4&&(o=4),n[a]={type:r.type,location:e.getAttribLocation(t,a),locationSize:o}}return n}function Ai(e){return e!==``}function ji(e,t){let n=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return e.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,n).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function Mi(e,t){return e.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var Ni=/^[ \t]*#include +<([\w\d./]+)>/gm;function Pi(e){return e.replace(Ni,Fi)}function Fi(e,t){let n=Y[t];if(n===void 0)throw Error(`THREE.WebGLProgram: Can not resolve #include <`+t+`>`);return Pi(n)}var Ii=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Li(e){return e.replace(Ii,Ri)}function Ri(e,t,n,r){let i=``;for(let e=parseInt(t);e<parseInt(n);e++)i+=r.replace(/\[\s*i\s*\]/g,`[ `+e+` ]`).replace(/UNROLLED_LOOP_INDEX/g,e);return i}function zi(e){let t=`precision ${e.precision} float;
	precision ${e.precision} int;
	precision ${e.precision} sampler2D;
	precision ${e.precision} samplerCube;
	precision ${e.precision} sampler3D;
	precision ${e.precision} sampler2DArray;
	precision ${e.precision} sampler2DShadow;
	precision ${e.precision} samplerCubeShadow;
	precision ${e.precision} sampler2DArrayShadow;
	precision ${e.precision} isampler2D;
	precision ${e.precision} isampler3D;
	precision ${e.precision} isamplerCube;
	precision ${e.precision} isampler2DArray;
	precision ${e.precision} usampler2D;
	precision ${e.precision} usampler3D;
	precision ${e.precision} usamplerCube;
	precision ${e.precision} usampler2DArray;
	`;return e.precision===`highp`?t+=`
#define HIGH_PRECISION`:e.precision===`mediump`?t+=`
#define MEDIUM_PRECISION`:e.precision===`lowp`&&(t+=`
#define LOW_PRECISION`),t}var Bi={1:`SHADOWMAP_TYPE_PCF`,3:`SHADOWMAP_TYPE_VSM`};function Vi(e){return Bi[e.shadowMapType]||`SHADOWMAP_TYPE_BASIC`}var Hi={302:`ENVMAP_MODE_REFRACTION`};function Ui(e){return e.envMap===!1?`ENVMAP_MODE_REFLECTION`:Hi[e.envMapMode]||`ENVMAP_MODE_REFLECTION`}var Wi={0:`ENVMAP_BLENDING_MULTIPLY`,1:`ENVMAP_BLENDING_MIX`,2:`ENVMAP_BLENDING_ADD`};function Gi(e){return e.envMap===!1?`ENVMAP_BLENDING_NONE`:Wi[e.combine]||`ENVMAP_BLENDING_NONE`}function Ki(e,t,n,r){let i=e.getContext(),a=n.defines,o=n.vertexShader,s=n.fragmentShader,c=Vi(n),l=n.envMapPMREM===!0?`ENVMAP_TYPE_PMREM`:`ENVMAP_TYPE_CUBE`,u=Ui(n),d=Gi(n),f=Di(n),p=Oi(a),m=i.createProgram(),h,g,_=n.glslVersion?`#version `+n.glslVersion+`
`:``;n.isRawShaderMaterial?(h=[`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p].filter(Ai).join(`
`),h.length>0&&(h+=`
`),g=[`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p].filter(Ai).join(`
`),g.length>0&&(g+=`
`)):(h=[zi(n),`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p,n.extensionClipCullDistance?`#define USE_CLIP_DISTANCE`:``,n.batching?`#define USE_BATCHING`:``,n.batchingColor?`#define USE_BATCHING_COLOR`:``,n.instancing?`#define USE_INSTANCING`:``,n.instancingColor?`#define USE_INSTANCING_COLOR`:``,n.instancingMorph?`#define USE_INSTANCING_MORPH`:``,n.useFog&&n.fog?`#define USE_FOG`:``,n.useFog&&n.fogExp2?`#define FOG_EXP2`:``,n.map?`#define USE_MAP`:``,n.envMap?`#define USE_ENVMAP`:``,n.envMap?`#define `+u:``,n.lightMap?`#define USE_LIGHTMAP`:``,n.aoMap?`#define USE_AOMAP`:``,n.bumpMap?`#define USE_BUMPMAP`:``,n.normalMap?`#define USE_NORMALMAP`:``,n.normalMapObjectSpace?`#define USE_NORMALMAP_OBJECTSPACE`:``,n.normalMapTangentSpace?`#define USE_NORMALMAP_TANGENTSPACE`:``,n.displacementMap?`#define USE_DISPLACEMENTMAP`:``,n.emissiveMap?`#define USE_EMISSIVEMAP`:``,n.anisotropy?`#define USE_ANISOTROPY`:``,n.anisotropyMap?`#define USE_ANISOTROPYMAP`:``,n.clearcoatMap?`#define USE_CLEARCOATMAP`:``,n.clearcoatRoughnessMap?`#define USE_CLEARCOAT_ROUGHNESSMAP`:``,n.clearcoatNormalMap?`#define USE_CLEARCOAT_NORMALMAP`:``,n.diffuseRoughnessMap?`#define USE_DIFFUSE_ROUGHNESSMAP`:``,n.iridescenceMap?`#define USE_IRIDESCENCEMAP`:``,n.iridescenceThicknessMap?`#define USE_IRIDESCENCE_THICKNESSMAP`:``,n.specularMap?`#define USE_SPECULARMAP`:``,n.specularColorMap?`#define USE_SPECULAR_COLORMAP`:``,n.specularIntensityMap?`#define USE_SPECULAR_INTENSITYMAP`:``,n.roughnessMap?`#define USE_ROUGHNESSMAP`:``,n.metalnessMap?`#define USE_METALNESSMAP`:``,n.alphaMap?`#define USE_ALPHAMAP`:``,n.alphaHash?`#define USE_ALPHAHASH`:``,n.transmission?`#define USE_TRANSMISSION`:``,n.transmissionMap?`#define USE_TRANSMISSIONMAP`:``,n.thicknessMap?`#define USE_THICKNESSMAP`:``,n.sheenColorMap?`#define USE_SHEEN_COLORMAP`:``,n.sheenRoughnessMap?`#define USE_SHEEN_ROUGHNESSMAP`:``,n.mapUv?`#define MAP_UV `+n.mapUv:``,n.alphaMapUv?`#define ALPHAMAP_UV `+n.alphaMapUv:``,n.lightMapUv?`#define LIGHTMAP_UV `+n.lightMapUv:``,n.aoMapUv?`#define AOMAP_UV `+n.aoMapUv:``,n.emissiveMapUv?`#define EMISSIVEMAP_UV `+n.emissiveMapUv:``,n.bumpMapUv?`#define BUMPMAP_UV `+n.bumpMapUv:``,n.normalMapUv?`#define NORMALMAP_UV `+n.normalMapUv:``,n.displacementMapUv?`#define DISPLACEMENTMAP_UV `+n.displacementMapUv:``,n.metalnessMapUv?`#define METALNESSMAP_UV `+n.metalnessMapUv:``,n.roughnessMapUv?`#define ROUGHNESSMAP_UV `+n.roughnessMapUv:``,n.anisotropyMapUv?`#define ANISOTROPYMAP_UV `+n.anisotropyMapUv:``,n.clearcoatMapUv?`#define CLEARCOATMAP_UV `+n.clearcoatMapUv:``,n.clearcoatNormalMapUv?`#define CLEARCOAT_NORMALMAP_UV `+n.clearcoatNormalMapUv:``,n.clearcoatRoughnessMapUv?`#define CLEARCOAT_ROUGHNESSMAP_UV `+n.clearcoatRoughnessMapUv:``,n.diffuseRoughnessMapUv?`#define DIFFUSE_ROUGHNESSMAP_UV `+n.diffuseRoughnessMapUv:``,n.iridescenceMapUv?`#define IRIDESCENCEMAP_UV `+n.iridescenceMapUv:``,n.iridescenceThicknessMapUv?`#define IRIDESCENCE_THICKNESSMAP_UV `+n.iridescenceThicknessMapUv:``,n.sheenColorMapUv?`#define SHEEN_COLORMAP_UV `+n.sheenColorMapUv:``,n.sheenRoughnessMapUv?`#define SHEEN_ROUGHNESSMAP_UV `+n.sheenRoughnessMapUv:``,n.specularMapUv?`#define SPECULARMAP_UV `+n.specularMapUv:``,n.specularColorMapUv?`#define SPECULAR_COLORMAP_UV `+n.specularColorMapUv:``,n.specularIntensityMapUv?`#define SPECULAR_INTENSITYMAP_UV `+n.specularIntensityMapUv:``,n.transmissionMapUv?`#define TRANSMISSIONMAP_UV `+n.transmissionMapUv:``,n.thicknessMapUv?`#define THICKNESSMAP_UV `+n.thicknessMapUv:``,n.vertexTangents&&n.flatShading===!1?`#define USE_TANGENT`:``,n.vertexNormals?`#define HAS_NORMAL`:``,n.vertexColors?`#define USE_COLOR`:``,n.vertexAlphas?`#define USE_COLOR_ALPHA`:``,n.vertexUv1s?`#define USE_UV1`:``,n.vertexUv2s?`#define USE_UV2`:``,n.vertexUv3s?`#define USE_UV3`:``,n.pointsUvs?`#define USE_POINTS_UV`:``,n.flatShading?`#define FLAT_SHADED`:``,n.skinning?`#define USE_SKINNING`:``,n.morphTargets?`#define USE_MORPHTARGETS`:``,n.morphNormals&&n.flatShading===!1?`#define USE_MORPHNORMALS`:``,n.morphColors?`#define USE_MORPHCOLORS`:``,n.morphTargetsCount>0?`#define MORPHTARGETS_TEXTURE_STRIDE `+n.morphTextureStride:``,n.morphTargetsCount>0?`#define MORPHTARGETS_COUNT `+n.morphTargetsCount:``,n.doubleSided?`#define DOUBLE_SIDED`:``,n.flipSided?`#define FLIP_SIDED`:``,n.shadowMapEnabled?`#define USE_SHADOWMAP`:``,n.shadowMapEnabled?`#define `+c:``,n.sizeAttenuation?`#define USE_SIZEATTENUATION`:``,n.numLightProbes>0?`#define USE_LIGHT_PROBES`:``,n.logarithmicDepthBuffer?`#define USE_LOGARITHMIC_DEPTH_BUFFER`:``,n.reversedDepthBuffer?`#define USE_REVERSED_DEPTH_BUFFER`:``,`uniform mat4 modelMatrix;`,`uniform mat4 modelViewMatrix;`,`uniform mat4 projectionMatrix;`,`uniform mat4 viewMatrix;`,`uniform mat3 normalMatrix;`,`uniform vec3 cameraPosition;`,`uniform bool isOrthographic;`,`#ifdef USE_INSTANCING`,`	attribute mat4 instanceMatrix;`,`#endif`,`#ifdef USE_INSTANCING_COLOR`,`	attribute vec3 instanceColor;`,`#endif`,`#ifdef USE_INSTANCING_MORPH`,`	uniform sampler2D morphTexture;`,`#endif`,`attribute vec3 position;`,`attribute vec3 normal;`,`attribute vec2 uv;`,`#ifdef USE_UV1`,`	attribute vec2 uv1;`,`#endif`,`#ifdef USE_UV2`,`	attribute vec2 uv2;`,`#endif`,`#ifdef USE_UV3`,`	attribute vec2 uv3;`,`#endif`,`#ifdef USE_TANGENT`,`	attribute vec4 tangent;`,`#endif`,`#if defined( USE_COLOR_ALPHA )`,`	attribute vec4 color;`,`#elif defined( USE_COLOR )`,`	attribute vec3 color;`,`#endif`,`#ifdef USE_SKINNING`,`	attribute vec4 skinIndex;`,`	attribute vec4 skinWeight;`,`#endif`,`
`].filter(Ai).join(`
`),g=[zi(n),`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p,n.useFog&&n.fog?`#define USE_FOG`:``,n.useFog&&n.fogExp2?`#define FOG_EXP2`:``,n.alphaToCoverage?`#define ALPHA_TO_COVERAGE`:``,n.map?`#define USE_MAP`:``,n.matcap?`#define USE_MATCAP`:``,n.envMap?`#define USE_ENVMAP`:``,n.envMap?`#define `+l:``,n.envMap?`#define `+u:``,n.envMap?`#define `+d:``,n.envMapPMREM?`#define ENVMAP_MAX_LOD `+n.envMapMaxLod+`.0`:``,n.envMapPMREM?`#define ENVMAP_SIZE `+n.envMapSize+`.0`:``,n.lightMap?`#define USE_LIGHTMAP`:``,n.aoMap?`#define USE_AOMAP`:``,n.bumpMap?`#define USE_BUMPMAP`:``,n.normalMap?`#define USE_NORMALMAP`:``,n.normalMapObjectSpace?`#define USE_NORMALMAP_OBJECTSPACE`:``,n.normalMapTangentSpace?`#define USE_NORMALMAP_TANGENTSPACE`:``,n.packedNormalMap?`#define USE_PACKED_NORMALMAP`:``,n.emissiveMap?`#define USE_EMISSIVEMAP`:``,n.anisotropy?`#define USE_ANISOTROPY`:``,n.anisotropyMap?`#define USE_ANISOTROPYMAP`:``,n.clearcoat?`#define USE_CLEARCOAT`:``,n.clearcoatMap?`#define USE_CLEARCOATMAP`:``,n.clearcoatRoughnessMap?`#define USE_CLEARCOAT_ROUGHNESSMAP`:``,n.clearcoatNormalMap?`#define USE_CLEARCOAT_NORMALMAP`:``,n.diffuseRoughness?`#define USE_DIFFUSE_ROUGHNESS`:``,n.diffuseRoughnessMap?`#define USE_DIFFUSE_ROUGHNESSMAP`:``,n.dispersion?`#define USE_DISPERSION`:``,n.retroreflection?`#define USE_RETROREFLECTION`:``,n.iridescence?`#define USE_IRIDESCENCE`:``,n.iridescenceMap?`#define USE_IRIDESCENCEMAP`:``,n.iridescenceThicknessMap?`#define USE_IRIDESCENCE_THICKNESSMAP`:``,n.specularMap?`#define USE_SPECULARMAP`:``,n.specularColorMap?`#define USE_SPECULAR_COLORMAP`:``,n.specularIntensityMap?`#define USE_SPECULAR_INTENSITYMAP`:``,n.roughnessMap?`#define USE_ROUGHNESSMAP`:``,n.metalnessMap?`#define USE_METALNESSMAP`:``,n.alphaMap?`#define USE_ALPHAMAP`:``,n.alphaTest?`#define USE_ALPHATEST`:``,n.alphaHash?`#define USE_ALPHAHASH`:``,n.sheen?`#define USE_SHEEN`:``,n.sheenColorMap?`#define USE_SHEEN_COLORMAP`:``,n.sheenRoughnessMap?`#define USE_SHEEN_ROUGHNESSMAP`:``,n.transmission?`#define USE_TRANSMISSION`:``,n.transmissionMap?`#define USE_TRANSMISSIONMAP`:``,n.thicknessMap?`#define USE_THICKNESSMAP`:``,n.vertexTangents&&n.flatShading===!1?`#define USE_TANGENT`:``,n.vertexColors||n.instancingColor?`#define USE_COLOR`:``,n.vertexAlphas||n.batchingColor?`#define USE_COLOR_ALPHA`:``,n.vertexUv1s?`#define USE_UV1`:``,n.vertexUv2s?`#define USE_UV2`:``,n.vertexUv3s?`#define USE_UV3`:``,n.pointsUvs?`#define USE_POINTS_UV`:``,n.gradientMap?`#define USE_GRADIENTMAP`:``,n.flatShading?`#define FLAT_SHADED`:``,n.doubleSided?`#define DOUBLE_SIDED`:``,n.flipSided?`#define FLIP_SIDED`:``,n.shadowMapEnabled?`#define USE_SHADOWMAP`:``,n.shadowMapEnabled?`#define `+c:``,n.premultipliedAlpha?`#define PREMULTIPLIED_ALPHA`:``,n.numLightProbes>0?`#define USE_LIGHT_PROBES`:``,n.decodeVideoTexture?`#define DECODE_VIDEO_TEXTURE`:``,n.decodeVideoTextureEmissive?`#define DECODE_VIDEO_TEXTURE_EMISSIVE`:``,n.logarithmicDepthBuffer?`#define USE_LOGARITHMIC_DEPTH_BUFFER`:``,n.reversedDepthBuffer?`#define USE_REVERSED_DEPTH_BUFFER`:``,`uniform mat4 viewMatrix;`,`uniform vec3 cameraPosition;`,`uniform bool isOrthographic;`,n.toneMapping===0?``:`#define TONE_MAPPING`,n.toneMapping===0?``:Y.tonemapping_pars_fragment,n.toneMapping===0?``:wi(`toneMapping`,n.toneMapping),n.dithering?`#define DITHERING`:``,n.opaque?`#define OPAQUE`:``,Y.colorspace_pars_fragment,Si(`linearToOutputTexel`,n.outputColorSpace),Ei(),n.useDepthPacking?`#define DEPTH_PACKING `+n.depthPacking:``,`
`].filter(Ai).join(`
`)),o=Pi(o),o=ji(o,n),o=Mi(o,n),s=Pi(s),s=ji(s,n),s=Mi(s,n),o=Li(o),s=Li(s),n.isRawShaderMaterial!==!0&&(_=`#version 300 es
`,h=[f,`#define attribute in`,`#define varying out`,`#define texture2D texture`].join(`
`)+`
`+h,g=[`#define varying in`,n.glslVersion===`300 es`?``:`layout(location = 0) out highp vec4 pc_fragColor;`,n.glslVersion===`300 es`?``:`#define gl_FragColor pc_fragColor`,`#define gl_FragDepthEXT gl_FragDepth`,`#define texture2D texture`,`#define textureCube texture`,`#define texture2DProj textureProj`,`#define texture2DLodEXT textureLod`,`#define texture2DProjLodEXT textureProjLod`,`#define textureCubeLodEXT textureLod`,`#define texture2DGradEXT textureGrad`,`#define texture2DProjGradEXT textureProjGrad`,`#define textureCubeGradEXT textureGrad`].join(`
`)+`
`+g);let v=_+h+o,y=_+g+s,b=hi(i,i.VERTEX_SHADER,v),x=hi(i,i.FRAGMENT_SHADER,y);i.attachShader(m,b),i.attachShader(m,x),n.index0AttributeName===void 0?n.hasPositionAttribute===!0&&i.bindAttribLocation(m,0,`position`):i.bindAttribLocation(m,0,n.index0AttributeName),i.linkProgram(m);function S(t){if(e.debug.checkShaderErrors){let n=i.getProgramInfoLog(m)||``,r=i.getShaderInfoLog(b)||``,a=i.getShaderInfoLog(x)||``,o=n.trim(),s=r.trim(),c=a.trim(),l=!0,u=!0;if(i.getProgramParameter(m,i.LINK_STATUS)===!1){if(l=!1,typeof e.debug.onShaderError==`function`)e.debug.onShaderError(i,m,b,x);else{let e=xi(i,b,`vertex`),n=xi(i,x,`fragment`);ke(`WebGLProgram: Shader Error `+i.getError()+` - VALIDATE_STATUS `+i.getProgramParameter(m,i.VALIDATE_STATUS)+`

Material Name: `+t.name+`
Material Type: `+t.type+`

Program Info Log: `+o+`
`+e+`
`+n)}}else o===``?(s===``||c===``)&&(u=!1):_t(`WebGLProgram: Program Info Log:`,o);u&&(t.diagnostics={runnable:l,programLog:o,vertexShader:{log:s,prefix:h},fragmentShader:{log:c,prefix:g}})}i.deleteShader(b),i.deleteShader(x),C=new mi(i,m),w=ki(i,m)}let C;this.getUniforms=function(){return C===void 0&&S(this),C};let w;this.getAttributes=function(){return w===void 0&&S(this),w};let T=n.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return T===!1&&(T=i.getProgramParameter(m,gi)),T},this.destroy=function(){r.releaseStatesOfProgram(this),i.deleteProgram(m),this.program=void 0},this.type=n.shaderType,this.name=n.shaderName,this.id=_i++,this.cacheKey=t,this.usedTimes=1,this.program=m,this.vertexShader=b,this.fragmentShader=x,this}var qi=0,Ji=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,n){let r=this._getShaderCacheForMaterial(e);return r.has(t)===!1&&(r.add(t),t.usedTimes++),r.has(n)===!1&&(r.add(n),n.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let e of t)e.usedTimes--,e.usedTimes===0&&this.shaderCache.delete(e.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new Yi(e),t.set(e,n)),n}},Yi=class{constructor(e){this.id=qi++,this.code=e,this.usedTimes=0}};function Xi(e){return e===1030||e===37490||e===36285}function Zi(e,t,n,r,i,a){let o=new C,s=new Ji,c=new Set,l=[],u=new Map,d=r.logarithmicDepthBuffer,f={MeshDepthMaterial:`depth`,MeshDistanceMaterial:`distance`,MeshNormalMaterial:`normal`,MeshBasicMaterial:`basic`,MeshLambertMaterial:`lambert`,MeshPhongMaterial:`phong`,MeshToonMaterial:`toon`,MeshStandardMaterial:`physical`,MeshPhysicalMaterial:`physical`,MeshMatcapMaterial:`matcap`,LineBasicMaterial:`basic`,LineDashedMaterial:`dashed`,PointsMaterial:`points`,ShadowMaterial:`shadow`,SpriteMaterial:`sprite`};function p(e){return c.add(e),e===0?`uv`:`uv${e}`}function m(i,o,l,u,m,h){let g=u.fog,_=m.geometry,v=i.isMeshStandardMaterial||i.isMeshLambertMaterial||i.isMeshPhongMaterial?u.environment:null,y=i.isMeshStandardMaterial||i.isMeshLambertMaterial&&!i.envMap||i.isMeshPhongMaterial&&!i.envMap,b=t.get(i.envMap||v,y),x=f[i.type],S=r.precision;i.precision!==null&&(S=r.getMaxPrecision(i.precision),S!==i.precision&&_t(`WebGLProgram.getParameters:`,i.precision,`not supported, using`,S,`instead.`));let C=_.morphAttributes.position||_.morphAttributes.normal||_.morphAttributes.color,w=C===void 0?0:C.length,T=0;_.morphAttributes.position!==void 0&&(T=1),_.morphAttributes.normal!==void 0&&(T=2),_.morphAttributes.color!==void 0&&(T=3);let E,D,O,k;if(x){let e=Tn[x];E=e.vertexShader,D=e.fragmentShader}else{E=i.vertexShader,D=i.fragmentShader;let e=s.getVertexShaderStage(i),t=s.getFragmentShaderStage(i);s.update(i,e,t),O=e.id,k=t.id}let A=e.getRenderTarget(),j=e.state.buffers.depth.getReversed(),M=m.isInstancedMesh===!0,N=m.isBatchedMesh===!0,P=!!i.map,F=!!i.matcap,I=!!b,L=I&&b.isPMREMTexture===!0,ee=!!i.aoMap,te=!!i.lightMap,R=!!i.bumpMap&&i.wireframe===!1,ne=!!i.normalMap,re=!!i.displacementMap,ie=!!i.emissiveMap,z=!!i.metalnessMap,B=!!i.roughnessMap,ae=i.anisotropy>0,oe=i.clearcoat>0,se=i.diffuseRoughness>0,ce=i.dispersion>0,le=i.retroreflectivity>0,V=i.iridescence>0,ue=i.sheen>0,de=i.transmission>0,fe=ae&&!!i.anisotropyMap,pe=oe&&!!i.clearcoatMap,me=oe&&!!i.clearcoatNormalMap,he=oe&&!!i.clearcoatRoughnessMap,ge=se&&!!i.diffuseRoughnessMap,_e=V&&!!i.iridescenceMap,ve=V&&!!i.iridescenceThicknessMap,ye=ue&&!!i.sheenColorMap,be=ue&&!!i.sheenRoughnessMap,xe=!!i.specularMap,Se=!!i.specularColorMap,Ce=!!i.specularIntensityMap,we=de&&!!i.transmissionMap,Te=de&&!!i.thicknessMap,H=!!i.gradientMap,Ee=!!i.alphaMap,De=i.alphaTest>0,Oe=!!i.alphaHash,ke=!!i.extensions,U=0;i.toneMapped&&(A===null||A.isXRRenderTarget===!0)&&(U=e.toneMapping);let Ae=L?b.isCompressedCubeTexture?b.image[0].mipmaps:b.mipmaps:null,W={shaderID:x,shaderType:i.type,shaderName:i.name,vertexShader:E,fragmentShader:D,defines:i.defines,customVertexShaderID:O,customFragmentShaderID:k,isRawShaderMaterial:i.isRawShaderMaterial===!0,glslVersion:i.glslVersion,precision:S,batching:N,batchingColor:N&&m._colorsTexture!==null,instancing:M,instancingColor:M&&m.instanceColor!==null,instancingMorph:M&&m.morphTexture!==null,outputColorSpace:A===null?e.outputColorSpace:A.isXRRenderTarget===!0?A.texture.colorSpace:at.workingColorSpace,alphaToCoverage:!!i.alphaToCoverage,map:P,matcap:F,envMap:I,envMapMode:I&&b.mapping,envMapPMREM:L,envMapMaxLod:L?Ae.length-1:null,envMapSize:L?Ae[0].width:null,aoMap:ee,lightMap:te,bumpMap:R,normalMap:ne,displacementMap:re,emissiveMap:ie,normalMapObjectSpace:ne&&i.normalMapType===1,normalMapTangentSpace:ne&&i.normalMapType===0,packedNormalMap:ne&&i.normalMapType===0&&Xi(i.normalMap.format),metalnessMap:z,roughnessMap:B,anisotropy:ae,anisotropyMap:fe,clearcoat:oe,clearcoatMap:pe,clearcoatNormalMap:me,clearcoatRoughnessMap:he,diffuseRoughness:se,diffuseRoughnessMap:ge,dispersion:ce,retroreflection:le,iridescence:V,iridescenceMap:_e,iridescenceThicknessMap:ve,sheen:ue,sheenColorMap:ye,sheenRoughnessMap:be,specularMap:xe,specularColorMap:Se,specularIntensityMap:Ce,transmission:de,transmissionMap:we,thicknessMap:Te,gradientMap:H,opaque:i.transparent===!1&&i.blending===1&&i.alphaToCoverage===!1,alphaMap:Ee,alphaTest:De,alphaHash:Oe,combine:i.combine,mapUv:P&&p(i.map.channel),aoMapUv:ee&&p(i.aoMap.channel),lightMapUv:te&&p(i.lightMap.channel),bumpMapUv:R&&p(i.bumpMap.channel),normalMapUv:ne&&p(i.normalMap.channel),displacementMapUv:re&&p(i.displacementMap.channel),emissiveMapUv:ie&&p(i.emissiveMap.channel),metalnessMapUv:z&&p(i.metalnessMap.channel),roughnessMapUv:B&&p(i.roughnessMap.channel),anisotropyMapUv:fe&&p(i.anisotropyMap.channel),clearcoatMapUv:pe&&p(i.clearcoatMap.channel),clearcoatNormalMapUv:me&&p(i.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:he&&p(i.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:ge&&p(i.diffuseRoughnessMap.channel),iridescenceMapUv:_e&&p(i.iridescenceMap.channel),iridescenceThicknessMapUv:ve&&p(i.iridescenceThicknessMap.channel),sheenColorMapUv:ye&&p(i.sheenColorMap.channel),sheenRoughnessMapUv:be&&p(i.sheenRoughnessMap.channel),specularMapUv:xe&&p(i.specularMap.channel),specularColorMapUv:Se&&p(i.specularColorMap.channel),specularIntensityMapUv:Ce&&p(i.specularIntensityMap.channel),transmissionMapUv:we&&p(i.transmissionMap.channel),thicknessMapUv:Te&&p(i.thicknessMap.channel),alphaMapUv:Ee&&p(i.alphaMap.channel),vertexTangents:!!_.attributes.tangent&&(ne||ae),vertexNormals:!!_.attributes.normal,vertexColors:i.vertexColors,vertexAlphas:i.vertexColors===!0&&!!_.attributes.color&&_.attributes.color.itemSize===4,pointsUvs:m.isPoints===!0&&!!_.attributes.uv&&(P||Ee),fog:!!g,useFog:i.fog===!0,fogExp2:!!g&&g.isFogExp2,flatShading:i.wireframe===!1&&(i.flatShading===!0||_.attributes.normal===void 0&&ne===!1&&(i.isMeshLambertMaterial||i.isMeshPhongMaterial||i.isMeshStandardMaterial||i.isMeshPhysicalMaterial)),sizeAttenuation:i.sizeAttenuation===!0,logarithmicDepthBuffer:d,reversedDepthBuffer:j,skinning:m.isSkinnedMesh===!0,hasPositionAttribute:_.attributes.position!==void 0,morphTargets:_.morphAttributes.position!==void 0,morphNormals:_.morphAttributes.normal!==void 0,morphColors:_.morphAttributes.color!==void 0,morphTargetsCount:w,morphTextureStride:T,numSunLights:o.sun.length,numDirLights:o.directional.length,numPointLights:o.point.length,numSpotLights:o.spot.length,numSpotLightMaps:o.spotLightMap.length,numRectAreaLights:o.rectArea.length,numHemiLights:o.hemi.length,numSunLightShadows:o.sunShadowMap.length,numDirLightShadows:o.directionalShadowMap.length,numPointLightShadows:o.pointShadowMap.length,numSpotLightShadows:o.spotShadowMap.length,numSpotLightShadowsWithMaps:o.numSpotLightShadowsWithMaps,numLightProbes:o.numLightProbes,numLightProbeGrids:h.filter(e=>e.texture!==null).length,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:i.dithering,shadowMapEnabled:e.shadowMap.enabled&&l.length>0,shadowMapType:e.shadowMap.type,toneMapping:U,decodeVideoTexture:P&&i.map.isVideoTexture===!0&&at.getTransfer(i.map.colorSpace)===`srgb`,decodeVideoTextureEmissive:ie&&i.emissiveMap.isVideoTexture===!0&&at.getTransfer(i.emissiveMap.colorSpace)===`srgb`,premultipliedAlpha:i.premultipliedAlpha,doubleSided:i.side===2,flipSided:i.side===1,useDepthPacking:i.depthPacking>=0,depthPacking:i.depthPacking||0,index0AttributeName:i.index0AttributeName,extensionClipCullDistance:ke&&i.extensions.clipCullDistance===!0&&n.has(`WEBGL_clip_cull_distance`),extensionMultiDraw:(ke&&i.extensions.multiDraw===!0||N)&&n.has(`WEBGL_multi_draw`),rendererExtensionParallelShaderCompile:n.has(`KHR_parallel_shader_compile`),customProgramCacheKey:i.customProgramCacheKey()};return W.vertexUv1s=c.has(1),W.vertexUv2s=c.has(2),W.vertexUv3s=c.has(3),c.clear(),W}function h(t){let n=[];if(t.shaderID?n.push(t.shaderID):(n.push(t.customVertexShaderID),n.push(t.customFragmentShaderID)),t.defines!==void 0)for(let e in t.defines)n.push(e),n.push(t.defines[e]);return t.isRawShaderMaterial===!1&&(g(n,t),_(n,t),n.push(e.outputColorSpace)),n.push(t.customProgramCacheKey),n.join()}function g(e,t){e.push(t.precision),e.push(t.outputColorSpace),e.push(t.envMapMode),e.push(t.envMapPMREM),e.push(t.envMapMaxLod),e.push(t.envMapSize),e.push(t.mapUv),e.push(t.alphaMapUv),e.push(t.lightMapUv),e.push(t.aoMapUv),e.push(t.bumpMapUv),e.push(t.normalMapUv),e.push(t.displacementMapUv),e.push(t.emissiveMapUv),e.push(t.metalnessMapUv),e.push(t.roughnessMapUv),e.push(t.anisotropyMapUv),e.push(t.clearcoatMapUv),e.push(t.clearcoatNormalMapUv),e.push(t.clearcoatRoughnessMapUv),e.push(t.diffuseRoughnessMapUv),e.push(t.iridescenceMapUv),e.push(t.iridescenceThicknessMapUv),e.push(t.sheenColorMapUv),e.push(t.sheenRoughnessMapUv),e.push(t.specularMapUv),e.push(t.specularColorMapUv),e.push(t.specularIntensityMapUv),e.push(t.transmissionMapUv),e.push(t.thicknessMapUv),e.push(t.combine),e.push(t.fogExp2),e.push(t.sizeAttenuation),e.push(t.morphTargetsCount),e.push(t.numSunLights),e.push(t.numDirLights),e.push(t.numPointLights),e.push(t.numSpotLights),e.push(t.numSpotLightMaps),e.push(t.numHemiLights),e.push(t.numRectAreaLights),e.push(t.numSunLightShadows),e.push(t.numDirLightShadows),e.push(t.numPointLightShadows),e.push(t.numSpotLightShadows),e.push(t.numSpotLightShadowsWithMaps),e.push(t.numLightProbes),e.push(t.numLightProbeGrids),e.push(t.shadowMapType),e.push(t.toneMapping),e.push(t.numClippingPlanes),e.push(t.numClipIntersection),e.push(t.depthPacking)}function _(e,t){o.disableAll(),t.instancing&&o.enable(0),t.instancingColor&&o.enable(1),t.instancingMorph&&o.enable(2),t.matcap&&o.enable(3),t.envMap&&o.enable(4),t.normalMapObjectSpace&&o.enable(5),t.normalMapTangentSpace&&o.enable(6),t.clearcoat&&o.enable(7),t.iridescence&&o.enable(8),t.alphaTest&&o.enable(9),t.vertexColors&&o.enable(10),t.vertexAlphas&&o.enable(11),t.vertexUv1s&&o.enable(12),t.vertexUv2s&&o.enable(13),t.vertexUv3s&&o.enable(14),t.vertexTangents&&o.enable(15),t.anisotropy&&o.enable(16),t.alphaHash&&o.enable(17),t.batching&&o.enable(18),t.dispersion&&o.enable(19),t.retroreflection&&o.enable(24),t.diffuseRoughness&&o.enable(25),t.batchingColor&&o.enable(20),t.gradientMap&&o.enable(21),t.packedNormalMap&&o.enable(22),t.vertexNormals&&o.enable(23),e.push(o.mask),o.disableAll(),t.fog&&o.enable(0),t.useFog&&o.enable(1),t.flatShading&&o.enable(2),t.logarithmicDepthBuffer&&o.enable(3),t.reversedDepthBuffer&&o.enable(4),t.skinning&&o.enable(5),t.morphTargets&&o.enable(6),t.morphNormals&&o.enable(7),t.morphColors&&o.enable(8),t.premultipliedAlpha&&o.enable(9),t.shadowMapEnabled&&o.enable(10),t.doubleSided&&o.enable(11),t.flipSided&&o.enable(12),t.useDepthPacking&&o.enable(13),t.dithering&&o.enable(14),t.transmission&&o.enable(15),t.sheen&&o.enable(16),t.opaque&&o.enable(17),t.pointsUvs&&o.enable(18),t.decodeVideoTexture&&o.enable(19),t.decodeVideoTextureEmissive&&o.enable(20),t.alphaToCoverage&&o.enable(21),t.numLightProbeGrids>0&&o.enable(22),t.hasPositionAttribute&&o.enable(23),e.push(o.mask)}function v(e){let t=f[e.type],n;if(t){let e=Tn[t];n=Pt.clone(e.uniforms)}else n=e.uniforms;return n}function y(t,n){let r=u.get(n);return r===void 0?(r=new Ki(e,n,t,i),l.push(r),u.set(n,r)):++r.usedTimes,r}function b(e){if(--e.usedTimes===0){let t=l.indexOf(e);l[t]=l[l.length-1],l.pop(),u.delete(e.cacheKey),e.destroy()}}function x(e){s.remove(e)}function S(){s.dispose()}return{getParameters:m,getProgramCacheKey:h,getUniforms:v,acquireProgram:y,releaseProgram:b,releaseShaderCache:x,programs:l,dispose:S}}function Qi(){let e=new WeakMap;function t(t){return e.has(t)}function n(t){let n=e.get(t);return n===void 0&&(n={},e.set(t,n)),n}function r(t){e.delete(t)}function i(t,n,r){e.get(t)[n]=r}function a(){e=new WeakMap}return{has:t,get:n,remove:r,update:i,dispose:a}}function $i(e,t){return e.groupOrder===t.groupOrder?e.renderOrder===t.renderOrder?e.material.id===t.material.id?e.materialVariant===t.materialVariant?e.z===t.z?e.id-t.id:e.z-t.z:e.materialVariant-t.materialVariant:e.material.id-t.material.id:e.renderOrder-t.renderOrder:e.groupOrder-t.groupOrder}function ea(e,t){return e.groupOrder===t.groupOrder?e.renderOrder===t.renderOrder?e.z===t.z?e.id-t.id:t.z-e.z:e.renderOrder-t.renderOrder:e.groupOrder-t.groupOrder}function ta(){let e=[],t=0,n=[],r=[],i=[];function a(){t=0,n.length=0,r.length=0,i.length=0}function o(e){let t=0;return e.isInstancedMesh&&(t+=2),e.isSkinnedMesh&&(t+=1),t}function s(n,r,i,a,s,c){let l=e[t];return l===void 0?(l={id:n.id,object:n,geometry:r,material:i,materialVariant:o(n),groupOrder:a,renderOrder:n.renderOrder,z:s,group:c},e[t]=l):(l.id=n.id,l.object=n,l.geometry=r,l.material=i,l.materialVariant=o(n),l.groupOrder=a,l.renderOrder=n.renderOrder,l.z=s,l.group=c),t++,l}function c(e,t,a,o,c,l,u){u.reversedDepth===!0&&(c=-c);let d=s(e,t,a,o,c,l);a.transmission>0?r.push(d):a.transparent===!0?i.push(d):n.push(d)}function l(e,t,a,o,c,l){let u=s(e,t,a,o,c,l);a.transmission>0?r.unshift(u):a.transparent===!0?i.unshift(u):n.unshift(u)}function u(e,t){n.length>1&&n.sort(e||$i),r.length>1&&r.sort(t||ea),i.length>1&&i.sort(t||ea)}function d(){for(let n=t,r=e.length;n<r;n++){let t=e[n];if(t.id===null)break;t.id=null,t.object=null,t.geometry=null,t.material=null,t.group=null}}return{opaque:n,transmissive:r,transparent:i,init:a,push:c,unshift:l,finish:d,sort:u}}function na(){let e=new WeakMap;function t(t,n){let r=e.get(t),i;return r===void 0?(i=new ta,e.set(t,[i])):n>=r.length?(i=new ta,r.push(i)):i=r[n],i}function n(){e=new WeakMap}return{get:t,dispose:n}}function ra(){let e={};return{get:function(t){if(e[t.id]!==void 0)return e[t.id];let n;switch(t.type){case`SunLight`:case`DirectionalLight`:n={direction:new q,color:new K};break;case`SpotLight`:n={position:new q,direction:new q,color:new K,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case`PointLight`:n={position:new q,color:new K,distance:0,decay:0};break;case`HemisphereLight`:n={direction:new q,skyColor:new K,groundColor:new K};break;case`RectAreaLight`:n={color:new K,position:new q,halfWidth:new q,halfHeight:new q}}return e[t.id]=n,n}}}function ia(){let e={};return{get:function(t){if(e[t.id]!==void 0)return e[t.id];let n;switch(t.type){case`SunLight`:case`DirectionalLight`:n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new rt};break;case`SpotLight`:n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new rt};break;case`PointLight`:n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new rt,shadowCameraNear:1,shadowCameraFar:1e3}}return e[t.id]=n,n}}}var aa=0;function oa(e,t){return(t.castShadow?2:0)-(e.castShadow?2:0)+ +!!t.map-!!e.map}function sa(e){let t=new ra,n=ia(),r={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let e=0;e<9;e++)r.probe.push(new q);let i=new q,a=new wt,o=new wt;function s(i){let a=0,o=0,s=0;for(let e=0;e<9;e++)r.probe[e].set(0,0,0);let c=0,l=0,u=0,d=0,f=0,p=0,m=0,h=0,g=0,_=0,v=0,y=0,b=0,x=0;i.sort(oa);for(let e=0,S=i.length;e<S;e++){let S=i[e],C=S.color,w=S.intensity,T=S.distance,E=null;if(S.shadow&&S.shadow.map&&(E=S.shadow.map.texture.format===1030?S.shadow.map.texture:S.shadow.map.depthTexture||S.shadow.map.texture),S.isAmbientLight)a+=C.r*w,o+=C.g*w,s+=C.b*w;else if(S.isLightProbe){for(let e=0;e<9;e++)r.probe[e].addScaledVector(S.sh.coefficients[e],w);x++}else if(S.isSunLight){let e=t.get(S);if(e.color.copy(S.color).multiplyScalar(S.intensity),S.castShadow){let e=S.shadow,t=n.get(S);t.shadowIntensity=e.intensity,t.shadowBias=e.bias,t.shadowNormalBias=e.normalBias,t.shadowRadius=e.radius,t.shadowMapSize.copy(e.mapSize).multiply(e.getFrameExtents()),r.sunShadow[l]=t,r.sunShadowMap[l]=E;let i=e.getViewportCount();for(let t=0;t<i;t++)r.sunShadowMatrix[u+t]=e.getMatrix(t),r.sunShadowCascade[u+t]=e._cascadeData[t];u+=i,l++}r.sun[c]=e,c++}else if(S.isDirectionalLight){let e=t.get(S);if(e.color.copy(S.color).multiplyScalar(S.intensity),S.castShadow){let e=S.shadow,t=n.get(S);t.shadowIntensity=e.intensity,t.shadowBias=e.bias,t.shadowNormalBias=e.normalBias,t.shadowRadius=e.radius,t.shadowMapSize=e.mapSize,r.directionalShadow[d]=t,r.directionalShadowMap[d]=E,r.directionalShadowMatrix[d]=S.shadow.matrix,g++}r.directional[d]=e,d++}else if(S.isSpotLight){let e=t.get(S);e.position.setFromMatrixPosition(S.matrixWorld),e.color.copy(C).multiplyScalar(w),e.distance=T,e.coneCos=Math.cos(S.angle),e.penumbraCos=Math.cos(S.angle*(1-S.penumbra)),e.decay=S.decay,r.spot[p]=e;let i=S.shadow;if(S.map&&(r.spotLightMap[y]=S.map,y++,i.updateMatrices(S),S.castShadow&&b++),r.spotLightMatrix[p]=i.matrix,S.castShadow){let e=n.get(S);e.shadowIntensity=i.intensity,e.shadowBias=i.bias,e.shadowNormalBias=i.normalBias,e.shadowRadius=i.radius,e.shadowMapSize=i.mapSize,r.spotShadow[p]=e,r.spotShadowMap[p]=E,v++}p++}else if(S.isRectAreaLight){let e=t.get(S);e.color.copy(C).multiplyScalar(w),e.halfWidth.set(S.width*.5,0,0),e.halfHeight.set(0,S.height*.5,0),r.rectArea[m]=e,m++}else if(S.isPointLight){let e=t.get(S);if(e.color.copy(S.color).multiplyScalar(S.intensity),e.distance=S.distance,e.decay=S.decay,S.castShadow){let e=S.shadow,t=n.get(S);t.shadowIntensity=e.intensity,t.shadowBias=e.bias,t.shadowNormalBias=e.normalBias,t.shadowRadius=e.radius,t.shadowMapSize=e.mapSize,t.shadowCameraNear=e.camera.near,t.shadowCameraFar=e.camera.far,r.pointShadow[f]=t,r.pointShadowMap[f]=E,r.pointShadowMatrix[f]=S.shadow.matrix,_++}r.point[f]=e,f++}else if(S.isHemisphereLight){let e=t.get(S);e.skyColor.copy(S.color).multiplyScalar(w),e.groundColor.copy(S.groundColor).multiplyScalar(w),r.hemi[h]=e,h++}}m>0&&(e.has(`OES_texture_float_linear`)===!0?(r.rectAreaLTC1=X.LTC_FLOAT_1,r.rectAreaLTC2=X.LTC_FLOAT_2):(r.rectAreaLTC1=X.LTC_HALF_1,r.rectAreaLTC2=X.LTC_HALF_2)),r.ambient[0]=a,r.ambient[1]=o,r.ambient[2]=s;let S=r.hash;(S.sunLength!==c||S.directionalLength!==d||S.pointLength!==f||S.spotLength!==p||S.rectAreaLength!==m||S.hemiLength!==h||S.numSunShadows!==l||S.numDirectionalShadows!==g||S.numPointShadows!==_||S.numSpotShadows!==v||S.numSpotMaps!==y||S.numLightProbes!==x)&&(r.sun.length=c,r.directional.length=d,r.spot.length=p,r.rectArea.length=m,r.point.length=f,r.hemi.length=h,r.sunShadow.length=l,r.sunShadowMap.length=l,r.sunShadowMatrix.length=u,r.sunShadowCascade.length=u,r.directionalShadow.length=g,r.directionalShadowMap.length=g,r.directionalShadowMatrix.length=g,r.pointShadow.length=_,r.pointShadowMap.length=_,r.pointShadowMatrix.length=_,r.spotShadow.length=v,r.spotShadowMap.length=v,r.spotLightMatrix.length=v+y-b,r.spotLightMap.length=y,r.numSpotLightShadowsWithMaps=b,r.numLightProbes=x,S.sunLength=c,S.directionalLength=d,S.pointLength=f,S.spotLength=p,S.rectAreaLength=m,S.hemiLength=h,S.numSunShadows=l,S.numDirectionalShadows=g,S.numPointShadows=_,S.numSpotShadows=v,S.numSpotMaps=y,S.numLightProbes=x,r.version=aa++)}function c(e,t){let n=0,s=0,c=0,l=0,u=0,d=0,f=t.matrixWorldInverse;for(let t=0,p=e.length;t<p;t++){let p=e[t];if(p.isSunLight){let e=r.sun[n];e.direction.setFromMatrixPosition(p.matrixWorld),e.direction.transformDirection(f),n++}else if(p.isDirectionalLight){let e=r.directional[s];e.direction.setFromMatrixPosition(p.matrixWorld),i.setFromMatrixPosition(p.target.matrixWorld),e.direction.sub(i),e.direction.transformDirection(f),s++}else if(p.isSpotLight){let e=r.spot[l];e.position.setFromMatrixPosition(p.matrixWorld),e.position.applyMatrix4(f),e.direction.setFromMatrixPosition(p.matrixWorld),i.setFromMatrixPosition(p.target.matrixWorld),e.direction.sub(i),e.direction.transformDirection(f),l++}else if(p.isRectAreaLight){let e=r.rectArea[u];e.position.setFromMatrixPosition(p.matrixWorld),e.position.applyMatrix4(f),o.identity(),a.copy(p.matrixWorld),a.premultiply(f),o.extractRotation(a),e.halfWidth.set(p.width*.5,0,0),e.halfHeight.set(0,p.height*.5,0),e.halfWidth.applyMatrix4(o),e.halfHeight.applyMatrix4(o),u++}else if(p.isPointLight){let e=r.point[c];e.position.setFromMatrixPosition(p.matrixWorld),e.position.applyMatrix4(f),c++}else if(p.isHemisphereLight){let e=r.hemi[d];e.direction.setFromMatrixPosition(p.matrixWorld),e.direction.transformDirection(f),d++}}}return{setup:s,setupView:c,state:r}}function ca(e){let t=new sa(e),n=[],r=[],i=[];function a(e){u.camera=e,n.length=0,r.length=0,i.length=0}function o(e){e.isLightProbeGrid?i.push(e):n.push(e)}function s(e){r.push(e)}function c(){t.setup(n),i.sort((e,t)=>e.priority-t.priority||e.id-t.id)}function l(e){t.setupView(n,e)}let u={lightsArray:n,shadowsArray:r,lightProbeGridArray:i,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:a,state:u,setupLights:c,setupLightsView:l,pushLight:o,pushShadow:s}}function la(e){let t=new WeakMap;function n(n,r=0){let i=t.get(n),a;return i===void 0?(a=new ca(e),t.set(n,[a])):r>=i.length?(a=new ca(e),i.push(a)):a=i[r],a}function r(){t=new WeakMap}return{get:n,dispose:r}}var ua=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,da=`uniform sampler2D shadow_pass;
uniform vec2 resolution;
uniform float radius;
void main() {
	const float samples = float( VSM_SAMPLES );
	float mean = 0.0;
	float squared_mean = 0.0;
	float uvStride = samples <= 1.0 ? 0.0 : 2.0 / ( samples - 1.0 );
	float uvStart = samples <= 1.0 ? 0.0 : - 1.0;
	for ( float i = 0.0; i < samples; i ++ ) {
		float uvOffset = uvStart + i * uvStride;
		#ifdef HORIZONTAL_PASS
			vec2 distribution = texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution ).rg;
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution ).r;
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( max( 0.0, squared_mean - mean * mean ) );
	gl_FragColor = vec4( mean, std_dev, 0.0, 1.0 );
}`,fa=[new q(1,0,0),new q(-1,0,0),new q(0,1,0),new q(0,-1,0),new q(0,0,1),new q(0,0,-1)],pa=[new q(0,-1,0),new q(0,-1,0),new q(0,0,1),new q(0,0,-1),new q(0,-1,0),new q(0,-1,0)],ma=new wt,ha=new q,ga=new q;function _a(e,t,n){let r=new oe,i=new rt,a=new rt,o=new Ct,s=new We,c=new Wt,l={},u=n.maxTextureSize,d={0:1,1:0,2:2},f=new A({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new rt},radius:{value:4}},vertexShader:ua,fragmentShader:da}),p=f.clone();p.defines.HORIZONTAL_PASS=1;let m=new yt;m.setAttribute(`position`,new Xe(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let h=new lt(m,f),g=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=1;let _=this.type;this.render=function(t,n,s){if(g.enabled===!1||g.autoUpdate===!1&&g.needsUpdate===!1||t.length===0)return;this.type===2&&(_t(`WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead.`),this.type=1);let c=e.getRenderTarget(),l=e.getActiveCubeFace(),d=e.getActiveMipmapLevel(),f=e.state;f.setBlending(0),f.buffers.depth.getReversed()===!0?f.buffers.color.setClear(0,0,0,0):f.buffers.color.setClear(1,1,1,1),f.buffers.depth.setTest(!0),f.setScissorTest(!1);let p=_!==this.type;p&&n.traverse(function(e){e.material&&(Array.isArray(e.material)?e.material.forEach(e=>e.needsUpdate=!0):e.material.needsUpdate=!0)});for(let c=0,l=t.length;c<l;c++){let l=t[c],d=l.shadow;if(d===void 0){_t(`WebGLShadowMap:`,l,`has no shadow.`);continue}if(d.autoUpdate===!1&&d.needsUpdate===!1)continue;i.copy(d.mapSize);let m=d.getFrameExtents();i.multiply(m),a.copy(d.mapSize),(i.x>u||i.y>u)&&(i.x>u&&(a.x=Math.floor(u/m.x),i.x=a.x*m.x,d.mapSize.x=a.x),i.y>u&&(a.y=Math.floor(u/m.y),i.y=a.y*m.y,d.mapSize.y=a.y));let h=e.state.buffers.depth.getReversed();if(d.camera._reversedDepth=h,d.map===null||p===!0){if(d.map!==null&&(d.map.depthTexture!==null&&(d.map.depthTexture.dispose(),d.map.depthTexture=null),d.map.dispose()),this.type===3){if(l.isPointLight){_t(`WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.`);continue}d.map=new Ue(i.x,i.y,{format:Oe,type:k,minFilter:dt,magFilter:dt,generateMipmaps:!1}),d.map.texture.name=l.name+`.shadowMap`,d.map.depthTexture=new F(i.x,i.y,ne),d.map.depthTexture.name=l.name+`.shadowMapDepth`,d.map.depthTexture.format=Ae,d.map.depthTexture.compareFunction=null,d.map.depthTexture.minFilter=Jt,d.map.depthTexture.magFilter=Jt}else l.isPointLight?(d.map=new Pn(i.x),d.map.depthTexture=new Qt(i.x,Ze)):(d.map=new Ue(i.x,i.y),d.map.depthTexture=new F(i.x,i.y,Ze)),d.map.depthTexture.name=l.name+`.shadowMap`,d.map.depthTexture.format=Ae,this.type===1?(d.map.depthTexture.compareFunction=h?518:515,d.map.depthTexture.minFilter=dt,d.map.depthTexture.magFilter=dt):(d.map.depthTexture.compareFunction=null,d.map.depthTexture.minFilter=Jt,d.map.depthTexture.magFilter=Jt);d.camera.updateProjectionMatrix()}d.map.isWebGLCubeRenderTarget!==!0&&(d.map.width!==i.x||d.map.height!==i.y)&&d.map.setSize(i.x,i.y);let g=d.map.isWebGLCubeRenderTarget?6:d.getViewportCount();l.isPointLight!==!0&&d.updateMatrices(l,s);let _=d.camera.layers.mask&4294967294?d.camera.layers:s.layers;for(let t=0;t<g;t++){let i=d.getCamera(t);if(l.isPointLight){let e=d.camera,n=d.matrix,r=l.distance||e.far;r!==e.far&&(e.far=r,e.updateProjectionMatrix()),ha.setFromMatrixPosition(l.matrixWorld),e.position.copy(ha),ga.copy(e.position),ga.add(fa[t]),e.up.copy(pa[t]),e.lookAt(ga),e.updateMatrixWorld(),n.makeTranslation(-ha.x,-ha.y,-ha.z),ma.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),d._frustum.setFromProjectionMatrix(ma,e.coordinateSystem,e.reversedDepth)}if(d.map.isWebGLCubeRenderTarget)e.setRenderTarget(d.map,t),e.clear();else{t===0&&(e.setRenderTarget(d.map),e.clear());let n=d.getViewport(t);o.set(a.x*n.x,a.y*n.y,a.x*n.z,a.y*n.w),f.viewport(o)}r=d.getFrustum(t),b(n,s,i,l,_,this.type)}d.isPointLightShadow!==!0&&this.type===3&&v(d,s),d.needsUpdate=!1}_=this.type,g.needsUpdate=!1,e.setRenderTarget(c,l,d)};function v(n,r){let a=t.update(h);f.defines.VSM_SAMPLES!==n.blurSamples&&(f.defines.VSM_SAMPLES=n.blurSamples,p.defines.VSM_SAMPLES=n.blurSamples,f.needsUpdate=!0,p.needsUpdate=!0),n.mapPass===null?n.mapPass=new Ue(i.x,i.y,{format:Oe,type:k}):(n.mapPass.width!==n.map.width||n.mapPass.height!==n.map.height)&&n.mapPass.setSize(n.map.width,n.map.height),f.uniforms.shadow_pass.value=n.map.depthTexture,f.uniforms.resolution.value.set(n.map.width,n.map.height),f.uniforms.radius.value=n.radius,e.setRenderTarget(n.mapPass),e.clear(),e.renderBufferDirect(r,null,a,f,h,null),p.uniforms.shadow_pass.value=n.mapPass.texture,p.uniforms.resolution.value.set(n.map.width,n.map.height),p.uniforms.radius.value=n.radius,e.setRenderTarget(n.map),e.clear(),e.renderBufferDirect(r,null,a,p,h,null)}function y(t,n,r,i){let a=null,o=r.isPointLight===!0?t.customDistanceMaterial:t.customDepthMaterial;if(o!==void 0)a=o;else if(a=r.isPointLight===!0?c:s,e.localClippingEnabled&&n.clipShadows===!0&&Array.isArray(n.clippingPlanes)&&n.clippingPlanes.length!==0||n.displacementMap&&n.displacementScale!==0||n.alphaMap&&n.alphaTest>0||n.map&&n.alphaTest>0||n.alphaToCoverage===!0){let e=a.uuid,t=n.uuid,r=l[e];r===void 0&&(r={},l[e]=r);let i=r[t];i===void 0&&(i=a.clone(),r[t]=i,n.addEventListener(`dispose`,x)),a=i}if(a.visible=n.visible,a.wireframe=n.wireframe,i===3?a.side=n.shadowSide===null?n.side:n.shadowSide:a.side=n.shadowSide===null?d[n.side]:n.shadowSide,a.alphaMap=n.alphaMap,a.alphaTest=n.alphaToCoverage===!0?.5:n.alphaTest,a.map=n.map,a.clipShadows=n.clipShadows,a.clippingPlanes=n.clippingPlanes,a.clipIntersection=n.clipIntersection,a.displacementMap=n.displacementMap,a.displacementScale=n.displacementScale,a.displacementBias=n.displacementBias,a.wireframeLinewidth=n.wireframeLinewidth,a.linewidth=n.linewidth,r.isPointLight===!0&&a.isMeshDistanceMaterial===!0){let t=e.properties.get(a);t.light=r}return a}function b(n,i,a,o,s,c){if(n.visible===!1)return;if(n.layers.test(s)&&(n.isMesh||n.isLine||n.isPoints)&&(n.castShadow||n.receiveShadow&&c===3)&&(!n.frustumCulled||n.intersectsFrustum(r))){n.modelViewMatrix.multiplyMatrices(a.matrixWorldInverse,n.matrixWorld);let r=t.update(n),s=n.material;if(Array.isArray(s)){let t=r.groups;for(let l=0,u=t.length;l<u;l++){let u=t[l],d=s[u.materialIndex];if(d&&d.visible){let t=y(n,d,o,c);n.onBeforeShadow(e,n,i,a,r,t,u),e.renderBufferDirect(a,null,r,t,n,u),n.onAfterShadow(e,n,i,a,r,t,u)}}}else if(s.visible){let t=y(n,s,o,c);n.onBeforeShadow(e,n,i,a,r,t,null),e.renderBufferDirect(a,null,r,t,n,null),n.onAfterShadow(e,n,i,a,r,t,null)}}let l=n.children;for(let e=0,t=l.length;e<t;e++)b(l[e],i,a,o,s,c)}function x(e){e.target.removeEventListener(`dispose`,x);for(let t in l){let n=l[t],r=e.target.uuid;r in n&&(n[r].dispose(),delete n[r])}}}function va(e,t){function n(){let t=!1,n=new Ct,r=null,i=new Ct(0,0,0,0);return{setMask:function(n){r!==n&&!t&&(e.colorMask(n,n,n,n),r=n)},setLocked:function(e){t=e},setClear:function(t,r,a,o,s){s===!0&&(t*=o,r*=o,a*=o),n.set(t,r,a,o),i.equals(n)===!1&&(e.clearColor(t,r,a,o),i.copy(n))},reset:function(){t=!1,r=null,i.set(-1,0,0,0)}}}function r(){let n=!1,r=!1,i=null,a=null,o=null;return{setReversed:function(e){if(r!==e){let n=t.get(`EXT_clip_control`);e?n.clipControlEXT(n.LOWER_LEFT_EXT,n.ZERO_TO_ONE_EXT):n.clipControlEXT(n.LOWER_LEFT_EXT,n.NEGATIVE_ONE_TO_ONE_EXT),r=e;let i=o;o=null,this.setClear(i)}},getReversed:function(){return r},setTest:function(t){t?z(e.DEPTH_TEST):B(e.DEPTH_TEST)},setMask:function(t){i!==t&&!n&&(e.depthMask(t),i=t)},setFunc:function(t){if(r&&(t=pt[t]),a!==t){switch(t){case 0:e.depthFunc(e.NEVER);break;case 1:e.depthFunc(e.ALWAYS);break;case 2:e.depthFunc(e.LESS);break;case 3:e.depthFunc(e.LEQUAL);break;case 4:e.depthFunc(e.EQUAL);break;case 5:e.depthFunc(e.GEQUAL);break;case 6:e.depthFunc(e.GREATER);break;case 7:e.depthFunc(e.NOTEQUAL);break;default:e.depthFunc(e.LEQUAL)}a=t}},setLocked:function(e){n=e},setClear:function(t){o!==t&&(o=t,r&&(t=1-t),e.clearDepth(t))},reset:function(){n=!1,i=null,a=null,o=null,r=!1}}}function i(){let t=!1,n=null,r=null,i=null,a=null,o=null,s=null,c=null,l=null;return{setTest:function(n){t||(n?z(e.STENCIL_TEST):B(e.STENCIL_TEST))},setMask:function(r){n!==r&&!t&&(e.stencilMask(r),n=r)},setFunc:function(t,n,o){(r!==t||i!==n||a!==o)&&(e.stencilFunc(t,n,o),r=t,i=n,a=o)},setOp:function(t,n,r){(o!==t||s!==n||c!==r)&&(e.stencilOp(t,n,r),o=t,s=n,c=r)},setLocked:function(e){t=e},setClear:function(t){l!==t&&(e.clearStencil(t),l=t)},reset:function(){t=!1,n=null,r=null,i=null,a=null,o=null,s=null,c=null,l=null}}}let a=new n,o=new r,s=new i,c={},l=new WeakMap,u={},d={},f={},p=new WeakMap,m=[],h=null,g=!1,_=null,v=null,y=null,b=null,x=null,S=null,C=null,w=new K(0,0,0),T=0,E=!1,D=null,O=null,k=null,A=null,j=null,M=e.getParameter(e.MAX_COMBINED_TEXTURE_IMAGE_UNITS),N=!1,P=0,F=e.getParameter(e.VERSION);F.indexOf(`WebGL`)===-1?F.indexOf(`OpenGL ES`)!==-1&&(P=parseFloat(/^OpenGL ES (\d)/.exec(F)[1]),N=P>=2):(P=parseFloat(/^WebGL (\d)/.exec(F)[1]),N=P>=1);let I=null,L={},ee=e.getParameter(e.SCISSOR_BOX),te=e.getParameter(e.VIEWPORT),R=new Ct().fromArray(ee),ne=new Ct().fromArray(te);function re(t,n,r,i){let a=new Uint8Array(4),o=e.createTexture();e.bindTexture(t,o),e.texParameteri(t,e.TEXTURE_MIN_FILTER,e.NEAREST),e.texParameteri(t,e.TEXTURE_MAG_FILTER,e.NEAREST);for(let o=0;o<r;o++)t===e.TEXTURE_3D||t===e.TEXTURE_2D_ARRAY?e.texImage3D(n,0,e.RGBA,1,1,i,0,e.RGBA,e.UNSIGNED_BYTE,a):e.texImage2D(n+o,0,e.RGBA,1,1,0,e.RGBA,e.UNSIGNED_BYTE,a);return o}let ie={};ie[e.TEXTURE_2D]=re(e.TEXTURE_2D,e.TEXTURE_2D,1),ie[e.TEXTURE_CUBE_MAP]=re(e.TEXTURE_CUBE_MAP,e.TEXTURE_CUBE_MAP_POSITIVE_X,6),ie[e.TEXTURE_2D_ARRAY]=re(e.TEXTURE_2D_ARRAY,e.TEXTURE_2D_ARRAY,1,1),ie[e.TEXTURE_3D]=re(e.TEXTURE_3D,e.TEXTURE_3D,1,1),a.setClear(0,0,0,1),o.setClear(1),s.setClear(0),z(e.DEPTH_TEST),o.setFunc(3),de(!1),fe(1),z(e.CULL_FACE),V(0);function z(t){u[t]!==!0&&(e.enable(t),u[t]=!0)}function B(t){u[t]!==!1&&(e.disable(t),u[t]=!1)}function ae(t,n){return f[t]!==n&&(e.bindFramebuffer(t,n),f[t]=n,t===e.DRAW_FRAMEBUFFER&&(f[e.FRAMEBUFFER]=n),t===e.FRAMEBUFFER&&(f[e.DRAW_FRAMEBUFFER]=n),!0)}function oe(t,n){let r=m,i=!1;if(t){r=p.get(n),r===void 0&&(r=[],p.set(n,r));let a=t.textures;if(r.length!==a.length||r[0]!==e.COLOR_ATTACHMENT0){for(let t=0,n=a.length;t<n;t++)r[t]=e.COLOR_ATTACHMENT0+t;r.length=a.length,i=!0}}else r[0]!==e.BACK&&(r[0]=e.BACK,i=!0);i&&e.drawBuffers(r)}function se(t){return h!==t&&(e.useProgram(t),h=t,!0)}let ce={100:e.FUNC_ADD,101:e.FUNC_SUBTRACT,102:e.FUNC_REVERSE_SUBTRACT};ce[103]=e.MIN,ce[104]=e.MAX;let le={200:e.ZERO,201:e.ONE,202:e.SRC_COLOR,204:e.SRC_ALPHA,210:e.SRC_ALPHA_SATURATE,208:e.DST_COLOR,206:e.DST_ALPHA,203:e.ONE_MINUS_SRC_COLOR,205:e.ONE_MINUS_SRC_ALPHA,209:e.ONE_MINUS_DST_COLOR,207:e.ONE_MINUS_DST_ALPHA,211:e.CONSTANT_COLOR,212:e.ONE_MINUS_CONSTANT_COLOR,213:e.CONSTANT_ALPHA,214:e.ONE_MINUS_CONSTANT_ALPHA};function V(t,n,r,i,a,o,s,c,l,u){if(t===0)g===!0&&(B(e.BLEND),g=!1);else if(g===!1&&(z(e.BLEND),g=!0),t!==5){if(t!==_||u!==E){if((v!==100||x!==100)&&(e.blendEquation(e.FUNC_ADD),v=100,x=100),u)switch(t){case 1:e.blendFuncSeparate(e.ONE,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case 2:e.blendFunc(e.ONE,e.ONE);break;case 3:e.blendFuncSeparate(e.ZERO,e.ONE_MINUS_SRC_COLOR,e.ZERO,e.ONE);break;case 4:e.blendFuncSeparate(e.DST_COLOR,e.ONE_MINUS_SRC_ALPHA,e.ZERO,e.ONE);break;default:ke(`WebGLState: Invalid blending: `,t)}else switch(t){case 1:e.blendFuncSeparate(e.SRC_ALPHA,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case 2:e.blendFuncSeparate(e.SRC_ALPHA,e.ONE,e.ONE,e.ONE);break;case 3:ke(`WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true`);break;case 4:ke(`WebGLState: MultiplyBlending requires material.premultipliedAlpha = true`);break;default:ke(`WebGLState: Invalid blending: `,t)}y=null,b=null,S=null,C=null,w.set(0,0,0),T=0,_=t,E=u}}else a||=n,o||=r,s||=i,(n!==v||a!==x)&&(e.blendEquationSeparate(ce[n],ce[a]),v=n,x=a),(r!==y||i!==b||o!==S||s!==C)&&(e.blendFuncSeparate(le[r],le[i],le[o],le[s]),y=r,b=i,S=o,C=s),(c.equals(w)===!1||l!==T)&&(e.blendColor(c.r,c.g,c.b,l),w.copy(c),T=l),_=t,E=!1}function ue(t,n){t.side===2?B(e.CULL_FACE):z(e.CULL_FACE);let r=t.side===1;n&&(r=!r),de(r),t.blending===1&&t.transparent===!1?V(0):V(t.blending,t.blendEquation,t.blendSrc,t.blendDst,t.blendEquationAlpha,t.blendSrcAlpha,t.blendDstAlpha,t.blendColor,t.blendAlpha,t.premultipliedAlpha),o.setFunc(t.depthFunc),o.setTest(t.depthTest),o.setMask(t.depthWrite),a.setMask(t.colorWrite);let i=t.stencilWrite;s.setTest(i),i&&(s.setMask(t.stencilWriteMask),s.setFunc(t.stencilFunc,t.stencilRef,t.stencilFuncMask),s.setOp(t.stencilFail,t.stencilZFail,t.stencilZPass)),me(t.polygonOffset,t.polygonOffsetFactor,t.polygonOffsetUnits),t.alphaToCoverage===!0?z(e.SAMPLE_ALPHA_TO_COVERAGE):B(e.SAMPLE_ALPHA_TO_COVERAGE)}function de(t){D!==t&&(t?e.frontFace(e.CW):e.frontFace(e.CCW),D=t)}function fe(t){t===0?B(e.CULL_FACE):(z(e.CULL_FACE),t!==O&&(t===1?e.cullFace(e.BACK):t===2?e.cullFace(e.FRONT):e.cullFace(e.FRONT_AND_BACK))),O=t}function pe(t){t!==k&&(N&&e.lineWidth(t),k=t)}function me(t,n,r){t?(z(e.POLYGON_OFFSET_FILL),(A!==n||j!==r)&&(A=n,j=r,o.getReversed()&&(n=-n,r=-r),e.polygonOffset(n,r))):B(e.POLYGON_OFFSET_FILL)}function he(t){t?z(e.SCISSOR_TEST):B(e.SCISSOR_TEST)}function ge(t){t===void 0&&(t=e.TEXTURE0+M-1),I!==t&&(e.activeTexture(t),I=t)}function _e(t,n,r){r===void 0&&(r=I===null?e.TEXTURE0+M-1:I);let i=L[r];i===void 0&&(i={type:void 0,texture:void 0},L[r]=i),(i.type!==t||i.texture!==n)&&(I!==r&&(e.activeTexture(r),I=r),e.bindTexture(t,n||ie[t]),i.type=t,i.texture=n)}function ve(){let t=L[I];t!==void 0&&t.type!==void 0&&(e.bindTexture(t.type,null),t.type=void 0,t.texture=void 0)}function ye(){try{e.compressedTexImage2D(...arguments)}catch(e){ke(`WebGLState:`,e)}}function be(){try{e.compressedTexImage3D(...arguments)}catch(e){ke(`WebGLState:`,e)}}function xe(){try{e.texSubImage2D(...arguments)}catch(e){ke(`WebGLState:`,e)}}function Se(){try{e.texSubImage3D(...arguments)}catch(e){ke(`WebGLState:`,e)}}function Ce(){try{e.compressedTexSubImage2D(...arguments)}catch(e){ke(`WebGLState:`,e)}}function we(){try{e.compressedTexSubImage3D(...arguments)}catch(e){ke(`WebGLState:`,e)}}function Te(){try{e.texStorage2D(...arguments)}catch(e){ke(`WebGLState:`,e)}}function H(){try{e.texStorage3D(...arguments)}catch(e){ke(`WebGLState:`,e)}}function Ee(){try{e.texImage2D(...arguments)}catch(e){ke(`WebGLState:`,e)}}function De(){try{e.texImage3D(...arguments)}catch(e){ke(`WebGLState:`,e)}}function Oe(t){return d[t]===void 0?e.getParameter(t):d[t]}function U(t,n){d[t]!==n&&(e.pixelStorei(t,n),d[t]=n)}function Ae(t){R.equals(t)===!1&&(e.scissor(t.x,t.y,t.z,t.w),R.copy(t))}function W(t){ne.equals(t)===!1&&(e.viewport(t.x,t.y,t.z,t.w),ne.copy(t))}function G(t,n){let r=l.get(n);r===void 0&&(r=new WeakMap,l.set(n,r));let i=r.get(t);i===void 0&&(i=e.getUniformBlockIndex(n,t.name),e.uniformBlockBinding(n,i,i),r.set(t,i))}function je(t,n,r){let i=l.get(n).get(t);c[i]!==r&&(e.bindBufferBase(e.UNIFORM_BUFFER,i,r),c[i]=r)}function Me(){e.disable(e.BLEND),e.disable(e.CULL_FACE),e.disable(e.DEPTH_TEST),e.disable(e.POLYGON_OFFSET_FILL),e.disable(e.SCISSOR_TEST),e.disable(e.STENCIL_TEST),e.disable(e.SAMPLE_ALPHA_TO_COVERAGE),e.blendEquation(e.FUNC_ADD),e.blendFunc(e.ONE,e.ZERO),e.blendFuncSeparate(e.ONE,e.ZERO,e.ONE,e.ZERO),e.blendColor(0,0,0,0),e.colorMask(!0,!0,!0,!0),e.clearColor(0,0,0,0),e.depthMask(!0),e.depthFunc(e.LESS),o.setReversed(!1),e.clearDepth(1),e.stencilMask(4294967295),e.stencilFunc(e.ALWAYS,0,4294967295),e.stencilOp(e.KEEP,e.KEEP,e.KEEP),e.clearStencil(0),e.cullFace(e.BACK),e.frontFace(e.CCW),e.polygonOffset(0,0),e.activeTexture(e.TEXTURE0),e.bindFramebuffer(e.FRAMEBUFFER,null),e.bindFramebuffer(e.DRAW_FRAMEBUFFER,null),e.bindFramebuffer(e.READ_FRAMEBUFFER,null),e.useProgram(null),e.lineWidth(1),e.scissor(0,0,e.canvas.width,e.canvas.height),e.viewport(0,0,e.canvas.width,e.canvas.height),e.pixelStorei(e.PACK_ALIGNMENT,4),e.pixelStorei(e.UNPACK_ALIGNMENT,4),e.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,!1),e.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),e.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,e.BROWSER_DEFAULT_WEBGL),e.pixelStorei(e.PACK_ROW_LENGTH,0),e.pixelStorei(e.PACK_SKIP_PIXELS,0),e.pixelStorei(e.PACK_SKIP_ROWS,0),e.pixelStorei(e.UNPACK_ROW_LENGTH,0),e.pixelStorei(e.UNPACK_IMAGE_HEIGHT,0),e.pixelStorei(e.UNPACK_SKIP_PIXELS,0),e.pixelStorei(e.UNPACK_SKIP_ROWS,0),e.pixelStorei(e.UNPACK_SKIP_IMAGES,0),u={},d={},I=null,L={},f={},c={},p=new WeakMap,m=[],h=null,g=!1,_=null,v=null,y=null,b=null,x=null,S=null,C=null,w=new K(0,0,0),T=0,E=!1,D=null,O=null,k=null,A=null,j=null,R.set(0,0,e.canvas.width,e.canvas.height),ne.set(0,0,e.canvas.width,e.canvas.height),a.reset(),o.reset(),s.reset()}return{buffers:{color:a,depth:o,stencil:s},enable:z,disable:B,bindFramebuffer:ae,drawBuffers:oe,useProgram:se,setBlending:V,setMaterial:ue,setFlipSided:de,setCullFace:fe,setLineWidth:pe,setPolygonOffset:me,setScissorTest:he,activeTexture:ge,bindTexture:_e,unbindTexture:ve,compressedTexImage2D:ye,compressedTexImage3D:be,texImage2D:Ee,texImage3D:De,pixelStorei:U,getParameter:Oe,updateUBOMapping:G,uniformBlockBinding:je,texStorage2D:Te,texStorage3D:H,texSubImage2D:xe,texSubImage3D:Se,compressedTexSubImage2D:Ce,compressedTexSubImage3D:we,scissor:Ae,viewport:W,reset:Me}}function ya(e,t,n,r,i,a,o){let s=t.has(`WEBGL_multisampled_render_to_texture`)?t.get(`WEBGL_multisampled_render_to_texture`):null,c=typeof navigator>`u`?!1:/OculusBrowser/g.test(navigator.userAgent),l=new rt,u=new WeakMap,d=new Set,f,p=new WeakMap,m=new Set,h=new FinalizationRegistry(e=>m.delete(e)),g=!1;try{g=typeof OffscreenCanvas<`u`&&new OffscreenCanvas(1,1).getContext(`2d`)!==null}catch{}function _(e,t){return g?new OffscreenCanvas(e,t):Xt(`canvas`)}function v(e,t,n){let r=1,i=De(e);if((i.width>n||i.height>n)&&(r=n/Math.max(i.width,i.height)),r<1){if(typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<`u`&&e instanceof HTMLCanvasElement||typeof ImageBitmap<`u`&&e instanceof ImageBitmap||typeof VideoFrame<`u`&&e instanceof VideoFrame){let n=Math.floor(r*i.width),a=Math.floor(r*i.height);f===void 0&&(f=_(n,a));let o=t?_(n,a):f;return o.width=n,o.height=a,o.getContext(`2d`).drawImage(e,0,0,n,a),_t(`WebGLRenderer: Texture has been resized from (`+i.width+`x`+i.height+`) to (`+n+`x`+a+`).`),o}return`data`in e&&_t(`WebGLRenderer: Image in DataTexture is too big (`+i.width+`x`+i.height+`).`),e}return e}function y(e){return e.generateMipmaps}function b(t){e.generateMipmap(t)}function x(t){return t.isWebGLCubeRenderTarget?e.TEXTURE_CUBE_MAP:t.isWebGL3DRenderTarget?e.TEXTURE_3D:t.isWebGLArrayRenderTarget||t.isCompressedArrayTexture?e.TEXTURE_2D_ARRAY:e.TEXTURE_2D}function S(n,r,i,a,o,s=!1){if(n!==null){if(e[n]!==void 0)return e[n];_t(`WebGLRenderer: Attempt to use non-existing WebGL internal format '`+n+`'`)}let c;a&&(c=t.get(`EXT_texture_norm16`),c||_t(`WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension`));let l=r;if(r===e.RED&&(i===e.FLOAT&&(l=e.R32F),i===e.HALF_FLOAT&&(l=e.R16F),i===e.UNSIGNED_BYTE&&(l=e.R8),i===e.UNSIGNED_SHORT&&c&&(l=c.R16_EXT),i===e.SHORT&&c&&(l=c.R16_SNORM_EXT)),r===e.RED_INTEGER&&(i===e.UNSIGNED_BYTE&&(l=e.R8UI),i===e.UNSIGNED_SHORT&&(l=e.R16UI),i===e.UNSIGNED_INT&&(l=e.R32UI),i===e.BYTE&&(l=e.R8I),i===e.SHORT&&(l=e.R16I),i===e.INT&&(l=e.R32I)),r===e.RG&&(i===e.FLOAT&&(l=e.RG32F),i===e.HALF_FLOAT&&(l=e.RG16F),i===e.UNSIGNED_BYTE&&(l=e.RG8),i===e.UNSIGNED_SHORT&&c&&(l=c.RG16_EXT),i===e.SHORT&&c&&(l=c.RG16_SNORM_EXT)),r===e.RG_INTEGER&&(i===e.UNSIGNED_BYTE&&(l=e.RG8UI),i===e.UNSIGNED_SHORT&&(l=e.RG16UI),i===e.UNSIGNED_INT&&(l=e.RG32UI),i===e.BYTE&&(l=e.RG8I),i===e.SHORT&&(l=e.RG16I),i===e.INT&&(l=e.RG32I)),r===e.RGB_INTEGER&&(i===e.UNSIGNED_BYTE&&(l=e.RGB8UI),i===e.UNSIGNED_SHORT&&(l=e.RGB16UI),i===e.UNSIGNED_INT&&(l=e.RGB32UI),i===e.BYTE&&(l=e.RGB8I),i===e.SHORT&&(l=e.RGB16I),i===e.INT&&(l=e.RGB32I)),r===e.RGBA_INTEGER&&(i===e.UNSIGNED_BYTE&&(l=e.RGBA8UI),i===e.UNSIGNED_SHORT&&(l=e.RGBA16UI),i===e.UNSIGNED_INT&&(l=e.RGBA32UI),i===e.BYTE&&(l=e.RGBA8I),i===e.SHORT&&(l=e.RGBA16I),i===e.INT&&(l=e.RGBA32I)),r===e.RGB&&(i===e.UNSIGNED_SHORT&&c&&(l=c.RGB16_EXT),i===e.SHORT&&c&&(l=c.RGB16_SNORM_EXT),i===e.UNSIGNED_INT_5_9_9_9_REV&&(l=e.RGB9_E5),i===e.UNSIGNED_INT_10F_11F_11F_REV&&(l=e.R11F_G11F_B10F)),r===e.RGBA){let t=s?Qe:at.getTransfer(o);i===e.FLOAT&&(l=e.RGBA32F),i===e.HALF_FLOAT&&(l=e.RGBA16F),i===e.UNSIGNED_BYTE&&(l=t===`srgb`?e.SRGB8_ALPHA8:e.RGBA8),i===e.UNSIGNED_SHORT&&c&&(l=c.RGBA16_EXT),i===e.SHORT&&c&&(l=c.RGBA16_SNORM_EXT),i===e.UNSIGNED_SHORT_4_4_4_4&&(l=e.RGBA4),i===e.UNSIGNED_SHORT_5_5_5_1&&(l=e.RGB5_A1)}return(l===e.R16F||l===e.R32F||l===e.RG16F||l===e.RG32F||l===e.RGBA16F||l===e.RGBA32F)&&t.get(`EXT_color_buffer_float`),l}function C(t,n){let r;return t?n===null||n===1014||n===1020?r=e.DEPTH24_STENCIL8:n===1015?r=e.DEPTH32F_STENCIL8:n===1012&&(r=e.DEPTH24_STENCIL8,_t(`DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.`)):n===null||n===1014||n===1020?r=e.DEPTH_COMPONENT24:n===1015?r=e.DEPTH_COMPONENT32F:n===1012&&(r=e.DEPTH_COMPONENT16),r}function w(e,t){return y(e)===!0||e.isFramebufferTexture&&e.minFilter!==1003&&e.minFilter!==1006?Math.log2(Math.max(t.width,t.height))+1:e.mipmaps.length>0?e.mipmaps.length:e.isCompressedTexture&&Array.isArray(e.image)?t.mipmaps.length:1}function T(e){let t=new WeakRef(e);r.get(e).__ref=t,m.add(t),h.register(e,t,t)}function E(e){let t=r.get(e).__ref;t!==void 0&&(m.delete(t),h.unregister(t))}function D(e){k(e.target)}function O(e){A(e.target)}function k(e){e.removeEventListener(`dispose`,D),E(e),M(e),e.isVideoTexture&&u.delete(e),e.isHTMLTexture&&d.delete(e)}function A(e){e.removeEventListener(`dispose`,O),E(e),F(e)}function j(){for(let e of m){let t=e.deref();t!==void 0&&(t.isRenderTarget===!0?A(t):k(t))}m.clear(),d.clear()}function M(e){let t=r.get(e);if(t.__webglInit===void 0)return;let n=e.source,i=p.get(n);if(i){let r=i[t.__cacheKey];r.usedTimes--,r.usedTimes===0&&N(e),Object.keys(i).length===0&&p.delete(n)}r.remove(e)}function N(t){let n=r.get(t);e.deleteTexture(n.__webglTexture);let i=t.source,a=p.get(i);delete a[n.__cacheKey],o.memory.textures--}function F(t){let n=r.get(t);n.__depthDisposeCallback&&n.__depthDisposeCallback();let i=t.depthTexture;if(i&&i.renderTarget===t&&k(i),t.isWebGLCubeRenderTarget)for(let t=0;t<6;t++){if(Array.isArray(n.__webglFramebuffer[t]))for(let r=0;r<n.__webglFramebuffer[t].length;r++)e.deleteFramebuffer(n.__webglFramebuffer[t][r]);else e.deleteFramebuffer(n.__webglFramebuffer[t]);n.__webglDepthbuffer&&e.deleteRenderbuffer(n.__webglDepthbuffer[t])}else{if(Array.isArray(n.__webglFramebuffer))for(let t=0;t<n.__webglFramebuffer.length;t++)e.deleteFramebuffer(n.__webglFramebuffer[t]);else e.deleteFramebuffer(n.__webglFramebuffer);if(n.__webglDepthbuffer&&e.deleteRenderbuffer(n.__webglDepthbuffer),n.__webglMultisampledFramebuffer&&e.deleteFramebuffer(n.__webglMultisampledFramebuffer),n.__webglColorRenderbuffer)for(let t=0;t<n.__webglColorRenderbuffer.length;t++)n.__webglColorRenderbuffer[t]&&e.deleteRenderbuffer(n.__webglColorRenderbuffer[t]);n.__webglDepthRenderbuffer&&e.deleteRenderbuffer(n.__webglDepthRenderbuffer)}let a=t.textures;for(let t=0,n=a.length;t<n;t++){let n=r.get(a[t]);n.__webglTexture&&(e.deleteTexture(n.__webglTexture),o.memory.textures--),r.remove(a[t])}r.remove(t)}let I=0;function L(){I=0}function te(){return I}function ne(e){I=e}function re(){let e=I;return e>=i.maxTextures&&_t(`WebGLTextures: Trying to use `+(e+1)+` texture units while this GPU supports only `+i.maxTextures),I+=1,e}function ie(e){let t=[];return t.push(e.wrapS),t.push(e.wrapT),t.push(e.wrapR||0),t.push(e.magFilter),t.push(e.minFilter),t.push(e.anisotropy),t.push(e.internalFormat),t.push(e.format),t.push(e.type),t.push(e.generateMipmaps),t.push(e.mipmapsAutoUpdate),t.push(e.premultiplyAlpha),t.push(e.flipY),t.push(e.unpackAlignment),t.push(e.colorSpace),t.join()}function z(t,i){let a=r.get(t);if(t.isVideoTexture&&H(t),t.isRenderTargetTexture===!1&&t.isExternalTexture!==!0&&t.version>0&&a.__version!==t.version){let e=t.image;if(e===null)_t(`WebGLRenderer: Texture marked for update but no image data found.`);else if(e.complete===!1)_t(`WebGLRenderer: Texture marked for update but image is incomplete`);else{pe(a,t,i);return}}else t.isExternalTexture&&(a.__webglTexture=t.sourceTexture?t.sourceTexture:null);n.bindTexture(e.TEXTURE_2D,a.__webglTexture,e.TEXTURE0+i)}function B(t,i){let a=r.get(t);t.isRenderTargetTexture===!1&&t.version>0&&a.__version!==t.version?pe(a,t,i):(t.isExternalTexture&&(a.__webglTexture=t.sourceTexture?t.sourceTexture:null),n.bindTexture(e.TEXTURE_2D_ARRAY,a.__webglTexture,e.TEXTURE0+i))}function ae(t,i){let a=r.get(t);t.isRenderTargetTexture===!1&&t.version>0&&a.__version!==t.version?pe(a,t,i):n.bindTexture(e.TEXTURE_3D,a.__webglTexture,e.TEXTURE0+i)}function oe(t,i){let a=r.get(t);t.version>0&&a.__version!==t.version?me(a,t,i):n.bindTexture(e.TEXTURE_CUBE_MAP,a.__webglTexture,e.TEXTURE0+i)}let se={[gt]:e.REPEAT,[St]:e.CLAMP_TO_EDGE,[P]:e.MIRRORED_REPEAT},ce={[Jt]:e.NEAREST,[R]:e.NEAREST_MIPMAP_NEAREST,[je]:e.NEAREST_MIPMAP_LINEAR,[dt]:e.LINEAR,[At]:e.LINEAR_MIPMAP_NEAREST,[Ke]:e.LINEAR_MIPMAP_LINEAR},le={512:e.NEVER,519:e.ALWAYS,513:e.LESS,515:e.LEQUAL,514:e.EQUAL,518:e.GEQUAL,516:e.GREATER,517:e.NOTEQUAL};function V(n,a){if(a.type===1015&&t.has(`OES_texture_float_linear`)===!1&&(a.magFilter===1006||a.magFilter===1007||a.magFilter===1005||a.magFilter===1008||a.minFilter===1006||a.minFilter===1007||a.minFilter===1005||a.minFilter===1008)&&_t(`WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device.`),e.texParameteri(n,e.TEXTURE_WRAP_S,se[a.wrapS]),e.texParameteri(n,e.TEXTURE_WRAP_T,se[a.wrapT]),(n===e.TEXTURE_3D||n===e.TEXTURE_2D_ARRAY)&&e.texParameteri(n,e.TEXTURE_WRAP_R,se[a.wrapR]),e.texParameteri(n,e.TEXTURE_MAG_FILTER,ce[a.magFilter]),e.texParameteri(n,e.TEXTURE_MIN_FILTER,ce[a.minFilter]),a.compareFunction&&(e.texParameteri(n,e.TEXTURE_COMPARE_MODE,e.COMPARE_REF_TO_TEXTURE),e.texParameteri(n,e.TEXTURE_COMPARE_FUNC,le[a.compareFunction])),t.has(`EXT_texture_filter_anisotropic`)===!0){if(a.magFilter===1003||a.minFilter!==1005&&a.minFilter!==1008||a.type===1015&&t.has(`OES_texture_float_linear`)===!1)return;if(a.anisotropy>1||r.get(a).__currentAnisotropy){let o=t.get(`EXT_texture_filter_anisotropic`);e.texParameterf(n,o.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(a.anisotropy,i.getMaxAnisotropy())),r.get(a).__currentAnisotropy=a.anisotropy}}}function ue(t,n){let r=!1;t.__webglInit===void 0&&(t.__webglInit=!0,n.addEventListener(`dispose`,D),T(n));let i=n.source,a=p.get(i);a===void 0&&(a={},p.set(i,a));let s=ie(n);if(s!==t.__cacheKey){a[s]===void 0&&(a[s]={texture:e.createTexture(),usedTimes:0},o.memory.textures++,r=!0),a[s].usedTimes++;let i=a[t.__cacheKey];i!==void 0&&(a[t.__cacheKey].usedTimes--,i.usedTimes===0&&N(n)),t.__cacheKey=s,t.__webglTexture=a[s].texture}return r}function de(e,t,n){return Math.floor(Math.floor(e/n)/t)}function fe(t,r,i,a){let o=t.updateRanges;if(o.length===0)n.texSubImage2D(e.TEXTURE_2D,0,0,0,r.width,r.height,i,a,r.data);else{o.sort((e,t)=>e.start-t.start);let s=0;for(let e=1;e<o.length;e++){let t=o[s],n=o[e],i=t.start+t.count,a=de(n.start,r.width,4),c=de(t.start,r.width,4);n.start<=i+1&&a===c&&de(n.start+n.count-1,r.width,4)===a?t.count=Math.max(t.count,n.start+n.count-t.start):(++s,o[s]=n)}o.length=s+1;let c=n.getParameter(e.UNPACK_ROW_LENGTH),l=n.getParameter(e.UNPACK_SKIP_PIXELS),u=n.getParameter(e.UNPACK_SKIP_ROWS);n.pixelStorei(e.UNPACK_ROW_LENGTH,r.width);for(let t=0,s=o.length;t<s;t++){let s=o[t],c=Math.floor(s.start/4),l=Math.ceil(s.count/4),u=c%r.width,d=Math.floor(c/r.width),f=l;n.pixelStorei(e.UNPACK_SKIP_PIXELS,u),n.pixelStorei(e.UNPACK_SKIP_ROWS,d),n.texSubImage2D(e.TEXTURE_2D,0,u,d,f,1,i,a,r.data)}t.clearUpdateRanges(),n.pixelStorei(e.UNPACK_ROW_LENGTH,c),n.pixelStorei(e.UNPACK_SKIP_PIXELS,l),n.pixelStorei(e.UNPACK_SKIP_ROWS,u)}}function pe(t,o,s){let c=e.TEXTURE_2D;(o.isDataArrayTexture||o.isCompressedArrayTexture)&&(c=e.TEXTURE_2D_ARRAY),o.isData3DTexture&&(c=e.TEXTURE_3D);let l=ue(t,o),u=o.source;n.bindTexture(c,t.__webglTexture,e.TEXTURE0+s);let f=r.get(u);if(u.version!==f.__version||l===!0){if(n.activeTexture(e.TEXTURE0+s),!(typeof ImageBitmap<`u`&&o.image instanceof ImageBitmap)){let t=at.getPrimaries(at.workingColorSpace),r=o.colorSpace===``?null:at.getPrimaries(o.colorSpace),i=o.colorSpace===``||t===r?e.NONE:e.BROWSER_DEFAULT_WEBGL;n.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,o.flipY),n.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,o.premultiplyAlpha),n.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,i)}n.pixelStorei(e.UNPACK_ALIGNMENT,o.unpackAlignment);let t=v(o.image,!1,i.maxTextureSize);t=Ee(o,t);let r=a.convert(o.format,o.colorSpace),p=a.convert(o.type),m=S(o.internalFormat,r,p,o.normalized,o.colorSpace,o.isVideoTexture);V(c,o);let h,g=o.mipmaps,_=o.isVideoTexture!==!0,x=f.__version===void 0||l===!0,T=u.dataReady,E=w(o,t);if(o.isDepthTexture)m=C(o.format===ee,o.type),x&&(_?n.texStorage2D(e.TEXTURE_2D,1,m,t.width,t.height):n.texImage2D(e.TEXTURE_2D,0,m,t.width,t.height,0,r,p,null));else if(o.isDataTexture){if(g.length>0){_&&x&&n.texStorage2D(e.TEXTURE_2D,E,m,g[0].width,g[0].height);for(let t=0,i=g.length;t<i;t++)h=g[t],_?T&&n.texSubImage2D(e.TEXTURE_2D,t,0,0,h.width,h.height,r,p,h.data):n.texImage2D(e.TEXTURE_2D,t,m,h.width,h.height,0,r,p,h.data);o.generateMipmaps=!1}else _?(x&&n.texStorage2D(e.TEXTURE_2D,E,m,t.width,t.height),T&&fe(o,t,r,p)):n.texImage2D(e.TEXTURE_2D,0,m,t.width,t.height,0,r,p,t.data)}else if(o.isCompressedTexture){if(o.isCompressedArrayTexture){_&&x&&n.texStorage3D(e.TEXTURE_2D_ARRAY,E,m,g[0].width,g[0].height,t.depth);for(let i=0,a=g.length;i<a;i++)if(h=g[i],o.format!==1023){if(r!==null){if(_){if(T){if(o.layerUpdates.size>0){let t=qt(h.width,h.height,o.format,o.type);for(let a of o.layerUpdates){let o=h.data.subarray(a*t/h.data.BYTES_PER_ELEMENT,(a+1)*t/h.data.BYTES_PER_ELEMENT);n.compressedTexSubImage3D(e.TEXTURE_2D_ARRAY,i,0,0,a,h.width,h.height,1,r,o)}}else n.compressedTexSubImage3D(e.TEXTURE_2D_ARRAY,i,0,0,0,h.width,h.height,t.depth,r,h.data)}}else n.compressedTexImage3D(e.TEXTURE_2D_ARRAY,i,m,h.width,h.height,t.depth,0,h.data,0,0)}else _t(`WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()`)}else _?T&&n.texSubImage3D(e.TEXTURE_2D_ARRAY,i,0,0,0,h.width,h.height,t.depth,r,p,h.data):n.texImage3D(e.TEXTURE_2D_ARRAY,i,m,h.width,h.height,t.depth,0,r,p,h.data);o.layerUpdates.size>0&&o.clearLayerUpdates()}else{_&&x&&n.texStorage2D(e.TEXTURE_2D,E,m,g[0].width,g[0].height);for(let t=0,i=g.length;t<i;t++)h=g[t],o.format===1023?_?T&&n.texSubImage2D(e.TEXTURE_2D,t,0,0,h.width,h.height,r,p,h.data):n.texImage2D(e.TEXTURE_2D,t,m,h.width,h.height,0,r,p,h.data):r===null?_t(`WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()`):_?T&&n.compressedTexSubImage2D(e.TEXTURE_2D,t,0,0,h.width,h.height,r,h.data):n.compressedTexImage2D(e.TEXTURE_2D,t,m,h.width,h.height,0,h.data)}}else if(o.isDataArrayTexture){if(_){if(x&&n.texStorage3D(e.TEXTURE_2D_ARRAY,E,m,t.width,t.height,t.depth),T){if(o.layerUpdates.size>0){let i=qt(t.width,t.height,o.format,o.type);for(let a of o.layerUpdates){let o=t.data.subarray(a*i/t.data.BYTES_PER_ELEMENT,(a+1)*i/t.data.BYTES_PER_ELEMENT);n.texSubImage3D(e.TEXTURE_2D_ARRAY,0,0,0,a,t.width,t.height,1,r,p,o)}o.clearLayerUpdates()}else n.texSubImage3D(e.TEXTURE_2D_ARRAY,0,0,0,0,t.width,t.height,t.depth,r,p,t.data)}}else n.texImage3D(e.TEXTURE_2D_ARRAY,0,m,t.width,t.height,t.depth,0,r,p,t.data)}else if(o.isData3DTexture)_?(x&&n.texStorage3D(e.TEXTURE_3D,E,m,t.width,t.height,t.depth),T&&n.texSubImage3D(e.TEXTURE_3D,0,0,0,0,t.width,t.height,t.depth,r,p,t.data)):n.texImage3D(e.TEXTURE_3D,0,m,t.width,t.height,t.depth,0,r,p,t.data);else if(o.isFramebufferTexture){if(x){if(_)n.texStorage2D(e.TEXTURE_2D,E,m,t.width,t.height);else{let i=t.width,a=t.height;for(let t=0;t<E;t++)n.texImage2D(e.TEXTURE_2D,t,m,i,a,0,r,p,null),i>>=1,a>>=1}}}else if(o.isHTMLTexture){if(`texElementImage2D`in e){let n=e.canvas;if(n.hasAttribute(`layoutsubtree`)||n.setAttribute(`layoutsubtree`,`true`),t.parentNode!==n){n.appendChild(t),d.add(o),n.onpaint=e=>{let t=e.changedElements;for(let e of d)t.includes(e.image)&&(e.needsUpdate=!0)},n.requestPaint();return}if(e.texElementImage2D.length===3)e.texElementImage2D(e.TEXTURE_2D,e.RGBA8,t);else{let n=e.RGBA,r=e.RGBA,i=e.UNSIGNED_BYTE;e.texElementImage2D(e.TEXTURE_2D,0,n,r,i,t)}e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MIN_FILTER,e.LINEAR),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_S,e.CLAMP_TO_EDGE),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_T,e.CLAMP_TO_EDGE)}}else if(g.length>0){if(_&&x){let t=De(g[0]);n.texStorage2D(e.TEXTURE_2D,E,m,t.width,t.height)}for(let t=0,i=g.length;t<i;t++)h=g[t],_?T&&n.texSubImage2D(e.TEXTURE_2D,t,0,0,r,p,h):n.texImage2D(e.TEXTURE_2D,t,m,r,p,h);o.generateMipmaps=!1}else if(_){if(x){let r=De(t);n.texStorage2D(e.TEXTURE_2D,E,m,r.width,r.height)}T&&n.texSubImage2D(e.TEXTURE_2D,0,0,0,r,p,t)}else n.texImage2D(e.TEXTURE_2D,0,m,r,p,t);y(o)&&o.mipmapsAutoUpdate===!0&&b(c),f.__version=u.version,o.onUpdate&&o.onUpdate(o)}t.__version=o.version}function me(t,o,s){if(o.image.length!==6)return;let c=ue(t,o),l=o.source;n.bindTexture(e.TEXTURE_CUBE_MAP,t.__webglTexture,e.TEXTURE0+s);let u=r.get(l);if(l.version!==u.__version||c===!0){n.activeTexture(e.TEXTURE0+s);let t=at.getPrimaries(at.workingColorSpace),r=o.colorSpace===``?null:at.getPrimaries(o.colorSpace),d=o.colorSpace===``||t===r?e.NONE:e.BROWSER_DEFAULT_WEBGL;n.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,o.flipY),n.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,o.premultiplyAlpha),n.pixelStorei(e.UNPACK_ALIGNMENT,o.unpackAlignment),n.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,d);let f=o.isCompressedTexture||o.image[0].isCompressedTexture,p=o.image[0]&&o.image[0].isDataTexture,m=[];for(let e=0;e<6;e++)!f&&!p?m[e]=v(o.image[e],!0,i.maxCubemapSize):m[e]=p?o.image[e].image:o.image[e],m[e]=Ee(o,m[e]);let h=m[0],g=a.convert(o.format,o.colorSpace),_=a.convert(o.type),x=S(o.internalFormat,g,_,o.normalized,o.colorSpace),T=o.isVideoTexture!==!0,E=u.__version===void 0||c===!0,D=l.dataReady,O=w(o,h);V(e.TEXTURE_CUBE_MAP,o);let k;if(o.isDepthTexture){if(x=C(o.format===ee,o.type),E){if(T)n.texStorage2D(e.TEXTURE_CUBE_MAP,1,x,h.width,h.height);else for(let t=0;t<6;t++)n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,x,h.width,h.height,0,g,_,null)}}else if(f){T&&E&&n.texStorage2D(e.TEXTURE_CUBE_MAP,O,x,h.width,h.height);for(let t=0;t<6;t++){k=m[t].mipmaps;for(let r=0;r<k.length;r++){let i=k[r];o.format===1023?T?D&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,0,0,i.width,i.height,g,_,i.data):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,x,i.width,i.height,0,g,_,i.data):g===null?_t(`WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()`):T?D&&n.compressedTexSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,0,0,i.width,i.height,g,i.data):n.compressedTexImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,x,i.width,i.height,0,i.data)}}}else{if(k=o.mipmaps,T&&E){k.length>0&&O++;let t=De(m[0]);n.texStorage2D(e.TEXTURE_CUBE_MAP,O,x,t.width,t.height)}for(let t=0;t<6;t++)if(p){T?D&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,0,0,m[t].width,m[t].height,g,_,m[t].data):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,x,m[t].width,m[t].height,0,g,_,m[t].data);for(let r=0;r<k.length;r++){let i=k[r].image[t].image;T?D&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r+1,0,0,i.width,i.height,g,_,i.data):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r+1,x,i.width,i.height,0,g,_,i.data)}}else{T?D&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,0,0,g,_,m[t]):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,x,g,_,m[t]);for(let r=0;r<k.length;r++){let i=k[r];T?D&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r+1,0,0,g,_,i.image[t]):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r+1,x,g,_,i.image[t])}}}y(o)&&o.mipmapsAutoUpdate===!0&&b(e.TEXTURE_CUBE_MAP),u.__version=l.version,o.onUpdate&&o.onUpdate(o)}t.__version=o.version}function he(t,i,o,c,l,u){let d=a.convert(o.format,o.colorSpace),f=a.convert(o.type),p=S(o.internalFormat,d,f,o.normalized,o.colorSpace),m=r.get(i),h=r.get(o);if(h.__renderTarget=i,!m.__hasExternalTextures){let t=Math.max(1,i.width>>u),r=Math.max(1,i.height>>u);l===e.TEXTURE_3D||l===e.TEXTURE_2D_ARRAY?n.texImage3D(l,u,p,t,r,i.depth,0,d,f,null):n.texImage2D(l,u,p,t,r,0,d,f,null)}n.bindFramebuffer(e.FRAMEBUFFER,t),Te(i)?s.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,c,l,h.__webglTexture,0,we(i)):(l===e.TEXTURE_2D||l>=e.TEXTURE_CUBE_MAP_POSITIVE_X&&l<=e.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&e.framebufferTexture2D(e.FRAMEBUFFER,c,l,h.__webglTexture,u),n.bindFramebuffer(e.FRAMEBUFFER,null)}function ge(t,n,r){if(e.bindRenderbuffer(e.RENDERBUFFER,t),n.depthBuffer){let i=n.depthTexture,a=i&&i.isDepthTexture?i.type:null,o=C(n.stencilBuffer,a),c=n.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;Te(n)?s.renderbufferStorageMultisampleEXT(e.RENDERBUFFER,we(n),o,n.width,n.height):r?e.renderbufferStorageMultisample(e.RENDERBUFFER,we(n),o,n.width,n.height):e.renderbufferStorage(e.RENDERBUFFER,o,n.width,n.height),e.framebufferRenderbuffer(e.FRAMEBUFFER,c,e.RENDERBUFFER,t)}else{let t=n.textures;for(let i=0;i<t.length;i++){let o=t[i],c=a.convert(o.format,o.colorSpace),l=a.convert(o.type),u=S(o.internalFormat,c,l,o.normalized,o.colorSpace);Te(n)?s.renderbufferStorageMultisampleEXT(e.RENDERBUFFER,we(n),u,n.width,n.height):r?e.renderbufferStorageMultisample(e.RENDERBUFFER,we(n),u,n.width,n.height):e.renderbufferStorage(e.RENDERBUFFER,u,n.width,n.height)}}e.bindRenderbuffer(e.RENDERBUFFER,null)}function _e(t,i,a){let o=i.isWebGLCubeRenderTarget===!0;if(n.bindFramebuffer(e.FRAMEBUFFER,t),!(i.depthTexture&&i.depthTexture.isDepthTexture))throw Error(`THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.`);let c=r.get(i.depthTexture);c.__renderTarget=i;let l=o?i.depthTexture.image[0]:i.depthTexture.image;c.__webglTexture&&l.width===i.width&&l.height===i.height||(l.width=i.width,l.height=i.height,i.depthTexture.needsUpdate=!0),o?oe(i.depthTexture,0):z(i.depthTexture,0);let u=c.__webglTexture,d=we(i),f=o?e.TEXTURE_CUBE_MAP_POSITIVE_X+a:e.TEXTURE_2D,p=i.depthTexture.format===1027?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;if(i.depthTexture.format===1026)Te(i)?s.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,p,f,u,0,d):e.framebufferTexture2D(e.FRAMEBUFFER,p,f,u,0);else if(i.depthTexture.format===1027)Te(i)?s.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,p,f,u,0,d):e.framebufferTexture2D(e.FRAMEBUFFER,p,f,u,0);else throw Error(`THREE.WebGLTextures: Unknown depthTexture format.`)}function ve(t){let i=r.get(t),a=t.isWebGLCubeRenderTarget===!0;if(i.__boundDepthTexture!==t.depthTexture){let e=t.depthTexture;if(i.__depthDisposeCallback&&i.__depthDisposeCallback(),e){let t=()=>{delete i.__boundDepthTexture,delete i.__depthDisposeCallback,e.removeEventListener(`dispose`,t)};e.addEventListener(`dispose`,t),i.__depthDisposeCallback=t}i.__boundDepthTexture=e}if(t.depthTexture&&!i.__autoAllocateDepthBuffer){if(a)for(let e=0;e<6;e++)_e(i.__webglFramebuffer[e],t,e);else t.texture.mipmaps.length>0?_e(i.__webglFramebuffer[0],t,0):_e(i.__webglFramebuffer,t,0)}else if(a){i.__webglDepthbuffer=[];for(let r=0;r<6;r++)if(n.bindFramebuffer(e.FRAMEBUFFER,i.__webglFramebuffer[r]),i.__webglDepthbuffer[r]===void 0)i.__webglDepthbuffer[r]=e.createRenderbuffer(),ge(i.__webglDepthbuffer[r],t,!1);else{let n=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,a=i.__webglDepthbuffer[r];e.bindRenderbuffer(e.RENDERBUFFER,a),e.framebufferRenderbuffer(e.FRAMEBUFFER,n,e.RENDERBUFFER,a)}}else if(t.texture.mipmaps.length>0?n.bindFramebuffer(e.FRAMEBUFFER,i.__webglFramebuffer[0]):n.bindFramebuffer(e.FRAMEBUFFER,i.__webglFramebuffer),i.__webglDepthbuffer===void 0)i.__webglDepthbuffer=e.createRenderbuffer(),ge(i.__webglDepthbuffer,t,!1);else{let n=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,r=i.__webglDepthbuffer;e.bindRenderbuffer(e.RENDERBUFFER,r),e.framebufferRenderbuffer(e.FRAMEBUFFER,n,e.RENDERBUFFER,r)}n.bindFramebuffer(e.FRAMEBUFFER,null)}function ye(t,n,i){let a=r.get(t);n!==void 0&&he(a.__webglFramebuffer,t,t.texture,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,0),i!==void 0&&ve(t)}function be(t){let i=t.texture,s=r.get(t),c=r.get(i);t.addEventListener(`dispose`,O),T(t);let l=t.textures,u=t.isWebGLCubeRenderTarget===!0,d=l.length>1;if(d||(c.__webglTexture===void 0&&(c.__webglTexture=e.createTexture()),c.__version=i.version,o.memory.textures++),u){s.__webglFramebuffer=[];for(let t=0;t<6;t++)if(i.mipmaps.length>0){s.__webglFramebuffer[t]=[];for(let n=0;n<i.mipmaps.length;n++)s.__webglFramebuffer[t][n]=e.createFramebuffer()}else s.__webglFramebuffer[t]=e.createFramebuffer()}else{if(i.mipmaps.length>0){s.__webglFramebuffer=[];for(let t=0;t<i.mipmaps.length;t++)s.__webglFramebuffer[t]=e.createFramebuffer()}else s.__webglFramebuffer=e.createFramebuffer();if(d)for(let t=0,n=l.length;t<n;t++){let n=r.get(l[t]);n.__webglTexture===void 0&&(n.__webglTexture=e.createTexture(),o.memory.textures++)}if(t.samples>0&&Te(t)===!1){s.__webglMultisampledFramebuffer=e.createFramebuffer(),s.__webglColorRenderbuffer=[],n.bindFramebuffer(e.FRAMEBUFFER,s.__webglMultisampledFramebuffer);for(let n=0;n<l.length;n++){let r=l[n];s.__webglColorRenderbuffer[n]=e.createRenderbuffer(),e.bindRenderbuffer(e.RENDERBUFFER,s.__webglColorRenderbuffer[n]);let i=a.convert(r.format,r.colorSpace),o=a.convert(r.type),c=S(r.internalFormat,i,o,r.normalized,r.colorSpace,t.isXRRenderTarget===!0),u=we(t);e.renderbufferStorageMultisample(e.RENDERBUFFER,u,c,t.width,t.height),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+n,e.RENDERBUFFER,s.__webglColorRenderbuffer[n])}e.bindRenderbuffer(e.RENDERBUFFER,null),t.depthBuffer&&(s.__webglDepthRenderbuffer=e.createRenderbuffer(),ge(s.__webglDepthRenderbuffer,t,!0)),n.bindFramebuffer(e.FRAMEBUFFER,null)}}if(u){n.bindTexture(e.TEXTURE_CUBE_MAP,c.__webglTexture),V(e.TEXTURE_CUBE_MAP,i);for(let n=0;n<6;n++)if(i.mipmaps.length>0)for(let r=0;r<i.mipmaps.length;r++)he(s.__webglFramebuffer[n][r],t,i,e.COLOR_ATTACHMENT0,e.TEXTURE_CUBE_MAP_POSITIVE_X+n,r);else he(s.__webglFramebuffer[n],t,i,e.COLOR_ATTACHMENT0,e.TEXTURE_CUBE_MAP_POSITIVE_X+n,0);y(i)?b(e.TEXTURE_CUBE_MAP):i.mipmaps.length>0&&e.texParameteri(e.TEXTURE_CUBE_MAP,e.TEXTURE_MAX_LEVEL,i.mipmaps.length-1),n.unbindTexture()}else if(d){for(let i=0,a=l.length;i<a;i++){let a=l[i],o=r.get(a),c=e.TEXTURE_2D;(t.isWebGL3DRenderTarget||t.isWebGLArrayRenderTarget)&&(c=t.isWebGL3DRenderTarget?e.TEXTURE_3D:e.TEXTURE_2D_ARRAY),n.bindTexture(c,o.__webglTexture),V(c,a),he(s.__webglFramebuffer,t,a,e.COLOR_ATTACHMENT0+i,c,0),y(a)&&b(c)}n.unbindTexture()}else{let r=e.TEXTURE_2D;if((t.isWebGL3DRenderTarget||t.isWebGLArrayRenderTarget)&&(r=t.isWebGL3DRenderTarget?e.TEXTURE_3D:e.TEXTURE_2D_ARRAY),n.bindTexture(r,c.__webglTexture),V(r,i),i.mipmaps.length>0)for(let n=0;n<i.mipmaps.length;n++)he(s.__webglFramebuffer[n],t,i,e.COLOR_ATTACHMENT0,r,n);else he(s.__webglFramebuffer,t,i,e.COLOR_ATTACHMENT0,r,0);y(i)?b(r):i.mipmaps.length>0&&e.texParameteri(r,e.TEXTURE_MAX_LEVEL,i.mipmaps.length-1),n.unbindTexture()}t.depthBuffer&&ve(t)}function xe(e){let t=e.textures;for(let i=0,a=t.length;i<a;i++){let a=t[i];if(y(a)&&a.mipmapsAutoUpdate===!0){let t=x(e),i=r.get(a).__webglTexture;n.bindTexture(t,i),b(t),n.unbindTexture()}}}let Se=[];function Ce(t){if(t.samples>0){if(Te(t)===!1){let i=t.textures,a=t.width,o=t.height,s=e.COLOR_BUFFER_BIT,l=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,u=r.get(t),d=i.length>1;if(d)for(let t=0;t<i.length;t++)n.bindFramebuffer(e.FRAMEBUFFER,u.__webglMultisampledFramebuffer),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.RENDERBUFFER,null),n.bindFramebuffer(e.FRAMEBUFFER,u.__webglFramebuffer),e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.TEXTURE_2D,null,0);n.bindFramebuffer(e.READ_FRAMEBUFFER,u.__webglMultisampledFramebuffer),t.texture.mipmaps.length>0?n.bindFramebuffer(e.DRAW_FRAMEBUFFER,u.__webglFramebuffer[0]):n.bindFramebuffer(e.DRAW_FRAMEBUFFER,u.__webglFramebuffer);for(let n=0;n<i.length;n++){if(t.resolveDepthBuffer&&(t.depthBuffer&&(s|=e.DEPTH_BUFFER_BIT),t.stencilBuffer&&t.resolveStencilBuffer&&(s|=e.STENCIL_BUFFER_BIT)),d){e.framebufferRenderbuffer(e.READ_FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.RENDERBUFFER,u.__webglColorRenderbuffer[n]);let t=r.get(i[n]).__webglTexture;e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,t,0)}e.blitFramebuffer(0,0,a,o,0,0,a,o,s,e.NEAREST),c===!0&&(Se.length=0,Se.push(e.COLOR_ATTACHMENT0+n),t.depthBuffer&&t.storeMultisampledDepthBuffer===!1&&Se.push(l),e.invalidateFramebuffer(e.READ_FRAMEBUFFER,Se))}if(n.bindFramebuffer(e.READ_FRAMEBUFFER,null),n.bindFramebuffer(e.DRAW_FRAMEBUFFER,null),d)for(let t=0;t<i.length;t++){n.bindFramebuffer(e.FRAMEBUFFER,u.__webglMultisampledFramebuffer),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.RENDERBUFFER,u.__webglColorRenderbuffer[t]);let a=r.get(i[t]).__webglTexture;n.bindFramebuffer(e.FRAMEBUFFER,u.__webglFramebuffer),e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.TEXTURE_2D,a,0)}n.bindFramebuffer(e.DRAW_FRAMEBUFFER,u.__webglMultisampledFramebuffer)}else if(t.depthBuffer&&t.storeMultisampledDepthBuffer===!1&&c){let n=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;e.invalidateFramebuffer(e.DRAW_FRAMEBUFFER,[n])}}}function we(e){return Math.min(i.maxSamples,e.samples)}function Te(e){let n=r.get(e);return e.samples>0&&t.has(`WEBGL_multisampled_render_to_texture`)===!0&&n.__useRenderToTexture!==!1}function H(e){let t=o.render.frame;u.get(e)!==t&&(u.set(e,t),e.update())}function Ee(e,t){let n=e.colorSpace,r=e.format,i=e.type;return e.isCompressedTexture===!0||e.isVideoTexture===!0||n!==`srgb-linear`&&n!==``&&(at.getTransfer(n)===`srgb`?(r!==1023||i!==1009)&&_t(`WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType.`):ke(`WebGLTextures: Unsupported texture color space:`,n)),t}function De(e){return typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement?(l.width=e.naturalWidth||e.width,l.height=e.naturalHeight||e.height):typeof VideoFrame<`u`&&e instanceof VideoFrame?(l.width=e.displayWidth,l.height=e.displayHeight):(l.width=e.width,l.height=e.height),l}this.allocateTextureUnit=re,this.resetTextureUnits=L,this.getTextureUnits=te,this.setTextureUnits=ne,this.setTexture2D=z,this.setTexture2DArray=B,this.setTexture3D=ae,this.setTextureCube=oe,this.rebindTextures=ye,this.setupRenderTarget=be,this.updateRenderTargetMipmap=xe,this.updateMultisampleRenderTarget=Ce,this.setupDepthRenderbuffer=ve,this.setupFrameBufferTexture=he,this.useMultisampledRTT=Te,this.dispose=j}function ba(e,t){function n(n,r=``){let i,a=at.getTransfer(r);if(n===1009)return e.UNSIGNED_BYTE;if(n===1017)return e.UNSIGNED_SHORT_4_4_4_4;if(n===1018)return e.UNSIGNED_SHORT_5_5_5_1;if(n===35902)return e.UNSIGNED_INT_5_9_9_9_REV;if(n===35899)return e.UNSIGNED_INT_10F_11F_11F_REV;if(n===1010)return e.BYTE;if(n===1011)return e.SHORT;if(n===1012)return e.UNSIGNED_SHORT;if(n===1013)return e.INT;if(n===1014)return e.UNSIGNED_INT;if(n===1015)return e.FLOAT;if(n===1016)return e.HALF_FLOAT;if(n===1021)return e.ALPHA;if(n===1022)return e.RGB;if(n===1023)return e.RGBA;if(n===1026)return e.DEPTH_COMPONENT;if(n===1027)return e.DEPTH_STENCIL;if(n===1028)return e.RED;if(n===1029)return e.RED_INTEGER;if(n===1030)return e.RG;if(n===1031)return e.RG_INTEGER;if(n===1033)return e.RGBA_INTEGER;if(n===33776||n===33777||n===33778||n===33779){if(a===`srgb`){if(i=t.get(`WEBGL_compressed_texture_s3tc_srgb`),i!==null){if(n===33776)return i.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===33777)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===33778)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===33779)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null}else if(i=t.get(`WEBGL_compressed_texture_s3tc`),i!==null){if(n===33776)return i.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===33777)return i.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===33778)return i.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===33779)return i.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null}if(n===35840||n===35841||n===35842||n===35843){if(i=t.get(`WEBGL_compressed_texture_pvrtc`),i!==null){if(n===35840)return i.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===35841)return i.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===35842)return i.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===35843)return i.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null}if(n===36196||n===37492||n===37496||n===37488||n===37489||n===37490||n===37491){if(i=t.get(`WEBGL_compressed_texture_etc`),i!==null){if(n===36196||n===37492)return a===`srgb`?i.COMPRESSED_SRGB8_ETC2:i.COMPRESSED_RGB8_ETC2;if(n===37496)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:i.COMPRESSED_RGBA8_ETC2_EAC;if(n===37488)return i.COMPRESSED_R11_EAC;if(n===37489)return i.COMPRESSED_SIGNED_R11_EAC;if(n===37490)return i.COMPRESSED_RG11_EAC;if(n===37491)return i.COMPRESSED_SIGNED_RG11_EAC}else return null}if(n===37808||n===37809||n===37810||n===37811||n===37812||n===37813||n===37814||n===37815||n===37816||n===37817||n===37818||n===37819||n===37820||n===37821){if(i=t.get(`WEBGL_compressed_texture_astc`),i!==null){if(n===37808)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:i.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===37809)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:i.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===37810)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:i.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===37811)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:i.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===37812)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:i.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===37813)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:i.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===37814)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:i.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===37815)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:i.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===37816)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:i.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===37817)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:i.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===37818)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:i.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===37819)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:i.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===37820)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:i.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===37821)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:i.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null}if(n===36492||n===36494||n===36495){if(i=t.get(`EXT_texture_compression_bptc`),i!==null){if(n===36492)return a===`srgb`?i.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:i.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===36494)return i.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===36495)return i.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null}if(n===36283||n===36284||n===36285||n===36286){if(i=t.get(`EXT_texture_compression_rgtc`),i!==null){if(n===36283)return i.COMPRESSED_RED_RGTC1_EXT;if(n===36284)return i.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===36285)return i.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===36286)return i.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null}return n===1020?e.UNSIGNED_INT_24_8:e[n]===void 0?null:e[n]}return{convert:n}}var xa=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Sa=`
uniform sampler2DArray depthColor;
uniform float depthWidth;
uniform float depthHeight;

void main() {

	vec2 coord = vec2( gl_FragCoord.x / depthWidth, gl_FragCoord.y / depthHeight );

	if ( coord.x >= 1.0 ) {

		gl_FragDepth = texture( depthColor, vec3( coord.x - 1.0, coord.y, 1 ) ).r;

	} else {

		gl_FragDepth = texture( depthColor, vec3( coord.x, coord.y, 0 ) ).r;

	}

}`,Ca=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let n=new me(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new A({vertexShader:xa,fragmentShader:Sa,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new lt(new ve(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},wa=class extends ft{constructor(e,t){super();let n=this,r=null,i=1,a=null,o=`local-floor`,s=1,c=null,l=null,u=null,d=null,f=null,p=null,m=typeof XRWebGLBinding<`u`,h=new Ca,g={},_=t.getContextAttributes(),v=null,y=null,b=[],x=[],S=new rt,C=null,w=null,T=new mt;T.viewport=new Ct;let E=new mt;E.viewport=new Ct;let D=[T,E],O=new Nt,k=null,A=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(e){let t=b[e];return t===void 0&&(t=new Ut,b[e]=t),t.getTargetRaySpace()},this.getControllerGrip=function(e){let t=b[e];return t===void 0&&(t=new Ut,b[e]=t),t.getGripSpace()},this.getHand=function(e){let t=b[e];return t===void 0&&(t=new Ut,b[e]=t),t.getHandSpace()};function j(e){let t=x.indexOf(e.inputSource);if(t===-1)return;let n=b[t];n!==void 0&&(n.update(e.inputSource,e.frame,c||a),n.dispatchEvent({type:e.type,data:e.inputSource}))}function M(){r.removeEventListener(`select`,j),r.removeEventListener(`selectstart`,j),r.removeEventListener(`selectend`,j),r.removeEventListener(`squeeze`,j),r.removeEventListener(`squeezestart`,j),r.removeEventListener(`squeezeend`,j),r.removeEventListener(`end`,M),r.removeEventListener(`inputsourceschange`,N);for(let e=0;e<b.length;e++){let t=x[e];t!==null&&(x[e]=null,b[e].disconnect(t))}k=null,A=null,h.reset();for(let e in g)delete g[e];if(e.setRenderTarget(v),f=null,d=null,u=null,r=null,y=null,R.stop(),n.isPresenting=!1,e.setPixelRatio(C),e.setSize(S.width,S.height,!1),w!==null){let e=w.camera;e.fov=w.fov,e.zoom=w.zoom,e.updateProjectionMatrix(),w=null}n.dispatchEvent({type:`sessionend`})}this.setFramebufferScaleFactor=function(e){i=e,n.isPresenting===!0&&_t(`WebXRManager: Cannot change framebuffer scale while presenting.`)},this.setReferenceSpaceType=function(e){o=e,n.isPresenting===!0&&_t(`WebXRManager: Cannot change reference space type while presenting.`)},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(e){c=e},this.getBaseLayer=function(){return d===null?f:d},this.getBinding=function(){return u===null&&m&&(u=new XRWebGLBinding(r,t)),u},this.getFrame=function(){return p},this.getSession=function(){return r},this.setSession=async function(l){if(r=l,r!==null){if(v=e.getRenderTarget(),r.addEventListener(`select`,j),r.addEventListener(`selectstart`,j),r.addEventListener(`selectend`,j),r.addEventListener(`squeeze`,j),r.addEventListener(`squeezestart`,j),r.addEventListener(`squeezeend`,j),r.addEventListener(`end`,M),r.addEventListener(`inputsourceschange`,N),_.xrCompatible!==!0&&await t.makeXRCompatible(),C=e.getPixelRatio(),e.getSize(S),m&&`createProjectionLayer`in XRWebGLBinding.prototype){let n=null,a=null,o=null;_.depth&&(o=_.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,n=_.stencil?ee:Ae,a=_.stencil?kt:Ze);let s={colorFormat:t.RGBA8,depthFormat:o,scaleFactor:i};u=this.getBinding(),d=u.createProjectionLayer(s),r.updateRenderState({layers:[d]}),e.setPixelRatio(1),e.setSize(d.textureWidth,d.textureHeight,!1),y=new Ue(d.textureWidth,d.textureHeight,{format:B,type:ut,depthTexture:new F(d.textureWidth,d.textureHeight,a,void 0,void 0,void 0,void 0,void 0,void 0,n),stencilBuffer:_.stencil,colorSpace:e.outputColorSpace,samples:_.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1,storeMultisampledDepthBuffer:d.ignoreDepthValues===!1,storeMultisampledStencilBuffer:d.ignoreDepthValues===!1})}else{let n={antialias:_.antialias,alpha:!0,depth:_.depth,stencil:_.stencil,framebufferScaleFactor:i};f=new XRWebGLLayer(r,t,n),r.updateRenderState({baseLayer:f}),e.setPixelRatio(1),e.setSize(f.framebufferWidth,f.framebufferHeight,!1),y=new Ue(f.framebufferWidth,f.framebufferHeight,{format:B,type:ut,colorSpace:e.outputColorSpace,stencilBuffer:_.stencil,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}y.isXRRenderTarget=!0,this.setFoveation(s),c=null,a=await r.requestReferenceSpace(o),R.setContext(r),R.start(),n.isPresenting=!0,n.dispatchEvent({type:`sessionstart`})}},this.getEnvironmentBlendMode=function(){if(r!==null)return r.environmentBlendMode},this.getDepthTexture=function(){return h.getDepthTexture()};function N(e){for(let t=0;t<e.removed.length;t++){let n=e.removed[t],r=x.indexOf(n);r>=0&&(x[r]=null,b[r].disconnect(n))}for(let t=0;t<e.added.length;t++){let n=e.added[t],r=x.indexOf(n);if(r===-1){for(let e=0;e<b.length;e++)if(e>=x.length){x.push(n),r=e;break}else if(x[e]===null){x[e]=n,r=e;break}if(r===-1)break}let i=b[r];i&&i.connect(n)}}function P(e,t){t===null?e.matrixWorld.copy(e.matrix):e.matrixWorld.multiplyMatrices(t.matrixWorld,e.matrix),e.matrixWorldInverse.copy(e.matrixWorld).invert()}this.updateCamera=function(e){if(r===null)return;let t=e.near,n=e.far;h.texture!==null&&(h.depthNear>0&&(t=h.depthNear),h.depthFar>0&&(n=h.depthFar)),O.near=E.near=T.near=t,O.far=E.far=T.far=n,(k!==O.near||A!==O.far)&&(r.updateRenderState({depthNear:O.near,depthFar:O.far}),k=O.near,A=O.far),O.layers.mask=e.layers.mask|6,T.layers.mask=O.layers.mask&-5,E.layers.mask=O.layers.mask&-3;let i=e.parent,a=O.cameras;P(O,i);for(let e=0;e<a.length;e++)P(a[e],i);O.projectionMatrix.copy(T.projectionMatrix),O.projectionMatrixInverse.copy(T.projectionMatrixInverse),w===null&&e.isPerspectiveCamera&&(w={camera:e,fov:e.fov,zoom:e.zoom}),I(e,O,i)};function I(e,t,n){n===null?e.matrix.copy(t.matrixWorld):(e.matrix.copy(n.matrixWorld),e.matrix.invert(),e.matrix.multiply(t.matrixWorld)),e.matrix.decompose(e.position,e.quaternion,e.scale),e.updateMatrixWorld(!0),e.projectionMatrix.copy(t.projectionMatrix),e.projectionMatrixInverse.copy(t.projectionMatrixInverse),e.isPerspectiveCamera&&(e.fov=Pe*2*Math.atan(1/e.projectionMatrix.elements[5]),e.zoom=1)}this.getCamera=function(){return O},this.getFoveation=function(){if(d!==null||f!==null)return s},this.setFoveation=function(e){s=e,d!==null&&(d.fixedFoveation=e),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=e)},this.hasDepthSensing=function(){return h.texture!==null},this.getDepthSensingMesh=function(){return h.getMesh(O)},this.getCameraTexture=function(e){return g[e]};let L=null;function te(t,i){if(l=i.getViewerPose(c||a),p=i,l!==null){let t=l.views;f!==null&&(e.setRenderTargetFramebuffer(y,f.framebuffer),e.setRenderTarget(y));let i=!1;t.length!==O.cameras.length&&(O.cameras.length=0,i=!0);for(let n=0;n<t.length;n++){let r=t[n],a=null;if(f!==null)a=f.getViewport(r);else{let t=u.getViewSubImage(d,r);a=t.viewport,n===0&&(e.setRenderTargetTextures(y,t.colorTexture,t.depthStencilTexture),e.setRenderTarget(y))}let o=D[n];o===void 0&&(o=new mt,o.layers.enable(n),o.viewport=new Ct,D[n]=o),o.matrix.fromArray(r.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.projectionMatrix.fromArray(r.projectionMatrix),o.projectionMatrixInverse.copy(o.projectionMatrix).invert(),o.viewport.set(a.x,a.y,a.width,a.height),n===0&&(O.matrix.copy(o.matrix),O.matrix.decompose(O.position,O.quaternion,O.scale)),i===!0&&O.cameras.push(o)}let a=r.enabledFeatures;if(a&&a.includes(`depth-sensing`)&&r.depthUsage==`gpu-optimized`&&m){u=n.getBinding();let e=u.getDepthInformation(t[0]);e&&e.isValid&&e.texture&&h.init(e,r.renderState)}if(a&&a.includes(`camera-access`)&&m){e.state.unbindTexture(),u=n.getBinding();for(let e=0;e<t.length;e++){let n=t[e].camera;if(n){let e=g[n];e||(e=new me,g[n]=e);let t=u.getCameraImage(n);e.sourceTexture=t}}}}for(let e=0;e<b.length;e++){let t=x[e],n=b[e];t!==null&&n!==void 0&&n.update(t,i,c||a)}L&&L(t,i),i.detectedPlanes&&n.dispatchEvent({type:`planesdetected`,data:i}),p=null}let R=new Cn;R.setAnimationLoop(te),this.setAnimationLoop=function(e){L=e},this.dispose=function(){}}},Ta=new wt,Ea=new J;Ea.set(-1,0,0,0,1,0,0,0,1);function Da(e,t){function n(e,t){e.matrixAutoUpdate===!0&&e.updateMatrix(),t.value.copy(e.matrix)}function r(t,n){n.color.getRGB(t.fogColor.value,G(e)),n.isFog?(t.fogNear.value=n.near,t.fogFar.value=n.far):n.isFogExp2&&(t.fogDensity.value=n.density)}function i(e,t,n,r,i){t.isNodeMaterial?t.uniformsNeedUpdate=!1:t.isMeshBasicMaterial?a(e,t):t.isMeshLambertMaterial?(a(e,t),t.envMap&&(e.envMapIntensity.value=t.envMapIntensity)):t.isMeshToonMaterial?(a(e,t),d(e,t)):t.isMeshPhongMaterial?(a(e,t),u(e,t),t.envMap&&(e.envMapIntensity.value=t.envMapIntensity)):t.isMeshStandardMaterial?(a(e,t),f(e,t),t.isMeshPhysicalMaterial&&p(e,t,i)):t.isMeshMatcapMaterial?(a(e,t),m(e,t)):t.isMeshDepthMaterial?a(e,t):t.isMeshDistanceMaterial?(a(e,t),h(e,t)):t.isMeshNormalMaterial?a(e,t):t.isLineBasicMaterial?(o(e,t),t.isLineDashedMaterial&&s(e,t)):t.isPointsMaterial?c(e,t,n,r):t.isSpriteMaterial?l(e,t):t.isShadowMaterial?(e.color.value.copy(t.color),e.opacity.value=t.opacity):t.isShaderMaterial&&(t.uniformsNeedUpdate=!1)}function a(e,r){e.opacity.value=r.opacity,r.color&&e.diffuse.value.copy(r.color),r.emissive&&e.emissive.value.copy(r.emissive).multiplyScalar(r.emissiveIntensity),r.map&&(e.map.value=r.map,n(r.map,e.mapTransform)),r.alphaMap&&(e.alphaMap.value=r.alphaMap,n(r.alphaMap,e.alphaMapTransform)),r.bumpMap&&(e.bumpMap.value=r.bumpMap,n(r.bumpMap,e.bumpMapTransform),e.bumpScale.value=r.bumpScale,r.side===1&&(e.bumpScale.value*=-1)),r.normalMap&&(e.normalMap.value=r.normalMap,n(r.normalMap,e.normalMapTransform),e.normalScale.value.copy(r.normalScale),r.side===1&&e.normalScale.value.negate()),r.displacementMap&&(e.displacementMap.value=r.displacementMap,n(r.displacementMap,e.displacementMapTransform),e.displacementScale.value=r.displacementScale,e.displacementBias.value=r.displacementBias),r.emissiveMap&&(e.emissiveMap.value=r.emissiveMap,n(r.emissiveMap,e.emissiveMapTransform)),r.specularMap&&(e.specularMap.value=r.specularMap,n(r.specularMap,e.specularMapTransform)),r.alphaTest>0&&(e.alphaTest.value=r.alphaTest);let i=t.get(r),a=i.envMap,o=i.envMapRotation;a&&(e.envMap.value=a,e.envMapRotation.value.setFromMatrix4(Ta.makeRotationFromEuler(o)).transpose(),a.isCubeTexture&&a.isRenderTargetTexture===!1&&e.envMapRotation.value.premultiply(Ea),e.reflectivity.value=r.reflectivity,e.ior.value=r.ior,e.refractionRatio.value=r.refractionRatio),r.lightMap&&(e.lightMap.value=r.lightMap,e.lightMapIntensity.value=r.lightMapIntensity,n(r.lightMap,e.lightMapTransform)),r.aoMap&&(e.aoMap.value=r.aoMap,e.aoMapIntensity.value=r.aoMapIntensity,n(r.aoMap,e.aoMapTransform))}function o(e,t){e.diffuse.value.copy(t.color),e.opacity.value=t.opacity,t.map&&(e.map.value=t.map,n(t.map,e.mapTransform))}function s(e,t){e.dashSize.value=t.dashSize,e.totalSize.value=t.dashSize+t.gapSize,e.scale.value=t.scale}function c(e,t,r,i){e.diffuse.value.copy(t.color),e.opacity.value=t.opacity,e.size.value=t.size*r,e.scale.value=i*.5,t.map&&(e.map.value=t.map,n(t.map,e.uvTransform)),t.alphaMap&&(e.alphaMap.value=t.alphaMap,n(t.alphaMap,e.alphaMapTransform)),t.alphaTest>0&&(e.alphaTest.value=t.alphaTest)}function l(e,t){e.diffuse.value.copy(t.color),e.opacity.value=t.opacity,e.rotation.value=t.rotation,t.map&&(e.map.value=t.map,n(t.map,e.mapTransform)),t.alphaMap&&(e.alphaMap.value=t.alphaMap,n(t.alphaMap,e.alphaMapTransform)),t.alphaTest>0&&(e.alphaTest.value=t.alphaTest)}function u(e,t){e.specular.value.copy(t.specular),e.shininess.value=Math.max(t.shininess,1e-4)}function d(e,t){t.gradientMap&&(e.gradientMap.value=t.gradientMap)}function f(e,t){e.metalness.value=t.metalness,t.metalnessMap&&(e.metalnessMap.value=t.metalnessMap,n(t.metalnessMap,e.metalnessMapTransform)),e.roughness.value=t.roughness,t.roughnessMap&&(e.roughnessMap.value=t.roughnessMap,n(t.roughnessMap,e.roughnessMapTransform)),t.envMap&&(e.envMapIntensity.value=t.envMapIntensity)}function p(e,t,r){e.ior.value=t.ior,t.diffuseRoughness>0&&(e.diffuseRoughness.value=t.diffuseRoughness,t.diffuseRoughnessMap&&(e.diffuseRoughnessMap.value=t.diffuseRoughnessMap,n(t.diffuseRoughnessMap,e.diffuseRoughnessMapTransform))),t.sheen>0&&(e.sheenColor.value.copy(t.sheenColor).multiplyScalar(t.sheen),e.sheenRoughness.value=t.sheenRoughness,t.sheenColorMap&&(e.sheenColorMap.value=t.sheenColorMap,n(t.sheenColorMap,e.sheenColorMapTransform)),t.sheenRoughnessMap&&(e.sheenRoughnessMap.value=t.sheenRoughnessMap,n(t.sheenRoughnessMap,e.sheenRoughnessMapTransform))),t.clearcoat>0&&(e.clearcoat.value=t.clearcoat,e.clearcoatRoughness.value=t.clearcoatRoughness,t.clearcoatMap&&(e.clearcoatMap.value=t.clearcoatMap,n(t.clearcoatMap,e.clearcoatMapTransform)),t.clearcoatRoughnessMap&&(e.clearcoatRoughnessMap.value=t.clearcoatRoughnessMap,n(t.clearcoatRoughnessMap,e.clearcoatRoughnessMapTransform)),t.clearcoatNormalMap&&(e.clearcoatNormalMap.value=t.clearcoatNormalMap,n(t.clearcoatNormalMap,e.clearcoatNormalMapTransform),e.clearcoatNormalScale.value.copy(t.clearcoatNormalScale),t.side===1&&e.clearcoatNormalScale.value.negate())),t.dispersion>0&&(e.dispersion.value=t.dispersion),t.retroreflectivity>0&&(e.retroreflectivity.value=t.retroreflectivity),t.iridescence>0&&(e.iridescence.value=t.iridescence,e.iridescenceIOR.value=t.iridescenceIOR,e.iridescenceThicknessMinimum.value=t.iridescenceThicknessMinimum,e.iridescenceThicknessMaximum.value=t.iridescenceThicknessMaximum,t.iridescenceMap&&(e.iridescenceMap.value=t.iridescenceMap,n(t.iridescenceMap,e.iridescenceMapTransform)),t.iridescenceThicknessMap&&(e.iridescenceThicknessMap.value=t.iridescenceThicknessMap,n(t.iridescenceThicknessMap,e.iridescenceThicknessMapTransform))),t.transmission>0&&(e.transmission.value=t.transmission,e.transmissionSamplerMap.value=r.texture,e.transmissionSamplerSize.value.set(r.width,r.height),t.transmissionMap&&(e.transmissionMap.value=t.transmissionMap,n(t.transmissionMap,e.transmissionMapTransform)),e.thickness.value=t.thickness,t.thicknessMap&&(e.thicknessMap.value=t.thicknessMap,n(t.thicknessMap,e.thicknessMapTransform)),e.attenuationDistance.value=t.attenuationDistance,e.attenuationColor.value.copy(t.attenuationColor)),t.anisotropy>0&&(e.anisotropyVector.value.set(t.anisotropy*Math.cos(t.anisotropyRotation),t.anisotropy*Math.sin(t.anisotropyRotation)),t.anisotropyMap&&(e.anisotropyMap.value=t.anisotropyMap,n(t.anisotropyMap,e.anisotropyMapTransform))),e.specularIntensity.value=t.specularIntensity,e.specularColor.value.copy(t.specularColor),t.specularColorMap&&(e.specularColorMap.value=t.specularColorMap,n(t.specularColorMap,e.specularColorMapTransform)),t.specularIntensityMap&&(e.specularIntensityMap.value=t.specularIntensityMap,n(t.specularIntensityMap,e.specularIntensityMapTransform))}function m(e,t){t.matcap&&(e.matcap.value=t.matcap)}function h(e,n){let r=t.get(n).light;e.referencePosition.value.setFromMatrixPosition(r.matrixWorld),e.nearDistance.value=r.shadow.camera.near,e.farDistance.value=r.shadow.camera.far}return{refreshFogUniforms:r,refreshMaterialUniforms:i}}function Oa(e,t,n,r){let i={},a={};function o(e,t){let n=t.program;r.uniformBlockBinding(e,n,i[e.id])}function s(e,n){let o=i[e.id];o===void 0&&(m(e),o=c(e),i[e.id]=o,e.addEventListener(`dispose`,g));let s=n.program;r.updateUBOMapping(e,s);let u=t.render.frame;a[e.id]!==u&&(l(e),a[e.id]=u)}function c(t){let n=e.createBuffer(),r=t.__size,i=t.usage;return e.bindBuffer(e.UNIFORM_BUFFER,n),e.bufferData(e.UNIFORM_BUFFER,r,i),e.bindBuffer(e.UNIFORM_BUFFER,null),n}function l(t){let n=i[t.id],r=t.uniforms,a=t.__cache;e.bindBuffer(e.UNIFORM_BUFFER,n);for(let e=0,t=r.length;e<t;e++){let t=r[e];if(Array.isArray(t))for(let n=0,r=t.length;n<r;n++)u(t[n],e,n,a);else u(t,e,0,a)}e.bindBuffer(e.UNIFORM_BUFFER,null)}function u(t,n,r,i){if(f(t,n,r,i)===!0){let n=t.__offset,r=t.value;if(Array.isArray(r)){let e=0;for(let n=0;n<r.length;n++){let i=r[n],a=h(i,!0);d(i,t.__data,e),e+=a.storage/Float32Array.BYTES_PER_ELEMENT}}else d(r,t.__data,0);e.bufferSubData(e.UNIFORM_BUFFER,n,t.__data)}}function d(e,t,n){typeof e==`number`||typeof e==`boolean`?t[n]=e:e.isMatrix3?(t[n]=e.elements[0],t[n+1]=e.elements[1],t[n+2]=e.elements[2],t[n+3]=0,t[n+4]=e.elements[3],t[n+5]=e.elements[4],t[n+6]=e.elements[5],t[n+7]=0,t[n+8]=e.elements[6],t[n+9]=e.elements[7],t[n+10]=e.elements[8],t[n+11]=0):ArrayBuffer.isView(e)?t.set(e.subarray(0,t.length-n),n):e.toArray(t,n)}function f(e,t,n,r){let i=e.value,a=t+`_`+n;if(Array.isArray(i)){r[a]===void 0&&(r[a]=[]);let e=r[a],t=!1;for(let n=0;n<i.length;n++)p(i[n],e,n)===!0&&(t=!0);return t}return p(i,r,a)}function p(e,t,n){if(t[n]===void 0)return t[n]=typeof e==`number`||typeof e==`boolean`?e:ArrayBuffer.isView(e)?e.slice():e.clone(),!0;{let r=t[n];if(typeof e==`number`||typeof e==`boolean`){if(r!==e)return t[n]=e,!0}else if(ArrayBuffer.isView(e))return!0;else if(r.equals(e)===!1)return r.copy(e),!0}return!1}function m(e){let t=e.uniforms,n=0;for(let e=0,r=t.length;e<r;e++){let r=Array.isArray(t[e])?t[e]:[t[e]];for(let i=0,a=r.length;i<a;i++){let a=r[i],o=Array.isArray(a.value)?a.value:[a.value],s=Array.isArray(t[e])||Array.isArray(a.value),c=n;for(let e=0,t=o.length;e<t;e++){let t=o[e],r=h(t,s),i=n%16,a=i%r.boundary,l=i+a;n+=a,l!==0&&16-l<r.storage&&(n+=16-l),e===0&&(c=n),n+=r.storage}a.__data=new(a.type===`int`?Int32Array:a.type===`uint`?Uint32Array:Float32Array)((n-c)/Float32Array.BYTES_PER_ELEMENT),a.__offset=c}}let r=n%16;return r>0&&(n+=16-r),e.__size=n,e.__cache={},this}function h(e,t){let n={boundary:0,storage:0};return typeof e==`number`||typeof e==`boolean`?(n.boundary=4,n.storage=4):e.isVector2?(n.boundary=8,n.storage=8):e.isVector3||e.isColor?(n.boundary=16,n.storage=12):e.isVector4?(n.boundary=16,n.storage=16):e.isMatrix3?(n.boundary=16,n.storage=48):e.isMatrix4?(n.boundary=16,n.storage=64):e.isTexture?_t(`WebGLRenderer: Texture samplers can not be part of an uniforms group.`):ArrayBuffer.isView(e)?(n.boundary=16,n.storage=e.byteLength):_t(`WebGLRenderer: Unsupported uniform value type.`,e),t===!0&&(n.boundary=16,n.storage=Math.ceil(n.storage/16)*16),n}function g(t){let n=t.target;n.removeEventListener(`dispose`,g),e.deleteBuffer(i[n.id]),delete i[n.id],delete a[n.id]}function _(){for(let t in i)e.deleteBuffer(i[t]);i={},a={}}return{bind:o,update:s,dispose:_}}var ka=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),Aa=null;function ja(){return Aa===null&&(Aa=new Gt(ka,16,16,Oe,k),Aa.name=`DFG_LUT`,Aa.minFilter=dt,Aa.magFilter=dt,Aa.wrapS=St,Aa.wrapT=St,Aa.generateMipmaps=!1,Aa.needsUpdate=!0),Aa}var Ma=class{constructor(e={}){let{canvas:t=Je(),context:n=null,depth:r=!0,stencil:i=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:s=!0,preserveDrawingBuffer:c=!1,powerPreference:l=`default`,failIfMajorPerformanceCaveat:u=!1,reversedDepthBuffer:d=!1,outputBufferType:f=ut}=e;this.isWebGLRenderer=!0;let p;if(n!==null){if(typeof WebGLRenderingContext<`u`&&n instanceof WebGLRenderingContext)throw Error(`THREE.WebGLRenderer: WebGL 1 is not supported since r163.`);p=n.getContextAttributes().alpha}else p=a;let m=f,h=new Set([ue,M,be]),g=new Set([ut,Ze,et,kt,bt,Bt]),_=new Uint32Array(4),v=new Int32Array(4),y={textures:[],min:[],max:[],resolution:[]},b=null,x=null,S=[],C=[],w=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=0,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let T=this,E=!1,D=null,O=null,A=null,j=null;this._outputColorSpace=fe;let N=0,P=0,F=null,I=-1,L=null,ee=new Ct,R=new Ct,ne=null,re=new K(0),ie=0,z=t.width,B=t.height,ae=1,se=null,ce=null,le=new Ct(0,0,z,B),V=new Ct(0,0,z,B),pe=!1,me=new oe,he=new de,ge=!1,_e=!1,ve=new wt,ye=new q,Se=new Ct,Ce={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},we=!1;function Te(){return F===null?ae:1}let H=n;function Ee(e,n){return t.getContext(e,n)}let De,Oe,U,Ae,W,G,je,Me,Ne,Pe,Fe,Ie,Le,Re,ze,Be,Ve,He,We,Ge,qe,Ye,Xe;try{let e={alpha:!0,depth:r,stencil:i,antialias:o,premultipliedAlpha:s,preserveDrawingBuffer:c,powerPreference:l,failIfMajorPerformanceCaveat:u};if(`setAttribute`in t&&t.setAttribute(`data-engine`,`three.js r187`),t.addEventListener(`webglcontextlost`,tt,!1),t.addEventListener(`webglcontextrestored`,nt,!1),t.addEventListener(`webglcontextcreationerror`,rt,!1),H===null){let t=`webgl2`;if(H=Ee(t,e),H===null)throw Ee(t)?Error(`THREE.WebGLRenderer: Error creating WebGL context with your selected attributes.`):Error(`THREE.WebGLRenderer: Error creating WebGL context.`)}Qe()}catch(e){throw t.removeEventListener(`webglcontextlost`,tt,!1),t.removeEventListener(`webglcontextrestored`,nt,!1),t.removeEventListener(`webglcontextcreationerror`,rt,!1),ke(`WebGLRenderer: `+e.message),e}function Qe(){De=new Qn(H),De.init(),qe=new ba(H,De),Oe=new Mn(H,De,e,qe),U=new va(H,De),Oe.reversedDepthBuffer&&d&&U.buffers.depth.setReversed(!0),O=H.createFramebuffer(),A=H.createFramebuffer(),j=H.createFramebuffer(),Ae=new tr(H),W=new Qi,G=new ya(H,De,U,W,Oe,qe,Ae),je=new Zn(T),Me=new wn(H),Ye=new An(H,Me),Ne=new $n(H,Me,Ae,Ye),Pe=new rr(H,Ne,Me,Ye,Ae),He=new nr(H,Oe,G),ze=new Nn(W),Fe=new Zi(T,je,De,Oe,Ye,ze),Ie=new Da(T,W),Le=new na,Re=new la(De),Ve=new kn(T,je,U,Pe,p,s),Be=new _a(T,Pe,Oe),Xe=new Oa(H,Ae,Oe,U),We=new jn(H,De,Ae),Ge=new er(H,De,Ae),Ae.programs=Fe.programs,T.capabilities=Oe,T.extensions=De,T.properties=W,T.renderLists=Le,T.shadowMap=Be,T.state=U,T.info=Ae}m!==1009&&(w=new ar(m,t.width,t.height,o,r,i));let $e=new wa(T,H);this.xr=$e,this.getContext=function(){return H},this.getContextAttributes=function(){return H.getContextAttributes()},this.forceContextLoss=function(){let e=De.get(`WEBGL_lose_context`);e&&e.loseContext()},this.forceContextRestore=function(){let e=De.get(`WEBGL_lose_context`);e&&e.restoreContext()},this.getPixelRatio=function(){return ae},this.setPixelRatio=function(e){e!==void 0&&(ae=e,this.setSize(z,B,!1))},this.getSize=function(e){return e.set(z,B)},this.setSize=function(e,n,r=!0){$e.isPresenting?_t(`WebGLRenderer: Can't change size while VR device is presenting.`):(z=e,B=n,t.width=Math.floor(e*ae),t.height=Math.floor(n*ae),r===!0&&(t.style.width=e+`px`,t.style.height=n+`px`),w!==null&&w.setSize(t.width,t.height),this.setViewport(0,0,e,n))},this.getDrawingBufferSize=function(e){return e.set(z*ae,B*ae).floor()},this.setDrawingBufferSize=function(e,n,r){z=e,B=n,ae=r,t.width=Math.floor(e*r),t.height=Math.floor(n*r),this.setViewport(0,0,e,n)},this.setEffects=function(e){if(m===1009)ke(`WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.`);else{if(e){for(let t=0;t<e.length;t++)if(e[t].isOutputPass===!0){_t(`WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.`);break}}w.setEffects(e||[])}},this.getCurrentViewport=function(e){return e.copy(ee)},this.getViewport=function(e){return e.copy(le)},this.setViewport=function(e,t,n,r){e.isVector4?le.set(e.x,e.y,e.z,e.w):le.set(e,t,n,r),U.viewport(ee.copy(le).multiplyScalar(Te()).round())},this.getScissor=function(e){return e.copy(V)},this.setScissor=function(e,t,n,r){e.isVector4?V.set(e.x,e.y,e.z,e.w):V.set(e,t,n,r),U.scissor(R.copy(V).multiplyScalar(Te()).round())},this.getScissorTest=function(){return pe},this.setScissorTest=function(e){U.setScissorTest(pe=e)},this.setOpaqueSort=function(e){se=e},this.setTransparentSort=function(e){ce=e},this.getClearColor=function(e){return e.copy(Ve.getClearColor())},this.setClearColor=function(){Ve.setClearColor(...arguments)},this.getClearAlpha=function(){return Ve.getClearAlpha()},this.setClearAlpha=function(){Ve.setClearAlpha(...arguments)},this.clear=function(e=!0,t=!0,n=!0){let r=0;if(e){let e=!1;if(F!==null){let t=F.texture.format;e=h.has(t)}if(e){let e=F.texture.type,t=g.has(e),n=Ve.getClearColor(),r=Ve.getClearAlpha(),i=n.r,a=n.g,o=n.b;t?(_[0]=i,_[1]=a,_[2]=o,_[3]=r,H.clearBufferuiv(H.COLOR,0,_)):(v[0]=i,v[1]=a,v[2]=o,v[3]=r,H.clearBufferiv(H.COLOR,0,v))}else r|=H.COLOR_BUFFER_BIT}t&&(r|=H.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),n&&(r|=H.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),r!==0&&H.clear(r)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(e){e.setRenderer(this),D=e},this.dispose=function(){t.removeEventListener(`webglcontextlost`,tt,!1),t.removeEventListener(`webglcontextrestored`,nt,!1),t.removeEventListener(`webglcontextcreationerror`,rt,!1),Ve.dispose(),Le.dispose(),Re.dispose(),G.dispose(),W.dispose(),je.dispose(),Pe.dispose(),Ne.dispose(),Ye.dispose(),Xe.dispose(),Fe.dispose(),$e.dispose(),$e.removeEventListener(`sessionstart`,pt),$e.removeEventListener(`sessionend`,mt),ht.stop()};function tt(e){e.preventDefault(),te(`WebGLRenderer: Context Lost.`),E=!0}function nt(){te(`WebGLRenderer: Context Restored.`),E=!1;let e=Ae.autoReset,t=Be.enabled,n=Be.autoUpdate,r=Be.needsUpdate,i=Be.type;Qe(),Ae.autoReset=e,Be.enabled=t,Be.autoUpdate=n,Be.needsUpdate=r,Be.type=i}function rt(e){ke(`WebGLRenderer: A WebGL context could not be created. Reason: `,e.statusMessage)}function it(e){let t=e.target;t.removeEventListener(`dispose`,it),st(t)}function st(e){ct(e),W.remove(e)}function ct(e){let t=W.get(e).programs;t!==void 0&&(t.forEach(function(e){Fe.releaseProgram(e)}),e.isShaderMaterial&&Fe.releaseShaderCache(e))}this.renderBufferDirect=function(e,t,n,r,i,a){t===null&&(t=Ce);let o=i.isMesh&&i.matrixWorld.determinantAffine()<0,s=J(e,t,n,r,i);U.setMaterial(r,o);let c=n.index,l=1;if(r.wireframe===!0){if(c=Ne.getWireframeAttribute(n),c===void 0)return;l=2}let u=n.drawRange,d=n.attributes.position,f=u.start*l,p=(u.start+u.count)*l;a!==null&&(f=Math.max(f,a.start*l),p=Math.min(p,(a.start+a.count)*l)),c===null?d!=null&&(f=Math.max(f,0),p=Math.min(p,d.count)):(f=Math.max(f,0),p=Math.min(p,c.count));let m=p-f;if(m<0||m===1/0)return;Ye.setup(i,r,s,n,c);let h,g=We;if(c!==null&&(h=Me.get(c),g=Ge,g.setIndex(h)),i.isMesh)r.wireframe===!0?(U.setLineWidth(r.wireframeLinewidth*Te()),g.setMode(H.LINES)):g.setMode(H.TRIANGLES);else if(i.isLine){let e=r.linewidth;e===void 0&&(e=1),U.setLineWidth(e*Te()),i.isLineSegments?g.setMode(H.LINES):i.isLineLoop?g.setMode(H.LINE_LOOP):g.setMode(H.LINE_STRIP)}else i.isPoints?g.setMode(H.POINTS):i.isSprite&&g.setMode(H.TRIANGLES);if(i.isBatchedMesh){if(De.get(`WEBGL_multi_draw`))g.renderMultiDraw(i._multiDrawStarts,i._multiDrawCounts,i._multiDrawCount);else{let e=i._multiDrawStarts,t=i._multiDrawCounts,n=i._multiDrawCount,a=c?Me.get(c).bytesPerElement:1,o=W.get(r).currentProgram.getUniforms();for(let r=0;r<n;r++)o.setValue(H,`_gl_DrawID`,r),g.render(e[r]/a,t[r])}}else if(i.isInstancedMesh)g.renderInstances(f,m,i.count);else if(n.isInstancedBufferGeometry){let e=n._maxInstanceCount===void 0?1/0:n._maxInstanceCount,t=Math.min(n.instanceCount,e);g.renderInstances(f,m,t)}else g.render(f,m)};function lt(e,t,n,r){D!==null&&e.isNodeMaterial&&D.setObject(r,e),ge===!0&&ze.setState(e,n,!1),e.transparent===!0&&e.side===2&&e.forceSinglePass===!1?(e.side=1,e.needsUpdate=!0,Et(e,t,r),e.side=0,e.needsUpdate=!0,Et(e,t,r),e.side=2):Et(e,t,r)}this.compile=function(e,t,n=null){n===null&&(n=e),D!==null&&D.renderStart(e,t,n),x=Re.get(n),x.init(t),C.push(x),n.traverseVisible(function(e){e.isLight&&e.layers.test(t.layers)&&(x.pushLight(e),e.castShadow&&x.pushShadow(e))}),e!==n&&e.traverseVisible(function(e){e.isLight&&e.layers.test(t.layers)&&(x.pushLight(e),e.castShadow&&x.pushShadow(e))}),x.setupLights(),D!==null&&D.updateLights(x.state.lightsArray),_e=this.localClippingEnabled,ge=ze.init(this.clippingPlanes,_e),ge===!0&&ze.setGlobalState(this.clippingPlanes,t),D!==null&&Be.render(x.state.shadowsArray,n,t);let r=new Set;return e.traverse(function(e){if(!(e.isMesh||e.isPoints||e.isLine||e.isSprite))return;let i=e.material;if(i){if(Array.isArray(i))for(let a=0;a<i.length;a++){let o=i[a];lt(o,n,t,e),r.add(o)}else lt(i,n,t,e),r.add(i)}}),x=C.pop(),D!==null&&D.renderEnd(),r},this.compileAsync=function(e,t,n=null){let r=this.compile(e,t,n);return new Promise(t=>{function n(){r.forEach(function(e){let t=W.get(e).currentProgram;(t===void 0||t.isReady())&&r.delete(e)}),r.size===0?t(e):setTimeout(n,10)}De.get(`KHR_parallel_shader_compile`)===null?setTimeout(n,10):n()})};let dt=null;function ft(e){dt&&dt(e)}function pt(){ht.stop()}function mt(){ht.start()}let ht=new Cn;ht.setAnimationLoop(ft),typeof self<`u`&&ht.setContext(self),this.setAnimationLoop=function(e){dt=e,$e.setAnimationLoop(e),e===null?ht.stop():ht.start()},$e.addEventListener(`sessionstart`,pt),$e.addEventListener(`sessionend`,mt),this.render=function(e,t){if(t!==void 0&&t.isCamera!==!0){ke(`WebGLRenderer.render: camera is not an instance of THREE.Camera.`);return}if(E===!0)return;D!==null&&D.renderStart(e,t);let n=$e.enabled===!0&&$e.isPresenting===!0,r=w!==null&&(F===null||n)&&w.begin(T,F);if(e.matrixWorldAutoUpdate===!0&&e.updateMatrixWorld(),t.parent===null&&t.matrixWorldAutoUpdate===!0&&t.updateMatrixWorld(),$e.enabled===!0&&$e.isPresenting===!0&&(w===null||w.isCompositing()===!1)&&($e.cameraAutoUpdate===!0&&$e.updateCamera(t),t=$e.getCamera()),e.isScene===!0&&e.onBeforeRender(T,e,t,F),x=Re.get(e,C.length),x.init(t),x.state.textureUnits=G.getTextureUnits(),C.push(x),ve.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),t.isArrayCamera?he.setFromArrayCamera(t):me.setFromProjectionMatrix(ve,ot,t.reversedDepth),_e=this.localClippingEnabled,ge=ze.init(this.clippingPlanes,_e),b=Le.get(e,S.length),b.init(),S.push(b),this.info.render.frame++,$e.enabled===!0&&$e.isPresenting===!0){let e=T.xr.getDepthSensingMesh();e!==null&&gt(e,t,-1/0,T.sortObjects)}gt(e,t,0,T.sortObjects),b.finish(),D!==null&&D.updateLights(x.state.lightsArray),T.sortObjects===!0&&b.sort(se,ce),we=$e.enabled===!1||$e.isPresenting===!1||$e.hasDepthSensing()===!1,we&&Ve.addToRenderList(b,e),this.info.autoReset===!0&&this.info.reset(),ge===!0&&ze.beginShadows();let i=x.state.shadowsArray;if(Be.render(i,e,t),ge===!0&&ze.endShadows(),(r&&w.hasRenderPass())===!1){let n=b.opaque,r=b.transmissive;if(x.setupLights(),t.isArrayCamera){let i=t.cameras;if(r.length>0)for(let t=0,a=i.length;t<a;t++){let a=i[t];yt(n,r,e,a)}we&&Ve.render(e);for(let t=0,n=i.length;t<n;t++){let n=i[t];vt(b,e,n,n.viewport)}}else r.length>0&&yt(n,r,e,t),we&&Ve.render(e),vt(b,e,t)}F!==null&&P===0&&(G.updateMultisampleRenderTarget(F),G.updateRenderTargetMipmap(F)),r&&w.end(T),e.isScene===!0&&e.onAfterRender(T,e,t),Ye.resetDefaultState(),I=-1,L=null,C.pop(),C.length>0?(x=C[C.length-1],G.setTextureUnits(x.state.textureUnits),ge===!0&&ze.setGlobalState(T.clippingPlanes,x.state.camera)):x=null,S.pop(),b=S.length>0?S[S.length-1]:null,D!==null&&D.renderEnd()};function gt(e,t,n,r){if(e.visible===!1)return;if(e.layers.test(t.layers)){if(e.isGroup)n=e.renderOrder;else if(e.isLOD)e.autoUpdate===!0&&e.update(t);else if(e.isLight)x.pushLight(e),e.castShadow&&x.pushShadow(e);else if(e.isSprite){let i=t.isArrayCamera?he:me;if(!e.frustumCulled||e.intersectsFrustum(i)){r&&Se.setFromMatrixPosition(e.matrixWorld).applyMatrix4(ve);let i=Pe.update(e),a=e.material;a.visible&&b.push(e,i,a,n,Se.z,null,t)}}else if(e.isMesh||e.isLine||e.isPoints){let i=t.isArrayCamera?he:me;if(!e.frustumCulled||e.intersectsFrustum(i)){let i=Pe.update(e),a=e.material;if(r&&(e.boundingSphere===void 0?(i.boundingSphere===null&&i.computeBoundingSphere(),Se.copy(i.boundingSphere.center)):(e.boundingSphere===null&&e.computeBoundingSphere(),Se.copy(e.boundingSphere.center)),Se.applyMatrix4(e.matrixWorld).applyMatrix4(ve)),Array.isArray(a)){let r=i.groups;for(let o=0,s=r.length;o<s;o++){let s=r[o],c=a[s.materialIndex];c&&c.visible&&b.push(e,i,c,n,Se.z,s,t)}}else a.visible&&b.push(e,i,a,n,Se.z,null,t)}}}let i=e.children;for(let e=0,a=i.length;e<a;e++)gt(i[e],t,n,r)}function vt(e,t,n,r){let{opaque:i,transmissive:a,transparent:o}=e;x.setupLightsView(n),ge===!0&&ze.setGlobalState(T.clippingPlanes,n),r&&U.viewport(ee.copy(r)),i.length>0&&xt(i,t,n),a.length>0&&xt(a,t,n),o.length>0&&xt(o,t,n),U.buffers.depth.setTest(!0),U.buffers.depth.setMask(!0),U.buffers.color.setMask(!0),U.setPolygonOffset(!1)}function yt(e,t,n,r){if((n.isScene===!0?n.overrideMaterial:null)!==null)return;if(x.state.transmissionRenderTarget[r.id]===void 0){let e=De.has(`EXT_color_buffer_half_float`)||De.has(`EXT_color_buffer_float`);x.state.transmissionRenderTarget[r.id]=new Ue(1,1,{generateMipmaps:!0,type:e?k:ut,minFilter:Ke,samples:Math.max(4,Oe.samples),stencilBuffer:i,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:at.workingColorSpace})}let a=x.state.transmissionRenderTarget[r.id],o=r.viewport||ee;a.setSize(o.z*T.transmissionResolutionScale,o.w*T.transmissionResolutionScale);let s=T.getRenderTarget(),c=T.getActiveCubeFace(),l=T.getActiveMipmapLevel();T.setRenderTarget(a),T.getClearColor(re),ie=T.getClearAlpha(),ie<1&&T.setClearColor(16777215,.5),T.clear(),we&&Ve.render(n);let u=T.toneMapping;T.toneMapping=0;let d=r.viewport;if(r.viewport!==void 0&&(r.viewport=void 0),x.setupLightsView(r),ge===!0&&ze.setGlobalState(T.clippingPlanes,r),xt(e,n,r),G.updateMultisampleRenderTarget(a),G.updateRenderTargetMipmap(a),De.has(`WEBGL_multisampled_render_to_texture`)===!1){let e=!1;for(let i=0,a=t.length;i<a;i++){let{object:a,geometry:o,material:s,group:c}=t[i];if(s.side===2&&a.layers.test(r.layers)){let t=s.side;s.side=1,s.needsUpdate=!0,St(a,n,r,o,s,c),s.side=t,s.needsUpdate=!0,e=!0}}e===!0&&(G.updateMultisampleRenderTarget(a),G.updateRenderTargetMipmap(a))}T.setRenderTarget(s,c,l),T.setClearColor(re,ie),d!==void 0&&(r.viewport=d),T.toneMapping=u}function xt(e,t,n){let r=t.isScene===!0?t.overrideMaterial:null;for(let i=0,a=e.length;i<a;i++){let a=e[i],{object:o,geometry:s,group:c}=a,l=a.material;l.allowOverride===!0&&r!==null&&(l=r),o.layers.test(n.layers)&&St(o,t,n,s,l,c)}}function St(e,t,n,r,i,a){D!==null&&i.isNodeMaterial&&D.setObject(e,i),e.onBeforeRender(T,t,n,r,i,a),e.modelViewMatrix.multiplyMatrices(n.matrixWorldInverse,e.matrixWorld),e.normalMatrix.getNormalMatrix(e.modelViewMatrix),i.onBeforeRender(T,t,n,r,e,a),i.transparent===!0&&i.side===2&&i.forceSinglePass===!1?(i.side=1,i.needsUpdate=!0,T.renderBufferDirect(n,t,r,i,e,a),i.side=0,i.needsUpdate=!0,T.renderBufferDirect(n,t,r,i,e,a),i.side=2):T.renderBufferDirect(n,t,r,i,e,a),e.onAfterRender(T,t,n,r,i,a)}function Tt(e){let t=0;for(let n of e)n.texture!==null&&t++;return t}function Et(e,t,n){t.isScene!==!0&&(t=Ce);let r=W.get(e),i=x.state.lights,a=x.state.shadowsArray,o=i.state.version,s=Fe.getParameters(e,i.state,a,t,n,x.state.lightProbeGridArray),c=Fe.getProgramCacheKey(s),l=r.programs;r.environment=e.isMeshStandardMaterial||e.isMeshLambertMaterial||e.isMeshPhongMaterial?t.environment:null,r.fog=t.fog;let u=e.isMeshStandardMaterial||e.isMeshLambertMaterial&&!e.envMap||e.isMeshPhongMaterial&&!e.envMap;r.envMap=je.get(e.envMap||r.environment,u),r.envMapRotation=r.environment!==null&&e.envMap===null?t.environmentRotation:e.envMapRotation,l===void 0&&(e.addEventListener(`dispose`,it),l=new Map,r.programs=l,r.programVariants=new Map);let d=l.get(c);if(d!==void 0){if(r.currentProgram===d&&r.lightsStateVersion===o)return At(e,s),d}else s.uniforms=Fe.getUniforms(e),D!==null&&e.isNodeMaterial&&D.build(e,n,s),e.onBeforeCompile(s,T),d=Fe.acquireProgram(s,c),l.set(c,d),r.uniforms=s.uniforms;let f=r.uniforms;return(!e.isShaderMaterial&&!e.isRawShaderMaterial||e.clipping===!0)&&(f.clippingPlanes=ze.uniform),At(e,s),r.needsLights=Mt(e),r.lightsStateVersion=o,r.needsLights&&(f.ambientLightColor.value=i.state.ambient,f.lightProbe.value=i.state.probe,f.sunLights.value=i.state.sun,f.sunLightShadows.value=i.state.sunShadow,f.directionalLights.value=i.state.directional,f.directionalLightShadows.value=i.state.directionalShadow,f.spotLights.value=i.state.spot,f.spotLightShadows.value=i.state.spotShadow,f.rectAreaLights.value=i.state.rectArea,f.ltc_1.value=i.state.rectAreaLTC1,f.ltc_2.value=i.state.rectAreaLTC2,f.pointLights.value=i.state.point,f.pointLightShadows.value=i.state.pointShadow,f.hemisphereLights.value=i.state.hemi,f.sunShadowMatrix.value=i.state.sunShadowMatrix,f.sunShadowCascade.value=i.state.sunShadowCascade,f.directionalShadowMatrix.value=i.state.directionalShadowMatrix,f.spotLightMatrix.value=i.state.spotLightMatrix,f.spotLightMap.value=i.state.spotLightMap,f.pointShadowMatrix.value=i.state.pointShadowMatrix),r.numLightProbeGrids=Tt(x.state.lightProbeGridArray),r.currentProgram=d,r.uniformsList=null,d}function Dt(e,t,n,r,i){let a=W.get(e),o=a.currentProgram.id+`,`+r+`,`+i,s=a.programVariants.get(o);return s===void 0?(s=Et(e,t,n),a.programVariants.set(o,s)):(a.currentProgram=s,a.uniformsList=null,a.outputColorSpace=r,a.toneMapping=i),s}function Ot(e){if(e.uniformsList===null){let t=e.currentProgram.getUniforms();e.uniformsList=mi.seqWithValue(t.seq,e.uniforms)}return e.uniformsList}function At(e,t){let n=W.get(e);n.outputColorSpace=t.outputColorSpace,n.batching=t.batching,n.batchingColor=t.batchingColor,n.instancing=t.instancing,n.instancingColor=t.instancingColor,n.instancingMorph=t.instancingMorph,n.skinning=t.skinning,n.morphTargets=t.morphTargets,n.morphNormals=t.morphNormals,n.morphColors=t.morphColors,n.morphTargetsCount=t.morphTargetsCount,n.numClippingPlanes=t.numClippingPlanes,n.numIntersection=t.numClipIntersection,n.vertexAlphas=t.vertexAlphas,n.vertexTangents=t.vertexTangents,n.toneMapping=t.toneMapping}function J(e,t,n,r,i){t.isScene!==!0&&(t=Ce),G.resetTextureUnits();let a=t.fog,o=r.isMeshStandardMaterial||r.isMeshLambertMaterial||r.isMeshPhongMaterial?t.environment:null,s=F===null?T.outputColorSpace:F.isXRRenderTarget===!0?F.texture.colorSpace:at.workingColorSpace,c=r.isMeshStandardMaterial||r.isMeshLambertMaterial&&!r.envMap||r.isMeshPhongMaterial&&!r.envMap,l=je.get(r.envMap||o,c),u=r.vertexColors===!0&&!!n.attributes.color&&n.attributes.color.itemSize===4,d=!!n.attributes.tangent&&(!!r.normalMap||r.anisotropy>0),f=!!n.morphAttributes.position,p=!!n.morphAttributes.normal,m=!!n.morphAttributes.color,h=0;r.toneMapped&&(F===null||F.isXRRenderTarget===!0)&&(h=T.toneMapping);let g=n.morphAttributes.position||n.morphAttributes.normal||n.morphAttributes.color,_=g===void 0?0:g.length,v=W.get(r),b=x.state.lights;if(ge===!0&&(_e===!0||e!==L)){let t=e===L&&r.id===I;ze.setState(r,e,t)}let S=!1,C=!1;r.version===v.__version?v.needsLights&&v.lightsStateVersion!==b.state.version||i.isBatchedMesh&&v.batching===!1||!i.isBatchedMesh&&v.batching===!0||i.isBatchedMesh&&v.batchingColor===!0&&i._colorsTexture===null||i.isBatchedMesh&&v.batchingColor===!1&&i._colorsTexture!==null||i.isInstancedMesh&&v.instancing===!1||!i.isInstancedMesh&&v.instancing===!0||i.isSkinnedMesh&&v.skinning===!1||!i.isSkinnedMesh&&v.skinning===!0||i.isInstancedMesh&&v.instancingColor===!0&&i.instanceColor===null||i.isInstancedMesh&&v.instancingColor===!1&&i.instanceColor!==null||i.isInstancedMesh&&v.instancingMorph===!0&&i.morphTexture===null||i.isInstancedMesh&&v.instancingMorph===!1&&i.morphTexture!==null?S=!0:v.envMap===l?r.fog===!0&&v.fog!==a||v.numClippingPlanes!==void 0&&(v.numClippingPlanes!==ze.numPlanes||v.numIntersection!==ze.numIntersection)?S=!0:v.vertexAlphas===u&&v.vertexTangents===d&&v.morphTargets===f&&v.morphNormals===p&&v.morphColors===m&&v.morphTargetsCount===_&&v.numLightProbeGrids===Tt(x.state.lightProbeGridArray)?(v.outputColorSpace!==s||v.toneMapping!==h)&&(C=!0):S=!0:S=!0:(S=!0,v.__version=r.version);let w=v.currentProgram;(S===!0||C===!0)&&(w=C===!0?Dt(r,t,i,s,h):Et(r,t,i),D&&r.isNodeMaterial&&D.onUpdateProgram(r,w,v));let E=!1,O=!1,k=!1,A=w.getUniforms(),j=v.uniforms;if(U.useProgram(w.program)&&(E=!0,O=!0,k=!0),r.id!==I&&(I=r.id,O=!0),E||L!==e){U.buffers.depth.getReversed()&&e.reversedDepth!==!0&&(e._reversedDepth=!0,e.updateProjectionMatrix()),A.setValue(H,`projectionMatrix`,e.projectionMatrix),A.setValue(H,`viewMatrix`,e.matrixWorldInverse);let t=A.map.cameraPosition;t!==void 0&&t.setValue(H,ye.setFromMatrixPosition(e.matrixWorld)),Oe.logarithmicDepthBuffer&&A.setValue(H,`logDepthBufFC`,2/(Math.log(e.far+1)/Math.LN2)),(r.isMeshPhongMaterial||r.isMeshToonMaterial||r.isMeshLambertMaterial||r.isMeshBasicMaterial||r.isMeshStandardMaterial||r.isShaderMaterial)&&A.setValue(H,`isOrthographic`,e.isOrthographicCamera===!0),L!==e&&(L=e,O=!0,k=!0)}if(v.needsLights&&(b.state.sunShadowMap.length>0&&A.setValue(H,`sunShadowMap`,b.state.sunShadowMap,G),b.state.directionalShadowMap.length>0&&A.setValue(H,`directionalShadowMap`,b.state.directionalShadowMap,G),b.state.spotShadowMap.length>0&&A.setValue(H,`spotShadowMap`,b.state.spotShadowMap,G),b.state.pointShadowMap.length>0&&A.setValue(H,`pointShadowMap`,b.state.pointShadowMap,G)),i.isSkinnedMesh){A.setOptional(H,i,`bindMatrix`),A.setOptional(H,i,`bindMatrixInverse`);let e=i.skeleton;e&&(e.boneTexture===null&&e.computeBoneTexture(),A.setValue(H,`boneTexture`,e.boneTexture,G))}i.isBatchedMesh&&(A.setOptional(H,i,`batchingTexture`),A.setValue(H,`batchingTexture`,i._matricesTexture,G),A.setOptional(H,i,`batchingIdTexture`),A.setValue(H,`batchingIdTexture`,i._indirectTexture,G),A.setOptional(H,i,`batchingColorTexture`),i._colorsTexture!==null&&A.setValue(H,`batchingColorTexture`,i._colorsTexture,G));let M=n.morphAttributes;if((M.position!==void 0||M.normal!==void 0||M.color!==void 0)&&He.update(i,n,w),(O||v.receiveShadow!==i.receiveShadow)&&(v.receiveShadow=i.receiveShadow,A.setValue(H,`receiveShadow`,i.receiveShadow)),(r.isMeshStandardMaterial||r.isMeshLambertMaterial||r.isMeshPhongMaterial)&&r.envMap===null&&t.environment!==null&&(j.envMapIntensity.value=t.environmentIntensity),j.dfgLUT!==void 0&&(j.dfgLUT.value=ja()),O){if(A.setValue(H,`toneMappingExposure`,T.toneMappingExposure),v.needsLights&&jt(j,k),a&&r.fog===!0&&Ie.refreshFogUniforms(j,a),Ie.refreshMaterialUniforms(j,r,ae,B,x.state.transmissionRenderTarget[e.id]),v.needsLights&&v.numLightProbeGrids>0){let e=y,t=0;for(let n of x.state.lightProbeGridArray)n.texture!==null&&(e.textures[t]=n.texture,e.min[t]=n.boundingBox.min,e.max[t]=n.boundingBox.max,e.resolution[t]=n.resolution,t++);for(let n in e)e[n].length=t;j.probesSH.value=e.textures,j.probesMin.value=e.min,j.probesMax.value=e.max,j.probesResolution.value=e.resolution}mi.upload(H,Ot(v),j,G)}if(r.isShaderMaterial&&r.uniformsNeedUpdate===!0&&(mi.upload(H,Ot(v),j,G),r.uniformsNeedUpdate=!1),r.isSpriteMaterial&&A.setValue(H,`center`,i.center),A.setValue(H,`modelViewMatrix`,i.modelViewMatrix),A.setValue(H,`normalMatrix`,i.normalMatrix),A.setValue(H,`modelMatrix`,i.matrixWorld),r.uniformsGroups!==void 0){let e=r.uniformsGroups;for(let t=0,n=e.length;t<n;t++){let n=e[t];Xe.update(n,w),Xe.bind(n,w)}}return w}function jt(e,t){e.ambientLightColor.needsUpdate=t,e.lightProbe.needsUpdate=t,e.sunLights.needsUpdate=t,e.sunLightShadows.needsUpdate=t,e.directionalLights.needsUpdate=t,e.directionalLightShadows.needsUpdate=t,e.pointLights.needsUpdate=t,e.pointLightShadows.needsUpdate=t,e.spotLights.needsUpdate=t,e.spotLightShadows.needsUpdate=t,e.rectAreaLights.needsUpdate=t,e.hemisphereLights.needsUpdate=t}function Mt(e){return e.isMeshLambertMaterial||e.isMeshToonMaterial||e.isMeshPhongMaterial||e.isMeshStandardMaterial||e.isShadowMaterial||e.isShaderMaterial&&e.lights===!0}this.getActiveCubeFace=function(){return N},this.getActiveMipmapLevel=function(){return P},this.getRenderTarget=function(){return F},this.setRenderTargetTextures=function(e,t,n){let r=W.get(e);r.__autoAllocateDepthBuffer=e.resolveDepthBuffer===!1,r.__autoAllocateDepthBuffer===!1&&(r.__useRenderToTexture=!1),W.get(e.texture).__webglTexture=t,W.get(e.depthTexture).__webglTexture=r.__autoAllocateDepthBuffer?void 0:n,r.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(e,t){let n=W.get(e);n.__webglFramebuffer=t,n.__useDefaultFramebuffer=t===void 0},this.setRenderTarget=function(e,t=0,n=0){F=e,N=t,P=n;let r=null,i=!1,a=!1;if(e){let o=W.get(e);if(o.__useDefaultFramebuffer!==void 0){U.bindFramebuffer(H.FRAMEBUFFER,o.__webglFramebuffer),ee.copy(e.viewport),R.copy(e.scissor),ne=e.scissorTest,U.viewport(ee),U.scissor(R),U.setScissorTest(ne),I=-1;return}if(o.__webglFramebuffer===void 0)G.setupRenderTarget(e);else if(o.__hasExternalTextures)G.rebindTextures(e,W.get(e.texture).__webglTexture,W.get(e.depthTexture).__webglTexture);else if(e.depthBuffer){let t=e.depthTexture;if(o.__boundDepthTexture!==t){if(t!==null&&W.has(t)&&(e.width!==t.image.width||e.height!==t.image.height))throw Error(`THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.`);G.setupDepthRenderbuffer(e)}}let s=e.texture;(s.isData3DTexture||s.isDataArrayTexture||s.isCompressedArrayTexture)&&(a=!0);let c=W.get(e).__webglFramebuffer;e.isWebGLCubeRenderTarget?(r=Array.isArray(c[t])?c[t][n]:c[t],i=!0):r=e.samples>0&&G.useMultisampledRTT(e)===!1?W.get(e).__webglMultisampledFramebuffer:Array.isArray(c)?c[n]:c,ee.copy(e.viewport),R.copy(e.scissor),ne=e.scissorTest}else ee.copy(le).multiplyScalar(ae).floor(),R.copy(V).multiplyScalar(ae).floor(),ne=pe;if(n!==0&&(r=O),U.bindFramebuffer(H.FRAMEBUFFER,r)&&U.drawBuffers(e,r),U.viewport(ee),U.scissor(R),U.setScissorTest(ne),i){let r=W.get(e.texture);H.framebufferTexture2D(H.FRAMEBUFFER,H.COLOR_ATTACHMENT0,H.TEXTURE_CUBE_MAP_POSITIVE_X+t,r.__webglTexture,n)}else if(a){let r=t;for(let t=0;t<e.textures.length;t++){let i=W.get(e.textures[t]);H.framebufferTextureLayer(H.FRAMEBUFFER,H.COLOR_ATTACHMENT0+t,i.__webglTexture,n,r)}}else if(e!==null&&n!==0){let t=W.get(e.texture);H.framebufferTexture2D(H.FRAMEBUFFER,H.COLOR_ATTACHMENT0,H.TEXTURE_2D,t.__webglTexture,n)}I=-1};function Nt(e){let t=W.get(e);return(t.__readFormat!==e.format||t.__readType!==e.type)&&(t.__readFormat=e.format,t.__readType=e.type,t.__formatReadable=Oe.textureFormatReadable(e.format),t.__typeReadable=Oe.textureTypeReadable(e.type)),t}this.readRenderTargetPixels=function(e,t,n,r,i,a,o,s=0){if(!(e&&e.isWebGLRenderTarget)){ke(`WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.`);return}let c=W.get(e).__webglFramebuffer;if(e.isWebGLCubeRenderTarget&&o!==void 0&&(c=c[o],Array.isArray(c)&&(c=c[0])),c){U.bindFramebuffer(H.FRAMEBUFFER,c);try{let o=e.textures[s],c=o.format,l=o.type;e.textures.length>1&&H.readBuffer(H.COLOR_ATTACHMENT0+s);let u=Nt(o);if(u.__formatReadable===!1){ke(`WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.`);return}if(u.__typeReadable===!1){ke(`WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.`);return}t>=0&&t<=e.width-r&&n>=0&&n<=e.height-i&&H.readPixels(t,n,r,i,qe.convert(c),qe.convert(l),a)}finally{let e=F===null?null:W.get(F).__webglFramebuffer;U.bindFramebuffer(H.FRAMEBUFFER,e)}}},this.readRenderTargetPixelsAsync=async function(e,t,n,r,i,a,o,s=0){if(!(e&&e.isWebGLRenderTarget))throw Error(`THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.`);let c=W.get(e).__webglFramebuffer;if(e.isWebGLCubeRenderTarget&&o!==void 0&&(c=c[o],Array.isArray(c)&&(c=c[0])),c){if(t>=0&&t<=e.width-r&&n>=0&&n<=e.height-i){U.bindFramebuffer(H.FRAMEBUFFER,c);let o=e.textures[s],l=o.format,u=o.type;e.textures.length>1&&H.readBuffer(H.COLOR_ATTACHMENT0+s);let d=Nt(o);if(d.__formatReadable===!1)throw Error(`THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.`);if(d.__typeReadable===!1)throw Error(`THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.`);let f=H.createBuffer();H.bindBuffer(H.PIXEL_PACK_BUFFER,f),H.bufferData(H.PIXEL_PACK_BUFFER,a.byteLength,H.STREAM_READ),H.readPixels(t,n,r,i,qe.convert(l),qe.convert(u),0),H.bindBuffer(H.PIXEL_PACK_BUFFER,null);let p=F===null?null:W.get(F).__webglFramebuffer;U.bindFramebuffer(H.FRAMEBUFFER,p);let m=H.fenceSync(H.SYNC_GPU_COMMANDS_COMPLETE,0);return H.flush(),await xe(H,m,4),H.bindBuffer(H.PIXEL_PACK_BUFFER,f),H.getBufferSubData(H.PIXEL_PACK_BUFFER,0,a),H.bindBuffer(H.PIXEL_PACK_BUFFER,null),H.deleteBuffer(f),H.deleteSync(m),a}throw Error(`THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.`)}},this.copyFramebufferToTexture=function(e,t=null,n=0){let r=2**-n,i=Math.floor(e.image.width*r),a=Math.floor(e.image.height*r),o=t===null?0:t.x,s=t===null?0:t.y;G.setTexture2D(e,0),H.copyTexSubImage2D(H.TEXTURE_2D,n,0,0,o,s,i,a),U.unbindTexture()},this.copyTextureToTexture=function(e,t,n=null,r=null,i=0,a=0){let o,s,c,l,u,d,f,p,m,h=e.isCompressedTexture?e.mipmaps[a]:e.image;if(n!==null)o=n.max.x-n.min.x,s=n.max.y-n.min.y,c=n.isBox3?n.max.z-n.min.z:1,l=n.min.x,u=n.min.y,d=n.isBox3?n.min.z:0;else{let t=2**-i;o=Math.floor(h.width*t),s=Math.floor(h.height*t),c=e.isDataArrayTexture?h.depth:e.isData3DTexture?Math.floor(h.depth*t):1,l=0,u=0,d=0}r===null?(f=0,p=0,m=0):(f=r.x,p=r.y,m=r.z);let g=qe.convert(t.format),_=qe.convert(t.type),v;t.isData3DTexture?(G.setTexture3D(t,0),v=H.TEXTURE_3D):t.isDataArrayTexture||t.isCompressedArrayTexture?(G.setTexture2DArray(t,0),v=H.TEXTURE_2D_ARRAY):(G.setTexture2D(t,0),v=H.TEXTURE_2D),U.activeTexture(H.TEXTURE0),U.pixelStorei(H.UNPACK_FLIP_Y_WEBGL,t.flipY),U.pixelStorei(H.UNPACK_PREMULTIPLY_ALPHA_WEBGL,t.premultiplyAlpha),U.pixelStorei(H.UNPACK_ALIGNMENT,t.unpackAlignment);let y=U.getParameter(H.UNPACK_ROW_LENGTH),b=U.getParameter(H.UNPACK_IMAGE_HEIGHT),x=U.getParameter(H.UNPACK_SKIP_PIXELS),S=U.getParameter(H.UNPACK_SKIP_ROWS),C=U.getParameter(H.UNPACK_SKIP_IMAGES);U.pixelStorei(H.UNPACK_ROW_LENGTH,h.width),U.pixelStorei(H.UNPACK_IMAGE_HEIGHT,h.height),U.pixelStorei(H.UNPACK_SKIP_PIXELS,l),U.pixelStorei(H.UNPACK_SKIP_ROWS,u),U.pixelStorei(H.UNPACK_SKIP_IMAGES,d);let w=e.isDataArrayTexture||e.isData3DTexture,T=t.isDataArrayTexture||t.isData3DTexture;if(e.isDepthTexture){let n=W.get(e),r=W.get(t),h=W.get(n.__renderTarget),g=W.get(r.__renderTarget);U.bindFramebuffer(H.READ_FRAMEBUFFER,h.__webglFramebuffer),U.bindFramebuffer(H.DRAW_FRAMEBUFFER,g.__webglFramebuffer);for(let n=0;n<c;n++)w&&(H.framebufferTextureLayer(H.READ_FRAMEBUFFER,H.COLOR_ATTACHMENT0,W.get(e).__webglTexture,i,d+n),H.framebufferTextureLayer(H.DRAW_FRAMEBUFFER,H.COLOR_ATTACHMENT0,W.get(t).__webglTexture,a,m+n)),H.blitFramebuffer(l,u,l+o,u+s,f,p,f+o,p+s,H.DEPTH_BUFFER_BIT,H.NEAREST);U.bindFramebuffer(H.READ_FRAMEBUFFER,null),U.bindFramebuffer(H.DRAW_FRAMEBUFFER,null)}else if(i!==0||e.isRenderTargetTexture||W.has(e)){let n=W.get(e),r=W.get(t);U.bindFramebuffer(H.READ_FRAMEBUFFER,A),U.bindFramebuffer(H.DRAW_FRAMEBUFFER,j);for(let e=0;e<c;e++)w?H.framebufferTextureLayer(H.READ_FRAMEBUFFER,H.COLOR_ATTACHMENT0,n.__webglTexture,i,d+e):H.framebufferTexture2D(H.READ_FRAMEBUFFER,H.COLOR_ATTACHMENT0,H.TEXTURE_2D,n.__webglTexture,i),T?H.framebufferTextureLayer(H.DRAW_FRAMEBUFFER,H.COLOR_ATTACHMENT0,r.__webglTexture,a,m+e):H.framebufferTexture2D(H.DRAW_FRAMEBUFFER,H.COLOR_ATTACHMENT0,H.TEXTURE_2D,r.__webglTexture,a),i===0?T?H.copyTexSubImage3D(v,a,f,p,m+e,l,u,o,s):H.copyTexSubImage2D(v,a,f,p,l,u,o,s):H.blitFramebuffer(l,u,l+o,u+s,f,p,f+o,p+s,H.COLOR_BUFFER_BIT,H.NEAREST);U.bindFramebuffer(H.READ_FRAMEBUFFER,null),U.bindFramebuffer(H.DRAW_FRAMEBUFFER,null)}else T?e.isDataTexture||e.isData3DTexture?H.texSubImage3D(v,a,f,p,m,o,s,c,g,_,h.data):t.isCompressedArrayTexture?H.compressedTexSubImage3D(v,a,f,p,m,o,s,c,g,h.data):H.texSubImage3D(v,a,f,p,m,o,s,c,g,_,h):e.isDataTexture?H.texSubImage2D(H.TEXTURE_2D,a,f,p,o,s,g,_,h.data):e.isCompressedTexture?H.compressedTexSubImage2D(H.TEXTURE_2D,a,f,p,h.width,h.height,g,h.data):H.texSubImage2D(H.TEXTURE_2D,a,f,p,o,s,g,_,h);U.pixelStorei(H.UNPACK_ROW_LENGTH,y),U.pixelStorei(H.UNPACK_IMAGE_HEIGHT,b),U.pixelStorei(H.UNPACK_SKIP_PIXELS,x),U.pixelStorei(H.UNPACK_SKIP_ROWS,S),U.pixelStorei(H.UNPACK_SKIP_IMAGES,C),a===0&&t.generateMipmaps===!0&&t.mipmapsAutoUpdate===!0&&H.generateMipmap(v),U.unbindTexture()},this.initRenderTarget=function(e){W.get(e).__webglFramebuffer===void 0&&G.setupRenderTarget(e)},this.initTexture=function(e){e.isCubeTexture?G.setTextureCube(e,0):e.isData3DTexture?G.setTexture3D(e,0):e.isDataArrayTexture||e.isCompressedArrayTexture?G.setTexture2DArray(e,0):G.setTexture2D(e,0),U.unbindTexture()},this.resetState=function(){N=0,P=0,F=null,U.reset(),Ye.reset()},typeof __THREE_DEVTOOLS__<`u`&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent(`observe`,{detail:this}))}get coordinateSystem(){return ot}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=at._getDrawingBufferColorSpace(e),t.unpackColorSpace=at._getUnpackColorSpace()}},Na=1.05,Pa=.05,Fa=new wt,Ia=new q,La=new q,Ra=new q;function za(e){let t=e.geometry,n=t.attributes.position,r=t.attributes.skinIndex,i=t.attributes.skinWeight,a=e.skeleton,o=a.bones.length,s=a.boneInverses.map(e=>new q().setFromMatrixPosition(Fa.copy(e).invert())),c=new Float32Array(o).fill(-1);for(let t=0;t<n.count;t++){Ra.fromBufferAttribute(n,t).applyMatrix4(e.bindMatrix);for(let e=0;e<4;e++){if(i.getComponent(t,e)<=0)continue;let n=r.getComponent(t,e);n>=0&&n<o&&(c[n]=Math.max(c[n],Ra.distanceTo(s[n])))}}return c}function Ba(e,t,n=new V){let r=e.skeleton,i=r.bones;La.set(0,0,0);let a=0;for(let e=0;e<i.length;e++)t[e]>=0&&(La.add(Ia.setFromMatrixPosition(i[e].matrixWorld)),a++);if(!a)return n.set(La,1/0);La.divideScalar(a);let o=0;for(let e=0;e<i.length;e++){if(t[e]<0)continue;let n=Fa.multiplyMatrices(i[e].matrixWorld,r.boneInverses[e]).getMaxScaleOnAxis();o=Math.max(o,Ia.setFromMatrixPosition(i[e].matrixWorld).distanceTo(La)+t[e]*n)}return n.set(La,o*Na+Pa),e.bindMode!==`attached`&&n.applyMatrix4(Fa.multiplyMatrices(e.matrixWorld,e.bindMatrixInverse)),n}function Va(e,t){let n=t.desdeSol,r=e.center.y+e.radius-t.suelo,i=n.y>.001?Math.max(0,r)/n.y:1e3,a=e.center.x-n.x*i,o=e.center.y-n.y*i,s=e.center.z-n.z*i;for(let n of t.encuadre.planes){let t=n.normal.x*e.center.x+n.normal.y*e.center.y+n.normal.z*e.center.z+n.constant,r=n.normal.x*a+n.normal.y*o+n.normal.z*s+n.constant;if(t<-e.radius&&r<-e.radius)return!1}return!0}function Ha(e,t){let n=za(e),r=new V;e.frustumCulled=!0,e.intersectsFrustum=i=>{if(!(i instanceof oe))return!0;let a=Ba(e,n,r);return i.intersectsSphere(a)?i!==t.sombra.getFrustum()||Va(a,t):!1},e.userData.esferaHuesos=()=>Ba(e,n,r).clone()}var Ua=new wt,Wa=new Ot,Ga=class{lienzo;calidad;luz;renderer;escena=new nn;sol;escala=1;paso;hechos=new Map;desdeSol=new q;anchoSombra=18;vistaHuesos;constructor(e,t,n=f){this.lienzo=e,this.calidad=t,this.luz=n;let r=this.renderer=new Ma({canvas:e,antialias:t.antialias,powerPreference:`high-performance`,preserveDrawingBuffer:!0,stencil:!0});r.outputColorSpace=fe,r.toneMapping=0,r.shadowMap.enabled=!0,r.shadowMap.type=t.sombraBlanda?2:1,this.escena.background=new K(n.fondo);let i=new K(n.sombra);this.escena.add(new Ne(i.clone().multiplyScalar(1.06),i.clone().multiplyScalar(.86),Math.PI));let a=this.sol=new ye(new K(n.sol).sub(i),Math.PI),o=n.azimutSol,s=n.alturaSol;this.desdeSol.set(Math.cos(o)*Math.cos(s),Math.sin(s),-Math.sin(o)*Math.cos(s)),a.castShadow=!0,a.shadow.mapSize.set(t.sombra,t.sombra),a.shadow.bias=-4e-4,a.shadow.normalBias=.025,a.shadow.radius=1.5,a.shadow.camera.near=5,a.shadow.camera.far=90,this.escena.add(a,a.target),this.sombraEn(0,0,18),this.vistaHuesos={encuadre:new oe,sombra:a.shadow,desdeSol:this.desdeSol,suelo:0},this.escena.onBeforeRender=(e,t,n)=>this.alEmpezarImagen(t,n);let c=new Uint8Array(1024);for(let e=0;e<256;e++){let t=(e/255-.5)*2,n=Math.min(1,Math.max(0,(t-.1)/.1)),r=Math.round(255*n*n*(3-2*n));c.set([r,r,r,255],e*4)}this.paso=new Gt(c,256,1,B),this.paso.minFilter=this.paso.magFilter=dt,this.paso.needsUpdate=!0,this.tamano()}sombraEn(e,t,n){let r=this.sol,i=r.shadow.camera;(Math.abs(n-this.anchoSombra)>.5||i.right!==this.anchoSombra/2)&&(this.anchoSombra=n,i.left=-n/2,i.right=n/2,i.top=n/2,i.bottom=-n/2,i.updateProjectionMatrix());let a=this.anchoSombra/this.calidad.sombra,o=this.desdeSol,s=new q(o.z,0,-o.x).normalize(),c=new q().crossVectors(o,s).normalize(),l=new q(e,0,t),u=Math.round(l.dot(s)/a)*a,d=Math.round(l.dot(c)/a)*a;l.set(0,0,0).addScaledVector(s,u).addScaledVector(c,d),r.target.position.copy(l),r.position.copy(l).addScaledVector(o,45),r.target.updateMatrixWorld()}material(e,t){let n=!!t.attributes.color,r=!!e.userData?.propio,i=`${r}|${e.side}|${n?`malla`:e.color?.getHexString()}`,a=this.hechos.get(i);if(!a){let t={color:n?16777215:e.color,vertexColors:n,side:e.side};a=r?new st(t):new U({...t,gradientMap:this.paso}),this.hechos.set(i,a)}return a}liso(e,t=!1){let n=`suelto|${t}|${e}`,r=this.hechos.get(n);return r||(r=t?new st({color:e}):new U({color:e,gradientMap:this.paso}),this.hechos.set(n,r)),r}viste(e,t={}){e.traverse(e=>{let n=e;if(!n.isMesh)return;let r=n.material;n.material=Array.isArray(r)?r.map(e=>this.material(e,n.geometry)):this.material(r,n.geometry),n.castShadow=!t.daSombra||t.daSombra(n),n.receiveShadow=!0,n.isSkinnedMesh&&Ha(n,this.vistaHuesos)})}alEmpezarImagen(e,t){let n=this.vistaHuesos;n.encuadre.setFromProjectionMatrix(Ua.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),ot,t.reversedDepth);let r=1/0;e.traverseVisible(e=>{let t=e;t.isMesh&&t.receiveShadow&&!t.isSkinnedMesh&&(t.geometry.boundingBox||t.geometry.computeBoundingBox(),r=Math.min(r,Wa.copy(t.geometry.boundingBox).applyMatrix4(t.matrixWorld).min.y))}),n.suelo=Number.isFinite(r)?r:-1e3}tamano(){let e=this.lienzo.clientWidth||innerWidth,t=this.lienzo.clientHeight||innerHeight,n=Math.min(devicePixelRatio||1,this.calidad.escalaMax);this.renderer.setPixelRatio(n*this.escala),this.renderer.setSize(e,t,!1)}siluetas=[];dibuja(e){for(let e of this.siluetas)e.pon(!0);this.renderer.render(this.escena,e);for(let e of this.siluetas)e.pon(!1)}get cifras(){let e=this.renderer.info.render;return{llamadas:e.calls,triangulos:e.triangles,materiales:this.hechos.size,sombra:this.calidad.sombra,escala:this.escala}}},Ka={clava:2.5,golpes:[.55,1,1.45],senala:2.5,seVa:2.4,sitio:2.6,cabra:1.3},qa=Ka.clava+Ka.senala,Ja=qa+Ka.seVa+Ka.sitio+Ka.cabra,Ya=`¡Ni una!`,Xa={titulo:`Psst, Terrible…`,dice:`El abuelo te ha puesto ocho normas. ¿A que no te las saltas todas?`};function Za(e){let t=Ka;return e<0?null:e<t.clava?`clava`:e<t.clava+t.senala?`senala`:e<qa+t.seVa?`seVa`:e<qa+t.seVa+t.sitio?`sitio`:e<Ja?`cabra`:null}function Qa(e){for(let t of Ka.golpes){let n=e-t;if(n>=-.3&&n<0)return((n+.3)/.3)**3;if(n>=0&&n<.14)return 1-n/.14}return 0}function $a(e,t){return Ka.golpes.some(n=>e<n&&t>=n)}var eo=.22;function to(e){let t=e.x-.12,n=e.z+.5,r=e.x+e.largo*eo;return{x:t,z:n,rumbo:Math.atan2(r-t,e.z-n)}}var Z={cal:16512746,tierra:15654846,almagra:12145980,anil:4614312,teja:14254682,olivo:9676412,rojo:14238767,barro:13201221,madera:9071176,maderaOscura:7032634,mimbre:13214816,hoja:7314012,hojaOscura:6261330,paja:14859608,pajaOscura:13214278,amarillo:15780170,piedra:13616302,hierro:6051170,negro:3090995,saco:14206362,tronco:9073760,vidrio:7314044,rosa:12730762,naranja:14715466,gris:12170436},no=new wt,ro=new Ee,io=new T,ao=new q,oo=new q,so=new K,co=new q(0,1,0),lo=new q,uo=class{trozos=[];luces=[];triangulos=0;mete(e,t,n=!1){let r=e.index?e.toNonIndexed():e;r.deleteAttribute(`uv`);let i=r.attributes.position.count,a=new Float32Array(i*3);so.setHex(t);for(let e=0;e<i;e++)a.set([so.r,so.g,so.b],e*3);r.setAttribute(`color`,new Xe(a,3)),(n?this.luces:this.trozos).push(r),this.triangulos+=i/3}pon(e,t,n,r=0,i=0,a=0){return io.set(i,r,a,`YXZ`),e.applyMatrix4(no.compose(oo.set(t[0],t[2],-t[1]),ro.setFromEuler(io),ao.set(n[0],n[2],n[1]))),e}caja(e,t,n,r=0,i=0,a=!1){let o=new It(1,1,1);return o.translate(0,.5,0),this.mete(this.pon(o,e,t,r,i),n,a),this}cil(e,t,n,r,i=t,a=8){let o=new Yt(i,t,1,a);return o.translate(0,.5,0),this.mete(this.pon(o,e,[1,1,n]),r),this}bola(e,t,n,r=8,i=!1){let a=typeof t==`number`?[t,t,t]:t;return this.mete(this.pon(new Mt(1,r,Math.max(4,r-2)),e,a),n,i),this}plano(e,t,n,r,i=0){return this.caja([e[0],e[1],e[2]+.004],[t,n,.012],r,i)}palo(e,t,n,r,i=5){let a=new q(e[0],e[2],-e[1]),o=new q(t[0],t[2],-t[1]),s=lo.subVectors(o,a).length(),c=new Yt(n/2,n/2,1,i);return c.translate(0,.5,0),c.applyMatrix4(no.compose(a,ro.setFromUnitVectors(co,lo.normalize()),ao.set(1,s,1))),this.mete(c,r),this}maceta(e,t=.14,n=Z.rojo,r=Z.hoja){if(this.cil(e,t*.72,t*1.5,Z.barro,t),this.bola([e[0],e[1],e[2]+t*2.5],[t*1.25,t*1.25,t*1.2],r,7),n!==null)for(let[r,i,a]of[[-.6,-.5,3.1],[.55,-.6,2.6],[.1,-.3,3.6],[.7,.4,3.2]])this.bola([e[0]+r*t,e[1]+i*t,e[2]+a*t],t*.33,n,5);return this}tomatera(e,t=1){this.cil(e,.17*t,.3*t,Z.barro,.22*t),this.palo([e[0],e[1],e[2]+.3*t],[e[0],e[1],e[2]+1.25*t],.025,Z.madera),this.bola([e[0],e[1],e[2]+.75*t],[.24*t,.24*t,.4*t],Z.hojaOscura,7);for(let[n,r,i,a]of[[-.17,-.14,.62,Z.rojo],[.16,-.16,.82,Z.rojo],[.02,-.22,1,Z.naranja],[.18,.1,.55,Z.rojo]])this.bola([e[0]+n*t,e[1]+r*t,e[2]+i*t],.055*t,a,5);return this}botijo(e,t=1){return this.bola([e[0],e[1],e[2]+.17*t],[.15*t,.15*t,.17*t],14263930,8),this.palo([e[0]-.08*t,e[1],e[2]+.3*t],[e[0]+.08*t,e[1],e[2]+.3*t],.035*t,13209442),this.cil([e[0]+.09*t,e[1],e[2]+.28*t],.03*t,.08*t,14263930,.02*t,5),this}gato(e,t=Z.negro,n=1,r=0){let i=Math.cos(r),a=Math.sin(r),o=(t,r,o)=>[e[0]+(t*i-r*a)*n,e[1]+(t*a+r*i)*n,e[2]+o*n];return this.bola(o(0,0,.13),[.11*n,.13*n,.14*n],t,7),this.bola(o(0,-.07,.31),.085*n,t,7),this.cil(o(-.05,-.07,.36),.03*n,.07*n,t,.003,4),this.cil(o(.05,-.07,.36),.03*n,.07*n,t,.003,4),this.palo(o(.05,.1,.03),o(.22,.02,.03),.04*n,t),this}gatoDormido(e,t=Z.naranja,n=1){return this.bola([e[0],e[1],e[2]+.07*n],[.17*n,.14*n,.08*n],t,8),this.bola([e[0]+.12*n,e[1]-.07*n,e[2]+.08*n],.065*n,t,6),this}cesta(e,t=.2,n=Z.cal,r=.24){return this.cil(e,t*.8,r,Z.mimbre,t),this.bola([e[0],e[1],e[2]+r],[t*.85,t*.85,t*.4],n,7),this}saco(e,t=1){return this.bola([e[0],e[1],e[2]+.26*t],[.2*t,.17*t,.28*t],Z.saco,7),this.cil([e[0],e[1],e[2]+.5*t],.05*t,.1*t,Z.saco,.08*t,6),this}garrafa(e,t=1,n=Z.vidrio){return this.cil(e,.15*t,.2*t,Z.mimbre,.16*t),this.bola([e[0],e[1],e[2]+.24*t],[.155*t,.155*t,.14*t],n,7),this.cil([e[0],e[1],e[2]+.34*t],.035*t,.13*t,n,.03*t,6),this}ristra(e,t=Z.rojo,n=6,r=1){this.palo(e,[e[0],e[1],e[2]-.09*n*r],.012,Z.madera,4);for(let i=0;i<n;i++)this.bola([e[0]+(i%2?.035:-.035)*r,e[1],e[2]-(.06+i*.085)*r],[.04*r,.04*r,.06*r],t,5);return this}arbol(e,t=1,n=Z.olivo,r=null){if(this.cil(e,.2*t,1.2*t,Z.tronco,.13*t,6),this.bola([e[0],e[1],e[2]+1.95*t],[1.3*t,1.15*t,.95*t],n,8),this.bola([e[0]+.55*t,e[1]-.3*t,e[2]+1.6*t],[.8*t,.75*t,.6*t],n,7),r!==null)for(let[n,i,a]of[[-.7,-.9,1.8],[.3,-1.05,2.2],[.95,-.85,1.6],[-.2,-1,1.4],[.75,-.6,2.3]])this.bola([e[0]+n*t,e[1]+i*t,e[2]+a*t],.1*t,r,5);return this}flores(e,t=Z.rojo,n=1){for(let[r,i,a]of[[-.12,0,.26],[0,.03,.33],[.12,-.02,.24],[.22,.04,.2]])this.palo([e[0]+r*n,e[1]+i*n,e[2]],[e[0]+r*1.5*n,e[1]+i*n,e[2]+a*n],.02,8364134,4),this.bola([e[0]+r*1.5*n,e[1]+i*n,e[2]+a*n],.05*n,t,5);return this}hierba(e,t=1,n=8364134){for(let[r,i]of[[-.1,.16],[0,.22],[.1,.14]])this.cil([e[0]+r*t*.5,e[1],e[2]],.025*t,i*t,n,.002,4);return this}lena(e,t=1.2,n=3,r=0){let i=Math.cos(r),a=Math.sin(r),o=.085;for(let r=0;r<n;r++){let n=Math.round(t/(o*2))-r;for(let t=0;t<n;t++){let s=(t-(n-1)/2)*o*2,c=e[2]+o+r*o*1.75,l=[e[0]+s*i+.25*a,e[1]+s*a-.25*i,c],u=[e[0]+s*i-.25*a,e[1]+s*a+.25*i,c];this.palo(l,u,o*2,(t+r)%3?10122064:11569762,6)}}return this}aperos(e,t=1){return this.palo([e[0],e[1]-.3*t,e[2]],[e[0],e[1],e[2]+1.5*t],.035,Z.madera),this.caja([e[0],e[1],e[2]+1.45*t],[.4*t,.04,.06],Z.hierro),this.palo([e[0]+.3*t,e[1]-.3*t,e[2]],[e[0]+.35*t,e[1],e[2]+1.35*t],.035,Z.madera),this.caja([e[0]+.35*t,e[1]-.02,e[2]+1.25*t],[.22*t,.05,.14*t],Z.hierro),this.palo([e[0]-.3*t,e[1]-.3*t,e[2]+.25*t],[e[0]-.28*t,e[1],e[2]+1.4*t],.035,Z.madera),this.cil([e[0]-.3*t,e[1]-.3*t,e[2]],.13*t,.28*t,Z.paja,.05*t,6),this}almiar(e,t=1){return this.cil(e,1.5*t,1.3*t,Z.paja,1.25*t,10),this.cil([e[0],e[1],e[2]+1.3*t],1.3*t,1.5*t,Z.pajaOscura,.12*t,10),this.palo([e[0],e[1],e[2]+2.6*t],[e[0],e[1],e[2]+3.3*t],.07,Z.madera),this}gavilla(e,t=1){return this.cil(e,.26*t,.45*t,Z.paja,.12*t,7),this.cil([e[0],e[1],e[2]+.45*t],.12*t,.45*t,Z.paja,.27*t,7),this.cil([e[0],e[1],e[2]+.4*t],.135*t,.07*t,Z.almagra,.135*t,7),this}aro(e,t,n,r,i=0){let a=new w(1,n/t,5,12);return a.translate(0,1,0),this.mete(this.pon(a,e,[t,t,t],i),r),this}silla(e,t=Z.madera,n=0){let r=Math.cos(n),i=Math.sin(n),a=(t,n,a)=>[e[0]+t*r+n*i,e[1]-t*i+n*r,e[2]+a];for(let[e,n]of[[-.17,-.17],[.17,-.17]])this.palo(a(e,n,0),a(e,n,.42),.03,t);for(let e of[-.17,.17])this.palo(a(e,.17,0),a(e,.17,.92),.03,t);return this.caja(a(0,0,.4),[.42,.42,.05],Z.mimbre,n),this.caja(a(0,.17,.62),[.36,.03,.07],t,n).caja(a(0,.17,.8),[.36,.03,.09],t,n),this}paloma(e,t=0,n=Z.gris){let r=Math.cos(t),i=Math.sin(t);return this.bola([e[0],e[1],e[2]+.09],[.1,.1,.085],n,6),this.bola([e[0]+.1*r,e[1]-.1*i,e[2]+.19],.05,n,5),this.bola([e[0]-.13*r,e[1]+.13*i,e[2]+.08],[.07,.07,.03],Z.cal,5),this}farolillo(e,t,n=1){return this.palo(e,[e[0],e[1],e[2]-.1*n],.012,Z.maderaOscura,4),this.bola([e[0],e[1],e[2]-.24*n],[.11*n,.11*n,.14*n],t,7,!0),this.cil([e[0],e[1],e[2]-.12*n],.05*n,.03*n,Z.maderaOscura,.05*n,6),this.cil([e[0],e[1],e[2]-.4*n],.05*n,.03*n,Z.maderaOscura,.05*n,6),this}escalera(e,t=1.7,n=.42){let r=.5;for(let i of[-n/2,n/2])this.palo([e[0]+i,e[1]-r,e[2]],[e[0]+i,e[1],e[2]+t],.035,Z.madera);for(let i=1;i<=5;i++){let a=i/6;this.palo([e[0]-n/2,e[1]-r*(1-a),e[2]+t*a],[e[0]+n/2,e[1]-r*(1-a),e[2]+t*a],.028,Z.madera,4)}return this}calabaza(e,t=1,n=Z.naranja){return this.bola([e[0],e[1],e[2]+.13*t],[.2*t,.2*t,.14*t],n,7),this.cil([e[0],e[1],e[2]+.25*t],.025*t,.07*t,Z.hojaOscura,.02*t,5),this}mariposa(e,t=Z.cal,n=0){return this.caja([e[0]-.03,e[1],e[2]],[.08,.06,.008],t,n,0,!0),this.caja([e[0]+.03,e[1],e[2]+.02],[.08,.06,.008],t,n+.5,.5,!0),this}trepadora(e,t,n,r,i=7,a=!1,o=Z.hoja){let s=i,c=()=>(s=s*16807%2147483647)/2147483647,l=(t,n,r)=>a?[e[0]-r,e[1]+t,e[2]+n]:[e[0]+t,e[1]-r,e[2]+n];this.palo(l(0,0,.05),l(t*.1,n*.45,.05),.04,Z.tronco),this.palo(l(t*.1,n*.45,.05),l(-t*.1,n*.75,.05),.03,Z.tronco);for(let e=0;e<16;e++){let i=n*(.3+c()*.68),s=(c()-.5)*t*(.45+.75*i/n),u=.2+c()*.13,d=a?[.09,u,u]:[u,.09,u];this.bola(l(s,i,.06),d,e%3?o:Z.hojaOscura,6);for(let e=0;e<3;e++)this.bola(l(s+(c()-.5)*u*1.5,i+(c()-.5)*u*1.5,.15),.04,r,5)}return this}bici(e,t=Z.anil){let[n,r,i]=e,a=.33;this.aro([n,r-.52,i],a,.025,Z.negro,Math.PI/2).aro([n,r+.52,i],a,.025,Z.negro,Math.PI/2);let o=[n,r-.52,i+a],s=[n,r+.52,i+a],c=[n,r-.02,i+a-.05],l=[n,r-.25,i+.8],u=[n,r+.38,i+.85];return this.palo(o,c,.025,t).palo(c,l,.025,t).palo(o,l,.025,t).palo(l,u,.025,t).palo(c,u,.025,t).palo(s,u,.025,t),this.caja([n,r-.27,i+.8],[.09,.22,.04],Z.maderaOscura),this.palo([n-.2,r+.38,i+.9],[n+.2,r+.38,i+.9],.02,Z.hierro),this}monta(e,t,n=!0){let r=new tn;r.name=t;let i=new st;if(this.trozos.length){let a=on(this.trozos,!1),o=new lt(a,e.material(i,a));o.name=`${t}_malla`,o.castShadow=n,o.receiveShadow=!0,r.add(o)}if(this.luces.length){let n=on(this.luces,!1);i.userData.propio=!0;let a=new lt(n,e.material(i,n));a.name=`${t}_luces`,r.add(a)}for(let e of[...this.trozos,...this.luces])e.dispose();return this.trozos.length=this.luces.length=0,e.escena.add(r),r}},fo=Sn({adornosCasa:()=>_o,adornosEra:()=>So,adornosFueraPorton:()=>Co,adornosHuerto:()=>xo,adornosPatio:()=>bo,adornosTejado:()=>mo,solDePersiana:()=>vo});function po(e,t){let[n,r,i]=t;for(let t=0;t<6;t++)e.caja([n,r+t*.2,i+.3],[.62,.2,.04],t%2?Z.cal:Z.anil);for(let t=0;t<3;t++)e.caja([n,r+1.22+t*.13,i+.34+t*.17],[.62,.22,.04],t%2?Z.anil:Z.cal,0,-.9);for(let[t,a]of[[-.28,0],[.28,0],[-.28,1.05],[.28,1.05]])e.palo([n+t,r+a,i],[n+t,r+a,i+.3],.045,Z.madera);for(let t of[-.3,.3])e.palo([n+t,r+1.15,i+.3],[n+t,r+1.6,i+.85],.04,Z.madera)}function mo(e){let t=new uo;t.plano([-5.1,-1.75,5.2],1.1,2,Z.almagra),t.plano([-5.1,-2.45,5.206],1.1,.12,Z.saco).plano([-5.1,-1.05,5.206],1.1,.12,Z.saco),po(t,[-5.1,-2.55,5.2]),t.botijo([-4.35,-2.5,5.2]),t.tomatera([-6.45,3.45,5.2]).tomatera([-3.6,3.45,5.2],.9),t.gato([-3.7,-2.87,5.7],Z.negro,1.1),t.plano([3.4,3.15,3.6],1.3,.85,Z.saco);for(let e=0;e<15;e++)t.bola([2.9+e%5*.25,2.88+Math.floor(e/5)*.27,3.645],[.07,.07,.045],e%4==3?Z.amarillo:Z.rojo,5);t.tomatera([2.45,3.45,3.6]).tomatera([5.45,-2.45,3.6],.9);for(let[e,n]of[[-.82,Z.rojo],[-.7,Z.rojo],[-.58,Z.amarillo]])t.caja([e,.75,5.85],[.075,.02,.3],n);t.cesta([1.5,1.05,4.4],.24,Z.cal,.26);for(let[e,n,r]of[[3.2,-2.68,3.6],[5.68,.9,3.6],[-1.7,-2.7,3],[.9,-2.7,3],[-6.7,1.4,5.2],[-5.2,3.7,5.2],[4.4,3.7,3.6]])t.hierba([e,n,r],1.1);let n=11,r=()=>(n=n*16807%2147483647)/2147483647;for(let e=0;e<16;e++){let n=e%2?1:-1;t.bola([n*(13+r()*14),-12+r()*20,.5+r()*1.3],.055,15331994,4,!0)}return t.monta(e,`adornos_tejado`)}function ho(e,t){let[n,r,i]=t;e.cil(t,.2,.04,Z.maderaOscura,.16).palo(t,[n,r,i+1.8],.05,Z.maderaOscura);for(let[t,a]of[[-.2,0],[.2,0],[0,-.2]])e.palo([n,r,i+1.62],[n+t,r+a,i+1.76],.03,Z.maderaOscura,4);e.bola([n-.22,r,i+1.8],[.15,.15,.05],Z.negro,7),e.cil([n+.22,r,i+1.78],.24,.025,Z.paja,.24).bola([n+.22,r,i+1.84],[.12,.12,.09],Z.paja,7),e.caja([n,r-.2,i+1],[.3,.09,.6],Z.madera)}function go(e,t,n=1){let[r,i,a]=t;e.cil(t,.17*n,.32*n,Z.barro,.23*n);for(let[t,o,s,c]of[[0,0,.62,0],[-.2,.02,.5,.5],[.2,-.03,.52,-.5],[.05,-.2,.45,.25],[-.08,.18,.55,-.2]])e.bola([r+t*n,i+o*n,a+(.3+s*.55)*n],[.085*n+Math.abs(c)*.05,.05*n,s*.6*n],Z.hojaOscura,6)}function _o(e){let t=new uo;ho(t,[-8.4,-3.9,0]),t.cil([8.45,-3.95,0],.13,.48,Z.anil,.15),t.palo([8.42,-3.97,.1],[8.3,-4.05,.95],.035,Z.negro).palo([8.48,-3.93,.1],[8.58,-3.85,.9],.035,Z.almagra);for(let[e,n]of[[2.75,Z.maderaOscura],[2.92,Z.maderaOscura],[3.2,Z.rojo],[3.35,Z.rojo]])t.bola([e,-3.27,.05],[.06,.13,.05],n,6);t.cesta([-7.75,-2.5,0],.3,Z.cal,.42).gatoDormido([-7.75,-2.5,.5],Z.naranja,1.2),go(t,[-3.95,-2.6,0]),t.cil([3.1,-2.65,0],.17,.04,Z.hierro,.14).palo([3.1,-2.65,0],[3.1,-2.65,1.45],.04,Z.hierro).cil([3.1,-2.65,1.4],.24,.3,15783834,.15),t.cil([-3.15,1.1,0],.15,.2,Z.mimbre,.19).bola([-3.2,1.05,.24],.09,Z.rojo,6).bola([-3.08,1.14,.25],.09,Z.anil,6).bola([-3.17,1.2,.23],.08,Z.amarillo,6),go(t,[-3.05,-2.65,0],.9),t.garrafa([3.95,-2.6,0]).garrafa([4.35,-2.7,0],.85,13209402).saco([3.95,-2.1,0]),t.ristra([4.3,5.2,2.45],15854296,6).ristra([6.05,5.2,2.45],Z.rojo,6).ristra([6.2,5.2,2.4],Z.rojo,5),t.caja([3.95,5.2,2.72],[.9,.04,.04],Z.maderaOscura);for(let[e,n,r]of[[3.68,.15,Z.almagra],[3.98,.12,14262362],[4.22,.1,Z.hierro]])t.bola([e,5.19,2.6-n],[n,.03,n],r,8).palo([e,5.19,2.72],[e,5.19,2.6],.025,Z.hierro,4);return t.monta(e,`adornos_casa`)}function vo(e,t){let n=[];for(let e of t){let t=e.tiras??5,r=(e.alto??0)+.014,i=(e.y1-e.y0)/t;for(let a=0;a<t;a++){let o=e.y0+i*a,s=o+i*.62,c=e.tuerce*(a/t),l=e.tuerce*((a+.62)/t),u=[e.x0+c,r,-o],d=[e.x1+c,r,-o],f=[e.x1+l,r,-s],p=[e.x0+l,r,-s],m=s>o?[u,d,f,u,f,p]:[u,f,d,u,p,f];for(let e of m)n.push(...e)}}let r=new yt;r.setAttribute(`position`,new Ce(n,3));let i=new lt(r,new st({color:16767392,transparent:!0,opacity:.15,depthWrite:!1,side:2,polygonOffset:!0,polygonOffsetFactor:-2,polygonOffsetUnits:-2}));return i.name=`sol_de_persiana`,i.renderOrder=1,e.escena.add(i),i}function yo(e,t,n,r,i=Z.olivo,a=null){let o=r,s=()=>(o=o*16807%2147483647)/2147483647;for(let r of t)e.arbol([r+s()*.8-.4,n+s()*1-.5,0],.72+s()*.2,i,a)}function bo(e){let t=new uo;yo(t,[-13.5,-8.6,-3.8,1.4,6.2,11.2],-12.6,3),t.arbol([-14.2,-5.2,0],.85).arbol([-15,5.5,0],.9).arbol([11.6,-4.2,0],.85).arbol([12.6,6.4,0],.9);for(let[e,n]of[[-9.2,-6],[-5,-6.4],[2.4,-6.1],[6.8,-6.5],[-1.6,-7.6]])t.bola([e,n,.18],[.55,.45,.32],Z.olivo,7);for(let[e,n]of[[-7.5,Z.rojo],[-3.2,Z.amarillo],[.6,Z.rojo],[5.4,Z.rosa]])t.flores([e,-5.25,0],n,1.2);for(let[e,n]of[[-5.6,Z.amarillo],[-1.4,Z.rojo],[2.9,Z.amarillo]])t.flores([e,-4.2,0],n);t.lena([-9.5,-2.6,0],1.5,3,Math.PI/2),t.gato([3.6,-4.72,.62],Z.negro,1.05),t.trepadora([-5.6,4.52,0],1.3,2.7,Z.rosa,11);for(let[e,n]of[[-3,1.95],[-2.62,2.15],[-2.24,1.95]])t.bola([e,4.5,n-.15],[.15,.03,.15],Z.cal,8).bola([e,4.47,n-.08],[.08,.02,.08],Z.anil,6);t.caja([2.38,4.42,2],[.04,.2,.03],Z.hierro).caja([2.38,4.34,1.78],[.13,.13,.2],Z.amarillo,0,0,!0).caja([2.38,4.34,1.98],[.17,.17,.03],Z.hierro),t.aperos([-9.72,-1.35,0],.95),t.bici([-9.52,-.1,0]);let n=new uo().arbol([-8.95,-4.1,0],.66,11124108,Z.cal).monta(e,`almendro_patio`);t.caja([-7.05,-4.36,0],[1.15,.46,.36],Z.piedra).caja([-7.05,-4.36,.33],[.97,.3,.04],8366281),t.paloma([-8.45,3.5,1.27],.6).paloma([-9.05,3.75,1.27],-2.2,Z.cal);for(let[e,n]of[[-9.55,-4.4],[-9.6,.85],[6.8,-1.2],[6.85,3.4],[6.75,-4.3]])t.hierba([e,n,0]);let r=t.monta(e,`adornos_patio`);return r.add(n),r}function xo(e){let t=new uo;yo(t,[-12,-7.4,-2.6,2.2,7,11.8],-12.6,9,Z.hojaOscura,Z.naranja),t.arbol([-13,-4.5,0],.85,Z.hojaOscura,Z.amarillo).arbol([12.6,-5,0],.85,Z.hojaOscura,Z.amarillo);for(let[e,n]of[[-7,-6.1],[-2.8,-6.5],[1,-6],[5,-6.6]])t.bola([e,n,.18],[.55,.45,.32],Z.olivo,7);for(let[e,n]of[[-5.5,Z.amarillo],[-1.5,Z.rojo],[2.6,Z.rosa],[5.6,Z.amarillo]])t.flores([e,-5.35,0],n,1.2);for(let[e,n]of[[-3.4,Z.rojo],[.8,Z.amarillo],[4.2,Z.rojo]])t.flores([e,-4.25,0],n);t.trepadora([-3.05,6.27,1.2],1.1,2.3,Z.cal,23),t.ristra([-.7,6.24,2.75],Z.rojo,6).ristra([-.35,6.24,2.8],Z.rojo,7).ristra([0,6.24,2.75],Z.amarillo,6),t.caja([-7.85,-.2,0],[.55,.95,.12],Z.madera);for(let e=0;e<8;e++)t.bola([-7.98+e%2*.26,-.55+Math.floor(e/2)*.23,.12],.06,9421930,5);return t.maceta([-7.95,1,0],.15,Z.rojo).maceta([-7.65,1.3,0],.12,Z.amarillo),t.botijo([-7.95,-1.25,0],1.1),t.calabaza([1.9,-4.3,0],1.1).calabaza([2.35,-4.38,0],.8).calabaza([-6,-4.35,0],.9,14262844),t.cesta([5.35,-4.3,0],.22,Z.rojo),t.escalera([4.05,5.72,0],1.55),t.cesta([3.6,5.35,0],.19,7031418),t.mariposa([-.6,-.9,.62],Z.cal,.4).mariposa([-1.4,.3,.8],Z.amarillo,-.7).mariposa([.1,.9,.7],Z.cal,1.2),t.trepadora([7.72,-1.3,0],1.5,1.75,Z.amarillo,31,!0,Z.hojaOscura),t.monta(e,`adornos_huerto`)}function So(e){let t=new uo;t.almiar([7.5,-10.5,0],.9);for(let[e,n]of[[-7.5,-7.2],[-6.7,-7.6],[-2.2,-8.4],[1.2,-7],[1.9,-7.5],[11.5,-6.6]])t.gavilla([e,n,0],1.1);let n=21,r=()=>(n=n*16807%2147483647)/2147483647;for(let e=0;e<5;e++)for(let n=0;n<9;n++)r()>.25&&t.plano([-13+n*3.1+r()*1.2,-6.4-e*2.1,0],1.5+r(),.14,14263400);t.arbol([-13.5,-9.5,0],.85).arbol([13.6,-6,0],.9),t.caja([1.15,5.05,0],[1.9,.36,.36],Z.piedra),t.maceta([.45,5.05,.36],.15,Z.rojo).maceta([1.15,5.05,.36],.17,Z.amarillo).maceta([1.85,5.05,.36],.15,Z.rojo),t.aperos([-2.75,5.22,0],.95);let i=[[-6.6,1.35,2.75],[-4.2,1.9,2.42],[-1.8,2.45,2.28],[.6,3,2.24],[3.1,3.55,2.02]];for(let e=0;e<i.length-1;e++)t.palo(i[e],i[e+1],.012,Z.maderaOscura,4);let a=[Z.rojo,Z.amarillo,7319178,Z.rosa,Z.naranja,7312841,Z.rojo,Z.amarillo];for(let e=0;e<8;e++){let n=(e+.5)/8*(i.length-1),r=Math.min(i.length-2,Math.floor(n)),o=n-r,s=i[r],c=i[r+1];t.farolillo([s[0]+(c[0]-s[0])*o,s[1]+(c[1]-s[1])*o,s[2]+(c[2]-s[2])*o],a[e])}return t.silla([-1.3,-3.55,0],Z.madera,Math.PI+.25).silla([1.95,-3.55,0],7319178,Math.PI-.3).silla([6.2,-3.5,0],Z.anil,Math.PI+.5),t.bola([2.75,-3.6,.16],.16,Z.rojo,8).bola([2.75,-3.6,.27],[.11,.11,.06],Z.cal,6),t.lena([-8.45,.35,0],1.1,3,Math.PI/2),t.saco([-8.3,-.45,0]).saco([-7.95,-.6,0],.85),t.botijo([6.9,5,0],1.1),t.monta(e,`adornos_era`)}function Co(e,t,n,r){let i=new uo,a={x:t.x,z:t.z,ancho:t.ancho??1,alto:t.alto??1.3},o={x:n.x,z:n.z,ancho:n.ancho??1,alto:n.alto??1.3},s=r.x+(r.ancho??.25)/2,c=Math.max(a.x+a.ancho/2,s+1),l=(s+c)/2,u=c-s;i.caja([a.x,-a.z,0],[a.ancho,.24,a.alto],Z.cal),i.caja([a.x,-a.z+.005,0],[a.ancho+.01,.25,.22],Z.almagra),i.caja([a.x,-a.z,a.alto],[a.ancho+.08,.36,.07],Z.teja);let d=Math.max(3,Math.round(o.ancho/.45)+1);for(let e=0;e<d;e++){let t=o.x-o.ancho/2+.06+e/(d-1)*(o.ancho-.12);i.caja([t,-o.z,0],[.07,.07,o.alto-e%2*.12],Z.madera,e*.37%.2-.1)}let f=-a.z,p=-o.z,m=Math.max(3,Math.round(Math.abs(p-f)/.45)+1);for(let e=1;e<m-1;e++)i.caja([c-.05,f+e/(m-1)*(p-f),0],[.07,.07,o.alto-e%2*.12],Z.madera);for(let e of[.42,.95])i.palo([c-.05,f,e],[c-.05,p,e+.02],.03,Z.maderaOscura);for(let e of[.42,.95])i.palo([o.x-o.ancho/2,-o.z,e],[o.x+o.ancho/2,-o.z,e+.03],.03,Z.maderaOscura);return i.plano([l+.3,-r.z,.012],u+.6,Math.abs(o.z-a.z)-.3,14862236),i.plano([l+.4,-r.z,.016],u+.4,.55,14071942),i.bola([c-.35,-a.z-.32,.08],[.2,.16,.12],Z.piedra,7),i.hierba([s+.35,-a.z-.2,0],.9).hierba([c-.7,-a.z-.18,0],.8).flores([l,-a.z-.2,0],Z.amarillo,.7),i.monta(e,`adornos_fuera_porton`)}var wo={opacidad:.3,rapidez:4},To=class{malla;material;opacidad=1;constructor(e,t,n){let r=null;e.updateMatrixWorld(!0),e.traverse(e=>{let i=e;if(r||!i.isMesh||!i.geometry.index||i.userData.trozoClaro)return;let a=i.geometry,o=a.attributes.position,s=a.index,c=new q,l=[],u=[];for(let e=0;e<s.count;e+=3){let n=s.getX(e),r=s.getX(e+1),a=s.getX(e+2);c.set(0,0,0);for(let e of[n,r,a])c.x+=o.getX(e)/3,c.y+=o.getY(e)/3,c.z+=o.getZ(e)/3;c.applyMatrix4(i.matrixWorld),(t.containsPoint(c)?l:u).push(n,r,a)}if(!l.length)return;a.setIndex(u);let d=new yt;for(let[e,t]of Object.entries(a.attributes))d.setAttribute(e,t);d.setIndex(l);let f=new Ot;for(let e of l)f.expandByPoint(c.fromBufferAttribute(o,e));d.boundingBox=f,d.boundingSphere=f.getBoundingSphere(new V);let p=(Array.isArray(i.material)?i.material[0]:i.material).clone();r=new lt(d,p),r.name=n,r.userData.trozoClaro=!0,r.castShadow=i.castShadow,r.receiveShadow=i.receiveShadow,i.add(r)}),this.malla=r,this.material=r?.material??null}paso(e,t){let n=this.material;if(!n)return;let r=e?wo.opacidad:1;this.opacidad=r<this.opacidad?Math.max(r,this.opacidad-wo.rapidez*t):Math.min(r,this.opacidad+wo.rapidez*t);let i=this.opacidad<.999;i!==n.transparent&&(n.transparent=i,n.depthWrite=!i,n.needsUpdate=!0),n.opacity=this.opacidad}},Eo=.25,Do=new Ot,Oo=new W,ko=new q,Ao=new q,jo=new q,Mo=class{piezas;materiales=[];opacidad=1;constructor(e){this.piezas=e;for(let t of e)t.traverse(e=>{let t=e;if(!t.isMesh||(Array.isArray(t.material)?t.material:[t.material]).some(e=>e.transparent))return;let n=(Array.isArray(t.material)?t.material:[t.material]).map(e=>e.clone());t.material=Array.isArray(t.material)?n:n[0],this.materiales.push(...n)})}tapa(e,t){e.getWorldPosition(ko);for(let e of this.piezas)if(e.visible){Do.setFromObject(e).expandByScalar(Eo);for(let e of t){let t=Ao.subVectors(e,ko).length();if(Oo.set(ko,Ao.normalize()),Oo.intersectBox(Do,jo)&&jo.distanceTo(ko)<t)return!0}}return!1}paso(e,t){let n=e?wo.opacidad:1;this.opacidad=n<this.opacidad?Math.max(n,this.opacidad-wo.rapidez*t):Math.min(n,this.opacidad+wo.rapidez*t);let r=this.opacidad<.999;for(let e of this.materiales)r!==e.transparent&&(e.transparent=r,e.depthWrite=!r,e.needsUpdate=!0),e.opacity=this.opacidad}};function No(e,t,n,r,i,a){let o=Math.sin(r)*i,s=Math.cos(r)*i,c=0;for(let r of[1,0,-1])for(let i of[.35,.8])(a[c]??=new q).set(e+o*r,t+i,n+s*r),c++;return a.length=c,a}function Po(e){let t=new Map,n=new Map,r=e.clone();return Fo(e,r,function(e,r){t.set(r,e),n.set(e,r)}),r.traverse(function(e){if(!e.isSkinnedMesh)return;let r=e,i=t.get(e),a=i.skeleton.bones;r.skeleton=i.skeleton.clone(),r.bindMatrix.copy(i.bindMatrix),r.skeleton.bones=a.map(function(e){return n.get(e)}),r.bind(r.skeleton,r.bindMatrix)}),r}function Fo(e,t,n){n(e,t);for(let r=0;r<e.children.length;r++)Fo(e.children[r],t.children[r],n)}var Io=class extends xt{constructor(e){super(e),this.dracoLoader=null,this.ktx2Loader=null,this.meshoptDecoder=null,this.pluginCallbacks=[],this.register(function(e){return new Ho(e)}),this.register(function(e){return new Uo(e)}),this.register(function(e){return new Wo(e)}),this.register(function(e){return new $o(e)}),this.register(function(e){return new es(e)}),this.register(function(e){return new ts(e)}),this.register(function(e){return new Ko(e)}),this.register(function(e){return new qo(e)}),this.register(function(e){return new Jo(e)}),this.register(function(e){return new Yo(e)}),this.register(function(e){return new Vo(e)}),this.register(function(e){return new Xo(e)}),this.register(function(e){return new Go(e)}),this.register(function(e){return new Qo(e)}),this.register(function(e){return new Zo(e)}),this.register(function(e){return new zo(e)}),this.register(function(e){return new ns(e,Q.EXT_MESHOPT_COMPRESSION)}),this.register(function(e){return new ns(e,Q.KHR_MESHOPT_COMPRESSION)}),this.register(function(e){return new rs(e)})}load(e,t,n,r){let i=this,a;if(this.resourcePath!==``)a=this.resourcePath;else if(this.path!==``){let t=Vt.extractUrlBase(e);a=Vt.resolveURL(t,this.path)}else a=Vt.extractUrlBase(e);this.manager.itemStart(e);let o=function(t){r?r(t):console.error(t),i.manager.itemError(e),i.manager.itemEnd(e)},s=new _e(this.manager);s.setPriority(this.priority),s.setCache(this.cache),s.setPath(this.path),s.setResponseType(`arraybuffer`),s.setRequestHeader(this.requestHeader),s.setWithCredentials(this.withCredentials),s.load(e,function(n){try{i.parse(n,a,function(n){t(n),i.manager.itemEnd(e)},o)}catch(e){o(e)}},n,o)}setDRACOLoader(e){return this.dracoLoader=e,this}setKTX2Loader(e){return this.ktx2Loader=e,this}setMeshoptDecoder(e){return this.meshoptDecoder=e,this}register(e){return this.pluginCallbacks.indexOf(e)===-1&&this.pluginCallbacks.push(e),this}unregister(e){return this.pluginCallbacks.indexOf(e)!==-1&&this.pluginCallbacks.splice(this.pluginCallbacks.indexOf(e),1),this}parse(e,t,n,r){let i,a={},o={},s=new TextDecoder;if(typeof e==`string`)i=JSON.parse(e);else if(e instanceof ArrayBuffer){if(s.decode(new Uint8Array(e,0,4))===is){try{a[Q.KHR_BINARY_GLTF]=new ss(e)}catch(e){r&&r(e);return}i=JSON.parse(a[Q.KHR_BINARY_GLTF].content)}else i=JSON.parse(s.decode(e))}else i=e;if(i.asset===void 0||i.asset.version[0]<2){r&&r(Error(`THREE.GLTFLoader: Unsupported asset. glTF versions >=2.0 are supported.`));return}let c=new Ns(i,{path:t||this.resourcePath||``,crossOrigin:this.crossOrigin,priority:this.priority,cache:this.cache,withCredentials:this.withCredentials,requestHeader:this.requestHeader,manager:this.manager,ktx2Loader:this.ktx2Loader,meshoptDecoder:this.meshoptDecoder});c.fileLoader.setRequestHeader(this.requestHeader);for(let e=0;e<this.pluginCallbacks.length;e++){let t=this.pluginCallbacks[e](c);t.name||console.error(`THREE.GLTFLoader: Invalid plugin found: missing name`),o[t.name]=t,a[t.name]=!0}if(i.extensionsUsed)for(let e=0;e<i.extensionsUsed.length;++e){let t=i.extensionsUsed[e],n=i.extensionsRequired||[];switch(t){case Q.KHR_MATERIALS_UNLIT:a[t]=new Bo;break;case Q.KHR_DRACO_MESH_COMPRESSION:a[t]=new cs(i,this.dracoLoader);break;case Q.KHR_TEXTURE_TRANSFORM:a[t]=new ls;break;case Q.KHR_MESH_QUANTIZATION:a[t]=new us;break;default:n.indexOf(t)>=0&&o[t]===void 0&&console.warn(`THREE.GLTFLoader: Unknown extension "`+t+`".`)}}c.setExtensions(a),c.setPlugins(o),c.parse(n,r)}parseAsync(e,t){let n=this;return new Promise(function(r,i){n.parse(e,t,r,i)})}};function Lo(){let e={};return{get:function(t){return e[t]},add:function(t,n){e[t]=n},remove:function(t){delete e[t]},removeAll:function(){e={}}}}function Ro(e,t,n){let r=e.json.materials[t];return r.extensions&&r.extensions[n]?r.extensions[n]:null}var Q={KHR_BINARY_GLTF:`KHR_binary_glTF`,KHR_DRACO_MESH_COMPRESSION:`KHR_draco_mesh_compression`,KHR_LIGHTS_PUNCTUAL:`KHR_lights_punctual`,KHR_MATERIALS_CLEARCOAT:`KHR_materials_clearcoat`,KHR_MATERIALS_DIFFUSE_ROUGHNESS:`KHR_materials_diffuse_roughness`,KHR_MATERIALS_DISPERSION:`KHR_materials_dispersion`,KHR_MATERIALS_IOR:`KHR_materials_ior`,KHR_MATERIALS_SHEEN:`KHR_materials_sheen`,KHR_MATERIALS_SPECULAR:`KHR_materials_specular`,KHR_MATERIALS_TRANSMISSION:`KHR_materials_transmission`,KHR_MATERIALS_IRIDESCENCE:`KHR_materials_iridescence`,KHR_MATERIALS_ANISOTROPY:`KHR_materials_anisotropy`,KHR_MATERIALS_UNLIT:`KHR_materials_unlit`,KHR_MATERIALS_VOLUME:`KHR_materials_volume`,KHR_TEXTURE_BASISU:`KHR_texture_basisu`,KHR_TEXTURE_TRANSFORM:`KHR_texture_transform`,KHR_MESH_QUANTIZATION:`KHR_mesh_quantization`,KHR_MATERIALS_EMISSIVE_STRENGTH:`KHR_materials_emissive_strength`,EXT_MATERIALS_BUMP:`EXT_materials_bump`,EXT_TEXTURE_WEBP:`EXT_texture_webp`,EXT_TEXTURE_AVIF:`EXT_texture_avif`,EXT_MESHOPT_COMPRESSION:`EXT_meshopt_compression`,KHR_MESHOPT_COMPRESSION:`KHR_meshopt_compression`,EXT_MESH_GPU_INSTANCING:`EXT_mesh_gpu_instancing`},zo=class{constructor(e){this.parser=e,this.name=Q.KHR_LIGHTS_PUNCTUAL,this.cache={refs:{},uses:{}}}_markDefs(){let e=this.parser,t=this.parser.json.nodes||[];for(let n=0,r=t.length;n<r;n++){let r=t[n];r.extensions&&r.extensions[this.name]&&r.extensions[this.name].light!==void 0&&e._addNodeRef(this.cache,r.extensions[this.name].light)}}_loadLight(e){let t=this.parser,n=`light:`+e,r=t.cache.get(n);if(r)return r;let i=t.json,a=((i.extensions&&i.extensions[this.name]||{}).lights||[])[e],o,s=new K(16777215);a.color!==void 0&&s.setRGB(a.color[0],a.color[1],a.color[2],Lt);let c=a.range===void 0?0:a.range;switch(a.type){case`directional`:o=new ye(s),o.target.position.set(0,0,-1),o.add(o.target);break;case`point`:o=new we(s),o.distance=c;break;case`spot`:o=new le(s),o.distance=c,a.spot=a.spot||{},a.spot.innerConeAngle=a.spot.innerConeAngle===void 0?0:a.spot.innerConeAngle,a.spot.outerConeAngle=a.spot.outerConeAngle===void 0?Math.PI/4:a.spot.outerConeAngle,o.angle=a.spot.outerConeAngle,o.penumbra=1-a.spot.innerConeAngle/a.spot.outerConeAngle,o.target.position.set(0,0,-1),o.add(o.target);break;default:throw Error(`THREE.GLTFLoader: Unexpected light type: `+a.type)}return o.position.set(0,0,0),Ts(o,a),a.intensity!==void 0&&(o.intensity=a.intensity),o.name=t.createUniqueName(a.name||`light_`+e),r=Promise.resolve(o),t.cache.add(n,r),r}getDependency(e,t){if(e===`light`)return this._loadLight(t)}createNodeAttachment(e){let t=this,n=this.parser,r=n.json.nodes[e],i=(r.extensions&&r.extensions[this.name]||{}).light;return i===void 0?null:this._loadLight(i).then(function(e){return n._getNodeRef(t.cache,i,e)})}},Bo=class{constructor(){this.name=Q.KHR_MATERIALS_UNLIT}getMaterialType(){return st}extendParams(e,t,n){let r=[];e.color=new K(1,1,1),e.opacity=1;let i=t.pbrMetallicRoughness;if(i){if(Array.isArray(i.baseColorFactor)){let t=i.baseColorFactor;e.color.setRGB(t[0],t[1],t[2],Lt),e.opacity=t[3]}i.baseColorTexture!==void 0&&r.push(n.assignTexture(e,`map`,i.baseColorTexture,fe))}return Promise.all(r)}},Vo=class{constructor(e){this.parser=e,this.name=Q.KHR_MATERIALS_EMISSIVE_STRENGTH}extendMaterialParams(e,t){let n=Ro(this.parser,e,this.name);return n===null||n.emissiveStrength!==void 0&&(t.emissiveIntensity=n.emissiveStrength),Promise.resolve()}},Ho=class{constructor(e){this.parser=e,this.name=Q.KHR_MATERIALS_CLEARCOAT}getMaterialType(e){return Ro(this.parser,e,this.name)===null?null:Ye}extendMaterialParams(e,t){let n=Ro(this.parser,e,this.name);if(n===null)return Promise.resolve();let r=[];if(n.clearcoatFactor!==void 0&&(t.clearcoat=n.clearcoatFactor),n.clearcoatTexture!==void 0&&r.push(this.parser.assignTexture(t,`clearcoatMap`,n.clearcoatTexture)),n.clearcoatRoughnessFactor!==void 0&&(t.clearcoatRoughness=n.clearcoatRoughnessFactor),n.clearcoatRoughnessTexture!==void 0&&r.push(this.parser.assignTexture(t,`clearcoatRoughnessMap`,n.clearcoatRoughnessTexture)),n.clearcoatNormalTexture!==void 0&&(r.push(this.parser.assignTexture(t,`clearcoatNormalMap`,n.clearcoatNormalTexture)),n.clearcoatNormalTexture.scale!==void 0)){let e=n.clearcoatNormalTexture.scale;t.clearcoatNormalScale=new rt(e,e)}return Promise.all(r)}},Uo=class{constructor(e){this.parser=e,this.name=Q.KHR_MATERIALS_DIFFUSE_ROUGHNESS}getMaterialType(e){return Ro(this.parser,e,this.name)===null?null:Ye}extendMaterialParams(e,t){let n=Ro(this.parser,e,this.name);if(n===null)return Promise.resolve();let r=[];return t.diffuseRoughness=n.diffuseRoughnessFactor===void 0?0:n.diffuseRoughnessFactor,n.diffuseRoughnessTexture!==void 0&&r.push(this.parser.assignTexture(t,`diffuseRoughnessMap`,n.diffuseRoughnessTexture)),Promise.all(r)}},Wo=class{constructor(e){this.parser=e,this.name=Q.KHR_MATERIALS_DISPERSION}getMaterialType(e){return Ro(this.parser,e,this.name)===null?null:Ye}extendMaterialParams(e,t){let n=Ro(this.parser,e,this.name);return n===null||(t.dispersion=n.dispersion===void 0?0:n.dispersion),Promise.resolve()}},Go=class{constructor(e){this.parser=e,this.name=Q.KHR_MATERIALS_IRIDESCENCE}getMaterialType(e){return Ro(this.parser,e,this.name)===null?null:Ye}extendMaterialParams(e,t){let n=Ro(this.parser,e,this.name);if(n===null)return Promise.resolve();let r=[];return n.iridescenceFactor!==void 0&&(t.iridescence=n.iridescenceFactor),n.iridescenceTexture!==void 0&&r.push(this.parser.assignTexture(t,`iridescenceMap`,n.iridescenceTexture)),n.iridescenceIor!==void 0&&(t.iridescenceIOR=n.iridescenceIor),n.iridescenceThicknessMinimum!==void 0&&(t.iridescenceThicknessMinimum=n.iridescenceThicknessMinimum),n.iridescenceThicknessMaximum!==void 0&&(t.iridescenceThicknessMaximum=n.iridescenceThicknessMaximum),n.iridescenceThicknessTexture!==void 0&&r.push(this.parser.assignTexture(t,`iridescenceThicknessMap`,n.iridescenceThicknessTexture)),Promise.all(r)}},Ko=class{constructor(e){this.parser=e,this.name=Q.KHR_MATERIALS_SHEEN}getMaterialType(e){return Ro(this.parser,e,this.name)===null?null:Ye}extendMaterialParams(e,t){let n=Ro(this.parser,e,this.name);if(n===null)return Promise.resolve();let r=[];if(t.sheenColor=new K(0,0,0),t.sheenRoughness=0,t.sheen=1,n.sheenColorFactor!==void 0){let e=n.sheenColorFactor;t.sheenColor.setRGB(e[0],e[1],e[2],Lt)}return n.sheenRoughnessFactor!==void 0&&(t.sheenRoughness=n.sheenRoughnessFactor),n.sheenColorTexture!==void 0&&r.push(this.parser.assignTexture(t,`sheenColorMap`,n.sheenColorTexture,fe)),n.sheenRoughnessTexture!==void 0&&r.push(this.parser.assignTexture(t,`sheenRoughnessMap`,n.sheenRoughnessTexture)),Promise.all(r)}},qo=class{constructor(e){this.parser=e,this.name=Q.KHR_MATERIALS_TRANSMISSION}getMaterialType(e){return Ro(this.parser,e,this.name)===null?null:Ye}extendMaterialParams(e,t){let n=Ro(this.parser,e,this.name);if(n===null)return Promise.resolve();let r=[];return n.transmissionFactor!==void 0&&(t.transmission=n.transmissionFactor),n.transmissionTexture!==void 0&&r.push(this.parser.assignTexture(t,`transmissionMap`,n.transmissionTexture)),Promise.all(r)}},Jo=class{constructor(e){this.parser=e,this.name=Q.KHR_MATERIALS_VOLUME}getMaterialType(e){return Ro(this.parser,e,this.name)===null?null:Ye}extendMaterialParams(e,t){let n=Ro(this.parser,e,this.name);if(n===null)return Promise.resolve();let r=[];t.thickness=n.thicknessFactor===void 0?0:n.thicknessFactor,n.thicknessTexture!==void 0&&r.push(this.parser.assignTexture(t,`thicknessMap`,n.thicknessTexture)),t.attenuationDistance=n.attenuationDistance||1/0;let i=n.attenuationColor||[1,1,1];return t.attenuationColor=new K().setRGB(i[0],i[1],i[2],Lt),Promise.all(r)}},Yo=class{constructor(e){this.parser=e,this.name=Q.KHR_MATERIALS_IOR}getMaterialType(e){return Ro(this.parser,e,this.name)===null?null:Ye}extendMaterialParams(e,t){let n=Ro(this.parser,e,this.name);return n===null||(t.ior=n.ior===void 0?1.5:n.ior,t.ior===0&&(t.ior=1e3)),Promise.resolve()}},Xo=class{constructor(e){this.parser=e,this.name=Q.KHR_MATERIALS_SPECULAR}getMaterialType(e){return Ro(this.parser,e,this.name)===null?null:Ye}extendMaterialParams(e,t){let n=Ro(this.parser,e,this.name);if(n===null)return Promise.resolve();let r=[];t.specularIntensity=n.specularFactor===void 0?1:n.specularFactor,n.specularTexture!==void 0&&r.push(this.parser.assignTexture(t,`specularIntensityMap`,n.specularTexture));let i=n.specularColorFactor||[1,1,1];return t.specularColor=new K().setRGB(i[0],i[1],i[2],Lt),n.specularColorTexture!==void 0&&r.push(this.parser.assignTexture(t,`specularColorMap`,n.specularColorTexture,fe)),Promise.all(r)}},Zo=class{constructor(e){this.parser=e,this.name=Q.EXT_MATERIALS_BUMP}getMaterialType(e){return Ro(this.parser,e,this.name)===null?null:Ye}extendMaterialParams(e,t){let n=Ro(this.parser,e,this.name);if(n===null)return Promise.resolve();let r=[];return t.bumpScale=n.bumpFactor===void 0?1:n.bumpFactor,n.bumpTexture!==void 0&&r.push(this.parser.assignTexture(t,`bumpMap`,n.bumpTexture)),Promise.all(r)}},Qo=class{constructor(e){this.parser=e,this.name=Q.KHR_MATERIALS_ANISOTROPY}getMaterialType(e){return Ro(this.parser,e,this.name)===null?null:Ye}extendMaterialParams(e,t){let n=Ro(this.parser,e,this.name);if(n===null)return Promise.resolve();let r=[];return n.anisotropyStrength!==void 0&&(t.anisotropy=n.anisotropyStrength),n.anisotropyRotation!==void 0&&(t.anisotropyRotation=n.anisotropyRotation),n.anisotropyTexture!==void 0&&r.push(this.parser.assignTexture(t,`anisotropyMap`,n.anisotropyTexture)),Promise.all(r)}},$o=class{constructor(e){this.parser=e,this.name=Q.KHR_TEXTURE_BASISU}loadTexture(e){let t=this.parser,n=t.json,r=n.textures[e];if(!r.extensions||!r.extensions[this.name])return null;let i=r.extensions[this.name],a=t.options.ktx2Loader;if(!a){if(n.extensionsRequired&&n.extensionsRequired.indexOf(this.name)>=0)throw Error(`THREE.GLTFLoader: setKTX2Loader must be called before loading KTX2 textures`);return null}return t.loadTextureImage(e,i.source,a)}},es=class{constructor(e){this.parser=e,this.name=Q.EXT_TEXTURE_WEBP}loadTexture(e){let t=this.name,n=this.parser,r=n.json,i=r.textures[e];if(!i.extensions||!i.extensions[t])return null;let a=i.extensions[t],o=r.images[a.source],s=n.textureLoader;if(o.uri){let e=n.options.manager.getHandler(o.uri);e!==null&&(s=e)}return n.loadTextureImage(e,a.source,s)}},ts=class{constructor(e){this.parser=e,this.name=Q.EXT_TEXTURE_AVIF}loadTexture(e){let t=this.name,n=this.parser,r=n.json,i=r.textures[e];if(!i.extensions||!i.extensions[t])return null;let a=i.extensions[t],o=r.images[a.source],s=n.textureLoader;if(o.uri){let e=n.options.manager.getHandler(o.uri);e!==null&&(s=e)}return n.loadTextureImage(e,a.source,s)}},ns=class{constructor(e,t){this.name=t,this.parser=e}loadBufferView(e){let t=this.parser.json,n=t.bufferViews[e];if(n.extensions&&n.extensions[this.name]){let e=n.extensions[this.name],r=this.parser.getDependency(`buffer`,e.buffer),i=this.parser.options.meshoptDecoder;if(!i||!i.supported){if(t.extensionsRequired&&t.extensionsRequired.indexOf(this.name)>=0)throw Error(`THREE.GLTFLoader: setMeshoptDecoder must be called before loading compressed files`);return null}return r.then(function(t){let n=e.byteOffset||0,r=e.byteLength||0,a=e.count,o=e.byteStride,s=new Uint8Array(t,n,r);return i.decodeGltfBufferAsync?i.decodeGltfBufferAsync(a,o,s,e.mode,e.filter).then(function(e){return e.buffer}):i.ready.then(function(){let t=new ArrayBuffer(a*o);return i.decodeGltfBuffer(new Uint8Array(t),a,o,s,e.mode,e.filter),t})})}return null}},rs=class{constructor(e){this.name=Q.EXT_MESH_GPU_INSTANCING,this.parser=e}createNodeMesh(e){let t=this.parser.json,n=t.nodes[e];if(!n.extensions||!n.extensions[this.name]||n.mesh===void 0)return null;let r=t.meshes[n.mesh];for(let e of r.primitives)if(e.mode!==ms.TRIANGLES&&e.mode!==ms.TRIANGLE_STRIP&&e.mode!==ms.TRIANGLE_FAN&&e.mode!==void 0)return null;let i=n.extensions[this.name].attributes,a=[],o={};for(let e in i)a.push(this.parser.getDependency(`accessor`,i[e]).then(t=>(o[e]=t,o[e])));return a.length<1?null:(a.push(this.parser.createNodeMesh(e)),Promise.all(a).then(e=>{let t=e.pop(),n=t.isGroup?t.children:[t],r=e[0].count,i=[];for(let e of n){let t=new wt,n=new q,a=new Ee,s=new q(1,1,1),c=new ie(e.geometry,e.material,r);for(let e=0;e<r;e++)o.TRANSLATION&&n.fromBufferAttribute(o.TRANSLATION,e),o.ROTATION&&a.fromBufferAttribute(o.ROTATION,e),o.SCALE&&s.fromBufferAttribute(o.SCALE,e),c.setMatrixAt(e,t.compose(n,a,s));let l=null;for(let e in o)if(e===`_COLOR_0`){let t=o[e];c.instanceColor=new Fe(t.array,t.itemSize,t.normalized)}else if(e!==`TRANSLATION`&&e!==`ROTATION`&&e!==`SCALE`){if(l===null){let e=c.geometry;l=new yt,l.name=e.name;for(let t in e.attributes)l.setAttribute(t,e.attributes[t]);for(let t in e.morphAttributes)l.morphAttributes[t]=e.morphAttributes[t];e.index!==null&&l.setIndex(e.index),l.morphTargetsRelative=e.morphTargetsRelative;for(let t of e.groups)l.addGroup(t.start,t.count,t.materialIndex);e.boundingBox!==null&&(l.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(l.boundingSphere=e.boundingSphere.clone()),l.drawRange.start=e.drawRange.start,l.drawRange.count=e.drawRange.count,l.userData=Object.assign({},e.userData),c.geometry=l}let t=o[e];l.setAttribute(e,new Fe(t.array,t.itemSize,t.normalized))}Se.prototype.copy.call(c,e),this.parser.assignFinalMaterial(c),i.push(c)}return t.isGroup?(t.clear(),t.add(...i),t):i[0]}))}},is=`glTF`,as=12,os={JSON:1313821514,BIN:5130562},ss=class{constructor(e){this.name=Q.KHR_BINARY_GLTF,this.content=null,this.body=null;let t=new DataView(e,0,as),n=new TextDecoder;if(this.header={magic:n.decode(new Uint8Array(e.slice(0,4))),version:t.getUint32(4,!0),length:t.getUint32(8,!0)},this.header.magic!==is)throw Error(`THREE.GLTFLoader: Unsupported glTF-Binary header.`);if(this.header.version<2)throw Error(`THREE.GLTFLoader: Legacy binary file detected.`);let r=this.header.length-as,i=new DataView(e,as),a=0;for(;a<r;){let t=i.getUint32(a,!0);a+=4;let r=i.getUint32(a,!0);if(a+=4,r===os.JSON){let r=new Uint8Array(e,as+a,t);this.content=n.decode(r)}else if(r===os.BIN){let n=as+a;this.body=e.slice(n,n+t)}a+=t}if(this.content===null)throw Error(`THREE.GLTFLoader: JSON content not found.`)}},cs=class{constructor(e,t){if(!t)throw Error(`THREE.GLTFLoader: No DRACOLoader instance provided.`);this.name=Q.KHR_DRACO_MESH_COMPRESSION,this.json=e,this.dracoLoader=t,this.dracoLoader.preload()}decodePrimitive(e,t){let n=this.json,r=this.dracoLoader,i=e.extensions[this.name].bufferView,a=e.extensions[this.name].attributes,o={},s={},c={};for(let e in a){let t=ys[e]||e.toLowerCase();o[t]=a[e]}for(let t in e.attributes){let r=ys[t]||t.toLowerCase();if(a[t]!==void 0){let i=n.accessors[e.attributes[t]];c[r]=hs[i.componentType].name,s[r]=i.normalized===!0}}return t.getDependency(`bufferView`,i).then(function(e){return new Promise(function(t,n){r.decodeDracoFile(e,function(e){for(let t in e.attributes){let n=e.attributes[t],r=s[t];r!==void 0&&(n.normalized=r)}t(e)},o,c,Lt,n)})})}},ls=class{constructor(){this.name=Q.KHR_TEXTURE_TRANSFORM}extendTexture(e,t){if((t.texCoord===void 0||t.texCoord===e.channel)&&t.offset===void 0&&t.rotation===void 0&&t.scale===void 0)return e;if(e=e.clone(),t.texCoord!==void 0&&(e.channel=t.texCoord),t.offset!==void 0&&e.offset.fromArray(t.offset),t.rotation!==void 0&&(e.rotation=t.rotation),t.scale!==void 0&&e.repeat.fromArray(t.scale),t.rotation!==void 0){let t=Math.cos(e.rotation),n=Math.sin(e.rotation);e.matrix.set(e.repeat.x*t,e.repeat.y*n,e.offset.x,-e.repeat.x*n,e.repeat.y*t,e.offset.y,0,0,1),e.matrixAutoUpdate=!1}return e.needsUpdate=!0,e}},us=class{constructor(){this.name=Q.KHR_MESH_QUANTIZATION}},ds=class extends ze{constructor(e,t,n,r){super(e,t,n,r)}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,r=this.valueSize,i=e*r*3+r;for(let e=0;e!==r;e++)t[e]=n[i+e];return t}interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=o*2,c=o*3,l=r-t,u=(n-t)/l,d=u*u,f=d*u,p=e*c,m=p-c,h=-2*f+3*d,g=f-d,_=1-h,v=g-d+u;for(let e=0;e!==o;e++){let t=a[m+e+o],n=a[m+e+s]*l,r=a[p+e+o],c=a[p+e]*l;i[e]=_*t+v*n+h*r+g*c}return i}},fs=new Ee,ps=class extends ds{interpolate_(e,t,n,r){let i=super.interpolate_(e,t,n,r);return fs.fromArray(i).normalize().toArray(i),i}},ms={FLOAT:5126,FLOAT_MAT3:35675,FLOAT_MAT4:35676,FLOAT_VEC2:35664,FLOAT_VEC3:35665,FLOAT_VEC4:35666,LINEAR:9729,REPEAT:10497,SAMPLER_2D:35678,POINTS:0,LINES:1,LINE_LOOP:2,LINE_STRIP:3,TRIANGLES:4,TRIANGLE_STRIP:5,TRIANGLE_FAN:6,UNSIGNED_BYTE:5121,UNSIGNED_SHORT:5123},hs={5120:Int8Array,5121:Uint8Array,5122:Int16Array,5123:Uint16Array,5125:Uint32Array,5126:Float32Array},gs={9728:Jt,9729:dt,9984:R,9985:At,9986:je,9987:Ke},_s={33071:St,33648:P,10497:gt},vs={SCALAR:1,VEC2:2,VEC3:3,VEC4:4,MAT2:4,MAT3:9,MAT4:16},ys={POSITION:`position`,NORMAL:`normal`,TANGENT:`tangent`,TEXCOORD_0:`uv`,TEXCOORD_1:`uv1`,TEXCOORD_2:`uv2`,TEXCOORD_3:`uv3`,COLOR_0:`color`,WEIGHTS_0:`skinWeight`,JOINTS_0:`skinIndex`},bs={scale:`scale`,translation:`position`,rotation:`quaternion`,weights:`morphTargetInfluences`},xs={CUBICSPLINE:void 0,LINEAR:Ve,STEP:Le},Ss={OPAQUE:`OPAQUE`,MASK:`MASK`,BLEND:`BLEND`};function Cs(e){return e.DefaultMaterial===void 0&&(e.DefaultMaterial=new Zt({color:16777215,emissive:0,metalness:1,roughness:1,transparent:!1,depthTest:!0,side:0})),e.DefaultMaterial}function ws(e,t,n){for(let r in n.extensions)e[r]===void 0&&(t.userData.gltfExtensions=t.userData.gltfExtensions||{},t.userData.gltfExtensions[r]=n.extensions[r])}function Ts(e,t){t.extras!==void 0&&(typeof t.extras==`object`?Object.assign(e.userData,t.extras):console.warn(`THREE.GLTFLoader: Ignoring primitive type .extras, `+t.extras))}function Es(e,t,n){let r=!1,i=!1,a=!1;for(let e=0,n=t.length;e<n;e++){let n=t[e];if(n.POSITION!==void 0&&(r=!0),n.NORMAL!==void 0&&(i=!0),n.COLOR_0!==void 0&&(a=!0),r&&i&&a)break}if(!r&&!i&&!a)return Promise.resolve(e);let o=[],s=[],c=[];for(let l=0,u=t.length;l<u;l++){let u=t[l];if(r){let t=u.POSITION===void 0?e.attributes.position:n.getDependency(`accessor`,u.POSITION);o.push(t)}if(i){let t=u.NORMAL===void 0?e.attributes.normal:n.getDependency(`accessor`,u.NORMAL);s.push(t)}if(a){let t=u.COLOR_0===void 0?e.attributes.color:n.getDependency(`accessor`,u.COLOR_0);c.push(t)}}return Promise.all([Promise.all(o),Promise.all(s),Promise.all(c)]).then(function(t){let n=t[0],o=t[1],s=t[2];return r&&(e.morphAttributes.position=n),i&&(e.morphAttributes.normal=o),a&&(e.morphAttributes.color=s),e.morphTargetsRelative=!0,e})}function Ds(e,t){if(e.updateMorphTargets(),t.weights!==void 0)for(let n=0,r=t.weights.length;n<r;n++)e.morphTargetInfluences[n]=t.weights[n];if(t.extras&&Array.isArray(t.extras.targetNames)){let n=t.extras.targetNames;if(e.morphTargetInfluences.length===n.length){e.morphTargetDictionary={};for(let t=0,r=n.length;t<r;t++)e.morphTargetDictionary[n[t]]=t}else console.warn(`THREE.GLTFLoader: Invalid extras.targetNames length. Ignoring names.`)}}function Os(e){let t,n=e.extensions&&e.extensions[Q.KHR_DRACO_MESH_COMPRESSION];if(t=n?`draco:`+n.bufferView+`:`+n.indices+`:`+ks(n.attributes):e.indices+`:`+ks(e.attributes)+`:`+e.mode,e.targets!==void 0)for(let n=0,r=e.targets.length;n<r;n++)t+=`:`+ks(e.targets[n]);return t}function ks(e){let t=``,n=Object.keys(e).sort();for(let r=0,i=n.length;r<i;r++)t+=n[r]+`:`+e[n[r]]+`;`;return t}function As(e){switch(e){case Int8Array:return 1/127;case Uint8Array:return 1/255;case Int16Array:return 1/32767;case Uint16Array:return 1/65535;default:throw Error(`THREE.GLTFLoader: Unsupported normalized accessor component type.`)}}function js(e){return e.search(/\.jpe?g($|\?)/i)>0||e.search(/^data\:image\/jpeg/)===0?`image/jpeg`:e.search(/\.webp($|\?)/i)>0||e.search(/^data\:image\/webp/)===0?`image/webp`:e.search(/\.ktx2($|\?)/i)>0||e.search(/^data\:image\/ktx2/)===0?`image/ktx2`:`image/png`}var Ms=new wt,Ns=class{constructor(e={},t={}){this.json=e,this.extensions={},this.plugins={},this.options=t,this.cache=new Lo,this.associations=new Map,this.primitiveCache={},this.nodeCache={},this.meshCache={refs:{},uses:{}},this.cameraCache={refs:{},uses:{}},this.lightCache={refs:{},uses:{}},this.sourceCache={},this.textureCache={},this.nodeNamesUsed={};let n=!1,r=-1,i=!1,a=-1;if(typeof navigator<`u`&&navigator.userAgent!==void 0){let e=navigator.userAgent;n=/^((?!chrome|android).)*safari/i.test(e)===!0;let t=e.match(/Version\/(\d+)/);r=n&&t?parseInt(t[1],10):-1,i=e.indexOf(`Firefox`)>-1,a=i?e.match(/Firefox\/([0-9]+)\./)[1]:-1}typeof createImageBitmap>`u`||n&&r<17||i&&a<98?(this.textureLoader=new Te(this.options.manager),this.textureLoader.setPriority(this.options.priority),this.textureLoader.setCache(this.options.cache)):(this.textureLoader=new Me(this.options.manager),this.textureLoader.setPriority(this.options.priority),this.textureLoader.setCache(this.options.cache)),this.textureLoader.setCrossOrigin(this.options.crossOrigin),this.textureLoader.setWithCredentials(this.options.withCredentials),this.textureLoader.setRequestHeader(this.options.requestHeader),this.fileLoader=new _e(this.options.manager),this.fileLoader.setPriority(this.options.priority),this.fileLoader.setCache(this.options.cache),this.fileLoader.setResponseType(`arraybuffer`),(this.options.withCredentials||this.options.crossOrigin===`use-credentials`)&&this.fileLoader.setWithCredentials(!0)}setExtensions(e){this.extensions=e}setPlugins(e){this.plugins=e}parse(e,t){let n=this,r=this.json,i=this.extensions;this.cache.removeAll(),this.nodeCache={},this._invokeAll(function(e){return e._markDefs&&e._markDefs()}),Promise.all(this._invokeAll(function(e){return e.beforeRoot&&e.beforeRoot()})).then(function(){return Promise.all([n.getDependencies(`scene`),n.getDependencies(`animation`),n.getDependencies(`camera`)])}).then(function(t){let a={scene:t[0][r.scene||0],scenes:t[0],animations:t[1],cameras:t[2],asset:r.asset,parser:n,userData:{}};return ws(i,a,r),Ts(a,r),Promise.all(n._invokeAll(function(e){return e.afterRoot&&e.afterRoot(a)})).then(function(){for(let e of a.scenes)e.updateMatrixWorld();e(a)})}).catch(t)}_markDefs(){let e=this.json.nodes||[],t=this.json.skins||[],n=this.json.meshes||[];for(let n=0,r=t.length;n<r;n++){let r=t[n].joints;for(let t=0,n=r.length;t<n;t++)e[r[t]].isBone=!0}for(let t=0,r=e.length;t<r;t++){let r=e[t];r.mesh!==void 0&&(this._addNodeRef(this.meshCache,r.mesh),r.skin!==void 0&&(n[r.mesh].isSkinnedMesh=!0)),r.camera!==void 0&&this._addNodeRef(this.cameraCache,r.camera)}}_addNodeRef(e,t){t!==void 0&&(e.refs[t]===void 0&&(e.refs[t]=e.uses[t]=0),e.refs[t]++)}_getNodeRef(e,t,n){if(e.refs[t]<=1)return n;let r=n.clone(),i=(e,t)=>{let n=this.associations.get(e);n!=null&&this.associations.set(t,n);for(let[n,r]of e.children.entries())i(r,t.children[n])};return i(n,r),r.name+=`_instance_`+e.uses[t]++,r}_invokeOne(e){let t=Object.values(this.plugins);t.push(this);for(let n=0;n<t.length;n++){let r=e(t[n]);if(r)return r}return null}_invokeAll(e){let t=Object.values(this.plugins);t.unshift(this);let n=[];for(let r=0;r<t.length;r++){let i=e(t[r]);i&&n.push(i)}return n}getDependency(e,t){let n=e+`:`+t,r=this.cache.get(n);if(!r){switch(e){case`scene`:r=this.loadScene(t);break;case`node`:r=this._invokeOne(function(e){return e.loadNode&&e.loadNode(t)});break;case`mesh`:r=this._invokeOne(function(e){return e.loadMesh&&e.loadMesh(t)});break;case`accessor`:r=this.loadAccessor(t);break;case`bufferView`:r=this._invokeOne(function(e){return e.loadBufferView&&e.loadBufferView(t)});break;case`buffer`:r=this.loadBuffer(t);break;case`material`:r=this._invokeOne(function(e){return e.loadMaterial&&e.loadMaterial(t)});break;case`texture`:r=this._invokeOne(function(e){return e.loadTexture&&e.loadTexture(t)});break;case`skin`:r=this.loadSkin(t);break;case`animation`:r=this._invokeOne(function(e){return e.loadAnimation&&e.loadAnimation(t)});break;case`camera`:r=this.loadCamera(t);break;default:if(r=this._invokeOne(function(n){return n!=this&&n.getDependency&&n.getDependency(e,t)}),!r)throw Error(`Unknown type: `+e)}this.cache.add(n,r)}return r}getDependencies(e){let t=this.cache.get(e);if(!t){let n=this,r=this.json[e+(e===`mesh`?`es`:`s`)]||[];t=Promise.all(r.map(function(t,r){return n.getDependency(e,r)})),this.cache.add(e,t)}return t}loadBuffer(e){let t=this.json.buffers[e],n=this.fileLoader;if(t.type&&t.type!==`arraybuffer`)throw Error(`THREE.GLTFLoader: `+t.type+` buffer type is not supported.`);if(t.uri===void 0&&e===0)return Promise.resolve(this.extensions[Q.KHR_BINARY_GLTF].body);let r=this.options;return new Promise(function(e,i){n.load(Vt.resolveURL(t.uri,r.path),e,void 0,function(){i(Error(`THREE.GLTFLoader: Failed to load buffer "`+t.uri+`".`))})})}loadBufferView(e){let t=this.json.bufferViews[e];return this.getDependency(`buffer`,t.buffer).then(function(e){let n=t.byteLength||0,r=t.byteOffset||0;return e.slice(r,r+n)})}loadAccessor(e){let t=this,n=this.json,r=this.json.accessors[e];if(r.bufferView===void 0&&r.sparse===void 0){let e=vs[r.type],t=hs[r.componentType],n=r.normalized===!0,i=new t(r.count*e);return Promise.resolve(new Xe(i,e,n))}let i=[];return r.bufferView===void 0?i.push(null):i.push(this.getDependency(`bufferView`,r.bufferView)),r.sparse!==void 0&&(i.push(this.getDependency(`bufferView`,r.sparse.indices.bufferView)),i.push(this.getDependency(`bufferView`,r.sparse.values.bufferView))),Promise.all(i).then(function(e){let i=e[0],a=vs[r.type],o=hs[r.componentType],s=o.BYTES_PER_ELEMENT,c=s*a,l=r.byteOffset||0,u=r.bufferView===void 0?void 0:n.bufferViews[r.bufferView].byteStride,d=r.normalized===!0,f,p;if(u&&u!==c){let e=Math.floor(l/u),n=`InterleavedBuffer:`+r.bufferView+`:`+r.componentType+`:`+e+`:`+r.count,c=t.cache.get(n);c||(f=new o(i,e*u,r.count*u/s),c=new jt(f,u/s),t.cache.add(n,c)),p=new ce(c,a,l%u/s,d)}else f=i===null?new o(r.count*a):new o(i,l,r.count*a),p=new Xe(f,a,d);if(r.sparse!==void 0){let t=vs.SCALAR,n=hs[r.sparse.indices.componentType],s=r.sparse.indices.byteOffset||0,c=r.sparse.values.byteOffset||0,l=new n(e[1],s,r.sparse.count*t),u=new o(e[2],c,r.sparse.count*a);i!==null&&(p=new Xe(p.array.slice(),p.itemSize,p.normalized)),p.normalized=!1;for(let e=0,t=l.length;e<t;e++){let t=l[e];if(p.setX(t,u[e*a]),a>=2&&p.setY(t,u[e*a+1]),a>=3&&p.setZ(t,u[e*a+2]),a>=4&&p.setW(t,u[e*a+3]),a>=5)throw Error(`THREE.GLTFLoader: Unsupported itemSize in sparse BufferAttribute.`)}p.normalized=d}return p})}loadTexture(e){let t=this.json,n=this.options,r=t.textures[e].source,i=t.images[r],a=this.textureLoader;if(i.uri){let e=n.manager.getHandler(i.uri);e!==null&&(a=e)}return this.loadTextureImage(e,r,a)}loadTextureImage(e,t,n){let r=this,i=this.json,a=i.textures[e],o=i.images[t],s=(o.uri||o.bufferView)+`:`+a.sampler;if(this.textureCache[s])return this.textureCache[s];let c=this.loadImageSource(t,n).then(function(t){t.flipY=!1,t.name=a.name||o.name||``,t.name===``&&typeof o.uri==`string`&&o.uri.startsWith(`data:image/`)===!1&&(t.name=o.uri);let n=(i.samplers||{})[a.sampler]||{};return t.magFilter=gs[n.magFilter]||1006,t.minFilter=gs[n.minFilter]||1008,t.wrapS=_s[n.wrapS]||1e3,t.wrapT=_s[n.wrapT]||1e3,t.generateMipmaps=!t.isCompressedTexture&&t.minFilter!==1003&&t.minFilter!==1006,r.associations.set(t,{textures:e}),t}).catch(function(){return null});return this.textureCache[s]=c,c}loadImageSource(e,t){let n=this,r=this.json,i=this.options;if(this.sourceCache[e]!==void 0)return this.sourceCache[e].then(e=>e.clone());let a=r.images[e],o=self.URL||self.webkitURL,s=a.uri||``,c=!1,l;if(t.isKTX2Loader===!0&&a.bufferView!==void 0)l=n.getDependency(`bufferView`,a.bufferView).then(function(e){return new Promise(function(n,r){t.parse(e,n,r)})});else{if(a.bufferView!==void 0)s=n.getDependency(`bufferView`,a.bufferView).then(function(e){c=!0;let t=new Blob([e],{type:a.mimeType});return s=o.createObjectURL(t),s});else if(a.uri===void 0)throw Error(`THREE.GLTFLoader: Image `+e+` is missing URI and bufferView`);l=Promise.resolve(s).then(function(e){return new Promise(function(n,r){let a=n;t.isImageBitmapLoader===!0&&(a=function(e){let t=new He(e);t.needsUpdate=!0,n(t)}),t.load(Vt.resolveURL(e,i.path),a,void 0,r)})})}let u=l.then(function(e){return c===!0&&o.revokeObjectURL(s),Ts(e,a),e.userData.mimeType=a.mimeType||js(a.uri),e}).catch(function(e){throw console.error(`THREE.GLTFLoader: Couldn't load texture`,s),e});return this.sourceCache[e]=u,u}assignTexture(e,t,n,r){let i=this;return this.getDependency(`texture`,n.index).then(function(a){if(!a)return null;if(n.texCoord!==void 0&&n.texCoord>0&&(a=a.clone(),a.channel=n.texCoord),i.extensions[Q.KHR_TEXTURE_TRANSFORM]){let e=n.extensions===void 0?void 0:n.extensions[Q.KHR_TEXTURE_TRANSFORM];if(e){let t=i.associations.get(a);a=i.extensions[Q.KHR_TEXTURE_TRANSFORM].extendTexture(a,e),i.associations.set(a,t)}}return r!==void 0&&(a.colorSpace=r),e[t]=a,a})}assignFinalMaterial(e){let t=e.geometry,n=e.material,r=t.attributes.tangent===void 0,i=t.attributes.color!==void 0,a=t.attributes.normal===void 0;if(e.isPoints){let e=`PointsMaterial:`+n.uuid,t=this.cache.get(e);t||(t=new se,tt.prototype.copy.call(t,n),t.color.copy(n.color),t.map=n.map,t.sizeAttenuation=!1,this.cache.add(e,t)),n=t}else if(e.isLine){let e=`LineBasicMaterial:`+n.uuid,t=this.cache.get(e);t||(t=new zt,tt.prototype.copy.call(t,n),t.color.copy(n.color),t.map=n.map,this.cache.add(e,t)),n=t}if(r||i||a){let e=`ClonedMaterial:`+n.uuid+`:`;r&&(e+=`derivative-tangents:`),i&&(e+=`vertex-colors:`),a&&(e+=`flat-shading:`);let t=this.cache.get(e);t||(t=n.clone(),i&&(t.vertexColors=!0),a&&(t.flatShading=!0),r&&(t.normalScale&&(t.normalScale.y*=-1),t.clearcoatNormalScale&&(t.clearcoatNormalScale.y*=-1)),this.cache.add(e,t),this.associations.set(t,this.associations.get(n))),n=t}e.material=n}getMaterialType(){return Zt}loadMaterial(e){let t=this,n=this.json,r=this.extensions,i=n.materials[e],a,o={},s=i.extensions||{},c=[];if(s[Q.KHR_MATERIALS_UNLIT]){let e=r[Q.KHR_MATERIALS_UNLIT];a=e.getMaterialType(),c.push(e.extendParams(o,i,t))}else{let n=i.pbrMetallicRoughness||{};if(o.color=new K(1,1,1),o.opacity=1,Array.isArray(n.baseColorFactor)){let e=n.baseColorFactor;o.color.setRGB(e[0],e[1],e[2],Lt),o.opacity=e[3]}n.baseColorTexture!==void 0&&c.push(t.assignTexture(o,`map`,n.baseColorTexture,fe)),o.metalness=n.metallicFactor===void 0?1:n.metallicFactor,o.roughness=n.roughnessFactor===void 0?1:n.roughnessFactor,n.metallicRoughnessTexture!==void 0&&(c.push(t.assignTexture(o,`metalnessMap`,n.metallicRoughnessTexture)),c.push(t.assignTexture(o,`roughnessMap`,n.metallicRoughnessTexture))),a=this._invokeOne(function(t){return t.getMaterialType&&t.getMaterialType(e)}),c.push(Promise.all(this._invokeAll(function(t){return t.extendMaterialParams&&t.extendMaterialParams(e,o)})))}i.doubleSided===!0&&(o.side=2);let l=i.alphaMode||Ss.OPAQUE;if(l===Ss.BLEND?(o.transparent=!0,o.depthWrite=!1):(o.transparent=!1,l===Ss.MASK&&(o.alphaTest=i.alphaCutoff===void 0?.5:i.alphaCutoff)),i.normalTexture!==void 0&&a!==st&&(c.push(t.assignTexture(o,`normalMap`,i.normalTexture)),o.normalScale=new rt(1,1),i.normalTexture.scale!==void 0)){let e=i.normalTexture.scale;o.normalScale.set(e,e)}if(i.occlusionTexture!==void 0&&a!==st&&(c.push(t.assignTexture(o,`aoMap`,i.occlusionTexture)),i.occlusionTexture.strength!==void 0&&(o.aoMapIntensity=i.occlusionTexture.strength)),i.emissiveFactor!==void 0&&a!==st){let e=i.emissiveFactor;o.emissive=new K().setRGB(e[0],e[1],e[2],Lt)}return i.emissiveTexture!==void 0&&a!==st&&c.push(t.assignTexture(o,`emissiveMap`,i.emissiveTexture,fe)),Promise.all(c).then(function(){let n=new a(o);return i.name&&(n.name=i.name),Ts(n,i),t.associations.set(n,{materials:e}),i.extensions&&ws(r,n,i),n})}createUniqueName(e){let t=pe.sanitizeNodeName(e||``);return t in this.nodeNamesUsed?t+`_`+ ++this.nodeNamesUsed[t]:(this.nodeNamesUsed[t]=0,t)}loadGeometries(e){let t=this,n=this.extensions,r=this.primitiveCache;function i(e){return n[Q.KHR_DRACO_MESH_COMPRESSION].decodePrimitive(e,t).then(function(n){return Fs(n,e,t)})}let a=[];for(let n=0,o=e.length;n<o;n++){let o=e[n],s=Os(o),c=r[s];if(c)a.push(c.promise);else{let e;e=o.extensions&&o.extensions[Q.KHR_DRACO_MESH_COMPRESSION]?i(o):Fs(new yt,o,t),o.mode===ms.TRIANGLE_STRIP?e=e.then(e=>an(e,1)):o.mode===ms.TRIANGLE_FAN&&(e=e.then(e=>an(e,2))),r[s]={primitive:o,promise:e},a.push(e)}}return Promise.all(a)}loadMesh(e){let t=this,n=this.json,r=this.extensions,i=n.meshes[e],a=i.primitives,o=[];for(let e=0,t=a.length;e<t;e++){let t=a[e].material===void 0?Cs(this.cache):this.getDependency(`material`,a[e].material);o.push(t)}return o.push(t.loadGeometries(a)),Promise.all(o).then(async function(n){let o=n.slice(0,n.length-1),s=n[n.length-1],c=[];for(let n=0,l=s.length;n<l;n++){let l=s[n],u=a[n],d,f=o[n];if(u.mode===ms.TRIANGLES||u.mode===ms.TRIANGLE_STRIP||u.mode===ms.TRIANGLE_FAN||u.mode===void 0){let e=i.isSkinnedMesh===!0,t=l.hasAttribute(`skinIndex`)&&l.hasAttribute(`skinWeight`);e&&t===!1&&console.warn(`THREE.GLTFLoader: Missing skinIndex or skinWeight attributes. Skinning disabled.`),d=e&&t?new z(l,f):new lt(l,f),d.isSkinnedMesh===!0&&d.normalizeSkinWeights()}else if(u.mode===ms.LINES)d=new Ft(l,f);else if(u.mode===ms.LINE_STRIP)d=new nt(l,f);else if(u.mode===ms.LINE_LOOP)d=new Dt(l,f);else if(u.mode===ms.POINTS)d=new re(l,f);else throw Error(`THREE.GLTFLoader: Primitive mode unsupported: `+u.mode);Object.keys(d.geometry.morphAttributes).length>0&&Ds(d,i),d.name=t.createUniqueName(i.name||`mesh_`+e),Ts(d,i),u.extensions&&ws(r,d,u),t.assignFinalMaterial(d),c.push(d)}for(let n=0,r=c.length;n<r;n++)t.associations.set(c[n],{meshes:e,primitives:n});if(c.length===1)return i.extensions&&ws(r,c[0],i),c[0];let l=new tn;i.extensions&&ws(r,l,i),t.associations.set(l,{meshes:e});for(let e=0,t=c.length;e<t;e++)l.add(c[e]);return l})}loadCamera(e){let t,n=this.json.cameras[e],r=n[n.type];if(!r)console.warn(`THREE.GLTFLoader: Missing camera parameters.`);else return n.type===`perspective`?t=new mt(it.radToDeg(r.yfov),r.aspectRatio||1,r.znear||1,r.zfar||2e6):n.type===`orthographic`&&(t=new O(-r.xmag,r.xmag,r.ymag,-r.ymag,r.znear,r.zfar)),n.name&&(t.name=this.createUniqueName(n.name)),Ts(t,n),Promise.resolve(t)}loadSkin(e){let t=this.json.skins[e],n=[];for(let e=0,r=t.joints.length;e<r;e++)n.push(this._loadNodeShallow(t.joints[e]));return t.inverseBindMatrices===void 0?n.push(null):n.push(this.getDependency(`accessor`,t.inverseBindMatrices)),Promise.all(n).then(function(e){let n=e.pop(),r=e,i=[],a=[];for(let e=0,o=r.length;e<o;e++){let o=r[e];if(o){i.push(o);let t=new wt;n!==null&&t.fromArray(n.array,e*16),a.push(t)}else console.warn(`THREE.GLTFLoader: Joint "%s" could not be found.`,t.joints[e])}return new Ie(i,a)})}loadAnimation(e){let t=this.json,n=this,r=t.animations[e],i=r.name?r.name:`animation_`+e,a=[],o=[],s=[],c=[],l=[];for(let e=0,t=r.channels.length;e<t;e++){let t=r.channels[e],n=r.samplers[t.sampler],i=t.target,u=i.node,d=r.parameters===void 0?n.input:r.parameters[n.input],f=r.parameters===void 0?n.output:r.parameters[n.output];i.node!==void 0&&(a.push(this.getDependency(`node`,u)),o.push(this.getDependency(`accessor`,d)),s.push(this.getDependency(`accessor`,f)),c.push(n),l.push(i))}return Promise.all([Promise.all(a),Promise.all(o),Promise.all(s),Promise.all(c),Promise.all(l)]).then(function(e){let t=e[0],a=e[1],o=e[2],s=e[3],c=e[4],l=[];for(let e=0,r=t.length;e<r;e++){let r=t[e],i=a[e],u=o[e],d=s[e],f=c[e];if(r===void 0)continue;r.updateMatrix&&r.updateMatrix();let p=n._createAnimationTracks(r,i,u,d,f);if(p)for(let e=0;e<p.length;e++)l.push(p[e])}let u=new Tt(i,void 0,l);return Ts(u,r),u})}createNodeMesh(e){let t=this.json,n=this,r=t.nodes[e];return r.mesh===void 0?null:n.getDependency(`mesh`,r.mesh).then(function(e){let t=n._getNodeRef(n.meshCache,r.mesh,e);return r.weights!==void 0&&t.traverse(function(e){if(e.isMesh)for(let t=0,n=r.weights.length;t<n;t++)e.morphTargetInfluences[t]=r.weights[t]}),t})}loadNode(e){let t=this.json,n=this,r=t.nodes[e],i=n._loadNodeShallow(e),a=[],o=r.children||[];for(let e=0,t=o.length;e<t;e++)a.push(n.getDependency(`node`,o[e]));let s=r.skin===void 0?Promise.resolve(null):n.getDependency(`skin`,r.skin);return Promise.all([i,Promise.all(a),s]).then(function(e){let t=e[0],n=e[1],r=e[2];r!==null&&t.traverse(function(e){e.isSkinnedMesh&&e.bind(r,Ms)});for(let e=0,r=n.length;e<r;e++)t.add(n[e]);if(t.userData.pivot!==void 0&&n.length>0){let e=t.userData.pivot,r=n[0];t.pivot=new q().fromArray(e),t.position.x-=e[0],t.position.y-=e[1],t.position.z-=e[2],r.position.set(0,0,0),delete t.userData.pivot}return t})}_loadNodeShallow(e){let t=this.json,n=this.extensions,r=this;if(this.nodeCache[e]!==void 0)return this.nodeCache[e];let i=t.nodes[e],a=i.name?r.createUniqueName(i.name):``,o=[],s=r._invokeOne(function(t){return t.createNodeMesh&&t.createNodeMesh(e)});return s&&o.push(s),i.camera!==void 0&&o.push(r.getDependency(`camera`,i.camera).then(function(e){return r._getNodeRef(r.cameraCache,i.camera,e)})),r._invokeAll(function(t){return t.createNodeAttachment&&t.createNodeAttachment(e)}).forEach(function(e){o.push(e)}),this.nodeCache[e]=Promise.all(o).then(function(t){let o;if(o=i.isBone===!0?new Ge:t.length>1?new tn:t.length===1?t[0]:new Se,o!==t[0])for(let e=0,n=t.length;e<n;e++)o.add(t[e]);if(i.name&&(o.userData.name=i.name,o.name=a),Ts(o,i),i.extensions&&ws(n,o,i),i.matrix!==void 0){let e=new wt;e.fromArray(i.matrix),o.applyMatrix4(e)}else i.translation!==void 0&&o.position.fromArray(i.translation),i.rotation!==void 0&&o.quaternion.fromArray(i.rotation),i.scale!==void 0&&o.scale.fromArray(i.scale);if(!r.associations.has(o))r.associations.set(o,{});else if(i.mesh!==void 0&&r.meshCache.refs[i.mesh]>1){let e=r.associations.get(o);r.associations.set(o,{...e})}return r.associations.get(o).nodes=e,o}),this.nodeCache[e]}loadScene(e){let t=this.extensions,n=this.json.scenes[e],r=this,i=new tn;n.name&&(i.name=r.createUniqueName(n.name)),Ts(i,n),n.extensions&&ws(t,i,n);let a=n.nodes||[],o=[];for(let e=0,t=a.length;e<t;e++)o.push(r.getDependency(`node`,a[e]));return Promise.all(o).then(function(e){for(let t=0,n=e.length;t<n;t++){let n=e[t];n.parent===null?i.add(n):i.add(Po(n))}return r.associations=(e=>{let t=new Map;for(let[e,n]of r.associations)(e instanceof tt||e instanceof He)&&t.set(e,n);return e.traverse(e=>{let n=r.associations.get(e);n!=null&&t.set(e,n)}),t})(i),i})}_createAnimationTracks(e,t,n,r,i){let a=[],o=e.name?e.name:e.uuid,s=[];function c(e){e.morphTargetInfluences&&s.push(e.name?e.name:e.uuid)}bs[i.path]===bs.weights?(c(e),e.isGroup&&e.children.forEach(c)):s.push(o);let l;switch(bs[i.path]){case bs.weights:l=L;break;case bs.rotation:l=rn;break;case bs.translation:case bs.scale:l=ct;break;default:switch(n.itemSize){case 1:l=L;break;default:l=ct}}let u=r.interpolation===void 0?Ve:xs[r.interpolation],d=this._getArrayFromAccessor(n);for(let e=0,n=s.length;e<n;e++){let n=new l(s[e]+`.`+bs[i.path],t.array,d,u);r.interpolation===`CUBICSPLINE`&&this._createCubicSplineTrackInterpolant(n),a.push(n)}return a}_getArrayFromAccessor(e){let t=e.array;if(e.normalized){let e=As(t.constructor),n=new Float32Array(t.length);for(let r=0,i=t.length;r<i;r++)n[r]=t[r]*e;t=n}return t}_createCubicSplineTrackInterpolant(e){e.createInterpolant=function(e){return new(this instanceof rn?ps:ds)(this.times,this.values,this.getValueSize()/3,e)},e.createInterpolant.isInterpolantFactoryMethodGLTFCubicSpline=!0}};function Ps(e,t,n){let r=t.attributes,i=new Ot;if(r.POSITION!==void 0){let e=n.json.accessors[r.POSITION],t=e.min,a=e.max;if(t!==void 0&&a!==void 0){if(i.set(new q(t[0],t[1],t[2]),new q(a[0],a[1],a[2])),e.normalized){let t=As(hs[e.componentType]);i.min.multiplyScalar(t),i.max.multiplyScalar(t)}}else{console.warn(`THREE.GLTFLoader: Missing min/max properties for accessor POSITION.`);return}}else return;let a=t.targets;if(a!==void 0){let e=new q,t=new q;for(let r=0,i=a.length;r<i;r++){let i=a[r];if(i.POSITION!==void 0){let r=n.json.accessors[i.POSITION],a=r.min,o=r.max;if(a!==void 0&&o!==void 0){if(t.setX(Math.max(Math.abs(a[0]),Math.abs(o[0]))),t.setY(Math.max(Math.abs(a[1]),Math.abs(o[1]))),t.setZ(Math.max(Math.abs(a[2]),Math.abs(o[2]))),r.normalized){let e=As(hs[r.componentType]);t.multiplyScalar(e)}e.max(t)}else console.warn(`THREE.GLTFLoader: Missing min/max properties for accessor POSITION.`)}}i.expandByVector(e)}e.boundingBox=i;let o=new V;i.getCenter(o.center),o.radius=i.min.distanceTo(i.max)/2,e.boundingSphere=o}function Fs(e,t,n){let r=t.attributes,i=[];function a(t,r){return n.getDependency(`accessor`,t).then(function(t){e.setAttribute(r,t)})}for(let t in r){let n=ys[t]||t.toLowerCase();n in e.attributes||i.push(a(r[t],n))}if(t.indices!==void 0&&!e.index){let r=n.getDependency(`accessor`,t.indices).then(function(t){e.setIndex(t)});i.push(r)}return at.workingColorSpace!==`srgb-linear`&&`COLOR_0`in r&&console.warn(`THREE.GLTFLoader: Converting vertex colors from "srgb-linear" to "${at.workingColorSpace}" not supported.`),Ts(e,t),Ps(e,t,n),Promise.all(i).then(function(){return t.targets===void 0?e:Es(e,t.targets,n)})}var Is={huesos:[{nombre:`cadera`,padre:null,cabeza:[0,.97,-0],cola:[0,1.06,-0]},{nombre:`torso`,padre:`cadera`,cabeza:[0,1,-0],cola:[0,1.46,-0]},{nombre:`cabeza`,padre:`torso`,cabeza:[0,1.5,-0],cola:[0,1.8,-0]},{nombre:`brazo_i_a`,padre:`torso`,cabeza:[-.135,1.415,-0],cola:[-.2,1.14,-0]},{nombre:`brazo_i_b`,padre:`brazo_i_a`,cabeza:[-.2,1.14,-0],cola:[-.215,.87,.03]},{nombre:`pierna_i_a`,padre:`cadera`,cabeza:[-.078,.97,-0],cola:[-.078,.53,.012]},{nombre:`pierna_i_b`,padre:`pierna_i_a`,cabeza:[-.078,.53,.012],cola:[-.078,.075,-0]},{nombre:`pie_i`,padre:`pierna_i_b`,cabeza:[-.078,.075,-0],cola:[-.078,.03,.15]},{nombre:`brazo_d_a`,padre:`torso`,cabeza:[.135,1.415,-0],cola:[.2,1.14,-0]},{nombre:`brazo_d_b`,padre:`brazo_d_a`,cabeza:[.2,1.14,-0],cola:[.215,.87,.03]},{nombre:`pierna_d_a`,padre:`cadera`,cabeza:[.078,.97,-0],cola:[.078,.53,.012]},{nombre:`pierna_d_b`,padre:`pierna_d_a`,cabeza:[.078,.53,.012],cola:[.078,.075,-0]},{nombre:`pie_d`,padre:`pierna_d_b`,cabeza:[.078,.075,-0],cola:[.078,.03,.15]}],tobillo:.075,pierna:.078},Ls={huesos:[{nombre:`cadera`,padre:null,cabeza:[0,.9,-0],cola:[0,.99,-0]},{nombre:`torso`,padre:`cadera`,cabeza:[0,.93,-0],cola:[0,1.345,-0]},{nombre:`cabeza`,padre:`torso`,cabeza:[0,1.385,-0],cola:[0,1.66,-0]},{nombre:`brazo_i_a`,padre:`torso`,cabeza:[-.158,1.3,-0],cola:[-.215,1.05,-0]},{nombre:`brazo_i_b`,padre:`brazo_i_a`,cabeza:[-.215,1.05,-0],cola:[-.228,.8,.03]},{nombre:`pierna_i_a`,padre:`cadera`,cabeza:[-.088,.9,-0],cola:[-.088,.49,.012]},{nombre:`pierna_i_b`,padre:`pierna_i_a`,cabeza:[-.088,.49,.012],cola:[-.088,.075,-0]},{nombre:`pie_i`,padre:`pierna_i_b`,cabeza:[-.088,.075,-0],cola:[-.088,.03,.15]},{nombre:`brazo_d_a`,padre:`torso`,cabeza:[.158,1.3,-0],cola:[.215,1.05,-0]},{nombre:`brazo_d_b`,padre:`brazo_d_a`,cabeza:[.215,1.05,-0],cola:[.228,.8,.03]},{nombre:`pierna_d_a`,padre:`cadera`,cabeza:[.088,.9,-0],cola:[.088,.49,.012]},{nombre:`pierna_d_b`,padre:`pierna_d_a`,cabeza:[.088,.49,.012],cola:[.088,.075,-0]},{nombre:`pie_d`,padre:`pierna_d_b`,cabeza:[.088,.075,-0],cola:[.088,.03,.15]}],tobillo:.075,pierna:.088},Rs={huesos:[{nombre:`cadera`,padre:null,cabeza:[0,.45,-0],cola:[0,.51,-0]},{nombre:`torso`,padre:`cadera`,cabeza:[0,.47,-0],cola:[0,.7,-0]},{nombre:`cabeza`,padre:`torso`,cabeza:[0,.72,-0],cola:[0,.96,-0]},{nombre:`brazo_i_a`,padre:`torso`,cabeza:[-.098,.67,-0],cola:[-.128,.545,-0]},{nombre:`brazo_i_b`,padre:`brazo_i_a`,cabeza:[-.128,.545,-0],cola:[-.135,.42,.02]},{nombre:`pierna_i_a`,padre:`cadera`,cabeza:[-.052,.45,-0],cola:[-.052,.245,.006]},{nombre:`pierna_i_b`,padre:`pierna_i_a`,cabeza:[-.052,.245,.006],cola:[-.052,.045,-0]},{nombre:`pie_i`,padre:`pierna_i_b`,cabeza:[-.052,.045,-0],cola:[-.052,.02,.09]},{nombre:`brazo_d_a`,padre:`torso`,cabeza:[.098,.67,-0],cola:[.128,.545,-0]},{nombre:`brazo_d_b`,padre:`brazo_d_a`,cabeza:[.128,.545,-0],cola:[.135,.42,.02]},{nombre:`pierna_d_a`,padre:`cadera`,cabeza:[.052,.45,-0],cola:[.052,.245,.006]},{nombre:`pierna_d_b`,padre:`pierna_d_a`,cabeza:[.052,.245,.006],cola:[.052,.045,-0]},{nombre:`pie_d`,padre:`pierna_d_b`,cabeza:[.052,.045,-0],cola:[.052,.02,.09]}],tobillo:.045,pierna:.052},zs={corral:[`cancela`],sombrero:[`cubo`,`anselmo_boina`],silla:[`cubo`],campana:[`campana`],ducha:[`pozo_cuerda`,`pozo_cubo`],periodico:[`periodico`],huerto:[`cancela_huerto`],pacas:[`pacas`]},Bs={gorro:[`pasamontanas`],patatas:[`bolsa_1`,`bolsa_2`,`bolsa_3`,`bolsa_4`,`bolsa_5`],gallina:[`gallina_1`,`gallina_2`,`gallina_3`]};function Vs(e){let t=[];for(let[n,r]of Object.entries(zs))e.normas.rota(n)||t.push(...r);if(!e.secretas.activa)return[...new Set(t)];for(let[n,r]of Object.entries(Bs))e.secretas.hecha(n)||t.push(...r);return[...new Set(t)]}function Hs(e){let t=Math.ceil(e+26+24);return Math.max(256,Math.ceil(t/32)*32)}var Us=new wt;new q,new q,new Ee;var Ws=class{malla;nubes=[];semilla=1;constructor(e,t=56,n=16248280){let r=new ae(1,1);r.scale(1,.78,1),t*=2,this.malla=new ie(r,e.liso(n),t),this.malla.castShadow=!1,this.malla.receiveShadow=!0,this.malla.frustumCulled=!1,this.malla.count=0;for(let e=0;e<t;e++)this.nubes.push({viva:!1,x:0,y:0,z:0,vx:0,vy:0,vz:0,edad:0,dura:1,tam:.1});e.escena.add(this.malla)}azar(){return this.semilla=this.semilla*16807%2147483647,this.semilla/2147483647}suelta(e,t,n,r,i,a,o=3){for(let s=0;s<o*2;s++){let o=this.nubes.find(e=>!e.viva);if(!o)return;let c=this.azar()*Math.PI*2,l=.1+this.azar()*.28,u=.04+this.azar()*.1;o.viva=!0,o.x=e+Math.cos(c)*u,o.y=t+.03+this.azar()*.06,o.z=n+Math.sin(c)*u,o.vx=r*(.4+this.azar()*.8)*(.6+a)+Math.cos(c)*l,o.vz=i*(.4+this.azar()*.8)*(.6+a)+Math.sin(c)*l,o.vy=.18+this.azar()*.5,o.edad=-s*.02,o.dura=.42+this.azar()*.38,o.tam=(.04+.048*a)*(.55+this.azar()*.9)}}corro(e,t,n,r){for(let i=0;i<5;i++){let a=i/5*Math.PI*2+this.azar();this.suelta(e+Math.cos(a)*.2,t,n+Math.sin(a)*.2,Math.cos(a)*.9,Math.sin(a)*.9,r,1)}}paso(e){let t=0;for(let n of this.nubes){if(!n.viva)continue;if(n.edad+=e,n.edad>=n.dura){n.viva=!1;continue}if(n.edad<0)continue;let r=n.edad/n.dura,i=1-g(r);n.x+=n.vx*i*e,n.z+=n.vz*i*e,n.y+=n.vy*e*(1-r*.5);let a=n.tam*Math.sin(Math.PI*Math.min(1,r*1.1))**.7*(1+r*.8);Us.makeScale(a,a,a).setPosition(n.x,n.y,n.z),this.malla.setMatrixAt(t++,Us)}this.malla.count=t,this.malla.instanceMatrix.needsUpdate=!0}},Gs=class e{sprite;texto=``;edad=0;texturas=new Map;constructor(e){this.sprite=new Be(new Re({depthTest:!1,transparent:!0})),this.sprite.renderOrder=10,this.sprite.visible=!1,e.escena.add(this.sprite)}static medidas=new Map;ancho=1;textura(t){let n=this.texturas.get(t);if(!n){let r=document.createElement(`canvas`),i=`900 190px "Arial Rounded MT Bold", "Nunito", "Arial Black", system-ui, sans-serif`,a=r.getContext(`2d`);a.font=i;let o=a.measureText(t),s=Math.max(o.width,(o.actualBoundingBoxLeft??0)+(o.actualBoundingBoxRight??0));r.width=Hs(s),r.height=256,a=r.getContext(`2d`),a.font=i,a.textAlign=`center`,a.textBaseline=`middle`,a.lineJoin=`round`,a.lineWidth=26,a.strokeStyle=`#fffbf0`,a.strokeText(t,r.width/2,138),a.fillStyle=`#3a2f2a`,a.fillText(t,r.width/2,138),n=new $e(r),n.colorSpace=fe,n.userData.ancho=r.width/256,e.medidas.set(t,{texto:Math.round(s),lienzo:r.width}),this.texturas.set(t,n)}return n}static DENTRO={arriba:.9,baja:.55};static FRASE=6;static v=new q;static w=new q;paso(t,n,r,i,o,s){if(t!==this.texto&&(this.texto=t,this.edad=0,t)){let e=this.textura(t);this.ancho=e.userData.ancho??1,this.sprite.material.map=e,this.sprite.material.needsUpdate=!0}if(this.edad+=o,this.sprite.visible=!!t,!t)return;let c=(t.length>e.FRASE?.38:.62)*a(Math.min(1,this.edad/.3));this.sprite.scale.set(c*this.ancho,c,c);let l=r+.04*Math.sin(this.edad*12);if(s){let t=e.v.set(n,l+c/2,i).project(s),r=e.DENTRO;if(t.z<1&&t.y>r.arriba&&Math.abs(t.x)<1.2){let a=e.w.set(n,l+c/2-.5,i).project(s),o=(t.y-a.y)/.5;o>1e-4&&(l-=Math.min(r.baja,(t.y-r.arriba)/o))}}this.sprite.position.set(n,l,i)}},Ks=class{grupo=new tn;edad=9;constructor(e){let t=new vt(.055,0);t.scale(1,1.5,.5);for(let n=0;n<3;n++)this.grupo.add(new lt(t,e.liso(15317311,!0)));this.grupo.visible=!1,e.escena.add(this.grupo)}enciende(){this.edad=0}paso(e,t,n,r){this.edad+=r;let i=1.1;if(this.grupo.visible=this.edad<i,!this.grupo.visible)return;let a=this.edad/i,o=Math.sin(Math.PI*Math.min(1,a*1.2))**.5;this.grupo.position.set(e,t,n),this.grupo.children.forEach((e,t)=>{let n=this.edad*7+t*Math.PI*2/3;e.position.set(Math.cos(n)*.24,.03*Math.sin(n*2),Math.sin(n)*.24),e.rotation.set(0,-n*1.7,0),e.scale.setScalar(o)})}},qs=new q,Js=new q,Ys=new q,Xs=new q,Zs=new Ee;new wt;var Qs={por:[0,.52,0],giro:[0,0,82],en:[0,0,.01],peso:.3},$s=new q(0,1,0),ec=new q(1,0,0),tc=new q(0,-1,0),nc=`
bool muerde(vec2 q, vec2 c, float r, float cuanto) { return cuanto > 0.0 && distance(q, c) < r * min(1.0, cuanto); }
bool mordido(vec2 q, float n) {
  float a = n, b = n - 1.0, c = n - 2.0;
  return muerde(q, vec2(0.25, 0.17), 0.13, a) || muerde(q, vec2(0.13, 0.2), 0.07, a) || muerde(q, vec2(0.275, 0.04), 0.06, a)
    || muerde(q, vec2(-0.24, 0.16), 0.135, b) || muerde(q, vec2(-0.12, 0.205), 0.065, b) || muerde(q, vec2(-0.275, 0.03), 0.065, b)
    || muerde(q, vec2(0.0, -0.02), 0.12, c) || muerde(q, vec2(0.09, 0.045), 0.07, c) || muerde(q, vec2(-0.085, -0.06), 0.075, c) || muerde(q, vec2(0.03, -0.115), 0.055, c);
}`,rc=class{mundo;quien;bocaCabra;enBoca;enMano;carretilla;torre;macetas;giroMacetas;escoba;periodico;bocados={value:0};periodicoReposo;cuerda=null;cuboPozo=null;cuerdaBoca=null;colaPozo=null;borlaPozo=null;cancelaHuerto=null;polea=null;poleaEje=new q(0,0,1);poleaReposo=new Ee;ejePolea=-1;t=0;constructor(e,t,n,r,i,a){this.mundo=t,this.quien=n,this.bocaCabra=r,this.enBoca=i,this.enMano=a;let o=t=>{let n=e.getObjectByName(t);if(!n)throw Error(`En cosas.glb falta «${t}»`);return n},s=e=>t.datos.cosas.find(t=>t.nombre===e),c=s(`pozo`),l=s(`pozo_cuerda`),u=s(`pozo_cubo`);if(c&&(o(`pozo_brocal`).position.set(c.x,0,c.z),o(`pozo_arco`).position.x=c.x,o(`pozo_arco`).position.z=c.z),l){let t=o(`pozo_cuerda`),n=l.reposo??.75,r=l.largo??1;t.position.set(l.x,l.y??2,l.z),t.scale.set(1,n,1),this.cuerda=t,u&&(this.cuboPozo=o(`pozo_cubo`),this.cuboPozo.position.set(l.x,(l.y??2)-n*r,l.z));let i=e.getObjectByName(`pozo_polea`);if(i){this.polea=i,this.poleaReposo.copy(i.quaternion);let e=new Ot;i.traverse(t=>{let n=t.geometry;n&&(n.computeBoundingBox(),e.union(n.boundingBox))});let t=e.getSize(new q),n=t.x<=t.y&&t.x<=t.z?0:t.y<=t.z?1:2;this.ejePolea=n,this.poleaEje.set(+(n===0),+(n===1),+(n===2))}this.cuerdaBoca=t.clone(),t.parent?.add(this.cuerdaBoca),this.colaPozo=t.clone(),t.parent?.add(this.colaPozo);let a=null;t.traverse(e=>{let t=e.material;t&&!a&&(a=Array.isArray(t)?t[0]:t)});let s=a?.clone()??new en;{let e=s;e.vertexColors=!1,e.map=null,e.color?.set(13124396),e.needsUpdate=!0}this.borlaPozo=new lt(new Mt(.075,10,7),s),this.borlaPozo.castShadow=!0,t.parent?.add(this.borlaPozo)}let d=s(`cancela_huerto`);if(d){let e=o(`cancela_huerto`);e.position.set(d.x,0,d.z),e.rotation.set(0,0,0),this.cancelaHuerto=e}this.carretilla=o(`carretilla`),this.torre=o(`torre_macetas`),this.macetas=t.torre.macetas.map(e=>o(e.nombre)),this.giroMacetas=this.macetas.map(e=>e.quaternion.clone()),this.escoba=o(`escoba`),this.periodico=o(`periodico`),this.periodicoReposo={p:this.periodico.position.clone(),q:this.periodico.quaternion.clone()}}recortaPeriodico(){this.periodico.traverse(e=>{let t=e;if(t.isMesh)for(let e of Array.isArray(t.material)?t.material:[t.material])e.side=2,e.onBeforeCompile=e=>{e.uniforms.uBocados=this.bocados,e.vertexShader=e.vertexShader.replace(`void main() {`,`varying vec3 vPapel;
void main() {
vPapel = position;`),e.fragmentShader=e.fragmentShader.replace(`void main() {`,`uniform float uBocados;\nvarying vec3 vPapel;\n${nc}\nvoid main() {\nif (mordido(vPapel.xy, uBocados)) discard;`)},e.customProgramCacheKey=()=>`periodico-mordido`,e.needsUpdate=!0})}paso(e,t=!0){this.t+=e;let n=this.mundo,r=n.pozo;if(this.cuerda&&(this.cuerda.scale.y=r.estira),this.cuboPozo&&(this.cuboPozo.position.y=r.cuboY),this.polea&&this.polea.quaternion.copy(this.poleaReposo).multiply(Zs.setFromAxisAngle(this.poleaEje,r.giro)),this.cuerdaBoca){let e=n.cabra.enBoca===`pozo_cuerda`,t=n.datos.cosas.find(e=>e.nombre===`pozo`)?.alto??.84,i=e?this.bocaCabra:Js.set(r.x+.16,t+.03,r.z+r.radio-.03);this.cuerdaBoca.position.set(r.cuelga.x,r.cuelga.y,r.cuelga.z),Ys.set(i.x-r.cuelga.x,i.y-r.cuelga.y,i.z-r.cuelga.z);let a=Ys.length();if(this.cuerdaBoca.quaternion.setFromUnitVectors(tc,Ys.normalize()),this.cuerdaBoca.scale.set(1,a/r.largo,1),this.colaPozo&&this.borlaPozo){this.colaPozo.visible=!e;let t=.4,n=Math.sin(this.t*1.7)*.025;e?this.borlaPozo.position.set(i.x,i.y-.02,i.z):(this.colaPozo.position.set(i.x,i.y,i.z+.05),this.colaPozo.rotation.set(0,0,n*2),this.colaPozo.scale.set(1,t/r.largo,1),this.borlaPozo.position.set(i.x+n,i.y-t,i.z+.05))}}this.cancelaHuerto&&(this.cancelaHuerto.rotation.y=n.cancelaHuerto.ang+.03*n.cancelaHuerto.tiembla*Math.sin(this.t*60));let i=n.carretilla;this.carretilla.position.set(i.x,0,i.z),this.carretilla.rotation.set(0,i.rumbo,0);let a=n.torre;this.torre.position.set(a.dato.x,0,a.dato.z),this.torre.rotation.set(0,0,0),a.macetas.forEach((e,t)=>{let n=this.macetas[t];qs.set(0,-e.alto/2,0).applyQuaternion(e.q).add(e.p),n.position.set(qs.x-a.dato.x,qs.y,qs.z-a.dato.z),e.estado===`torre`?n.quaternion.copy(this.giroMacetas[t]):n.quaternion.copy(e.q)});let o=n.escoba;if(o.estado===`boca`)this.enBoca.fija(this.escoba,Qs);else if(o.estado!==`manos`||t){if(o.estado===`manos`){let e=this.quien(o.dato.nombre),t=o.manos,n=Math.sin(t.rumbo),r=Math.cos(t.rumbo),i,a;if(e){let t=e.mano(0,qs),s=e.mano(1,Js);i=e.cuelgan?s:t.y>=s.y?t:s;let c=t.y>=s.y?s:t,l=c.x-i.x,u=c.z-i.z,d=Math.hypot(l,u);d<.03||e.cuelgan?(l=n,u=r):(l/=d,u/=d);let f=e.cuelgan?i.y+.06:o.largo-.05,p=Math.sqrt(Math.max(0,f*f-i.y*i.y));a=Xs.set(i.x+l*p,0,i.z+u*p)}else i=qs.set(t.x,t.y,t.z),a=Xs.set(t.x+n*.45,0,t.z+r*.45);this.escoba.position.copy(a),Ys.copy(i).sub(a).normalize(),this.escoba.quaternion.setFromUnitVectors($s,Ys),e&&this.enMano.transito(this.escoba,e,i===qs?0:1,!0,!0)}else this.escoba.position.set(o.x,o.estado===`suelo`?.03:0,o.z),this.escoba.quaternion.setFromAxisAngle($s,o.rumbo).multiply(Zs.setFromAxisAngle(ec,o.inclina))}o.estado!==`manos`&&(this.enBoca.transito(this.escoba,o.estado===`boca`,e),o.estado!==`boca`&&this.enMano.transito(this.escoba,null,1,!1,t)),this.bocados.value=n.periodico.bocados<this.bocados.value?n.periodico.bocados:Math.min(n.periodico.bocados,this.bocados.value+e*9);let s=this.quien(n.periodico.dato.nombre);if(!(n.periodico.enManos&&s&&!t)){if(n.periodico.enManos&&s){let e=s.mano(0,qs),t=s.mano(1,Js);this.periodico.position.addVectors(e,t).multiplyScalar(.5),this.periodico.position.y+=.03,this.periodico.quaternion.setFromAxisAngle($s,s.rumbo),n.anselmo.periodicazo&&this.periodico.quaternion.multiply(Zs.setFromAxisAngle(ec,.6-.75*Math.sin(n.anselmo.t*14))),this.enMano.transito(this.periodico,s,1,!0,!0)}else this.periodico.position.copy(this.periodicoReposo.p),this.periodico.quaternion.copy(this.periodicoReposo.q),this.enMano.transito(this.periodico,null,1,!1,t)}}},ic={pillada:1.9,suspiro:2.1},ac={anselmo:{boca:[[`calcetin`,`¡Mis calcetines!`],[`prenda`,`¡La colada!`],[`sabana`,`¡La colada!`],[`pasamontanas`,`¡Eso no es tuyo!`],[`cubo`,`¡El cubo, no!`],[`periodico`,`¡El periódico de hoy!`],[`escoba`,`¡Suelta la escoba!`],[`maceta`,`¡Los geranios!`],[`boina`,`¡Mi boina!`],[`gallina`,`¡Suelta a la Pepa!`],[`chorizo`,`¡Los chorizos!`],[`mantel`,`¡El mantel bueno!`],[`almohada`,`¡Mi almohada!`]],alto:`¡Baja de ahí!`,pillada:[`¡Terrible!`,`¡Quieta ahí!`,`¡Serás…!`,`¡Ya estamos!`],zona:{casa:[`¡Ni la siesta!`,`¡Fuera de casa!`],era:[`¡Delante de todos!`,`¡Hoy no, hombre!`]},harto:[`¡Otra vez tú!`,`¡Me vas a matar!`,`¡Ya ni corro!`],suspiro:[`Ay, señor…`,`Qué cruz…`,`Esta cabra…`,`Y vuelta a empezar…`],fin:`¡¡Terrible!!`},paca:{boca:[[`lechuga`,`¡Mis lechugas!`],[`troncho`,`¡Mis lechugas!`],[`cartel`,`¡Mi cartel!`],[`botas`,`¡Mis botas!`],[`sombrero`,`¡Ese sombrero!`],[`camisa`,`¡Esa camisa!`],[`cesta`,`¡La cesta!`],[`regadera`,`¡La regadera!`],[`azada`,`¡Deja la azada!`],[`mantel`,`¡El mantel, no!`],[`plato`,`¡La vajilla!`],[`chorizo`,`¡Mi matanza!`],[`tarta`,`¡La tarta!`],[`pano`,`¡Mi paño!`]],alto:`¡Abajo ahora mismo!`,pillada:[`¡Bicho malo!`,`¡Como te coja…!`,`¡Cabra loca!`,`¡Ven aquí!`],zona:{huerto:[`¡Fuera de mi huerto!`],casa:[`¡En mi casa, no!`],era:[`¡Que hay visita!`,`¡Hoy no, bonita!`]},harto:[`¡Tú otra vez!`,`¡Te hago caldereta!`,`¡Ay, qué cabra…!`],suspiro:[`Ay, madre…`,`Paciencia, Paca…`,`Con lo que era esto…`,`Qué animal…`],fin:`¡¡Ay, mi madre!!`}};function oc(e,t,n){let r=ac[e];if(!r)return``;if(t===3)return r.harto[0];if(t===5)return r.harto[1];if(t>=8&&t%3==2)return r.harto[2];if(n.enBoca){let e=r.boca.find(([e])=>n.enBoca.startsWith(e));if(e)return e[1]}if(n.alto>.6)return r.alto;let i=[...r.zona[n.zona]??[],...r.pillada];return i[(t-1)%i.length]}function sc(e,t){let n=ac[e];return n?n.suspiro[(t-1)%n.suspiro.length]:``}var cc=new Set([`persigue`,`respingo`,`protesta`,`echa`]),lc=class{de=new Map;gritoNuevo=0;grita(e){this.gritoNuevo=e;for(let t of this.de.values())t.grito=e}pilladas(e){return this.de.get(e)?.pilladas??0}texto(e,t,n){let r=this.de.get(e.nombre);if(r||this.de.set(e.nombre,r={signo:``,dice:``,queda:0,pilladas:0,suspiros:0,grito:this.gritoNuevo}),r.grito>0&&ac[e.nombre])return r.grito-=n,ac[e.nombre].fin;if(e.signo!==r.signo){let n=r.signo;r.signo=e.signo,r.dice=``,r.queda=0,e.signo===`!`&&cc.has(e.estado)&&n!==`!`?(r.dice=oc(e.nombre,++r.pilladas,t),r.queda=ic.pillada):e.signo===`uf`&&(r.dice=sc(e.nombre,++r.suspiros),r.queda=ic.suspiro)}return r.queda>0&&r.dice?(r.queda-=n,r.dice):e.signo}},uc=new q,dc=new q,fc=new q,pc=new q,mc=new q,hc=new q,gc=new q,_c=new q,vc=new q,yc=new Ee,bc=new Ee,xc=new Ee,Sc=new wt,Cc=new wt,wc=new wt;function Tc(e,t=0,n=0,r=0,i=0,a=0,o=0){return e.makeRotationY(r*u),n&&e.multiply(wc.makeRotationZ(-n*u)),t&&e.multiply(Cc.makeRotationX(t*u)),e.setPosition(i,a,o),e}var Ec=class{nombres;padre=[];cabeza=[];cola=[];L=[];G=[];indice=new Map;constructor(e){this.nombres=e.map(e=>e.nombre),e.forEach((e,t)=>this.indice.set(e.nombre,t));for(let t of e)this.padre.push(t.padre?this.i(t.padre):-1),this.cabeza.push(new q().fromArray(t.cabeza)),this.cola.push(new q().fromArray(t.cola)),this.L.push(new wt),this.G.push(new wt)}i(e){let t=this.indice.get(e);if(t===void 0)throw Error(`No hay hueso «${e}»`);return t}reposo(){for(let e of this.L)e.identity()}pon(e,t=0,n=0,r=0,i=0,a=0,o=0){Tc(this.L[e],t,n,r,i,a,o)}globales(){for(let e=0;e<this.L.length;e++){let t=this.cabeza[e],n=this.L[e],r=this.G[e];r.copy(n),uc.copy(t).transformDirection(n).multiplyScalar(t.length());let i=n.elements;r.setPosition(i[12]+t.x-uc.x,i[13]+t.y-uc.y,i[14]+t.z-uc.z);let a=this.padre[e];a>=0&&r.premultiply(this.G[a])}}punto(e,t,n){return n.copy(t).applyMatrix4(this.G[e])}ik(e,t,n,r,i){let a=this.padre[e];a>=0?Sc.copy(this.G[a]).invert():Sc.identity();let o=uc.copy(r).applyMatrix4(Sc),s=dc.copy(i).transformDirection(Sc),c=this.cabeza[e],l=this.cabeza[t],u=gc.subVectors(l,c).length(),d=_c.subVectors(n,l).length();fc.subVectors(o,c);let f=Math.max(Math.abs(u-d)+1e-4,Math.min(u+d-1e-4,fc.length()));fc.normalize();let p=(u*u-d*d+f*f)/(2*f),m=Math.sqrt(Math.max(0,u*u-p*p));pc.copy(s).addScaledVector(fc,-s.dot(fc)),pc.lengthSq()>1e-10?pc.normalize():pc.set(fc.y,fc.z,fc.x).cross(fc).normalize(),mc.copy(c).addScaledVector(fc,p).addScaledVector(pc,m),hc.copy(c).addScaledVector(fc,f),yc.setFromUnitVectors(gc.normalize(),vc.subVectors(mc,c).normalize()),_c.applyQuaternion(yc).normalize(),bc.setFromUnitVectors(_c,hc.sub(mc).normalize()),this.L[e].makeRotationFromQuaternion(yc),xc.copy(yc).invert().multiply(bc).multiply(yc),this.L[t].makeRotationFromQuaternion(xc)}},Dc=new q,Oc=new q,kc=class{patas;fase=0;holgura=.09;tPaso=.17;pisadas;pasosDados=0;adelantados=0;antX=0;antZ=0;dirX=0;dirZ=1;constructor(e){this.patas=e.map(e=>({casa:e,pos:new q,desde:new q,hasta:new q,aire:!1,u:0,reloj:!1,listo:!1,sal:{pos:new q,alza:0,apoyada:!0}})),this.pisadas=this.patas.map(e=>e.sal)}casaMundo(e,t,n,r,i,a=0){let o=Math.cos(r),s=Math.sin(r),c=e.casa[1]-a;return i.set(t+e.casa[0]*o+c*s,0,n-e.casa[0]*s+c*o)}iniciar(e,t,n,r){for(let i of this.patas)this.casaMundo(i,e,t,n,i.pos),r(i.pos),i.desde.copy(i.pos),i.hasta.copy(i.pos),i.aire=i.reloj=i.listo=!1,i.u=0,i.sal.pos.copy(i.pos),i.sal.alza=0,i.sal.apoyada=!0;this.antX=e,this.antZ=t}paso(t,n,i,a,o,s){let c=t-this.antX,l=n-this.antZ;this.antX=t,this.antZ=n;let u=Math.hypot(c,l),d=(a>0?u/a:0)>.12;u>1e-6&&(this.dirX=c/u,this.dirZ=l/u);let f=d?u/o.zancada:0;this.fase=(this.fase+f)%1;let p=0;for(let e of this.patas)e.aire&&p++;let m=this.patas.length===2?1:2;for(let c=0;c<this.patas.length;c++){let l=this.patas[c],u=this.casaMundo(l,t,n,i,Dc,o.atras??0),h=(this.fase+o.turnos[c])%1,g=Oc.subVectors(l.pos,u).setY(0).length(),_=!0;if(!l.aire&&o.caderas&&o.largo){let e=o.caderas[c],t=Math.max(.05,e.y-l.pos.y-(o.menudillo??0)-(o.cede??0));_=Math.hypot(e.x-l.pos.x,t,e.z-l.pos.z)<=o.largo}if(d&&!l.reloj){if(l.aire){l.u+=f/(1-o.apoyo);let e=o.zancada*(1-r(l.u))*(1-o.apoyo);if(l.hasta.copy(u).addScaledVector(Oc.set(this.dirX,0,this.dirZ),o.zancada*o.apoyo*.5+e),s(l.hasta),o.caderas&&o.largo){let t=o.caderas[c],n=t.x+this.dirX*e,r=t.z+this.dirZ*e,i=Math.max(.05,t.y-l.hasta.y-(o.menudillo??0)-(o.cede??0)*.5),a=Math.sqrt(Math.max(4e-4,o.largo*o.largo-i*i))*.9,u=Math.hypot(l.hasta.x-n,l.hasta.z-r);u>a&&(l.hasta.x=n+(l.hasta.x-n)*a/u,l.hasta.z=r+(l.hasta.z-r)*a/u,s(l.hasta))}l.u>=1&&(l.aire=!1,l.pos.copy(l.hasta),p--)}else h>=o.apoyo&&!l.listo||!_?(this.pasosDados++,_||this.adelantados++,l.aire=!0,l.listo=h>=o.apoyo,l.u=h>=o.apoyo?(h-o.apoyo)/(1-o.apoyo):0,(l.u>.5||!_)&&(l.u=0),l.desde.copy(l.pos),l.hasta.copy(u),p++):h<o.apoyo&&(l.listo=!1,g>o.zancada*.75+.25&&(l.aire=!0,l.reloj=!0,l.u=0,l.desde.copy(l.pos),p++))}else l.aire?(l.reloj=!0,l.u+=a/this.tPaso,l.hasta.copy(u),s(l.hasta),l.u>=1&&(l.aire=l.reloj=!1,l.pos.copy(l.hasta),p--)):(!_||g>this.holgura&&p<m&&!d)&&(l.aire=l.reloj=!0,l.u=0,l.desde.copy(l.pos),l.hasta.copy(u),p++),l.listo=!1;let v=l.sal;if(l.aire){let t=r(l.u),n=Math.sin(Math.PI*t);v.pos.lerpVectors(l.desde,l.hasta,e(t)),v.pos.y+=o.alza*n*(l.reloj?.6:1),v.alza=n,v.apoyada=!1}else v.pos.copy(l.pos),v.alza=0,v.apoyada=!0}return this.pisadas}},Ac=[`di`,`dd`,`ti`,`td`],jc=[.25,.75,0,.5],Mc=[.5,1,0,.5],Nc=[.5,.62,0,.12],Pc=new q,Fc=new q,Ic=new q,Lc=new q,Rc=new q,zc=new wt,Bc=new Ee,Vc=new q(0,1,0),Hc=class{esq;marcha;x=0;y=0;z=0;rumbo=0;mira=new q;pesoMira=0;polvo=[];pisadas=[];boca=new q;morro=new Ee;tCoge=9;cogeBaja=0;tSuelta=9;peso=0;llevando=0;tumbada=0;revuelca=0;agachada=0;agacha={cuello:0,cabeza:0,baja:0};asomada=0;aso=0;ag=0;deManos=0;manos={cuerpo:0,cuello:0,cabeza:0,meneo:0,vaiven:1.6,di:[0,0,0],dd:[0,0,0]};dm=0;tumba=0;revol=0;patinaMax=0;patinaSuma=0;apoyos=0;h={};pat=[];g={zancada:.8,apoyo:.6,alza:.1,turnos:[0,0,0,0],largo:0,menudillo:0,cede:.07};mu={oreja_i:new x(150,9),oreja_d:new x(150,9.5),barba:new x(120,7),cencerro:new x(90,5),cola:new x(140,9),giro:new x(150,21),alza:new x(150,21),ladeo:new x(120,16),lomo:new x(140,18),empuje:new x(110,14)};cabAnt=new q;velAnt=new q;pies=Ac.map(()=>new q);caderas=Ac.map(()=>new q);alzas=[0,0,0,0];cunas=[0,0,0,0];apoyadas=[!0,!0,!0,!0];vel=0;baja=0;vAnt=0;t=0;parpadeo=2;quieta=0;curiosa={giro:0,alza:0,hasta:0};oreja={t:9,lado:0,sig:3};rascaFase=0;tFesteja=99;camara=new q;enAire=!1;tAterrizaAnt=99;azar=new S(7);iniciada=!1;constructor(e){this.esq=new Ec(e.huesos);for(let e of this.esq.nombres)this.h[e]=this.esq.i(e);let t=[];for(let n of Ac){let[,,r,i]=e.patas[n];this.pat.push({a:this.h[`pata_${n}_a`],b:this.h[`pata_${n}_b`],c:this.h[`pata_${n}_c`],fin:new q().fromArray(i),menudillo:new q().fromArray(r),padre:this.esq.padre[this.h[`pata_${n}_a`]],delante:n[0]===`d`}),t.push([i[0],i[2]])}this.marcha=new kc(t);let n=this.pat[0];this.g.largo=(this.esq.cabeza[n.a].distanceTo(this.esq.cabeza[n.b])+this.esq.cabeza[n.b].distanceTo(n.menudillo))*.985,this.g.menudillo=n.menudillo.y-n.fin.y}festeja(){this.tFesteja=0}recoge(e){this.tCoge=0,this.cogeBaja=r(1-e/.5)}deja(){this.tSuelta=0}alMundo(e,t){let n=Math.cos(this.rumbo),r=Math.sin(this.rumbo);return t.set(this.x+e.x*n+e.z*r,this.y+e.y,this.z-e.x*r+e.z*n)}alPersonaje(e,t){let n=Math.cos(this.rumbo),r=Math.sin(this.rumbo),i=e.x-this.x,a=e.z-this.z;return t.set(i*n-a*r,e.y-this.y,i*r+a*n)}paso(a,s,c){let l=this.esq,d=this.h,f=this.mu;this.t+=s;let p=this.t;this.polvo.length=0,this.pisadas.length=0,this.x=a.x,this.y=a.y,this.z=a.z,this.rumbo=a.rumbo;let g=e=>c.planta(e,a.x,a.z,a.y);this.iniciada||=(this.marcha.iniciar(a.x,a.z,a.rumbo,g),!0);let _=Math.hypot(a.vx,a.vz);this.vel=o(this.vel,_,18,s);let v=this.vel,y=r((_-this.vAnt)/Math.max(s,.001),-40,40);this.vAnt=_,this.quieta=v<.1&&a.modo===`libre`?this.quieta+s:0;let x=h(v,.9,1.7),S=h(v,2.7,3.7),C=this.g;for(let e=0;e<4;e++)C.turnos[e]=n(n(jc[e],Mc[e],x),Nc[e],S);C.zancada=n(n(.5,.72,x),1.5,S),C.apoyo=n(n(.62,.46,x),.3,S),C.alza=n(n(.075,.12,x),.17,S);let w=this.marcha.fase,T=r(v/1.6)*(1-S),E=-.05-.012*T+.016*T*Math.cos(4*Math.PI*w),D=1.5*T*Math.sin(4*Math.PI*w+.6),O=2.2*T*Math.sin(2*Math.PI*w);E+=S*(.03*Math.sin(2*Math.PI*w+2.4)-.03),D+=S*7*Math.sin(2*Math.PI*w+.9);let k=-4*S,A=6*S,j=1,M=0,N=0,P=0,F=0,I=0,L=f.ladeo.paso(r(a.giroVel*v*1.5,-16,16),s),ee=f.lomo.paso(r(a.giroVel*3.2,-17,17),s),te=f.empuje.paso(r(-y*.45,-9,9),s);O+=L,D+=te;let R=0,ne=0,re=this.pesoMira*(1-.6*S)*(a.modo===`embiste`?0:1);if(re>.01){this.alPersonaje(this.mira,Rc);let e=Rc.x,t=Rc.y-.98,n=Rc.z-.27;R=r(Math.atan2(e,n)/u,-85,85)*re,ne=r(-Math.atan2(t,Math.hypot(e,n))/u,-40,40)*re}a.quiere>0&&a.modo===`libre`&&(R+=r(i(a.rumboDeseado-a.rumbo)/u,-70,70)*.65*(1-re*.6)),this.quieta>2.2&&re<.3&&(p>this.curiosa.hasta&&(this.curiosa.giro=this.azar.entre(-60,60),this.curiosa.alza=this.azar.entre(-14,10),this.curiosa.hasta=p+this.azar.entre(1.1,2.8)),R+=this.curiosa.giro,ne+=this.curiosa.alza),this.tFesteja+=s;let ie=0;if(this.tFesteja<1.5&&a.modo!==`embiste`&&a.modo!==`carga`){ie=e(h(this.tFesteja,.15,.32))*(1-e(h(this.tFesteja,1.1,1.45))),this.alPersonaje(this.camara,Rc);let t=Math.atan2(Rc.x,Rc.z-.27),i=ie*(1-h(Math.abs(t),1.9,2.5))*(1-.5*S);R=n(R,r(t/u,-85,85),i),ne=n(ne,-16,i)}let z=a.modo===`carga`?e(h(a.tModo,0,.2))*(.75+.25*a.carga):0;if(z>0&&(k+=40*z,A+=24*z,D+=11*z+.5*a.carga*Math.sin(p*46),E+=.01*z-.03*a.carga,M+=40*z,F=.1*z+.06*a.carga,j=1-.3*z,N=-14*z),a.modo===`embiste`&&(k+=34,A+=30,E-=.04,D+=6,M+=30,j=.75,N=-24),a.tGolpe<1.2){let e=a.tGolpe,t=a.fuerzaGolpe,n=Math.exp(-e/.21)*Math.cos(e/.108)*h(e,0,.06);if(a.golpeDuro){let i=Math.exp(-e/.4);k+=18*t*Math.exp(-e/.12)-10*n*t,A+=-20*n*t,O+=7*t*i*Math.sin(e*19),R+=16*t*i*Math.sin(e*13),E+=-.04*t*Math.exp(-e/.15),j*=1-r(1.6*i),N+=30*i*Math.sin(e*24)}else k+=-38*n*t,A+=-30*n*t,D+=-9*t*Math.exp(-e/.167),E+=.05*t*Math.exp(-e/.146)}if(a.bala>=0){let t=e(h(a.bala,0,.09))*(1-e(h(a.bala,a.balaFin-.1,a.balaFin))),n=h(a.bala,.5,1.2);k+=-30*t-8*n*t,A+=-22*t+2.5*t*Math.sin(p*60),P=Math.max(P,t*(.85+.15*Math.sin(p*52))),N+=-24*t,M+=26*t,D+=-3*t,j*=1-.85*n*t,R*=1-.5*t,ne*=1-t}let B=e(a.buena);if(B>0){let t=Math.sin(p*17)*B,n=e(h(p*.45%1,.62,.72))*(1-e(h(p*.45%1,.88,.97)))*B*(this.pesoMira>.05);k+=(72+5*t)*B-34*n,A+=(10-7*t)*B-6*n,D+=5*B,E+=-.03*B,j*=1-.55*B*(1-n),P=Math.max(P,.22*B*Math.max(0,t)),I+=18*Math.sin(p*21.6)*B,R*=1-B*(1-n*.9),ne*=1-B}if(a.sacude>0){let e=Math.min(1,a.sacude/.4);R+=26*Math.sin(p*42)*e,N+=28*Math.sin(p*42+1.2)*e,I+=34*Math.sin(p*42+2.1)*e}if(a.modo===`muerde`){let t=a.tModo,n=e(h(t,0,.1))*(1-e(h(t,.16,.3)));k+=16*n,A+=-12*n,E+=-.01*n,P=Math.max(P,e(h(t,0,.08))*(1-h(t,.1,.13)))}a.enBoca&&(P=Math.max(P,.3)),this.llevando=b(this.llevando,a.enBoca&&!a.tira?1:0,s/.25),this.tCoge+=s,this.tSuelta+=s;let ae=0;if(this.llevando>0){let t=e(this.llevando)*(1-B),n=this.peso,r=(-13+17*n)*t+(1.5+3*n)*T*Math.sin(4*Math.PI*w+2.2)*t,i=(7-3*n)*t;k+=r,A+=i,ae+=r+i,M+=16*t*(1-n)}if(this.tCoge<.45){let t=e(h(this.tCoge,0,.06))*(1-e(h(this.tCoge,.09,.36)))*this.cogeBaja;k+=62*t,A+=6*t,E+=-.025*t,D+=4*t}if(this.tSuelta<.3){let t=e(h(this.tSuelta,0,.06))*(1-e(h(this.tSuelta,.08,.28)));k+=15*t,A+=9*t,P=Math.max(P,.75*(1-h(this.tSuelta,.06,.22)))}let oe=0,se=0;if(a.modo===`salto`)se=r(a.tModo/a.salto.dur),oe=Math.sin(Math.PI*se),D+=n(-20,14,e(se)),k+=-10*oe,N+=-20*oe,M+=30*oe;else if(a.modo===`brinco`)se=r(a.brinco.t/(2*a.brinco.vy0/m.gravedad)),oe=Math.sin(Math.PI*se),D+=n(-22,16,e(se)),k+=-12*oe,N+=-24*oe,M+=34*oe;else if(a.modo===`agacha`){let t=e(r(a.tModo/m.agacha));E+=-.07*t,D+=5*t,k+=10*t,N+=-12*t}else a.modo===`cae`&&(se=r(.4+a.tModo*2),oe=1,D+=n(-6,14,r(a.tModo*3)),N+=30,M+=30);if(a.tAterriza<.5){let e=a.tAterriza;E+=-.075*Math.exp(-e/.07)*Math.cos(e*16),D+=5*Math.exp(-e/.09),k+=14*Math.exp(-e/.08)}ie>0&&(N+=16*ie,M+=30*ie,I+=28*Math.sin(p*25)*ie,O+=2.4*Math.sin(p*25)*ie*(1-T),E+=.018*Math.sin(Math.PI*h(this.tFesteja,.12,.42))),this.parpadeo-=s,this.parpadeo<0&&(this.parpadeo=this.azar.entre(1.6,4.5)),this.parpadeo<.14&&(j*=1-Math.sin(Math.PI*this.parpadeo/.14)),this.quieta>.3&&(E+=.004*Math.sin(p*2.4)),this.oreja.t+=s,this.oreja.t>this.oreja.sig&&(this.oreja.t=0,this.oreja.sig=this.azar.entre(2.5,7),this.oreja.lado=this.azar.uno()<.5?0:1);let ce=this.oreja.t<.32?Math.sin(Math.PI*this.oreja.t/.32)*Math.sin(this.oreja.t*60)*26:0;this.tumba=this.tumbada>0?Math.min(1,this.tumba+s/.7):Math.max(0,this.tumba-s/.5),this.revol=this.revuelca>0?Math.min(1,this.revol+s/.25):Math.max(0,this.revol-s/.3);let le=e(this.tumba),V=e(this.revol);if(le>0&&(E-=.27*le,k+=38*le,A+=12*le,j*=1-.85*le,M*=1-le),V>0&&(E-=.12*V,k+=20*V,A-=10*V,N+=25*V),this.ag+=Math.max(-s/.25,Math.min(s/.2,this.agachada-this.ag)),this.aso=this.asomada>0?Math.min(1,this.aso+s/.12):Math.max(0,this.aso-s/.25),this.ag>0){let t=e(this.ag),n=this.agacha,r=e(this.aso);E+=n.baja*t*(1-.9*r),k+=n.cuello*t*(1-r)-72*r*t,A+=n.cabeza*t*(1-r)+50*r*t,N+=-14*t*(1-r)+18*r,r>0&&(P=Math.max(P,.25+.3*Math.abs(Math.sin(p*14))*r))}this.dm=this.deManos>0?Math.min(1,this.dm+s/.35):Math.max(0,this.dm-s/.35);let ue=e(this.dm);if(ue>0){let e=this.manos,t=Math.sin(2*Math.PI*p/e.vaiven)*e.meneo;D+=e.cuerpo*ue,k+=e.cuello*ue,A+=e.cabeza*ue,O+=t*ue,N+=10*ue}l.reposo();let de=-62*r(j);l.pon(d.parpado_i,0,-de,0),l.pon(d.parpado_d,0,de,0),l.pon(d.mandibula,24*r(P)),l.pon(d.cuerpo,D,O,-ee*.45,0,E,-F),l.pon(d.pecho,(k+A-ae)*.07,-O*.6,ee);let fe=f.giro.paso(R,s),pe=f.alza.paso(ne,s),me=e=>{let t=k>0?k*e:k;return l.pon(d.cuello,t*.56+pe*.25,0,fe*.25),l.pon(d.cuello2,t*.44+pe*.25,0,fe*.27),l.pon(d.cabeza,A+pe*.5,fe*.12,fe*.48),l.globales(),l.punto(d.cabeza,l.cola[d.cabeza],Pc).y},he=me(1),ge=.075;if(he<ge&&k>1){let e=me(.6);me(r(1-.4*(ge-he)/Math.max(1e-4,e-he),0,1))}let _e=a.modo===`salto`||a.modo===`cae`||a.modo===`brinco`;if(_e)for(let t=0;t<4;t++){let n=this.pat[t],i=n.delante?Math.sin(Math.PI*r(se*1.25)):Math.sin(Math.PI*r(se*1.25-.25));Pc.copy(n.fin),Pc.y+=(n.delante?.2:.17)*Math.max(0,i),Pc.z+=n.delante?.12*e(se)+.05:-.2*(1-e(se*1.4)),this.alMundo(Pc,this.pies[t]),this.alzas[t]=Math.max(0,i)*.8,this.apoyadas[t]=!1}else{this.enAire&&this.marcha.iniciar(a.x,a.z,a.rumbo,g),l.globales();for(let e=0;e<4;e++)this.alMundo(l.punto(this.pat[e].padre,l.cabeza[this.pat[e].a],Pc),this.caderas[e]);C.caderas=this.caderas,C.atras=F;let i=this.marcha.paso(a.x,a.z,a.rumbo,s,C,g);for(let e=0;e<4;e++)i[e].apoyada&&!this.apoyadas[e]&&this.pisadas.push({fuerza:r(.3+v/4)}),this.pies[e].copy(i[e].pos),this.alzas[e]=i[e].alza,this.apoyadas[e]=i[e].apoyada;if(a.modo===`carga`&&a.tModo>.16){let r=.42-.12*a.carga,i=this.rascaFase;this.rascaFase=(a.tModo-.16)/r%1;let o=this.rascaFase,s=this.pat[1];if(Pc.copy(s.fin),o<.4){let t=o/.4;Pc.z+=n(-.16,.2,e(t)),Pc.y+=.13*Math.sin(Math.PI*t),this.alzas[1]=Math.sin(Math.PI*t)}else{let e=(o-.4)/.6;Pc.z+=n(.2,-.16,t(e)*.4+e*.6),this.alzas[1]=0}if(this.alMundo(Pc,this.pies[1]),g(Fc.copy(this.pies[1])),this.pies[1].y=Math.max(this.pies[1].y,Fc.y),this.apoyadas[1]=!1,i<.55&&o>=.55){let e=Math.sin(a.rumbo),t=Math.cos(a.rumbo);this.polvo.push({x:this.pies[1].x,y:this.pies[1].y,z:this.pies[1].z,dx:-e,dz:-t,cuanto:.6+.4*a.carga})}let c=this.marcha.patas[1];c.pos.copy(this.pies[1]),c.aire=!1,c.reloj=!1}}if(this.enAire=_e,le>0||V>0)for(let e=0;e<4;e++){let t=this.pat[e];this.alPersonaje(this.pies[e],Lc),Pc.set(t.fin.x*1.05,.03,t.fin.z*.3+(t.delante?-.06:.06)),Fc.set(t.fin.x*1.5,.3,t.fin.z*.55),Lc.lerp(Pc,le).lerp(Fc,V),this.alMundo(Lc,this.pies[e]),this.alzas[e]=.6*Math.max(le,V),this.apoyadas[e]=!1}if(ue>0)for(let e=0;e<4;e++){let t=this.pat[e];if(!t.delante)continue;let n=t.fin.x<0?this.manos.di:this.manos.dd;this.alPersonaje(this.pies[e],Lc),Pc.set(n[0],n[1],n[2]),Lc.lerp(Pc,ue),this.alMundo(Lc,this.pies[e]),this.alzas[e]=.8*ue,this.apoyadas[e]=!1}let ve=0;if(!_e)for(let e=0;e<4;e++){if(!this.apoyadas[e])continue;let t=this.caderas[e],n=this.pies[e],r=t.y-n.y-C.menudillo,i=(t.x-n.x)**2+(t.z-n.z)**2,a=Math.sqrt(Math.max(0,C.largo*C.largo-i));r>a&&(ve=Math.max(ve,r-a))}this.baja=Math.max(Math.min(ve,.09),this.baja-s*.6),this.baja>0&&l.pon(d.cuerpo,D,O,-ee*.45,0,E-this.baja,-F),l.globales();for(let e=0;e<4;e++){let t=this.pat[e];this.alPersonaje(this.pies[e],Pc),l.punto(t.padre,l.cabeza[t.a],Lc);let n=this.apoyadas[e]?r((Lc.z-Pc.z)*2.6,-.5,.75):0,i=55*this.alzas[e]*u+n;this.cunas[e]=i,Fc.subVectors(t.menudillo,t.fin);let a=Math.cos(i),o=Math.sin(i);Pc.set(Pc.x+Fc.x,Pc.y+Fc.y*a-Fc.z*o,Pc.z+Fc.y*o+Fc.z*a),t.delante?Ic.set(0,.15,1):Ic.set(0,.1,-1),l.ik(t.a,t.b,t.menudillo,Pc,Ic)}l.globales();for(let e=0;e<4;e++){let t=this.pat[e],n=l.L[t.c];n.extractRotation(l.G[t.b]).invert(),n.multiply(Tc(zc,this.cunas[e]/u))}l.globales();let ye=this.alMundo(l.punto(d.cabeza,l.cabeza[d.cabeza],Pc),Fc);this.cabAnt.lengthSq()||this.cabAnt.copy(ye);let be=Lc.subVectors(ye,this.cabAnt).divideScalar(Math.max(s,.001)),xe=Pc.subVectors(be,this.velAnt).divideScalar(Math.max(s,.001));this.cabAnt.copy(ye),this.velAnt.copy(be);let Se=r(be.y*26,-45,45);a.deBrinco&&a.tAterriza<this.tAterrizaAnt&&(f.oreja_i.v-=700,f.oreja_d.v-=700,f.cencerro.v+=900),this.tAterrizaAnt=a.tAterriza;let Ce=r((xe.x*Math.sin(a.rumbo)+xe.z*Math.cos(a.rumbo))*1.6,-50,50),we=r((be.x*Math.cos(a.rumbo)-be.z*Math.sin(a.rumbo))*14,-30,30);l.pon(d.oreja_i,0,-(f.oreja_i.paso(Se,s)+N+(this.oreja.lado===0?ce:0))+we*.4,0),l.pon(d.oreja_d,0,f.oreja_d.paso(Se,s)+N+(this.oreja.lado===1?ce:0)+we*.4,0);let Te=k+pe*.5;l.pon(d.cencerro,f.cencerro.paso(Ce-Te*.9,s),-we*.5,0),l.pon(d.barba,f.barba.paso(Ce*.8-A*.5-Te*.25,s),-we*.6,0),l.pon(d.cola,-f.cola.paso(M+T*25+S*34,s),0,I+ee*-.8),l.globales();for(let e=0;e<4;e++){if(!this.apoyadas[e]||_e)continue;let t=this.pat[e];this.alMundo(l.punto(t.c,t.fin,Pc),Fc);let n=Fc.distanceTo(this.pies[e]);n>this.patinaMax&&(this.patinaMax=n),this.patinaSuma+=n,this.apoyos++}this.alMundo(l.punto(d.mandibula,Pc.copy(l.cola[d.mandibula]),Fc),this.boca),this.morro.setFromRotationMatrix(l.G[d.cabeza]).premultiply(Bc.setFromAxisAngle(Vc,this.rumbo))}},Uc=new q,Wc=new q,Gc=new q,Kc=new wt,qc=new wt,Jc=1.795,Yc=new Set([`sale`,`vuelve`,`abre`,`cierraPuerta`,`mira`,`aPorGorro`,`reclama`,`sinGorro`,`aPorBotas`]),Xc=.085,Zc={mira:.5,vuelta:1.9,camino:4.3},Qc=class{esq;marcha;x=0;y=0;pieBajo=1/0;z=0;rumbo=0;cubo=new wt;signoY=2.32;patinaMax=0;sienta=0;h={};g={zancada:.5,apoyo:.58,alza:.16,turnos:[0,.5],largo:0,menudillo:0,cede:0};caderas=[new q,new q];piernaX;dzAnt=0;atrasAnt=0;manos=[new q,new q];fin=[new q,new q];mCab=new x(110,14);mGiro=new x(90,14);t=0;iniciada=!1;xAntes=0;zAntes=0;tob;cadera;alto;atrasSienta=.3;bajaSienta=.42;constructor(e){this.esq=new Ec(e.huesos);for(let e of this.esq.nombres)this.h[e]=this.esq.i(e);this.tob=e.tobillo,this.cadera=this.esq.cabeza[this.esq.i(`cadera`)].y;let t=this.esq.i(`cabeza`);this.alto=this.esq.cola[t].y+.2;let n=e.pierna+.02;this.marcha=new kc([[-n,0],[n,0]]);let r=this.esq.i(`pierna_i_a`),i=this.esq.i(`pierna_i_b`);this.g.largo=(this.esq.cabeza[r].distanceTo(this.esq.cabeza[i])+this.esq.cabeza[i].distanceTo(this.esq.cola[i]))*.985,this.g.menudillo=this.tob,this.g.cede=Xc,this.g.caderas=this.caderas,this.piernaX=Math.abs(this.esq.cabeza[r].x),this.marcha.holgura=.11,this.marcha.tPaso=.22;for(let e=0;e<2;e++)this.fin[e].copy(this.esq.cola[this.h[`brazo_${e?`d`:`i`}_b`]]).add(Uc.set(0,-.03,.005))}duerme=0;endereza=0;pide=[{p:new q,peso:0,vida:0},{p:new q,peso:0,vida:0}];cuelgan=!1;alcanza(e,t,n){let r=this.pide[e];r.p.copy(t),r.peso=n,r.vida=.13}mano(e,t){let n=this.h[`brazo_${e?`d`:`i`}_b`];this.esq.punto(n,this.esq.cola[n],t);let r=Math.cos(this.rumbo),i=Math.sin(this.rumbo),a=t.x,o=t.z;return t.set(a*r+o*i+this.x,t.y+this.y,-a*i+o*r+this.z)}alPersonaje(e,t){let n=Math.cos(this.rumbo),r=Math.sin(this.rumbo),i=e.x-this.x,a=e.z-this.z;return t.set(i*n-a*r,e.y-this.y,i*r+a*n)}paso(t,i,a){let o=this.esq,s=this.h;this.t+=i;let c=this.t,l=t.estado,f=t.t;t.asiento&&(this.atrasSienta=t.asiento.atras,this.bajaSienta=this.cadera-(t.asiento.alto+.09)),this.signoY=this.alto+.32-this.bajaSienta*e(this.sienta),this.x=t.x,this.z=t.z,this.rumbo=t.rumbo,this.y=a?Math.min(a(t.x,t.z),this.pieBajo):0;let p=a?e=>{e.y=a(e.x,e.z)}:e=>{e.y=0};this.iniciada&&Math.hypot(t.x-this.xAntes,t.z-this.zAntes)>1.5&&(this.iniciada=!1),this.xAntes=t.x,this.zAntes=t.z,this.iniciada||=(this.marcha.iniciar(t.x,t.z,t.rumbo,p),!0);{let e=Math.cos(t.rumbo),i=Math.sin(t.rumbo),a=this.y+this.cadera+this.dzAnt,o=r((t.vel-1.3)/1.4);this.g.zancada=r(.52+.4*t.vel,.62,1.5),this.g.apoyo=n(.6,.5,o),this.g.alza=n(.11,.2,o);for(let n=0;n<2;n++){let r=(n?1:-1)*this.piernaX,o=this.atrasAnt;this.caderas[n].set(t.x+r*e+o*i,a,t.z-r*i+o*e)}}let m=this.marcha.paso(t.x,t.z,t.rumbo,i,this.g,p),_=2*Math.PI*this.marcha.fase,v=_-.6*Math.PI;this.pieBajo=Math.min(m[0].pos.y,m[1].pos.y),a&&(this.y=Math.min(this.y,this.pieBajo));let y=-.03+.008*Math.sin(c*2.9),b=-4,x=2*Math.sin(c*1.7),S=0,C=-12+4*Math.sin(c*2.6),w=3,T=6*Math.sin(c*1.2),E=this.manos;E[0].set(-.17+.03*Math.sin(c*5),1.71+.02*Math.sin(c*8),.42),E[1].set(.12,1.68+.035*Math.sin(c*6.5+1),.41);let D=1,O=0,k=0,A=0,j=-.5,M=1;this.sienta=Math.max(0,Math.min(1,this.sienta+(t.sentado?i/.5:-i/.4)));let N=0;t.pesoMira>.01&&(Uc.set(t.miraX,0,t.miraZ),this.alPersonaje(Uc,Wc),N=r(Math.atan2(Wc.x,Wc.z)/u,-105,105)*t.pesoMira);let P=t.vel>.2;if(l===`anda`||l===`aPorBotas`||(l===`mosqueado`||Yc.has(l))&&P||l===`recoge`&&P&&!t.llevando){if(D=0,y=-.012,b=3+2*r(t.vel-1.2),x=-1.8*Math.sin(_),S=5*Math.sin(v),C=2,T=(l===`mosqueado`?N*.7:0)-3*Math.sin(v),t.alBrazo){let e=Math.sin(2*Math.PI*this.marcha.fase);D=1,b=5,x=-5+2*e,E[0].set(-.34,.98+.03*e,.1+.1*e),E[1].set(.3,1+.012*e,-.12),j=-.6,M=1.4}}else if(l===`numero`&&t.gesto===`clava`){let t=Qa(f),r=e(h(f,Ka.golpes[Ka.golpes.length-1]+.25,Ka.clava));b=n(20+5*t,-3,r),x=0,C=n(16,2,r),w=0,T=0,E[0].set(n(-.06,-.19,r),n(.84,1,r),n(.5,.02,r)),E[1].set(n(.12,.19,r),n(1.22-.3*t,1,r),n(.42+.06*t,.02,r)),r>.5&&(E[0].x=-.19,j=-.1,M=2.5)}else if(l===`numero`&&t.gesto===`senala`){let e=Math.sin(f*11);b=12+3*e,x=0,S=N*.3,C=12+4*e,w=0,T=N*.6,E[0].set(-.19,1,.02),E[1].set(.16,1.2+.14*e,.56),j=-.1,M=2.2}else if(l===`rine`){if(t.rinendo){let e=Math.sin(t.tRine*10.5);b=17+5*e,x=0,C=16+6*e,w=0,T=0;let n=+(-Math.sin(t.rumbo)>=0),r=n?1:-1;E[1-n].set(-r*.2,1,.02),E[n].set(r*.15,1.24+.17*e,.5+.05*e),j=-.1,M=2.2}else P?(b=6,x=3*Math.sin(2*Math.PI*this.marcha.fase),C=10,w=0,T=N*.6,E[0].set(-.2,1,.02),E[1].set(.2,1,.02),j=-.1,M=2.5):(b=4,x=0,S=N*.3,C=12,w=0,T=N*.65,E[0].set(-.22,.88,.05),E[1].set(.06,1.55,.2))}else if(l===`lee`||l===`agujero`){let t=Math.max(0,Math.sin(c*.7))**12,n=-this.atrasSienta*e(this.sienta);b=6,x=0,C=16,w=0,T=4*Math.sin(c*.4)+N*.6;let r=1-this.bajaSienta+.42;if(E[0].set(-.26,r,n+.36+.02*t),E[1].set(.26,r+.03*t,n+.36),l===`agujero`){let t=e(Math.min(1,f/.3)),i=Math.max(0,1-f/.5)*Math.sin(f*40)*.02;b=6+9*t,C=16-20*t,T=9*Math.sin(Math.max(0,f-.9)*4.2)*(f>.9),E[0].set(-.26,r+.17*t+i,n+.36+.05*t),E[1].set(.26,r+.17*t-i,n+.36+.05*t)}}else if(l===`barre`){let e=Math.sin(c*3.2);y=-.008,b=8,x=9*e,C=8+2*Math.abs(e),T=-4*e,E[0].set(-.03+.06*e,1.06,.22),E[1].set(.06+.13*e,.84+.015*e,.38)}else if(l===`riega`){let e=Math.sin(c*1.6);b=16,x=4*e,C=22,T=0,E[0].set(-.18,.9,.2),E[1].set(.12+.06*e,.82+.05*e,.5)}else if(l===`cava`){let e=Math.max(0,Math.sin(c*2.4));b=12+18*e,x=0,C=14+6*e,T=0,E[0].set(-.04,n(1.25,.7,e),n(.25,.45,e)),E[1].set(.05,n(1.05,.55,e),n(.32,.5,e))}else if(l===`sienta`){let r=-this.atrasSienta*e(this.sienta),a=Math.max(0,Math.sin(c*.5))**8;b=-6,x=0,C=-4,w=0,T=3*Math.sin(c*.3)+N*.6;let o=1-this.bajaSienta+.1;if(E[0].set(-.17,o,r+.38),E[1].set(n(.17,.22,a),n(o,1.45+.05*Math.sin(c*9),a),n(r+.38,.25,a)),t.dormita){let t=c%4.2/4.2,a=e(Math.min(1,t/.8)),s=t>.86?Math.sin(Math.PI*(t-.86)/.14):0;this.duerme=Math.min(1,this.duerme+i/.9),b=n(b,8,this.duerme),C=n(C,14+24*a-16*s,this.duerme),T=n(T,5,this.duerme),E[1].set(.1,o+.02,r+.3),E[0].set(-.1,o,r+.3)}else this.duerme=0}else if(l===`cosecha`){let e=Math.max(0,Math.sin(c*2.1));b=26,x=6*e,C=18,T=0,E[0].set(-.24,.72,.18),E[1].set(.14,n(.62,.95,e),n(.5,.36,e))}else if(l===`vacia`){let r=e(Math.min(1,f/1.2));b=14+10*r,C=16,T=0,E[0].set(-.16,n(.8,.95,r),.42),E[1].set(.16,n(.8,.62,r),.42);let i=t.pasmo;if(i>0){let t=e(h(i,0,Zc.mira)),r=e(h(i,Zc.vuelta,Zc.vuelta+.4)),a=e(h(i,Zc.camino,Zc.camino+.45)),o=r*(1-a)*Math.sin(i*15);b=n(n(n(24,16,t),10,r),0,a),x=0,C=n(n(n(16,34,t),26,r),-4,a),w=0,T=N*.75*a;let s=n(n(.9,1.2,t),1.34,r)+.085*o,c=n(n(.42,.34,t),.5,r);E[0].set(-.2,s,c),E[1].set(.2,s,c),E[0].lerp(Uc.set(-.3,.9,.06),a),E[1].lerp(Uc.set(.11,1.6,.25),a)}}else if(l===`calza`){let e=Math.sin(Math.PI*Math.min(1,f/1.6));b=20+30*e,C=12+8*e,T=0,E[0].set(-.12,n(.85,.42,e),.32),E[1].set(.12,n(.85,.42,e),.32)}else if(l===`mosqueado`||l===`mira`){let e=(e,t,n)=>{let r=Math.min(1,Math.max(0,(e-t)/(n-t)));return r*r*(3-2*r)},t=1-e(f,.12,.45),n=e(f,1.7,2)*(1-e(f,3.5,3.8)),r=e(f,3.6,3.9),i=Math.max(0,1-n-r),a=Math.sin((f-1.8)*2.4)*16*n;b=-2*i+11*n+2*r-9*t,S=N*.3,C=-4*i-2*n+5*r-8*t,T=N*.65+a+9*r,k=.05*t,E[0].set(-.22-.1*t,.88+.12*n+.2*t,.05+.04*n),E[1].set(.06*i+.13*n+(.1+.025*Math.sin(c*22))*r+.14*t,(1.55+.012*Math.sin(f*9))*i+1.8*n+(1.86+.02*Math.sin(c*17))*r-.3*t,.2*i+.24*n+.04*r)}else if(l===`echa`&&t.periodicazo){let e=Math.sin(f*14);b=9-5*e,C=2,T=N*.5,E[0].set(-.24,1.32+.3*e,.44-.08*e),E[1].set(.24,1.34+.3*e,.44-.08*e)}else if(l===`persigue`||l===`echa`&&t.t<.4){let e=Math.abs(Math.sin(c*9));b=6,C=0,T=N*.5,E[0].set(-.03-.17*e,1.32,.36),E[1].set(.03+.17*e,1.32,.36)}else if(l===`protesta`||l===`reclama`)b=-6,C=-18,T=N*.4,E[0].set(-.24,.95,.1),E[1].set(.28,1.9+.06*Math.sin(c*14),.22);else if(l===`echa`||l===`cierra`||l===`saca`||l===`sacaUmbral`||l===`jarras`)b=l===`cierra`&&t.t>.2?10:-3,C=4,T=N*.3,E[0].set(-.19,1,.02),E[1].set(.19,1,.02),j=-.1,M=2.5,l===`cierra`&&t.t>.2&&E[1].set(.2,1.05,.5);else if(l===`recoge`){let e=Math.sin(Math.PI*Math.min(1,t.t/.9));b=-6*e+(t.llevando?4:22),C=-8*e+10,T=0;let r=+!t.llevando;E[0].set(-.17,n(.82,.55,r),n(.38,.42,r)),E[1].set(.17,n(.82,.55,r),n(.38,.42,r)),P&&(b=6),t.gesto===`rasca`?(T=12,C=4,b=2,E[0].set(-.17,.82,.3),E[1].set(.1+.025*Math.sin(c*22),1.86+.02*Math.sin(c*17),.04)):t.gesto===`manosCabeza`&&(b=-8,C=-12,T=0,E[0].set(-.13,1.84,.06),E[1].set(.13,1.86,.06))}else if(l===`mojado`){let e=Math.sin(f*30)*Math.max(0,1-f/1.8);b=4,x=14*e,C=-6,T=22*Math.sin(f*30+1)*Math.max(0,1-f/1.8),E[0].set(-.42,1.05+.05*e,.12),E[1].set(.42,1.05-.05*e,.12)}else if(l===`sinGorro`||l===`poneGorro`)b=l===`sinGorro`?-4:2,C=l===`sinGorro`?-10:6,T=0,E[0].set(-.13,1.84,.06),E[1].set(.13,1.86,.06);else if(l===`abre`||l===`cierraPuerta`)b=8,C=6,T=0,E[0].set(-.2,.9,.1),E[1].set(.15,1.02,.5);else if(l===`tiende`){let t=Math.abs(N)/105;C=n(C,2,t),S=N*.35;let r=N>0?0:1;E[r].lerp(Uc.set(r?.3:-.3,1.25,.2),e(t*1.5))}else if(l===`respingo`){let e=Math.sin(Math.PI*r(f/.35));y+=-.07*e,b=-4-12*e,C=-20*e;for(let t=0;t<2;t++)E[t].lerp(Uc.set(t?.5:-.5,1.75,.15),e)}else if(l===`susto`){let e=Math.exp(-f/.29),t=h(f,.17,.5)*(1-h(f,1.75,2.1));y+=-.16*Math.exp(-f/.19)*Math.cos(f/.167),b=n(-4,10,e)+7*Math.sin(f*7.9)*t,x=9*Math.sin(f*7+1)*t,C=6*e,w=0,T=0;let r=h(f,.21,.5),i=g(h(f,0,.17));for(let e=0;e<2;e++){let t=e?1:-1,n=f*10+(e?2.2:0);Uc.set(t*.5,1.62,.12).lerp(Wc.set(t*(.42+.1*Math.cos(n)),1.45+.24*Math.cos(n),.1-.22*Math.sin(n)),r),E[e].lerp(Uc,i)}k=-.07*Math.exp(-f/.125)*Math.cos(f/.075)}else if(l===`levanta`||l===`busca`||l===`quita`){let r=l===`levanta`?e(h(f,0,.5)):1;O=l===`levanta`?e(h(f,.35,.9)):1,b=2,x=0,C=8*O,w=0,T=0;let i=0;l===`quita`&&(i=e(h(f,0,.7)),O=1+1.6*i,b=2+16*e(h(f,.5,1))*(1-e(h(f,1.1,1.5))));for(let a=0;a<2;a++){let o=a?1:-1;Uc.set(o*.235,1.66+.2*Math.min(O,1)+.16*i,.1+.1*Math.min(O,1)),t.cubo||l!==`quita`?E[a].lerp(Uc,r):E[a].set(o*.26,n(1.9,.95,e(h(f,.75,1.2))),.3)}l===`busca`&&(T=N,S=N*.3,t.signo===`!`&&E[1].set(.34,1.5+.09*Math.sin(f*15),.36))}{let r=t.enderezada;this.endereza+=(+(r>=0&&r<d.endereza-.35)-this.endereza)*Math.min(1,i*7);let a=e(this.endereza);if(a>.002){let e=Math.sin(Math.max(0,r-.35)*4.6)*34;b=n(b,-7,a),x=n(x,e*.25,a),C=n(C,-6,a),T=n(T,e,a),E[0].lerp(Uc.set(-.2,.98,-.13),a),E[1].lerp(Uc.set(.13,1.58,.2),a*(l===`cosecha`||l===`riega`?0:1))}}let F=t.cogiendo;if(F){let e=Math.cos(t.rumbo),n=Math.sin(t.rumbo);for(let t=0;t<2;t++){let r=(t?1:-1)*.15;this.alcanza(t,Uc.set(F.cosa.x+r*e,F.cosa.y+.1,F.cosa.z-r*n),F.peso)}}let I=[D,D];this.cuelgan=D===0;let L=0,ee=0;for(let t=0;t<2;t++){let n=this.pide[t];if(n.vida<=0)continue;n.vida-=i;let a=e(r(n.peso));if(a<.002)continue;this.alPersonaje(n.p,Wc);let o=r((.8-Wc.y)/.66)*a;o>L&&(L=o,ee=r((Math.hypot(Wc.x,Wc.z)-.3)/.5)),D===0&&E[t].set((t?1:-1)*.22,this.cadera-.1,.04),E[t].lerp(Wc,a),I[t]=1}L>0&&!t.sentado&&(b=n(b,Math.max(b,(t.vel>.2?56:54)+8*ee),L),C=n(C,-6,L),y-=L*(t.vel>.2?.14:.34)*(1-.3*ee),A-=L*.1*(1-ee));let te=e(this.sienta);if(y+=-this.bajaSienta*te,A+=-this.atrasSienta*te,this.dzAnt=y,this.atrasAnt=A,te<.01){let n=Math.cos(t.rumbo),i=Math.sin(t.rumbo),a=this.g.largo,o=this.y+this.cadera+y,s=0;for(let c=0;c<2;c++){let l=(c?1:-1)*this.piernaX,u=t.x+l*n+A*i,d=t.z-l*i+A*n,f=this.marcha.patas[c];if(m[c].apoyada){let e=Math.hypot(u-f.pos.x,d-f.pos.z);s=Math.max(s,o-(f.pos.y+this.tob+Math.sqrt(Math.max(.01,a*a-e*e))))}else if(!f.reloj){let t=this.g.zancada*this.g.apoyo*.5;s=Math.max(s,e(r((f.u-.3)/.7))*(o-(f.hasta.y+this.tob+Math.sqrt(Math.max(.01,a*a-t*t)))))}}y-=Math.min(s,.10500000000000001)}o.reposo(),o.pon(s.cadera,0,0,0,0,y,A),o.pon(s.torso,b,x,S+this.mGiro.paso(0,i)),o.pon(s.cabeza,this.mCab.paso(C,i),w,T+(l===`tiende`?N*.65:0)),o.globales();for(let e=0;e<2;e++){let n=e?`d`:`i`,i=e?1:-1,a=s[`brazo_${n}_a`],c=s[`brazo_${n}_b`];if(I[e]>0)Gc.set(i*M,-.6,j),o.ik(a,c,this.fin[e],E[e],Gc);else{let n=Math.sin(v+(e?0:Math.PI)),s=r(14+9*t.vel,0,36)*n*r(t.vel/.6);e===1&&t.herramienta?(o.pon(a,3+4*n,i*-9,0),o.pon(c,-8,0,0)):(o.pon(a,s,i*-5,0),o.pon(c,-14-16*Math.max(0,-n)*r(t.vel/.6),0,0))}let l=s[`pierna_${n}_a`],u=s[`pierna_${n}_b`];this.alPersonaje(m[e].pos,Uc),Uc.y+=this.tob,Gc.set(i*.12,0,1),o.ik(l,u,o.cola[u],Uc,Gc)}let R=this.bajaSienta<this.cadera*.2;if(R&&this.sienta>.5)for(let e=0;e<2;e++){let t=e?`d`:`i`,n=8*Math.sin(c*1.9+e*1.7);o.pon(s[`pierna_${t}_a`],-84,0,(e?-1:1)*4),o.pon(s[`pierna_${t}_b`],72+n,0,0)}o.globales();for(let e=0;e<2;e++){let t=e?`d`:`i`,n=o.L[s[`pie_${t}`]];n.extractRotation(o.G[s[`pierna_${t}_b`]]).invert(),n.multiply(Tc(Kc,22*m[e].alza))}o.globales();let ne=R&&this.sienta>.5;for(let e=0;e<2;e++){if(!m[e].apoyada||ne)continue;let t=s[`pierna_${e?`d`:`i`}_b`];o.punto(t,o.cola[t],Uc),this.alPersonaje(m[e].pos,Wc);let n=Math.hypot(Uc.x-Wc.x,Uc.y-(Wc.y+this.tob),Uc.z-Wc.z);n>this.patinaMax&&(this.patinaMax=n)}let re=Math.min(O,1),ie=Math.max(0,O-1);this.cubo.makeRotationY(this.rumbo).setPosition(this.x,this.y,this.z),this.cubo.multiply(o.G[s.cabeza]),this.cubo.multiply(qc.makeTranslation(0,Jc+k+.13*re+.32*ie,.02*re+.12*ie)),this.cubo.multiply(qc.makeRotationZ(Math.PI)),this.cubo.multiply(qc.makeRotationX((-42*re+30*Math.min(ie,1))*u)),this.cubo.multiply(qc.makeTranslation(0,-.19,0))}},$c=class{base;y=0;patinaMax=0;cadera;enSueloAntes=!1;constructor(e){this.base=new Qc(e),this.cadera=this.base.esq.cabeza[this.base.esq.i(`cadera`)].y}get esq(){return this.base.esq}paso(e,t){let n=e.enSuelo;n&&!this.enSueloAntes&&(this.base.iniciada=!1),this.enSueloAntes=n;let r={estado:e.estado===`pinta`?`recoge`:n&&e.vel>.05?`anda`:e.rie>0?`persigue`:`mosqueado`,t:e.t,asiento:null,x:e.x,z:e.z,rumbo:e.rumbo,sentado:!1,pesoMira:n?.3:.85,miraX:e.miraX,miraZ:e.miraZ,vel:n?e.vel:0,llevando:null,cubo:!1,signo:``};if(this.base.paso(r,t),n&&e.estado===`pinta`){this.cuclillas(e.t);return}if(n){this.y=0,this.patinaMax=Math.max(this.patinaMax,this.base.patinaMax);return}this.base.patinaMax=0;let i=this.esq,a=e.estado===`sentado`;this.y=e.y+(a?.06:0)-(a?this.cadera:this.cadera*.9);for(let t of[`i`,`d`]){let n=a?10*Math.sin(e.t*2.2+(t===`i`?0:1.7)):0;i.pon(i.i(`pierna_${t}_a`),a?-85+n*.3:-30,0,0),i.pon(i.i(`pierna_${t}_b`),a?80+n:40,0,0),i.pon(i.i(`pie_${t}`),0,0,0)}i.globales()}cuclillas(e){let t=this.esq,n=Math.sin(e*7);t.pon(t.i(`torso`),24,0,0),t.pon(t.i(`cabeza`),22,6*Math.sin(e*1.3),0);for(let e of[`i`,`d`]){let n=e===`i`?1:-1;t.pon(t.i(`pierna_${e}_a`),-112,0,n*9),t.pon(t.i(`pierna_${e}_b`),138,0,0),t.pon(t.i(`pie_${e}`),-26,0,0)}t.pon(t.i(`brazo_d_a`),-62-4*n,10*n,8),t.pon(t.i(`brazo_d_b`),-18,0,0),t.pon(t.i(`brazo_i_a`),-38,0,-10),t.pon(t.i(`brazo_i_b`),-55,0,0),t.globales();let r=1/0;for(let e of[`i`,`d`]){let n=t.i(`pierna_${e}_b`);r=Math.min(r,t.punto(n,t.cola[n],el).y)}this.y=-r}},el=new q,tl={huesos:[{nombre:`cuerpo`,padre:null,cabeza:[0,.6,-.3],cola:[0,.6,-.02]},{nombre:`pecho`,padre:`cuerpo`,cabeza:[0,.6,-.02],cola:[0,.62,.27]},{nombre:`cuello`,padre:`pecho`,cabeza:[0,.68,.27],cola:[0,.81,.345]},{nombre:`cuello2`,padre:`cuello`,cabeza:[0,.81,.345],cola:[0,.94,.42]},{nombre:`cabeza`,padre:`cuello2`,cabeza:[0,.94,.42],cola:[0,.88,.88]},{nombre:`mandibula`,padre:`cabeza`,cabeza:[0,.925,.57],cola:[0,.845,.85]},{nombre:`oreja_i`,padre:`cabeza`,cabeza:[-.13,1.065,.43],cola:[-.34,.93,.41]},{nombre:`oreja_d`,padre:`cabeza`,cabeza:[.13,1.065,.43],cola:[.34,.93,.41]},{nombre:`parpado_i`,padre:`cabeza`,cabeza:[-.122,1.06,.565],cola:[-.172,1.06,.565]},{nombre:`parpado_d`,padre:`cabeza`,cabeza:[.122,1.06,.565],cola:[.172,1.06,.565]},{nombre:`barba`,padre:`mandibula`,cabeza:[0,.822,.775],cola:[0,.655,.745]},{nombre:`cencerro`,padre:`cuello`,cabeza:[0,.745,.5],cola:[0,.64,.52]},{nombre:`cola`,padre:`cuerpo`,cabeza:[0,.72,-.42],cola:[0,.87,-.53]},{nombre:`pata_di_a`,padre:`pecho`,cabeza:[-.12,.56,.22],cola:[-.12,.285,.238]},{nombre:`pata_di_b`,padre:`pata_di_a`,cabeza:[-.12,.285,.238],cola:[-.12,.088,.214]},{nombre:`pata_di_c`,padre:`pata_di_b`,cabeza:[-.12,.088,.214],cola:[-.12,0,.232]},{nombre:`pata_dd_a`,padre:`pecho`,cabeza:[.12,.56,.22],cola:[.12,.285,.238]},{nombre:`pata_dd_b`,padre:`pata_dd_a`,cabeza:[.12,.285,.238],cola:[.12,.088,.214]},{nombre:`pata_dd_c`,padre:`pata_dd_b`,cabeza:[.12,.088,.214],cola:[.12,0,.232]},{nombre:`pata_ti_a`,padre:`cuerpo`,cabeza:[-.125,.56,-.245],cola:[-.125,.315,-.358]},{nombre:`pata_ti_b`,padre:`pata_ti_a`,cabeza:[-.125,.315,-.358],cola:[-.125,.092,-.302]},{nombre:`pata_ti_c`,padre:`pata_ti_b`,cabeza:[-.125,.092,-.302],cola:[-.125,0,-.274]},{nombre:`pata_td_a`,padre:`cuerpo`,cabeza:[.125,.56,-.245],cola:[.125,.315,-.358]},{nombre:`pata_td_b`,padre:`pata_td_a`,cabeza:[.125,.315,-.358],cola:[.125,.092,-.302]},{nombre:`pata_td_c`,padre:`pata_td_b`,cabeza:[.125,.092,-.302],cola:[.125,0,-.274]}],patas:{di:[[-.12,.56,.22],[-.12,.285,.238],[-.12,.088,.214],[-.12,0,.232]],dd:[[.12,.56,.22],[.12,.285,.238],[.12,.088,.214],[.12,0,.232]],ti:[[-.125,.56,-.245],[-.125,.315,-.358],[-.125,.092,-.302],[-.125,0,-.274]],td:[[.125,.56,-.245],[.125,.315,-.358],[.125,.092,-.302],[.125,0,-.274]]},ojo:[.122,1.06,.565],quijada:[0,.925,.57]},nl=class{camara=new mt(14,16/9,2,220);mira=new q;distancia=v.distancia;zona={x0:-6.2,x1:3.6,z0:-2.3,z1:1.9};centro=new q(-1.4,.3,-.3);lejosDist=null;distanciaJuego=v.distancia;distanciaLejos=v.distanciaLejos;miraAlto=.7;foco=new q;pesoFoco=0;desde=new q;adelanto=new q;lejos=0;lista=!1;guino=0;plano=null;cerca=null;constructor(){let e=v.azimut,t=v.picado;this.desde.set(-Math.sin(e)*Math.cos(t),Math.sin(t),Math.cos(e)*Math.cos(t))}static alMundo(e,t,n){let r=v.azimut,i=Math.cos(r),a=Math.sin(r);n.x=i*e+a*t,n.z=a*e-i*t}tamano(e,t){let n=e/t,r=Math.atan(18/v.lente);this.camara.fov=it.radToDeg(2*Math.atan(Math.tan(r)/Math.max(n,1.2))),this.camara.aspect=n,this.camara.updateProjectionMatrix()}acerca(){this.guino=1}primerPlano(e,t,n,r=2.4,i=12){if(this.pp.t<this.pp.dura-.5&&this.pp.dura-this.pp.t>r){this.pp.x=e,this.pp.y=t,this.pp.z=n;return}let a=this.pp.t<this.pp.dura;this.pp={x:e,y:t,z:n,t:a?Math.min(this.pp.t,.25):0,dura:Math.max(r,.8),cerca:i}}pp={x:0,y:0,z:0,t:9,dura:0,cerca:12};enfoca(e,t,n,r=1){this.foco.set(e,t,n),this.pesoFoco=Math.max(this.pesoFoco,r)}distanciaPara(e,t,n=.92){let r=this.camara.clone(),i=new q,a=a=>(r.position.copy(e).addScaledVector(this.desde,a),r.lookAt(e),r.updateMatrixWorld(),t.every(e=>(i.copy(e).project(r),Math.abs(i.x)<=n&&Math.abs(i.y)<=n))),o=5,s=this.camara.far*.8;if(!a(s))return s;for(let e=0;e<30;e++){let e=(o+s)/2;a(e)?s=e:o=e}return s}paso(e,t){let i=Math.hypot(e.vx,e.vz),a=v.adelanto*r(i/2.2,0,1.6),s=i>.05?e.vx/i*a:0,c=i>.05?e.vz/i*a:0;this.adelanto.x=o(this.adelanto.x,s,2.2,t),this.adelanto.z=o(this.adelanto.z,c,2.2,t);let l=r(e.x+this.adelanto.x,this.zona.x0,this.zona.x1),u=r(e.z+this.adelanto.z*1.4,this.zona.z0,this.zona.z1),d=.55+e.y*this.miraAlto,f=this.distanciaJuego+2.2*r((i-2)/2.3);if(this.pesoFoco>.001){let i=this.pesoFoco*.5,a=Math.hypot(this.foco.x-e.x,this.foco.z-e.z);l=n(l,this.foco.x,i),u=n(u,this.foco.z,i),d=n(d,Math.max(d,this.foco.y*.6),i),f+=this.pesoFoco*r(a-3,0,8)*1.5,this.pesoFoco=Math.max(0,this.pesoFoco-t*.9)}if(this.guino>0){let e=this.guino,n=1-e;f-=2.2*Math.min(1,n/.16)*Math.min(1,e/.45),this.guino=Math.max(0,e-t/1.5)}let p=this.pp;if(p.t<p.dura){let r=Math.min(1,p.t/.25)*Math.min(1,(p.dura-p.t)/.5),i=r*r*(3-2*r),a=Math.hypot(p.x-e.x,p.z-e.z),o=a>5?.8:.5;l=n(l,n(e.x,p.x,o),i),u=n(u,n(e.z,p.z,o),i),d=n(d,Math.max(.55,p.y*.62),i),f=n(f,Math.min(f,p.cerca+(a>5?2:a*1.3)),i),p.t+=t}this.lejos=o(this.lejos,e.lejos,6,t);let m=this.lejos*this.lejos*(3-2*this.lejos);l=n(l,this.centro.x,m),d=n(d,this.centro.y,m),u=n(u,this.centro.z,m),f=n(f,this.lejosDist??this.distanciaLejos,m);let h=this.plano;h&&(l=h.x,d=h.y,u=h.z,f=h.dist,h.corte&&=(this.lista=!1,!1)),this.lista||=(this.mira.set(l,d,u),this.distancia=f,!0);let g=h?.ritmo??v.ritmo+3*this.lejos+(p.t<p.dura?2.2:0);if(this.mira.x=o(this.mira.x,l,g,t),this.mira.y=o(this.mira.y,d,g,t),this.mira.z=o(this.mira.z,u,g,t),this.distancia=o(this.distancia,f,g,t),this.cerca){let{dist:t,azimut:n,picado:r,alto:i}=this.cerca,a=this.cerca.en??e;this.mira.set(a.x,a.y+i,a.z),this.camara.position.set(a.x-Math.sin(n)*Math.cos(r)*t,a.y+i+Math.sin(r)*t,a.z+Math.cos(n)*Math.cos(r)*t)}else this.camara.position.copy(this.mira).addScaledVector(this.desde,this.distancia);this.camara.lookAt(this.mira),this.camara.updateMatrixWorld()}},rl=16777215,il=64,al=new wt,ol=new Ee,sl=new T,cl=new q,ll=new q,ul=class{geo=new he(.62,1,40,1);mat=new st({color:rl,transparent:!0,opacity:0,depthWrite:!1,side:2,fog:!1});anillos=new ie(this.geo,this.mat,il);vistos=0;constructor(e){let t=this.anillos;t.name=`cercos`,t.renderOrder=2,t.castShadow=!1,t.receiveShadow=!1,t.frustumCulled=!1,t.count=0,t.instanceMatrix.setUsage(ht),e.add(t)}get claridad(){return this.mat.opacity}pon(e,t){this.mat.opacity=Math.max(0,Math.min(1,t))*.9;let n=t>.001?Math.min(il,e.length):0,r=this.anillos;for(let t=0;t<n;t++){let n=e[t];sl.set(-Math.PI/2,0,n.giro??0),ol.setFromEuler(sl),cl.set(n.x,n.y+.025,n.z),ll.set(n.rx,n.rz,1),r.setMatrixAt(t,al.compose(cl,ol,ll))}r.count=n,r.visible=n>0,n&&(r.instanceMatrix.needsUpdate=!0),this.vistos=n}},dl=.9,fl=9.8,pl=.26,ml=new q(0,-1,0),hl=new q(0,1,0),gl=new q,_l=new q,vl=new q,yl=new q,bl=new T(0,0,0,`YXZ`),xl=new Ee,Sl=new Ee,Cl=Math.PI/180,wl=class{anim;peso=new q;vel=new q;ant=new q;vivo=!1;viajes=new WeakMap;asas=new WeakMap;pesoPedido=0;constructor(e){this.anim=e}paso(e,t){let n=this.anim.boca;if(!this.vivo||n.distanceToSquared(this.ant)>.36||e<=0)this.peso.set(n.x,n.y-pl,n.z),this.vel.set(0,0,0),this.vivo=!0;else{let t=Math.max(1,Math.ceil(e/.012)),r=e/t;gl.copy(n).sub(this.ant).multiplyScalar(1/e);for(let e=0;e<t;e++){yl.lerpVectors(this.ant,n,(e+1)/t),this.vel.sub(gl).multiplyScalar(Math.exp(-4.5*r)).add(gl),this.vel.y-=fl*r,this.vel.x-=gl.x*dl*r,this.vel.z-=gl.z*dl*r,vl.copy(this.peso).addScaledVector(this.vel,r),_l.copy(vl).sub(yl),_l.y>-.01&&(_l.y=-.01),_l.setLength(pl);let i=Math.hypot(_l.x,_l.z),a=pl*.7;i>a&&(_l.x*=a/i,_l.z*=a/i,_l.y=-Math.sqrt(pl*pl-a*a)),vl.copy(yl).add(_l),this.vel.copy(vl).sub(this.peso).multiplyScalar(1/r),this.peso.copy(vl)}}this.ant.copy(n),this.anim.peso=t?this.pesoPedido:0,t||(this.pesoPedido=0)}dientes(e,t){return t.copy(this.anim.boca),e.en&&t.add(vl.set(e.en[0],e.en[1],e.en[2]).applyQuaternion(this.anim.morro)),t}acaba(e,t){this.dientes(t,e.position),t.por&&e.position.sub(vl.set(t.por[0],t.por[1],t.por[2]).multiply(e.scale).applyQuaternion(e.quaternion)),this.pesoPedido=t.peso??0,t.por&&this.asas.set(e,t.por)}fija(e,t={}){e.quaternion.copy(this.anim.morro),t.giro&&e.quaternion.multiply(xl.setFromEuler(bl.set(t.giro[1]*Cl,t.giro[0]*Cl,t.giro[2]*Cl))),this.acaba(e,t)}cuelga(e,t={}){yl.set(0,0,1).applyQuaternion(this.anim.morro);let n=t.rumbo??Math.atan2(yl.x,yl.z),r=t.mece??1;_l.copy(this.peso).sub(this.anim.boca).normalize(),_l.x*=r,_l.z*=r,_l.normalize(),e.quaternion.setFromUnitVectors(ml,_l).multiply(xl.setFromAxisAngle(hl,n)),t.giro&&e.quaternion.multiply(Sl.setFromEuler(bl.set(t.giro[1]*Cl,t.giro[0]*Cl,t.giro[2]*Cl))),this.acaba(e,t)}transito(e,t,n,r=!0){let i=this.viajes.get(e);if(i||(i={enBoca:t,t:9,dur:0,p:new q,q:new Ee,s:new q,antP:e.position.clone(),antQ:e.quaternion.clone(),antS:e.scale.clone()},this.viajes.set(e,i)),!r){i.enBoca=t,i.t=9,i.antP.copy(e.position),i.antQ.copy(e.quaternion),i.antS.copy(e.scale);return}if(i.enBoca!==t){i.enBoca=t,i.p.copy(i.antP),i.q.copy(i.antQ),i.s.copy(i.antS);let n=i.p.distanceTo(e.position);if(n>1.6||n<.01)i.t=9;else if(i.t=0,i.dur=t?.13:Math.min(.34,Math.max(.14,Math.sqrt(2*Math.max(.02,i.p.y-e.position.y)/fl))),t){let t=this.asas.get(e);vl.set(0,0,0),t&&vl.set(t[0],t[1],t[2]).multiply(i.s).applyQuaternion(i.q),this.anim.recoge(i.p.y+vl.y-this.anim.y)}else this.anim.deja()}let a=.16;if(i.t<i.dur+a){i.t+=n;let r=Math.min(1,i.t/i.dur);if(r<1){let n=r*r*(3-2*r);if(t)e.position.lerpVectors(i.p,e.position,n);else{let t=i.p.y+(e.position.y-i.p.y)*r*r;e.position.lerpVectors(i.p,e.position,r),e.position.y=t}e.quaternion.slerpQuaternions(i.q,e.quaternion,n),e.scale.lerpVectors(i.s,e.scale,n)}else if(!t){let t=(i.t-i.dur)/a;t<1&&(e.position.y+=.035*Math.sin(Math.PI*t)*(1-t))}}i.antP.copy(e.position),i.antQ.copy(e.quaternion),i.antS.copy(e.scale)}},Tl=.62,El=.45,Dl=.5,Ol=.6,kl=1.9,Al=.3,jl=new q,Ml=new q,Nl=new Ee,Pl=new q,Fl=new q,Il=new q,Ll=e=>Math.min(1,Math.max(0,e)),Rl=e=>{let t=Ll(e);return t*t*(3-2*t)},zl=e=>1-(1-Ll(e))**2,Bl=class{reloj=0;viajes=new WeakMap;paso(e){this.reloj+=e}transito(e,t,n,r,i,a){let o=this.viajes.get(e);if(o||(o={enMano:r,t0:0,activo:!1,quien:t,k:n,desdeP:e.position.clone(),desdeQ:e.quaternion.clone(),vistoP:e.position.clone(),vistoQ:e.quaternion.clone(),asa:new q,conAsa:!1,soltada:-1/0,pega:1},this.viajes.set(e,o)),!i)(o.activo||o.enMano!==r&&o.conAsa&&o.quien)&&(e.position.copy(o.vistoP),e.quaternion.copy(o.vistoQ));else{if(a&&(o.asa.set(a[0],a[1],a[2]),o.conAsa=!0),r&&t&&!a&&(e.updateWorldMatrix(!0,!1),e.worldToLocal(t.mano(n,o.asa)),o.conAsa=!0),o.enMano!==r&&r&&this.reloj-o.soltada<Al&&o.quien===t)o.enMano=!0,o.activo=!1,o.soltada=-1/0;else if(o.enMano!==r){o.enMano=r,r||(o.soltada=this.reloj,o.pega=1),r&&(o.quien=t,o.k=n);let i=o.vistoP.distanceTo(e.position);o.activo=!!o.quien&&o.conAsa&&i>.03&&i<kl,o.t0=this.reloj,o.desdeP.copy(o.vistoP),o.desdeQ.copy(o.vistoQ)}if(o.activo&&o.quien){let t=this.reloj-o.t0;Ml.copy(e.position),Nl.copy(e.quaternion);let n;if(r){let r=t/Tl;if(r<El)e.position.copy(o.desdeP),e.quaternion.copy(o.desdeQ),n=zl(r/El);else{let t=Rl((r-El)/.55);n=1-t,e.quaternion.slerpQuaternions(o.desdeQ,Nl,t),this.pegada(e,o,o.desdeP,Rl(Math.min(1,t/.25)),Rl(Ll((t-.85)/.15)),Ml)}r>=1&&(o.activo=!1,e.position.copy(Ml),e.quaternion.copy(Nl))}else{let r=t/(o.pega>.5?Dl:Dl*.55);if(r<Ol){let t=Rl(r/Ol);e.quaternion.slerpQuaternions(o.desdeQ,Nl,t),o.pega=Math.min(o.pega,1-Ll((Math.hypot(o.quien.x-Ml.x,o.quien.z-Ml.z)-.35)/.15)),n=o.pega>.5?zl(r/Ol):Rl(r/.12),Il.lerpVectors(o.desdeP,Ml,t),Il.y+=.06*Math.sin(Math.PI*t)*o.pega,this.pegada(e,o,Il,o.pega,Rl(Ll((t-.7)/.3)),Ml)}else n=1-Rl((r-Ol)/.4);r>=1&&(o.activo=!1)}if(o.activo){e.updateWorldMatrix(!0,!1);let t=r?o.desdeP:o.pega>.5?Ml:e.position,i=r?o.desdeQ:o.pega>.5?Nl:e.quaternion;jl.copy(o.asa).multiply(e.scale).applyQuaternion(i).add(t),o.quien.alcanza(o.k,jl,n)}}o.vistoP.copy(e.position),o.vistoQ.copy(e.quaternion)}}pegada(e,t,n,r,i,a){t.quien.mano(t.k,Pl),Pl.sub(Fl.copy(t.asa).multiply(e.scale).applyQuaternion(e.quaternion)),e.position.lerpVectors(n,Pl,r).lerp(a,i)}},Vl=new wt,Hl=new wt,Ul=class{esq;raiz=new tn;huesos=[];reposo=[];D=[];armadura;constructor(e,t){this.esq=t,this.raiz.add(e),e.updateMatrixWorld(!0);let n=null;for(let r of t.nombres){let t=e.getObjectByName(r);if(!t||!t.isBone)throw Error(`El modelo no tiene el hueso «${r}»`);this.huesos.push(t),t.parent.isBone||(n=t.parent)}if(!n)throw Error(`El modelo no tiene armadura`);this.armadura=n,Hl.copy(n.matrixWorld).invert();for(let e of this.huesos)this.reposo.push(new wt().multiplyMatrices(Hl,e.matrixWorld)),this.D.push(new wt),e.matrixAutoUpdate=!1}desajuste(){let e=0,t=new q;return this.reposo.forEach((n,r)=>{e=Math.max(e,t.setFromMatrixPosition(n).distanceTo(this.esq.cabeza[r]))}),e}aplica(){let{esq:e,D:t,huesos:n,reposo:r}=this;for(let i=0;i<n.length;i++){t[i].multiplyMatrices(e.G[i],r[i]);let a=e.padre[i];a>=0?n[i].matrix.copy(Vl.copy(t[a]).invert()).multiply(t[i]):n[i].matrix.copy(t[i])}this.armadura.updateMatrixWorld(!0)}coloca(e,t,n,r){this.raiz.position.set(e,t,n),this.raiz.rotation.y=r}},Wl={cerca:.75,opacidad:.5},Gl=class{mallas=[];material;constructor(e,t,n=Wl.opacidad){let r=this.material=new st({color:t,transparent:!0,opacity:n,depthWrite:!1});r.depthFunc=6,r.stencilWrite=!0,r.stencilRef=1,r.stencilFunc=517,r.stencilZPass=E,r.onBeforeCompile=e=>{e.uniforms.uCerca={value:Wl.cerca},e.vertexShader=`uniform float uCerca;
`+e.vertexShader.replace(`#include <project_vertex>`,`#include <project_vertex>
        vec4 masCerca = projectionMatrix * (mvPosition + vec4(0.0, 0.0, uCerca, 0.0));
        gl_Position.z = masCerca.z / masCerca.w * gl_Position.w;`)};let i=new Map,a=e=>{let t=i.get(e);return t||(t=e.clone(),t.stencilWrite=!0,t.stencilRef=1,t.stencilFunc=519,t.stencilZPass=E,i.set(e,t)),t},o=[];e.traverse(e=>{let t=e;t.isMesh&&(t.material=Array.isArray(t.material)?t.material.map(a):a(t.material),t.isSkinnedMesh&&o.push(t))});for(let e of o){let t=new z(e.geometry,r);t.name=`silueta`,t.bind(e.skeleton,e.bindMatrix),t.position.copy(e.position),t.quaternion.copy(e.quaternion),t.scale.copy(e.scale),t.frustumCulled=!1,t.castShadow=t.receiveShadow=!1,t.renderOrder=900,t.visible=!1,e.parent.add(t),this.mallas.push(t)}}pon(e){for(let t of this.mallas)t.visible=e}set opacidad(e){this.material.opacity=e}};function Kl(e){e.traverse(e=>{e.userData?.oculto&&(e.visible=!1)})}var ql=new q,Jl=new q,Yl=new q,Xl={por:[0,0,.17],giro:[0,-78,0],rumbo:Math.PI,en:[0,0,.01],mece:1.3},Zl=class{motor;mundo;camara=new nl;animCabra;enBoca;enMano;cabra;polvo;gente=[];animNene=null;nene=null;cercos;estrellas;terreno;t=0;pasamontanas;modeloCabra;gorros=[];gorroPolvo=0;laten=new Map;listaCercos=[];salidaEn=null;frenaba=0;tPostura=99;voces=new lc;zonaVoces=`patio`;constructor(e,t,n){this.motor=e,this.mundo=t,this.animCabra=new Hc(tl),this.enBoca=new wl(this.animCabra),this.enMano=new Bl,e.viste(n),this.cabra=new Ul(n,this.animCabra.esq),e.escena.add(this.cabra.raiz),this.pasamontanas=n.getObjectByName(`terrible_pasamontanas`)??null,this.modeloCabra=n,this.polvo=new Ws(e),this.estrellas=new Ks(e),this.cercos=new ul(e.escena);let r=t.sitio;this.terreno={planta:(e,t,n,i)=>r.planta(e,t,n,i)}}ponSilueta(e,t){let n=new Gl(this.modeloCabra,e,t);return this.motor.siluetas.push(n),n}ponPersona(e,t,n){let r=new Qc(n);this.motor.viste(t);let i=new Ul(t,r.esq);this.motor.escena.add(i.raiz);let a={p:e,anim:r,piel:i,signo:new Gs(this.motor)};this.gente.push(a);let o=e.datos.prenda,s=o?i.raiz.getObjectByName(`${e.nombre}_${o.nombre}`):null;return s?.parent&&this.gorros.push({p:e,o:s,padre:s.parent,pos:s.position.clone(),q:s.quaternion.clone(),s:s.scale.clone(),anim:r}),a}ponNene(e,t){this.animNene=new $c(t),this.motor.viste(e),this.nene=new Ul(e,this.animNene.esq),this.motor.escena.add(this.nene.raiz)}late(e,t){let n=t.getObjectByName(e);if(!n)return;let r=[];n.traverse(e=>{let t=e.material;if(!t||!e.isMesh||!(`emissive`in t))return;let n=t.clone();e.material=n,r.push(n)});let i=new Ot().setFromObject(n).getSize(new q);this.laten.set(e,{o:n,mats:r,r:Math.max(.28,Math.hypot(i.x,i.z)/2+.12)})}queLate(){return null}get cercosVistos(){return this.cercos.vistos}get latiendo(){return[...this.laten].filter(([,e])=>e.mats.some(e=>e.emissive.r>.001)).map(([e])=>e)}ponPasamontanas(e){this.mundo.ponPasamontanas(e),this.pasamontanas&&(this.pasamontanas.visible=e)}get conPasamontanas(){return!!this.pasamontanas?.visible}desajuste(){return Math.max(this.cabra.desajuste(),...this.gente.map(e=>e.piel.desajuste()))}tamano(){this.motor.tamano();let e=this.motor.lienzo;this.camara.tamano(e.clientWidth||innerWidth,e.clientHeight||innerHeight)}avisos(e){let t=this.mundo.cabra,n=Math.sin(t.rumbo),i=Math.cos(t.rumbo);for(let a of e){let e=a.datos;switch(a.tipo){case`embiste`:this.polvo.suelta(t.x-n*.3,t.y,t.z-i*.3,-n,-i,.5+.5*e.fuerza,5);break;case`golpe`:this.polvo.suelta(e.x,t.y+.5,e.z,-n*.5,-i*.5,.6,4),this.estrellas.enciende();break;case`aterriza`:this.polvo.corro(t.x,t.y,t.z,r(e.alto*1.2,.3,1));break;case`cancela`:this.polvo.suelta(e.x,.5,e.z,n,i,.8,5);break;case`norma`:case`secreta`:this.animCabra.festeja(),this.camara.acerca(),this.avisoZona(a);break;case`vuelve-sola`:typeof e.x==`number`&&(this.polvo.corro(e.x,e.y??0,e.z,.6),this.polvo.corro(e.x1,0,e.z1,.6));break;default:this.avisoZona(a)}}}avisoZona(e){}pisaGente=void 0;enfoques(){for(let e of this.gente)if(e.p.regla!==`suyo`&&e.p.regla!==`recoge`){this.camara.enfoca(e.p.x,1.4,e.p.z,.7);return}}paso(e,t){this.t+=e;let n=this.mundo,r=n.cabra,i=this.animCabra;i.camara.copy(this.camara.camara.position),i.mira.set(n.interes.x,n.interes.y,n.interes.z),i.pesoMira=n.cabra.fantasma?0:n.interes.peso,i.paso(r,e,this.terreno),this.enBoca.paso(e,r.enBoca!==null),this.cabra.coloca(i.x,i.y,i.z,i.rumbo),this.cabra.aplica();for(let e of i.polvo)this.polvo.suelta(e.x,e.y,e.z,e.dx,e.dz,e.cuanto,3);let a=Math.hypot(r.vx,r.vz);a>3&&i.pisadas.length&&this.polvo.suelta(r.x-Math.sin(r.rumbo)*.3,r.y,r.z-Math.cos(r.rumbo)*.3,0,0,.18,1),this.frenaba-a>.9&&r.modo===`libre`&&this.polvo.suelta(r.x+Math.sin(r.rumbo)*.3,r.y,r.z+Math.cos(r.rumbo)*.3,Math.sin(r.rumbo),Math.cos(r.rumbo),.5,3),this.frenaba=a,this.estrellas.paso(i.x+Math.sin(r.rumbo)*.45,i.y+1.3,i.z+Math.cos(r.rumbo)*.45,e),this.tPostura+=e;let o=this.tPostura>=1/12||e===0;o&&(this.tPostura%=1/12);for(let t of this.gente)t.anim.paso(t.p,e,this.pisaGente),o&&(t.piel.coloca(t.anim.x,t.anim.y,t.anim.z,t.anim.rumbo),t.piel.aplica()),t.signo.paso(this.voces.texto(t.p,{zona:this.zonaVoces,enBoca:r.enBoca,alto:r.y},e),t.p.x,t.anim.signoY+(t.p.cubo?.25:0),t.p.z,e,this.camara.camara);this.gorrosPaso(e),this.pasamontanas&&(this.pasamontanas.visible=r.pasamontanas);let s=n.nene,c=this.animNene;s&&c&&this.nene&&(c.paso(s,e),o&&(this.nene.coloca(s.x,c.y,s.z,s.rumbo),this.nene.aplica())),this.enMano.paso(e),this.pasoZona(e,o,t),this.latePaso(t),this.polvo.paso(e),this.enfoques(),this.camara.paso({x:r.x,y:r.y,z:r.z,vx:r.vx,vz:r.vz,lejos:t},e),this.motor.sombraEn(this.camara.mira.x,this.camara.mira.z-1.5,17+(this.camara.distancia-20)*.75),this.motor.dibuja(this.camara.camara)}latePaso(e){if(!this.laten.size)return;let t=e>.05?this.queLate():null,n=.22*e*(.5+.5*Math.sin(this.t*5)),r=this.listaCercos;r.length=0;for(let[e,i]of this.laten){let a=!!t?.nombres.includes(e);for(let e of i.mats)e.emissive.setScalar(a?n:0);a&&i.o.visible&&(i.o.getWorldPosition(Yl),r.push({x:Yl.x,z:Yl.z,y:this.mundo.sitio.cima(Yl.x,Yl.z),rx:i.r,rz:i.r}))}t&&r.push(...t.extra);let i=this.salidaEn;t&&i&&r.push({x:i.x,z:i.z,y:this.mundo.sitio.cima(i.x,i.z)+.03,rx:.8,rz:.8}),this.cercos.pon(r,n/.22*.9)}gorrosPaso(e){for(let t of this.gorros){let n=t.p.gorro;if(n.estado===`puesto`)t.o.parent!==t.padre&&(t.padre.add(t.o),t.o.position.copy(t.pos),t.o.quaternion.copy(t.q),t.o.scale.copy(t.s));else{if(t.o.parent!==this.motor.escena&&this.motor.escena.attach(t.o),n.estado===`boca`)this.enBoca.cuelga(t.o,Xl);else if(n.estado===`manos`){let e=t.anim.mano(0,ql),n=t.anim.mano(1,Jl);t.o.position.addVectors(e,n).multiplyScalar(.5),t.o.rotation.set(0,t.p.rumbo,0)}else n.estado===`rueda`?(t.o.position.set(n.p.x,.12,n.p.z),t.o.rotation.set(0,n.rumbo,0),t.o.rotateZ(Math.PI/2),t.o.rotateY(-n.rodado/.12),(n.rodado*4|0)!==this.gorroPolvo&&(this.gorroPolvo=n.rodado*4|0,this.polvo.suelta(n.p.x,0,n.p.z,0,0,.15,1))):(t.o.position.set(n.p.x,n.p.y,n.p.z),t.o.rotation.set(n.estado===`cae`?.6:0,n.rumbo,0));(n.estado===`boca`||n.estado===`suelo`||n.estado===`cae`)&&this.enBoca.transito(t.o,n.estado===`boca`,e)}}}};async function Ql(e=`./modelos/`){let t=new Io,n=async n=>(await t.loadAsync(`${e}${n}.glb`)).scene,[r,i,a,o,s,c,l]=await Promise.all([n(`patio`),n(`cosas`),n(`terrible`),n(`anselmo`),n(`paca`),n(`nene`),n(`tiza`)]);for(let e of[r,i,a,o,s,c])Kl(e);for(let e of l.children)e.visible=!1;return{patio:r,cosas:i,terrible:a,anselmo:o,paca:s,nene:c,tiza:l}}var $l=new q,eu=new Ee,tu=new q,nu=new q(0,-1,0),ru={por:[0,.385,-.2],giro:[0,30,0],en:[0,-.01,.02],peso:1,mece:.75},iu={por:[0,.4,-.02],en:[0,-.02,.02],peso:.5,mece:.7},au={por:[-.06,.03,0],en:[0,.01,0],rumbo:0,mece:1.6},ou=class extends Zl{modelos;animAnselmo;anselmo;animPaca;paca;trastos;agua;cancela;cubo;gallinas=[];prendas=new Map;tizas=new Map;campana;cercoPacas;cuboPuesto=!1;viajeCubo=1;cuboDesde={p:new q,q:new Ee};almendro;puntosAlmendro=[];constructor(e,t,n){super(e,n,t.terrible),this.modelos=t,e.viste(t.patio,{daSombra:e=>e.name!==`patio_suelo`}),e.escena.add(t.patio),e.viste(t.cosas),e.escena.add(t.cosas);let r=bo(e).getObjectByName(`almendro_patio`);this.almendro=new Mo(r?[r]:[]);let i=e=>{let n=t.cosas.getObjectByName(e);if(!n)throw Error(`En cosas.glb falta «${e}»`);return n};this.cancela=i(`cancela`),this.cubo=i(`cubo`);for(let e of n.gallinas){let t=i(e.dato.nombre),n=e=>t.children.filter(t=>t.name.startsWith(e));this.gallinas.push({raiz:t,cabeza:n(`cabeza`)[0],patas:n(`pata`)})}for(let e of n.prendas)this.prendas.set(e.dato.nombre,{o:i(e.dato.nombre),mx:new x(60,5),mz:new x(60,5),ant:new q});let a=this.ponPersona(n.anselmo,t.anselmo,Is);this.animAnselmo=a.anim,this.anselmo=a.piel;let o=this.ponPersona(n.paca,t.paca,Ls);this.animPaca=o.anim,this.paca=o.piel,this.agua=new Ws(e,40,10530761),this.trastos=new rc(t.cosas,n,e=>this.gente.find(t=>t.p.enManos?.nombre===e)?.anim??null,this.animCabra.boca,this.enBoca,this.enMano);let s=n.datos.corral;s&&(this.camara.zona.x0=Math.min(this.camara.zona.x0,(s.x0+s.x1)/2+.5));let c=n.sitio.puntos.huerto_dentro;c&&(this.camara.zona.x1=Math.max(this.camara.zona.x1,c.x),this.camara.zona.z0=Math.min(this.camara.zona.z0,c.z)),this.ponNene(t.nene,Rs),e.escena.add(t.tiza);for(let e of t.tiza.children)this.tizas.set(e.name,e),e.visible=!1;this.campana=t.cosas.getObjectByName(`campana`)??null;for(let e of[`cancela`,`calcetin_1`,`calcetin_2`,`gallina_1`,`gallina_2`,`gallina_3`,`cubo`,`pozo_cuerda`,`pozo_cubo`,`cancela_huerto`,`campana`,`pasamontanas`,`bolsa_1`,`bolsa_2`,`bolsa_3`,`bolsa_4`,`bolsa_5`,`periodico`])this.late(e,t.cosas);this.late(`anselmo_boina`,t.anselmo),this.trastos.recortaPeriodico();let l=n.sitio.choques.filter(e=>/^paca_(abajo|arriba)_/.test(e.nombre));if(l.length){let e=1/0,t=-1/0,n=1/0,r=-1/0;for(let i of l){let a=(i.ancho??0)/2,o=(i.fondo??0)/2;e=Math.min(e,i.x-a),t=Math.max(t,i.x+a),n=Math.min(n,i.z-o),r=Math.max(r,i.z+o)}this.cercoPacas={x:(e+t)/2,z:(n+r)/2,y:0,rx:(t-e)/2*1.32+.1,rz:(r-n)/2*1.32+.1}}else this.cercoPacas=null}avisoZona(e){let t=this.mundo.cabra,n=e.datos;switch(e.tipo){case`lata`:n.bote&&this.polvo.suelta(n.x,this.mundo.cubo.p.y-.2,n.z,0,0,n.fuerza*.6,2);break;case`cubazo`:this.camara.primerPlano(n.x,1.6,n.z,3.4,13);break;case`cacareo`:this.polvo.suelta(n.x,0,n.z,0,0,.25,2);break;case`salpica`:{let e=this.mundo.pozo;for(let t=0;t<10;t++){let n=t/10*Math.PI*2;this.agua.suelta(e.x+Math.cos(n)*.4,.95,e.z+Math.sin(n)*.4,Math.cos(n)*2.2,Math.sin(n)*2.2,.8,2)}this.camara.enfoca(e.x,1,e.z,.6);break}case`mojado`:this.agua.corro(n.x,1.2,n.z,.5),this.camara.primerPlano(n.x,1.5,n.z,3,12.5);break;case`sentado-cubo`:this.camara.primerPlano(n.x,1.2,n.z,5,11);break;case`a-la-puerta`:n.nadie&&this.camara.primerPlano(n.x,1.5,n.z,3.2,13);break;case`bocado-periodico`:this.polvo.suelta(n.x,1,n.z,0,0,.35,3),this.camara.primerPlano(n.x,1.7,n.z,2.2,11.5);break;case`periodico-roto`:this.camara.primerPlano(n.x,1.7,n.z,4.2,11.5);break;case`sacude`:this.agua.corro(t.x,.5,t.z,.4)}}gallinasPaso(e){this.mundo.gallinas.forEach((t,n)=>{let i=this.gallinas[n],a=this.t+n*1.7,o=r(t.v/3),s=Math.abs(Math.sin(t.andado*9))*.1*o;i.raiz.position.set(t.x,s+t.y,t.z),i.raiz.rotation.set(-.25*o,t.rumbo,.12*o*Math.sin(t.andado*9));let c=0;if(t.estado===`picotea`){let e=a*1.3%1;c=e<.5?Math.sin(Math.PI*e*2)**2:0,(a*1.3|0)%3==0&&(c=0)}let l=t.estado===`mira`?-.25:0;if(i.cabeza.rotation.x=1.15*c+l+.5*o+.12*Math.sin(t.andado*22)*r(t.v),i.patas.forEach((e,n)=>{e.rotation.x=Math.sin(t.andado*20+n*Math.PI)*.7*r(t.v*2)}),t.estado===`boca`){let e=Math.sin(a*17)*(.6+.4*Math.sin(a*3.1));this.enBoca.cuelga(i.raiz,{...iu,giro:[90,9*e,16+7*Math.sin(a*11)]}),i.patas.forEach((e,t)=>{e.rotation.x=.5+Math.sin(a*23+t*Math.PI)*.8}),i.cabeza.rotation.x=-.35+.25*Math.sin(a*13),i.cabeza.rotation.y=.7*Math.sign(Math.sin(a*2.3))*Math.min(1,Math.abs(Math.sin(a*2.3))*4)}else i.cabeza.rotation.y=0;this.enBoca.transito(i.raiz,t.estado===`boca`,e),t.estado===`huye`&&(t.andado*3|0)!=((t.andado-t.v*e)*3|0)&&this.polvo.suelta(t.x,0,t.z,0,0,.12,1)})}prendasPaso(e){let t=this.animCabra.boca,n=this.mundo.datos.tendedero.z;this.mundo.prendas.forEach((r,i)=>{let a=this.prendas.get(r.dato.nombre),o=a.o,s=r.dato.alto,c=r.dato.y??1.8;if(o.scale.set(1,1,1),o.visible=r.estado!==`puesta`,r.estado===`tendida`){o.position.set(r.dato.x,c,n);let e=(i?3.2:1.8)*Math.sin(this.t*2.76+i*1.3)+1.2*Math.sin(this.t*7.4+i);o.rotation.set(it.degToRad(e+34*r.meneo*Math.sin(this.t*10+i)),0,0)}else if(r.estado===`puesta`)o.visible=!1;else if(r.estado===`mordida`){o.position.set(r.dato.x,c,n),$l.copy(t).sub(o.position);let e=Math.max(.2,$l.length());o.quaternion.setFromUnitVectors(nu,$l.normalize()),o.scale.set(1,Math.max(1,e/s),1)}else r.estado===`boca`?this.enBoca.cuelga(o,au):(o.position.set(r.p.x,r.p.y+.02,r.p.z),o.rotation.set(-Math.PI/2,0,.5+i),a.ant.set(0,0,0));(r.estado===`boca`||r.estado===`suelo`)&&this.enBoca.transito(o,r.estado===`boca`,e,o.visible)})}cuboPaso(e){let t=this.mundo.cubo,n=this.cubo,r=t.estado===`puesto`;if(r!==this.cuboPuesto&&(this.cuboDesde.p.copy(n.position),this.cuboDesde.q.copy(n.quaternion),this.viajeCubo=+!!r,this.cuboPuesto=r),t.estado===`boca`?(this.enBoca.cuelga(n,ru),$l.copy(n.position),eu.copy(n.quaternion)):r?this.animAnselmo.cubo.decompose($l,eu,tu):(eu.copy(t.q),$l.set(0,-t.medio,0).applyQuaternion(eu).add(t.p),t.estado===`quieto`&&!t.tumbado&&!t.bocaAbajo&&($l.y=t.p.y-t.medio)),this.viajeCubo<1){this.viajeCubo=Math.min(1,this.viajeCubo+e/.32);let t=this.viajeCubo*this.viajeCubo*(3-2*this.viajeCubo);n.position.lerpVectors(this.cuboDesde.p,$l,t),n.position.y+=.25*Math.sin(Math.PI*t),n.quaternion.slerpQuaternions(this.cuboDesde.q,eu,t)}else n.position.copy($l),n.quaternion.copy(eu);this.enBoca.transito(n,t.estado===`boca`,e)}queLate(){let e=Vs(this.mundo);return{nombres:e,extra:e.includes(`pacas`)&&this.cercoPacas?[this.cercoPacas]:[]}}martillo=null;_mano=new q;martilloPaso(){let e=this.mundo,t=e.anselmo;if(!(e.arranque>=0&&t.estado===`numero`&&t.gesto===`clava`)){this.martillo&&(this.martillo.visible=!1);return}if(!this.martillo){let e=new tn,t=new lt(new Yt(.016,.016,.3,6),this.motor.liso(9067062));t.position.y=.11;let n=new lt(new It(.15,.065,.065),this.motor.liso(4868690));n.position.y=.26,e.add(t,n),this.motor.escena.add(e),this.martillo=e}let n=this.gente.find(e=>e.p===t);n&&(n.anim.mano(1,this._mano),this.martillo.visible=!0,this.martillo.position.copy(this._mano),this.martillo.rotation.set(.5+.9*Qa(e.arranque),t.rumbo+Math.PI/2,0,`YXZ`))}pasoZona(e,t){let n=this.mundo;this.cancela.rotation.y=n.cancela.ang+.035*n.cancela.tiembla*Math.sin(this.t*60),this.martilloPaso();{let t=this.mundo.cabra;this.almendro.paso(this.almendro.tapa(this.camara.camara,No(t.x,t.y,t.z,t.rumbo,l.largo,this.puntosAlmendro)),e)}this.cuboPaso(e),this.trastos.paso(e,t),this.animCabra.deManos=+(n.t-n.periodico.tBocado<.45),this.agua.paso(e);for(let[e,t]of this.tizas)t.visible=e===n.nene.dibujo;this.campana&&(this.campana.rotation.x=.35*n.meneoCampana*Math.sin(this.t*13)),this.gallinasPaso(e),this.prendasPaso(e)}enfoques(){let e=this.mundo,t=e.anselmo;e.cubo.estado===`vuela`&&this.camara.enfoca(e.cubo.p.x,e.cubo.p.y,e.cubo.p.z,.8),t.regla!==`suyo`&&t.regla!==`recoge`&&this.camara.enfoca(t.x,1.4,t.z,.7)}},su=`modulepreload`,cu=function(e,t){return new URL(e,t).href},lu={},uu=function(e){return e.pathname.endsWith(`.css`)},du=function(e,t,n){if(t in e)return e[t];let r=n();if(!r){e[t]=void 0;return}let i=r.then(()=>{e[t]=void 0},n=>{throw e[t]=void 0,n});return e[t]=i,i},fu=function(e,t,n){let r=Promise.resolve();if(t&&t.length>0){let e,i=document.querySelector(`meta[property=csp-nonce]`),a=i?.nonce||i?.getAttribute(`nonce`);function o(e){return Promise.all(e.map(e=>Promise.resolve(e).then(e=>({status:`fulfilled`,value:e}),e=>({status:`rejected`,reason:e}))))}function s(e){return import.meta.resolve?new URL(import.meta.resolve(e)):new URL(e,import.meta.url)}r=o(t.map(t=>{t=cu(t,n);let r=s(t),i=uu(r);return du(lu,r.href,()=>{if(e===void 0){e={all:new Set,styles:new Set};let t=document.getElementsByTagName(`link`);for(let n=t.length-1;n>=0;n--){let r=t[n];e.all.add(r.href),r.rel===`stylesheet`&&e.styles.add(r.href)}}if((i?e.styles:e.all).has(r.href))return;let t=document.createElement(`link`);if(t.rel=i?`stylesheet`:su,i||(t.as=`script`),t.crossOrigin=``,t.href=r.href,a&&t.setAttribute(`nonce`,a),document.head.appendChild(t),i)return new Promise((e,n)=>{let i=a=>{t.removeEventListener(`load`,i),t.removeEventListener(`error`,i),a.type===`error`?n(Error(`Unable to preload CSS for ${r}`)):e(a)};t.addEventListener(`load`,i),t.addEventListener(`error`,i)})})}).filter(e=>e!==void 0))}function i(e){let t=new Event(`vite:preloadError`,{cancelable:!0});if(t.payload=e,window.dispatchEvent(t),!t.defaultPrevented)throw e}return r.then(t=>{for(let e of t||[])e.status===`rejected`&&i(e.reason);return e().catch(i)})};async function pu(e,t,n,r=e.dibujo){let i=await mu(e,t,n,r);return i.zonaVoces=e.id,i}async function mu(e,t,n,r){if(e.id===`huerto`&&r===`cajas`){let{EscenaHuerto:e,cargaModelosHuerto:r}=await fu(async()=>{let{EscenaHuerto:e,cargaModelosHuerto:t}=await import(`./escena-huerto-C13hNCoj.js`);return{EscenaHuerto:e,cargaModelosHuerto:t}},__vite__mapDeps([0,1,2,3,4,5]),import.meta.url);return new e(t,await r(),n)}if(e.id===`huerto`){let{EscenaHuertoArte:e,cargaModelosHuertoArte:r}=await fu(async()=>{let{EscenaHuertoArte:e,cargaModelosHuertoArte:t}=await import(`./escena-huerto-arte-BW8LWNv7.js`);return{EscenaHuertoArte:e,cargaModelosHuertoArte:t}},__vite__mapDeps([6,7,1,8,3]),import.meta.url);return new e(t,await r(),n)}if(e.id===`casa`){let{EscenaCasa:e,cargaModelosCasa:r}=await fu(async()=>{let{EscenaCasa:e,cargaModelosCasa:t}=await import(`./escena-casa-P5VnkZuU.js`);return{EscenaCasa:e,cargaModelosCasa:t}},__vite__mapDeps([9,1,10,3,11,4,12,5,13]),import.meta.url);return new e(t,await r(),n)}if(e.id===`era`){let{EscenaEra:e,cargaModelosEra:r}=await fu(async()=>{let{EscenaEra:e,cargaModelosEra:t}=await import(`./escena-era-DP1ptOeJ.js`);return{EscenaEra:e,cargaModelosEra:t}},__vite__mapDeps([14,10,1,3,15,16,4,11,13]),import.meta.url);return new e(t,await r(),n)}if(e.id===`tejado`){let{EscenaTejado:e,cargaModelosTejado:r}=await fu(async()=>{let{EscenaTejado:e,cargaModelosTejado:t}=await import(`./escena-tejado-DL4vbsUn.js`);return{EscenaTejado:e,cargaModelosTejado:t}},__vite__mapDeps([17,1,18,3,5,4,10,8,15]),import.meta.url),i=new e(t,await r(),n);return/[?&]mapa=viejo/.test(location.search)||fu(async()=>{let{ponMapa:e}=await import(`./fin-mapa-BETKQTV9.js`);return{ponMapa:e}},__vite__mapDeps([19,1,7]),import.meta.url).then(({ponMapa:e})=>e(t,i.modelos.finca)).then(e=>{window.__mapa=e}).catch(e=>console.warn(`No se ha podido poner el mapa de la finca`,e)),i}return new ou(t,await Ql(),n)}var hu={muerta:.14,correrDesde:1.08,correrHasta:1.5};function gu(e,t,n,r){let i=Math.hypot(e,t)/(n||1);if(i<hu.muerta)return r.x=r.y=r.correr=0,r;let a=Math.min(1,i);return r.x=e/(i*n)*a,r.y=-t/(i*n)*a,r.correr=Math.max(0,Math.min(1,(i-hu.correrDesde)/(hu.correrHasta-hu.correrDesde))),r}var _u=class{x=0;y=0;correr=0;verPatio=0;tocado=!1;pulsado={topetazo:!1,morder:!1,balar:!1,buena:!1,brincar:!1};toques=new Set;pulsa(e,t){this.pulsado[e]=t,t&&this.toques.add(e),this.tocado=!0}esta(e){return this.pulsado[e]||this.toques.has(e)}leido(){this.toques.clear(),this.tocado=!1}suelta(){this.x=this.y=this.correr=this.verPatio=0;for(let e of Object.keys(this.pulsado))this.pulsado[e]=!1;this.toques.clear()}},vu={morder:{tipo:`boton`,i:0},buena:{tipo:`boton`,i:1},topetazo:{tipo:`boton`,i:2},balar:{tipo:`boton`,i:3},brincar:{tipo:`boton`,i:5},verPatio:{tipo:`boton`,i:6},correr:{tipo:`boton`,i:7},atras:{tipo:`boton`,i:8},pausa:{tipo:`boton`,i:9},ejeX:0,ejeY:1},yu={morder:`A · morder`,buena:`B · hacerse la buena`,topetazo:`X · topetazo`,balar:`Y · balar`,brincar:`RB · brincar`,correr:`Gatillo derecho · correr`,verPatio:`Gatillo izquierdo · ver el patio`,pausa:`Start · pausa y la lista`,atras:`Select`},bu=`terrible.mando.v1`,xu=class{reparto=structuredClone(vu);propio=!1;lectura={conectado:!1,nombre:``,normal:!1,x:0,y:0,valor:{morder:0,buena:0,topetazo:0,balar:0,brincar:0,correr:0,verPatio:0,pausa:0,atras:0}};constructor(){try{let e=localStorage.getItem(bu);e&&(this.reparto={...structuredClone(vu),...JSON.parse(e)},this.propio=!0)}catch{}}crudo(){let e=typeof navigator<`u`&&navigator.getGamepads?navigator.getGamepads():[];for(let t of e)if(t&&t.connected)return t;return null}valor(e,t){if(t.tipo===`boton`){let n=e.buttons[t.i];return n?Math.max(n.value,+!!n.pressed):0}let n=e.axes[t.i]??0,r=t.reposo??0,i=t.sentido??1,a=i>0?1-r:r+1;return Math.max(0,Math.min(1,(n-r)*i/(a||1)))}lee(){let e=this.lectura,t=this.crudo();if(e.conectado=!!t,!t){e.x=e.y=0;for(let t of Object.keys(e.valor))e.valor[t]=0;return e}e.nombre=t.id,e.normal=t.mapping===`standard`,e.x=t.axes[this.reparto.ejeX]??0,e.y=t.axes[this.reparto.ejeY]??0;for(let n of Object.keys(e.valor))e.valor[n]=this.valor(t,this.reparto[n]);return e}detecta(e,t=[]){let n=this.crudo();if(!n)return null;for(let t=0;t<n.buttons.length;t++)if(n.buttons[t].pressed&&!(e.botones[t]>.5))return{tipo:`boton`,i:t};for(let r=0;r<n.axes.length;r++){if(t.includes(r))continue;let i=n.axes[r]-(e.ejes[r]??0);if(Math.abs(i)>.6)return{tipo:`eje`,i:r,reposo:Math.round(e.ejes[r]??0),sentido:Math.sign(i)}}return null}foto(){let e=this.crudo();return{botones:e?e.buttons.map(e=>e.value):[],ejes:e?[...e.axes]:[]}}aviso=``;asigna(e,t){let n=e=>e.tipo===t.tipo&&e.i===t.i&&(t.tipo===`boton`||(e.sentido??1)===(t.sentido??1)),r=Object.keys(yu).filter(t=>t!==e&&n(this.reparto[t]));for(let e of r)this.reparto[e]={tipo:`boton`,i:-1};this.aviso=r.length?`${r.map(e=>yu[e]).join(`, `)}: se ha quedado sin botón (lo tiene ahora ${yu[e]}). Enséñale otro.`:``,this.reparto[e]=t,this.propio=!0;try{localStorage.setItem(bu,JSON.stringify(this.reparto))}catch{}}restablece(){this.aviso=``,this.reparto=structuredClone(vu),this.propio=!1;try{localStorage.removeItem(bu)}catch{}}get repartoPropio(){return this.propio}vibra(e,t){let n=this.crudo();try{n?.vibrationActuator?.playEffect?.(`dual-rumble`,{duration:t,strongMagnitude:e,weakMagnitude:e*.6})?.catch(()=>{})}catch{}}},Su={ArrowUp:`arriba`,KeyW:`arriba`,ArrowDown:`abajo`,KeyS:`abajo`,ArrowLeft:`izq`,KeyA:`izq`,ArrowRight:`der`,KeyD:`der`,ShiftLeft:`correr`,ShiftRight:`correr`,KeyJ:`morder`,KeyZ:`morder`,KeyK:`topetazo`,KeyX:`topetazo`,KeyL:`balar`,KeyC:`balar`,KeyB:`buena`,KeyV:`buena`,Tab:`verPatio`,KeyQ:`verPatio`,Enter:`pausa`,Escape:`pausa`,ControlLeft:`despacio`,ControlRight:`despacio`},Cu=class{mando=new xu;dedo=new _u;entrada={x:0,z:0,correr:0,topetazo:!1,morder:!1,balar:!1,buena:!1};verPatio=0;pausa=!1;pausaMantenida=0;brinco=!1;usando=typeof matchMedia==`function`&&matchMedia(`(pointer: coarse)`).matches?`dedo`:`teclado`;teclas=new Set;toques=new Set;pausaAnt=!1;mandoAnt=!1;m={x:0,z:0};constructor(e=window){e.addEventListener(`keydown`,e=>{let t=Su[e.code]??(this.brinco&&e.code===`Space`?`brincar`:void 0);t&&(e.repeat||this.toques.add(t),this.teclas.add(t),this.usando=`teclado`,e.preventDefault())}),e.addEventListener(`keyup`,e=>{let t=Su[e.code]??(e.code===`Space`?`brincar`:void 0);t&&this.teclas.delete(t)}),e.addEventListener(`blur`,()=>this.teclas.clear())}lee(e){let t=new Set([...this.teclas,...this.toques]),n=this.mando.lee(),r=this.entrada,i=this.dedo;this.toques.clear();let a=+!!t.has(`der`)-!!t.has(`izq`),o=+!!t.has(`arriba`)-!!t.has(`abajo`);if(t.has(`despacio`)&&(a*=.5,o*=.5),a&&o&&(a*=Math.SQRT1_2,o*=Math.SQRT1_2),n.conectado){let e=Math.hypot(n.x,n.y),t=e>.15||Object.values(n.valor).some(e=>e>.3);if(t&&!(this.usando===`dedo`&&(this.mandoAnt||Math.hypot(i.x,i.y)>0&&Math.hypot(i.x,i.y)>=e))&&(this.usando=`mando`),this.mandoAnt=t,e>Math.hypot(a,o)){let t=e>1?1/e:1;a=n.x*t,o=-n.y*t}}else this.mandoAnt=!1;i.tocado&&(this.usando=`dedo`),Math.hypot(i.x,i.y)>Math.hypot(a,o)&&(a=i.x,o=i.y),nl.alMundo(a,o,this.m),r.x=this.m.x,r.z=this.m.z;let s=n.valor;r.correr=Math.max(+!!t.has(`correr`),s.correr>.12?s.correr:0,i.correr>.12?i.correr:0),r.morder=t.has(`morder`)||s.morder>.5||i.esta(`morder`),r.topetazo=t.has(`topetazo`)||s.topetazo>.5||i.esta(`topetazo`),r.balar=t.has(`balar`)||s.balar>.5||i.esta(`balar`),r.buena=t.has(`buena`)||s.buena>.5||i.esta(`buena`),this.brinco&&(r.brincar=t.has(`brincar`)||s.brincar>.5||i.esta(`brincar`)),this.verPatio=Math.max(+!!t.has(`verPatio`),s.verPatio,i.verPatio),i.leido();let c=t.has(`pausa`)||s.pausa>.5;return this.pausa=c&&!this.pausaAnt,this.pausaMantenida=c?this.pausaMantenida+e:0,this.pausaAnt=c,r}},wu={"solo-sola":`sola`,sola:`sola`,boton:`boton`,botón:`boton`,mano:`mano`},Tu={sola:`se sube sola (sin botón)`,boton:`se sube sola y con el botón de brincar`,mano:`solo se sube brincando`};function Eu(e){let t=e===null?void 0:wu[e.trim().toLowerCase()];return t&&t!==`boton`?{modo:t,elegido:!0}:{modo:`boton`,elegido:!1}}var Du=`terrible.partida`,Ou=`terrible.partida.apartada.`,ku=`terrible.sonido`,Au=`Esta partida no se guarda en este aparato.`,ju=`No se ha podido leer la partida guardada.`,Mu=[`corral`,`huerto`,`pacas`],Nu=[[`campana`,`campana`],[`cubo`,`silla`]],Pu=[`patatas`,`gallina`],Fu=[`riego`,`espantapajaros`,`subir`],Iu=[[`botas`,`botas`]],Lu=[`barco`,`sombrero`,`siesta`,`huellas`],Ru=[`despertar`,`altillo`],zu=[[`butaca`,`butaca`],[`chorizo`,`chorizo`]],Bu=[`cuco`,`punta`],Vu={1:e=>({...e,id:`v1`,creada:0}),2:e=>{let t={};for(let[n,r]of Object.entries(e.zonas??{}))t[n]=r&&typeof r==`object`?{...r,secretaVista:!1,delTodo:!1}:r;return{...e,zonas:t}},3:e=>({...e,zonaDesde:0}),4:e=>({...e,fin:!1}),5:e=>{let t={};for(let[n,r]of Object.entries(e.zonas??{})){if(!r||typeof r!=`object`||n!==`patio`){t[n]=r;continue}let e=Array.isArray(r.rotas)?r.rotas:[],i=Array.isArray(r.secreta)?r.secreta:[],a=e.filter(e=>Mu.includes(e));for(let[e,t]of Nu)i.includes(e)&&!a.includes(t)&&a.push(t);t[n]={...r,rotas:a,secreta:i.filter(e=>Pu.includes(e))}}return{...e,zonas:t}},6:e=>{let t={};for(let[n,r]of Object.entries(e.zonas??{})){if(!r||typeof r!=`object`||n!==`huerto`){t[n]=r;continue}let e=Array.isArray(r.rotas)?r.rotas:[],i=Array.isArray(r.secreta)?r.secreta:[],a=e.filter(e=>Fu.includes(e));for(let[e,t]of Iu)i.includes(e)&&!a.includes(t)&&a.push(t);t[n]={...r,rotas:a,secreta:i.filter(e=>Lu.includes(e))}}return{...e,zonas:t}},7:e=>{let t={};for(let[n,r]of Object.entries(e.zonas??{})){if(!r||typeof r!=`object`||n!==`casa`){t[n]=r;continue}let e=Array.isArray(r.rotas)?r.rotas:[],i=Array.isArray(r.secreta)?r.secreta:[],a=e.filter(e=>Ru.includes(e));for(let[e,t]of zu)i.includes(e)&&!a.includes(t)&&a.push(t);t[n]={...r,rotas:a,secreta:i.filter(e=>Bu.includes(e))}}return{...e,zonas:t}}},Hu=0;function Uu(e=Date.now()){return`${e.toString(36)}-${(Hu++).toString(36)}-${Math.floor(Math.random()*1e9).toString(36)}`}function Wu(e=!0,t=Date.now()){return{version:8,id:Uu(t),creada:t,zona:`patio`,zonaDesde:0,zonas:{patio:Gu()},pasamontanas:!1,sonido:e,tiempo:0,fin:!1}}function Gu(){return{rotas:[],secreta:[],acabada:!1,secretaVista:!1,delTodo:!1,tiempo:0,pilladas:0}}var Ku=e=>Array.isArray(e)&&e.every(e=>typeof e==`string`);function qu(e){if(typeof e.id!=`string`||!e.id)return`falta el identificador`;if(typeof e.creada!=`number`||!Number.isFinite(e.creada))return`falta la fecha`;if(typeof e.zona!=`string`)return`falta la zona`;if(typeof e.zonaDesde!=`number`||!Number.isFinite(e.zonaDesde))return`falta cuándo cambió de zona`;if(!e.zonas||typeof e.zonas!=`object`||Array.isArray(e.zonas))return`faltan las zonas`;for(let[t,n]of Object.entries(e.zonas)){let e=n;if(!e||typeof e!=`object`||!Ku(e.rotas)||!Ku(e.secreta)||typeof e.acabada!=`boolean`||typeof e.secretaVista!=`boolean`||typeof e.delTodo!=`boolean`)return`la zona «${t}» está rota`}return typeof e.pasamontanas==`boolean`?typeof e.sonido==`boolean`?typeof e.tiempo!=`number`||!Number.isFinite(e.tiempo)||e.tiempo<0?`falta el tiempo`:typeof e.fin==`boolean`?null:`falta si se ha visto el final`:`falta el sonido`:`falta el pasamontañas`}function Ju(e,t=8,n=Vu){if(e===null)return{partida:null};let r;try{r=JSON.parse(e)}catch{return{partida:null,mal:`no es un texto de partida`}}if(!r||typeof r!=`object`||Array.isArray(r))return{partida:null,mal:`no es una partida`};if(typeof r.version!=`number`||!Number.isInteger(r.version)||r.version<1)return{partida:null,mal:`no dice su versión`};let i=r.version;if(i>t)return{partida:null,mal:`es de la versión ${i} y este juego llega a la ${t}`,nueva:!0};try{for(;i<t;){let e=n[i];if(!e)return{partida:null,mal:`falta la migración de la versión ${i}`};r=e(structuredClone(r)),i+=1,r.version=i}}catch(e){return{partida:null,mal:`la migración de la versión ${i} ha fallado: ${String(e?.message||e)}`}}let a=qu(r);return a?{partida:null,mal:a}:{partida:r}}var Yu=(e,t)=>[...new Set([...e,...t])];function Xu(e,t){if(!e)return{partida:t};if(e.id!==t.id)return e.creada>t.creada?{otra:e}:{partida:t};let n={};for(let r of new Set([...Object.keys(e.zonas),...Object.keys(t.zonas)])){let i=e.zonas[r]??Gu(),a=t.zonas[r]??Gu();n[r]={rotas:Yu(i.rotas,a.rotas),secreta:Yu(i.secreta,a.secreta),acabada:i.acabada||a.acabada,secretaVista:i.secretaVista||a.secretaVista,delTodo:i.delTodo||a.delTodo},e.zonas[r]&&i.tiempo===void 0||t.zonas[r]&&a.tiempo===void 0||(n[r].tiempo=Math.max(i.tiempo??0,a.tiempo??0),n[r].pilladas=Math.max(i.pilladas??0,a.pilladas??0))}let r=e.zonaDesde>t.zonaDesde?{zona:e.zona,zonaDesde:e.zonaDesde}:{zona:t.zona,zonaDesde:t.zonaDesde};return{partida:{...t,...r,zonas:n,tiempo:Math.max(e.tiempo,t.tiempo),fin:e.fin||t.fin}}}function Zu(){try{let e=globalThis.localStorage;if(!e)return null;let t=Du+`.prueba`;return e.setItem(t,`1`),e.removeItem(t),e}catch{return null}}var Qu=class{almacen;version;migraciones;apartada=null;aviso=null;bloqueado=!1;fallo=!1;constructor(e,t=8,n=Vu){this.almacen=e,this.version=t,this.migraciones=n}get puede(){return this.almacen!==null&&!this.bloqueado}get seGuarda(){return this.puede&&!this.fallo}avisos(){let e=[];return this.apartada&&e.push(ju),this.aviso?e.push(this.aviso):this.seGuarda||e.push(Au),e}leeSonido(){try{let e=this.almacen?.getItem(`terrible.sonido`)??null;return e===`1`||e!==`0`&&null}catch{return null}}guardaSonido(e){try{this.almacen?.setItem(ku,e?`1`:`0`)}catch{}}texto(){try{return this.almacen?.getItem(`terrible.partida`)??null}catch{return null}}carga(){if(!this.almacen)return null;let e=this.texto(),t=Ju(e,this.version,this.migraciones);return t.partida?t.partida:t.nueva?(this.bloqueado=!0,this.aviso=`Hay una partida de una versión más nueva del juego: esta no guarda nada.`,null):(t.mal&&e!==null&&this.aparta(e,t.mal),null)}guarda(e){if(!this.puede)return`no`;let t=Ju(this.texto(),this.version,this.migraciones);if(t.nueva)return this.bloqueado=!0,`no`;let n=Xu(t.partida,e);if(`otra`in n)return`otra`;try{this.almacen.setItem(Du,JSON.stringify({...n.partida,version:this.version}))}catch{return this.fallo=!0,`no`}return this.fallo=!1,Object.assign(e,n.partida),`guardada`}borra(){if(this.puede)try{this.almacen?.removeItem(Du)}catch{}}aparta(e,t){let n=this.almacen,r=Ou+new Date().toISOString();try{n.setItem(r,e)}catch{this.bloqueado=!0,this.aviso=`La partida guardada no se puede leer y no cabe una copia: esta vez no se guarda nada.`;return}try{n.removeItem(Du)}catch{}this.apartada={clave:r,porque:t};try{let e=[];for(let t=0;t<n.length;t++){let r=n.key(t);r?.startsWith(`terrible.partida.apartada.`)&&e.push(r)}e.sort();for(let t of e.slice(0,Math.max(0,e.length-3)))n.removeItem(t)}catch{}}},$u={id:`patio`,numero:1,nombre:`El patio`,idsNormas:[`corral`,`sombrero`,`silla`,`campana`,`ducha`,`periodico`,`huerto`,`pacas`],pasaCon:7,jugable:!0,nSecretas:3},ed={id:`casa`,numero:3,nombre:`La casa`,idsNormas:[`despertar`,`butaca`,`fantasma`,`bronca`,`boina`,`chorizo`,`lavadero`,`altillo`],pasaCon:7,jugable:!0,nSecretas:3},td={id:`era`,numero:4,nombre:`La era`,idsNormas:[`acercarse`,`debajo`,`platos`,`visita`,`foto`,`tocadiscos`,`encima`,`higuera`],jugable:!0,nSecretas:5},nd={id:`tejado`,numero:5,nombre:`El tejado`,idsNormas:[`tejado`,`ropa`,`caballete`,`chimenea`,`antena`,`tejas`,`ciguena`,`tragaluz`],jugable:!0},rd={id:`huerto`,numero:2,nombre:`El huerto`,idsNormas:[`riego`,`equivocada`,`mojada`,`botas`,`espantapajaros`,`culpa`,`tomates`,`subir`],pasaCon:7,jugable:!0,nSecretas:4},id={limites:{x0:-9.7,x1:6.9,z0:-9.85,z1:4.65},corral:{x0:-9.75,x1:-6.5,z0:-4.6,z1:-1.1},tendedero:{x0:2.9,x1:6.2,z:-1.3,alto:1.84},choques:[{nombre:`casa`,tipo:`caja`,ancho:8.92,fondo:4.46,base:0,subible:!1,x:-1.8,z:-6.77,alto:3.1,giro:0},{nombre:`escalon`,tipo:`caja`,ancho:1.7,fondo:.62,base:0,subible:!0,x:-1.3,z:-4.3,alto:.14,giro:0},{nombre:`poyete`,tipo:`caja`,ancho:2.6,fondo:.66,base:0,subible:!0,x:-3.9,z:-4.24,alto:.5,giro:0},{nombre:`maceta_puerta`,tipo:`circulo`,r:.3105,base:0,subible:!1,x:.22,z:-4.18,alto:.864},{nombre:`maceta_poyete`,tipo:`circulo`,r:.253,base:0,subible:!1,x:-2.3,z:-4.2,alto:.704},{nombre:`tapia_derecha`,tipo:`caja`,ancho:.56,fondo:11.26,base:0,subible:!1,x:7.2,z:-.45,alto:1.3,giro:0},{nombre:`tapia_huerto_a`,tipo:`caja`,ancho:1.8099999999999996,fondo:.56,base:0,subible:!1,x:3.475,z:-5.8,alto:1.3,giro:0},{nombre:`tapia_huerto_b`,tipo:`caja`,ancho:1.7100000000000004,fondo:.56,base:0,subible:!1,x:6.375,z:-5.8,alto:1.3,giro:0},{nombre:`cancela_huerto`,tipo:`caja`,ancho:1.2000000000000002,fondo:.3,base:0,subible:!1,x:4.95,z:-5.8,alto:1.3,giro:0},{nombre:`tapia_huerto_derecha`,tipo:`caja`,ancho:.56,fondo:4.3100000000000005,base:0,subible:!1,x:7.2,z:-8.175,alto:1.3,giro:0},{nombre:`cartel_huerto`,tipo:`circulo`,r:.08,base:0,subible:!1,x:3.15,z:-8,alto:.75},{nombre:`valla_huerto`,tipo:`caja`,ancho:4.8999999999999995,fondo:.2,base:0,subible:!1,x:4.9,z:-10.1,alto:1,giro:0},{nombre:`linde_huerto`,tipo:`caja`,ancho:.2,fondo:1.3999999999999992,base:0,subible:!1,x:2.68,z:-9.5,alto:1,giro:0},{nombre:`tapia_izquierda`,tipo:`caja`,ancho:.56,fondo:10.31,base:0,subible:!1,x:-10,z:.025,alto:1.3,giro:0},{nombre:`tapia_corral`,tipo:`caja`,ancho:3.86,fondo:.56,base:0,subible:!1,x:-8.1,z:-4.85,alto:1.3,giro:0},{nombre:`ribazo`,tipo:`caja`,ancho:18.2,fondo:1,base:0,subible:!1,x:-1.4,z:5.15,alto:.6,giro:0},{nombre:`valla_corral_a`,tipo:`caja`,ancho:1.0899999999999985,fondo:.16,base:0,subible:!1,x:-9.205,z:-1.1,alto:1.1,giro:0},{nombre:`valla_corral_b`,tipo:`caja`,ancho:1.0900000000000003,fondo:.16,base:0,subible:!1,x:-6.995,z:-1.1,alto:1.1,giro:0},{nombre:`valla_corral_c`,tipo:`caja`,ancho:3.55,fondo:.16,base:0,subible:!1,x:-6.5,z:-2.825,alto:1.1,giro:1.5708},{nombre:`caseta`,tipo:`caja`,ancho:1.8,fondo:1.55,base:0,subible:!1,x:-8.75,z:-3.85,alto:1.2,giro:0},{nombre:`tocon`,tipo:`circulo`,r:.2,base:0,subible:!0,x:-9.5,z:-1.85,alto:.42},{nombre:`cajon`,tipo:`caja`,ancho:.6,fondo:.5,base:0,subible:!0,x:-9.25,z:-2.62,alto:.82,giro:0},{nombre:`tejado_caseta`,tipo:`caja`,ancho:1.8,fondo:1.55,base:1,subible:!0,x:-8.75,z:-3.85,alto:.25,giro:0},{nombre:`pesebre`,tipo:`caja`,ancho:1.15,fondo:.45,base:0,subible:!1,x:-7.2,z:-4.3,alto:.5,giro:0},{nombre:`paca_abajo_0`,tipo:`caja`,ancho:1.15,fondo:.62,base:0,subible:!0,x:-4.55,z:-1.05,alto:.52,giro:0},{nombre:`paca_abajo_1`,tipo:`caja`,ancho:1.15,fondo:.62,base:0,subible:!0,x:-4.5227,z:-1.68,alto:.52,giro:.026},{nombre:`paca_abajo_2`,tipo:`caja`,ancho:1.15,fondo:.62,base:0,subible:!0,x:-4.5727,z:-2.31,alto:.52,giro:-.0067},{nombre:`paca_arriba_0`,tipo:`caja`,ancho:1.15,fondo:.62,base:.52,subible:!0,x:-4.51,z:-1.7,alto:.52,giro:-.0349},{nombre:`paca_arriba_1`,tipo:`caja`,ancho:1.15,fondo:.62,base:.52,subible:!0,x:-4.51,z:-2.33,alto:.52,giro:.0175},{nombre:`paca_suelta`,tipo:`caja`,ancho:1.15,fondo:.62,base:0,subible:!0,x:-3.3,z:-1.55,alto:.52,giro:1.4312},{nombre:`palo_tendedero_0`,tipo:`circulo`,r:.09,base:0,subible:!1,x:2.9,z:-1.3,alto:1.95},{nombre:`palo_tendedero_1`,tipo:`circulo`,r:.09,base:0,subible:!1,x:6.2,z:-1.3,alto:1.95},{nombre:`barreno`,tipo:`circulo`,r:.39,base:0,subible:!1,x:3.65,z:-.45,alto:.3},{nombre:`pozo`,tipo:`circulo`,r:.8,base:0,subible:!1,x:4.9,z:2.7,alto:.84},{nombre:`banco`,tipo:`caja`,ancho:1.45,fondo:.42,base:0,subible:!0,x:1.3,z:-3,alto:.46,giro:0},{nombre:`jardinera`,tipo:`caja`,ancho:1.64,fondo:.5,base:0,subible:!0,x:1.3,z:-3.5,alto:.55,giro:0}],puntos:{puerta_casa:{x:-1.3,z:-3.85,rumbo:0},campana:{x:-.35,z:-4.1,rumbo:3.1416},cancela_huerto:{x:4.95,z:-5.1,rumbo:3.1416},paca_riega:{x:3.9,z:-9,rumbo:0},paca_cava:{x:6.15,z:-7.6,rumbo:0},huerto_dentro:{x:4.9,z:-7.975,rumbo:0},caseta_tejado:{x:-8.75,z:-3.85,alto:1.25,rumbo:0},salida:{x:-7.45,z:-2.2,rumbo:0},cancela_corral:{x:-8.1,z:-1.1,rumbo:0},pacas_cima:{x:-4.51,z:-2.015,alto:1.04,rumbo:0},anselmo_tiende:{x:4.2,z:-.88,rumbo:3.1416},pozo:{x:3.8,z:2.7,rumbo:1.5708},anselmo_lee:{x:1.3,z:-3.02,alto:.46,rumbo:0},jardinera:{x:1.3,z:-3.5,alto:.55,rumbo:0},tiza_norma_1:{lado:1.5,x:-8,z:.5,rumbo:0,de:`corral`},tiza_norma_2:{lado:1.5,x:0,z:-1.3,rumbo:0,de:`sombrero`},tiza_norma_3:{lado:1.5,x:1.85,z:-.45,rumbo:0,de:`silla`},tiza_norma_4:{lado:1.5,x:-.3,z:-2.75,rumbo:0,de:`campana`},tiza_norma_5:{lado:1.5,x:3,z:3.3,rumbo:0,de:`ducha`},tiza_norma_6:{lado:1.5,x:1.9,z:-1.95,rumbo:0,de:`periodico`},tiza_norma_7:{lado:1.5,x:6.1,z:-4.5,rumbo:0,de:`huerto`},tiza_norma_8:{lado:1.5,x:-2.2,z:-2.75,rumbo:0,de:`pacas`},tiza_secreta_1:{lado:1.5,x:6.15,z:-2.6,rumbo:0,de:`secreta:gorro`},tiza_secreta_2:{lado:1.5,x:-1.2,z:3.6,rumbo:0,de:`secreta:patatas`},tiza_secreta_3:{lado:1.5,x:-6,z:.3,rumbo:0,de:`secreta:gallina`},tiza_secreta_4:{lado:1.5,x:5.2,z:.5,rumbo:0},tiza_secreta_5:{lado:1.5,x:-3.6,z:3,rumbo:0},nene_mira:{x:3.45,z:-5.7,alto:1.3,rumbo:0},nene_asoma:{x:2.8,z:-4.4,rumbo:-.5236},anselmo:{x:4.2,z:-.88,rumbo:3.1416},centro:{x:-1,z:1.6,rumbo:0},anselmo_riega:{x:-.2,z:-3.55,rumbo:3.1416},paca_espera:{x:4.95,z:-6.45,rumbo:0},corral_dentro:{x:-8.3,z:-2.3,rumbo:0},paca_mira:{x:4.95,z:-4.3,rumbo:0},anselmo_barre:{x:-2.15,z:-3.65,rumbo:0}},cosas:[{nombre:`campana`,tipo:`campana`,cordel:1.4,x:-.35,z:-4.34,y:2.15,alto:.19},{nombre:`cancela_huerto`,tipo:`cancela_huerto`,largo:.8600000000000001,abre:1.5708,x:4.52,z:-5.76,alto:1.14},{nombre:`cancela`,tipo:`cancela`,largo:1.1000000000000005,x:-8.65,z:-1.1,alto:1.05},{nombre:`sabana`,tipo:`prenda`,ancho:1.05,x:3.461,z:-1.3,y:1.7586,alto:1},{nombre:`camisa`,tipo:`prenda`,ancho:.62,x:4.286,z:-1.3,y:1.685,alto:.7},{nombre:`calcetin_1`,tipo:`calcetin`,ancho:.13,x:4.8305,z:-1.3,y:1.6857,alto:.62},{nombre:`calcetin_2`,tipo:`calcetin`,ancho:.13,x:5.0945,z:-1.3,y:1.701,alto:.62},{nombre:`pasamontanas`,tipo:`pasamontanas`,ancho:.3,x:5.639,z:-1.3,y:1.7586,alto:.4},{nombre:`pozo`,tipo:`pozo`,radio:.8,agua:.62,salpica:1.7,x:4.9,z:2.7,alto:.84},{nombre:`pozo_polea`,tipo:`polea`,radio:.1,x:4.9,z:2.7,y:2},{nombre:`pozo_cuerda`,tipo:`cuerda_pozo`,largo:1,reposo:.75,tope:1.38,x:5,z:2.7,y:2},{nombre:`pozo_cubo`,tipo:`cubo_pozo`,radio:.165,x:5,z:2.7,y:1.25,alto:.42},{nombre:`periodico`,tipo:`periodico`,ancho:.54,manos:.26,x:1.66,z:-2.98,y:.495,alto:.38},{nombre:`carretilla`,tipo:`carretilla`,ancho:.62,fondo:1.32,rueda:.17,x:.55,z:2.75,alto:.56,rumbo:.4887},{nombre:`escoba`,tipo:`escoba`,inclina:.3491,largo:1.32,radio:.1,x:.98,z:3,rumbo:-2.0944},{nombre:`torre_macetas`,tipo:`torre_macetas`,radio:.212,piezas:3,alturas:[0,.31,.5658],x:2.15,z:.55,alto:.775},{nombre:`bolsa_1`,tipo:`bolsa`,franja:`rojo`,radio:.15,x:-4.4,z:-3.3,y:0,alto:.07,rumbo:.3491},{nombre:`bolsa_2`,tipo:`bolsa`,franja:`anil`,radio:.15,x:5.4,z:-1.45,y:0,alto:.07,rumbo:-.6109},{nombre:`bolsa_3`,tipo:`bolsa`,franja:`olivo`,radio:.15,x:5.85,z:3.35,y:0,alto:.07,rumbo:1.0472},{nombre:`bolsa_4`,tipo:`bolsa`,franja:`teja`,radio:.15,x:1.75,z:-3,y:0,alto:.07,rumbo:1.6581},{nombre:`bolsa_5`,tipo:`bolsa`,franja:`almagra`,radio:.15,x:-7.35,z:-3.55,y:0,alto:.07,rumbo:-.2618},{nombre:`gallina_1`,tipo:`gallina`,x:-1.6,z:2.2,rumbo:.6981},{nombre:`gallina_2`,tipo:`gallina`,x:-2.5,z:1.5,rumbo:-1.9199},{nombre:`gallina_3`,tipo:`gallina`,x:-.6,z:1.3,rumbo:2.7925},{nombre:`cubo`,tipo:`cubo`,radio:.2,x:.9,z:-.3,alto:.385}],triangulos:{patio:39210,cosas:13218,terrible:19892,anselmo:6480,paca:7646,nene:3592,tiza:1602}},ad=.78;function od(e){return{nombre:e.dato.nombre,tipo:`cubo`,get x(){return e.p.x},get y(){return e.p.y},get z(){return e.p.z},get revuelta(){return e.estado===`quieto`&&!e.enCasa&&!e.enAsiento},casaX:e.dato.x,casaZ:e.dato.z,dejaDesde:.6,lleva:(t,n,r)=>e.lleva(t,n,r),devuelve:()=>e.deja(e.dato.x,e.dato.z),suelta:(t,n)=>e.deja(t,n),pose:()=>({x:e.p.x,y:e.p.y,z:e.p.z,rumbo:0}),poseCasa:()=>({x:e.dato.x,y:e.medio,z:e.dato.z,rumbo:0})}}function sd(e,t){return{nombre:e.dato.nombre,tipo:e.dato.tipo,get x(){return e.p.x},get y(){return e.p.y},get z(){return e.p.z},get revuelta(){return e.estado===`suelo`},casaX:e.dato.x,casaZ:t+.42,lleva:(t,n,r)=>{e.estado=`llevada`,e.p.set(t,n,r)},devuelve:()=>e.tiende(),pose:()=>({x:e.p.x,y:e.p.y,z:e.p.z,rumbo:0}),poseCasa:()=>({x:e.dato.x,y:e.dato.y??1.8,z:e.dato.z,rumbo:0})}}function cd(e){return{nombre:e.dato.nombre,tipo:`carretilla`,get x(){return e.x},y:0,get z(){return e.z},get revuelta(){return e.estado===`quieta`&&!e.enCasa},get casaX(){return e.dato.x-Math.sin(e.dato.rumbo??0)*(e.largo/2+.3)},get casaZ(){return e.dato.z-Math.cos(e.dato.rumbo??0)*(e.largo/2+.3)},alcance:e.largo/2+.55,dejaDesde:.25,lleva:(t,n,r,i)=>{let a=.42;e.lleva(t-Math.sin(i)*a,r-Math.cos(i)*a,i)},pose:()=>{let t=e.largo/2+.3-.42;return{x:e.x-Math.sin(e.rumbo)*t,y:ad,z:e.z-Math.cos(e.rumbo)*t,rumbo:e.rumbo}},poseCasa:()=>{let t=e.dato.rumbo??0,n=e.largo/2+.3-.42;return{x:e.dato.x-Math.sin(t)*n,y:ad,z:e.dato.z-Math.cos(t)*n,rumbo:t}},devuelve:()=>e.devuelve(),suelta:()=>{e.estado=`quieta`,e.choque.activo=!0}}}function ld(e,t,n){return{nombre:e.nombre,tipo:`maceta`,get x(){return e.p.x},get y(){return e.p.y},get z(){return e.p.z},get revuelta(){return e.estado===`quieta`&&t.slice(0,e.k).every(e=>e.estado===`torre`)},get casaX(){return e.torre.dato.x},get casaZ(){return e.torre.dato.z},dejaDesde:.6,lleva:(t,n,r)=>e.lleva(t,n,r),devuelve:()=>e.enSuTorre(),suelta:(t,r)=>e.deja(t,r,n),pose:()=>({x:e.p.x,y:e.p.y,z:e.p.z,rumbo:0}),poseCasa:()=>({x:e.torre.dato.x,y:e.torre.alturas[e.k]+e.alto/2,z:e.torre.dato.z,rumbo:0})}}function ud(e,t){return{nombre:e.dato.nombre,tipo:`escoba`,get x(){return e.medio.x},y:0,get z(){return e.medio.z},get revuelta(){return e.estado===`suelo`&&t()},casaX:e.dato.x,casaZ:e.dato.z,dejaDesde:.6,lleva:(t,n,r,i)=>{e.coge(`manos`),e.manos.x=t,e.manos.y=n,e.manos.z=r,e.manos.rumbo=i},devuelve:()=>{t()?e.devuelve():e.suelta(e.dato.x,e.dato.z,e.dato.rumbo??0)},suelta:(t,n,r)=>e.suelta(t+Math.sin(r)*.4,n+Math.cos(r)*.4,r+Math.PI/2),pose:()=>({x:e.medio.x,y:.5,z:e.medio.z,rumbo:e.rumbo}),poseCasa:()=>({x:e.dato.x,y:.5,z:e.dato.z,rumbo:e.dato.rumbo??0})}}function dd(e){return{nombre:e.dato.nombre,tipo:`periodico`,get x(){return e.dato.x},get y(){return e.dato.y??.5},get z(){return e.dato.z},revuelta:!1,casaX:e.dato.x,casaZ:e.dato.z,lleva:()=>{e.roto&&!e.enManos&&(e.roto=!1,e.bocados=0),e.enManos=!0},devuelve:()=>{e.enManos=!1},suelta:()=>{e.enManos=!1},pose:()=>({x:e.dato.x,y:e.dato.y??.5,z:e.dato.z,rumbo:0}),poseCasa:()=>({x:e.dato.x,y:e.dato.y??.5,z:e.dato.z,rumbo:0})}}var fd=1.3,pd=class{nombre;estado=`puesto`;p={x:0,y:0,z:0};rumbo=0;desde={x:0,y:0,z:0};hasta={x:0,y:0,z:0};tCae=0;ruta=[];rodado=0;constructor(e){this.nombre=e}deja(e,t,n){this.p.x=e,this.p.y=t,this.p.z=n,this.estado=`suelo`}resbala(e,t,n){let r=t-this.p.x,i=n-this.p.z,a=Math.hypot(r,i)||1,o=t,s=n;for(let t=.1;t<a;t+=.1){let n=this.p.x+r/a*t,c=this.p.z+i/a*t;if(e.cima(n,c)<.01&&!e.enPunto(n,c,0,.25)){o=n,s=c;break}}this.cae(o,0,s)}cae(e,t,n){Object.assign(this.desde,this.p),this.hasta.x=e,this.hasta.y=t,this.hasta.z=n,this.tCae=0,this.estado=`cae`}rueda(e){this.ruta=e.map(e=>({...e})),this.p.y=.05,this.estado=`rueda`}paso(t){if(this.estado===`rueda`){let e=fd*t;for(;e>0&&this.ruta.length;){let t=this.ruta[0],n=t.x-this.p.x,r=t.z-this.p.z,i=Math.hypot(n,r);i<=e?(this.p.x=t.x,this.p.z=t.z,this.ruta.shift(),e-=i,this.rodado+=i):(this.p.x+=n/i*e,this.p.z+=r/i*e,this.rodado+=e,this.rumbo=Math.atan2(n,r),e=0)}this.ruta.length||(this.estado=`suelo`);return}if(this.estado!==`cae`)return;this.tCae+=t;let n=Math.min(1,this.tCae/.5),r=e(n);this.p.x=this.desde.x+(this.hasta.x-this.desde.x)*r,this.p.z=this.desde.z+(this.hasta.z-this.desde.z)*r,this.p.y=this.desde.y+(this.hasta.y-this.desde.y)*n*n+.15*Math.sin(Math.PI*n),this.rumbo+=t*6,n>=1&&(this.estado=`suelo`)}},md={anda:`suyo`,tiende:`suyo`,lee:`suyo`,barre:`suyo`,riega:`suyo`,cava:`suyo`,cosecha:`suyo`,vacia:`suyo`,sienta:`suyo`,duerme:`suyo`,calza:`suyo`,aPorBotas:`suyo`,aPorCosa:`suyo`,acude:`mosqueado`,palmas:`mosqueado`,mosqueado:`mosqueado`,respingo:`visto`,persigue:`visto`,protesta:`visto`,agujero:`susto`,echa:`echa`,cierra:`echa`,sacaUmbral:`echa`,jarras:`echa`,recoge:`recoge`,rine:`recoge`,susto:`susto`,levanta:`susto`,busca:`susto`,quita:`susto`,mojado:`susto`,sinGorro:`susto`,aPorGorro:`susto`,reclama:`susto`,poneGorro:`susto`,abre:`mosqueado`,sale:`mosqueado`,mira:`mosqueado`,vuelve:`mosqueado`,cierraPuerta:`mosqueado`,saca:`echa`,aPuerta:`mosqueado`,otea:`mosqueado`,espanto:`susto`,numero:`susto`},hd=new Set([`abre`,`sale`,`mira`,`vuelve`,`cierraPuerta`]),gd={lado:.3,delante:-.14,y:.62},_d=14,vd=.45,yd={x:0,z:0,con:null},bd=class{datos;rodeoJusto;nombre;x;z;rumbo;estado;t=0;signo=``;tSigno=0;cubo=!1;miraX=0;miraZ=0;pesoMira=0;mosqueo=0;laHaVisto=!1;vel=0;llevando=null;herramienta=null;asiento=null;zona;recinto;pu=null;mira;caminoAbierto;caminoCabraAbierto;llamadas=[];tDentro=0;tPuerta=0;tEstorbo=0;abiertaAntes=!1;gorro;tAlto=0;tGorro=0;tarea=0;tTarea=0;ultimo=0;atascos=0;forzadas=0;vecesPasa=0;estorbos=0;terribleEnMedio=!1;apartaT=0;apartaA={x:0,z:0};apartadas=0;dondeAtascos=[];visitas={suyo:1,mosqueado:0,visto:0,echa:0,recoge:0,susto:0};casa;sitios;puertaCasa;enCubo=null;tBusca=0;rindeBusca=d.rindeCoger;sinHerramienta=!1;choque;camino;caminoPisa;caminoCabra;descalza=!1;tBotas=0;enAltoDesde;ruta=[];rutaA={x:1e9,z:1e9};tRuta=99;tVista=0;alarma=!1;tVisto=0;tPierde=0;vistaX=0;vistaZ=0;harto=-99;objetivo=null;enOrilla=!1;esperasOrilla=0;fase=`suspira`;tFase=0;ignora=new Map;rinde=d.rindeCoger;quiere=!1;atX=0;atZ=0;tAt=0;sinAvanzar=0;x0=0;z0=0;rumbo0=0;constructor(e,t,n=t.datos,r=d.radio,i=!1,a=n){this.datos=e,this.rodeoJusto=i,this.nombre=e.nombre,this.enAltoDesde=e.enAlto??d.alto,this.casa=t.punto(e.casa),this.sitios=e.rutina.map(e=>xd(e,t)),this.x=this.casa.x,this.z=this.casa.z,this.rumbo=this.casa.rumbo,this.choque=t.pon({nombre:e.nombre,tipo:`circulo`,x:this.x,z:this.z,r:d.radio,base:0,alto:1.8,subible:!1}),this.camino=gn.de(n,d.radio),this.caminoPisa=gn.de(a,d.radio),this.caminoCabra=gn.de(a,.3);let o=e.trozo?a.zonas?.[e.trozo]:void 0;if(e.trozo&&!o)throw Error(`No hay trozo «${e.trozo}» en los datos`);let s=e.soloEn?t.punto(e.soloEn):e.trozo?t.punto(e.trozo):null;this.zona=s?dn.de(a,s.x,s.z,r,o,e.trozo):null,this.recinto=s?dn.de(a,s.x,s.z,.05,o,e.trozo):null;let c=e.puerta;this.mira=c?t.punto(c.mira):null,this.caminoAbierto=c?gn.de(n,d.radio,c.cancela):null,this.caminoCabraAbierto=c?gn.de(n,.3,c.cancela):null,this.gorro=e.prenda?new pd(e.prenda.nombre):null,this.puertaCasa=e.abre?t.punto(e.abre):null;let l=0;this.sitios.forEach((e,t)=>{Math.hypot(e.x-this.x,e.z-this.z)<Math.hypot(this.sitios[l].x-this.x,this.sitios[l].z-this.z)&&(l=t)}),this.tarea=l;let u=this.sitios[l];this.estado=Math.hypot(u.x-this.x,u.z-this.z)<.1?e.rutina[l].que:`anda`}get regla(){return md[this.estado]}get cam(){let e=this.regla;return e===`visto`||e===`echa`||e===`recoge`||this.estado===`aPorBotas`||this.estado===`aPorCosa`||this.estado===`acude`?this.caminoPisa:this.camino}get dormita(){let e=this.datos.cabezada;return!!e&&this.estado===`sienta`&&this.t>e&&this.tTarea<this.datos.rutina[this.tarea].dura-1.2}get agachada(){return!!this.datos.agachada&&(this.estado===`riega`||this.estado===`cava`||this.estado===`cosecha`)&&this.pesoMira<.5&&this.enderezada<=0}get enderezada(){if(!this.datos.agachada||this.estado!==`riega`&&this.estado!==`cava`&&this.estado!==`cosecha`||this.tTarea<d.vistazo)return-1;let e=this.tTarea%d.vistazo;return e<d.endereza?e:-1}get sentado(){return this.estado===`lee`||this.estado===`sienta`||this.estado===`agujero`}puedeIr(e,t){return!this.zona||this.fueraDeTrozo||this.zona.tiene(e,t)||this.abierta&&this.enUmbral(e,t)}fueraDeTrozo=!1;get abierta(){return!!this.pu?.abierta}enUmbral(e,t){let n=this.arrimaUmbral(e,t);if(n.t<=1&&Math.hypot(n.x-e,n.z-t)<=.5)return!0;let r=this.miraLado,i=this.mira;if(!r||!i)return!1;let a=r.x-i.x,o=r.z-i.z,s=Math.max(0,Math.min(1,((e-i.x)*a+(t-i.z)*o)/(a*a+o*o||1)));return Math.hypot(i.x+a*s-e,i.z+o*s-t)<=.5}miraLado=null;enLado=!1;dejaPaso=!1;eligeLado(e){this.miraLado=null,this.enLado=!1,this.dejaPaso=!1;let t=this.mira,n=this.pu?.dentro;if(!d.pasoDeLado||!t||!n||!e.echadero.corto)return;let r=t.x-n.x,i=t.z-n.z,a=Math.hypot(r,i)||1,o=e.cabra,s=i/a,c=-r/a,l=(o.x-t.x)*s+(o.z-t.z)*c>=0?1:-1;for(let n of[l,-l]){let o=t.x+r/a*.75+s*n*1.15,l=t.z+i/a*.75+c*n*1.15;if(!(e.sitio.enPunto(o,l,.5,.3)||this.enRecinto(e,o,l))){this.miraLado={x:o,z:l};return}}}arrimaUmbral(e,t){let n=this.pu.dentro,r=this.mira,i=r.x-n.x,a=r.z-n.z,o=i*i+a*a||1,s=((e-n.x)*i+(t-n.z)*a)/o,c=Math.max(0,Math.min(1,s));return{x:n.x+i*c,z:n.z+a*c,t:s}}enRecinto(e,t,n){return!!this.recinto?.tiene(t,n)||e.ajeno(this,t,n)}get enPuerta(){return hd.has(this.estado)}get aTiro(){return!this.cubo&&!this.llevando&&(this.regla===`suyo`||this.regla===`mosqueado`)}get sitio(){return this.sitioPuesto??this.sitios[this.tarea]}sitioPuesto=null;ponSitio(e){this.sitioPuesto=e}descubre(e){this.sabe.add(e)}coloca(e,t,n){this.x=e,this.z=t,this.rumbo=n,this.choque.x=e,this.choque.z=t}vuelveATarea(){this.regla===`suyo`&&this.estado!==`anda`&&this.pasa(`anda`)}rineA=null;rineDesde={x:0,z:0};rineSeg=0;tRine=0;rine(e,t,n,r,i=!1,a=!1){return this.estado!==`recoge`&&!(i&&this.estado===`mosqueado`)||this.llevando?!1:(this.fueraDeTrozo=a&&!!this.zona,this.rineA=t,this.rineDesde=e,this.rineSeg=r,this.rineMira=n,this.tRine=0,this.objetivo=null,this.pon(`?`),this.pasa(`rine`),!0)}rineMira=0;get rinendo(){return this.estado===`rine`&&this.tRine>0}dejaDeRenir(){this.estado===`rine`&&(this.rineA=null,this.tRine=0,this.pon(``),this.pasa(`recoge`),this.fase=`va`,this.tFase=0,this.objetivo=null)}recogeTambien(e){this.porRecoger?.add(e)}alBrazo=!1;alarga(e){this.estado===this.datos.rutina[this.tarea].que&&(this.tTarea=Math.min(this.tTarea,this.datos.rutina[this.tarea].dura-e))}pasmo=0;encara(e,t){this.gira(e,t*.45)}pasa(e,t,n){let r=this.regla;if(this.enCubo&&e!==`lee`&&e!==`agujero`){let e=this.enCubo.levanta;this.enCubo=null,e()}this.estado=e,this.signo===`z z`&&(this.signo=``),this.asiento=(e===`lee`||e===`sienta`||e===`agujero`)&&this.sitio.atras!==void 0?{atras:this.sitio.atras,alto:this.sitio.alto??.46}:null,md[e]!==`suyo`&&e!==`agujero`&&!(e===`echa`&&this.periodicazo)&&this.herramienta&&this.dejaHerramienta(),e!==`echa`&&(this.periodicazo=!1),this.t=0,this.tPuerta=0,this.quiere=!1,this.sinAvanzar=0;let i=this.regla;i!==r&&(this.visitas[i]++,i!==`suyo`&&(this.alarma=!0),t&&n&&t(n,{quien:this.nombre,x:this.x,z:this.z}))}vioCabra=!1;seRinde(e){this.harto=Math.max(this.harto,e)}antesDelNumero=null;numero(e){this.estado===`numero`||(this.antesDelNumero=this.estado,this.estado=`numero`,this.t=0,this.vel=0),this.pon(e)}finNumero(e=!1){this.estado===`numero`&&(this.estado=e?`anda`:this.antesDelNumero??`anda`,e&&(this.t=0,this.gesto=``),this.antesDelNumero=null,this.ruta=[],this.sinAvanzar=0,this.pon(``))}signoSuelto(e){this.pon(e)}pon(e){e!==this.signo&&(this.tSigno=0),this.signo=e}testigo=!1;dejaHerramienta(){let e=this.herramienta;this.herramienta=null,Math.hypot(e.casaX-this.x,e.casaZ-this.z)<1.5?e.devuelve():e.suelta?.(this.x,this.z,this.rumbo)}antojada=null;antoja(e,t,n=!1){let r=this.datos.rutina.findIndex(t=>t.que===e),i=this.datos.rutina[this.tarea];return r<0||r===this.tarea&&!n||this.regla!==`suyo`||this.estado!==i.que?!1:(this.antojada=r,this.tTarea=Math.max(this.tTarea,i.dura-t),!0)}periodicazo=!1;papel=!1;aguanta(e){this.estado===`lee`&&(this.tTarea=Math.min(this.tTarea,this.datos.rutina[this.tarea].dura-e))}descubreAgujero(e,t){return this.estado===`lee`&&(this.ultimo=e,this.pon(`?!`),this.pasa(`agujero`,t,`susto`),!0)}cubazo(e){this.cubo=!0,e(`susto`,{quien:this.nombre,x:this.x,z:this.z}),this.ultimo=NaN,this.x0=this.x,this.z0=this.z,this.rumbo0=this.rumbo,this.vel=0,this.pon(`?!`),this.pasa(`susto`)}mojado(e,t){let n=this.regla;return n===`echa`||n===`susto`||this.llevando?!1:(this.ultimo=e,this.vel=0,this.pon(`?!`),this.pasa(`mojado`,t,`susto`),!0)}tCapucha=-1/0;espantoFuera=!1;espanto(e){this.tCapucha=e.t,this.espantoFuera=this.enPuerta,this.ultimo=e.t,this.vel=0,this.testigo=!1,this.miraX=e.cabra.x,this.miraZ=e.cabra.z,this.pesoMira=1,this.pon(`?!`),e.avisa(`capucha`,{quien:this.nombre,x:this.x,z:this.z}),this.pasa(`espanto`,e.avisa,`susto`)}pierdeGorro(e,t){this.ultimo=e,this.vel=0,this.tAlto=0,this.tGorro=0,this.pon(`?!`),this.pasa(`sinGorro`,t,`susto`)}campana(e,t){let n=this.regla;!this.puertaCasa||n!==`suyo`&&n!==`mosqueado`||this.enPuerta||this.estado===`aPuerta`||this.estado===`otea`||(this.ultimo=e,this.vel=0,this.pon(``),this.pasa(`aPuerta`,t,`mosqueo`))}aLaPuerta(e,t){let n=this.puertaCasa,r=e.cabra;if(this.ultimo=e.t,this.estado===`aPuerta`){if(this.pesoMira=b(this.pesoMira,0,t*3),this.t>25){this.aLoSuyo(e);return}if(!this.camina(e,n.x,n.z,d.anda,t,.15)||(this.gira(n.rumbo,t),Math.abs(i(n.rumbo-this.rumbo))>.08))return;this.rumbo=n.rumbo,this.pesoMira=0;let a=this.ve(r.x,r.y,r.z,e.vista)||Math.hypot(r.x-this.x,r.z-this.z)<c.puertaVe&&!e.vista.tapa(this.x,d.ojos,this.z,r.x,r.y+.45,r.z);if(e.avisa(`a-la-puerta`,{quien:this.nombre,nadie:!a,x:this.x,z:this.z}),a){this.ruidoX=r.x,this.ruidoZ=r.z,this.mosqueado(r.x,r.z,e.avisa),this.pon(`¡tú!`);return}this.pon(`?`),this.pasa(`otea`);return}this.quieto();let a=Math.sin(this.t/c.otea*Math.PI*2)*1.2;this.miraX=this.x+Math.sin(this.rumbo+a)*3,this.miraZ=this.z+Math.cos(this.rumbo+a)*3,this.pesoMira=.45,this.t>c.otea&&(this.pesoMira=0,this.aLoSuyo(e))}ponGorro(){let e=this.gorro,t=this.datos.prenda,n=this.asiento?.atras??0;e.p.x=this.x-Math.sin(this.rumbo)*n,e.p.z=this.z-Math.cos(this.rumbo)*n,e.p.y=this.sentado?t.sentado+(this.enCubo?.alto??0):t.alto,e.rumbo=this.rumbo}aMano(e,t){if(this.puedeIr(e,t))return!0;let n=this.zona.arrima(e,t);return Math.hypot(n.x-e,n.z-t)<d.llegaCoger+.5}llegaA(e,t,n){return!Sd(e,t,n)&&this.puedeIr(t,n)&&!e.ajeno(this,t,n)}aPorGorro(e,t){let n=this.gorro,r=e.cabra;this.ultimo=e.t,this.tGorro+=t,this.pesoMira=b(this.pesoMira,1,t*3);let i=!1;if(n.estado===`boca`){this.miraX=r.x,this.miraZ=r.z;let a=Math.hypot(r.x-this.x,r.z-this.z);if(r.y>=this.enAltoDesde||!this.llegaA(e,r.x,r.z))i=!0,this.llegaA(e,r.x,r.z)?this.camina(e,r.x,r.z,d.anda,t,1.25,.5):this.quieto(),this.tAlto+=t,this.tAlto>d.resbala&&r.y>=this.enAltoDesde&&(e.suelta(),this.tAlto=0);else if(a<=d.alcanza+.1&&r.enSuelo){e.suelta(),n.estado=`manos`,this.pasa(`poneGorro`);return}else this.tAlto=0,this.camina(e,r.x,r.z,d.persigue,t,.6,.4)}else if(n.estado===`suelo`){if(this.miraX=n.p.x,this.miraZ=n.p.z,n.p.y>=d.altoGorro||!this.llegaA(e,n.p.x,n.p.z))i=!0,this.llegaA(e,n.p.x,n.p.z)?(this.camina(e,n.p.x,n.p.z,d.anda,t,1.25,.5)||this.sinAvanzar>.9)&&this.quieto():this.quieto(),this.tAlto+=t,n.p.y>=d.altoGorro&&this.tAlto>d.resbala?(n.resbala(e.sitio,this.x,this.z),this.tAlto=0):n.p.y<d.altoGorro&&this.tAlto>d.resbala&&(this.vientoGorro(e),this.tAlto=0);else{this.tAlto=0;let r=this.camino.cabe(n.p.x,n.p.z)?d.llegaCoger:d.llegaCoger+.75;if(this.camina(e,n.p.x,n.p.z,d.anda,t,r)||Math.hypot(n.p.x-this.x,n.p.z-this.z)<r+.3&&this.sinAvanzar>0){n.estado=`manos`,this.pasa(`poneGorro`);return}}}else this.quieto();this.tGorro>d.rindeGorro&&n.estado===`suelo`&&(this.vientoGorro(e),this.tGorro=0),i&&this.estado!==`reclama`?this.pasa(`reclama`):!i&&this.estado!==`aPorGorro`&&this.pasa(`aPorGorro`)}aPorBotas(e,t){let n=e.cosas.find(e=>e.nombre===this.datos.botas),r=e.cabra;if(!n||n.puesta){this.descalza=!1,this.esperaBotas=!1,this.pasa(`anda`);return}if(n.enBoca){this.tBotas=0,this.miraX=r.x,this.miraZ=r.z,this.pesoMira=b(this.pesoMira,1,t*3);let n=Math.hypot(r.x-this.x,r.z-this.z);!this.llegaA(e,r.x,r.z)||r.y>=this.enAltoDesde?this.quieto():n<=d.alcanza+.1&&r.enSuelo?e.suelta():this.camina(e,r.x,r.z,d.anda,t,.6,.4);return}if(this.tBotas===0&&(this.rindeBotas=Math.max(d.rindeGorro,4+2*Math.hypot(n.x-this.x,n.z-this.z)/d.anda)),this.tBotas+=t,n.revuelta&&(!this.llegaA(e,n.x,n.z)||this.tBotas>this.rindeBotas)){e.vuelveSola(n),this.esperaBotas=!0,this.pasa(`anda`);return}let i=this.cam.cabe(n.x,n.z)?d.llegaCoger:d.llegaCoger+.75;(this.camina(e,n.x,n.z,d.anda,t,i)||Math.hypot(n.x-this.x,n.z-this.z)<i+.3&&this.sinAvanzar>0)&&this.pasa(`calza`)}esperaBotas=!1;rindeBotas=d.rindeGorro;empiezaCon(e){let t=this.datos.rutina[this.tarea].con,n=t?e.find(e=>e.nombre===t):null;if(!n||this.estado===`anda`)return;this.herramienta=n;let r=this.manos();this.alzado=n,this.mano={x:r.x,y:r.y,z:r.z,rumbo:this.rumbo},n.lleva(r.x,r.y,r.z,this.rumbo)}alAlcanceDesdeAbajo(e){if(this.datos.enAlto===void 0||!this.zona||e.y>=this.enAltoDesde)return!1;let t=this.zona.arrima(e.x,e.z);return Math.hypot(t.x-e.x,t.z-e.z)<d.alcanza}laAlcanza(e,t){let n=e.cosas.find(e=>e.nombre===t);return!!n&&!n.enBoca&&e.cabra.enBoca!==t&&!Sd(e,n.x,n.z)&&this.aMano(n.x,n.z)}alcanza(e,t){return this.aMano(e,t)}vientoGorro(e){let t=this.gorro,n=this.manos();t.rueda(e.rutaSuelo(t.p.x,t.p.z,n.x,n.z))}oye(e,t,n,r){let i=this.regla;i!==`suyo`&&i!==`mosqueado`||this.atiende||(this.estado===`aPuerta`||this.estado===`otea`?this.ultimo=n:(this.ultimo=n,this.enPuerta?(this.miraX=e,this.miraZ=t):(this.ruidoX=e,this.ruidoZ=t,this.mosqueado(e,t,r))))}llaman(e,t,n){let r=this.datos.puerta,i=this.regla;!r||!this.pu||this.pu.abierta&&!this.pu.fija||this.enPuerta||i!==`suyo`&&i!==`mosqueado`||(this.llamadas=this.llamadas.filter(t=>e-t<d.llamadas),this.llamadas.push(e),!t&&this.llamadas.length<r.llamadas||(this.llamadas=[],this.ultimo=e,this.vel=0,this.pon(`?`),this.pasa(`abre`,n,`mosqueo`)))}ruidoX=1e9;ruidoZ=1e9;tMosqueo=0;laVe=!1;respingo(e,t){this.aTiro&&(this.ultimo=e,this.laHaVisto=!0,this.pon(`!`),this.pasa(`respingo`,t,`visto`))}sigueDespierto(e){this.estado===`mosqueado`&&(this.mosqueo=Math.max(this.mosqueo,e),this.tMosqueo=0)}mosqueado(e,t,n){this.miraX=e,this.miraZ=t,this.mosqueo=this.datos.mosqueo??d.mosqueo,this.tMosqueo=0,this.laVe=!1,this.pon(`?`),this.estado!==`mosqueado`&&(this.vel=0,this.pasa(`mosqueado`,n,`mosqueo`))}visto(e){this.laHaVisto=!0,this.vioCabra=!0,this.ultimo=e.t,this.tVisto=0,this.tPierde=0,this.vistaX=e.cabra.x,this.vistaZ=e.cabra.z,this.pon(`!`),this.pasa(`persigue`,e.avisa,`visto`)}vigilada(e){let t=this.datos.vigila;if(!t)return null;let n=null,r=null;for(let i of e.cosas)if(t.includes(i.tipo)){if(!i.revuelta&&!i.enBoca)this.sabe.delete(i.nombre);else if(!this.sabe.has(i.nombre)&&(this.ve(i.x,Math.min(i.y,this.enAltoDesde-.01)+.3,i.z,e.vista)||this.ve(i.casaX,.3,i.casaZ,e.vista))&&this.sabe.add(i.nombre),this.sabe.has(i.nombre)){if(i.enBoca)n??=i;else if(this.puedeIr(i.x,i.z)&&!e.ajeno(this,i.x,i.z)){let t=this.ignora.get(i.nombre);if(t&&Math.hypot(t.x-i.x,t.z-i.z)<.25&&e.t<t.hasta)continue;r??=i}}}return n??r}sabe=new Set;aRecoger(e,t,n){this.ultimo=e.t,this.gesto=t.some(e=>e.tipo===`cartel`)?`rasca`:``,this.porRecoger=new Set(t.map(e=>e.nombre)),this.fase=`suspira`,this.tFase=0,this.objetivo=null,this.pon(n),this.pasa(`recoge`,e.avisa,`recoge`)}aPorCosa(e,t){let n=this.vigilada(e),r=e.cabra;if(!n){this.aLoSuyo(e);return}if(!n.enBoca){this.aRecoger(e,[n],`?`);return}this.miraX=r.x,this.miraZ=r.z,this.pesoMira=b(this.pesoMira,1,t*3);let i=Math.hypot(r.x-this.x,r.z-this.z);!this.llegaA(e,r.x,r.z)||r.y>=this.enAltoDesde?this.quieto():i<=d.alcanza+.1&&r.enSuelo?(e.suelta(),e.avisa(`quita`,{quien:this.nombre,que:n.nombre,x:r.x,z:r.z})):this.camina(e,r.x,r.z,d.anda,t,.6,.4)}get atiende(){return this.estado===`acude`||this.estado===`palmas`}acude(e,t){let n=e.llama?.(this);if(this.testigo=!1,!n){this.pon(``),this.acaba(e);return}if(this.estado===`acude`){(this.camina(e,n.x,n.z,this.datos.andaRecoge??d.anda,t,.3)||Math.hypot(n.x-this.x,n.z-this.z)<.8&&this.sinAvanzar>0)&&(this.quieto(),this.pasa(`palmas`));return}this.quieto(),this.miraX=n.x,this.miraZ=n.z,this.pesoMira=b(this.pesoMira,1,t*3);let r=this.tPalmas;this.tPalmas+=t,Math.floor(r/.35)!==Math.floor(this.tPalmas/.35)&&e.avisa(`palmas`,{quien:this.nombre,x:this.x,z:this.z})}tPalmas=0;acaba(e){if(this.laHaVisto=!1,this.revuelto(e)){this.porRecoger=new Set(e.cosas.filter(e=>e.revuelta&&this.cuidaDe(e)).map(e=>e.nombre)),this.fase=`suspira`,this.tFase=0,this.objetivo=null;let t=e.cosas.filter(e=>this.porRecoger.has(e.nombre)).map(e=>e.tipo);this.gesto=t.includes(`lechuga`)?`manosCabeza`:t.includes(`cartel`)?`rasca`:``,this.pon(`uf`),this.pasa(`recoge`,e.avisa,`recoge`)}else this.aLoSuyo(e)}aLoSuyo(e){if(this.abierta&&!this.pu?.fija&&this.datos.puerta){this.pon(``),this.pasa(`vuelve`);return}this.pon(``),this.pesoMira=Math.min(this.pesoMira,1);let t=this.alarma;this.alarma=!1,this.pasa(`anda`),t&&e.avisa(`calma`,{quien:this.nombre,x:this.x,z:this.z})}cuidaDe(e){return this.datos.cuida.includes(e.tipo)?!(this.datos.sigue&&this.datos.rutina[this.tarea].con===e.nombre):!1}porRecoger=null;gesto=``;get vaA(){return this.regla===`recoge`&&(this.fase===`va`||this.fase===`coge`)?this.objetivo?.nombre??null:null}revuelto(e){let t=null,n=1/0,r=this.regla===`recoge`?this.porRecoger:null;if(this.estado===`duerme`)return null;for(let i of e.cosas){if(!i.revuelta||!this.cuidaDe(i)||r&&!r.has(i.nombre))continue;if(Sd(e,i.x,i.z)||i.y>=1&&!this.camino.cabe(i.x,i.z)||!this.puedeIr(i.x,i.z)||e.ajeno(this,i.x,i.z)){e.vuelveSola(i);continue}let a=this.ignora.get(i.nombre);if(a&&Math.hypot(a.x-i.x,a.z-i.z)<.25&&e.t<a.hasta)continue;let o=Math.hypot(i.x-this.x,i.z-this.z);o<n&&(n=o,t=i)}return t}ve(e,t,n,r){if(this.estado===`duerme`||this.dormita)return!1;let a=e-this.x,o=n-this.z,s=Math.hypot(a,o);if(s>(t>=this.enAltoDesde?d.vistaAlto:d.vista)||this.datos.agachada&&s>this.datos.agachada&&(this.agachada||this.enderezada>=0&&this.enderezada<d.enderezaMira)||this.papel&&this.estado===`lee`&&s<d.papelTapa&&Math.abs(i(Math.atan2(a,o)-this.rumbo))<(s<d.papelPegada?d.papelAnguloPegada:d.papelAngulo))return!1;let c=this.rumbo;return this.pesoMira>.5&&(c=Math.atan2(this.miraX-this.x,this.miraZ-this.z)),s>.5&&Math.abs(i(Math.atan2(a,o)-c))>d.angulo?!1:!r.tapa(this.x,d.ojos,this.z,e,t+.45,n)}veCabra(e){let t=e.cabra;return this.ve(t.x,t.y,t.z,e.vista)}camina(e,t,n,r,a,o=.08,s=1.2){if(this.zona&&!this.puedeIr(t,n)){let e=this.zona.arrima(t,n);if(this.abierta){let r=this.arrimaUmbral(t,n);Math.hypot(r.x-t,r.z-n)<Math.hypot(e.x-t,e.z-n)&&(e=r)}t=e.x,n=e.z,o=Math.min(o,.15)}if(!this.zona&&e.ajeno(this,t,n)){let r=this.x-t,i=this.z-n,a=Math.hypot(r,i)||1,s=.1;for(;s<a&&(e.ajeno(this,t+r/a*s,n+i/a*s)||!this.camino.cabe(t+r/a*s,n+i/a*s));)s+=.1;if(s>=a)return this.quieto(),!0;t+=r/a*s,n+=i/a*s,o=Math.max(o,.3)}if(!this.cabe(e,t,n)){let r=this.libreCerca(e,t,n);o=Math.max(.05,o-Math.hypot(r.x-t,r.z-n)),t=r.x,n=r.z}let c=Math.hypot(t-this.x,n-this.z);if(c<=o)return this.vel=0,this.quiere=!1,!0;this.tRuta+=a,(this.tRuta>s||Math.hypot(t-this.rutaA.x,n-this.rutaA.z)>.4||!this.ruta.length)&&(this.ruta=(this.abierta&&this.caminoAbierto?this.caminoAbierto:this.cam).ruta(this.x,this.z,t,n,!0,this.datos.rutaEnTrozo&&this.zona&&!this.fueraDeTrozo?this.zona:void 0),this.rutaA={x:t,z:n},this.tRuta=0);let l=this.ruta[0];for(;this.ruta.length>1&&Math.hypot(l.x-this.x,l.z-this.z)<.2;)this.ruta.shift(),l=this.ruta[0];this.ruta.length===1&&(l={x:t,z:n});let u=l.x-this.x,f=l.z-this.z;{let r=this.rodea(e,t,n,u,f);r&&(u=r.x-this.x,f=r.z-this.z)}let p=Math.hypot(u,f)||1;{let r=e.cabra,i=r.x-this.x,o=r.z-this.z,s=Math.hypot(i,o);if(this.terribleEnMedio=s<1.3&&r.y<1.6,this.apartaT>0)this.apartaT-=a,e.guia||={x:this.apartaA.x,z:this.apartaA.z,vel:.8};else if(this.terribleEnMedio&&this.sinAvanzar>=d.apartaTras&&!e.guia){let e=i*f-o*u>0?1:-1,t=Math.hypot(u,f)||1;this.apartaA={x:r.x+f/t*e*1.3,z:r.z-u/t*e*1.3},this.apartaT=1.5,this.sinAvanzar=0,this.apartadas++}if(s<1.1&&r.y<1.6&&(i*u+o*f)/(s*p)>.35&&Math.hypot(t-r.x,n-r.z)>.6){let e=(i*f-o*u>0?-1:1)*1.1,t=Math.cos(e),n=Math.sin(e),r=u*t+f*n,a=-u*n+f*t;u=r,f=a}}let m=i(Math.atan2(u,f)-this.rumbo);this.rumbo=i(this.rumbo+m*Math.min(1,8*a));let h=r*Math.max(.15,Math.cos(Math.min(Math.abs(m),Math.PI/2)))*(e.frenaPisa?.(this,this.x,this.z)??1),g=Math.min(p,Math.min(c-o*.5,h*a)),_=this.x,v=this.z;return this.x+=u/p*g,this.z+=f/p*g,this.choca(e),!this.zona&&e.ajeno(this,this.x,this.z)&&!e.ajeno(this,_,v)&&(this.x=_,this.z=v),this.enOrilla=!1,e.noPisa?.(this,this.x,this.z)&&!e.noPisa(this,_,v)&&(this.x=_,this.z=v,this.enOrilla=!0),this.vel=Math.hypot(this.x-_,this.z-v)/a,this.quiere=!0,!1}rodea(e,t,n,r,i){let a=Math.hypot(r,i);if(a<1e-6)return null;let o=r/a,s=i/a,c=Math.min(a,2.5),l=null,u=1/0,f=0,p=0;for(let r of[...e.sitio.choques,...this.otros(e)]){if(!r.suelto||!r.activo)continue;let i=r.tipo===`circulo`?r.r:this.rodeoJusto?Cd(r,o,s):Math.hypot(r.ancho,r.fondo)/2,a=i+d.radio+.08;if(e.sitio.dentro(r,t,n,d.radio+.02))continue;let m=r.x-this.x,h=r.z-this.z,g=m*o+h*s,_=m*s-h*o;g<=0||g>c+i||Math.abs(_)>a||g>=u||(l=r,u=g,f=i,p=_>0?-1:1)}if(!l)return null;let m=f+d.radio+.2;for(let e of[p,-p]){let t=l.x+s*m*e,n=l.z-o*m*e;if(this.cam.cabe(t,n)&&this.cam.libre(this.x,this.z,t,n))return{x:t,z:n}}return null}otros(e){let t=[];for(let n of e.gente)n!==this&&t.push({nombre:n.nombre,tipo:`circulo`,x:n.x,z:n.z,r:d.separa-d.radio,base:0,alto:1.8,subible:!1,suelto:!0,activo:!0});let n=e.nene;if(n?.enSuelo&&t.push({nombre:`nene`,tipo:`circulo`,x:n.x,z:n.z,r:d.separa-d.radio-.2,base:0,alto:1,subible:!1,suelto:!0,activo:!0}),e.pisables)for(let n of e.pisables())t.push({nombre:n.nombre,tipo:`circulo`,x:n.x,z:n.z,r:n.r,base:0,alto:.3,subible:!1,suelto:!0,activo:!0});return t}libreA={x:1e9,z:1e9,sal:{x:0,z:0}};cabe(e,t,n){if(!this.cam.cabe(t,n)||!this.zona&&e.ajeno(this,t,n))return!1;for(let r of e.sitio.choques)if(r.suelto&&r.activo&&e.sitio.dentro(r,t,n,d.radio))return!1;return!0}libreCerca(e,t,n){let r=this.libreA;if(Math.abs(r.x-t)<.02&&Math.abs(r.z-n)<.02)return r.sal;let i=t,a=n;for(let t=0;t<6&&!this.cabe(e,i,a);t++){yd.x=yd.z=0,yd.con=null,this.choque.activo=!1,e.sitio.empuja(i,a,d.radio+.03,0,yd),this.choque.activo=!0,i+=yd.x,a+=yd.z;let t=e.sitio.limites;i=Math.max(t.x0+d.radio+.03,Math.min(t.x1-d.radio-.03,i)),a=Math.max(t.z0+d.radio+.03,Math.min(t.z1-d.radio-.03,a))}for(let r=.1;r<=2&&!this.cabe(e,i,a);r+=.1)for(let o=0;o<16;o++){let s=o/16*Math.PI*2,c=t+Math.sin(s)*r,l=n+Math.cos(s)*r;if(this.cabe(e,c,l)){i=c,a=l;break}}return this.libreA={x:t,z:n,sal:{x:i,z:a}},this.libreA.sal}tAtranco=0;pasaTrastos=0;choca(e){for(let t of e.gente){if(t===this)continue;let e=this.x-t.x,n=this.z-t.z,r=Math.hypot(e,n);r<d.separa&&r>1e-6&&(this.x+=e/r*(d.separa-r),this.z+=n/r*(d.separa-r))}let t=e.nene;if(t?.enSuelo){let e=this.x-t.x,n=this.z-t.z,r=Math.hypot(e,n),i=d.separa-.2;r<i&&r>1e-6&&(this.x+=e/r*(i-r),this.z+=n/r*(i-r))}if(e.animales)for(let t of e.animales){let e=this.x-t.x,n=this.z-t.z,r=Math.hypot(e,n);r<.45&&r>1e-6&&(this.x+=e/r*(vd-r),this.z+=n/r*(vd-r))}this.choque.activo=!1,yd.x=yd.z=0,yd.con=null;let n=1/60;this.pasaTrastos=Math.max(0,this.pasaTrastos-n),e.sitio.empuja(this.x,this.z,d.radio,0,yd,this.pasaTrastos>0),this.choque.activo=!0;let r=Math.hypot(yd.x,yd.z);yd.con?.suelto&&r>.004?(this.tAtranco+=n,this.tAtranco>.5&&(this.pasaTrastos=1.5,this.tAtranco=0,this.vecesPasa++)):this.tAtranco=Math.max(0,this.tAtranco-n),this.x+=yd.x,this.z+=yd.z;let i=e.cabra,a=Math.sin(i.rumbo),o=Math.cos(i.rumbo);if(i.y<1.6&&this.regla!==`echa`)for(let t of[1,-1]){let n=i.x+a*l.largo*t,r=i.z+o*l.largo*t,s=this.x-n,c=this.z-r,u=Math.hypot(s,c),f=d.radio+l.radio+.07-u;if(f>0&&u>1e-6){let t=this.quiere&&i.enSuelo?.5:0;if(t){let n=i.x-s/u*f*t,r=i.z-c/u*f*t;this.enRecinto(e,n,r)&&!this.enRecinto(e,i.x,i.z)&&(t=0)}this.x+=s/u*f*(1-t),this.z+=c/u*f*(1-t),t&&(i.x-=s/u*f*t,i.z-=c/u*f*t,yd.x=yd.z=0,yd.con=null,this.choque.activo=!1,e.sitio.empuja(i.x,i.z,l.radio,i.y,yd,!0),this.choque.activo=!0,i.x+=yd.x,i.z+=yd.z)}}let s=e.sitio.limites;if(this.x=Math.max(s.x0+d.radio,Math.min(s.x1-d.radio,this.x)),this.z=Math.max(s.z0+d.radio,Math.min(s.z1-d.radio,this.z)),this.zona&&!this.puedeIr(this.x,this.z)){let e=this.zona.arrima(this.x,this.z);if(this.abierta){let t=this.arrimaUmbral(this.x,this.z);Math.hypot(t.x-this.x,t.z-this.z)<Math.hypot(e.x-this.x,e.z-this.z)&&(e=t)}this.x=e.x,this.z=e.z}}gira(e,t){this.rumbo=i(this.rumbo+i(e-this.rumbo)*Math.min(1,7*t))}quieto(){this.vel=0,this.quiere=!1}atasco(e){if(this.tAt+=e,this.tAt<1)return;let t=Math.hypot(this.x-this.atX,this.z-this.atZ);this.sinAvanzar=this.quiere&&t<.08?this.sinAvanzar+this.tAt:0,this.atX=this.x,this.atZ=this.z,this.tAt=0,this.sinAvanzar>=d.atasco&&this.terribleEnMedio?(this.estorbos++,this.sinAvanzar=0,this.ruta=[]):this.sinAvanzar>=d.atasco&&this.enOrilla?(this.esperasOrilla++,this.sinAvanzar=0,this.ruta=[]):this.sinAvanzar>=d.atasco&&(this.atascos++,this.dondeAtascos.push(`${this.estado}${this.estado===`recoge`?`/`+this.fase:``} en (${this.x.toFixed(1)}, ${this.z.toFixed(1)}) hacia (${this.rutaA.x.toFixed(1)}, ${this.rutaA.z.toFixed(1)})`),this.sinAvanzar=0,this.ruta=[])}paso(t,r){this.fueraDeTrozo&&this.estado!==`rine`&&this.zona?.tiene(this.x,this.z)&&(this.fueraDeTrozo=!1),this.t+=t,this.tSigno+=t,Number.isNaN(this.ultimo)&&(this.ultimo=r.t);let a=r.cabra,o=this.t;this.tVista+=t;let s=this.tVista>=d.cadaVista;s&&(this.tVista=0);let l=this.regla;if(this.datos.puerta&&!this.pu&&(this.pu=r.puerta(this.datos.puerta.cancela)),this.abierta!==this.abiertaAntes&&(this.abiertaAntes=this.abierta,this.ruta=[]),this.recinto&&this.datos.puerta&&(l===`suyo`||l===`mosqueado`)){let e=this.recinto.tiene(a.x,a.z);if(this.tDentro=e&&!this.abierta?this.tDentro+t:0,e&&(s&&this.veCabra(r)||this.tDentro>d.encuentra))return this.testigo=!1,this.visto(r),this.fin()}if(this.datos.temeCapucha&&s&&a.pasamontanas&&(l===`suyo`||l===`mosqueado`)&&r.t-this.tCapucha>d.capucha&&this.veCabra(r))return this.espanto(r),this.fin();if(this.datos.acude&&r.llama&&!this.atiende&&l!==`visto`&&l!==`echa`&&this.estado!==`calza`){let e=r.llama(this);if(e&&this.datos.acude.includes(e.que))return this.llevando&&=(this.llevando.suelta?.(this.x,this.z,this.rumbo),null),this.objetivo=null,this.testigo=!1,this.ultimo=r.t,this.pon(this.datos.signoAcude??`!`),this.pasa(`acude`,r.avisa,`acude`),this.fin()}if(s&&(l===`suyo`||l===`mosqueado`)&&this.datos.vigila&&!this.atiende&&this.estado!==`aPorCosa`&&this.estado!==`calza`){let e=this.vigilada(r);if(e?.enBoca)return this.testigo=!1,this.pon(`?`),this.pasa(`aPorCosa`,r.avisa,`a-por-cosa`),this.fin();if(e&&l===`suyo`)return this.aRecoger(r,[e],`?`),this.fin()}let u=this.testigo;if(this.testigo=!1,(l===`suyo`||l===`mosqueado`)&&r.t>this.harto&&!a.fantasma&&(u||s&&r.flagrante&&this.estado!==`aPorCosa`&&this.veCabra(r))){if(this.recinto&&this.datos.puerta?this.recinto.tiene(a.x,a.z):(this.puedeIr(a.x,a.z)||this.alAlcanceDesdeAbajo(a))&&!r.ajeno(this,a.x,a.z))return this.visto(r),this.fin();if(u&&this.enPuerta)this.miraX=a.x,this.miraZ=a.z;else if(u)return this.ultimo=r.t,this.ruidoX=a.x,this.ruidoZ=a.z,this.mosqueado(a.x,a.z,r.avisa),this.fin()}if(s&&l===`suyo`){let e=this.revuelto(r),t=this.tTarea%d.vistazo-(this.datos.agachada?d.enderezaMira:0),n=this.estado!==`duerme`&&!this.dormita&&this.tTarea>=d.vistazo&&t>=0&&t<d.cadaVista*1.5;if(e&&(this.ve(e.x,Math.min(e.y,this.enAltoDesde-.01),e.z,r.vista)||n&&Math.hypot(e.x-this.x,e.z-this.z)<d.vista&&!r.vista.tapa(this.x,d.ojos,this.z,e.x,Math.min(e.y,this.enAltoDesde-.01)+.45,e.z)))return this.ultimo=r.t,this.mosqueado(e.x,e.z,r.avisa),this.fin()}switch(this.estado){case`anda`:{this.pesoMira=b(this.pesoMira,0,t*3);let e=this.sitio;if(this.descalza&&(!this.esperaBotas||r.cosas.find(e=>e.nombre===this.datos.botas)?.revuelta===!1)){this.esperaBotas=!1,this.tBotas=0,this.pasa(`aPorBotas`);break}if(this.buscaHerramienta(r,t))break;if(this.camina(r,e.x,e.z,d.anda*(r.pasoSuyo?.(this)??1),t)&&(this.gira(e.rumbo,t),Math.abs(i(e.rumbo-this.rumbo))<.05&&(this.rumbo=e.rumbo,this.pasa(this.datos.rutina[this.tarea].que),this.estado===`lee`&&this.asiento))){let e=r.sientaEnCubo?.(this)??null;e&&(this.enCubo=e,this.asiento={atras:this.asiento.atras,alto:this.asiento.alto+e.alto})}break}case`tiende`:case`lee`:case`barre`:case`riega`:case`cava`:case`cosecha`:case`vacia`:case`sienta`:case`duerme`:this.quieto(),this.pesoMira=b(this.pesoMira,0,t*3);{let e=this.datos.rutina[this.tarea].con;if(this.datos.sigue&&e&&!this.herramienta&&this.laAlcanza(r,e)){this.sinHerramienta=!1,this.pasa(`anda`);break}}if(this.estado===`sienta`&&this.datos.botas&&!this.descalza&&this.t>d.quitaBotas){let e=r.cosas.find(e=>e.nombre===this.datos.botas);e?.puesta&&(e.devuelve(),this.descalza=!0,r.avisa(`botas`,{quien:this.nombre,x:e.x,z:e.z,quita:!0}))}if(this.datos.cabezada&&this.estado===`sienta`&&(this.dormita?this.pon(`z z`):this.signo===`z z`&&this.pon(``)),this.enCubo&&(this.t>c.seDaCuenta&&this.signo!==`?!`&&(this.pon(`?!`),r.avisa(`se-da-cuenta`,{quien:this.nombre,x:this.x,z:this.z})),this.t>c.seLevanta)){let e=this.enCubo.levanta;this.enCubo=null,this.asiento=this.sitio.atras===void 0?null:{atras:this.sitio.atras,alto:this.sitio.alto??.46},e(),this.pon(``)}if(this.tTarea+=t,this.tTarea>=this.datos.rutina[this.tarea].dura){this.tTarea=0;let e=this.herramienta;this.herramienta=null,this.sinHerramienta=!1,this.tBusca=0,this.tarea=this.antojada??(this.tarea+1)%this.sitios.length,this.antojada=null,e&&this.datos.rutina[this.tarea].con===e.nombre?this.herramienta=e:e&&Math.hypot(e.casaX-this.x,e.casaZ-this.z)<1.2?e.devuelve():e&&(this.devolver=e),this.pasa(`anda`)}break;case`mosqueado`:{this.pesoMira=b(this.pesoMira,1,t*3),this.tMosqueo+=t,s&&(this.laVe=this.veCabra(r)),this.laVe&&(this.vioCabra=!0);let e=this.laVe&&a.buena>.5,n=!r.echadero.corto||r.t-(r.tFechoria??-99)<d.sospechaDura,i=this.laVe&&!e&&!a.fantasma&&n&&Math.hypot(a.x-this.ruidoX,a.z-this.ruidoZ)<d.junto&&this.tMosqueo<d.mosqueoMax;if(this.mosqueo-=t*(e?d.mosqueoBuena:+!i),this.tMosqueo>=d.mosqueoMax&&(this.mosqueo=Math.min(this.mosqueo,0)),i&&(this.miraX=a.x,this.miraZ=a.z),i&&r.echadero.corto){if(this.tSospecha+=t,this.tSospecha>d.sospechaRine&&a.enSuelo&&Math.hypot(a.x-this.x,a.z-this.z)<d.rine){this.empiezaEcha(r);break}}else this.tSospecha=Math.max(0,this.tSospecha-t*.5);let c=r.gente.some(e=>e!==this&&(Math.hypot(e.x-this.x,e.z-this.z)<1.6||Math.hypot(e.x-this.x,e.z-this.z)<2&&Math.hypot(e.x-this.miraX,e.z-this.miraZ)<Math.hypot(this.x-this.miraX,this.z-this.miraZ))),l=r.gente.find(e=>e!==this&&e.enPuerta&&e.mira&&Math.hypot(this.x-e.mira.x,this.z-e.mira.z)<d.dejaSitio);if(l&&o>=d.paraMosqueado){let e=l.mira,n=this.x-e.x,i=this.z-e.z,a=Math.hypot(n,i)||1;this.sinAvanzar>0?(this.quieto(),this.gira(Math.atan2(this.miraX-this.x,this.miraZ-this.z),t)):this.camina(r,e.x+n/a*(d.dejaSitio+.3),e.z+i/a*(d.dejaSitio+.3),d.andaMosqueado,t,.3)}else this.datos.miraSinIr?this.quieto():o<d.paraMosqueado||c?(this.quieto(),c&&this.gira(Math.atan2(this.miraX-this.x,this.miraZ-this.z),t)):this.camina(r,this.miraX,this.miraZ,d.andaMosqueado,t,i?d.seAcerca:d.llegaMirar)?this.gira(Math.atan2(this.miraX-this.x,this.miraZ-this.z),t):this.sinAvanzar>.5&&Math.hypot(this.miraX-this.x,this.miraZ-this.z)<(i?d.seAcerca:d.llegaMirar)+.6&&(this.quieto(),this.gira(Math.atan2(this.miraX-this.x,this.miraZ-this.z),t));this.mosqueo<=0&&this.acaba(r);break}case`respingo`:this.quieto(),o>d.respingo&&(this.tVisto=0,this.tPierde=0,this.vistaX=a.x,this.vistaZ=a.z,this.pasa(`persigue`));break;case`persigue`:case`protesta`:{if(this.datos.puerta){this.persigueDentro(r,t);break}this.tVisto+=t,!r.ajeno(this,a.x,a.z)&&(s?this.veCabra(r):this.tPierde===0)?(this.tPierde=0,this.vistaX=a.x,this.vistaZ=a.z,this.ultimo=r.t):this.tPierde+=t,this.miraX=a.x,this.miraZ=a.z,this.pesoMira=b(this.pesoMira,1,t*4);let e=a.y>=this.enAltoDesde;if(this.tVisto>=d.visto||this.estado===`protesta`&&o>=d.protesta){this.harto=r.t+d.harto,this.acaba(r);break}if(this.tPierde>=d.pierde&&this.estado===`persigue`){this.ultimo=r.t,this.harto=r.t+d.harto,this.ruidoX=1e9,this.ruidoZ=1e9,this.mosqueado(this.vistaX,this.vistaZ,r.avisa);break}e&&this.estado===`persigue`?this.pasa(`protesta`):!e&&this.estado===`protesta`&&this.pasa(`persigue`);let n=Math.hypot(a.x-this.x,a.z-this.z);this.estado===`protesta`?(this.camina(r,a.x,a.z,d.anda,t,1.25,.5)||this.sinAvanzar>.9)&&(this.quieto(),this.gira(Math.atan2(a.x-this.x,a.z-this.z),t)):(n<=d.alcanza||n<=d.alcanza+.3&&a.y>.05&&this.alAlcanceDesdeAbajo(a))&&a.enSuelo&&!r.ajeno(this,a.x,a.z)?this.datos.sacaA?this.empiezaSacaUmbral(r):this.empiezaEcha(r):this.camina(r,this.tPierde>0?this.vistaX:a.x,this.tPierde>0?this.vistaZ:a.z,d.persigue,t,.05,.4);break}case`agujero`:this.quieto(),this.miraX=a.x,this.miraZ=a.z,this.pesoMira=b(this.pesoMira,.4,t*4),this.ultimo=r.t,o>d.agujero&&(this.tTarea=0,this.tarea=(this.tarea+1)%this.sitios.length,this.tEcha=0,a.buena>.5||!r.echadero.corto?(this.pon(`uf`),this.pasa(`jarras`)):(this.pon(`!`),this.periodicazo=!0,this.apuntaEspanta(r,r.echadero.corto.medio),r.avisa(`periodicazo`,{quien:this.nombre,x:this.x,z:this.z}),this.pasa(`echa`,r.avisa,`echa`)));break;case`echa`:case`cierra`:this.echa(r,t);break;case`sacaUmbral`:case`jarras`:if(!this.datos.sacaA){this.echa(r,t);break}this.sacaUmbral(r,t);break;case`recoge`:this.recoge(r,t);break;case`rine`:{let e=this.rineA;if(!e){this.dejaDeRenir();break}if(this.miraX=e.x,this.miraZ=e.z,this.pesoMira=b(this.pesoMira,1,t*4),this.tRine>0)this.quieto(),this.gira(Math.atan2(e.x-this.x,e.z-this.z),t),this.tRine+=t,this.tRine>=this.rineSeg&&this.dejaDeRenir();else if(o<this.rineMira)this.quieto();else{let e=this.rineDesde;this.camina(r,e.x,e.z,d.anda,t,.12)||Math.hypot(e.x-this.x,e.z-this.z)<.7&&this.sinAvanzar>0?(this.quieto(),this.pon(`!`),this.tRine=t):o>this.rineMira+_d&&this.dejaDeRenir()}break}case`abre`:case`sale`:case`mira`:case`vuelve`:case`cierraPuerta`:this.puerta(r,t);break;case`saca`:this.saca(r,t);break;case`susto`:{this.vel=0;let t=e(h(o,.17,2.05)),i=Math.cos(this.rumbo0),a=Math.sin(this.rumbo0),s=-.75*a-.25*i,c=-.75*i+.25*a,l=Math.sin(Math.PI*t);this.x=this.x0+s*t+.28*i*l,this.z=this.z0+c*t-.28*a*l,this.rumbo=this.rumbo0+n(0,-Math.PI*1.12,t),o>2.1&&(this.choca(r),this.pasa(`levanta`));break}case`levanta`:o>.9&&this.pasa(`busca`);break;case`busca`:this.miraX=a.x,this.miraZ=a.z,this.pesoMira=b(this.pesoMira,1,t*3),o>2.2&&this.pasa(`quita`);break;case`quita`:if(this.pesoMira=b(this.pesoMira,0,t*3),this.cubo&&o>.75){this.cubo=!1;let e=Math.cos(this.rumbo),t=Math.sin(this.rumbo);r.dejaCubo?.(this.x+.55*e+.25*t,this.z-.55*t+.25*e),r.avisa(`lata`,{fuerza:.3,x:this.x,z:this.z})}o>1.5&&(this.ultimo=r.t,this.culpable(r),this.mosqueado(a.x,a.z,r.avisa));break;case`sinGorro`:this.quieto(),o>d.tocaCabeza&&this.pasa(`aPorGorro`);break;case`aPorGorro`:case`reclama`:this.aPorGorro(r,t);break;case`poneGorro`:this.quieto(),o>d.coge&&(this.gorro.estado=`puesto`,this.pon(``),this.ultimo=r.t,this.culpable(r),this.mosqueado(a.x,a.z,r.avisa));break;case`aPuerta`:case`otea`:this.aLaPuerta(r,t);break;case`aPorBotas`:this.aPorBotas(r,t);break;case`aPorCosa`:this.aPorCosa(r,t);break;case`acude`:case`palmas`:this.acude(r,t);break;case`calza`:{this.quieto();let e=r.cosas.find(e=>e.nombre===this.datos.botas);if(!e||e.enBoca||e.puesta){this.descalza=!e?.puesta,this.pasa(this.descalza?`aPorBotas`:`anda`);break}this.gira(Math.atan2(e.x-this.x,e.z-this.z),t),o>d.calza&&(e.ponte(this.x,this.z),this.descalza=!1,r.avisa(`botas`,{quien:this.nombre,x:this.x,z:this.z,quita:!1}),this.pasa(`anda`));break}case`numero`:this.quieto();break;case`espanto`:this.quieto(),this.miraX=a.x,this.miraZ=a.z,o>d.espanto&&(this.pon(``),this.espantoFuera&&this.pu?this.pasa(`vuelve`):this.aLoSuyo(r));break;case`mojado`:this.quieto(),this.pesoMira=b(this.pesoMira,0,t*3),o>d.sacude&&(this.ultimo=r.t,this.culpable(r),this.mosqueado(a.x,a.z,r.avisa))}this.devolver&&this.regla!==`suyo`&&(this.devolver.suelta?.(this.x,this.z,this.rumbo),this.devolver=null),this.llevaEnManos(t),this.fin()}devolver=null;get enManos(){return this.herramienta??this.llevando??(this.regla===`suyo`?this.devolver:null)}buscaHerramienta(e,t){if(this.devolver){let n=this.devolver;return this.camina(e,n.casaX,n.casaZ,d.anda,t,n.dejaDesde??.1)&&(n.devuelve(),this.devolver=null),!0}let n=this.datos.rutina[this.tarea].con;if(n&&this.sinHerramienta&&!this.herramienta&&this.datos.sigue&&this.laAlcanza(e,n)&&(this.sinHerramienta=!1),!n||this.herramienta||this.sinHerramienta)return!1;let r=e.cosas.find(e=>e.nombre===n);if(!r||Sd(e,r.x,r.z)||!this.aMano(r.x,r.z)||e.cabra.enBoca===n)return this.sinHerramienta=!0,!1;let i=this.sitio;if(Math.hypot(r.x-i.x,r.z-i.z)<1)return Math.hypot(i.x-this.x,i.z-this.z)<.1&&(this.herramienta=r),!1;this.tBusca===0&&(this.rindeBusca=this.datos.sigue?Math.max(d.rindeCoger,4+2*Math.hypot(r.x-this.x,r.z-this.z)/d.anda):d.rindeCoger),this.tBusca+=t;let a=this.cam.cabe(r.x,r.z)?d.llegaCoger:d.llegaCoger+.75;return this.camina(e,r.x,r.z,d.anda,t,r.alcance??a)||Math.hypot(r.x-this.x,r.z-this.z)<a+.3&&this.sinAvanzar>0?(this.herramienta=r,this.tBusca=0):this.tBusca>this.rindeBusca&&(this.sinHerramienta=!0,this.tBusca=0),!0}fin(){if(this.gorro){if(this.gorro.estado===`puesto`)this.ponGorro();else if(this.gorro.estado===`manos`){let e=this.manos();this.gorro.p.x=e.x,this.gorro.p.y=1.2+.5*Math.min(1,this.t/d.coge),this.gorro.p.z=e.z}}this.atasco(this.t>0?1/60:0),this.choque.x=this.x,this.choque.z=this.z,this.choque.activo=this.regla!==`echa`,this.rumbo=i(this.rumbo)}puerta(e,t){let n=this.pu,r=this.mira,a=this.estado;if(this.ultimo=e.t,a===`vuelve`||a===`sale`){let o=a===`vuelve`?this.enLado?{x:n.medio.x+(r.x-n.medio.x)*.45,z:n.medio.z+(r.z-n.medio.z)*.45}:n.dentro:this.enLado&&this.miraLado?this.miraLado:r,s=e.cabra,c=o.x,l=o.z,u=s.x-this.x,f=s.z-this.z,p=Math.hypot(u,f),m=!(a===`sale`&&this.enLado)&&p<1&&s.y<this.enAltoDesde&&u*(c-this.x)+f*(l-this.z)>0&&Math.hypot(c-this.x,l-this.z)>.3&&!this.recinto.tiene(s.x,s.z);if(this.tEstorbo=m?this.tEstorbo+t:0,m&&a===`sale`&&!this.enLado&&Math.hypot(this.x-n.medio.x,this.z-n.medio.z)>.55&&!this.recinto.tiene(this.x,this.z)){if(this.tEstorbo=0,!this.miraLado){let t=n.dentro,i=r.x-t.x,a=r.z-t.z,o=Math.hypot(i,a)||1,c=a/o,l=-i/o,u=(s.x-this.x)*c+(s.z-this.z)*l>=0?-1:1;for(let t of[u,-u]){let n=this.x+i/o*.7+c*t*1.05,r=this.z+a/o*.7+l*t*1.05;if(!(e.sitio.enPunto(n,r,.5,.3)||this.recinto?.tiene(n,r)||Math.hypot(s.x-n,s.z-r)<.8)){this.miraLado={x:n,z:r},this.enLado=!0,this.dejaPaso=!0;return}}}this.quieto(),this.gira(r.rumbo,t),Math.abs(i(r.rumbo-this.rumbo))<.1&&this.pasa(`mira`);return}if(m){this.quieto(),this.miraX=s.x,this.miraZ=s.z,this.pesoMira=b(this.pesoMira,1,t*4),this.tEstorbo>=d.apartaTras&&(this.tEstorbo=0,this.empiezaSaca(e,!0));return}}if(a===`abre`||a===`vuelve`){if(this.pesoMira=b(this.pesoMira,0,t*3),a===`vuelve`&&this.enLado){let i=n.medio.x+(r.x-n.medio.x)*.45,a=n.medio.z+(r.z-n.medio.z)*.45;(this.camina(e,i,a,d.anda,t,.25)||this.sinAvanzar>.6||this.t>2.5)&&(this.enLado=!1);return}if(!this.camina(e,n.dentro.x,n.dentro.z,d.anda,t,.12))return;if(this.gira(Math.atan2(n.medio.x-this.x,n.medio.z-this.z),t),this.tPuerta+=t,a===`vuelve`){this.pasa(`cierraPuerta`);return}this.tPuerta>.4&&n.abreLa(e.avisa),n.deParEnPar&&(this.eligeLado(e),this.pasa(`sale`))}else if(a===`sale`&&this.miraLado&&(this.enLado||Math.hypot(r.x-this.x,r.z-this.z)<.3)){this.enLado=!0;let n=this.miraLado,a=!this.dejaPaso&&Math.hypot(e.cabra.x-this.x,e.cabra.z-this.z)<1.1&&Math.hypot(r.x-this.x,r.z-this.z)>.6;a&&this.quieto(),(a||this.t>5||this.camina(e,n.x,n.z,d.anda,t,.1)||this.sinAvanzar>.5)&&(this.gira(r.rumbo,t),Math.abs(i(r.rumbo-this.rumbo))<.1&&this.pasa(`mira`))}else if(a===`sale`){let n=e.gente.some(e=>e!==this&&Math.hypot(e.x-this.x,e.z-this.z)<d.separa+.25);(this.camina(e,r.x,r.z,d.anda,t,.1)||Math.hypot(r.x-this.x,r.z-this.z)<.9&&(this.sinAvanzar>.5||n))&&(this.gira(r.rumbo,t),Math.abs(i(r.rumbo-this.rumbo))<.1&&this.pasa(`mira`))}else a===`mira`?(this.quieto(),this.pon(`?`),this.pesoMira=b(this.pesoMira,0,t*3),this.gira(r.rumbo+.7*Math.sin(this.t*1.1),t),this.t>=d.mira&&this.pasa(`vuelve`)):(this.quieto(),this.gira(Math.atan2(n.medio.x-this.x,n.medio.z-this.z),t),n.cierraLa(e.avisa),(!n.abierta||n.fija)&&(this.harto=Math.max(this.harto,e.t+1),this.aLoSuyo(e)))}persigueDentro(e,t){let n=e.cabra;this.ultimo=e.t,this.miraX=n.x,this.miraZ=n.z,this.pesoMira=b(this.pesoMira,1,t*4),this.recinto.tiene(n.x,n.z)?Math.hypot(n.x-this.x,n.z-this.z)<=d.alcanza&&n.enSuelo?this.empiezaSaca(e):this.camina(e,n.x,n.z,this.datos.corre??d.persigue,t,.05,.4):(this.pon(``),this.laHaVisto=!1,this.aLoSuyo(e))}empiezaSaca(e,t=!1){this.tEcha=0,this.rutaCabra=[],this.enLado=!1,t||(e.cabra.enBoca&&e.suelta(),e.quitaPasamontanas(this)),this.pon(``),this.pasa(`saca`,e.avisa,`echa`)}saca(e,t){this.tEcha+=t;let n=e.cabra,r=this.pu,i=this.mira;this.miraX=n.x,this.miraZ=n.z,this.ultimo=e.t;let a=!this.recinto.tiene(n.x,n.z)&&!r.barre(n.x,n.z,l.radio+l.largo+.1)&&!r.enPaso(n.x,n.z,l.radio+l.largo+.1)&&Math.hypot(n.x-r.dentro.x,n.z-r.dentro.z)>1;if(a||this.tEcha>=d.sacaMax){a||(this.forzadas++,this.dondeAtascos.push(`sacada forzada: Terrible en (${n.x.toFixed(1)}, ${n.z.toFixed(1)})`),n.coloca(i.x,i.z,i.rumbo)),e.guia=null,this.harto=e.t+d.harto,this.laHaVisto=!1,this.pon(``),this.pasa(`vuelve`);return}let o,s,c=d.echaVel;if(r.deParEnPar){this.tRutaCabra+=t,(this.tRutaCabra>.25||!this.rutaCabra.length)&&(this.rutaCabra=this.caminoCabraAbierto.ruta(n.x,n.z,i.x,i.z),this.tRutaCabra=0);let e=this.rutaCabra,r=e.find(e=>Math.hypot(e.x-n.x,e.z-n.z)>.3)??e[e.length-1];o=r.x,s=r.z}else{o=r.dentro.x,s=r.dentro.z;let t=Math.hypot(n.x-o,n.z-s);(t<.6||this.tEcha>4)&&r.abreLa(e.avisa),t<.15&&(c=0)}e.guia={x:o,z:s,vel:c};let u=o-n.x,f=s-n.z,p=Math.hypot(u,f)||1;this.camina(e,n.x-u/p*d.detras,n.z-f/p*d.detras,Math.max(this.datos.corre??d.persigue,c*1.3),t,.05,.3),this.gira(Math.atan2(n.x-this.x,n.z-this.z),t*.5)}empiezaSacaUmbral(e){this.tEcha=0,this.rutaCabra=[],e.cabra.enBoca&&e.suelta(),e.quitaPasamontanas(this),this.pon(``),this.pasa(`sacaUmbral`,e.avisa,`echa`)}sacaUmbral(e,t){let n=e.cabra,r=this.datos.sacaA,i=e.sitio.punto(r.umbral),a=e.sitio.punto(r.fuera);if(this.miraX=n.x,this.miraZ=n.z,this.pesoMira=b(this.pesoMira,1,t*4),this.ultimo=e.t,this.tEcha+=t,this.estado===`jarras`){e.guia=null,this.quieto(),this.gira(Math.atan2(a.x-this.x,a.z-this.z),t),this.t>=d.mira/3&&(this.harto=e.t+d.harto,this.laHaVisto=!1,this.acaba(e));return}let o=!this.recinto.tiene(n.x,n.z)&&Math.hypot(n.x-a.x,n.z-a.z)<.6;if(o||this.tEcha>=d.sacaMax){o||(this.forzadas++,this.dondeAtascos.push(`sacada forzada: Terrible en (${n.x.toFixed(1)}, ${n.z.toFixed(1)})`),n.coloca(a.x,a.z,a.rumbo)),e.guia=null,this.pasa(`jarras`);return}let s=a.x,c=a.z;if(Math.hypot(n.x-i.x,n.z-i.z)>.35&&this.recinto.tiene(n.x,n.z)){this.tRutaCabra+=t,(this.tRutaCabra>.25||!this.rutaCabra.length)&&(this.rutaCabra=this.caminoCabra.ruta(n.x,n.z,i.x,i.z),this.tRutaCabra=0);let e=this.rutaCabra,r=e.find(e=>Math.hypot(e.x-n.x,e.z-n.z)>.3)??e[e.length-1];s=r.x,c=r.z}e.guia={x:s,z:c,vel:d.echaVel};let l=s-n.x,u=c-n.z,f=Math.hypot(l,u)||1;this.camina(e,n.x-l/f*d.detras,n.z-u/f*d.detras,d.persigue,t,.05,.3),this.gira(Math.atan2(n.x-this.x,n.z-this.z),t*.5)}tEcha=0;dentroYa=!1;rutaCabra=[];tRutaCabra=0;empiezaEcha(e){if(this.tEcha=0,this.rutaCabra=[],this.dentroYa=this.llegada(e),e.cabra.enBoca&&e.suelta(),this.regla===`susto`)return;e.quitaPasamontanas(this);let t=e.echadero.corto;this.pon(t?`!`:``),this.tSospecha=0,t&&this.apuntaEspanta(e,t.medio),this.pasa(`echa`,e.avisa,`echa`)}culpable(e){let t=e.cabra;e.echadero.corto?(this.ruidoX=t.x,this.ruidoZ=t.z):(this.ruidoX=1e9,this.ruidoZ=1e9)}tSospecha=0;espantaA={x:0,z:0};apuntaEspanta(e,t){let n=e.cabra,r=n.x-this.x,i=n.z-this.z,a=Math.hypot(r,i)||1,o=t.x-n.x,s=t.z-n.z,c=Math.hypot(o,s)||1;r=r/a+o/c*.6,i=i/a+s/c*.6;let l=Math.atan2(r,i),u=(t,r)=>{for(let i=.35;i<=r+.3;i+=.25)if(e.sitio.enPunto(n.x+Math.sin(t)*i,n.z+Math.cos(t)*i,n.y,.3))return!1;return!0};for(let e of[d.espantaLejos,d.espantaLejos*.65,d.espantaLejos*.4])for(let t of[0,.5,-.5,1,-1,1.6,-1.6])if(u(l+t,e)){this.espantaA={x:n.x+Math.sin(l+t)*e,z:n.z+Math.cos(l+t)*e};return}this.espantaA={x:n.x,z:n.z}}espanta(e,t){let n=e.cabra,r=this.espantaA;if(this.tEcha+=t,this.ultimo=e.t,this.miraX=n.x,this.miraZ=n.z,this.pesoMira=b(this.pesoMira,1,t*4),this.quieto(),this.gira(Math.atan2(n.x-this.x,n.z-this.z),t),this.estado===`echa`){if(this.tEcha>=d.espanta||Math.hypot(n.x-r.x,n.z-r.z)<.3){e.guia=null,this.pasa(`jarras`);return}e.guia={x:r.x,z:r.z,vel:d.espantaVel}}else e.guia=null,this.t>=d.jarras&&(this.harto=e.t+d.harto,this.laHaVisto=!1,this.acaba(e))}llegada(e){let t=e.cabra;return e.echadero.llegada(t.x,t.z)}echa(e,t){if(e.echadero.corto){this.espanta(e,t);return}this.tEcha+=t;let n=e.cabra,r=e.echadero,i=r.cancela,a=r.hueco?.x??i.dato.x+i.largo/2,o=r.hueco?.z??i.dato.z,s=r.dentro,c=r.cierra.x,l=r.cierra.z;if(this.miraX=n.x,this.miraZ=n.z,this.tEcha>=d.echaMax&&this.estado===`echa`&&(this.forzadas++,this.dondeAtascos.push(`echada forzada: Terrible en (${n.x.toFixed(1)}, ${n.z.toFixed(1)})`),n.coloca(s.x,s.z,s.rumbo),this.dentroYa=!0),this.estado===`echa`){if(this.dentroYa||this.llegada(e)){this.dentroYa=!0,e.guia={x:s.x,z:s.z,vel:.8},Math.hypot(n.x-s.x,n.z-s.z)<.6||this.llegada(e)?this.pasa(`cierra`):this.camina(e,c,l,d.persigue,t,.1);return}let u=r.antes??{x:a,z:o+.75},f=Math.hypot(n.x-u.x,n.z-u.z)<.35||(r.cruzando?r.cruzando(n.x,n.z):Math.abs(n.x-a)<.3&&n.z<o+.8),p=s.x,m=s.z;if(f)p=r.antes?s.x:a,m=s.z,r.abre&&!i.abierta&&i.abre(e.avisa);else{this.tRutaCabra+=t,(this.tRutaCabra>.25||!this.rutaCabra.length)&&(this.rutaCabra=this.caminoCabra.ruta(n.x,n.z,u.x,u.z),this.tRutaCabra=0);let e=this.rutaCabra,r=e.find(e=>Math.hypot(e.x-n.x,e.z-n.z)>.3)??e[e.length-1];p=r.x,m=r.z}let h=Math.max(.5,d.echaMax-1.2-this.tEcha),g=Math.hypot(n.x-u.x,n.z-u.z)+2;e.guia={x:p,z:m,vel:Math.max(d.echaVel,g/h)};let _=p-n.x,v=m-n.z,y=Math.hypot(_,v)||1,b=n.x-_/y*d.detras,x=n.z-v/y*d.detras;this.camina(e,b,x,Math.max(d.persigue,e.guia.vel*1.3),t,.05,.3),this.gira(Math.atan2(n.x-this.x,n.z-this.z),t*.5)}else e.guia={x:s.x,z:s.z,vel:.6},this.camina(e,c,l,d.persigue,t,.15)?(this.gira(Math.atan2(a-this.x,o-this.z),t),this.tFase+=t,(this.tFase>=d.cierra||this.tEcha>=d.echaMax)&&(this.llegada(e)||(this.forzadas++,n.coloca(s.x,s.z,s.rumbo)),i.cierra(e.avisa),e.guia=null,this.tFase=0,this.harto=e.t+d.harto,this.acaba(e))):this.tEcha>=d.echaMax&&(this.forzadas++,this.llegada(e)||n.coloca(s.x,s.z,s.rumbo),i.cierra(e.avisa),e.guia=null,this.acaba(e))}get cogiendo(){return this.estado===`recoge`?this.llevando?{cosa:this.llevando,peso:1}:this.fase===`coge`&&this.objetivo?{cosa:this.objetivo,peso:Math.min(1,this.tFase/Math.min(.5,(this.objetivo.coge??d.coge)*.7))}:null:null}manos(){if(this.alBrazo){let e=Math.cos(this.rumbo),t=Math.sin(this.rumbo);return{x:this.x+gd.lado*e+gd.delante*t,y:gd.y,z:this.z-gd.lado*t+gd.delante*e}}return{x:this.x+Math.sin(this.rumbo)*.42,y:.78,z:this.z+Math.cos(this.rumbo)*.42}}recoge(e,t){switch(this.tFase+=t,this.pesoMira=b(this.pesoMira,0,t*3),this.fase){case`suspira`:this.quieto(),this.tFase>=(this.gesto?d.gesto:d.suspiro)&&(this.fase=`va`,this.tFase=0,this.gesto=``);break;case`va`:{this.objetivo&&this.objetivo.revuelta||(this.objetivo=this.revuelto(e),this.objetivo&&(this.rinde=Math.max(d.rindeCoger,4+1.3*Math.hypot(this.objetivo.x-this.x,this.objetivo.z-this.z)/d.anda)));let n=this.objetivo;if(!n){this.aLoSuyo(e);break}if(e.ajeno(this,n.x,n.z)){e.vuelveSola(n),this.porRecoger?.delete(n.nombre),this.objetivo=null;break}let r=n.alcance??(this.cam.cabe(n.x,n.z)?d.llegaCoger:d.llegaCoger+.75);if((this.camina(e,n.x,n.z,this.datos.andaRecoge??d.anda,t,r)||Math.hypot(n.x-this.x,n.z-this.z)<r+.3&&this.sinAvanzar>0)&&n.y<1.5)this.fase=`coge`,this.tFase=0,this.quieto();else if(this.tFase>this.rinde){let t=this.ignora.get(n.nombre),r=(t&&Math.hypot(t.x-n.x,t.z-n.z)<.25?t.veces:0)+1;this.ignora.set(n.nombre,{x:n.x,z:n.z,hasta:e.t+d.olvida,veces:r}),r>=d.intentos&&(e.vuelveSola(n),this.ignora.delete(n.nombre),this.porRecoger?.delete(n.nombre)),this.objetivo=null,this.tFase=0}break}case`coge`:this.quieto(),this.objetivo&&this.gira(Math.atan2(this.objetivo.x-this.x,this.objetivo.z-this.z),t),this.objetivo&&this.tFase>=(this.objetivo.coge??d.coge)&&(this.llevando=this.objetivo,this.fase=`lleva`,this.tFase=0);break;case`lleva`:{let n=this.llevando,r=n.dejaDesde??.1;(this.camina(e,n.casaX,n.casaZ,this.datos.andaRecoge??d.anda,t,r)||Math.hypot(n.casaX-this.x,n.casaZ-this.z)<r+.6&&this.sinAvanzar>0)&&(this.fase=`deja`,this.tFase=0);break}case`deja`:{this.quieto();let n=this.poseCasaAlzado;n&&this.gira(Math.atan2(n.x-this.x,n.z-this.z),t);let r=this.llevando?.libre?.()??!0;if(this.llevando&&!r&&this.tFase>=d.deja+6){let t=this.llevando;t.suelta?.(this.mano.x,this.mano.z,this.mano.rumbo),this.ignora.set(t.nombre,{x:t.x,z:t.z,hasta:e.t+d.olvida,veces:1}),this.llevando=null,this.objetivo=null,this.fase=`va`,this.tFase=0}else this.llevando&&(this.tFase>=d.deja&&this.enSuSitio&&r||r&&this.tFase>=d.deja+6)&&(this.llevando.devuelve(),this.porRecoger?.delete(this.llevando.nombre),this.llevando=null,this.objetivo=null,this.fase=`va`,this.tFase=0);break}}}alzado=null;mano={x:0,y:0,z:0,rumbo:0};get enSuSitio(){let e=this.poseCasaAlzado;return!!e&&Math.hypot(e.x-this.mano.x,e.y-this.mano.y,e.z-this.mano.z)<.005&&Math.abs(i(e.rumbo-this.mano.rumbo))<.01}poseCasaAlzado=null;llevaEnManos(e){let t=this.llevando??this.enManos;if(t!==this.alzado&&(this.alzado=t,t&&(this.mano=t.pose())),!t){this.poseCasaAlzado=null;return}let n;if(t===this.llevando&&this.fase===`deja`)n=this.poseCasaAlzado??=t.poseCasa();else{this.poseCasaAlzado=null;let e=this.manos();n={x:e.x,y:e.y,z:e.z,rumbo:this.rumbo}}let r=this.mano,a=n.x-r.x,o=n.y-r.y,s=n.z-r.z,c=Math.hypot(a,o,s),l=d.manos*e;c>l?(r.x+=a/c*l,r.y+=o/c*l,r.z+=s/c*l):(r.x=n.x,r.y=n.y,r.z=n.z);let u=i(n.rumbo-r.rumbo),f=d.giraManos*e;r.rumbo=i(r.rumbo+Math.max(-f,Math.min(f,u))),t.lleva(r.x,r.y,r.z,r.rumbo)}};function xd(e,t){let n=t.puntos[e.sitio];if(n&&n.alto){let e=t.choques.find(e=>e.subible&&Math.abs(e.base+e.alto-n.alto)<.03&&t.dentro(e,n.x,n.z));if(e){let r=Math.sin(n.rumbo),i=Math.cos(n.rumbo),a=0;for(;a<3&&t.dentro(e,n.x+r*a,n.z+i*a,d.radio+.02);)a+=.01;return{x:n.x+r*a,z:n.z+i*a,rumbo:n.rumbo,alto:n.alto,atras:a}}}if(n)return n;let r=t.choque(e.sitio),i=r.giro??0,a=Math.sin(i),o=Math.cos(i),s=(r.fondo??(r.r??0)*2)/2+d.radio+.08;return{x:r.x+a*s,z:r.z+o*s,rumbo:i}}function Sd(e,t,n){let r=e.cancela;if(!r)return!1;let i=e.datos.corral;return!r.abierta&&t>i.x0&&t<i.x1&&n>i.z0&&n<i.z1}function Cd(e,t,n){let r=e.giro??0,i=Math.cos(r),a=Math.sin(r),o=n,s=-t;return Math.abs(e.ancho/2*(o*i-s*a))+Math.abs(e.fondo/2*(o*a+s*i))}var wd=.2,Td=class{x;z;radio;salpica;agua;cuelga;largo;reposo;tope;altoCubo;estado=`reposo`;estira;tEstado=0;giro=0;agarre={x:0,z:0,d0:0};vel=0;cayendo=!1;constructor(e,t,n){this.x=e.x,this.z=e.z,this.radio=e.radio??.8,this.salpica=e.salpica??1.7,this.agua=e.agua??.6,this.cuelga={x:t.x,y:t.y??2,z:t.z},this.largo=t.largo??1,this.reposo=t.reposo??.75,this.tope=t.tope??1.38,this.altoCubo=n?.alto??.42,this.estira=this.tope}get cuboY(){return this.cuelga.y-this.estira*this.largo}get enAgua(){return this.cuboY-this.altoCubo<this.agua}get subido(){return(this.tope-this.estira)*this.largo}get enCasa(){return this.estado===`reposo`&&Math.abs(this.estira-this.tope)<.001}alcanza(e,t,n){return this.estado===`reposo`&&n<.5&&Math.hypot(e-this.x,t-this.z)<this.radio+.2}muerde(e,t){let n=e-this.x,r=t-this.z,i=Math.hypot(n,r)||1,a=this.x+n/i*this.radio,o=this.z+r/i*this.radio;this.agarre={x:a,z:o,d0:i},this.estado=`tensa`,this.tEstado=0}tira(e,t){if(this.estado!==`tensa`)return!1;let n=Math.hypot(e-this.x,t-this.z)-this.agarre.d0,r=this.estira;return this.estira=Math.min(this.tope,Math.max(this.reposo,this.tope-n)),this.giro+=(this.estira-r)*this.largo/.1,this.estira<=this.reposo+1e-4}get alcanceMax(){return this.agarre.d0+(this.tope-this.reposo)}suelta(){if(this.estado!==`tensa`)return!1;let e=this.subido>=wd;return this.estado=`cae`,this.tEstado=0,this.vel=3.2/this.largo,this.cayendo=!0,e}paso(e){if(this.tEstado+=e,this.estado!==`cae`)return;let t=this.estira;this.cayendo?(this.vel+=13/this.largo*e,this.estira+=this.vel*e,this.estira>=this.tope-.1&&(this.cayendo=!1,this.vel*=.35)):(this.vel+=(-70*(this.estira-this.tope)-9*this.vel)*e,this.estira+=this.vel*e),this.estira>this.tope+.1&&(this.estira=this.tope+.1,this.vel=-this.vel*.3),this.giro+=(this.estira-t)*this.largo/.1,this.tEstado>1.6&&(this.estira=this.tope,this.vel=0,this.estado=`reposo`)}},Ed=class{dato;ang=0;objetivo=0;tiembla=0;bx;bz;largo;abre;medio;dentro;fuera;cerrada;hoja;esperando=!1;fija=!1;constructor(e,t,n,r){this.dato=e,this.bx=e.x,this.bz=e.z,this.largo=e.largo,this.abre=e.abre??-Math.PI/2,this.medio={x:this.bx+this.largo/2,z:this.bz};let i=Math.sign(r.z-this.medio.z)||-1,a=Math.sign(-Math.sin(this.abre))===i;this.dentro={x:this.medio.x,z:this.medio.z+i*(a?this.largo+.45:.65)},this.fuera=n,this.cerrada=t.choque(e.nombre),this.hoja=t.pon({nombre:`${e.nombre}_hoja`,tipo:`caja`,x:this.bx,z:this.bz,ancho:this.largo,fondo:.06,giro:0,base:0,alto:e.alto??1.1,subible:!1,activo:!1}),this.pon()}get abierta(){return this.objetivo!==0||this.ang!==0}get deParEnPar(){return Math.abs(this.ang-this.abre)<.05}cerca(e,t,n){return!this.abierta&&e>this.bx-n&&e<this.bx+this.largo+n&&Math.abs(t-this.bz)<n+.15}barre(e,t,n){let r=e-this.bx,i=t-this.bz;if(Math.hypot(r,i)>this.largo+n)return!1;let a=Math.cos(this.abre),o=-Math.sin(this.abre);return r>=-n&&r*a+i*o>=-n}enPaso(e,t,n){let r=e-this.bx,i=(t-this.bz)*(Math.sign(this.fuera.z-this.bz)||1);return Math.hypot(r,i)<=this.largo+n&&r>=-n&&i>=-n}topetazo(e,t){this.tiembla=1,t(`pestillo`,{fuerza:e,x:this.medio.x,z:this.medio.z})}abreLa(e){this.objetivo!==this.abre&&(this.objetivo=this.abre,this.cerrada.activo=!1,e(`chirrido`,{x:this.medio.x,z:this.medio.z,abre:!0}))}dejaAbierta(e){this.fija=!0,this.abreLa(e)}cierraLa(e){this.objetivo===0||this.fija||(this.objetivo=0,e(`chirrido`,{x:this.medio.x,z:this.medio.z,abre:!1}))}pon(){let e=this.hoja,t=this.ang;e.x=this.bx+Math.cos(t)*this.largo/2,e.z=this.bz-Math.sin(t)*this.largo/2,e.giro=t}paso(e,t,n){this.tiembla=Math.max(0,this.tiembla-e*3),this.esperando=!1,this.ang!==this.objetivo&&(this.objetivo===0&&t.some(e=>this.barre(e.x,e.z,e.r+.05))?this.esperando=!0:(this.ang=b(this.ang,this.objetivo,e*2.6),this.ang===0&&(this.cerrada.activo=!0,n(`cierra`,{x:this.medio.x,z:this.medio.z,que:this.dato.nombre})))),this.hoja.activo=this.ang!==0,this.pon()}},Dd=l.radio+l.largo,Od=15,kd=new q(0,1,0),Ad={x:0,z:0,con:null},jd=new Ee,Md=new q;function Nd(e,t,n,r,i,a){return t&&(t.activo=!1),Ad.x=Ad.z=0,Ad.con=null,e.empuja(n,r,i,a,Ad),t&&(t.activo=!0),Ad}var Pd=class{dato;x;z;rumbo;vx=0;vz=0;w=0;estado=`quieta`;rodado=0;choque;largo;ancho;constructor(e,t){this.dato=e,this.x=e.x,this.z=e.z,this.rumbo=e.rumbo??0,this.largo=e.fondo,this.ancho=e.ancho,this.choque=t.pon({nombre:e.nombre,tipo:`caja`,x:this.x,z:this.z,ancho:this.ancho,fondo:this.largo,giro:this.rumbo,base:0,alto:e.alto,subible:!0,suelto:!0})}toca(e,t,n,r){return this.estado!==`llevada`&&e.dentro(this.choque,t,n,r)}golpe(e,t,n,i,a,o){if(this.estado===`llevada`)return;let s=.9+3.4*a;this.vx=n*s,this.vz=i*s;let c=e-this.x,l=t-this.z;this.w=r((c*i-l*n)*2.2*s,-4,4),this.estado=`rueda`,o(`madera`,{fuerza:.4+.5*a,x:this.x,z:this.z,que:this.dato.nombre})}get enCasa(){return this.estado===`quieta`&&Math.hypot(this.x-this.dato.x,this.z-this.dato.z)<.01&&Math.abs(i(this.rumbo-(this.dato.rumbo??0)))<.01}lleva(e,t,n){this.estado=`llevada`,this.choque.activo=!1;let r=this.largo/2+.3;this.rodado+=Math.hypot(e+Math.sin(n)*r-this.x,t+Math.cos(n)*r-this.z),this.x=e+Math.sin(n)*r,this.z=t+Math.cos(n)*r,this.rumbo=n,this.vx=this.vz=this.w=0,this.pon()}devuelve(){this.x=this.dato.x,this.z=this.dato.z,this.rumbo=this.dato.rumbo??0,this.vx=this.vz=this.w=0,this.estado=`quieta`,this.choque.activo=!0,this.pon()}pon(){this.choque.x=this.x,this.choque.z=this.z,this.choque.giro=this.rumbo}paso(e,t,n){if(this.estado!==`rueda`)return;let a=Math.hypot(this.vx,this.vz);if(a<.05&&Math.abs(this.w)<.1){this.vx=this.vz=this.w=0,this.estado=`quieta`;return}let o=a>0?Math.max(0,a-2.2*e)/a:0;if(this.vx*=o,this.vz*=o,this.w*=Math.exp(-3.5*e),a>.2){let t=Math.atan2(this.vx,this.vz);Math.abs(i(t-this.rumbo))>Math.PI/2&&(t=i(t+Math.PI)),this.rumbo=i(this.rumbo+i(t-this.rumbo)*Math.min(1,2.5*e))}this.rumbo=i(this.rumbo+this.w*e),this.x+=this.vx*e,this.z+=this.vz*e,this.rodado+=a*e;let s=Math.sin(this.rumbo),c=Math.cos(this.rumbo),l=this.ancho/2,u=this.largo/2-l;for(let e of[1,-1]){let i=Nd(t,this.choque,this.x+s*u*e,this.z+c*u*e,l,0),a=Math.hypot(i.x,i.z);if(a<1e-5)continue;this.x+=i.x,this.z+=i.z;let o=i.x/a,d=i.z/a,f=this.vx*o+this.vz*d;f<0&&(this.vx-=1.4*f*o,this.vz-=1.4*f*d,this.w+=e*(s*d-c*o)*f*1.5,f<-.8&&n(`madera`,{fuerza:r(-f/4),x:this.x,z:this.z,que:this.dato.nombre}))}this.caja(t,n),this.pon()}caja(e,t){let n=e.limites,i=d.radio;for(let a=0;a<3;a++){let a=0,o=0,s=0,c=0,l=0;for(let[t,r]of this.puntos()){let u=Nd(e,this.choque,t,r,.02,0),d=u.x,f=u.z;t<n.x0+i&&(d=Math.max(d,n.x0+i-t)),t>n.x1-i&&(d=Math.min(d,n.x1-i-t)),r<n.z0+i&&(f=Math.max(f,n.z0+i-r)),r>n.z1-i&&(f=Math.min(f,n.z1-i-r));let p=Math.hypot(d,f);p>s&&(s=p,a=d,o=f,c=t-this.x,l=r-this.z)}if(s<1e-5)return;this.x+=a,this.z+=o;let u=a/s,d=o/s,f=this.vx*u+this.vz*d;f<0&&(this.vx-=1.4*f*u,this.vz-=1.4*f*d,this.w+=(c*d-l*u)*-f*1.2,f<-.8&&t(`madera`,{fuerza:r(-f/4),x:this.x,z:this.z,que:this.dato.nombre}))}}puntos(){let e=Math.sin(this.rumbo),t=Math.cos(this.rumbo),n=this.ancho/2,r=this.largo/2,i=[];for(let[a,o]of[[1,1],[-1,1],[1,-1],[-1,-1],[1,0],[-1,0],[0,1],[0,-1]])i.push([this.x+e*r*o+t*n*a,this.z+t*r*o-e*n*a]);return i}},Fd=class{nombre;k;torre;p=new q;v=new q;q=new Ee;estado=`torre`;boca;alto;radio;giro=0;eje=new q(1,0,0);rodando=0;tumbada=!1;constructor(e,t,n){this.nombre=e,this.k=t,this.torre=n;let r=n.alturas,i=n.dato.alto;this.alto=(t+1<r.length?r[t+1]:i)-r[t],this.boca=n.dato.radio*(this.alto/(r[1]-r[0])),this.radio=this.boca*.82,this.enSuTorre()}enSuTorre(){let e=this.torre;this.p.set(e.dato.x,e.alturas[this.k]+this.alto/2,e.dato.z),this.v.set(0,0,0),this.q.identity(),this.tumbada=!1,this.estado=`torre`}get enCasa(){return this.estado===`torre`}lanza(e,t,n,r){let i=.8+2.6*n+.35*this.k,a=Math.atan2(e,t)+r*.45;this.v.set(Math.sin(a)*i,.6+1.2*n+.3*this.k,Math.cos(a)*i),this.eje.set(Math.cos(a),0,-Math.sin(a)),this.giro=5+6*n,this.tumbada=!0,this.estado=`vuela`}empuja(e,t,n,r){(this.estado===`quieta`||this.estado===`rueda`)&&(this.v.x=n*1.1+e*.8,this.v.z=r*1.1+t*.8,this.estado=`rueda`)}lleva(e,t,n){this.estado=`llevada`,this.p.set(e,t,n),this.v.set(0,0,0),this.q.identity(),this.tumbada=!1}deja(e,t,n){this.p.set(e,n.cima(e,t)+this.alto/2,t),this.q.identity(),this.tumbada=!1,this.estado=`quieta`}paso(e,t,n){switch(this.estado){case`vuela`:{this.v.y-=Od*e,this.p.addScaledVector(this.v,e),this.q.premultiply(jd.setFromAxisAngle(this.eje,this.giro*e)),this.choques(t,n);let i=t.cima(this.p.x,this.p.z)+this.radio;if(this.p.y<=i&&this.v.y<0){this.p.y=i;let e=-this.v.y;e>1&&n(`madera`,{fuerza:r(e/6),x:this.p.x,z:this.p.z,que:this.nombre}),this.v.y=e*.3,this.v.x*=.7,this.v.z*=.7,e<1.8&&(this.v.y=0,this.estado=`rueda`)}break}case`rueda`:{let r=Math.hypot(this.v.x,this.v.z);if(r<.05){this.v.set(0,0,0),this.estado=`quieta`;break}let i=r/.7*e*(this.k%2?-1:1),a=Math.cos(i),o=Math.sin(i),s=this.v.x*a-this.v.z*o,c=this.v.x*o+this.v.z*a,l=Math.max(0,r-1.6*e)/r;this.v.x=s*l,this.v.z=c*l,this.p.x+=this.v.x*e,this.p.z+=this.v.z*e,this.p.y=b(this.p.y,t.cima(this.p.x,this.p.z)+this.radio,4*e),this.choques(t,n),this.rodando+=r/this.radio*e;let u=Math.atan2(this.v.x,this.v.z);this.q.setFromAxisAngle(kd,u+Math.PI/2).multiply(jd.setFromAxisAngle(Md.set(0,0,1),Math.PI/2)).multiply(jd.setFromAxisAngle(kd,this.rodando));break}case`quieta`:this.p.y=b(this.p.y,t.cima(this.p.x,this.p.z)+(this.tumbada?this.radio:this.alto/2),3*e)}}choques(e,t){let n=Math.max(this.radio,d.radio),i=Nd(e,null,this.p.x,this.p.z,n,this.p.y-this.radio),a=Math.hypot(i.x,i.z);if(a>1e-5){this.p.x+=i.x,this.p.z+=i.z;let e=i.x/a,n=i.z/a,o=this.v.x*e+this.v.z*n;o<0&&(this.v.x-=1.4*o*e,this.v.z-=1.4*o*n,o<-1.2&&t(`madera`,{fuerza:r(-o/6),x:this.p.x,z:this.p.z,que:this.nombre}))}let o=e.limites;this.p.x=r(this.p.x,o.x0+n,o.x1-n),this.p.z=r(this.p.z,o.z0+n,o.z1-n)}},Id=class{dato;macetas;alturas;choque;constructor(e,t){this.dato=e,this.alturas=e.alturas;let n=e.piezas??this.alturas.length;this.macetas=Array.from({length:n},(e,t)=>new Fd(`maceta_torre_${t+1}`,t,this)),this.choque=t.pon({nombre:e.nombre,tipo:`circulo`,x:e.x,z:e.z,r:e.radio,base:0,alto:e.alto,subible:!1,suelto:!0})}get dePie(){return this.macetas[0].estado===`torre`}get enCasa(){return this.macetas.every(e=>e.enCasa)}toca(e,t,n){return this.macetas.some(e=>e.estado===`torre`)&&Math.hypot(e-this.dato.x,t-this.dato.z)<this.dato.radio+n}tira(e,t,n,r){let i=!1;this.macetas.forEach((r,a)=>{r.estado===`torre`&&(r.lanza(e,t,n,a-1),i=!0)}),i&&(this.choque.activo=!1,r(`madera`,{fuerza:.5+.4*n,x:this.dato.x,z:this.dato.z,que:this.dato.nombre}))}paso(e,t,n){for(let r of this.macetas)r.paso(e,t,n);this.choque.activo=this.dePie}},Ld=class{dato;estado=`apoyada`;x;z;rumbo;inclina;largo;manos={x:0,y:0,z:0,rumbo:0};tCae=0;inclina0=0;constructor(e){this.dato=e,this.x=e.x,this.z=e.z,this.rumbo=e.rumbo??0,this.inclina=e.inclina??0,this.largo=e.largo??1.3}get medio(){let e=Math.sin(this.inclina)*this.largo*.5;return{x:this.x+Math.sin(this.rumbo)*e,z:this.z+Math.cos(this.rumbo)*e}}cerca(e,t,n){if(this.estado===`boca`||this.estado===`manos`)return!1;let i=Math.sin(this.inclina)*this.largo,a=Math.sin(this.rumbo),o=Math.cos(this.rumbo),s=r((e-this.x)*a+(t-this.z)*o,0,i);return Math.hypot(e-(this.x+a*s),t-(this.z+o*s))<n}get enCasa(){return this.estado===`apoyada`&&Math.hypot(this.x-this.dato.x,this.z-this.dato.z)<.01}cae(e){this.estado===`apoyada`&&(this.estado=`cae`,this.tCae=0,this.inclina0=this.inclina,e(`madera`,{fuerza:.45,x:this.x,z:this.z,que:this.dato.nombre}))}coge(e){this.estado=e}suelta(e,t,n){this.x=e,this.z=t,this.rumbo=n,this.inclina=Math.PI/2,this.estado=`suelo`}devuelve(){this.x=this.dato.x,this.z=this.dato.z,this.rumbo=this.dato.rumbo??0,this.inclina=this.dato.inclina??0,this.estado=`apoyada`}paso(e,t,n){if(this.estado===`apoyada`&&!t&&this.cae(n),this.estado!==`cae`)return;this.tCae+=e;let i=r(this.tCae/.55);this.inclina=this.inclina0+(Math.PI/2-this.inclina0)*i*i,i>=1&&(this.estado=`suelo`,n(`madera`,{fuerza:.35,x:this.medio.x,z:this.medio.z,que:this.dato.nombre}))}},Rd=class{dato;enManos=!1;bocados=0;tBocado=-9;roto=!1;constructor(e){this.dato=e}},zd=new q,Bd=`pozo_cuerda`,Vd=`campana_cordel`;function Hd(e){return e===c.encanta?`encanta`:e===c.escupe?`escupe`:`regular`}var Ud=class extends pn{cancela;cancelaHuerto;huerto;cubo;prendas;gallinas;carretilla;torre;escoba;periodico;pozo;anselmo;paca;gente;vista;cosas;nene;carretillas;cancelas;echadero;campana;meneoCampana=0;bolsas;catadas=new Set;tCacarea=0;constructor(e,t=1,n=`salida`,r={}){super(e,t);let i=t=>e.cosas.filter(e=>e.tipo===t),a=e=>{let t=i(e)[0];if(!t)throw Error(`En el sitio falta la cosa «${e}»`);return t};this.cancela=new sn(a(`cancela`),this.sitio);let o=this.sitio.punto(`huerto_dentro`);this.cancelaHuerto=new Ed(a(`cancela_huerto`),this.sitio,this.sitio.punto(`cancela_huerto`),o),this.huerto=dn.de(e,o.x,o.z,.05),this.bajoCancela=this.cancelaHuerto.dato.nombre,this.cancelas=[this.cancela];let s=this.cancela,l=e.corral;this.echadero={cancela:s,dentro:this.sitio.punto(`salida`),abre:!1,cierra:{x:s.dato.x+s.largo+.4,z:s.dato.z+.5},llegada:(e,t)=>e>l.x0&&e<l.x1&&t>l.z0&&t<l.z1-.45,corto:{medio:this.sitio.punto(`centro`)}},this.cubo=new un(a(`cubo`)),this.prendas=e.cosas.filter(e=>[`prenda`,`calcetin`,`pasamontanas`].includes(e.tipo)).map(e=>new cn(e)),this.gallinas=i(`gallina`).map(e=>new fn(e,this.azar)),this.carretilla=new Pd(a(`carretilla`),this.sitio),this.carretillas=[this.carretilla],this.torre=new Id(a(`torre_macetas`),this.sitio),this.escoba=new Ld(a(`escoba`)),this.periodico=new Rd(a(`periodico`)),this.pozo=new Td(a(`pozo`),a(`cuerda_pozo`),i(`cubo_pozo`)[0]),this.cosas=[od(this.cubo),...this.prendas.map(t=>sd(t,e.tendedero.z)),cd(this.carretilla),...this.torre.macetas.map(e=>ld(e,this.torre.macetas,this.sitio)),ud(this.escoba,()=>this.apoyoEscoba),dd(this.periodico)],this.vista=new bn(this.sitio);let u=e=>r.gente?.find(t=>t.nombre===e.nombre)??e;this.anselmo=new bd(u(y),this.sitio),this.paca=new bd(u(_),this.sitio),this.gente=[this.anselmo,this.paca];let d=this.sitio.punto(n);this.cabra.coloca(d.x,d.z,d.rumbo),this.nene=new yn(this.sitio,r.pistas);let f=i(`campana`)[0];this.campana=f?{x:f.x,z:f.z,y:f.y??2.15,cordel:f.cordel??1.25,nombre:f.nombre}:null,this.bolsas=i(`bolsa`).map(e=>({nombre:e.nombre,franja:String(e.franja??``),x:e.x,z:e.z,radio:e.radio??.15,catada:0}));let p=this.anselmo.datos.rutina.find(e=>e.que===`lee`),m=p?this.sitio.puntos[p.sitio]:null;m&&(this.cubo.asiento={x:m.x,z:m.z,lejos:c.asiento})}abreSecreta(){this.secretas.activa=!0}sientaEnCubo(e){let t=this.cubo;if(!t.enAsiento||!e.asiento)return null;let n=e.asiento,r=e.x-Math.sin(e.rumbo)*n.atras,i=e.z-Math.cos(e.rumbo)*n.atras;return t.sueltaBocaAbajo(r,i,this.sitio),this.avisa(`sentado-cubo`,{quien:e.nombre,x:r,z:i}),this.rompe(`silla`),{alto:t.medio*2,levanta:()=>{let n=Math.cos(e.rumbo),r=Math.sin(e.rumbo);t.deja(e.x+.55*n,e.z-.55*r),this.avisa(`lata`,{fuerza:.3,x:e.x,z:e.z})}}}arranque=-1;empiezaArranque(){let e=this.anselmo,t=this.cancela,n=to({x:t.dato.x,z:t.dato.z,largo:t.largo});this.arranque>=0||e.regla!==`suyo`||(e.coloca(n.x,n.z,n.rumbo),e.numero(``),e.gesto=`clava`,this.arranque=0)}acabaArranque(){this.arranque<0||(this.arranque=-1,this.anselmo.finNumero(!0))}pasoArranque(){let e=this.arranque,t=this.arranque+=p,n=this.anselmo,r=this.cabra;n.estado===`numero`?t<Ka.clava?$a(e,t)&&this.avisa(`martillazo`,{x:n.x,z:n.z,n:Ka.golpes.filter(e=>e<=t).length}):t<qa?(n.gesto!==`senala`&&(n.gesto=`senala`,n.t=0,n.signoSuelto(Ya),this.avisa(`ni-una`,{quien:n.nombre,x:n.x,z:n.z})),n.miraX=r.x,n.miraZ=r.z,n.pesoMira=Math.min(1,n.pesoMira+p*4),n.rumbo=s(n.rumbo,Math.atan2(r.x-n.x,r.z-n.z),p*4)):n.finNumero(!0):t>=Ja&&(this.arranque=-1)}referencias(){let e=this.cancela;return{puerta:{x:e.dato.x+e.largo/2,z:e.dato.z},gente:{x:this.anselmo.x,z:this.anselmo.z}}}puerta(e){if(e!==this.cancelaHuerto.dato.nombre)throw Error(`No hay cancela «${e}»`);return this.cancelaHuerto}get pasamontanas(){return this.prendas.find(e=>e.dato.tipo===`pasamontanas`)}enMedio=[{x:0,z:0,r:Dd},{x:0,z:0,r:d.radio},{x:0,z:0,r:d.radio}];get apoyoEscoba(){let e=this.carretilla;return e.estado===`quieta`&&Math.hypot(e.x-e.dato.x,e.z-e.dato.z)<.05}sueltos(e){super.sueltos(e),this.torre.choque.activo=e&&this.torre.dePie}dejaCubo(e,t){this.cubo.deja(e,t)}blancos(e){super.blancos(e);let t=this.cubo,n=this.cancelaHuerto,r=this.echando;if((t.estado===`quieto`||t.estado===`rueda`)&&e(t.p.x,t.p.z,t.p.y-.35,-.25,1.5),n.abierta||e(n.dato.x+n.largo/2,n.dato.z),!r){if(this.torre.dePie)e(this.torre.choque.x,this.torre.choque.z,0,.35);else for(let t of this.torre.macetas)(t.estado===`quieta`||t.estado===`rueda`)&&e(t.p.x,t.p.z,0,.45);if(this.escoba.estado===`apoyada`){let t=this.escoba.medio;e(t.x,t.z,0,.35)}for(let t of this.gallinas)t.libre&&e(t.x,t.z,0,1.1)}}embestida(e,t,n,r,a,o,s){if(this.embisteCancela(e,t,n,o))return!0;if(this.cancelaHuerto.cerca(e,t,.42)&&n<.5)return this.cancelaHuerto.topetazo(o,this.avisa),this.pilla(`cancela`),!0;let c=this.cubo;if((c.estado===`quieto`||c.estado===`rueda`)&&Math.hypot(c.p.x-e,c.p.z-t)<.5&&Math.abs(c.p.y-(n+.35))<.7){let e=null,t=.45;for(let n of this.gente){let s=Math.hypot(n.x-c.p.x,n.z-c.p.z),l=Math.abs(i(Math.atan2(n.x-c.p.x,n.z-c.p.z)-Math.atan2(r,a)));n.aTiro&&n.puedeIr(c.p.x,c.p.z)&&o>=.3&&s>1.6&&s<10&&l<t&&(t=l,e={x:n.x,y:1.795,z:n.z,quien:n.nombre})}return c.lanza(r,a,o,e,this.avisa.bind(this)),this.pilla(`cubo`),!0}let l=this.echando;if(this.embisteCarretilla(e,t,n,r,a,o))return!0;if(!l&&n<.6&&this.torre.toca(e,t,.35))return this.torre.tira(r,a,o,this.avisa),this.pilla(`macetas`),!0;for(let i of this.torre.macetas)!l&&(i.estado===`quieta`||i.estado===`rueda`)&&Math.hypot(i.p.x-e,i.p.z-t)<i.radio+.3&&n<.5&&(i.empuja(r,a,r*(1+3*o),a*(1+3*o)),this.avisa(`madera`,{fuerza:.3+.4*o,x:i.p.x,z:i.p.z,que:i.nombre}),this.pilla(`macetas`));if(!l&&n<.5&&this.escoba.estado===`apoyada`&&this.escoba.cerca(e,t,.4)&&(this.escoba.cae(this.avisa),this.pilla(`escoba`)),this.embisteGente(e,t,n))return!0;for(let n of this.gallinas)n.libre&&Math.hypot(n.x-e,n.z-t)<.6&&(n.asusta(this.cabra.x,this.cabra.z,this.avisa.bind(this)),this.pilla(`gallinas`));let u=this.datos.tendedero.z;for(let n of this.prendas)n.estado===`tendida`&&Math.abs(t-u)<.45&&Math.abs(e-n.dato.x)<n.dato.ancho/2+.25&&(n.meneo=1);return!1}mordisco(e,t,n){let r=this.datos.tendedero.z;if(this.muerdeGorro(e,t,n,``)||this.muerdePeriodico(e,t,n))return;let i=this.escoba;if((i.estado===`apoyada`||i.estado===`suelo`)&&n<.4&&i.cerca(e,t,.35)){i.coge(`boca`),this.cabra.enBoca=i.dato.nombre,this.pilla(`escoba`),this.avisa(`coge`,{que:i.dato.nombre});return}let a=this.cubo;if(!((a.estado===`quieto`||a.estado===`rueda`)&&Math.hypot(a.p.x-e,a.p.z-t)<a.radio+.25&&Math.abs(a.p.y-(n+.3))<.5)&&this.cata(e,t,n,.1))return;let o=null,s=9;for(let i of this.prendas){let a;if(i.estado===`tendida`){if(i.bajo>n+1.4||Math.abs(t-r)>.65||(a=Math.max(0,Math.abs(e-i.dato.x)-i.dato.ancho/2),a>.3))continue}else if(i.estado===`suelo`){if(a=Math.hypot(i.p.x-e,i.p.z-t),a>.6||Math.abs(i.p.y-n)>.5)continue}else continue;a<s&&(s=a,o=i)}if(!o&&this.pozo.alcanza(e,t,n))this.pozo.muerde(e,t),this.cabra.enBoca=Bd,this.cabra.tira=!0,this.pilla(`pozo`),this.avisa(`coge`,{que:Bd});else if(o||!this.muerdeLoNuevo(e,t,n)){if(!o)this.muerdeAire(e,t);else if(o.estado===`suelo`)o.estado=`boca`,this.cabra.enBoca=o.dato.nombre,this.avisa(`coge`,{que:o.dato.nombre});else if(o.dato.tipo===`pasamontanas`){if(this.cabra.pasamontanas)return;this.pilla(`ropa`),o.estado=`puesta`,this.cabra.pasamontanas=!0,this.avisa(`pasamontanas`,{puesto:!0,x:o.dato.x,z:r})}else o.arrancable?(this.pilla(`ropa`),o.estado=`mordida`,o.tTenso=0,this.cabra.enBoca=o.dato.nombre,this.avisa(`muerde-ropa`,{que:o.dato.nombre})):(o.meneo=1,this.avisa(`tiron`,{que:o.dato.nombre}))}}tPasaPagina=0;muerdePeriodico(e,t,n){let r=this.anselmo,i=this.periodico;if(r.estado!==`lee`||!i.enManos||i.bocados>=3||n>.3)return!1;let a=this.cabra,o=Math.sin(r.rumbo),s=Math.cos(r.rumbo),c=r.x+o*.5,l=r.z+s*.5,u=a.x-r.x,f=a.z-r.z;return Math.hypot(u,f)>d.bocadoPapel||u*o+f*s<.1?!1:(this.pilla(`periodico`),a.rumbo=Math.atan2(c-a.x,l-a.z),i.bocados++,i.tBocado=this.t,r.aguanta(4),this.avisa(`bocado-periodico`,{n:i.bocados,x:c,z:l}),i.bocados>=3&&(this.tPasaPagina=this.t+d.pasaPagina),!0)}muerdeLoNuevo(e,t,n){let r=this.cabra,i=this.campana;if(i&&n<.3&&i.y-i.cordel<1.1&&Math.hypot(i.x-e,i.z-t)<c.cordel)return r.enBoca=Vd,this.meneoCampana=.3,this.avisa(`coge`,{que:Vd}),!0;let a=this.cubo;if((a.estado===`quieto`||a.estado===`rueda`)&&Math.hypot(a.p.x-e,a.p.z-t)<a.radio+.25&&Math.abs(a.p.y-(n+.3))<.5)return a.muerde(),r.enBoca=a.dato.nombre,this.pilla(`cubo`),this.avisa(`coge`,{que:a.dato.nombre}),!0;let o=null,s=.45;for(let r of this.gallinas){let i=Math.hypot(r.x-e,r.z-t);r.libre&&r.y<.05&&Math.abs(n-r.y)<.4&&i<s&&(s=i,o=r)}return o?(o.muerde(this.avisa),r.enBoca=o.dato.nombre,this.tCacarea=0,this.pilla(`gallina`),this.avisa(`coge`,{que:o.dato.nombre}),!0):this.cata(e,t,n,.3)}cata(e,t,n,r){let i=this.cabra;for(let a of this.bolsas){if(n>.3||Math.hypot(a.x-e,a.z-t)>a.radio+r)continue;a.catada++;let o=this.secretas.activa&&!this.catadas.has(a.nombre);return o&&this.catadas.add(a.nombre),this.avisa(`cata`,{que:a.nombre,reaccion:Hd(a.franja),cuantas:this.catadas.size,x:a.x,z:a.z}),o&&this.catadas.size>=this.bolsas.length&&(this.avisa(`experta`,{x:i.x,z:i.z}),this.tachaSecreta(`patatas`)),!0}return!1}sueltaCordel(){let e=this.campana;this.cabra.enBoca=null,this.meneoCampana=1,this.avisa(`campana`,{x:e.x,z:e.z}),this.tFechoria=this.t,this.fechoria=`campana`;for(let e of this.gente)e.campana(this.t,this.avisa)}get flagrante(){return this.cabra.enBoca!==`campana_cordel`&&super.flagrante}noSubeSola(e){let t=this.cubo.asiento;return!!t&&this.cabra.enBoca===this.cubo.dato.nombre&&this.sitio.dentro(e,t.x,t.z,.1)}suelta(){let e=this.cabra,t=this.prendas.find(t=>t.dato.nombre===e.enBoca);if(e.enBoca===`pozo_cuerda`){this.sueltaCuerda();return}if(e.enBoca===`campana_cordel`){this.sueltaCordel();return}if(e.enBoca===this.cubo.dato.nombre&&this.cubo.estado===`boca`){let t=this.boca({x:0,z:0});this.fueraDeChoques(t,e.y);let n=this.cubo.asiento;n&&e.y<.3&&Math.hypot(t.x-n.x,t.z-n.z)<c.asientoCerca&&!this.gente.some(e=>e.sentado&&Math.hypot(e.x-n.x,e.z-n.z)<1)&&(t.x=n.x,t.z=n.z),this.cubo.sueltaBocaAbajo(t.x,t.z,this.sitio),e.enBoca=null,this.avisa(`lata`,{fuerza:.3,x:t.x,z:t.z}),this.avisa(`suelta`,{que:this.cubo.dato.nombre});return}let n=this.gallinas.find(t=>t.estado===`boca`&&t.dato.nombre===e.enBoca);if(n){let t=this.boca({x:0,z:0});this.fueraDeChoques(t,e.y),n.suelta(t.x,t.z,this.sitio,this.datos.corral,this.avisa),e.enBoca=null,this.avisa(`suelta`,{que:n.dato.nombre});let r=this.sitio.puntos.caseta_tejado,i=this.sitio.choques.find(e=>e.nombre===`tejado_caseta`);r?.alto&&i&&n.y>=r.alto-.06&&this.sitio.dentro(i,n.x,n.z)&&this.tachaSecreta(`gallina`);return}if(this.sueltaGorro())return;if(e.enBoca===this.escoba.dato.nombre){let t=this.boca({x:0,z:0}),n=e.rumbo+Math.PI/2,r=this.escoba.largo/2;this.escoba.suelta(t.x-Math.sin(n)*r,t.z-Math.cos(n)*r,n),e.enBoca=null,this.avisa(`suelta`,{que:this.escoba.dato.nombre});return}if(e.enBoca=null,!t)return;if(t.estado===`mordida`){t.estado=`tendida`,t.meneo=1;return}let r=this.boca({x:0,z:0});t.estado=`suelo`,this.fueraDeChoques(r,0),t.p.set(r.x,this.sitio.cima(r.x,r.z),r.z),this.avisa(`suelta`,{que:t.dato.nombre})}aparta(e,t,n,r,i,a){if(this.guia||this.echando)return;let o=this.cubo;if(o.estado===`quieto`||o.estado===`rueda`){let s=o.p.x-e,c=o.p.z-t,l=Math.hypot(s,c);l<n+o.radio&&Math.abs(o.p.y-o.radio-r)<.4&&Math.hypot(i,a)>.2&&(o.empuja(s/(l||1),c/(l||1),i,a,this.avisa.bind(this)),this.pilla(`cubo`))}this.cancela.cerca(e,t,n+.14)&&Math.hypot(i,a)<.5&&this.cabra.quiere>.3&&this.cabra.modo===`libre`&&this.cancela.empujon(this.avisa.bind(this));let s=Math.hypot(i,a);s>l.cencerro&&r<.5&&this.torre.toca(e,t,n+.04)&&(this.torre.tira(i/s,a/s,.3,this.avisa),this.pilla(`macetas`));for(let o of this.torre.macetas){if(o.estado!==`quieta`&&o.estado!==`rueda`)continue;let c=o.p.x-e,l=o.p.z-t,u=Math.hypot(c,l);u<n+o.radio&&s>.2&&r<.4&&o.empuja(c/(u||1),l/(u||1),i,a)}s>.3&&r<.4&&this.escoba.estado===`apoyada`&&this.escoba.cerca(e,t,n)&&(this.escoba.cae(this.avisa),this.pilla(`escoba`))}sueltaCuerda(){let e=this.cabra;e.enBoca=null,e.tira=!1,this.pozo.suelta()?this.salpicon():this.avisa(`cuerda`,{x:this.pozo.x,z:this.pozo.z})}salpicon(){let e=this.pozo,t=this.cabra;this.avisa(`salpica`,{x:e.x,z:e.z,fuerza:1}),this.pilla(`pozo`);for(let n of this.gente)(Math.hypot(n.x-e.x,n.z-e.z)<e.salpica||Math.hypot(n.x-t.x,n.z-t.z)<1.3)&&n.mojado(this.t,this.avisa)&&(this.avisa(`mojado`,{quien:n.nombre,x:n.x,z:n.z}),this.rompe(`ducha`));t.sacude=l.sacude,this.avisa(`sacude`,{x:t.x,z:t.z})}enHuertoAntes=!1;antesDeAndar(){let e=this.cabra;return this.enHuertoAntes=this.huerto.tiene(e.x,e.z),super.antesDeAndar()}trasAndar(){let e=this.cabra;!this.enHuertoAntes&&!e.guiada&&this.huerto.tiene(e.x,e.z)&&this.rompe(`huerto`)}pasoCosas(){let e=this.cabra,t=this.avisa;if(e.enBoca===`pozo_cuerda`){let t=this.boca({x:0,z:0}),n=this.pozo;if(n.tira(t.x,t.z)){let r=t.x-n.x,i=t.z-n.z,a=Math.hypot(r,i)||1,o=a-n.alcanceMax;o>0&&(e.x-=r/a*o,e.z-=i/a*o)}}this.pozo.paso(p),this.cancela.paso(p,t);{let n=this.enMedio;n[0].x=e.x,n[0].z=e.z,this.gente.forEach((e,t)=>{n[t+1].x=e.x,n[t+1].z=e.z}),this.cancelaHuerto.paso(p,n,t)}this.salidaAbierta&&!this.cancelaHuerto.fija&&this.cancelaHuerto.dejaAbierta(t),this.cubo.paso(p,this.sitio,t),this.carretilla.paso(p,this.sitio,t),this.torre.paso(p,this.sitio,t),this.escoba.paso(p,this.apoyoEscoba,t)}trasPersona(e){e.cubo&&this.cubo.p.set(e.x,1.795,e.z)}pasoZona(){let e=this.cabra;this.arranque>=0&&this.pasoArranque();for(let t of this.gallinas)t.paso(.016666666666666666,this.sitio,e,this.avisa)&&this.pilla(`gallinas`);this.cubo.enAsiento&&this.anselmo.antoja(`lee`,c.antojo);let t=this.periodico,n=this.anselmo;if(n.papel=t.enManos&&t.bocados<3,this.tPasaPagina&&this.t-t.tBocado>.3){let e=this.cabra,t=Math.sin(n.rumbo),r=Math.cos(n.rumbo),i=e.x-n.x,a=e.z-n.z,o=i*t+a*r,s=i*r-a*t;if(o>0&&o<1.6&&Math.abs(s)<1&&e.y<.3){let n=s>=0?1:-1,i=2.2*p,a=e.x+r*n*i,o=e.z-t*n*i;this.sitio.enPunto(a,o,e.y+.05,l.radio)||(e.x=a,e.z=o)}}!this.tPasaPagina&&t.enManos&&t.bocados>=3&&!t.roto&&n.estado===`lee`&&(this.tPasaPagina=this.t+d.pasaPagina),this.tPasaPagina&&this.t>=this.tPasaPagina&&(this.tPasaPagina=0,n.descubreAgujero(this.t,this.avisa)?(t.roto=!0,this.avisa(`periodico-roto`,{quien:n.nombre,x:n.x,z:n.z}),this.rompe(`periodico`)):t.enManos&&(this.tPasaPagina=this.t+.5)),this.loNuevo();let r=this.boca({x:0,z:0}),i=this.datos.tendedero.z;for(let t of this.prendas){if(t.meneo=Math.max(0,t.meneo-p*.9),t.estado===`mordida`){let e=Math.hypot(r.x-t.dato.x,r.z-i);t.tTenso=e>.5?t.tTenso+p:0,(e>.95||t.tTenso>.22)&&(this.pilla(`ropa`),t.estado=`boca`,this.avisa(`pinza`,{que:t.dato.nombre,x:t.dato.x,z:i}))}t.estado===`boca`?t.p.set(r.x,e.y+.8,r.z):t.estado===`puesta`&&t.p.set(e.x+Math.sin(e.rumbo)*.5,e.y+.85,e.z+Math.cos(e.rumbo)*.5)}}oido(e,t){let n=this.cabra,r=this.avisa;if(e.tipo===`bala`||e.tipo===`gallo`){let i=!1;for(let e of this.gallinas)e.libre&&Math.hypot(e.x-n.x,e.z-n.z)<3.4&&(e.asusta(n.x,n.z,r),i=!0);i&&this.pilla(`gallinas`);let a=this.cancelaHuerto.fuera;if(Math.hypot(n.x-a.x,n.z-a.z)<d.llamada)for(let t of this.gente)t.llaman(this.t,e.tipo===`gallo`,r);else t(n.x,n.z,d.oyeBalido)}else if(e.tipo===`capucha`)this.tachaSecreta(`gorro`);else if(e.tipo===`a-la-puerta`)e.datos.nadie&&this.rompe(`campana`);else if(e.tipo===`cubazo`){for(let t of this.gente)t.nombre===e.datos.quien&&t.cubazo(r);this.rompe(`sombrero`)}else super.oido(e,t)}sobrePacas(e){let t=this.cabra;return this.sitio.choques.some(n=>n.subible&&n.activo&&Math.abs(n.base+n.alto-e)<.03&&Math.abs(t.y-(n.base+n.alto))<.05&&this.sitio.dentro(n,t.x,t.z,.06))}normasPorEstar(){let e=this.cabra,t=this.datos.corral;!this.normas.rota(`corral`)&&(e.x>t.x1+.25||e.z>t.z1+.35)&&this.rompe(`corral`);let n=this.sitio.puntos.pacas_cima;n?.alto&&e.enSuelo&&e.y>=n.alto-.02&&e.tAterriza>.25&&this.sobrePacas(n.alto)&&this.rompe(`pacas`)}loNuevo(){let e=this.cabra,t=this.boca({x:0,z:0});this.meneoCampana=Math.max(0,this.meneoCampana-p*.6);let n=this.campana;e.enBoca===`campana_cordel`&&n&&(Math.hypot(t.x-n.x,t.z-n.z)>c.cordelTope||!e.enSuelo)&&this.sueltaCordel(),this.cubo.estado===`boca`&&(e.enBoca===this.cubo.dato.nombre?(this.cubo.p.set(t.x,e.y+.42,t.z),this.cubo.q.setFromAxisAngle(zd.set(0,1,0),e.rumbo)):this.cubo.sueltaBocaAbajo(t.x,t.z,this.sitio));for(let n of this.gallinas)n.estado===`boca`&&(e.enBoca===n.dato.nombre?(n.x=t.x,n.z=t.z,n.y=e.y+.35,n.rumbo=e.rumbo+Math.PI/2,(this.tCacarea+=.016666666666666666)>c.cacarea&&(this.tCacarea=0,this.avisa(`cacareo`,{x:n.x,z:n.z,quien:n.dato.nombre,boca:!0}))):n.suelta(t.x,t.z,this.sitio,this.datos.corral,this.avisa))}candidatos(e){let t=this.cubo,n=this.anselmo,r=n.regla===`suyo`;t.estado!==`puesto`&&t.estado!==`llevado`&&e(t.p.x,t.p.y,t.p.z,t.estado===`vuela`?3:1,t.estado===`vuela`?14:3.2,`cubo`),e(n.x,1.6,n.z,r?.8:2.4,r?3.5:12,`anselmo`);for(let t of this.gallinas)e(t.x,.35,t.z,t.estado===`huye`?1.4:.7,2.6,t.dato.nombre);for(let t of this.prendas)t.estado===`tendida`&&t.arrancable&&e(t.dato.x,t.bajo+.2,this.datos.tendedero.z,.9,2.2,t.dato.nombre);this.cancela.abierta||e(this.cancela.dato.x+this.cancela.largo/2,.75,this.cancela.dato.z,.9,3,`cancela`)}},Wd={...$u,datos:id,gente:[y,_],normas:hn,secretas:mn,tituloSecreta:vn,pistas:_n,luz:f,lista:{aspecto:`papel`,titulo:`NORMAS DEL CORRAL`,firma:`Fdo.: Anselmo`,ver:`ver el patio`},empieza:`salida`,salida:{a:`huerto`,por:`huerto_dentro`,desde:`cancela_huerto`,abre:`acabada`,aviso:`¡Ya puedes entrar en el huerto!`,dice:`La puerta del huerto se queda abierta: ya no te saca nadie. Entra andando.`},dibujo:`arte`,mundo:(e,t)=>{let n=new Ud(id,e,t??Wd.empieza,{gente:Wd.gente,pistas:{orden:Wd.pistas,normas:Wd.normas,secretas:Wd.secretas,prefijo:`tiza_`}});return Wd.salida&&n.ponSalida(Wd.salida),n}},Gd=[$u,rd,ed,td,nd];function Kd(e){let t=String(e??``);return Gd.find(e=>e.id===t||String(e.numero)===t)??$u}var qd={patio:async()=>Wd,huerto:async()=>(await fu(async()=>{let{HUERTO:e}=await import(`./huerto-CDvU28Cc.js`);return{HUERTO:e}},__vite__mapDeps([20,3,2,4,5,1]),import.meta.url)).HUERTO,casa:async()=>(await fu(async()=>{let{CASA_ZONA:e}=await import(`./casa-BP8AdqpL.js`);return{CASA_ZONA:e}},__vite__mapDeps([12,3,5,1,4,11]),import.meta.url)).CASA_ZONA,era:async()=>(await fu(async()=>{let{ERA_ZONA:e}=await import(`./era-CQwa6I0D.js`);return{ERA_ZONA:e}},__vite__mapDeps([21,22,3,16,4,5,1,11]),import.meta.url)).ERA_ZONA,tejado:async()=>(await fu(async()=>{let{TEJADO_ZONA:e}=await import(`./tejado-CTraeQ8n.js`);return{TEJADO_ZONA:e}},__vite__mapDeps([23,3,18,5,1,4]),import.meta.url)).TEJADO_ZONA};async function Jd(e){return(qd[e]??qd.patio)()}function Yd(e,t,n){let r=e.salida;return!r||r.abre===`nunca`?!1:!!t.zonas[e.id]?.acabada&&(n||Kd(r.a).jugable)}function Xd(e,t){return t||e.jugable}function Zd(e,t,n,r=!1){let i=Kd(e?.zona),a=Xd(i,n||r)?i.id:$u.id;if(!t)return a;let o=Gd.find(e=>e.id===t||String(e.numero)===t);return!o||!Xd(o,n||r)?a:n||o.id===`patio`||e?.zonas[o.id]||e?.fin?o.id:a}function Qd(e){return e.pasaCon??e.idsNormas.length}function $d(e,t){return t>=Qd(e)}function ef(e,t){let n=e.zonas[t.id]?.rotas??[];return{cuenta:new Set(n.filter(e=>t.idsNormas.includes(e))).size,total:t.idsNormas.length}}function tf(e,t,n){return Gd.filter(r=>r.id!==t&&(e.zonas[r.id]||e.fin)&&Xd(r,n)).map(t=>({id:t.id,nombre:t.nombre,...ef(e,t),...e.fin&&t.nSecretas?{secreta:nf(e,t)}:{}}))}function nf(e,t){let n=t.nSecretas??0;return{cuenta:Math.min(n,new Set(e.zonas[t.id]?.secreta??[]).size),total:n}}function rf(e){if(!e.fin)return null;let t=0,n=0,r=0,i=0;for(let a of Gd){let o=ef(e,a),s=nf(e,a);t+=o.cuenta,n+=o.total,r+=s.cuenta,i+=s.total}if(t>=n&&r>=i)return`Todo hecho: ${n} normas y las listas secretas enteras. Terrible del todo.`;let a=[t<n?`${n-t} ${n-t===1?`norma`:`normas`}`:``,r<i?`${i-r} de las listas secretas`:``].filter(Boolean).join(` y `);return`Llevas ${t} de ${n} normas y ${r} de ${i} secretas. Te ${a.startsWith(`1 `)&&!a.includes(` y `)?`falta`:`faltan`} ${a}.`}var af=class{mando;teclas={mueve:0,acepta:!1,vuelve:!1,start:!1};introElige=!1;antes={a:!1,b:!1,start:!1,eje:0,cara:!1};tRepite=0;cruceta=!1;constructor(e,t=window){this.mando=e,t.addEventListener(`keydown`,e=>{if(e.repeat&&!/Arrow|Key[WASD]/.test(e.code))return;let t=this.teclas;e.code===`ArrowUp`||e.code===`KeyW`||e.code===`ArrowLeft`||e.code===`KeyA`?t.mueve=-1:e.code===`ArrowDown`||e.code===`KeyS`||e.code===`ArrowRight`||e.code===`KeyD`?t.mueve=1:e.code===`Enter`||e.code===`Space`||e.code===`NumpadEnter`?(t.acepta=!0,this.introElige=e.code!==`Space`):(e.code===`Escape`||e.code===`Backspace`)&&(t.vuelve=!0)})}lee(e,t,n){let r=this.teclas,i=this.mando.lectura,a=this.mando.crudo(),o=a?a.buttons[12]?.pressed||a.buttons[14]?.pressed?-1:a.buttons[13]?.pressed||a.buttons[15]?.pressed?1:0:0,s=i.conectado?Math.abs(i.y)>.55?Math.sign(i.y):Math.abs(i.x)>.55?Math.sign(i.x):0:0,c=o||s;o&&(this.cruceta=!0);let l=r.mueve;c!==0&&c!==this.antes.eje?(l=c,this.tRepite=.42):c!==0&&(this.tRepite-=t)<=0&&(l=c,this.tRepite=.16),this.antes.eje=c;let u=e.morder,d=e.buena,f=!!a&&[0,1,2,3].some(e=>a.buttons[e]?.pressed),p={mueve:l,acepta:r.acepta||u&&!this.antes.a,vuelve:r.vuelve||d&&!this.antes.b,start:n&&!this.introElige&&!r.vuelve,cara:f&&!this.antes.cara};return this.antes.a=u,this.antes.b=d,this.antes.cara=f,this.teclas={mueve:0,acepta:!1,vuelve:!1,start:!1},this.introElige=!1,p}olvida(e){this.teclas={mueve:0,acepta:!1,vuelve:!1,start:!1},this.introElige=!1,this.antes.a=e.morder,this.antes.b=e.buena;let t=this.mando.crudo();this.antes.cara=!!t&&[0,1,2,3].some(e=>t.buttons[e]?.pressed)}},of=class{botones;foco=0;constructor(e){this.botones=e,this.marca()}pon(e,t=0){this.botones=e,this.foco=Math.max(0,Math.min(t,e.length-1)),e[this.foco]?.hidden&&(this.foco=Math.max(0,e.findIndex(e=>!e.hidden))),this.marca()}paso(e){let t=this.botones.filter(e=>!e.hidden);if(!t.length)return!1;let n=t.indexOf(this.botones[this.foco]);return n<0&&(n=0),e.mueve?(n=(n+e.mueve+t.length)%t.length,this.foco=this.botones.indexOf(t[n]),this.marca(),!0):e.acepta?(t[n].click(),!0):!1}marca(){this.botones.forEach((e,t)=>e.classList.toggle(`foco`,t===this.foco))}};function sf(e,t=null){let n=e=>`<span class="boton">${e}</span>`;return e===`dedo`?``:e===`mando`?`<span>${n(`✥`)}${n(`A`)}elegir</span>${t?`<span>${n(`B`)}${t}</span>`:``}`:`<span>${n(`↑`)}${n(`↓`)}${n(`Intro`)}elegir</span>${t?`<span>${n(`Esc`)}${t}</span>`:``}`}var cf=class{abierto=!1;capa;titulo;hueco;ayuda;menu;constructor(e,t=document.body){let n=this.capa=document.createElement(`div`);n.className=`final`,n.innerHTML=`
      <div class="papel final-papel">
        <div class="final-sello" aria-hidden="true"><span></span></div>
        <h1></h1>
        <div class="raya"></div>
        <p class="final-datos" hidden></p>
        <div class="final-secreta" hidden></div>
        <div class="fila"><button class="opcion" data-que="seguir">Seguir jugando</button></div>
        <div class="ayuda-menu"></div>
      </div>`,t.appendChild(n),this.titulo=n.querySelector(`h1`),this.hueco=n.querySelector(`.final-secreta`),this.ayuda=n.querySelector(`.ayuda-menu`);let r=n.querySelector(`[data-que="seguir"]`);r.addEventListener(`click`,e),this.menu=new of([r])}abre(e,t,n,r=``){this.abreCon(`${e}: ${t} de ${n}`,r,`Terrible`)}abreCon(e,t=``,n=`del todo`){this.titulo.textContent=e;let r=this.capa.querySelector(`.final-datos`),i=this.capa.querySelector(`.final-sello`);r.textContent=t,r.hidden=!t,i.querySelector(`span`).textContent=n,i.classList.remove(`cae`),i.offsetWidth,i.classList.add(`cae`),this.titulo.classList.toggle(`largo`,e.length>18),this.abierto=!0,this.capa.classList.add(`abierta`)}cierra(){this.abierto=!1,this.capa.classList.remove(`abierta`)}secreta(e){this.hueco.innerHTML=e,this.hueco.hidden=!e}pinta(e){this.ayuda.innerHTML=sf(e),this.capa.classList.toggle(`con-dedo`,e===`dedo`)}paso(e){this.abierto&&this.menu.paso(e.start||e.vuelve?{...e,acepta:!0}:e)}},lf=[[2.5,5,.22,0],[1.5,5,.2,0],[.5,1,.18,0],[2,5,.17,12],[1,2,.16,0],[2.75,4,.15,12],[.25,5,.14,12],[1.75,3,.14,12]],uf=new Set([0,2,4,5,7,8,9,11]),df=[40,45,50,55,59,64],ff={Am:[null,45,52,57,60,64],G:[43,47,50,55,59,67],F:[41,48,53,57,60,65],E:[40,47,52,56,59,64],Dm:[null,null,50,57,62,65],C:[null,48,52,55,60,64]},pf={Am:[64,69,72,71,74],G:[67,71,74,69,72],F:[65,69,72,67,64],E:[64,68,71,65,69],Dm:[65,69,74,72,64],C:[64,67,72,74,71]},mf=[0,2,3,5,7,8,11],hf=[0,2,4,5,7,9,11],gf=[0,1,4,5,7,8,10],_f=[[0,0,2],[2,2,1],[3,1,1],[4,0,1],[5,-1,1],[6,0,3],[9,-3,1],[10,4,2]],vf=[[0,0,2],[2,2,1],[3,1,1],[4,0,1],[5,-1,1],[6,1,2],[8,-1,1],[9,0,3]];function yf(e,t,n){let r=Math.floor(n/7),i=n-r*7;return e+12*r+t[i]}var bf={1:{nombre:`patio`,compas:3,tempo:116,vol:.9,acordes:[`Am`,`Am`,`G`,`E`,`Am`,`Am`,`F`,`E`],tema:{inst:`guitarra`,tonica:69,modo:mf,pasos:6,vol:.78,entra:[[0,`tema`],[4,`respuesta`]]}},2:{nombre:`huerto`,compas:2,tempo:58,vol:.8,acordes:[`C`,`C`,`F`,`G`,`C`,`G`,`F`,`C`],tema:{inst:`silbido`,tonica:72,modo:hf,pasos:6,vol:.75,entra:[[0,`tema`],[4,`respuesta`]]}},3:{nombre:`casa`,compas:4,tempo:60,vol:.8,acordes:[`E`,`E`,`F`,`E`,`E`,`E`,`Dm`,`E`],tema:{inst:`cajita`,tonica:64,modo:gf,pasos:8,vol:.7,entra:[[0,`tema`],[4,`respuesta`]]}},4:{nombre:`era`,compas:4,tempo:128,vol:.85,acordes:[`Am`,`Am`,`F`,`E`,`Am`,`Am`,`F`,`E`],tema:{inst:`bandurria`,tonica:69,modo:mf,pasos:8,vol:.7,entra:[[0,`tema`],[4,`respuesta`]]}},5:{nombre:`tejado`,compas:3,tempo:60,vol:.75,acordes:[`Am`,`Am`,`G`,`G`,`F`,`F`,`E`,`E`],tema:{inst:`ocarina`,tonica:69,modo:mf,pasos:6,vol:.6,entra:[[0,`alterna`]]}}},xf={nombre:`pasodoble`,compas:2,tempo:112,vol:.95,acordes:[`Am`,`Am`,`E`,`E`,`E`,`E`,`Am`,`Am`,`Dm`,`Dm`,`Am`,`Am`,`E`,`E`,`Am`,`Am`]},Sf=e=>e===6?xf:bf[e],Cf={compas:4,tempo:160,vol:.7,acordes:[`Am`,`G`,`F`,`E`]};function wf(e){let t=Math.min(6,Math.max(1,Math.round(e?.zona??1)))||1,n=Math.min(2,Math.max(0,Math.round(e?.alarma??0)))||0,r=Math.min(lf.length,Math.max(0,Math.round(e?.voces??0)))||0;return r?{zona:t,alarma:n,voces:r}:{zona:t,alarma:n}}function Tf(e,t,n){let r=(Math.imul(e|0,2654435761)^Math.imul(t+1,2246822507)^Math.imul(n+7,3266489909))>>>0;return()=>{r=r+1831565813>>>0;let e=r;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}}function Ef(e){for(let t=5;t>=0;t--)if(e>=df[t])return t;return 0}function Df(e,t,n=1){let r=wf(e),i=Tf(n,t,r.zona*3+r.alarma),a=[],o=Sf(r.zona),s=r.alarma===2?Cf:o,c=60/s.tempo,l=s.compas*c,u=s.acordes[t%s.acordes.length],d=ff[u],f=s.vol,p=(e,n,r,i=2.5,o=d[n])=>{o!=null&&a.push({t:e,inst:`guitarra`,nota:o,cuerda:n,vol:Math.min(1,r*f),dur:i,barra:t})},m=()=>d.findIndex(e=>e!=null),h=(e,t,n,r=1.2,i=.012)=>{let a=t?[0,1,2,3,4,5]:[5,4,3,2],o=0;for(let s of a)d[s]!=null&&p(e+i*o++,s,n*(t?1:.8),r)},g=(e,t,n=1.5)=>{let r=pf[u],a=r[Math.floor(i()*r.length)];p(e,Ef(a),t,n,a)},_=(e,n,r,i,o)=>a.push({t:n,inst:e,nota:r,vol:Math.min(1,o*f),dur:i,barra:t}),v=[];if(r.alarma===0&&o.tema){let e=o.tema,n=o.acordes.length,r=t%n,i=Math.floor(t/n),a=l/e.pasos;for(let[t,n]of e.entra){let o=r-t;if(o!==0&&o!==1)continue;let s=n===`tema`||n===`alterna`&&i%2==0?_f:vf;for(let[t,n,r]of s){let i=t-o*e.pasos;i>=0&&i<e.pasos&&v.push({t:i*a,nota:yf(e.tonica,e.modo,n),dur:r*a,paso:i})}}}let y=(e,n,r=1)=>a.push({t:e,inst:`palmas`,vol:(n?.9:.45)*r,dur:.09,variante:+!!n,barra:t});if(r.alarma===1){let e=o.tempo<90?60/90:c,n=Math.max(2,Math.round(l/e));for(let e=0;e<n;e++){let r=e*l/n;a.push({t:r,inst:`guitarra`,nota:52,cuerda:2,vol:(e===0?.6:.42)*.9,dur:2,barra:t})}i()<.35&&a.push({t:l-c/2,inst:`guitarra`,nota:52,cuerda:2,vol:.32,dur:1,barra:t})}else if(r.alarma===2){let e=c/2,n=[0,3,6],r=t%4==3;for(let t=0;t<8;t++){let i=t*e,a=n.includes(t);r&&t>=6||(h(i,t%2==0,a?.75:.45,a?.6:.25,.008),y(i,a))}if(r)for(let t=0;t<4;t++)h(6*e+t*e/2,t%2==0,.55+t*.08,.3,.006),y(6*e+t*e/2,!0)}else switch(r.zona){case 1:{let e=c/2;if(p(0,m(),.8,3),v.length){for(let e of v)p(e.t,Ef(e.nota),o.tema.vol,e.dur+.25,e.nota);for(let t=1;t<6;t++)v.some(e=>e.paso===t)||p(t*e,t%2?3:2,.26,1.2);break}let t=i()<.5?[3,4,5,4,3]:[3,5,4,5,4];for(let n=1;n<6;n++)(n===3||n===5)&&i()<.45?g(n*e,.55):p(n*e,t[n-1],.42+(n===3?.08:0));i()<.4&&p(2*c,m()+1,.45,1.5);break}case 2:{let e=c/3;p(0,m(),.65,3);let t=i()<.5?[2,3,4,3,2]:[2,3,4,5,4];for(let n=1;n<6;n++)p(n*e,t[n-1],n===3?.4:.32,1.6);if(v.length)for(let e of v)_(`silbido`,e.t,e.nota,e.dur,o.tema.vol);else if(i()<.35){let t=(3+Math.floor(i()*2))*e+e/2,n=yf(72,hf,7+Math.floor(i()*3));_(`silbido`,t,n,.07,.35),_(`silbido`,t+.1,n+2+ +(i()<.5),.09,.3)}break}case 3:{for(let e=0;e<s.compas;e++)a.push({t:e*c,inst:`reloj`,vol:.45,dur:.05,variante:e%2,barra:t});let e=m();for(let t=0;t<4;t++)p(t*c,t%2?e+1:e,t===0?.55:t===2?.45:.34,.24);if(i()<.5&&p(3.5*c,4,.22,.18),v.length)for(let e of v)_(`cajita`,e.t,e.nota,Math.max(.8,e.dur),o.tema.vol);else i()<.35&&_(`cajita`,2*c,yf(64,gf,[0,2,4,7][Math.floor(i()*4)]),1.5,.45);i()<.25&&a.push({t:i()*2*c,inst:`mosca`,vol:.35,dur:1.4+i()*1.6,barra:t});break}case 4:{let e=c/2,n=v.length?.75:1;for(let[t,r,i,a]of[[0,!0,.7,2],[3,!1,.45,1],[4,!0,.55,2],[7,!1,.42,1]])h(t*e,r,i*n,a*e-.012,t?.012:.014);for(let r of[2,6])a.push({t:r*e,inst:`golpe`,vol:.75*n,dur:.06,barra:t});y(c,!0,.7),y(3*c,!0,.7),i()<.3&&y(3.5*c,!1,.7);for(let[e,n]of[[0,1],[1.5,0],[2,1],[3.5,0]])a.push({t:e*c,inst:`cajon`,vol:n?.8:.45,dur:.2,variante:n,barra:t});if(v.length){let t=e/2;for(let e of v){let n=Math.max(1,Math.round(e.dur/t));for(let r=0;r<n&&e.t+r*t<l-1e-6;r++)_(`bandurria`,e.t+r*t,e.nota,t*1.1,o.tema.vol*(r===0?1:.7))}}else t%4==3&&i()<.6&&g(3.5*c,.5,1);break}case 6:{let e=c/2;p(0,m(),.85,.9),h(e,!0,.5,.18,.006),p(c,t%2?m()+1:m(),.6,.7),h(3*e,!0,.5,.18,.006),y(0,!0,.8),y(c,!1,.8),t%2==0?g(.02,.6,.8):i()<.5&&g(e,.5,.6);break}case 5:if(p(0,m(),.6,4),p(c,3,.4,3),p(2*c,4,.38,3),v.length)for(let e of v)_(`ocarina`,e.t,e.nota,e.dur,o.tema.vol);else i()<.5&&g(.02,.4,3);for(let[e,t,n,i]of lf.slice(0,r.voces??0)){let r=d[t];r!=null&&p(e*c,t,n,2.5,r+i)}}return a.sort((e,t)=>e.t-t.t),{n:t,estado:r,dura:l,golpes:a}}function Of(){let e=[];ff.E.forEach((t,n)=>{t!=null&&e.push({t:.05+n*.022,inst:`guitarra`,nota:t,cuerda:n,vol:.85,dur:2.2,barra:-1})});for(let[t,n]of[[.38,0],[.45,0],[.52,1]])e.push({t,inst:`castanuela`,vol:n?1:.6,dur:.05,variante:n,barra:-1});return e}var kf=class{max;cuerdas=[,,,,,,].fill(-1/0);otras=[];constructor(e=12){this.max=e}cuenta(e,t=-1){let n=0;for(let r=0;r<6;r++)r!==t&&this.cuerdas[r]>e&&n++;return this.otras=this.otras.filter(t=>t>e),n+this.otras.length}entra(e){let t=e.cuerda??-1;return this.cuenta(e.t,t)>=this.max?!1:(t>=0?this.cuerdas[t]=e.t+e.dur:this.otras.push(e.t+e.dur),!0)}},Af=class{semilla;ventana;n=0;ultima=null;cola=[];historia;constructor(e=1,t=.12){this.semilla=e,this.ventana=t}callaDesde=1/0;prepara(e,t,n){let r=Df(n,e,this.semilla);if(t<this.callaDesde-1e-6)for(let e of r.golpes)this.cola.push({...e,t:e.t+t});this.cola.sort((e,t)=>e.t-t.t),this.ultima={n:e,inicio:t,dura:r.dura,estado:n},this.historia?.set(e,{inicio:t,dura:r.dura,estado:n})}avanza(e,t){let n=wf(t),r=null,i=this.ultima;for(i&&i.inicio>e&&(i.estado.zona!==n.zona||i.estado.alarma!==n.alarma||(i.estado.voces??0)!==(n.voces??0))&&(r=i.n,this.cola=this.cola.filter(e=>e.barra!==i.n),this.prepara(i.n,i.inicio,n)),(!this.ultima||this.ultima.inicio+this.ultima.dura<e-.05)&&(this.cola=[],this.prepara(this.n++,e+.05,n));this.ultima.inicio+this.ultima.dura<=e+this.ventana;)this.prepara(this.n++,this.ultima.inicio+this.ultima.dura,n);let a=0;for(;a<this.cola.length&&this.cola[a].t<e+this.ventana;)a++;return{golpes:a?this.cola.splice(0,a):[],anula:r}}nana(e){let t=bf[5].acordes.length,n=wf({zona:5,alarma:0,voces:this.ultima?.estado.voces});return this.cola=[],this.callaDesde=1/0,this.n=Math.ceil(this.n/t)*t,this.prepara(this.n++,e,n),this.callaDesde=e+t*this.ultima.dura,this.callaDesde}despide(e){this.cola=[],this.callaDesde=Math.min(this.callaDesde,e);let t=[];return ff.E.forEach((n,r)=>{n!=null&&t.push({t:e+.03+r*.11,inst:`guitarra`,nota:n,cuerda:r,vol:.5-r*.03,dur:2.6,barra:-1})}),t}remate(e){return Of().map(t=>({...t,t:t.t+e}))}},jf=bf[5],$={abajo:3,sale:3.3,entre:.4,anda:1.8,velocidad:1.9,gira:.45,acerca:10.4,acercaDura:0,aplaude:10.9,gorro:11.7,pasea:13,paseaFin:15.4,aleja:15.8,junta:0,quieta:3.2,bala:16.5,contesta:17.2,noche:jf.acordes.length*jf.compas*60/jf.tempo,funde:.8,manana:9,papel:2.2,tacha:4.2,bocado:6.6,titulos:30,salta:1};$.noche+$.funde+$.manana+$.titulos;var Mf=[`anselmo`,`paca`,`nene`,`canela`,`invitado_1`,`invitado_2`,`invitado_3`,`invitado_4`,`invitado_5`],Nf={x0:-3,paso:.68};function Pf(e,t){let n=t[`final_${e}`];return n&&{...n,x:Nf.x0+Mf.indexOf(e)*Nf.paso}}function Ff(e){let t=Mf.map(t=>Pf(t,e)).filter(e=>!!e);if(t.length)return{x:t.reduce((e,t)=>e+t.x,0)/t.length,z:t.reduce((e,t)=>e+t.z,0)/t.length}}function If(t,n,r,i){let a=Math.hypot(i.x-r.x,i.z-r.z),o=Math.max($.anda,a/$.velocidad),s=$.sale+t*$.entre,c=Math.max(0,Math.min(1,(n-s)/o)),l=n>=s,u=c>=1,d=e(c),f=r.x+(i.x-r.x)*d,p=r.z+(i.z-r.z)*d,m=Math.atan2(i.x-r.x,i.z-r.z),h=m;if(u){let t=i.rumbo-m;t=Math.atan2(Math.sin(t),Math.cos(t)),h=m+t*e(Math.min(1,(n-s-o)/$.gira))}return{fuera:l,llega:u,u:c,andado:a*d,x:f,z:p,rumbo:h,girado:u?Math.min(1,(n-s-o)/$.gira):0}}function Lf(e){return 2*e*Math.sin(24*Math.PI/180)}function Rf(e,t){return Math.PI*e/Lf(t)}var zf=e=>({x:e.x,y:e.alto??0,z:e.z,dist:e.distancia??40}),Bf={hacia:.72,alto:1.1,dist:20},Vf={alto:.8,dist:26},Hf=(e,t,n)=>({x:e.x+(t.x-e.x)*n,y:e.y+(t.y-e.y)*n,z:e.z+(t.z-e.z)*n,dist:e.dist+(t.dist-e.dist)*n});function Uf(t,n,r,i,a,o){if(t<$.abajo)return zf(n);let s=zf(r),c=Bf.hacia,l=a?{x:s.x+(a.x-s.x)*c,z:s.z+(a.z-s.z)*c,y:Bf.alto,dist:Bf.dist}:s;if(t<$.acerca)return l;let u=a?{x:a.x,y:Vf.alto,z:a.z,dist:Vf.dist}:l;if(t<$.aleja)return u;let d=zf(i);if(!o)return Hf(u,d,e(Math.min(1,(t-$.aleja)/($.noche-$.aleja-1))));let f={...o,dist:Math.min(Math.max(o.dist,u.dist),d.dist)},p={...f,dist:Math.min(f.dist*Jf,d.dist)},m=$.aleja+$.junta+$.quieta;return t<m?Hf(f,p,(t-$.aleja-$.junta)/$.quieta):Hf(p,d,e(Math.min(1,(t-m)/($.noche-1-m))))}var Wf=[$.abajo,$.acerca,$.aleja],Gf={azimut:Math.PI-.05,picado:.8,dist:10.4,alto:1.05,aspecto:16/9},Kf=[`anselmo`,`paca`,`nene`,`canela`];function qf(t,n,r=Gf.aspecto){if(t<$.acerca||t>=$.aleja)return null;let i=e=>{let t=e.map(e=>Pf(e,n)).filter(e=>!!e);return t.length?{x:t.reduce((e,t)=>e+t.x,0)/t.length,z:t.reduce((e,t)=>e+t.z,0)/t.length}:null},a=i(Kf),o=i(Mf.filter(e=>!Kf.includes(e)));if(!a)return null;a.x+=Nf.paso*.5;let s=o?e(Math.max(0,Math.min(1,(t-$.pasea)/($.paseaFin-$.pasea)))):0,c=o??a;return{en:{x:a.x+(c.x-a.x)*s,y:0,z:a.z+(c.z-a.z)*s},dist:Gf.dist*Math.max(1,r/Gf.aspecto),azimut:Gf.azimut,picado:Gf.picado,alto:Gf.alto}}var Jf=1.08,Yf=1.9,Xf=1.1;function Zf(e,t,n,r=[]){let i=Mf.map(e=>Pf(e,t)).filter(e=>!!e);if(!i.length)return;let a=[[e.x,e.y,e.z],[e.x,e.y+Xf,e.z]];for(let e of i)a.push([e.x,0,e.z],[e.x,Yf,e.z]);let o=v.azimut,s=v.picado,c=[-Math.sin(o)*Math.cos(s),Math.sin(s),Math.cos(o)*Math.cos(s)],l=[-c[1]*c[0],1-c[1]*c[1],-c[1]*c[2]],u=Math.hypot(...l),d=l.map(e=>e/u),f=c.map(e=>-e),p=[f[1]*d[2]-f[2]*d[1],f[2]*d[0]-f[0]*d[2],f[0]*d[1]-f[1]*d[0]],m=(e,t)=>e[0]*t[0]+e[1]*t[1]+e[2]*t[2],h=e=>{let t=a.map(t=>m(t,e));return[Math.min(...t),Math.max(...t)]},[g,_]=h(p),[y,b]=h(d),[x,S]=h(f),C=(g+_)/2,w=(y+b)/2,T=(x+S)/2,E=[0,1,2].map(e=>p[e]*C+d[e]*w+f[e]*T),D=E,O=Math.tan(Math.atan(18/v.lente))/Math.max(n,1.2),k=O*n,A=(e,t,n)=>{let r=[0,1,2].map(n=>e[n]-(D[n]+c[n]*t)),i=m(r,f);return i>0&&Math.abs(m(r,p)/(i*k))<=n&&Math.abs(m(r,d)/(i*O))<=n},j=e=>a.every(t=>A(t,e,.89))&&r.every(t=>A(t,e,.92)),M=()=>{let e=5,t=200;for(let n=0;n<40;n++){let n=(e+t)/2;j(n)?t=n:e=n}return t},N=M(),P=E;if(r.length)for(let e=1;e<=40;e++){D=E.map((t,n)=>t+d[n]*e*.05);let t=M();t<N&&(N=t,P=D)}return{x:P[0],y:P[1],z:P[2],dist:N}}var Qf={noche:$.noche,manana:$.manana,titulos:$.titulos},$f=class{t=0;desde=null;paso(e,t,n=e){return t?(this.desde===null&&(this.desde=Number.isFinite(n)?Math.min(e,n):e),this.t=e-this.desde,this.t>=$.salta-.001):(this.reinicia(),!1)}reinicia(){this.t=0,this.desde=null}get lleva(){return Math.min(1,this.t/$.salta)}},ep=class{saltar=new $f;apretado=-1/0;teclas=new Set;dedos=0;espera=!0;suelto=-1/0;abre(){this.saltar.reinicia(),this.espera=!0}aprietaTecla(e,t){this.teclas.add(e),this.apretado=t}sueltaTecla(e,t,n){this.teclas.delete(e),this.soltado(t,n)}aprietaDedo(e){this.dedos++,this.apretado=e}sueltaDedo(e,t){this.dedos=Math.max(0,this.dedos-1),this.soltado(e,t)}olvida(){this.teclas.clear(),this.dedos=0}mantiene(e){return this.teclas.size>0||this.dedos>0||e}paso(e,t){let n=this.mantiene(t);return n||(this.espera=!1,this.suelto=e),this.saltar.paso(e,n&&!this.espera,Math.max(this.apretado,this.suelto))}soltado(e,t){this.mantiene(t)||(this.espera=!1,this.suelto=Math.max(this.suelto,e))}},tp=[`#3f8f4e`,`#3a68c9`,`#e07b22`,`#8a4fc0`,`#d9442f`],np=`<svg class="monigote" viewBox="0 0 64 48" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
  <path d="M18 22c4-5 20-6 27-2 4 3 3 9-2 11-7 3-19 3-24-1-3-2-3-5-1-8z"/>
  <path d="M22 31l-2 11M27 32l1 10M38 32l-1 10M43 30l3 11"/>
  <path d="M46 22c2-2 4-3 3-6"/>
  <path d="M19 23c-3-3-6-4-9-3-4 1-5 5-3 8 2 2 5 2 7 0"/>
  <path d="M10 20c-1-4 0-8 3-10M13 20c1-4 4-7 7-7"/>
  <path d="M7 27c-1 2-1 4 0 6"/>
  <circle cx="11" cy="23" r="0.6" fill="currentColor"/>
</svg>`,rp=class{acciones;papel;abierto=!1;aparecida=!1;nota;capa;ol;boton;ayuda;aviso;menu;tAviso=0;hechas=new Set;nuevas=new Set;con=`teclado`;constructor(e,t,n=document.body,r={lista:mn,titulo:vn}){this.acciones=e,this.papel=r;let i=this.capa=document.createElement(`div`);i.className=`secreta`+(r.aspecto?` secreta-${r.aspecto}`:``),i.innerHTML=`
      <div class="secreta-fondo">
        <div class="secreta-papel">
          <h1>${r.titulo}</h1>
          <ol></ol>
          ${np}
          <div class="fila"><button class="opcion" data-que="cierra">Seguir jugando</button></div>
          <div class="ayuda-menu"></div>
        </div>
      </div>
      <div class="aviso-secreta"></div>`,n.appendChild(i),addEventListener(`resize`,()=>this.ajusta()),this.ol=i.querySelector(`ol`),this.boton=i.querySelector(`[data-que="cierra"]`),this.ayuda=i.querySelector(`.ayuda-menu`),this.aviso=i.querySelector(`.aviso-secreta`),this.menu=new of([this.boton]),this.boton.addEventListener(`click`,e=>{e.stopPropagation(),this.acciones.cierra()}),i.querySelector(`.secreta-fondo`).addEventListener(`click`,()=>{this.abierto&&this.acciones.cierra()}),i.querySelector(`.secreta-papel`).addEventListener(`click`,e=>e.stopPropagation());let a=this.nota=document.createElement(`button`);a.className=`secreta-nota`+(r.aspecto?` nota-${r.aspecto}`:``),a.hidden=!0,a.setAttribute(`aria-label`,`La lista secreta`),a.innerHTML=`<span>lista secreta</span>${np}`,(t??n).appendChild(a),this.pinta(`teclado`)}aparece(){this.aparecida=!0,this.nota.hidden=!1}abre(e){this.boton.textContent=e?`Volver a la lista`:`Seguir jugando`,this.abierto=!0,this.capa.classList.add(`abierta`),requestAnimationFrame(()=>this.ajusta()),this.menu.pon([this.boton],0),this.pinta(this.con)}ajusta(){let e=this.capa.querySelector(`.secreta-papel`),t=e.querySelector(`h1`);if(e.style.removeProperty(`--encoge`),!this.abierto)return;let n=e=>{let t=document.createRange();return t.selectNodeContents(e),t.getBoundingClientRect().width},r=()=>t.clientWidth,i=[t,...this.ol.querySelectorAll(`li`)],a=1;for(let o=0;o<12&&!(Math.max(n(t)-r(),...i.slice(1).map(e=>e.scrollWidth-e.clientWidth))<=0);o++)a*=.95,e.style.setProperty(`--encoge`,String(a))}cierra(){this.abierto=!1,this.capa.classList.remove(`abierta`),this.nuevas.clear()}ponHechas(e){for(let t of e)this.hechas.add(t);this.pintaLista()}tacha(e){let t=this.papel.lista.find(t=>t.id===e);t&&(this.hechas.add(e),this.nuevas.add(e),this.aviso.classList.remove(`fuera`),this.aviso.offsetWidth,this.aviso.style.setProperty(`--lapiz`,tp[t.n-1]),this.aviso.innerHTML=`<span class="t">${t.texto}</span><span class="cuenta">${this.hechas.size} de ${this.papel.lista.length}</span>`,this.aviso.classList.add(`fuera`),this.tAviso=3.6,this.pintaLista())}get cuantas(){return this.hechas.size}pintaLista(){this.ol.innerHTML=this.papel.lista.map(e=>`<li class="${this.hechas.has(e.id)?`hecha`:``} ${this.nuevas.has(e.id)?`nueva`:``}" style="--lapiz:${tp[e.n-1]}"><span class="t">${e.texto}</span></li>`).join(``)}pinta(e){this.con=e,this.pintaLista(),this.ayuda.innerHTML=sf(e,this.boton.textContent===`Volver a la lista`?`volver`:null),this.capa.classList.toggle(`con-dedo`,e===`dedo`)}paso(e){this.abierto&&(e.vuelve||e.start?this.acciones.cierra():this.menu.paso(e))}pasoAviso(e){this.tAviso>0&&(this.tAviso-=e)<=0&&this.aviso.classList.remove(`fuera`)}},ip=[`Terrible`,`Un juego de la consola de Alejandro`,`Fin`],ap={quieto:2.2,fin:$.titulos-6.5,cadaFoto:4.4},op={titulo:`NORMAS DEL CORRAL`,norma:`No subirse al tejado`,lapiz:`bueno, vale. Pero con cuidado`,firma:`Fdo.: Anselmo`},sp=class{mando;leeFotos;leeHecho;suena;capa;titulos;aviso;barra;rollo;album;elFin;papel;papelPuesto=!1;papelTachado=!1;papelMordido=!1;tachadas=0;datos=null;sube=0;salta=new ep;get saltar(){return this.salta.saltar}avisoHasta=-1/0;avisoVisible=!1;abiertoEn=-1/0;parte=null;textoAhora=``;fotos=0;dibujos=0;constructor(e,t=()=>[],n=document.body,r=()=>null,i=()=>{}){this.mando=e,this.leeFotos=t,this.leeHecho=r,this.suena=i;let a=this.capa=document.createElement(`div`);a.className=`fin-juego`,a.style.cssText=`position:fixed;inset:0;z-index:4;pointer-events:none;display:none`,a.innerHTML=`
      <div class="fin-manana"><div class="papel fin-papel">
        <h1>${op.titulo}</h1><div class="raya"></div>
        <ol><li><span class="n">1.</span><span class="t">${op.norma}</span><span class="lapiz">${op.lapiz}</span></li></ol>
        <div class="firma">${op.firma}</div>
      </div></div>
      <div class="fin-titulos">
        <div class="fin-album"></div>
        <div class="fin-rollo"></div>
        <div class="fin-fin"><div class="papel">${np}<b>Fin</b><i>${ip[1]}</i><div class="lapiz"></div></div></div>
      </div>
      <div class="fin-saltar" style="position:absolute;right:14px;bottom:12px;font:600 13px/1.2 system-ui,sans-serif;color:#f4ead2;text-shadow:0 1px 3px #000;opacity:0;transition:opacity .6s;text-align:right">
        Mantén pulsado para saltar
        <div style="margin-top:4px;height:4px;width:150px;background:#f4ead244;border-radius:2px;margin-left:auto"><div class="fin-barra" style="height:100%;width:0;background:#f4ead2;border-radius:2px"></div></div>
      </div>`,n.appendChild(a),this.titulos=a.querySelector(`.fin-titulos`),this.aviso=a.querySelector(`.fin-saltar`),this.barra=a.querySelector(`.fin-barra`),this.rollo=a.querySelector(`.fin-rollo`),this.album=a.querySelector(`.fin-album`),this.elFin=a.querySelector(`.fin-fin`),this.papel=a.querySelector(`.fin-papel`);let o=e=>e.timeStamp>0?e.timeStamp/1e3:performance.now()/1e3;addEventListener(`keydown`,e=>{this.parte&&!e.repeat&&this.salta.aprietaTecla(e.code,o(e))}),addEventListener(`keyup`,e=>this.salta.sueltaTecla(e.code,o(e),this.botonMando)),addEventListener(`blur`,()=>this.salta.olvida()),addEventListener(`pointerdown`,e=>{this.parte&&this.salta.aprietaDedo(o(e))});for(let e of[`pointerup`,`pointercancel`])addEventListener(e,e=>this.salta.sueltaDedo(o(e),this.botonMando))}abre(e){this.parte=e,this.abiertoEn=performance.now()/1e3,this.capa.style.display=`block`,this.salta.abre(),this.avisoHasta=e===`noche`?performance.now()/1e3+3:-1/0,this.ponAviso(this.avisoHasta>performance.now()/1e3),this.aviso.style.color=e===`noche`?`#f4ead2`:`#3a2f2a`,this.aviso.style.textShadow=e===`noche`?`0 1px 3px #000`:`0 1px 2px #fffbf0`,e!==`noche`&&!this.datos&&fu(()=>Promise.resolve().then(()=>mp).then(e=>{this.datos=e,this.parte===`titulos`&&this.ponTitulos()}),void 0,import.meta.url).catch(()=>{}),e===`titulos`&&(this.papel.classList.remove(`puesto`),this.ponTitulos())}get mantiene(){return this.salta.mantiene(this.botonMando)}get botonMando(){let e=this.mando.crudo();return!!e&&e.buttons.some(e=>e.pressed)}paso(e,t,n=performance.now()/1e3){let r=this.botonMando,i=this.salta.mantiene(r),a=this.salta.paso(n,r);if(this.barra.style.width=`${Math.round(this.saltar.lleva*100)}%`,i&&(this.avisoHasta=Math.max(this.avisoHasta,n+2)),Number.isFinite(this.salta.apretado)&&(this.avisoHasta=Math.max(this.avisoHasta,this.salta.apretado+2)),this.ponAviso(n<this.avisoHasta),this.parte===`manana`&&this.pasoManana(t),this.parte===`titulos`){let e=Math.max(0,Math.min(1,(t-ap.quieto)/(ap.fin-ap.quieto)));this.rollo.style.transform=`translate3d(0,${(this.y0-e*this.sube).toFixed(1)}px,0) rotate(-0.6deg)`;let n=t>=ap.fin;this.elFin.classList.toggle(`se-ve`,n);let r=n?ip[2]:t<ap.quieto+1.5?ip[0]:ip[1];this.textoAhora=r;let i=this.album.children,a=n||!i.length?-1:Math.floor(t/ap.cadaFoto)%i.length;for(let e=0;e<i.length;e++)i[e].classList.toggle(`se-ve`,e===a)}return a}pasoManana(e){!this.papelPuesto&&e>=$.papel&&(this.papelPuesto=!0,this.papel.classList.add(`puesto`)),!this.papelTachado&&e>=$.tacha&&(this.papelTachado=!0,this.papel.querySelector(`li`).classList.add(`rota`,`nueva`),this.suena(`tacha`)),!this.papelMordido&&e>=$.bocado&&(this.papelMordido=!0,this.papel.classList.add(`mordido`),this.suena(`bocado`))}y0=0;ponTitulos(){if(this.titulos.style.opacity=`1`,!this.datos)return;let{LISTAS_TITULOS:e,cuentaTitulos:t,dichoTiempo:n}=this.datos,r=this.leeHecho(),i=t(r),a=e=>{let t=r?.zonas[e.zona],n=Math.min(e.secretas,t?.secreta.length??0);return`<section class="${e.zona===`tejado`?`a-prisa`:``}"><div class="hora">${e.hora}</div><h2>${e.titulo}</h2><ol>${e.normas.map(([e,n],r)=>`<li class="${t?.rotas.includes(e)?`rota`:``}"><span class="n">${r+1}.</span><span class="t">${n}</span></li>`).join(``)}</ol><div class="firma">Fdo.: ${e.firma}</div>${n?`<div class="nene">${np}y ${n} de ${e.secretas} de la lista secreta</div>`:``}</section>`};this.tachadas=i.rotas,this.rollo.innerHTML=`<div class="cabecera"><b>${ip[0].toUpperCase()}</b><i>${ip[1]}</i><div class="raya"></div></div>${e.map(a).join(``)}<div class="cuenta">${i.normas} normas.<br><b>${i.rotas===i.normas?`Todas rotas.`:`${i.rotas} rotas.`}</b></div>`,this.elFin.querySelector(`.lapiz`).textContent=r&&r.tiempo>0?`${i.rotas} normas rotas en ${n(r.tiempo)}`:`${i.rotas} normas rotas`;let o=this.leeFotos();this.fotos=o.length,this.pinta(o,[np]),fu(()=>import(`./cartulina-era-VV8MP3Wv.js`).then(e=>{let t=Object.values(e.default).map(e=>e.svg).filter(e=>!!e);this.pinta(o,[np,...t])}),[],import.meta.url).catch(()=>{}),this.titulos.style.opacity=`1`;let s=innerHeight;this.y0=s*.16,this.sube=this.y0+this.rollo.offsetHeight+s*.06,this.rollo.style.transform=`translate3d(0,${this.y0}px,0) rotate(-0.6deg)`}ponAviso(e){e!==this.avisoVisible&&(this.avisoVisible=e,this.aviso.style.opacity=e?`.75`:`0`)}pinta(e,t){this.dibujos=t.length;let n=[],r=Math.max(e.length,Math.min(t.length,6));for(let i=0;i<r;i++)i<e.length&&n.push(`<div class="fin-foto"><img src="${e[i]}" alt=""></div>`),i<t.length&&n.push(`<div class="fin-dibujo">${t[i]}</div>`);this.album.innerHTML=n.map((e,t)=>`<div style="transform:translate(-50%,-50%) rotate(${t*37%11-5}deg)">${e}</div>`).join(``),this.album.querySelectorAll(`svg`).forEach(e=>{e.setAttribute(`width`,`100%`),e.removeAttribute(`height`)})}},cp=`terrible.fotos`;function lp(e,t){return[...e,t].slice(-6)}function up(e){try{let t=JSON.parse(e.getItem(`terrible.partida`)??`null`);return typeof t?.id==`string`?t.id:``}catch{return``}}function dp(e){if(!e)return[];try{let t=JSON.parse(e.getItem(`terrible.fotos`)??`null`);return!t||!Array.isArray(t.fotos)||t.id!==up(e)?[]:t.fotos.filter(e=>typeof e==`string`).slice(-6)}catch{return[]}}function fp(e,t){if(!e)return[];let n=lp(dp(e),t);try{e.setItem(cp,JSON.stringify({id:up(e),fotos:n}))}catch{}return n}var pp=class{velo;puesto=!1;constructor(e=document.body){let t=this.velo=document.createElement(`div`);t.className=`fundido`,t.style.cssText=`position:fixed;inset:0;background:#eedfbe;opacity:0;pointer-events:none;z-index:40;transition:opacity 0.6s`,e.appendChild(t)}hacia(e){this.puesto=!0,this.velo.style.transition=`opacity ${e}s`,this.velo.style.opacity=`1`}desde(e=.8){this.puesto=!1,this.velo.style.transition=`none`,this.velo.style.opacity=`1`,this.velo.offsetWidth,this.velo.style.transition=`opacity ${e}s`,this.velo.style.opacity=`0`}},mp=Sn({LISTAS_TITULOS:()=>hp,cuentaTitulos:()=>gp,dichoTiempo:()=>_p}),hp=[{zona:`patio`,hora:`Por la mañana`,titulo:`Normas del corral`,firma:`Anselmo`,secretas:3,normas:[[`corral`,`No salir del corral`],[`sombrero`,`No tocar el cubo`],[`silla`,`No dejar las cosas por medio`],[`campana`,`No tocar la campana`],[`ducha`,`No beber del pozo`],[`periodico`,`No molestar cuando se lee`],[`huerto`,`No entrar en el huerto`],[`pacas`,`No subirse a las pacas`]]},{zona:`huerto`,hora:`A mediodía`,titulo:`Normas del huerto`,firma:`La abuela Paca`,secretas:4,normas:[[`riego`,`No abrir el riego`],[`equivocada`,`No cambiar los carteles`],[`mojada`,`No despertar a Canela`],[`botas`,`No tocar las botas`],[`espantapajaros`,`No tocar el espantapájaros`],[`culpa`,`No comerse las lechugas`],[`tomates`,`No tocar la cesta`],[`subir`,`No subirse al espantapájaros`]]},{zona:`casa`,hora:`A la hora de la siesta`,titulo:`Normas de la casa`,firma:`Paca y Anselmo`,secretas:3,normas:[[`despertar`,`No despertar a nadie`],[`butaca`,`No encender la radio`],[`fantasma`,`No tocar la mesa puesta`],[`bronca`,`No tocar el piano`],[`boina`,`No jugar al escondite`],[`chorizo`,`No entrar en la despensa`],[`lavadero`,`La puerta del lavadero, cerrada`],[`altillo`,`No subirse al altillo`]]},{zona:`era`,hora:`Por la tarde`,titulo:`Normas de la fiesta`,firma:`El Nene`,secretas:5,normas:[[`acercarse`,`No acercarse a la mesa`],[`debajo`,`No meterse debajo de la mesa`],[`platos`,`No comer de los platos`],[`visita`,`No asustar a la visita`],[`foto`,`No salir en la foto`],[`tocadiscos`,`No tocar el tocadiscos`],[`encima`,`No subirse a la mesa`],[`higuera`,`No subirse a la higuera`]]},{zona:`tejado`,hora:`De noche`,titulo:`No.`,firma:`Anselmo`,secretas:0,normas:[[`tejado`,`No subirse al tejado`],[`ropa`,`No tocar la ropa tendida`],[`caballete`,`No andar por el caballete`],[`chimenea`,`No balar por la chimenea`],[`antena`,`No tocar la antena`],[`tejas`,`No tirar tejas`],[`ciguena`,`No despertar a la cigüeña`],[`tragaluz`,`No mirar por el tragaluz`]]}];function gp(e){let t=0,n=0,r=0,i=0;for(let a of hp){let o=e?.zonas[a.zona];n+=a.normas.length,i+=a.secretas,t+=a.normas.filter(([e])=>o?.rotas.includes(e)).length,r+=Math.min(a.secretas,o?.secreta.length??0)}return{rotas:t,normas:n,secretas:r,deSecretas:i}}function _p(e){let t=Math.max(1,Math.round(e/60));return t<60?`${t} min`:`${Math.floor(t/60)} h ${t%60} min`}var vp={patio:`#41405f`,huerto:`#3d4463`,casa:`#2f2c48`,era:`#3b3f60`,tejado:`#1b2243`},yp=`terrible.ojo`,bp=`terrible.primera`,xp={cierra:.72,rendija:.07,quieto:.2,remata:.12,abre:.8},Sp=e=>e*e*(3-2*e),Cp=class{el;forma;k=1;va=`quieto`;t=0;cx=innerWidth/2;cy=innerHeight/2;constructor(e,t=document.body){let n=`http://www.w3.org/2000/svg`,r=this.el=document.createElementNS(n,`svg`);r.setAttribute(`class`,`ojo-cabra`),r.style.cssText=`position:fixed;inset:0;width:100%;height:100%;pointer-events:none;z-index:40;display:none`;let i=this.forma=document.createElementNS(n,`path`);i.setAttribute(`fill`,e),i.setAttribute(`fill-rule`,`evenodd`),r.appendChild(i),t.appendChild(r)}cerrado(e){e&&this.forma.setAttribute(`fill`,e),this.k=0,this.va=`quieto`,this.pinta()}cierra(e){e&&this.forma.setAttribute(`fill`,e),this.va!==`cierra`&&this.k!==0&&(this.va=`cierra`,this.t=0)}abre(){this.va!==`abre`&&this.k!==1&&(this.va=`abre`,this.t=0)}get cerradoDelTodo(){return this.k===0&&this.va===`quieto`}get abriendo(){return this.va===`abre`}paso(e,t){if(t&&(this.cx=Math.min(innerWidth*.85,Math.max(innerWidth*.15,t.x)),this.cy=Math.min(innerHeight*.8,Math.max(innerHeight*.2,t.y))),this.va!==`quieto`){if(this.t+=e,this.va===`cierra`){let{cierra:e,rendija:t,quieto:n,remata:r}=xp;this.t<e?this.k=1-(1-t)*(1-(1-this.t/e)**2.2):this.t<e+n?this.k=t:this.t<e+n+r?this.k=t*(1-(this.t-e-n)/r):(this.k=0,this.va=`quieto`)}else{let e=Math.min(1,this.t/xp.abre);this.k=Sp(e)*Sp(e)*.35+Sp(e)*.65,e>=1&&(this.k=1,this.va=`quieto`)}this.pinta()}}pinta(){let e=innerWidth,t=innerHeight;if(this.k>=1){this.el.style.display=`none`;return}this.el.style.display=`block`,this.el.setAttribute(`viewBox`,`0 0 ${e} ${t}`);let n=`M-2 -2H${e+2}V${t+2}H-2Z`;if(this.k<=0){this.forma.setAttribute(`d`,n);return}let r=Math.hypot(e,t)*1.25*this.k,i=r*.4,a=i*.48,o=this.cx-r/2,s=this.cy-i/2,c=i*.08,l=`M${o+a} ${s}Q${this.cx} ${s-c} ${o+r-a} ${s}A${a} ${a} 0 0 1 ${o+r-a} ${s+i}Q${this.cx} ${s+i+c} ${o+a} ${s+i}A${a} ${a} 0 0 1 ${o+a} ${s}Z`;this.forma.setAttribute(`d`,n+l)}};function wp(e,t){let n=hp.find(t=>t.zona===e),r=n?.titulo??``;return{hora:n?.hora??``,nombre:t,lista:/^Normas/.test(r)?r:`Normas ${e===`tejado`?`del tejado`:``}`.trim()}}var Tp=`
.tira-zona { position: fixed; left: max(16px, env(safe-area-inset-left)); top: 14px; z-index: 30; pointer-events: none;
  background: #fbf6ea; color: #3a2f2a; padding: 7px 16px 9px; box-shadow: 0 3px 10px #0003; transform-origin: 0 0;
  font-family: var(--maquina, "Courier New", monospace); transform: translateY(-140%) rotate(-2deg);
  transition: transform .45s cubic-bezier(.3,1.4,.5,1), opacity .4s; clip-path: polygon(0 0,100% 0,99% 22%,100% 48%,98.5% 75%,100% 100%,0 100%,1% 60%); }
.tira-zona.ve { transform: translateY(0) rotate(-2deg); }
.tira-zona.fuera { transform: translateY(-140%) rotate(-2deg); opacity: 0; }
.tira-zona small { display: block; font-size: clamp(11px, 1.9vh, 15px); letter-spacing: .18em; text-transform: uppercase; opacity: .7; }
.tira-zona b { display: block; font-weight: normal; font-size: clamp(22px, 4.4vh, 36px); letter-spacing: .06em; line-height: 1.1; }
.hoja-dia { position: fixed; inset: 0; z-index: 41; display: grid; place-items: center; pointer-events: none; }
.hoja-dia .hoja { width: min(86vw, 74vh, 640px); aspect-ratio: 0.8; background: #fbf6ea; color: #3a2f2a; box-shadow: 0 10px 30px #0006;
  display: flex; flex-direction: column; align-items: center; justify-content: center; text-align: center; padding: 4% 6%; box-sizing: border-box;
  font-family: var(--maquina, "Courier New", monospace); transform: translateY(-120vh) rotate(-8deg);
  transition: transform .55s cubic-bezier(.25,1.25,.5,1); transform-origin: 70% 0; }
.hoja-dia.ve .hoja { transform: translateY(0) rotate(-1.5deg); }
.hoja-dia.arranca .hoja { transition: transform .6s cubic-bezier(.5,0,.9,.6), opacity .6s; transform: translate(40vw, -110vh) rotate(28deg); }
.hoja-dia .hora { margin: 0; font-size: clamp(12px, 2.9vh, 22px); letter-spacing: .2em; text-transform: uppercase; opacity: .75; }
.hoja-dia h1 { margin: .2em 0 .25em; font-size: clamp(30px, 9vh, 72px); font-weight: normal; letter-spacing: .04em; white-space: nowrap; }
.hoja-dia .normas { margin: 0 0 .6em; font-size: clamp(13px, 3.1vh, 24px); opacity: .85; }
.hoja-dia svg { width: 88%; height: auto; margin-top: .3em; }
.hoja-dia .llama { margin: .9em 0 0; font-family: system-ui, sans-serif; font-size: clamp(13px, 2.8vh, 20px); opacity: .7; animation: hoja-late 1.8s ease-in-out infinite; }
@keyframes hoja-late { 0%,100% { opacity: .45 } 50% { opacity: .9 } }
`,Ep=!1;function Dp(){if(Ep)return;Ep=!0;let e=document.createElement(`style`);e.textContent=Tp,document.head.appendChild(e)}var Op=class{el;constructor(e,t,n=document.body){Dp();let r=wp(e,t),i=this.el=document.createElement(`div`);i.className=`tira-zona`,i.innerHTML=`<small>${r.hora}</small><b>${r.nombre}</b>`,n.appendChild(i)}ensena(e=3.2){requestAnimationFrame(()=>requestAnimationFrame(()=>this.el.classList.add(`ve`))),setTimeout(()=>{this.el.classList.add(`fuera`),setTimeout(()=>this.el.remove(),600)},e*1e3)}},kp=`<path d="M40 70 L44 52 Q60 46 80 50 L86 44 L92 38 M92 38 L98 42 L94 48 L86 50 M92 38 L90 30 M95 39 L99 31 M80 50 L82 70 M70 51 L72 70 M50 52 L48 70 M58 51 L58 70 M44 52 L36 46"/>`,Ap={patio:`<path d="M120 70 V40 M150 70 V40 M120 46 H150 M120 58 H150 M128 40 V70 M136 40 V70 M143 40 V70"/>`,huerto:`<path d="M135 72 V28 M120 38 H150 M128 26 h14 l-3 -8 h-8 z M127 38 L124 55 M143 38 L146 55 M110 72 q6 -8 12 0 M150 72 q6 -8 12 0"/>`,casa:`<path d="M118 70 V38 H156 V70 Z M137 38 V70 M118 54 H156 M114 38 L137 26 L160 38"/>`,era:`<path d="M106 50 H170 M112 50 V70 M164 50 V70 M106 30 L114 38 L122 30 L130 38 L138 30 L146 38 L154 30 L162 38 L170 30 M120 46 q4 -6 8 0 M146 46 q4 -6 8 0"/>`,tejado:`<path d="M104 70 L140 44 L176 70 M150 51 V36 H158 V57 M126 26 a8 8 0 1 0 8 -10 a6 6 0 1 1 -8 10"/>`},jp={mando:`Pulsa un botón para entrar`,teclado:`Pulsa una tecla para entrar`,dedo:`Toca para entrar`},Mp=class{el;llama;constructor(e,t,n,r=document.body){Dp();let i=wp(e,t),a=this.el=document.createElement(`div`);a.className=`hoja-dia`,a.innerHTML=`<div class="hoja"><p class="hora">${i.hora}</p><h1>${i.nombre}</h1><p class="normas">${i.lista}: ${n}</p><svg viewBox="30 14 150 64" fill="none" stroke="#4a4038" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round">${kp}${Ap[e]??``}</svg><p class="llama"></p></div>`,this.llama=a.querySelector(`.llama`),r.appendChild(a),requestAnimationFrame(()=>requestAnimationFrame(()=>a.classList.add(`ve`)))}pinta(e){this.llama.textContent=jp[e]}quita(){this.el.classList.add(`arranca`),setTimeout(()=>this.el.remove(),700)}},Np=`guino.vuelta`,Pp=/(?:^#|&)guino=([^&]*)/;function Fp(e){try{let t=new URL(e);return t.protocol===`https:`||t.protocol===`http:`?t.href:null}catch{return null}}function Ip(){if(typeof location>`u`)return null;try{let e=Pp.exec(location.hash);if(e){let t=Fp(decodeURIComponent(e[1])),n=location.hash.replace(Pp,``).replace(/^#&?/,``);if(history.replaceState(history.state,``,location.pathname+location.search+(n?`#`+n:``)),t){let e={url:t,largo:history.length};return sessionStorage.setItem(Np,JSON.stringify(e)),e}}let t=performance.getEntriesByType?.(`navigation`)[0],n=!1;try{n=!!document.referrer&&new URL(document.referrer).origin===location.origin}catch{}if(!e&&t?.type===`navigate`&&!n)return sessionStorage.removeItem(Np),null;let r=JSON.parse(sessionStorage.getItem(Np)||`null`);return r&&typeof r.url==`string`&&Fp(r.url)&&typeof r.largo==`number`?r:null}catch{return null}}var Lp=Ip(),Rp=()=>Lp!==null;function zp(){try{return window.parent!==window&&window.parent.location.origin===location.origin?window.parent:null}catch{return null}}function Bp(){if(!Lp)return;let e=zp();if(e)e.postMessage({guino:`vuelve`},location.origin);else if(history.length===Lp.largo){history.back();let e=setTimeout(()=>location.replace(Lp.url),1500);addEventListener(`pagehide`,()=>clearTimeout(e),{once:!0})}else location.replace(Lp.url)}var Vp=class{sonido;ayuda;menu;base;pistas;guino;constructor(e,t){let n=e.pie;n.innerHTML=`
      <div class="fila">
        <button class="opcion" data-que="seguir">Seguir</button>
        <button class="opcion" data-que="pistas">Pistas</button>
        <button class="opcion" data-que="sonido">Sonido: sí</button>
        <button class="opcion" data-que="salir">Salir a la portada</button>
        <button class="opcion" data-que="guino" hidden>Volver a Guiño</button>
      </div>
      <div class="ayuda-menu"></div>
      <p class="pausa-aviso" hidden></p>`;let r=e=>n.querySelector(`[data-que="${e}"]`);this.sonido=r(`sonido`),this.ayuda=n.querySelector(`.ayuda-menu`),this.pistas=r(`pistas`),this.guino=r(`guino`),this.guino.hidden=!Rp(),this.base=[r(`seguir`),this.pistas,this.sonido,r(`salir`),this.guino],this.menu=new of([...this.base]);let i={seguir:t.seguir,pistas:t.pistas,sonido:t.sonido,salir:t.salir,guino:t.guino};for(let[e,t]of Object.entries(i))r(e).addEventListener(`click`,e=>{e.stopPropagation(),t()});n.addEventListener(`click`,e=>e.stopPropagation())}abre(){this.menu.pon(this.menu.botones,0)}ponPistas(e){this.pistas.hidden=!e,this.menu.pon(this.menu.botones,this.menu.foco)}extra(e){this.menu.pon(e?[...this.base,e]:[...this.base],this.menu.foco)}ponAviso(e){let t=this.ayuda.parentElement.querySelector(`.pausa-aviso`);t.textContent=e??``,t.hidden=!e}ponSonido(e){this.sonido.textContent=`Sonido: ${e?`sí`:`no`}`}pinta(e){this.ayuda.innerHTML=sf(e,`seguir`),this.ayuda.parentElement.classList.toggle(`con-dedo`,e===`dedo`)}get enGuino(){return!this.guino.hidden&&this.menu.botones[this.menu.foco]===this.guino}paso(e){this.enGuino&&!e.mueve&&(e.acepta||e.cara)?this.guino.click():this.menu.paso(e)}};function Hp(e,t){if(t.extra?.length)return Wp(e,t,t.extra);if(e>=8)return null;let n=t.centro;return e<2.6?{x:n.x,y:n.y,z:n.z,dist:t.lejos-e/2.6*6,ritmo:1.2}:e<4.6?{x:t.gente.x,y:t.gente.y??1.1,z:t.gente.z,dist:t.cerca*.75,ritmo:1.6}:e<6.4?{x:t.cancela.x,y:t.cancela.y??.8,z:t.cancela.z,dist:t.cerca*.6,ritmo:1.8}:{x:t.terrible.x,y:t.terrible.y+.5,z:t.terrible.z,dist:t.cerca,ritmo:2.2}}function Up(e){return 8+1.6*(e.extra?.length??0)}function Wp(e,t,n){if(e>=Up(t))return null;let r=t.centro;if(e<2.6)return{x:r.x,y:r.y,z:r.z,dist:t.lejos-e/2.6*6,ritmo:1.2};if(e<4.4)return{x:t.gente.x,y:t.gente.y??1.1,z:t.gente.z,dist:t.cerca*.75,ritmo:1.6};let i=Math.floor((e-4.4)/1.6);return i<n.length?{x:n[i].x,y:n[i].y===void 0?.4:n[i].y+.5,z:n[i].z,dist:t.cerca*.6,ritmo:1.8}:e-4.4-1.6*n.length<1.8?{x:t.cancela.x,y:t.cancela.y??.8,z:t.cancela.z,dist:t.cerca*.6,ritmo:1.8}:{x:t.terrible.x,y:t.terrible.y+.5,z:t.terrible.z,dist:t.cerca,ritmo:2.2}}function Gp(e,t){let n=Za(e),r=t.cancela,i=t.terrible,a=t.centro;return n?n===`clava`?{x:r.x,y:1,z:r.z+.5,dist:t.cerca*.45,ritmo:1.2}:n===`senala`?{x:(r.x+i.x)/2,y:.95,z:(r.z+i.z)/2+.5,dist:t.cerca*.52,ritmo:2.4}:n===`seVa`?{x:(r.x+i.x)/2,y:.7,z:(r.z+i.z)/2,dist:t.cerca*.42,ritmo:1.6}:n===`sitio`?{x:a.x,y:a.y,z:a.z,dist:t.lejos-6,ritmo:1.5}:{x:i.x,y:i.y+.5,z:i.z,dist:t.cerca,ritmo:2.2}:null}function Kp(e,t,n,r=.75,i=.9){let a=Math.hypot(t.x-e.x,t.z-e.z);return{x:e.x+(t.x-e.x)*r,y:.75+(e.y+(Math.max(e.y,t.y)-e.y)*r)*.8,z:e.z+(t.z-e.z)*r,dist:n*(i+.06*Math.min(4,a))}}function qp(e,t,n){let r=Kp(e,t,n,.35,1.15);return{...r,y:r.y-.6}}function Jp(e){return{x:e.centro.x,y:e.centro.y,z:e.centro.z,dist:e.lejos,ritmo:2}}var Yp=36/85;function Xp(e){let t=e.lejos*.6,n=Yp*t,r=e.terrible.x<=e.centro.x?1:-1;return{x:e.terrible.x+r*.3*n,y:.6+e.terrible.y*.7,z:e.terrible.z+(e.centro.z-e.terrible.z)*.3+.6,dist:t,ritmo:2}}var Zp={espera:1.2,cabra:2.6,papel:1.1},Qp=Zp.espera+Zp.cabra+Zp.papel;function $p(e){return e>=Zp.espera+.35&&e<Zp.espera+Zp.cabra+.4}function em(e,t){if(e<Zp.espera)return null;let n=t.terrible;return e<Zp.espera+Zp.cabra?{x:n.x,y:.5+n.y*.7,z:n.z,dist:t.cerca*.6,ritmo:3}:tm(t)}function tm(e){return{...Xp(e),ritmo:1.8}}var nm=e=>e.replace(/^El /,`al `).replace(/^La /,`a la `),rm=class{acciones;abierta=!1;capa;seguir;empezar;sonido;si;no;principal;pregunta;ayuda;menu;hay=!1;zonas=[];con=`teclado`;confirmando=!1;constructor(e,t=document.body){this.acciones=e;let n=this.capa=document.createElement(`div`);n.className=`portada`,n.innerHTML=`
      <div class="papel portada-papel">
        <svg class="portada-gallo" hidden viewBox="0 0 60 70" fill="none" stroke="#3a2f2a" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-label="El gallo de la veleta"><path d="M30 68 V34 M14 50 H46 M14 50 l5 -4 M14 50 l5 4 M46 50 l-5 -4 M46 50 l-5 4 M22 34 H40 M24 34 q-8 -6 -6 -16 q6 4 8 2 q0 -8 8 -10 l-2 5 l5 -1 l-3 5 q6 2 6 9 q0 5 -6 6"/><circle cx="32" cy="17" r="1" fill="#3a2f2a"/></svg>
        <h1 class="titulo">TERRIBLE</h1>
        <div class="raya"></div>
        <p class="portada-resumen" hidden></p>
        <div class="portada-botones">
          <button class="opcion" data-que="seguir">Seguir <small></small></button>
          <button class="opcion" data-que="empezar">Empezar</button>
          <button class="opcion" data-que="sonido">Sonido: sí</button>
        </div>
        <div class="portada-pregunta" hidden>
          <p>¿Empezar de nuevo?<br><small>Se borra la partida guardada.</small></p>
          <div class="fila">
            <button class="opcion" data-que="si">Sí, borrar</button>
            <button class="opcion" data-que="no">No</button>
          </div>
        </div>
        <div class="ayuda-menu"></div>
        <p class="portada-aviso" hidden></p>
      </div>`,t.appendChild(n);let r=e=>n.querySelector(`[data-que="${e}"]`);this.seguir=r(`seguir`),this.empezar=r(`empezar`),this.sonido=r(`sonido`),this.si=r(`si`),this.no=r(`no`),this.principal=n.querySelector(`.portada-botones`),this.pregunta=n.querySelector(`.portada-pregunta`),this.ayuda=n.querySelector(`.ayuda-menu`),this.menu=new of([this.seguir,this.empezar,this.sonido]),this.seguir.addEventListener(`click`,()=>e.seguir()),this.empezar.addEventListener(`click`,()=>this.hay?this.pregunta_(!0):e.empezar()),this.sonido.addEventListener(`click`,()=>e.sonido()),this.si.addEventListener(`click`,()=>{this.pregunta_(!1),e.empezar()}),this.no.addEventListener(`click`,()=>this.pregunta_(!1))}abre(e,t,n,r=null,i=[],a=null){this.ponZonas(i);let o=this.capa.querySelector(`.portada-resumen`);o.textContent=a??``,o.hidden=!a,this.capa.querySelector(`.portada-gallo`).toggleAttribute(`hidden`,!a);let s=this.capa.querySelector(`.portada-aviso`);s.textContent=r??``,s.hidden=!r,this.hay=e!==null,this.seguir.hidden=!this.hay,this.seguir.querySelector(`small`).textContent=this.hay?`${e} de ${t}`:``,this.empezar.textContent=this.hay?`Empezar de nuevo`:`Empezar`,this.ponSonido(n),this.pregunta_(!1),this.abierta=!0,this.capa.classList.add(`abierta`),document.body.classList.add(`en-portada`)}ponZonas(e){for(let e of this.zonas)e.remove();this.zonas=e.map(e=>{let t=document.createElement(`button`);return t.className=`opcion`,t.dataset.que=`zona-${e.id}`,t.innerHTML=`Ir ${nm(e.nombre)} <small>${e.cuenta} de ${e.total}${e.secreta?` · secreta ${e.secreta.cuenta} de ${e.secreta.total}`:``}</small>`,t.addEventListener(`click`,()=>this.acciones.zona?.(e.id)),t}),this.seguir.after(...this.zonas),this.capa.classList.toggle(`con-zonas`,this.zonas.length>0)}cierra(){this.abierta=!1,this.capa.classList.remove(`abierta`),document.body.classList.remove(`en-portada`)}ponSonido(e){this.sonido.textContent=`Sonido: ${e?`sí`:`no`}`}pregunta_(e){this.confirmando=e,this.principal.hidden=e,this.pregunta.hidden=!e,e?this.menu.pon([this.si,this.no],1):this.menu.pon([this.seguir,...this.zonas,this.empezar,this.sonido],0),this.pinta(this.con)}pinta(e){this.con=e,this.capa.classList.toggle(`con-dedo`,e===`dedo`),this.ayuda.innerHTML=sf(e,this.confirmando?`no`:null)}paso(e){this.abierta&&(this.confirmando&&e.vuelve?this.pregunta_(!1):this.menu.paso(e.start?{...e,acepta:!0}:e))}},im=e=>e.replace(/&/g,`&amp;`).replace(/</g,`&lt;`),am=class{f;abierta=!1;capa;hoja;tarjeta;pagina=``;con=`mando`;tTarjeta=0;constructor(e,t=document.body){this.f=e,this.capa=document.createElement(`div`),this.capa.className=`nota-nene`,this.capa.innerHTML=`<div class="nota-fondo"><div class="nota-hoja"></div></div><div class="nota-tarjeta"></div>`,t.appendChild(this.capa),this.hoja=this.capa.querySelector(`.nota-hoja`),this.tarjeta=this.capa.querySelector(`.nota-tarjeta`),this.capa.querySelector(`.nota-fondo`).addEventListener(`click`,e=>{e.stopPropagation(),this.cierra()}),this.hoja.addEventListener(`click`,e=>{e.stopPropagation();let t=e.target.closest(`[data-que]`)?.dataset.que;t===`pide`?this.pide():t===`antes`?this.pasa(-1):t===`despues`?this.pasa(1):t===`vale`&&this.cierra()})}get hay(){return this.f.pendientes().length>0}abre(e,t,n=!1){let r=this.f.pendientes();return r.length?(this.con=t,this.pagina=(r.find(t=>t.id===e)??r.find(e=>e.id===this.pagina)??r[0]).id,n&&e===this.pagina&&!this.f.dichas(e).length&&this.f.pide(e),this.abierta=!0,this.calla(),this.capa.classList.add(`abierta`),this.pinta(t),!0):!1}cierra(){this.abierta=!1,this.capa.classList.remove(`abierta`)}pide(){this.f.pide(this.pagina)&&(this.pinta(this.con),this.hoja.classList.remove(`nuevo`),this.hoja.offsetWidth,this.hoja.classList.add(`nuevo`))}pasa(e){let t=this.f.pendientes();if(t.length<2)return;let n=Math.max(0,t.findIndex(e=>e.id===this.pagina));this.pagina=t[(n+e+t.length)%t.length].id,this.hoja.classList.remove(`nuevo`),this.pinta(this.con)}pinta(e){if(this.con=e,!this.abierta)return;let t=this.f.pendientes(),n=t.find(e=>e.id===this.pagina);if(!n){t.length?(this.pagina=t[0].id,this.pinta(e)):this.cierra();return}let r=this.f.dichas(n.id),i=this.f.quedan(n.id),a=i?`<button class="opcion foco" data-que="pide">${r.length?`¿y cómo?`:`¿una pista?`}</button>`:``,o=e===`dedo`?``:e===`mando`?`<span><span class="boton">✥</span>otra norma</span>${i?`<span><span class="boton">A</span>preguntar</span>`:``}<span><span class="boton">B</span>volver</span>`:`<span><span class="boton">←</span><span class="boton">→</span>otra norma</span>${i?`<span><span class="boton">Intro</span>preguntar</span>`:``}<span><span class="boton">Esc</span>volver</span>`;this.hoja.innerHTML=`
      <div class="nota-norma"><span class="n">${n.n}.</span> ${im(n.texto)}</div>
      ${n.lapiz?`<div class="nota-lapiz">${im(n.lapiz)}</div>`:``}
      <div class="nota-dichas">${r.length?r.map((e,t)=>`<p class="${t===r.length-1?`ultima`:``}">${im(e)}</p>`).join(``):`<p class="nada">el Nene sabe algo de esta…</p>`}</div>
      <div class="nota-pie">
        ${t.length>1?`<button class="nota-flecha" data-que="antes" aria-label="La norma de antes">‹</button>`:``}
        ${a}
        <button class="opcion${i?``:` foco`}" data-que="vale">vale</button>
        ${t.length>1?`<button class="nota-flecha" data-que="despues" aria-label="La norma siguiente">›</button>`:``}
      </div>
      <div class="ayuda-menu">${o||sf(e)}</div>`,this.hoja.classList.toggle(`con-dedo`,e===`dedo`)}paso(e){this.abierta&&(e.vuelve?this.cierra():e.mueve?this.pasa(e.mueve):e.acepta&&(this.f.quedan(this.pagina)?this.pide():this.cierra()))}ensena(e,t,n=9){this.abierta||(this.tarjeta.innerHTML=`<div class="nota-norma">${e.n?`<span class="n">${e.n}.</span> `:``}${im(e.texto)}</div><p>${im(t)}</p>`,this.tarjeta.classList.remove(`fuera`),this.tarjeta.offsetWidth,this.tarjeta.classList.add(`fuera`),this.tTarjeta=n)}get ensenando(){return this.tTarjeta>0}calla(){this.tTarjeta=0,this.tarjeta.classList.remove(`fuera`)}tiempo(e){this.tTarjeta>0&&(this.tTarjeta-=e)<=0&&this.tarjeta.classList.remove(`fuera`)}},om=[`escalera_manana`,`papel_manana`],sm=2.4,cm={tras:2.3,haciaPapel:.8,lejos:1.6,ritmo:1.6},lm={pieza:`lista`,en:`cancela`};function um(e){e.getObjectByName(lm.en)?.traverse(e=>{e.name===lm.pieza&&(e.visible=!1)})}async function dm(e,t=`./modelos/`){let n=(await new Io().loadAsync(`${t}final-cosas.glb`)).scene,r=new Ot,i=new Ot,a=new q(NaN,0,0),o=new q(NaN,0,0);n.updateMatrixWorld(!0);for(let e of om){let t=n.getObjectByName(e);t&&(i.setFromObject(t),r.union(i),e===`papel_manana`?i.getCenter(a):i.getCenter(o))}for(let e of[...n.children])om.includes(e.name)||n.remove(e);if(e.viste(n),e.escena.add(n),n.getObjectByName(`papel_manana`)&&um(e.escena),r.isEmpty())return null;let s=r.getCenter(new q),c=r.getSize(new q),l=Math.hypot(c.x,c.z),u={x:s.x,y:Math.min(s.y,1.2),z:s.z,dist:Math.max(14,l*sm)};if(!Number.isNaN(a.x)&&!Number.isNaN(o.x)){let e=cm.haciaPapel;u.cerca={x:o.x+(a.x-o.x)*e,y:u.y,z:o.z+(a.z-o.z)*e,dist:Math.max(11,l*cm.lejos)}}return u}var fm=`terrible.completa`,pm=`terrible.cambio`,mm=3.4,hm={dura:1.5,espera:.3,anda:.85},gm={anda:.35,entra:.42,funde:xp.cierra+xp.quieto+xp.remata,tope:2.2,arrima:.8},_m=.4;function vm(e){if(e.tiempo===void 0||e.pilladas===void 0)return``;let t=Math.max(1,Math.round(e.tiempo/60)),n=e.pilladas;return`${t} ${t===1?`minuto`:`minutos`} · ${n===0?`no te pillaron ni una vez`:n===1?`te pillaron una vez`:`te pillaron ${n} veces`}`}function ym(e){try{let t=sessionStorage.getItem(e);return t!==null&&sessionStorage.removeItem(e),t}catch{return null}}var bm=class{o;momento=`juego`;partida;t=0;portada;pausa;final;secreta;nota;rematando=`zona`;lector;hayGuardada;listaAntes=!1;esperaSuelta=!1;algo=!1;padAntes=!0;con=`teclado`;sinEscribir=!1;fundido;destino=``;hacia=null;planoCruce=null;ensenaSalida=0;entrando=!1;entraEn={x:0,y:0,z:0};fundeCruce=-1;pendiente=``;primerToque=!1;recuperaAlTocar=!1;cartel=null;ojo;abreOjo=!1;tira=null;soloEntra=!1;arranque=!1;conocidas;secretasId;finJuego;parteFin=`noche`;planoManana=null;yendo=!1;balaManana=-1;fundeNoche=-1;constructor(e){this.o=e,this.lector=new af(e.mando),this.conocidas=e.zona.normas.map(e=>e.id),this.secretasId=e.zona.secretas.map(e=>e.id),this.fundido=new pp,this.ojo=new Cp(vp[e.zona.id]??vp.era),this.finJuego=new sp(e.mando,()=>dp(Zu()),document.body,()=>this.partida,e=>{let t=this.o.mundo.t;e===`tacha`?this.o.sonido.avisos([{tipo:`tiza`,t,datos:{}}]):(this.o.sonido.avisos([{tipo:`bocado-periodico`,t,datos:{n:2}}]),this.balaManana=.55)});let t=e.cargada===void 0?e.guardado.carga():e.cargada;this.hayGuardada=t!==null,this.partida=t??Wu();let n=e.guardado.leeSonido();n!==null&&(this.partida.sonido=n),e.sonido.silencio(!this.partida.sonido),this.portada=new rm({seguir:()=>{this.recuperaCompleta(),this.seguir()},empezar:()=>{this.recuperaCompleta(),this.empezar()},sonido:()=>this.cambiaSonido(),zona:e=>this.vaAZona(e)});let r=e.mundo.nene??e.mundo.sueltas??null,i=t=>e.zona.lista?.soloRotas&&t.tapada||t.texto;this.nota=new am({pendientes:()=>r?e.zona.normas.filter(t=>t.lista&&t.pista&&!e.mundo.normas.rota(t.id)).map(e=>({id:e.id,n:e.n,texto:i(e),lapiz:e.lapiz})):[],dichas:e=>r?.dichas(e)??[],quedan:e=>r?.quedan(e)??!1,pide:t=>{let n=r?.pide(t)??!1;return n&&e.lista.pinta(this.con),n}}),e.lista.dichas=e=>r?.dichas(e)??[],e.lista.alTocarNorma=t=>{this.momento===`juego`&&e.lista.abierta&&this.nota.abre(t,this.con,!0)},this.pausa=new Vp(e.lista,{seguir:()=>e.lista.cambia(!1),pistas:()=>this.nota.abre(null,this.con),sonido:()=>this.cambiaSonido(),salir:()=>this.salir(),guino:()=>this.aGuino()}),this.final=new cf(()=>this.vuelveAlJuego()),this.secreta=new rp({cierra:()=>this.cierraSecreta()},e.lista.pie.closest(`.lista-fondo`),void 0,{lista:e.zona.secretas,titulo:e.zona.tituloSecreta,aspecto:e.zona.aspectoSecreta}),this.secreta.nota.addEventListener(`click`,e=>{e.stopPropagation(),this.secreta.abre(!0)}),this.pausa.ponSonido(this.partida.sonido),this.pausa.ponAviso(e.guardado.seGuarda?null:Au),addEventListener(`keydown`,e=>{e.repeat||this.toque()},!0),addEventListener(`pointerdown`,e=>{e.target?.closest?.(`.gira`)||this.toque()},!0),addEventListener(`visibilitychange`,()=>{document.hidden&&this.momento!==`portada`&&this.guarda()}),addEventListener(`pagehide`,()=>{this.momento!==`portada`&&this.guarda()});let a=ym(pm);if(a===`manana`&&this.hayGuardada)this.fundido.desde(),this.empiezaFin(`manana`);else if(a&&this.hayGuardada){let t=ym(bp)===`1`;ym(yp),this.ojo.cerrado(),this.recuperaAlTocar=!0;let n=a===`llegada`&&e.llegada;this.primerToque=n&&t,this.entrando=n&&!t&&!!e.zona.llega,this.soloEntra=n&&!t,this.primerToque?(this.cartel=new Mp(e.zona.id,e.zona.nombre,e.zona.normas.length),this.cartel.pinta(this.con)):(this.abreOjo=!0,this.tira=new Op(e.zona.id,e.zona.nombre)),this.seguir(n),this.cartel&&this.momento!==`llegada`&&(this.quitaCartel(),this.abreOjo=!0)}else e.portada?this.cambia(`portada`):this.hayGuardada?this.seguir():this.empezar()}quitaCartel(){this.cartel&&this.ojo.abre(),this.cartel?.quita(),this.cartel=null,this.primerToque=!1,this.t=0}toque(){this.recuperaAlTocar&&(this.recuperaAlTocar=!1,this.recuperaCompleta()),this.cartel?this.quitaCartel():this.primerToque?this.primerToque=!1:this.algo=!0}get miZona(){return this.partida.zonas[this.o.zona.id]??=Gu()}otrasZonas(){return this.hayGuardada?tf(this.partida,this.o.zona.id,!!this.o.libre):[]}get pasada(){return $d(this.o.zona,this.o.mundo.normas.cuantas)}get todas(){return this.o.mundo.normas.cuantas>=this.o.mundo.normas.posibles}abrePuerta(){this.o.mundo.salidaAbierta=Yd(this.o.zona,this.partida,!!this.o.libre);let e=this.o.mundo.salidaAbierta?this.sitiosSalida():null;this.o.escena.salidaEn=e?{x:e.de.x,z:e.de.z}:null}otraZona(e,t){this.destino||(t&&typeof t.x==`number`&&typeof t.z==`number`&&(this.hacia={x:t.x,y:t.y??0,z:t.z}),this.momento===`juego`?(this.destino=e,this.o.sonido.despideMusica?.(),this.planoCruce=null,this.fundeCruce=-1,this.nota.calla(),this.o.lista.cambia(!1),this.cambia(`cruce`)):this.pendiente=e)}empiezaFin(e=`noche`){this.momento!==`fin`&&(this.o.lista.cambia(!1),this.nota.calla(),this.parteFin=e,this.cambia(`fin`),this.finJuego.abre(e))}finNoche(){this.momento!==`fin`||this.parteFin!==`noche`||this.fundeNoche>=0||this.yendo||(this.fundido.hacia($.funde),this.fundeNoche=$.funde)}acabaJuego(e){if(!this.yendo){if(this.yendo=!0,!this.sinEscribir){this.guarda();let e=this.partida;e.fin=!0,e.zona=`patio`,e.zonaDesde=Date.now(),e.zonas.patio??=Gu(),this.hayGuardada=!0,this.o.guardado.guarda(e),this.sinEscribir=!0}try{e===`manana`&&sessionStorage.setItem(pm,`manana`)}catch{}this.recarga()}}vaAZona(e){this.cambiaDeZona(e,`sigue`)}cambiaDeZona(e,t){let n=this.partida,r=!n.zonas[e]&&e!==`patio`;this.guarda(),n.zona=e,n.zonaDesde=Date.now(),n.zonas[e]??=Gu(),this.hayGuardada=!0,this.o.guardado.guarda(n);try{document.fullscreenElement&&sessionStorage.setItem(fm,`1`)}catch{}this.sinEscribir=!0;try{sessionStorage.setItem(pm,t),sessionStorage.setItem(yp,vp[e]??vp.era),r&&t===`llegada`?sessionStorage.setItem(bp,`1`):sessionStorage.removeItem(bp)}catch{}this.recarga()}get sitios(){let e=this.o.mundo,t=this.o.escena.camara,n=e.referencias();return{centro:t.centro,lejos:v.distanciaLejos,cerca:v.distancia,cancela:n.puerta,gente:n.gente,extra:n.extra,terrible:{x:e.cabra.x,y:e.cabra.y,z:e.cabra.z}}}diceSalida(e){let t=this.o.zona.salida,n=this.o.mundo;t?.dice&&n.salidaAbierta&&(e&&this.sitiosSalida()&&(this.ensenaSalida=mm,this.algo=!1),this.nota.ensena({id:`salida`,n:0,texto:`¿Y ahora?`},t.dice,e?15.4:8))}sitiosSalida(){let e=this.o.zona.salida,t=this.o.mundo.sitio.puntos,n=e?t[e.por]:void 0,r=e?.desde?t[e.desde]:void 0;if(!n)return null;let i={x:n.x,y:n.alto??0,z:n.z};return{de:r?{x:r.x,y:r.alto??0,z:r.z}:i,a:i}}cambia(e){let t=this.momento;this.momento=e,this.t=0,this.esperaSuelta=!0,document.body.classList.toggle(`fuera-de-juego`,e!==`juego`);let n=this.o.escena.camara;if(e===`portada`){let e=this.otrasZonas(),t=this.hayGuardada?ef(this.partida,Kd(this.o.zona.id)).cuenta:0;this.portada.abre(this.hayGuardada&&(t>0||e.length>0)?t:null,this.o.zona.normas.length,this.partida.sonido,this.o.guardado.avisos().join(`
`)||null,e,this.hayGuardada?rf(this.partida):null),n.plano={...Xp(this.sitios),corte:!0}}else this.portada.cierra();if(e===`llegada`){this.algo=!1,this.padAntes=!0;let e=this.sitios.terrible;this.entraEn={x:e.x,y:e.y,z:e.z};let t=this.o.zona.llega;this.arranque&&this.o.mundo.empiezaArranque?.(),this.entrando&&t&&t!==`anda`&&this.o.mundo.llegaBrincando?.(t.atras,t.alto,hm.espera),n.plano=this.entrando?{x:e.x,y:.55+e.y*.95,z:e.z,dist:this.sitios.cerca*.85,corte:!0}:{...this.arranque?Gp(0,this.sitios):Hp(0,this.sitios),corte:!0}}if(t===`llegada`&&this.arranque&&(this.arranque=!1,this.o.mundo.acabaArranque?.(),e===`juego`&&this.nota.ensena({id:`arranque`,n:0,texto:Xa.titulo},Xa.dice,11)),e===`juego`&&(n.plano=null,this.abrePuerta(),t!==`juego`&&t!==`cruce`&&this.diceSalida(t===`final`||t===`secreta`||t===`remate`),this.pendiente)){let e=this.pendiente;this.pendiente=``,this.otraZona(e)}}seguir(e=!1){let t=this.partida,n=this.o.mundo;t.zona!==this.o.zona.id&&(t.zona=this.o.zona.id,t.zonaDesde=Date.now());for(let e of this.miZona.rotas??[])this.conocidas.includes(e)&&n.rompeDeFuera(e);this.o.escena.ponPasamontanas(t.pasamontanas),this.o.lista.pinta(this.con);let r=this.miZona;this.ponSecretas(r?.secreta??[]),r?.secretaVista&&(n.abreSecreta(),this.muestraNota());let i=this.pasada;i&&r&&!r.acabada&&!this.o.zona.sinRemate?(this.rematando=`zona`,this.cambia(`remate`)):i&&r&&!r.secretaVista&&!this.o.zona.sinSecreta?this.apareceSecreta():r?.secretaVista&&n.secretas.todas&&!r.delTodo&&this.todas?(this.rematando=`todo`,this.cambia(`remate`)):this.cambia(e?`llegada`:`juego`)}ponSecretas(e){let t=this.o.mundo,n=e.filter(e=>this.secretasId.includes(e)&&!t.secretas.hecha(e));for(let e of n)t.secretas.hechas.set(e,t.t);return this.secreta.ponHechas(n),n.length>0}muestraNota(){this.secreta.aparece(),this.pausa.extra(this.secreta.nota)}apareceSecreta(){let e=this.miZona;this.o.mundo.abreSecreta(),e.secretaVista=!0,this.muestraNota(),this.cambia(`secreta`),this.guarda(),this.secreta.abre(!1)}cierraSecreta(){this.secreta.cierra(),this.momento===`secreta`&&this.cambia(`juego`)}secretaTachada(e){this.momento!==`portada`&&(this.secreta.tacha(e),this.guarda())}secretasTodas(){if(this.momento===`portada`)return;this.guarda();let e=this.miZona;e&&!e.delTodo&&this.todas&&this.momento===`juego`&&(this.rematando=`todo`,this.cambia(`remate`))}recuperaCompleta(){try{sessionStorage.getItem(fm)&&(sessionStorage.removeItem(fm),this.o.completa?.())}catch{}}empezar(){this.o.guardado.borra(),this.partida=Wu(this.partida.sonido),this.hayGuardada=!0,this.o.zona.id!==this.partida.zona&&!this.o.forzada?this.cambiaDeZona(this.partida.zona,`llegada`):(this.partida.zona!==this.o.zona.id&&(this.partida.zona=this.o.zona.id,this.partida.zonaDesde=Date.now()),this.partida.zonas[this.o.zona.id]??=Gu(),this.guarda(),this.arranque=this.o.llegada&&this.o.zona.id===`patio`&&!!this.o.mundo.empiezaArranque,this.cambia(this.o.llegada?`llegada`:`juego`))}cambiaSonido(){let e=this.partida;e.sonido=!e.sonido,this.o.sonido.silencio(!e.sonido),this.portada.ponSonido(e.sonido),this.pausa.ponSonido(e.sonido),this.o.guardado.guardaSonido(e.sonido),this.hayGuardada&&this.guarda()}salir(){this.guarda();try{document.fullscreenElement&&sessionStorage.setItem(fm,`1`)}catch{}this.recarga()}aGuino(){this.guarda(),Bp()}recarga(){if(this.o.salir)this.o.salir();else{let e=new URL(location.href);e.searchParams.delete(`portada`),e.searchParams.delete(`zona`),e.searchParams.delete(`final`),location.replace(e.href)}}vuelveAlJuego(){this.final.cierra(),this.final.secreta(``);let e=this.miZona;e&&!e.secretaVista&&!this.o.zona.sinSecreta&&this.pasada?this.apareceSecreta():this.cambia(`juego`)}guarda(){if(this.sinEscribir)return`no`;let e=this.partida,t=this.o.mundo;if(this.momento!==`portada`){let n=this.miZona;n.rotas=[...new Set([...n.rotas,...t.normas.rotas.keys()])],n.secreta=[...new Set([...n.secreta,...t.secretas.hechas.keys()])],e.pasamontanas=this.o.escena.conPasamontanas}let n=this.o.guardado.guarda(e);if(this.pausa.ponAviso(this.o.guardado.seGuarda?null:Au),n===`otra`)this.sinEscribir=!0,this.recarga();else if(n===`guardada`&&this.momento!==`portada`){let e=!1;for(let n of this.miZona.rotas)this.conocidas.includes(n)&&t.rompeDeFuera(n)&&(e=!0);e&&this.o.lista.pinta(this.con);let n=this.miZona;n&&this.ponSecretas(n.secreta)}return n}norma(){if(this.momento===`portada`)return;this.guarda();let e=this.miZona;this.pasada&&!e.acabada&&!this.o.zona.sinRemate&&this.momento===`juego`?(this.rematando=`zona`,this.cambia(`remate`)):e?.secretaVista&&this.o.mundo.secretas.todas&&!e.delTodo&&this.todas&&this.momento===`juego`&&(this.rematando=`todo`,this.cambia(`remate`))}pillada(){let e=this.miZona;this.momento===`juego`&&e.pilladas!==void 0&&e.pilladas++}get ritmoMundo(){return this.momento===`remate`&&this.t<Zp.espera?_m:1}centroOjo(){let e=null;if(this.momento===`cruce`){let t=this.o.mundo.cabra;e={x:t.x,y:t.y+.45,z:t.z}}else this.momento===`llegada`&&this.entrando&&(e={x:this.entraEn.x,y:this.entraEn.y+.45,z:this.entraEn.z});if(!e)return null;let t=this.o.escena.camara?.camara;if(!t)return null;let n=new q(e.x,e.y,e.z).project(t);return!Number.isFinite(n.x)||!Number.isFinite(n.y)?null:{x:(n.x+1)/2*innerWidth,y:(1-n.y)/2*innerHeight}}get nombresLlegada(){if(this.momento!==`llegada`)return 0;if(!this.arranque)return Math.min(1,this.t/.6);let e=qa+Ka.seVa;return Za(this.t)===`sitio`?Math.min(1,(this.t-e)/.5):0}get cruceta(){let e=this.lector.cruceta;return this.lector.cruceta=!1,e}pinta(e){this.con=e,this.cartel?.pinta(e),this.portada.pinta(e),this.pausa.pinta(e),this.final.pinta(e),this.secreta.pinta(e),this.nota.pinta(e)}paso(e,t,n){if(this.abreOjo){this.abreOjo=!1,this.ojo.abre();let e=this.tira;this.tira=null,e&&setTimeout(()=>e.ensena(),380)}let r=this.pasoMomento(e,t,n);return this.ojo.paso(e,this.centroOjo()),this.o.mundo.enJuego=r.modo===`juega`,r}pasoMomento(e,t,n){let r=this.lector.lee(t,e,n),i=this.o.lista;this.t+=e;let a={modo:`solo`,entrada:ln};switch(this.momento){case`portada`:return this.portada.paso(r),a;case`llegada`:{let e=this.o.mando.crudo(),t=!!e&&(e.buttons.some(e=>e.pressed)||e.axes.some(e=>Math.abs(e)>.5)),n=t&&!this.padAntes;if(this.padAntes=t,this.cartel)return this.t=0,n&&e?.buttons.some(e=>e.pressed)&&(this.o.sonido.despierta(),this.quitaCartel()),{modo:`quieto`,entrada:ln};let r=this.entrando?hm.dura:0,i=this.o.zona.llega,o=this.o.mundo.cabra;if(this.soloEntra&&this.t>=r)return this.soloEntra=!1,this.cambia(`juego`),a;let s=this.t<r?{x:this.entraEn.x,y:.55+this.entraEn.y*.95,z:this.entraEn.z,dist:this.sitios.cerca*.85,ritmo:3}:this.arranque?Gp(this.t,this.sitios):Hp(this.t-r,this.sitios);return this.algo||n||!s?(this.cambia(`juego`),a):(this.o.escena.camara.plano=s,this.arranque&&Za(this.t)===`senala`&&this.t>2.9?{modo:`solo`,entrada:{...ln,buena:!0}}:r&&i===`anda`&&this.t<hm.anda?{modo:`solo`,entrada:{...ln,x:Math.sin(o.rumbo)*.8,z:Math.cos(o.rumbo)*.8}}:a)}case`remate`:if(this.o.escena.camara.plano=em(this.t,this.sitios),this.t>=Qp){let e=this.miZona,t=this.o.zona.nombre;if(this.rematando===`todo`?e.delTodo=!0:e.acabada=!0,this.guarda(),this.momento=`final`,this.rematando===`todo`){let e=this.o.zona.secretas.length;this.final.secreta(`<p class="final-nene">${e} de ${e} de la lista secreta ${np}</p>`),this.final.abreCon(`${t}: del todo`)}else{let n=this.o.zona.salida;this.final.secreta(n?.aviso&&Yd(this.o.zona,this.partida,!!this.o.libre)?`<p class="final-nene">${n.aviso}</p>`:``),this.final.abre(t,this.o.mundo.normas.cuantas,this.o.zona.normas.length,vm(e))}return this.o.escena.voces?.grita(1.4),{modo:`quieto`,entrada:ln}}return $p(this.t)?{modo:`solo`,entrada:{...ln,buena:!0}}:a;case`cruce`:{let e=this.sitios.terrible,t=this.sitios,n=this.hacia,r=this.o.mundo.saltoSalida;this.planoCruce||=n?Kp(e,n,t.cerca*gm.arrima):{x:e.x,y:.5+e.y*.7,z:e.z,dist:t.cerca*gm.arrima},this.o.escena.camara.plano={...this.planoCruce,ritmo:4};let i=r?r.u>=gm.entra:this.t>=gm.anda;if(this.fundeCruce<0&&(i||this.t>=gm.tope)&&(this.fundeCruce=this.t,this.ojo.cierra(vp[this.destino])),this.fundeCruce>=0&&(this.ojo.cerradoDelTodo||this.t>=this.fundeCruce+gm.funde+.3)&&this.destino){let e=this.destino;this.destino=``,this.cambiaDeZona(e,`llegada`)}return a}case`final`:return this.o.escena.camara.plano=tm(this.sitios),this.final.paso(r),{modo:`quieto`,entrada:ln};case`fin`:if(this.finJuego.paso(e,this.t))return this.parteFin===`noche`?this.acabaJuego(`portada`):this.yendo||(this.yendo=!0,this.recarga()),{modo:`quieto`,entrada:ln};if(this.fundeNoche>=0&&(this.fundeNoche-=e)<=0)return this.fundeNoche=-1,this.acabaJuego(`manana`),{modo:`quieto`,entrada:ln};if(this.parteFin===`manana`){let t=this.planoManana,n=t?.cerca&&this.t>=cm.tras?t.cerca:null,r=n??t??Jp(this.sitios);if(this.o.escena.camara.plano={x:r.x,y:r.y,z:r.z,dist:r.dist*(1.04-.08*Math.min(1,this.t/$.manana)),ritmo:n?cm.ritmo:4},this.balaManana>=0&&(this.balaManana-=e)<0){let e=this.o.mundo.cabra;e.bala=0,e.balaFin=.5}}return this.parteFin!==`noche`&&this.t>=Qf[this.parteFin]&&(this.parteFin===`manana`?(this.parteFin=`titulos`,this.t=0,this.finJuego.abre(`titulos`)):this.yendo||(this.yendo=!0,this.recarga())),this.parteFin===`manana`&&Math.abs(this.t-($.bocado-.1))<.12?{modo:`solo`,entrada:{...ln,morder:!0}}:this.parteFin===`titulos`?{modo:`quieto`,entrada:ln}:a;case`secreta`:return this.secreta.paso(r),{modo:`quieto`,entrada:ln};case`juego`:if(this.ensenaSalida>0){let t=this.sitiosSalida(),n=r.start||r.acepta||r.vuelve||!!r.cara;if(this.ensenaSalida=this.algo||n||!t?0:this.ensenaSalida-e,this.o.escena.camara.plano=this.ensenaSalida>0&&t?{...qp(t.de,t.a,this.sitios.cerca),ritmo:2.4}:null,document.body.classList.toggle(`fuera-de-juego`,this.ensenaSalida>0),this.ensenaSalida>0)return a}if(i.abierta&&this.nota.abierta?r.start?(this.nota.cierra(),i.cambia(!1)):this.nota.paso(r):i.abierta&&this.secreta.abierto?r.start?(this.secreta.cierra(),i.cambia(!1)):this.secreta.paso(r):i.abierta?r.start||r.vuelve&&!(this.pausa.enGuino&&r.cara)?i.cambia(!1):this.pausa.paso(r):n&&i.cambia(!0),!i.abierta&&this.secreta.abierto&&this.secreta.cierra(),!i.abierta&&this.nota.abierta&&this.nota.cierra(),i.abierta&&!this.listaAntes&&(this.pausa.ponPistas(this.nota.hay),this.pausa.abre(),this.guarda(),this.nota.calla()),i.abierta||this.nota.tiempo(e),!i.abierta&&this.listaAntes&&(this.esperaSuelta=!0),this.listaAntes=i.abierta,i.abierta)return{modo:`quieto`,entrada:ln};this.partida.tiempo+=e;{let t=this.miZona;t.tiempo!==void 0&&(t.tiempo+=e)}if(this.esperaSuelta){if(t.morder||t.buena||t.topetazo||t.balar)return{modo:`juega`,entrada:{...t,morder:!1,buena:!1,topetazo:!1,balar:!1}};this.esperaSuelta=!1}return{modo:`juega`,entrada:t}}}},xm={anselmo:`el abuelo Anselmo`,paca:`la abuela Paca`,canela:`Canela`,nene:`el Nene`,terrible:`Terrible`},Sm=new q,Cm=class{capa;rotulos=new Map;constructor(e=document.body){this.capa=document.createElement(`div`),this.capa.className=`nombres`,e.appendChild(this.capa)}paso(e,t,n){if(this.capa.style.opacity=String(Math.max(0,Math.min(1,n))),n<=.01){this.capa.style.display!==`none`&&(this.capa.style.display=`none`);return}this.capa.style.display=``;let r=innerWidth,i=innerHeight,a=new Set;for(let n of t){let t=xm[n.nombre];if(!t)continue;Sm.set(n.x,n.y,n.z).project(e);let o=(Sm.x*.5+.5)*r,s=(-Sm.y*.5+.5)*i;if(Sm.z>1||o<30||o>r-30||s<-30||s>i-10)continue;let c=Math.max(s,34),l=this.rotulos.get(n.nombre);l||(l=document.createElement(`div`),l.className=`rotulo`,l.textContent=t,this.capa.appendChild(l),this.rotulos.set(n.nombre,l)),l.style.transform=`translate(${o.toFixed(1)}px, ${c.toFixed(1)}px) translate(-50%, -100%)`,l.hidden=!1,a.add(n.nombre)}for(let[e,t]of this.rotulos)a.has(e)||(t.hidden=!0)}},wm=e=>`<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${e}</svg>`,Tm={topetazo:wm(`<path d="M9.3 8.6C5.6 7.8 4 5 5 2.2M14.7 8.6C18.4 7.8 20 5 19 2.2"/><path d="M8.2 9.8Q12 7.6 15.8 9.8L14.6 18.2Q12 21 9.4 18.2Z"/><path d="M7.6 10.8L3.6 13.4M16.4 10.8L20.4 13.4"/><path d="M9.9 12.9h1.5M12.6 12.9h1.5" stroke-width="1.6"/>`),morder:wm(`<path d="M3.5 9.5Q12 2.5 20.5 9.5"/><path d="M3.5 9.5L6.3 13.4 9.2 9.5 12 13.4 14.8 9.5 17.7 13.4 20.5 9.5"/><path d="M4.6 16.4Q12 22 19.4 16.4"/>`),balar:wm(`<path d="M5 4h14a2 2 0 0 1 2 2v8a2 2 0 0 1-2 2h-7.5L7 20.5V16H5a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2Z"/><path d="M6.6 10.6q1.35-3 2.7 0t2.7 0 2.7 0 2.7 0" stroke-width="1.7"/>`),buena:wm(`<ellipse cx="12" cy="4.2" rx="6" ry="2.1"/><circle cx="12" cy="15" r="6"/><path d="M9 14.4q1.1 1.2 2.2 0M12.8 14.4q1.1 1.2 2.2 0" stroke-width="1.6"/><path d="M10.4 17.6q1.6 1 3.2 0" stroke-width="1.6"/>`),brincar:wm(`<path d="M3 21.5Q12 5.5 21 21.5" stroke-dasharray="1.6 2.6" stroke-width="1.6"/><path d="M7.6 8.6Q12 6.2 15.6 7.8L14.8 10.6Q11 12 8.2 11Z"/><path d="M15.6 7.8L18 6.4 18.6 4.2M17.2 6.6L19.6 7.6"/><path d="M9 11L7.4 13.2M13.6 11.2L15.6 12.8M8.2 9.4L5.2 8.2" stroke-width="1.7"/><path d="M2.4 21.6l.9-1.7.9 1.7M19.8 21.6l.9-1.7.9 1.7" stroke-width="1.5"/>`),ojo:wm(`<path d="M2.2 12Q12 3.2 21.8 12 12 20.8 2.2 12Z"/><circle cx="12" cy="12" r="3"/>`),completa:wm(`<path d="M4 9V4h5M15 4h5v5M20 15v5h-5M9 20H4v-5"/>`),palanca:wm(`<circle cx="12" cy="12" r="9" stroke-dasharray="2.2 3.2"/><circle cx="14.5" cy="9.5" r="3.6" fill="currentColor" stroke="none"/>`),gira:wm(`<rect x="7.5" y="2.5" width="9" height="15" rx="1.8"/><path d="M4 17.5a8 8 0 0 0 7 4M11 21.5l-2.2-.2M11 21.5l-.7-2.2" stroke-width="1.6"/>`)},Em=`fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"`,Dm={pezuna:`<path d="M3 17 L21 13 M3 21 L21 17"/><path d="M9 4 C7 7 7 10 9.5 11 L10.5 6 Z M14 4 C16 7 16 10 13.5 11 L12.5 6 Z"/>`,lechuga:`<path d="M12 20 C5 20 3 14 6 11 C6 7 10 5 12 8 C14 5 18 7 18 11 C21 14 19 20 12 20 Z"/><path d="M12 20 L12 11 M12 15 L9 12 M12 15 L15 12"/>`,compuerta:`<path d="M5 21 L5 6 M19 21 L19 6 M4 6 L20 6"/><path d="M7.5 12 L16.5 12 L16.5 19 L7.5 19 Z"/><path d="M12 12 L12 6"/>`,perra:`<path d="M4 19 C3 13 9 11 13 13 C17 11 21 14 20 19 Z"/><path d="M5 15 L3 12 L7 13"/><path d="M15 5 L19 5 L15 9 L19 9"/>`,cartel:`<path d="M12 22 L12 11"/><path d="M5 4 L19 4 L19 11 L5 11 Z"/><path d="M8 7.5 L16 7.5"/>`,sombrero:`<path d="M12 22 L12 10 M5 13 L19 13"/><circle cx="12" cy="8" r="2.4"/><path d="M6 5.5 L18 5.5 M9 5.5 L10 2.5 L14 2.5 L15 5.5"/>`,gotas:`<path d="M3 13 L3 21 L21 21 L21 13"/><path d="M6 17 C8 15.5 10 18.5 12 17 C14 15.5 16 18.5 18 17"/><path d="M9 3 C7 6 7 8 9 8.5 C11 8 11 6 9 3 Z M15 5 C13.5 7.5 13.5 9 15 9.5 C16.5 9 16.5 7.5 15 5 Z"/>`,bota:`<path d="M8 8 L8 16 C8 19 6 19.5 4.5 20 L4.5 22 L16 22 L16 19 C14.5 18 14 16 14 14 L14 8 Z"/><path d="M8 12 L14 12"/><path d="M10 2 C9 3.6 9 4.8 10 5.2 C11 4.8 11 3.6 10 2 Z M14.5 3 C13.7 4.3 13.7 5.2 14.5 5.5 C15.3 5.2 15.3 4.3 14.5 3 Z"/>`,cesta:`<path d="M4 11 L20 11 L18 21 L6 21 Z"/><path d="M7 11 C7 3 17 3 17 11"/><path d="M8.5 15 L15.5 15"/>`,escalera:`<path d="M5 22 L8 6 M12 22 L15 6 M6 17 L13 17 M7 12 L14 12"/><path d="M14 6 L20 6 L20 3 M15 3 L17 1.5 L19 3"/>`};function Om(e){let t=e?Dm[e]:void 0;return t?`<svg viewBox="0 0 24 24" aria-hidden="true" ${Em}>${t}</svg>`:``}var km=[[`X`,`topetazo (mantenlo)`],[`A`,`morder y soltar`],[`Y`,`balar`],[`B`,`hacerse la buena`],[`RT`,`correr`],[`LT`,`ver el patio`]],Am={X:`K`,A:`J`,Y:`L`,B:`B`,RT:`⇧`,LT:`Tab`},jm={X:Tm.topetazo,A:Tm.morder,Y:Tm.balar,B:Tm.buena,RT:Tm.palanca,LT:Tm.ojo},Mm={RT:`correr: hasta el borde`,LT:`ver el patio`};function Nm(e,t,n,r){km.some(([t])=>t===e)||km.push([e,t]),Am[e]=n,jm[e]=r}var Pm=(e,t)=>`<span class="boton${t===`dedo`?` dibujo`:``}">${t===`mando`?e:t===`dedo`?jm[e]??e:Am[e]??e}</span>`,Fm={aspecto:`papel`,titulo:`NORMAS DEL CORRAL`,firma:`Fdo.: Anselmo`,ver:`ver el patio`},Im=class{normas;aspecto;abierta=!1;fondo;ol;avisos;tiras=[];pista;boton;ayuda;pie;tPista=0;nuevas=new Set;constructor(e,t=document.body,n=Fm){this.normas=e,this.aspecto=n;let r=document.createElement(`div`);r.className=n.aspecto===`tabla`?`capa lista-tabla`:n.aspecto===`pano`?`capa lista-tabla lista-pano`:n.aspecto===`cartulina`?`capa lista-tabla lista-cartulina`:`capa`,r.innerHTML=`
      <button class="abre-lista" aria-label="La lista de normas"><b>0</b></button>
      <div class="avisos-norma"></div>
      <div class="pista"></div>
      <div class="lista-fondo"><div class="papel">
        <h1></h1><div class="raya"></div><ol></ol>
        <div class="firma"></div>
        <div class="ayuda"></div>
        <div class="pie"></div>
      </div></div>`,t.appendChild(r),this.fondo=r.querySelector(`.lista-fondo`),this.ol=r.querySelector(`ol`),this.avisos=r.querySelector(`.avisos-norma`),this.pista=r.querySelector(`.pista`),this.boton=r.querySelector(`.abre-lista`),this.ayuda=r.querySelector(`.ayuda`),this.pie=r.querySelector(`.pie`),r.querySelector(`h1`).textContent=n.titulo,r.querySelector(`.firma`).textContent=n.firma,this.boton.addEventListener(`click`,()=>this.cambia()),this.ol.addEventListener(`click`,e=>{e.stopPropagation();let t=e.target.closest(`li[data-id]`);t&&!t.classList.contains(`rota`)&&t.dataset.id&&this.alTocarNorma?.(t.dataset.id)}),this.fondo.addEventListener(`click`,()=>this.cambia(!1)),this.pinta(`mando`)}cambia(e=!this.abierta){return this.abierta=e,this.fondo.classList.toggle(`abierta`,e),e||this.nuevas.clear(),e}pistaActual=null;dichas=null;alTocarNorma=null;pinta(e){let t=this.aspecto.aspecto!==`papel`,n=this.aspecto.dibujos;this.ol.classList.toggle(`a-prisa`,!!this.aspecto.soloRotas),this.ol.classList.toggle(`dos-voces`,this.normas.lista.some(e=>e.lapiz));let r=this.pistaActual?.()??null;this.ol.innerHTML=this.normas.lista.filter(e=>!this.aspecto.soloRotas||this.normas.rota(e.id)||e.tapada).map(e=>{let i=this.normas.rota(e.id),a=i?[]:this.dichas?.(e.id)??[],o=!i&&this.aspecto.soloRotas&&e.tapada;return`<li data-id="${e.id}" class="${i?`rota`:``} ${o?`tapada`:``} ${this.nuevas.has(e.id)?`nueva`:``} ${e.pista&&!i?`pide`:``}">${t?`<span class="dibujo" data-dibujo="${e.dibujo??``}">${e.dibujo&&n?.[e.dibujo]||Om(e.dibujo)}</span>`:``}<span class="n">${e.n}.</span><span class="t">${o||e.texto}</span>${a.length?`<span class="marca-pista" aria-label="El Nene ha dicho algo">✎</span>`:``}${e.lapiz?`<span class="lapiz">${e.lapiz}</span>`:``}${!t&&e.id===r&&a.length?`<span class="lapiz como">${a[a.length-1]}</span>`:``}</li>`}).join(``),this.ayuda.innerHTML=km.map(([t,n])=>`<div>${Pm(t,e)}${t===`LT`?this.aspecto.ver:e===`dedo`&&Mm[t]||n}</div>`).join(``),this.boton.firstElementChild.textContent=String(this.normas.cuantas)}rota(e,t){let n=this.normas.lista.find(t=>t.id===e);if(!n)return;this.nuevas.add(e);let r=document.createElement(`div`);for(r.className=`aviso-norma`,r.innerHTML=`<span class="t">${n.n}. ${n.texto}</span>${this.aspecto.soloRotas?``:`<span class="cuenta">${this.normas.cuantas} de ${this.normas.lista.length}</span>`}`,this.avisos.appendChild(r),r.offsetWidth,r.classList.add(`fuera`,`bocado`),this.tiras.push({el:r,t:3.6});this.tiras.length>3;)this.tiras.shift().el.remove();this.boton.classList.remove(`bote`),this.boton.offsetWidth,this.boton.classList.add(`bote`),this.pinta(t)}dice(e,t,n,r=4){this.pista.innerHTML=`${Pm(e,n)}${t}`,this.pista.classList.add(`fuera`),this.tPista=r}get conPista(){return this.tPista>0}calla(){this.tPista=0,this.pista.classList.remove(`fuera`)}paso(e){if(this.tiras.length){for(let t of this.tiras)t.t-=e,t.t<=0&&t.el.classList.remove(`fuera`),t.t<=-.4&&t.el.remove();this.tiras=this.tiras.filter(e=>e.t>-.4)}this.tPista>0&&(this.tPista-=e)<=0&&this.pista.classList.remove(`fuera`)}},Lm=[`topetazo`,`brincar`,`morder`,`balar`,`buena`,`correr`,`verPatio`,`pausa`],Rm=class{mando;abierta=!1;caja;aprende=null;imagenes=0;cuenta=0;ips=0;tablet;constructor(e,t,n=document.body){this.mando=e,this.caja=document.createElement(`div`),this.caja.className=`mando`,n.appendChild(this.caja),this.tablet=this.datosTablet(t),this.caja.addEventListener(`click`,e=>{let t=e.target.closest(`button`);if(!t)return;let n=t.dataset.que;n===`cerrar`?this.cambia(!1):n===`normal`?this.mando.restablece():n===`vibra`?this.mando.vibra(1,300):n===`aprende`&&(this.aprende={accion:t.dataset.accion,reposo:this.mando.foto()})})}datosTablet(e){let t=e.getContext(`webgl2`)??document.createElement(`canvas`).getContext(`webgl2`);if(!t)return`Sin WebGL2: el juego no puede dibujar aquí.`;let n=t.getExtension(`WEBGL_debug_renderer_info`),r=t.getShaderPrecisionFormat(t.FRAGMENT_SHADER,t.HIGH_FLOAT);return[`Tarjeta gráfica: ${n?t.getParameter(n.UNMASKED_RENDERER_WEBGL):`no lo dice`}`,`Textura más grande: ${t.getParameter(t.MAX_TEXTURE_SIZE)} · precisión alta en el dibujo: ${r?r.precision:`?`} bits`,`Pantalla: ${screen.width}×${screen.height} · puntos por punto: ${devicePixelRatio} · ventana: ${innerWidth}×${innerHeight}`,`Contexto seguro: ${isSecureContext?`sí`:`NO (sin esto, Chrome no deja leer el mando: abre el juego por https o como localhost)`}`,`Navegador: ${navigator.userAgent}`].join(`
`)}cambia(e=!this.abierta){this.abierta=e,this.caja.classList.toggle(`abierta`,e),this.aprende=null}origen(e){return e.i<0?`<span class="mal">sin botón</span>`:e.tipo===`boton`?`botón ${e.i}`:`eje ${e.i} (${(e.sentido??1)>0?`+`:`−`})`}paso(e){if(!this.abierta)return;this.imagenes++,this.cuenta+=e,this.cuenta>=1&&(this.ips=this.imagenes/this.cuenta,this.imagenes=0,this.cuenta=0);let t=this.mando,n=t.crudo(),r=t.lee();if(this.aprende&&n){let e=t.detecta(this.aprende.reposo,[t.reparto.ejeX,t.reparto.ejeY]);e&&(t.asigna(this.aprende.accion,e),this.aprende=null)}let i=e=>`<span class="barra"><i style="width:${Math.round(Math.max(0,Math.min(1,e))*100)}%"></i></span>`,a=`<h1>Diagnóstico: el mando y la tablet</h1>`;if(!n)a+=`<p class="mal">No veo ningún mando.</p><p>Enciéndelo, emparéjalo por Bluetooth y <b>pulsa cualquier botón</b>: el navegador no lo enseña hasta entonces.</p>`;else{a+=`<p><b>${n.id}</b><br>Reparto que dice el navegador: <span class="${r.normal?`ok`:`mal`}">${r.normal?`normal («standard»)`:`«${n.mapping||`ninguno`}»: hay que enseñarle los botones`}</span>
        · ${n.buttons.length} botones · ${n.axes.length} ejes${t.repartoPropio?` · <b>usando el reparto aprendido</b>`:``}</p>`,a+=`<div class="luces">Botones: ${n.buttons.map((e,t)=>`<span class="${e.pressed?`on`:``}">${t}</span>`).join(``)}</div>`,a+=`<div>Ejes: ${n.axes.map((e,t)=>`${t}: ${i((e+1)/2)} ${e.toFixed(2)}`).join(` &nbsp; `)}</div>`,a+=`<table><tr><th>Para</th><th>Se lee de</th><th>Ahora</th><th></th></tr>`;for(let e of Lm){let n=this.aprende?.accion===e;a+=`<tr><td>${yu[e]}</td><td>${this.origen(t.reparto[e])}</td><td>${i(r.valor[e])}</td>
          <td><button data-que="aprende" data-accion="${e}">${n?`Pulsa ahora ese botón…`:`Enseñar`}</button></td></tr>`}t.aviso&&(a+=`<tr><td colspan="4" class="mal">${t.aviso}</td></tr>`),a+=`<tr><td>Palanca</td><td>ejes ${t.reparto.ejeX} y ${t.reparto.ejeY}</td><td>${r.x.toFixed(2)}, ${r.y.toFixed(2)}</td><td></td></tr></table>`,a+=`<button data-que="vibra">Probar la vibración</button><button data-que="normal">Volver al reparto normal</button>`}a+=`<h1 style="margin-top:14px">La tablet</h1><p>Imágenes por segundo de esta pantalla: <b>${this.ips?this.ips.toFixed(0):`…`}</b></p><pre>${this.tablet}</pre>`,a+=`<p>Si el botón B se sale del juego o Start no hace nada, apúntalo: es lo que no se ha podido comprobar sin el mando.</p><button data-que="cerrar">Volver al juego</button>`,a!==this.caja.dataset.html&&(this.caja.innerHTML=a,this.caja.dataset.html=a)}},zm=[[`topetazo`,`topetazo`],[`morder`,`morder`],[`balar`,`balar`],[`buena`,`la buena`]],Bm=class{dedo;visible=!1;capa;zona;base;pomo;ojo;completa;retrato=matchMedia(`(orientation: portrait)`);botones=new Map;idPalanca=-1;cx=0;cy=0;radio=50;ojoFijo=!1;tOjo=0;tLlama=0;constructor(e,t=document.body,n=!1){this.dedo=e;let r=n?[...zm,[`brincar`,`brincar`]]:zm,i=this.capa=document.createElement(`div`);i.className=`dedo`,i.innerHTML=`
      <div class="dedo-zona"><div class="dedo-base"><div class="dedo-pomo"></div></div></div>
      <button class="dedo-arriba dedo-ojo" aria-label="Ver el patio">${Tm.ojo}</button>
      <button class="dedo-arriba dedo-completa" aria-label="Pantalla completa">${Tm.completa}</button>
      <div class="dedo-botones">${r.map(([e,t])=>`<button class="dedo-boton dedo-${e}" data-que="${e}">${Tm[e]}<span>${t}</span></button>`).join(``)}</div>`,t.appendChild(i);let a=document.createElement(`div`);a.className=`gira`;let o=!!document.documentElement.requestFullscreen&&typeof screen.orientation?.lock==`function`;a.innerHTML=`<div class="gira-papel">${Tm.gira}<b>Gira el móvil</b><span>Terrible se juega tumbado.${o?`<br>O toca aquí y lo tumbo yo.`:``}</span></div>`,t.appendChild(a),this.zona=i.querySelector(`.dedo-zona`),this.base=i.querySelector(`.dedo-base`),this.pomo=i.querySelector(`.dedo-pomo`),this.ojo=i.querySelector(`.dedo-ojo`),this.completa=i.querySelector(`.dedo-completa`),document.documentElement.requestFullscreen||(this.completa.hidden=!0),addEventListener(`pointerdown`,t=>{t.pointerType===`touch`&&(e.tocado=!0)},!0),addEventListener(`contextmenu`,e=>{this.visible&&e.preventDefault()}),addEventListener(`blur`,()=>this.sueltaTodo()),this.zona.addEventListener(`pointerdown`,e=>{if(this.idPalanca!==-1)return;this.idPalanca=e.pointerId,this.zona.setPointerCapture(e.pointerId),this.radio=this.base.offsetWidth/2;let t=this.radio*hu.correrHasta+6;this.cx=Math.max(t,Math.min(this.zona.clientWidth,e.clientX)),this.cy=Math.max(t,Math.min(innerHeight-t,e.clientY)),this.base.classList.add(`cogida`),this.ojoFijo=!1,this.mueve(e)}),this.zona.addEventListener(`pointermove`,e=>{e.pointerId===this.idPalanca&&this.mueve(e)});let s=e=>{e.pointerId===this.idPalanca&&this.sueltaPalanca()};this.zona.addEventListener(`pointerup`,s),this.zona.addEventListener(`pointercancel`,s);for(let[t]of r){let n=i.querySelector(`.dedo-${t}`);this.botones.set(t,n);let r=new Set,a=()=>{let i=r.size>0;n.classList.toggle(`pulsado`,i),i&&(n.classList.remove(`llama`),this.ojoFijo=!1),e.pulsa(t,i)};n.addEventListener(`pointerdown`,e=>{n.setPointerCapture(e.pointerId),r.add(e.pointerId),a(),e.preventDefault()});let o=e=>{r.delete(e.pointerId)&&a()};n.addEventListener(`pointerup`,o),n.addEventListener(`pointercancel`,o),n.addEventListener(`lostpointercapture`,o)}this.ojo.addEventListener(`pointerdown`,t=>{this.ojo.setPointerCapture(t.pointerId),e.tocado=!0,this.ojoFijo?(this.ojoFijo=!1,this.tOjo=-1):(this.tOjo=performance.now(),e.verPatio=1,t.preventDefault())});let c=()=>{this.tOjo<0||(performance.now()-this.tOjo<280&&(this.ojoFijo=!0),this.tOjo=-1)};this.ojo.addEventListener(`pointerup`,c),this.ojo.addEventListener(`pointercancel`,c),this.tOjo=-1,this.completa.addEventListener(`click`,()=>this.pantallaCompleta(!document.fullscreenElement)),a.addEventListener(`click`,()=>this.pantallaCompleta(!0))}get dePie(){return this.visible&&this.retrato.matches}mueve(e){let t=e.clientX-this.cx,n=e.clientY-this.cy,r=Math.hypot(t,n),i=this.radio*hu.correrHasta;if(r>i){let e=(r-i)/r;this.cx+=t*e,this.cy+=n*e,t-=t*e,n-=n*e}gu(t,n,this.radio,this.dedo),this.dedo.tocado=!0,this.base.style.left=`${this.cx-this.radio}px`,this.base.style.top=`${this.cy-this.radio}px`,this.base.style.bottom=`auto`,this.pomo.style.transform=`translate(${t}px, ${n}px)`,this.base.classList.toggle(`corre`,this.dedo.correr>.12)}sueltaPalanca(){this.idPalanca=-1,this.dedo.x=this.dedo.y=this.dedo.correr=0,this.base.classList.remove(`cogida`,`corre`),this.base.style.left=this.base.style.top=this.base.style.bottom=``,this.pomo.style.transform=``}sueltaTodo(){this.sueltaPalanca(),this.ojoFijo=!1,this.tOjo=-1;for(let e of this.botones.values())e.classList.remove(`pulsado`);this.dedo.suelta()}async pantallaCompleta(e){try{if(!e){await document.exitFullscreen();return}document.fullscreenElement||await document.documentElement.requestFullscreen({navigationUI:`hide`}),await screen.orientation.lock?.(`landscape`)}catch{}}llama(e,t=9){this.botones.get(e)?.classList.add(`llama`),this.tLlama=t}paso(e,t){let n=t===`dedo`;if(n!==this.visible&&(this.visible=n,this.capa.classList.toggle(`visible`,n),document.body.classList.toggle(`tactil`,n),n||this.sueltaTodo()),n&&(this.tOjo<0&&!this.ojoFijo&&(this.dedo.verPatio=0),this.ojo.classList.toggle(`pulsado`,this.dedo.verPatio>0),this.tLlama>0&&(this.tLlama-=e)<=0))for(let e of this.botones.values())e.classList.remove(`llama`)}},Vm=class{ctx;gan;filtro;constructor(e,t,n){this.ctx=e;let r=e.createBufferSource();r.buffer=n,r.loop=!0,this.filtro=e.createBiquadFilter(),this.filtro.type=`bandpass`,this.filtro.frequency.value=700,this.filtro.Q.value=.7,this.gan=e.createGain(),this.gan.gain.value=0,r.connect(this.filtro).connect(this.gan).connect(t),r.start()}pon(e,t){let n=Math.max(0,Math.min(1,e));this.gan.gain.setTargetAtTime(.11*n,t,.25),this.filtro.frequency.setTargetAtTime(600+900*n,t,.3)}};function Hm(e,t,n){return(e?.25:0)+.15*t+(n?.3:0)}function Um(e,t,n){e(.12,n?600:900,1.5,.05,.35,0,`bandpass`),t(.05,n?300:420,n?420:260,.04,.3,0,`sawtooth`),n||(e(.25,260,.9,.003,.2,.32,`lowpass`),t(.15,140,70,.003,.18,.32))}function Wm(e,t,n){e(n?.16:.12,n?520:330,1.1,.004,.16,0,`lowpass`);for(let n=0;n<2;n++)e(.04,1600+t()*1400,5,.001,.03,.04+n*.05)}function Gm(e){e(.2,900,.6,.15,.8,0,`bandpass`)}function Km(e,t){for(let t=0;t<3;t++)e(.06,320-t*40,180-t*20,.01,.12,t*.11);t(.1,500,1,.05,.4,0,`lowpass`)}function qm(e,t,n,r){for(let i=0;i<n;i++){let n=i*.26,a=190+r()*30;t(.16,a*1.25,a*.8,.012,.16,n,`sawtooth`),t(.1,a*.62,a*.45,.012,.18,n,`square`),e(.12,700,1.2,.01,.16,n,`bandpass`)}}function Jm(e,t){e(.07,260,420,.25,.6,0,`triangle`),t(.06,500,1,.3,.7,0,`lowpass`)}var Ym=class{t=[.4,1.1];paso(e,t,n){for(let r=0;r<this.t.length;r++){if(this.t[r]-=e,this.t[r]>0)continue;let i=(r?3900:4600)+n()*120,a=3+ +(n()<.4);for(let e=0;e<a;e++)t(r?.012:.016,i,i*.98,.003,.025,e*.045,`triangle`);this.t[r]=.55+n()*1.1}}};function Xm(e){for(let t=0;t<4;t++){let n=400*.93**t,r=.35+t*.32,i=.07*.62**t;e(i,n,n*.9,.04,.38,r,`sawtooth`),e(i*.6,n*.5,n*.46,.04,.45,r,`triangle`)}}function Zm(e,t){for(let n=0;n<12;n++){let r=1500+t()*300;e(.09,r,r*.55,.002,.03,n*.095+t()*.012,`square`)}}function Qm(e,t){for(let n=0;n<4;n++)e(.12,2200+t()*1200,2.5,.002,.05,n*.17),e(.06,900+t()*300,1.5,.004,.06,n*.17+.02,`lowpass`)}function $m(e,t){e(.14,450,1.2,.02,.18,0,`lowpass`),t(.06,220,160,.01,.15,0,`sawtooth`)}function eh(e,t){e(.25,300,1,.002,.12,0,`lowpass`),t(.18,160,80,.002,.12)}function th(e,t,n){for(let n=0;n<6;n++)e(.07,3e3+t()*2e3,2,.003,.05,n*.07);n&&e(.12,500,1,.005,.15,.9,`lowpass`)}function nh(e,t){let n=3800+t()*900;e(.05,n,n*1.15,.003,.04,0,`sine`),e(.04,n*1.1,n*.95,.003,.04,.07,`sine`)}function rh(e,t){for(let n=0;n<(t?8:5);n++)e(t?.06:.04,1200,1.2,.003,.03,n*.04,`bandpass`)}function ih(e,t){e(.35,700,.6,.004,.45,0,`lowpass`),e(.14,2400,1,.01,.35,.05),t(.12,180,70,.004,.3)}function ah(e){e(.07,800,1,.03,.18,0,`bandpass`)}function oh(e){e(.2,1500,1.4,.001,.04)}function sh(e,t,n){e(.2,520+n()*160,1.1,.003,.09,0,`lowpass`),e(.08,2600,2.5,.002,.04,.015),t(.07,260,150,.004,.09,.02,`sine`)}function ch(e,t,n=.07){for(let r=0;r<t;r++)e(n,260-r*20,.9,.003,.07,r*.09,`lowpass`)}function lh(e,t,n,r=5,i=.42){for(let a=0;a<r;a++)e(.06,1400+t()*500,3,.002,.045,n+a*i,`bandpass`),e(.05,420,1.2,.004,.07,n+a*i+.03,`lowpass`)}function uh(e,t){let n=620+t()*80;e(.05,n*1.15,n*.8,.02,.22,.3,`triangle`),e(.04,n,n*.7,.02,.3,.85,`triangle`)}function dh(e){e(.12,2200,.7,.03,.45,0,`bandpass`),e(.1,700,.8,.01,.25,.05,`lowpass`)}function fh(e,t){e(.16,800,.7,.004,.22,0,`lowpass`);for(let e=0;e<3;e++)t(.09,150+e*45,300+e*70,.008,.09,.16+e*.15,`sine`)}function ph(e,t){e(.2,600,.8,.01,.3,0,`lowpass`),e(.1,2600,1.2,.01,.2,.04);for(let n=0;n<2;n++)e(.12,1300,2.2,.03,.12,.5+n*.38,`bandpass`),t(.06,240,120,.01,.1,.52+n*.38,`sine`)}function mh(e,t,n){let r=880+n()*160;e(.07,r,r*1.45,.01,.09,0,`triangle`),e(.06,r*1.45,r*.8,.005,.16,.09,`triangle`),t(.03,2400,3,.005,.12,.02,`bandpass`)}function hh(e,t,n){let r=95+n()*15;for(let n=0;n<7;n++)e(.09*(1-n/9),r*(1+.04*Math.sin(n*1.7)),r*.97,.01,.07,n*.075,`sawtooth`),t(.05*(1-n/9),320,1.4,.01,.06,n*.075,`lowpass`)}function gh(e,t){t(.1,1900,1500,.001,.035,.12,`square`),e(.07,3200,4,.001,.03,.125),t(.06,1500,1300,.001,.03,.2,`square`)}function _h(e,t,n){for(let r=0;r<2;r++){let i=r?.7:1,a=r*.21;e(.16*i,210+n()*40,1,.002,.07,a,`lowpass`),t(.1*i,150,95,.002,.08,a)}}function vh(e){e(.18,420,580,.008,.12,.28,`triangle`),e(.15,580,520,.01,.22,.4,`triangle`)}function yh(e,t){e(.1,1100,.9,.02,.25,.1),t(.14,520,400,.01,.16,.2,`triangle`),t(.14,440,330,.01,.3,.42,`triangle`)}function bh(e){e(.1,140,132,.015,.11,0,`triangle`),e(.1,132,126,.015,.11,.16,`triangle`),e(.12,134,178,.015,.2,.32,`triangle`)}function xh(e,t){t(.16,172,156,.01,.1,0,`triangle`),t(.18,150,108,.01,.32,.13,`triangle`),e(.07,1300,1.4,.03,.2,.12)}function Sh(e,t){e(.1,620,.8,.05,.5),t(.08,176,118,.03,.45,.02,`triangle`)}function Ch(e){e(.09,390,480,.02,.2,0,`triangle`)}function wh(e,t){e(.08,900,1.2,.01,.12),t(.2,430,760,.006,.14,.04,`triangle`),t(.14,760,610,.01,.28,.17,`triangle`)}function Th(e,t){let n=t?1:2.6;e(.16,200*n,150*n,.006,.16,0,`triangle`)}var Eh=[`pasamontanas`,`cesta-sombrero`,`siesta`,`huellas-ventana`,`butaca`,`chorizo-almohada`,`punta-a-punta`,`trozo-nene`,`traspie`,`guirnalda`,`de-manos`];function Dh(e){return Eh.includes(e)}function Oh(e,t,n,r){switch(e){case`pasamontanas`:n(.14,900,.8,.05,.2,0,`lowpass`),n(.07,1400,.8,.03,.12,.1,`lowpass`),t(.05,180,140,.02,.15,.12);break;case`cesta-sombrero`:for(let e=0;e<5;e++)n(.08,1800+r()*800,4,.001,.02,e*.05);t(.12,240,200,.003,.12,.25,`triangle`);break;case`siesta`:n(.06,700,.8,.25,.3,0,`lowpass`),t(.06,330,250,.1,.45,.25,`triangle`),t(.03,90,85,.08,.25,.7,`sawtooth`);break;case`huellas-ventana`:for(let e=0;e<3;e++)t(.1,260-e*20,110,.004,.07,e*.14),n(.08,500,1,.002,.05,e*.14,`lowpass`);break;case`butaca`:t(.05,95,80,.004,.1,0,`sine`),n(.2,220,.7,.004,.16,0,`lowpass`),n(.07,650,.7,.02,.24,.03,`lowpass`),n(.09,180,.7,.006,.12,.22,`lowpass`);break;case`chorizo-almohada`:n(.26,350,.9,.01,.14,0,`lowpass`),n(.1,800,.9,.02,.1,.05,`lowpass`);break;case`punta-a-punta`:t(.22,600,560,.002,.06,0),t(.22,800,760,.002,.06,.1),t(.1,1175,1175,.003,.25,.2,`square`);break;case`trozo-nene`:for(let e=0;e<4;e++)n(.07,900,1,.005,.05,e*.12,`lowpass`);t(.05,440,520,.05,.3,.5,`triangle`);break;case`traspie`:n(.1,900,1.5,.01,.08,0),t(.05,900,350,.01,.3,.05,`triangle`),n(.08,1100,1.5,.01,.08,.1),t(.16,120,60,.003,.14,.22);break;case`guirnalda`:for(let e=0;e<7;e++)n(.06,3500,.8,.002,.03,e*.06,`highpass`);t(.14,150,80,.003,.12,.45);break;case`de-manos`:for(let e of[0,.07,.14])t(.05,1900,1850,.001,.03,e,`square`),n(.1,2600,6,.001,.03,e)}}var kh=[`mosqueo`,`visto`,`echa`,`recoge`,`susto`],Ah={mosqueo:[{forma:[[`m`,.28,1,1.35,.7]]},{forma:[[`e`,.2,1,1.5,.75]]},{forma:[[`m`,.16,1.1,.95,.6,.06],[`m`,.22,1,1.4,.7]]}],visto:[{forma:[[`e`,.22,1.6,1.15,1]],palmas:2},{forma:[[`a`,.14,1.7,1.3,.9,.04],[`a`,.2,1.7,1.1,1]],palmas:2},{forma:[[`o`,.13,1.4,1.65,.85],[`e`,.2,1.6,1.1,1]],palmas:3}],echa:[{forma:[[`a`,.14,1.2,1.1,.8],[`a`,.17,1.1,.9,.7,.1],[`a`,.14,1.2,1.1,.8],[`a`,.22,1.1,.85,.7]]},{forma:[[`u`,.17,1.2,1,.8],[`a`,.24,1.1,.8,.75]]},{forma:[[`m`,.13,1,.9,.7,.03],[`m`,.13,1.05,.9,.7,.03],[`m`,.2,1,.8,.7]]}],recoge:[{forma:[[`f`,.45,1,1,.9],[`m`,.4,1,.75,.9]]},{forma:[[`f`,.35,1,1,.9],[`a`,.36,1.05,.8,.8]]},{forma:[[`a`,.2,1.1,1,.85],[`e`,.15,1,.95,.8],[`o`,.32,.95,.75,.8]]}],susto:[{forma:[[`a`,.08,1,2,.9],[`a`,.3,2,1.4,1]]},{forma:[[`u`,.1,1.3,2.2,.9],[`e`,.2,2,1.6,.9]]},{forma:[[`a`,.26,2.2,1.2,1]]}]},jh={anselmo:{tono:105,lento:1.35,boca:1},paca:{tono:290,lento:.62,boca:1.18}},Mh=(()=>{let e={};for(let t of[`anselmo`,`paca`]){let n=jh[t];e[t]={};for(let r of kh)e[t][r]=Ah[r].map(({forma:e,palmas:t=0})=>({palmas:t,silabas:e.map(([e,t,r,i,a,o=0])=>({vocal:e,vol:a,dur:t*n.lento,pausa:o*n.lento,f0:r*n.tono,f1:i*n.tono}))}))}return e})(),Nh={a:[750,1200],e:[480,1850],o:[480,880],u:[340,760],m:[300,900],f:[1600,3200]};function Ph(e,t,n,r,i,a,o){let s=Mh[i][a],c=s[Math.floor(o()*s.length)%s.length],l=jh[i].boca,u=.94+o()*.12,d=r;for(let r of c.silabas){let i=e.createGain();if(i.gain.setValueAtTime(1e-4,d),i.gain.exponentialRampToValueAtTime(.5*r.vol,d+Math.min(.03,r.dur*.3)),i.gain.setValueAtTime(.5*r.vol,d+r.dur*.6),i.gain.exponentialRampToValueAtTime(1e-4,d+r.dur),i.connect(t),r.vocal===`f`){let t=e.createBufferSource(),a=e.createBiquadFilter();t.buffer=n,a.type=`bandpass`,a.frequency.value=1400*l,a.Q.value=.7,t.connect(a).connect(i),t.start(d,o()*.4,r.dur+.05)}else{let t=e.createOscillator();t.type=`sawtooth`,t.frequency.setValueAtTime(r.f0*u,d),t.frequency.exponentialRampToValueAtTime(r.f1*u,d+r.dur);let[n,a]=Nh[r.vocal];if(r.vocal===`m`){let r=e.createBiquadFilter();r.type=`lowpass`,r.frequency.value=n*l*1.4,r.Q.value=1.5,t.connect(r).connect(i)}else for(let[r,o,s]of[[n*l,6,1],[a*l,8,.5]]){let n=e.createBiquadFilter(),a=e.createGain();n.type=`bandpass`,n.frequency.value=r,n.Q.value=o,a.gain.value=s*2.2,t.connect(n).connect(a).connect(i)}t.start(d),t.stop(d+r.dur+.02)}d+=r.dur+r.pausa}for(let r=0;r<c.palmas;r++){let i=d+.08+r*.22,a=e.createBufferSource(),s=e.createBiquadFilter(),c=e.createGain();a.buffer=n,s.type=`bandpass`,s.frequency.value=1150,s.Q.value=1.1,c.gain.setValueAtTime(1e-4,i),c.gain.exponentialRampToValueAtTime(.5,i+.002),c.gain.exponentialRampToValueAtTime(1e-4,i+.08),a.connect(s).connect(c).connect(t),a.start(i,o()*.4,.1),d=i+.08}return d-r}var Fh=.02,Ih=.12,Lh=.003,Rh=.02,zh=.3,Bh=2,Vh=.6,Hh=.7,Uh=.45,Wh=.5,Gh=.2,Kh=.7,qh=class{ctx;ruido;director;bus;funde;entro=!1;seFue=!1;guitarra;tema;bandurria;filtroCajon;filtroGolpe;filtroPalmas;filtroCastanuela;notas=new Map;cuerdas=[null,null,null,null,null,null];voces=new kf(12);pendientes=[];semilla;quitadas=0;tarde=0;corridas=0;peorRetraso=0;cedidos=0;nivel=1;agachadaHasta=-1;remateHasta=-1;porHacer=[];presupuesto=Bh;constructor(e,t,n,r=1){this.ctx=e,this.ruido=n,this.semilla=r,this.director=new Af(r,Gh),this.bus=e.createGain(),this.bus.gain.value=Kh,this.funde=e.createGain(),this.funde.gain.value=1,this.bus.connect(this.funde).connect(t);let i=e.createBiquadFilter();i.type=`peaking`,i.frequency.value=210,i.Q.value=1.2,i.gain.value=4;let a=e.createBiquadFilter();a.type=`lowpass`,a.frequency.value=3400,a.Q.value=.5,i.connect(a).connect(this.bus),this.guitarra=i,this.filtroPalmas=e.createBiquadFilter(),this.filtroPalmas.type=`bandpass`,this.filtroPalmas.frequency.value=1150,this.filtroPalmas.Q.value=1.1,this.filtroPalmas.connect(this.bus),this.filtroCastanuela=e.createBiquadFilter(),this.filtroCastanuela.type=`bandpass`,this.filtroCastanuela.frequency.value=2400,this.filtroCastanuela.Q.value=9,this.filtroCastanuela.connect(this.bus);let o=e.createBiquadFilter();o.type=`lowpass`,o.frequency.value=5200,o.Q.value=.5,o.connect(this.bus),this.tema=o;let s=e.createBiquadFilter();s.type=`highpass`,s.frequency.value=520,s.Q.value=.6,s.connect(this.bus),this.bandurria=s,this.filtroCajon=e.createBiquadFilter(),this.filtroCajon.type=`lowpass`,this.filtroCajon.frequency.value=1400,this.filtroCajon.Q.value=.7,this.filtroCajon.connect(this.bus),this.filtroGolpe=e.createBiquadFilter(),this.filtroGolpe.type=`bandpass`,this.filtroGolpe.frequency.value=1900,this.filtroGolpe.Q.value=.7,this.filtroGolpe.connect(this.bus);for(let e=40;e<=79;e++)uf.has(e%12)&&this.porHacer.push(e)}trozo(e){let t=this.notas.get(e);if(t)return t;if(this.presupuesto>0||this.notas.size===0)return this.presupuesto--,this.nota(e);let n=-1;for(let t of this.notas.keys())(n<0||Math.abs(t-e)<Math.abs(n-e))&&(n=t);let r=this.notas.get(n);return{buf:r.buf,vel:r.vel*2**((e-n)/12)}}nota(e){let t=this.notas.get(e);if(t)return t;let n=this.ctx,r=n.sampleRate,i=440*2**((e-69)/12),a=Math.max(.7,Math.min(1.8,1.8-(e-40)*.028)),o=Math.floor(r*a),s=n.createBuffer(1,o,r),c=s.getChannelData(0),l=Math.floor(r/i),u=new Float32Array(l),d=(this.semilla*7919+e*104729)%2147483647||1,f=0;for(let e=0;e<l;e++){d=d*16807%2147483647;let t=d/2147483647*2-1;f=f*.5+t*.5,u[e]=f}let p=0;for(let e=0;e<l;e++)p+=u[e];p/=l;for(let e=0;e<l;e++)u[e]-=p;let m=.996-(e-40)*4e-5,h=0;for(let e=0;e<o;e++){let t=h+1===l?0:h+1;c[e]=u[h],u[h]=(u[h]+u[t])*.5*m,h=t}let g={buf:s,vel:i*(l+.5)/r};return this.notas.set(e,g),g}paso(e,t){this.presupuesto=Bh,this.entro||(this.entro=!0,this.funde.gain.setValueAtTime(1e-4,e),this.funde.gain.setTargetAtTime(1,e,Hh));let{golpes:n,anula:r}=this.director.avanza(e,t);if(r!=null||this.pendientes.length>24){let t=[];for(let n of this.pendientes)n.t<=e||(n.barra===r?this.quita(n.src):t.push(n));this.pendientes=t}for(let t of n)this.toca(t,e);for(;this.presupuesto>0&&this.porHacer.length;){let e=this.porHacer.shift();this.notas.has(e)||(this.nota(e),this.presupuesto--)}}agacha(e,t){let n=this.bus.gain,r=Kh*this.nivel;e<this.agachadaHasta&&(n.cancelAndHoldAtTime?n.cancelAndHoldAtTime(e):n.cancelScheduledValues(e)),n.setTargetAtTime(r*zh,e,.01),this.agachadaHasta=Math.max(this.agachadaHasta,e+t),n.setTargetAtTime(r,this.agachadaHasta,.2)}volumen(e){this.nivel=e,this.bus.gain.value=Kh*e}remate(e){this.remateHasta=e+Vh;let t=[];for(let n of this.pendientes)n.t<=e||(n.t<this.remateHasta?this.quita(n.src):t.push(n));this.pendientes=t;for(let t of this.director.remate(e))this.toca(t,e)}nana(e){for(let t of this.pendientes)t.t>e&&this.quita(t.src);return this.pendientes=[],this.director.nana(e)}despide(e){if(this.seFue)return;this.seFue=!0;for(let t of this.pendientes)t.t>e&&this.quita(t.src);this.pendientes=[];for(let t of this.director.despide(e))this.toca(t,e);let t=this.funde.gain;t.cancelAndHoldAtTime?t.cancelAndHoldAtTime(e):t.cancelScheduledValues(e),t.setTargetAtTime(0,e+Wh,Uh)}soplo(e,t,n,r,i,a,o=0,s=1,c=!0){let l=this.ctx,u=l.createOscillator(),d=l.createGain();u.type=n,u.frequency.setValueAtTime(t*s,e),s!==1&&u.frequency.setTargetAtTime(t,e,.025);let f=null;if(o){f=l.createOscillator();let n=l.createGain();f.frequency.value=5.3,n.gain.setValueAtTime(0,e),n.gain.linearRampToValueAtTime(t*o,e+Math.min(.35,(a-e)*.6)),f.connect(n).connect(u.frequency),f.start(e),f.stop(a+.03)}return d.gain.setValueAtTime(1e-4,e),d.gain.exponentialRampToValueAtTime(r,e+i),c&&d.gain.setValueAtTime(r,Math.max(e+i,a-Math.min(.12,(a-e)*.4))),d.gain.exponentialRampToValueAtTime(1e-4,a),u.connect(d).connect(this.tema),u.start(e),u.stop(a+.02),u}quitadas_=new WeakSet;quita(e){e.stop(0),this.quitadas_.add(e)}toca(e,t){if(e.t<t-.05){this.tarde++;return}let n=Math.max(e.t,t);if(n-e.t>.004&&(this.corridas++,this.peorRetraso=Math.max(this.peorRetraso,n-e.t)),e.barra>=0&&n<this.remateHasta)return;if((e.inst===`bandurria`||e.inst===`cajon`)&&this.voces.cuenta(n)>=8){this.cedidos++;return}let r=e.inst===`bandurria`?e.dur+Ih+.01:e.inst===`cajita`?Math.min(1.6,e.dur+.6):e.inst===`cajon`?.22:e.inst===`golpe`?.065:e.dur;if(!this.voces.entra({t:n,dur:r,cuerda:e.cuerda})){this.quitadas++;return}let i=this.ctx,a;switch(e.inst){case`guitarra`:{let t=e.cuerda??0,{buf:r,vel:o}=this.trozo(e.nota??df[t]),s=i.createBufferSource(),c=i.createGain();s.buffer=r,s.playbackRate.value=o;let l=Math.max(n+.01,Math.min(n+e.dur,n+r.duration/o-Ih-.01));c.gain.setValueAtTime(e.vol,n),c.gain.setTargetAtTime(0,l,Fh),s.connect(c).connect(this.guitarra),s.start(n),s.stop(l+Ih);let u=this.cuerdas[t];for(;u&&u.inicio>=n;)this.quita(u.src),u=u.previa;u&&!this.quitadas_.has(u.src)&&u.fin>n+Rh&&(u.gan.gain.cancelScheduledValues(n),u.gan.gain.setTargetAtTime(0,n,Lh),u.src.stop(n+Rh),u.fin=n+Rh),u&&(u.previa=null),this.cuerdas[t]={src:s,gan:c,inicio:n,fin:l+Ih,previa:u??null},a=s;break}case`palmas`:case`castanuela`:{let t=i.createBufferSource(),r=i.createGain();t.buffer=this.ruido;let o=e.vol*(e.inst===`palmas`?.9:1.6);r.gain.setValueAtTime(1e-4,n),r.gain.exponentialRampToValueAtTime(o,n+.002),r.gain.exponentialRampToValueAtTime(1e-4,n+(e.inst===`palmas`?.07:.035)),t.connect(r).connect(e.inst===`palmas`?this.filtroPalmas:this.filtroCastanuela),t.start(n,e.t*7.31%.5,e.inst===`palmas`?.075:.04),a=t;break}case`reloj`:{let t=i.createOscillator(),r=i.createGain();t.type=`square`,t.frequency.value=e.variante?1750:2300,r.gain.setValueAtTime(1e-4,n),r.gain.exponentialRampToValueAtTime(.16*e.vol,n+.001),r.gain.exponentialRampToValueAtTime(1e-4,n+.025),t.connect(r).connect(this.bus),t.start(n),t.stop(n+.04),a=t;break}case`mosca`:{let t=i.createOscillator(),r=i.createOscillator(),o=i.createGain(),s=i.createBiquadFilter(),c=i.createGain();t.type=`sawtooth`,t.frequency.value=205+e.t*13%30,r.frequency.value=5.5,o.gain.value=14,r.connect(o).connect(t.frequency),s.type=`bandpass`,s.frequency.value=650,s.Q.value=1.5,c.gain.setValueAtTime(1e-4,n),c.gain.exponentialRampToValueAtTime(.12*e.vol,n+e.dur*.3),c.gain.exponentialRampToValueAtTime(.04*e.vol,n+e.dur*.6),c.gain.exponentialRampToValueAtTime(1e-4,n+e.dur),t.connect(s).connect(c).connect(this.bus),t.start(n),r.start(n),t.stop(n+e.dur+.05),r.stop(n+e.dur+.05),a=t;break}case`silbido`:{let t=440*2**((e.nota+12-69)/12);a=this.soplo(n,t,`sine`,.18*e.vol,.035,n+e.dur*.92,.012,.97);break}case`cajita`:{let t=440*2**((e.nota+24-69)/12);a=this.soplo(n,t,`triangle`,.22*e.vol,.003,n+Math.min(1.6,e.dur+.6),0,1,!1);break}case`ocarina`:{let t=440*2**((e.nota+12-69)/12);a=this.soplo(n,t,`sine`,.19*e.vol,.09,n+e.dur*.95,.008);break}case`bandurria`:{let{buf:t,vel:r}=this.trozo(e.nota),o=i.createBufferSource(),s=i.createGain();o.buffer=t,o.playbackRate.value=r*2;let c=Math.max(n+.01,Math.min(n+e.dur,n+t.duration/(r*2)-Ih-.01));s.gain.setValueAtTime(Math.min(1,e.vol*1.25),n),s.gain.setTargetAtTime(0,c,Fh),o.connect(s).connect(this.bandurria),o.start(n),o.stop(c+Ih),a=o;break}case`golpe`:{let t=i.createBufferSource(),r=i.createGain();t.buffer=this.ruido,r.gain.setValueAtTime(1e-4,n),r.gain.exponentialRampToValueAtTime(.55*e.vol,n+.003),r.gain.exponentialRampToValueAtTime(1e-4,n+.06),t.connect(r).connect(this.filtroGolpe),t.start(n,e.t*5.71%.5,.065),a=t;break}case`cajon`:{let t=i.createOscillator(),r=i.createGain();t.type=`sine`,t.frequency.setValueAtTime(e.variante?190:140,n),t.frequency.exponentialRampToValueAtTime(52,n+.09),r.gain.setValueAtTime(1e-4,n),r.gain.exponentialRampToValueAtTime(.5*e.vol,n+.004),r.gain.exponentialRampToValueAtTime(1e-4,n+.2),t.connect(r).connect(this.filtroCajon),t.start(n),t.stop(n+.22),a=t;break}}n>t&&e.barra>=0&&this.pendientes.push({barra:e.barra,t:n,src:a})}};function Jh(e,t,n,r,i,a=e.sale){let o=e.ctx.createGain(),s=e.t+i;return o.gain.setValueAtTime(1e-4,s),o.gain.exponentialRampToValueAtTime(Math.max(2e-4,t),s+n),o.gain.exponentialRampToValueAtTime(1e-4,s+n+r),o.connect(a),o}function Yh(e,t,n,r,i,a,o=0,s=`bandpass`,c){let l=e.ctx.createBufferSource(),u=e.ctx.createBiquadFilter();l.buffer=e.ruido,u.type=s,u.frequency.value=n,u.Q.value=r,l.connect(u).connect(Jh(e,t,i,a,o,c)),l.start(e.t+o,e.azar()*.5,i+a+.05)}function Xh(e,t,n,r,i,a,o=0,s=`sine`,c){let l=e.ctx.createOscillator(),u=e.t+o;l.type=s,l.frequency.setValueAtTime(n,u),l.frequency.exponentialRampToValueAtTime(Math.max(20,r),u+i+a),l.connect(Jh(e,t,i,a,o,c)),l.start(u),l.stop(u+i+a+.05)}function Zh(e,t,n,r,i,a,o=`i`){let s=o===`i`?[[390,6,1],[2900,9,.5]]:[[620,6,1],[2300,8,.45]],c=e.ctx.createOscillator(),l=e.t+a;c.type=`sawtooth`,c.frequency.setValueAtTime(n,l),c.frequency.exponentialRampToValueAtTime(r,l+i);for(let[n,r,o]of s){let s=e.ctx.createBiquadFilter();s.type=`bandpass`,s.frequency.value=n,s.Q.value=r,c.connect(s).connect(Jh(e,t*o*3,.015,i,a))}c.start(l),c.stop(l+i+.06)}function Qh(e,t,n){Yh(e,t,1500+e.azar()*400,1.1,.002,.07,n),Yh(e,t*.5,3600,1.5,.001,.03,n)}var $h={"nene-rie":2.2,"nene-baja":4,tiza:6,cata:3.2,secreta:2.2,"secretas-todas":3,"sentado-cubo":1.2};function eg(e,t,n,r,i,a,o){let s=e.createGain();s.gain.value=$h[i]??1,s.connect(t);let c={ctx:e,sale:s,ruido:n,t:r,azar:o};switch(t=s,i){case`nene-rie`:{let e=4+Math.floor(o()*2),t=520+o()*70;for(let n=0;n<e;n++)Zh(c,.16,t*(1.08-n*.05),t*(.96-n*.05),.075,n*.13);let n=3+Math.floor(o()*2);for(let e=0;e<n;e++)Qh(c,.2,.08+e*.21);return Math.max(e*.13,.08+n*.21)+.1}case`nene-baja`:return Xh(c,.07,700,380,.01,.12,0,`triangle`),Yh(c,.16,900,1.6,.003,.06,.2),Xh(c,.1,150,90,.003,.08,.2),Yh(c,.12,1e3,1.6,.003,.05,.3),.45;case`tiza`:for(let e=0;e<4;e++){let t=e*.32;Yh(c,.11,3800+o()*900,5,.03,.2,t),Yh(c,.05,1800,2,.02,.15,t)}return Xh(c,.025,2600,3100,.02,.12,1,`square`),1.3;case`pista`:for(let[e,t]of[[0,1047],[.13,1568]])Xh(c,.16,t,t,.003,.45,e),Xh(c,.05,t*4,t*4,.002,.08,e);return .7;case`campana`:{let e=700+o()*30;for(let[t,n,r]of[[.5,.06,2.2],[1,.16,1.8],[1.19,.08,1.2],[1.56,.07,1],[2,.06,.9],[2.74,.04,.6],[3.76,.025,.4]])Xh(c,n,e*t,e*t*.998,.002,r),Xh(c,n*.5,e*t,e*t*.998,.002,r*.8,.55);return Yh(c,.12,3e3,1,.001,.02),Yh(c,.06,3e3,1,.001,.02,.55),2.3}case`cata`:{for(let e=0;e<9;e++)Yh(c,.06+o()*.08,2600+o()*3e3,2.5,.001,.015+o()*.02,o()*.35);let e=a.reaccion;return e===`encanta`?(Xh(c,.12,330,520,.03,.3,.45,`triangle`),Xh(c,.08,520,700,.03,.25,.75,`triangle`),1.1):e===`escupe`?(Yh(c,.28,1400,.9,.004,.09,.45),Xh(c,.1,300,150,.01,.15,.47,`triangle`),.8):(Xh(c,.08,300,280,.03,.22,.45,`triangle`),.75)}case`experta`:return[784,988,1175,1568].forEach((e,t)=>Xh(c,t===3?.13:.1,e,e,.004,t===3?.6:.16,t*.11,`triangle`)),1;case`cacareo-boca`:{let n=e.createBiquadFilter();n.type=`lowpass`,n.frequency.value=1300,n.Q.value=.8,n.connect(t);let r=3+Math.floor(o()*2);for(let e=0;e<r;e++){let t=700+o()*300,i=e*(.09+o()*.03);Xh(c,e===r-1?.22:.15,t*(e===r-1?1.4:1),t*.7,.006,e===r-1?.16:.05,i,`square`,n)}return Yh(c,.06,2200,2,.01,.12,.05),r*.11+.2}case`secreta`:return Yh(c,.16,2400,2.2,.03,.22,.25),Yh(c,.13,2900,2.2,.03,.18,.6),Xh(c,.12,1319,1319,.003,.4,.05,`triangle`),.9;case`secretas-todas`:[523,659,784,1047,1319].forEach((e,t)=>Xh(c,.11,e,e,.004,.3,.2+t*.1,`triangle`));for(let e=0;e<6;e++)Xh(c,.05,e%2?1760:1568,e%2?1760:1568,.003,.06,.75+e*.07);return 1.3;case`sentado-cubo`:Xh(c,.22,190,150,.003,.3,0,`triangle`);for(let[e,t]of[[430,.07],[690,.05],[1010,.035]])Xh(c,t,e,e*.96,.003,.22,0,`square`);return Yh(c,.12,900,1,.004,.08),Xh(c,.03,900,600,.05,.3,.12,`sawtooth`),.6;case`se-da-cuenta`:return Xh(c,.08,520,1250,.02,.18,0,`triangle`),Xh(c,.07,1250,1250,.003,.12,.2,`triangle`),.4}}var tg=[392,440,494,523,494,440,392,330,349,392,440,392,349,330,294,330],ng=.32,rg=.05,ig=class{gan;osc;sig=0;k=0;encendida=!1;constructor(e,t,n){this.gan=e.createGain(),this.gan.gain.value=0;let r=e.createBiquadFilter();r.type=`highpass`,r.frequency.value=380,r.Q.value=.7,this.gan.connect(r).connect(t);let i=e.createBufferSource();i.buffer=n,i.loop=!0;let a=e.createBiquadFilter();a.type=`bandpass`,a.frequency.value=2400,a.Q.value=1.1;let o=e.createGain();o.gain.value=.35;let s=e.createOscillator(),c=e.createGain();s.frequency.value=.23,c.gain.value=700,s.connect(c).connect(a.frequency),i.connect(a).connect(o).connect(this.gan),this.osc=e.createOscillator(),this.osc.type=`square`,this.osc.frequency.value=tg[0];let l=e.createBiquadFilter();l.type=`bandpass`,l.frequency.value=1150,l.Q.value=1.6;let u=e.createGain();u.gain.value=.55;let d=e.createOscillator(),f=e.createGain();d.frequency.value=5.5,f.gain.value=.18,d.connect(f).connect(u.gain),this.osc.connect(l).connect(u).connect(this.gan),i.start(),s.start(),this.osc.start(),d.start()}pon(e,t){e!==this.encendida&&(this.encendida=e,this.gan.gain.setTargetAtTime(e?rg:0,t,e?.08:.04),e&&(this.sig=t))}paso(e){if(this.encendida)for(this.sig<e&&(this.sig=e);this.sig<e+.5;)this.osc.frequency.setValueAtTime(tg[this.k%tg.length],this.sig),this.k++,this.sig+=ng}},ag={vol:.3,corte:700},og=new Set([`lata`,`cubazo`,`cancela`,`golpe`,`madera`]),sg=class{ctx=null;salida=null;efectos=null;ruido=null;musica=null;ahora=()=>this.ctx?.currentTime??0;balido=null;semilla=7;tCencerro=0;grillos=new Ym;ladoCencerro=0;callado=!1;pasodobleHasta=-1;azar(){return this.semilla=this.semilla*16807%2147483647,this.semilla/2147483647}despierta(){if(this.ctx)this.ctx.state===`suspended`&&`resume`in this.ctx&&this.ctx.resume();else try{let e=window.AudioContext||window.webkitAudioContext;this.conecta(new e({latencyHint:`interactive`}))}catch{this.ctx=null,this.musica=null}}puedeSonar(){return this.despierta(),this.ctx?.state===`running`}conecta(e,t){this.ctx=e,t&&(this.ahora=t);let n=e.createDynamicsCompressor();n.threshold.value=-14,n.ratio.value=4,this.salida=e.createGain(),this.salida.gain.value=.55,this.salida.connect(n).connect(e.destination),this.efectos=e.createGain(),this.efectos.connect(this.salida),this.ruido=e.createBuffer(1,e.sampleRate,e.sampleRate);let r=this.ruido.getChannelData(0);for(let e=0;e<r.length;e++)r[e]=this.azar()*2-1;this.musica=new qh(e,this.salida,this.ruido,1)}mezcla(e,t){this.musica?.volumen(e),this.efectos&&(this.efectos.gain.value=t)}silencio(e){this.callado=e,this.salida&&this.ctx&&this.salida.gain.setTargetAtTime(e?0:.55,this.ahora(),.03)}env(e,t,n,r=0){let i=this.ctx.createGain(),a=this.ahora()+r;return i.gain.setValueAtTime(1e-4,a),i.gain.exponentialRampToValueAtTime(Math.max(2e-4,e),a+t),i.gain.exponentialRampToValueAtTime(1e-4,a+t+n),i.connect(this.desvio??this.efectos),i}desvio=null;lejos(e){let t=this.ctx,n=t.createBiquadFilter(),r=t.createGain();n.type=`lowpass`,n.frequency.value=ag.corte,n.Q.value=.7,r.gain.value=ag.vol,n.connect(r).connect(this.efectos),this.desvio=n;try{e()}finally{this.desvio=null}}soplo(e,t,n,r,i,a=0,o=`bandpass`){let s=this.ctx,c=s.createBufferSource();c.buffer=this.ruido;let l=s.createBiquadFilter();l.type=o,l.frequency.value=t,l.Q.value=n,c.connect(l).connect(this.env(e,r,i,a)),c.start(this.ahora()+a,this.azar()*.5,r+i+.05)}nota(e,t,n,r,i,a=0,o=`sine`,s=null){let c=this.ctx.createOscillator(),l=this.ahora()+a;c.type=o,c.frequency.setValueAtTime(t,l),c.frequency.exponentialRampToValueAtTime(Math.max(20,n),l+r+i),c.connect(s??this.env(e,r,i,a)),c.start(l),c.stop(l+r+i+.05)}bala(){if(!this.ctx||this.balido)return;let e=this.ctx,t=this.ahora(),n=380+this.azar()*110,r=e.createOscillator();r.type=`sawtooth`,r.frequency.setValueAtTime(n*.86,t),r.frequency.linearRampToValueAtTime(n,t+.07),r.frequency.linearRampToValueAtTime(n*.93,t+1.6);let i=e.createOscillator(),a=e.createGain();i.frequency.value=8.5+this.azar()*3,a.gain.value=n*.055,i.connect(a).connect(r.frequency);let o=e.createGain();o.gain.setValueAtTime(1e-4,t),o.gain.exponentialRampToValueAtTime(.5,t+.04);for(let[t,n,i]of[[850,5,1],[2250,7,.55],[3100,6,.2]]){let a=e.createBiquadFilter(),s=e.createGain();a.type=`bandpass`,a.frequency.value=t*(.95+this.azar()*.1),a.Q.value=n,s.gain.value=i,r.connect(a).connect(s).connect(o)}o.connect(this.efectos),r.start(t),i.start(t),this.balido={osc:r,vib:i,gan:o}}calla(e=!1){let t=this.balido;if(!this.ctx||!t)return;let n=this.ahora();this.balido=null,e&&(t.osc.frequency.cancelScheduledValues(n),t.osc.frequency.setValueAtTime(t.osc.frequency.value,n),t.osc.frequency.exponentialRampToValueAtTime(t.osc.frequency.value*1.7,n+.06)),t.gan.gain.cancelScheduledValues(n),t.gan.gain.setValueAtTime(Math.max(2e-4,t.gan.gain.value),n),t.gan.gain.exponentialRampToValueAtTime(1e-4,n+(e?.16:.11)),t.osc.stop(n+.25),t.vib.stop(n+.25)}cencerro(e){if(!this.ctx)return;let t=this.ladoCencerro?610:545;this.ladoCencerro=1-this.ladoCencerro;for(let[n,r,i]of[[1,1,.16],[1.51,.6,.12],[2.14,.45,.09],[2.9,.25,.06]])this.nota(.13*e*r,t*n,t*n*.99,.003,i,0,`triangle`);this.soplo(.05*e,3200,3,.002,.03)}pezuna(e,t){this.ctx&&(t?(this.nota(.16*e,150,90,.002,.07),this.soplo(.05*e,700,2,.002,.04)):(this.soplo(.1*e,1100+this.azar()*500,2.5,.002,.035),this.nota(.07*e,120,70,.002,.05)))}lata(e){for(let[t,n,r]of[[540,1,.38],[811,.7,.3],[1290,.5,.22],[1753,.35,.16],[2620,.2,.1]])this.nota(.14*e*n,t*(.97+this.azar()*.06),t*.985,.002,r*(.5+e*.5),0,`square`);this.soplo(.22*e,2400,1.2,.001,.06)}madera(e,t=0){this.nota(.4*e,170,80,.002,.11,t),this.soplo(.2*e,900,1.5,.001,.05,t)}cacareo(){let e=5+Math.floor(this.azar()*3);for(let t=0;t<e;t++){let n=760+this.azar()*380,r=t*(.075+this.azar()*.03),i=this.ctx.createBiquadFilter();i.type=`bandpass`,i.frequency.value=1500,i.Q.value=2,i.connect(this.env(t===e-1?.2:.12,.006,t===e-1?.2:.05,r)),this.nota(1,n*(t===e-1?1.5:1),n*.7,.006,t===e-1?.2:.05,r,`square`,i)}}despideMusica(){this.ctx&&this.musica?.despide(this.ahora())}remate(){this.musica?.remate(this.ahora()),this.soplo(.22,3800,.8,.004,.09,1,`highpass`),this.soplo(.16,3200,.8,.004,.07,1.12,`highpass`)}salpicon(){for(let[e,t]of[[0,1],[.17,.35],[.34,.14]]){this.soplo(.32*t,520,.9,.004,.32,e,`lowpass`),this.nota(.14*t,260,120,.004,.18,e);for(let n=0;n<4;n++)this.soplo(.07*t,1900+this.azar()*1800,5,.001,.04,e+.05+n*.07)}}cucu(){for(let[e,t]of[[698,0],[587,.3]])this.nota(.13,e,e*.985,.015,.24,t),this.nota(.03,e*2,e*2*.985,.015,.12,t,`triangle`),this.soplo(.025,e*2,4,.01,.1,t)}chirrido(e){let[t,n]=e?[520,780]:[760,500];this.nota(.045,t,n,.06,.5,0,`sawtooth`),this.nota(.03,t*1.013,n*1.02,.06,.45,.04,`sawtooth`)}secreta(e,t={},n=0,r=0){let i=this.ahora()+n,a=eg(this.ctx,this.efectos,this.ruido,i,e,t,()=>this.azar());this.musica?.agacha(i,Math.max(a+.1,r))}soploF=(e,t,n,r,i,a=0,o=`bandpass`)=>this.soplo(e,t,n,r,i,a,o);notaF=(e,t,n,r,i,a=0,o=`sine`)=>this.nota(e,t,n,r,i,a,o);rumor=null;agua(e){this.ctx&&this.efectos&&this.ruido&&(this.rumor??=new Vm(this.ctx,this.efectos,this.ruido),this.rumor.pon(this.callado?0:Hm(e.corre,e.abiertas,e.rebosa),this.ahora()))}radioVieja=null;radio(e){this.ctx&&this.efectos&&this.ruido&&(e||this.radioVieja)&&(this.radioVieja??=new ig(this.ctx,this.efectos,this.ruido),this.radioVieja.pon(e,this.ahora()))}avisos(e){if(this.ctx&&!this.callado)for(let t of e){switch(t.tipo){case`norma`:this.secreta(`nene-rie`,{},1.35);break;case`tocadiscos`:this.pasodobleHasta=this.ahora()+(t.datos.dura??20),this.madera(.5);continue;case`ciguena-ronca`:this.soplo(.05,320,4,.35,.5),this.soplo(.035,520,3,.25,.6,.9);continue;case`chimenea-hueca`:this.soplo(.05,180,8,.2,1.1),this.nota(.025,110,98,.15,1.2,0,`sine`),this.soplo(.025,180,8,.2,.9,.45);continue;case`foto-pronto`:for(let e=0;e<4;e++)this.nota(.05,2600,2100,.001,.025,e*.08,`square`);this.nota(.07,784,784,.01,.14,.42,`triangle`),this.nota(.07,1047,1047,.01,.22,.58,`triangle`);continue;case`flash`:this.nota(.1,1800,3600,.001,.06,0,`square`),this.nota(.05,5200,7400,.02,.5,.03);continue;case`radio`:this.radio(t.datos.encendida===!0);continue;case`fin`:this.musica?.nana(this.ahora());continue;case`secreta`:this.secreta(`secreta`,t.datos),this.secreta(`nene-rie`,{},1);continue;case`secretas-todas`:this.musica?.remate(this.ahora()),this.secreta(`secretas-todas`,{},.3);continue;case`nene-rie`:case`nene-baja`:case`tiza`:case`pista`:case`campana`:case`cata`:case`experta`:case`sentado-cubo`:this.secreta(t.tipo,t.datos);continue;case`bocado-periodico`:{let e=Number(t.datos.n)||1;for(let t=0;t<4;t++)this.soplo(.22,2400+500*e+this.azar()*900,1.6,.001,.045,t*.035);this.nota(.16,260,150,.004,.09,.05,`triangle`);continue}case`periodicazo`:for(let e=0;e<3;e++)this.soplo(.3,1500+this.azar()*500,1.2,.004,.09,.05+e*.22);continue;case`periodico-roto`:this.nota(.2,330,494,.01,.18,0,`triangle`),this.nota(.2,494,740,.01,.3,.16,`triangle`);continue;case`se-da-cuenta`:{this.secreta(`se-da-cuenta`,t.datos);let e=t.datos.quien===`paca`?`paca`:`anselmo`;Ph(this.ctx,this.efectos,this.ruido,this.ahora()+.15,e,`mosqueo`,()=>this.azar());continue}case`cacareo`:if(t.datos.boca){this.secreta(`cacareo-boca`,t.datos,0,1.8);continue}}let e=t.datos.fuerza??.6;switch(og.has(t.tipo)&&this.musica?.agacha(this.ahora(),.35),t.tipo){case`lata`:this.lata(Math.max(.2,e));break;case`cubazo`:this.lata(1),this.nota(.3,220,110,.003,.25);break;case`cancela`:this.madera(.7+.3*e),this.nota(.12,1400,700,.001,.05,.01,`square`);break;case`madera`:this.madera(e);break;case`martillazo`:this.madera(.75),this.nota(.16,1500,900,.001,.05,.005,`square`);break;case`ni-una`:Th(this.notaF,!0);break;case`traqueteo`:for(let e=0;e<3;e++)this.madera(.25,e*.07);break;case`golpe`:this.madera(.9),this.nota(.25,90,50,.003,.2);break;case`cacareo`:this.cacareo();break;case`dentellada`:case`muerde-ropa`:case`coge`:this.soplo(.14,1800,3,.001,.02),this.soplo(.1,1300,3,.001,.02,.05);break;case`pinza`:this.nota(.3,1100,320,.002,.07),this.soplo(.1,2500,2,.001,.02);break;case`tecla`:{let e=196*2**([0,2,4,5,7,9,11][(t.datos.nota??0)%7]/12+Math.floor((t.datos.nota??0)/7));this.nota(.22,e,e,.002,.6,0,`triangle`),this.nota(.06,e*2,e*2,.002,.25);break}case`piano-entero`:[196,233,262,311,392].forEach((e,t)=>this.nota(.13,e,e,.003,1.3,.02*t,`triangle`)),this.nota(.2,98,92,.004,.9),this.madera(.5,.02);break;case`tiron-limpio`:this.soplo(.16,900,2,.001,.12),this.soplo(.1,1500,3,.001,.06,.05);break;case`fantasma-visto`:this.nota(.12,520,780,.004,.3,0,`triangle`),this.nota(.08,780,760,.004,.5,.25,`triangle`);break;case`fantasma-fuera`:this.soplo(.1,700,2,.001,.14);break;case`bronca-empieza`:[330,294,330,262].forEach((e,t)=>this.nota(.09,e,e*.94,.004,.15,.2*t,`triangle`));break;case`bronca`:this.nota(.1,196,147,.01,.5,0,`triangle`);break;case`portazo`:gh(this.soploF,this.notaF);break;case`aporrea`:_h(this.soploF,this.notaF,()=>this.azar());break;case`encerrada`:vh(this.notaF);break;case`sale-encerrada`:yh(this.soploF,this.notaF);break;case`refunfuna`:bh(this.notaF);break;case`boina`:t.datos.calada===!0&&xh(this.soploF,this.notaF);break;case`butaca-rendido`:Sh(this.soploF,this.notaF);break;case`chorizo-nota`:Ch(this.notaF);break;case`chorizo-hallado`:wh(this.soploF,this.notaF);break;case`bronca-no`:Th(this.notaF,t.datos.quien===`anselmo`);break;case`despierta`:if(t.datos.susto===!0){let e=t.datos.quien===`paca`?1.5:1;this.nota(.3,250*e,430*e,.008,.13,0,`triangle`),this.nota(.22,430*e,290*e,.01,.22,.11,`triangle`),t.datos.quien===`anselmo`&&(this.soplo(.12,2600,2,.001,.2,.06),this.soplo(.1,1900,2,.001,.12,.75))}break;case`cuco-mordido`:this.nota(.16,740,700,.004,.07,0,`triangle`),this.madera(.25,.07);break;case`cuco-boing`:for(let e=0;e<6;e++)this.nota(.3*.72**e,e%2?150:250,e%2?210:120,.004,.11,e*.085,`triangle`);this.soplo(.1,3e3,2,.001,.25,.02),this.nota(.14,620,590,.01,.2,.95,`triangle`),this.nota(.14,470,400,.01,.4,1.3,`triangle`);break;case`cuco`:t.datos.canta===!0&&(this.cucu(),this.musica?.agacha(this.ahora(),.75));break;case`tiron`:this.soplo(.1,500,1,.02,.15,0,`lowpass`);break;case`embiste`:this.soplo(.12+.12*e,420,.8,.03,.2,0,`lowpass`);break;case`salta`:this.soplo(.08,600,1,.01,.1,0,`lowpass`);break;case`aterriza`:this.pezuna(1,!0),this.pezuna(.8,!0),t.datos.brinco&&this.cencerro(.8);break;case`gallo`:this.calla(!0);break;case`ay`:this.nota(.2,300,420,.02,.15,0,`triangle`);break;case`come-plato`:Qm(this.soploF,()=>this.azar()),this.nota(.22,170,120,.004,.12),t.datos.quien&&(this.nota(.2,250,250,.02,.1,.5,`triangle`),this.nota(.22,280,420,.02,.22,.62,`triangle`));break;case`plato-cae`:this.nota(.26,2100,1650,.001,.14,0,`triangle`),this.nota(.16,3300,2800,.001,.09,.03,`triangle`),this.madera(.35);break;case`susto-visita`:for(let e=0;e<4;e++)this.nota(.2,1900+420*e,1600+420*e,.001,.1,.05+e*.06,`triangle`);break;case`tarta`:this.soplo(.3,520,1.2,.004,.2),this.nota(.24,190,90,.004,.22);break;case`cordon`:this.nota(.2,420,1500,.004,.16,0,`triangle`),this.soplo(.22,2600,3,.001,.04,.16);break;case`cierra`:this.nota(.16,1900,1100,.001,.03,0,`square`),this.madera(.35,.03);break;case`norma`:this.remate();break;case`salpica`:this.salpicon(),this.musica?.agacha(this.ahora(),.7);break;case`cuerda`:this.soplo(.12,700,1.2,.005,.2,0,`lowpass`);break;case`chirrido`:this.chirrido(t.datos.abre===!0);break;case`pestillo`:this.madera(.8),this.nota(.18,2100,1700,.001,.04,.01,`square`),this.nota(.12,2100,1700,.001,.03,.09,`square`),this.musica?.agacha(this.ahora(),.35);break;case`sacude`:case`mojado`:for(let e=0;e<5;e++)this.soplo(.05,2600+this.azar()*1400,4,.001,.03,e*.06);break;case`trepa-alberca`:this.soplo(.09,1100,.8,.02,.32),this.soplo(.04,2300,3,.002,.05,.14);break;case`calma`:break;case`compuerta`:Um(this.soploF,this.notaF,t.datos.arriba===!0);break;case`chapotea`:Wm(this.soploF,()=>this.azar(),t.datos.agua===!0);break;case`rebosa`:Gm(this.soploF);break;case`inunda`:Km(this.notaF,this.soploF);break;case`en-la-reja`:this.madera(.3);break;case`ladra`:{let e=()=>qm(this.soploF,this.notaF,t.datos.veces??1,()=>this.azar());t.datos.lejos===!0?this.lejos(e):e(),this.musica?.agacha(this.ahora(),.4);break}case`bosteza`:Jm(this.notaF,this.soploF);break;case`come`:Qm(this.soploF,()=>this.azar());break;case`arranca`:$m(this.soploF,this.notaF);break;case`clava`:eh(this.soploF,this.notaF);break;case`espantapajaros`:th(this.soploF,()=>this.azar(),t.datos.cae===!0);break;case`pia`:nh(this.notaF,()=>this.azar());break;case`gorriones-bajan`:rh(this.soploF,!1);break;case`gorriones-vuelan`:rh(this.soploF,!0);break;case`eco-chimenea`:Xm(this.notaF);break;case`castanetea`:Zm(this.notaF,()=>this.azar());break;case`ciguena-vuela`:rh(this.soploF,!0);break;case`chapuzon`:ih(this.soploF,this.notaF),this.musica?.agacha(this.ahora(),.6);break;case`nada`:ah(this.soploF);break;case`palmas`:oh(this.soploF);break;case`ganido`:mh(this.notaF,this.soploF,()=>this.azar());break;case`canela-grune`:hh(this.notaF,this.soploF,()=>this.azar());break;case`tomate`:sh(this.soploF,this.notaF,()=>this.azar());break;case`tomate-cesta`:ch(this.soploF,1,.045);break;case`vuelca`:ch(this.soploF,t.datos.cuantos??1);break;case`cesta-vacia`:{let e=this.ahora();Ph(this.ctx,this.efectos,this.ruido,e+.15,`paca`,`mosqueo`,()=>this.azar()),lh(this.soploF,()=>this.azar(),2.3),Ph(this.ctx,this.efectos,this.ruido,e+4.6,`paca`,`recoge`,()=>this.azar()),this.musica?.agacha(e,1.2);break}case`ve-troncho`:case`se-da-cuenta-cartel`:Ph(this.ctx,this.efectos,this.ruido,this.ahora()+.1,`paca`,`mosqueo`,()=>this.azar());break;case`canela-culpa`:{let e=this.ahora();for(let t=0;t<3;t++)Ph(this.ctx,this.efectos,this.ruido,e+.05+t*1.05,`paca`,`echa`,()=>this.azar());uh(this.notaF,()=>this.azar()),this.musica?.agacha(e,3);break}case`canela-mojada`:dh(this.soploF),mh(this.notaF,this.soploF,()=>this.azar());break;case`botas-llenas`:fh(this.soploF,this.notaF);break;case`botas-mojadas`:ph(this.soploF,this.notaF),Ph(this.ctx,this.efectos,this.ruido,this.ahora()+.25,`paca`,`mosqueo`,()=>this.azar()),this.musica?.agacha(this.ahora(),1.2);break;default:if(Dh(t.tipo)){Oh(t.tipo,this.notaF,this.soploF,()=>this.azar());break}if(kh.includes(t.tipo)){let e=t.datos.quien===`paca`?`paca`:`anselmo`,n=Ph(this.ctx,this.efectos,this.ruido,this.ahora(),e,t.tipo,()=>this.azar());this.musica?.agacha(this.ahora(),n+.1)}}}}paso(e,t){if(!this.ctx||(t.balando&&!this.balido&&!this.callado&&this.bala(),!t.balando&&this.balido&&this.calla(),this.callado))return;let n=this.ahora()<this.pasodobleHasta&&(t.alarma??0)<2;this.musica?.paso(this.ahora(),{zona:n?6:t.zona??1,alarma:n?0:t.alarma??0,voces:t.voces});for(let e of t.pisadas)this.pezuna(e.fuerza,t.alto>.3);t.zona===5&&this.grillos.paso(e,this.notaF,()=>this.azar()),this.radioVieja?.encendida&&t.zona!==void 0&&t.zona!==3&&this.radio(!1),this.radioVieja?.paso(this.ahora()),this.tCencerro-=e,t.vel>2.4&&t.pisadas.length&&this.tCencerro<=0&&(this.cencerro(Math.min(1,t.vel/4.3)),this.tCencerro=.13)}},cg=`terrible.atajo:`;function lg(e){let t=()=>{let t=[];for(let n=0;n<e.length;n++){let r=e.key(n);r?.startsWith(`terrible.atajo:`)&&t.push(r.slice(15))}return t};return{getItem:t=>e.getItem(cg+t),setItem:(t,n)=>e.setItem(cg+t,n),removeItem:t=>e.removeItem(cg+t),key:e=>t()[e]??null,get length(){return t().length}}}function ug(e){let t=[];for(let n=0;n<e.length;n++){let r=e.key(n);r?.startsWith(`terrible.atajo:`)&&t.push(r)}for(let n of t)e.removeItem(n)}function dg(e,t){ug(e);let n=lg(e);for(let e of[Du,ku]){let r=t?.getItem(e)??null;r!==null&&n.setItem(e,r)}return n}function fg(e){for(let t=0;t<e.length;t++)if(e.key(t)?.startsWith(`terrible.atajo:`))return!0;return!1}function pg(e,t,n,r){if(!t)return{almacen:n?null:e,mentira:n};if(n)return{almacen:dg(t,e),mentira:!0};if(r&&fg(t)){let e=new Map,n=lg(t);for(let t=0;t<n.length;t++){let r=n.key(t);e.set(r,n.getItem(r))}return ug(t),{almacen:mg(e),mentira:!0}}return ug(t),{almacen:e,mentira:!1}}function mg(e=new Map){return{getItem:t=>e.get(t)??null,setItem:(t,n)=>{e.set(t,n)},removeItem:t=>{e.delete(t)},key:t=>[...e.keys()][t]??null,get length(){return e.size}}}var hg=2e4;function gg(e,t){let n;return Promise.race([t,new Promise((t,r)=>{n=setTimeout(()=>r(Error(`más de ${e/1e3} s`)),e)})]).finally(()=>clearTimeout(n))}var _g=e=>e.charAt(0).toLowerCase()+e.slice(1);function vg(e,t,n,r,i){e.innerHTML=``,e.className=`fallo-zona`,e.style.cssText=`position:fixed;inset:0;display:grid;place-items:center;z-index:60;`;let a=document.createElement(`div`);a.className=`fallo-zona-papel`,a.style.cssText=`background:#fffbf0;color:#3a2f2a;font-family:var(--maquina);padding:24px 28px;max-width:min(88vw,520px);box-sizing:border-box;text-align:center;filter:drop-shadow(8px 10px 0 #8f8fd055)`,a.innerHTML=`<p style="font-size:clamp(17px,3.4vh,23px);line-height:1.35;margin:0 0 0.9em">No se ha podido abrir ${_g(t.nombre)}. ¿Hay conexión?</p>
    <div style="display:flex;flex-wrap:wrap;gap:12px;justify-content:center">
      <button class="opcion" data-que="otra-vez">Probar otra vez</button>
      <button class="opcion" data-que="patio">Volver al patio</button>
    </div>`,e.appendChild(a),a.title=i;let o=a.querySelector(`[data-que="otra-vez"]`),s=a.querySelector(`[data-que="patio"]`),c=()=>{let e=new URL(location.href);return e.searchParams.delete(`zona`),e.href};o.addEventListener(`click`,()=>location.reload()),s.addEventListener(`click`,()=>{let e=r??Wu();e.zona=`patio`,e.zonaDesde=Date.now(),e.zonas.patio??=Gu(),n.guarda(e);try{r&&sessionStorage.setItem(pm,`sigue`)}catch{}location.replace(c())}),o.focus(),addEventListener(`keydown`,e=>{(e.key===`ArrowRight`||e.key===`ArrowDown`)&&s.focus(),(e.key===`ArrowLeft`||e.key===`ArrowUp`)&&o.focus()})}var yg=`guino.cromos`,bg=/^[a-z0-9-]{1,40}$/;function xg(e,t,n){try{let r=n===void 0?typeof localStorage<`u`?localStorage:null:n;if(!r||!bg.test(e)||!bg.test(t))return!1;let i=null;try{i=JSON.parse(r.getItem(yg)||`null`)}catch{i=null}let a=i&&typeof i.tengo==`object`&&i.tengo?i.tengo:{},o=`${e}/${t}`;if(a[o])return!1;if(r.setItem(yg,JSON.stringify({v:1,tengo:{...a,[o]:{cuando:Date.now(),visto:!1}}})),typeof window<`u`&&window.parent&&window.parent!==window)try{window.parent.postMessage({guino:`cromo`,juego:e,id:t},location.origin)}catch{}return!0}catch{return!1}}var Sg={gorro:`gorro`,patatas:`patatas`,barco:`barco`,cuco:`cuco`,piano:`piano`,tarta:`tarta`,bailar:`bailar`};function Cg(e){return e.tipo===`secreta`?Sg[String(e.datos?.id)]??null:e.tipo===`chapuzon`?`chapuzon`:e.tipo===`secretas-todas`?`lista-secreta`:e.tipo===`fin-noche`?`amanecer`:null}var wg=new URLSearchParams(location.search),Tg=document.getElementById(`lienzo`),Eg=document.getElementById(`aviso`);async function Dg(){let e=Number(wg.get(`semilla`)||1),t=!1;try{t=sessionStorage.getItem(pm)===`manana`}catch{}let n=null;try{n=sessionStorage}catch{}let r=new Qu(pg(Zu(),n,!1,t).almacen),i=r.carga(),a=!1;try{a=localStorage.getItem(`terrible.pruebas`)===`1`}catch{}let o=Kd(Zd(i,wg.get(`zona`),!1,a));o.id!==`patio`&&(Eg.textContent=`Abriendo ${o.nombre.toLowerCase()}…`);let s=performance.now(),c=wg.get(`calidad`)?wg.get(`calidad`)===`tablet`:/Android|iPhone|iPad/i.test(navigator.userAgent),l=hg,u;try{u=await gg(l,(async()=>{let t=await Jd(o.id),n=t.mundo(e,wg.get(`empieza`)||t.empieza),r=new Ga(Tg,{sombra:Number(wg.get(`sombra`)||2048),escalaMax:Number(wg.get(`escala`)||(c?1.25:1.5)),antialias:!wg.has(`sinaa`),sombraBlanda:!c},t.luz);return{zona:t,mundo:n,motor:r,escena:await pu(t,r,n,wg.get(`dibujo`)===`cajas`?`cajas`:t.dibujo)}})())}catch(e){if(o.id===`patio`)throw e;window.__falloZona=String(e?.message||e),console.warn(`No se ha podido abrir la zona`,o.id,e),vg(Eg,o,r,i,window.__falloZona);return}let{zona:d,mundo:f,motor:m,escena:h}=u,g=performance.now()-s,_=new Cu;h.tamano(),addEventListener(`resize`,()=>h.tamano());let v=[];addEventListener(`error`,e=>v.push(String(e.message)));let y=wg.has(`guion`),b=new sg,x=Eu(wg.get(`salto`));f.cabra.salta=x.modo,_.brinco=x.modo!==`sola`,_.brinco&&Nm(`RB`,`brincar`,`Espacio`,Tm.brincar);let S=new Bm(_.dedo,document.body,_.brinco);wg.has(`dedo`)&&(_.usando=`dedo`);let C=new Im(f.normas,document.body,d.lista),w=new Rm(_.mando,Tg);wg.has(`mando`)&&w.cambia(!0),C.pistaActual=()=>f.nene?.dibujo?f.nene.pista:f.sueltas?.ultima??null,C.pinta(_.usando),wg.has(`lista`)&&C.cambia(!0);let T=new bm({mundo:f,escena:h,zona:d,cargada:i,forzada:!1,libre:!1,lista:C,sonido:b,mando:_.mando,guardado:r,portada:!y&&wg.get(`portada`)!==`no`,llegada:!y&&wg.get(`llegada`)!==`no`,completa:()=>void S.pantallaCompleta(!0)});T.pinta(_.usando),t&&d.id===`patio`&&dm(m).then(e=>{T.planoManana=e}).catch(e=>console.warn(`No se ha podido poner la mañana`,e)),x.elegido&&C.pie.insertAdjacentHTML(`beforeend`,`<div class="salto-modo" style="font-size:12px;opacity:.7;margin-top:6px">Salto: ${Tu[x.modo]}</div>`);let E=()=>{b.despierta(),b.silencio(b.callado)};for(let e of[`keydown`,`pointerdown`])addEventListener(e,E);addEventListener(`keydown`,e=>{e.code===`KeyM`&&T.cambiaSonido(),e.code===`F2`&&w.cambia()});let D=[],O=e=>{if(_.usando===`dedo`)try{navigator.vibrate?.(e)}catch{}},k=new Cm,A=()=>{let e=f,t=(e.gente??[]).map(e=>({nombre:e.nombre,x:e.x,y:e.sentado?1.55:1.95,z:e.z}));return e.canela&&t.push({nombre:`canela`,x:e.canela.x,y:.75,z:e.canela.z}),e.nene&&t.push({nombre:`nene`,x:e.nene.x,y:e.nene.y+1.25,z:e.nene.z}),t.push({nombre:`terrible`,x:e.cabra.x,y:e.cabra.y+1.25,z:e.cabra.z}),t},j=()=>{let e=f.nene,t=e?.pista?d.normas.find(t=>t.id===e.pista):null,n=t?e.dichas(t.id):[];t&&n.length&&T.nota.ensena({id:t.id,n:t.n,texto:t.texto,lapiz:t.lapiz},n[n.length-1])},M=()=>{let e=f.recoge();if(e.length){h.avisos(e),b.avisos(e);for(let t of e){if(D.push(t.tipo),t.tipo===`norma`&&(C.rota(t.datos.id,_.usando),T.norma()),t.tipo===`pista`&&(C.pinta(_.usando),j()),t.tipo===`pista-suelta`){let e=d.normas.find(e=>e.id===t.datos.id),n=e?f.sueltas?.dichas(e.id)??[]:[];C.pinta(_.usando),e&&n.length&&T.nota.ensena({id:e.id,n:e.n,texto:e.tapada??e.texto},n[n.length-1],11)}if(t.tipo===`secreta`&&T.secretaTachada(t.datos.id),t.tipo===`secretas-todas`&&T.secretasTodas(),t.tipo===`otra-zona`&&T.otraZona(t.datos.zona,t.datos),t.tipo===`ocho-hechas`&&T.nota.ensena({id:`salida`,n:0,texto:`¿Y ahora?`},`El gallo de la veleta brilla. Sube a lo más alto, al pie de la veleta, y bala largo.`,14),t.tipo===`visto`&&T.pillada(),t.tipo===`fin`&&T.empiezaFin(),t.tipo===`fin-noche`&&T.finNoche(),(t.tipo===`golpe`||t.tipo===`cancela`)&&(_.mando.vibra(.9,160),O(45)),t.tipo===`cubazo`&&(_.mando.vibra(.6,220),O(70)),t.tipo===`cancela`&&(C.calla(),S.llama(`topetazo`,.01)),!y){let e=Cg(t);e&&xg(`terrible`,e)}}}};if(window.__terrible={mundo:f,escena:h,zona:d.id,carga:g,errores:v,registro:D,lista:C,flujo:T,rompe(e){f.normas.rompe(e,f.t)&&f.avisa(`norma`,{id:e,cuantas:f.normas.cuantas})},tacha(e){f.tachaSecreta(e)},avanza(e,t={},n=0){let r={...ln,...t};for(let t=0;t<e;t++)f.paso(r),M(),h.paso(p,n)},reproduce(e,t,n,r=0){for(let i=t;i<n&&i<e.length;i++)f.paso(e[i]),M(),C.paso(p),T.secreta.pasoAviso(p),h.paso(p,r)},estado(){let e=f.cabra;return{t:f.t,x:e.x,y:e.y,z:e.z,rumbo:e.rumbo,v:e.v,modo:e.modo,patina:h.animCabra.patinaMax,desajuste:h.desajuste(),normas:[...f.normas.rotas.keys()],zona:d.id}},cifras:()=>({...m.cifras,ancho:Tg.width,alto:Tg.height}),medir(e=120){let t=m.renderer.getContext(),n=new Uint8Array(4),r=performance.now();for(let r=0;r<e;r++)f.paso(ln),M(),h.paso(p,0),t.readPixels(0,0,1,1,t.RGBA,t.UNSIGNED_BYTE,n);return(performance.now()-r)/e}},y)h.paso(p,0);else{let e=performance.now(),t=0,n=0,r=0,i=0,a=0,o=`terrible.sabe`,s=(()=>{try{return JSON.parse(localStorage.getItem(o)||`{}`)||{}}catch{return{}}})(),c=e=>{if(!s[e]){s[e]=!0;try{localStorage.setItem(o,JSON.stringify(s))}catch{}}},l=0,u=!1,g=!_.brinco||!!s.brincar,v=_.usando,y=!1,x=0,D=!!s.soltar,O=!1,N=!1,P=wg.has(`fps`)?document.getElementById(`cifras`):null,F=o=>{requestAnimationFrame(F);let s=Math.min(.1,(o-e)/1e3);e=o;let I=_.lee(s);if(_.usando===`mando`&&E(),w.paso(s),S.paso(s,_.usando),_.usando!==v&&(v=_.usando,C.pinta(v),T.pinta(v)),w.abierta)return;if(S.dePie){t=0;return}let{modo:L,entrada:ee}=T.paso(s,I,_.pausa);T.cruceta&&(_.usando=`mando`),C.paso(s),T.secreta.pasoAviso(s);{let e=f.nene,t=e?.dibujo?f.sitio.puntos[e.dibujo]:null,n=f.cabra,r=!!t&&L===`juega`&&Math.hypot(n.x-t.x,n.z-t.z)<1.5;r&&!N&&j(),N=r}if(L===`quieto`){t=0,h.paso(0,0);return}t+=s*T.ritmoMundo;let te=0;for(;t>=.016666666666666666&&te<4;)f.paso(ee),M(),t-=p,te++;te===4&&(t=0),h.paso(s,L===`juega`?_.verPatio:0),k.paso(h.camara.camara,A(),T.momento===`llegada`?T.nombresLlegada:L===`juega`?_.verPatio:0);let R=f.cabra;b.paso(s,{balando:R.bala>=0,vel:Math.hypot(R.vx,R.vz),alto:R.y,pisadas:h.animCabra.pisadas,alarma:f.alarma,zona:d.numero,voces:f.encendidas});let ne=f.agua;if(ne&&b.agua(ne),L===`juega`&&(`cancela`in f&&!f.cancela.abierta&&(l+=s,l>7&&!u&&(C.dice(`X`,`topetazo`,_.usando,9),S.llama(`topetazo`,9),u=!0)),!g&&(R.modo===`salto`&&!R.deBrinco&&!R.devuelta||R.subiria)&&(C.dice(`RB`,`brincar`,_.usando,4),S.llama(`brincar`,4),g=!0,y=!0),R.modo===`brinco`&&c(`brincar`),R.enBoca?(x+=s,!D&&x>3&&!C.conPista&&(C.dice(`A`,`soltar`,_.usando,6),S.llama(`morder`,6),D=!0,O=!0)):(O&&(C.calla(),S.llama(`morder`,.01),O=!1,c(`soltar`)),x=0),y&&(R.modo===`brinco`||!C.conPista)&&(R.modo===`brinco`&&(C.calla(),S.llama(`brincar`,.01)),y=!1),n++,r+=s,r>=1)){let e=n/r;if(e<50?(i++,a=0):e>57&&(a++,i=0),i>=2&&m.escala>.5&&(m.escala=Math.max(.5,m.escala-.1),h.tamano(),i=0),a>=6&&m.escala<1&&(m.escala=Math.min(1,m.escala+.05),h.tamano(),a=0),P){let t=m.cifras;P.textContent=`${e.toFixed(0)} img/s · ${t.triangulos} triáng. · ${t.llamadas} piezas · ${Tg.width}×${Tg.height} (${Math.round(m.escala*100)} %)`}n=0,r=0}};requestAnimationFrame(F)}Eg.remove(),window.__lista=!0}Dg().catch(e=>{window.__fallo=String(e?.stack||e),Eg.textContent=`No se ha podido cargar el juego: `+String(e?.message||e),console.error(e)});export{Tc as A,_o as B,Zl as C,Zc as D,Qc as E,Is as F,fo as G,Co as H,Io as I,vo as K,Mo as L,Gs as M,Rs as N,kc as O,Ls as P,No as R,fu as S,Ul as T,xo as U,So as V,mo as W,ed as _,Mf as a,nd as b,Rf as c,Zf as d,Pf as f,cd as g,bd as h,$ as i,Ws as j,Ec as k,qf as l,vd as m,dp as n,Ff as o,Pd as p,Wf as r,If as s,fp as t,Uf as u,td as v,Kl as w,Zu as x,rd as y,To as z};