function Sn(i){return i!==null?{comment:i,variations:[]}:{variations:[]}}function En(i,t,e,n,r){let o={move:i,variations:r};return t&&(o.suffix=t),e&&(o.nag=e),n!==null&&(o.comment=n),o}function An(...i){let[t,...e]=i,n=t;for(let r of e)r!==null&&(n.variations=[r,...r.variations],r.variations=[],n=r);return t}function $n(i,t){if(t.marker&&t.marker.comment){let e=t.root;for(;;){let n=e.variations[0];if(!n){e.comment=t.marker.comment;break}e=n}}return{headers:i,root:t.root,result:(t.marker&&t.marker.result)??void 0}}function Tn(i,t){function e(){this.constructor=i}e.prototype=t.prototype,i.prototype=new e}function ie(i,t,e,n){var r=Error.call(this,i);return Object.setPrototypeOf&&Object.setPrototypeOf(r,ie.prototype),r.expected=t,r.found=e,r.location=n,r.name="SyntaxError",r}Tn(ie,Error);function Ee(i,t,e){return e=e||" ",i.length>t?i:(t-=i.length,e+=e.repeat(t),i+e.slice(0,t))}ie.prototype.format=function(i){var t="Error: "+this.message;if(this.location){var e=null,n;for(n=0;n<i.length;n++)if(i[n].source===this.location.source){e=i[n].text.split(/\r\n|\n|\r/g);break}var r=this.location.start,o=this.location.source&&typeof this.location.source.offset=="function"?this.location.source.offset(r):r,f=this.location.source+":"+o.line+":"+o.column;if(e){var h=this.location.end,u=Ee("",o.line.toString().length," "),d=e[r.line-1],m=r.line===h.line?h.column:d.length+1,w=m-r.column||1;t+=`
 --> `+f+`
`+u+` |
`+o.line+" | "+d+`
`+u+" | "+Ee("",r.column-1," ")+Ee("",w,"^")}else t+=`
 at `+f}return t};ie.buildMessage=function(i,t){var e={literal:function(d){return'"'+r(d.text)+'"'},class:function(d){var m=d.parts.map(function(w){return Array.isArray(w)?o(w[0])+"-"+o(w[1]):o(w)});return"["+(d.inverted?"^":"")+m.join("")+"]"},any:function(){return"any character"},end:function(){return"end of input"},other:function(d){return d.description}};function n(d){return d.charCodeAt(0).toString(16).toUpperCase()}function r(d){return d.replace(/\\/g,"\\\\").replace(/"/g,'\\"').replace(/\0/g,"\\0").replace(/\t/g,"\\t").replace(/\n/g,"\\n").replace(/\r/g,"\\r").replace(/[\x00-\x0F]/g,function(m){return"\\x0"+n(m)}).replace(/[\x10-\x1F\x7F-\x9F]/g,function(m){return"\\x"+n(m)})}function o(d){return d.replace(/\\/g,"\\\\").replace(/\]/g,"\\]").replace(/\^/g,"\\^").replace(/-/g,"\\-").replace(/\0/g,"\\0").replace(/\t/g,"\\t").replace(/\n/g,"\\n").replace(/\r/g,"\\r").replace(/[\x00-\x0F]/g,function(m){return"\\x0"+n(m)}).replace(/[\x10-\x1F\x7F-\x9F]/g,function(m){return"\\x"+n(m)})}function f(d){return e[d.type](d)}function h(d){var m=d.map(f),w,g;if(m.sort(),m.length>0){for(w=1,g=1;w<m.length;w++)m[w-1]!==m[w]&&(m[g]=m[w],g++);m.length=g}switch(m.length){case 1:return m[0];case 2:return m[0]+" or "+m[1];default:return m.slice(0,-1).join(", ")+", or "+m[m.length-1]}}function u(d){return d?'"'+r(d)+'"':"end of input"}return"Expected "+h(i)+" but "+u(t)+" found."};function Mn(i,t){t=t!==void 0?t:{};var e={},n=t.grammarSource,r={pgn:it},o=it,f="[",h='"',u="]",d=".",m="O-O-O",w="O-O",g="0-0-0",b="0-0",S="$",$="{",U="}",we=";",ke="(",kt=")",Ke="1-0",De="0-1",Re="1/2-1/2",yt="*",ye=/^[a-zA-Z]/,Fe=/^[^"]/,he=/^[0-9]/,je=/^[.]/,Be=/^[a-zA-Z1-8\-=]/,Ct=/^[+#]/,Ue=/^[!?]/,ze=/^[^}]/,He=/^[^\r\n]/,Qe=/^[ \t\r\n]/,St=R("tag pair"),Et=I("[",!1),Ge=I('"',!1),At=I("]",!1),$t=R("tag name"),Ce=j([["a","z"],["A","Z"]],!1,!1),Tt=R("tag value"),Ve=j(['"'],!0,!1),Mt=R("move number"),fe=j([["0","9"]],!1,!1),It=I(".",!1),We=j(["."],!1,!1),Pt=R("standard algebraic notation"),qt=I("O-O-O",!1),Nt=I("O-O",!1),Ot=I("0-0-0",!1),Lt=I("0-0",!1),Ye=j([["a","z"],["A","Z"],["1","8"],"-","="],!1,!1),Kt=j(["+","#"],!1,!1),Dt=R("suffix annotation"),Ze=j(["!","?"],!1,!1),Rt=R("NAG"),Ft=I("$",!1),jt=R("brace comment"),Bt=I("{",!1),Je=j(["}"],!0,!1),Ut=I("}",!1),zt=R("rest of line comment"),Ht=I(";",!1),Xe=j(["\r",`
`],!0,!1),Qt=R("variation"),Gt=I("(",!1),Vt=I(")",!1),Wt=R("game termination marker"),Yt=I("1-0",!1),Zt=I("0-1",!1),Jt=I("1/2-1/2",!1),Xt=I("*",!1),en=R("whitespace"),et=j([" ","	","\r",`
`],!1,!1),tn=function(s,l){return $n(s,l)},nn=function(s){return Object.fromEntries(s)},rn=function(s,l){return[s,l]},sn=function(s,l){return{root:s,marker:l}},on=function(s,l){return An(Sn(s),...l.flat())},an=function(s,l,c,v,x){return En(s,l,c,v,x)},ln=function(s){return s},cn=function(s){return s.replace(/[\r\n]+/g," ")},hn=function(s){return s.trim()},fn=function(s){return s},un=function(s,l){return{result:s,comment:l}},a=t.peg$currPos|0,te=[{line:1,column:1}],F=a,ue=t.peg$maxFailExpected||[],p=t.peg$silentFails|0,se;if(t.startRule){if(!(t.startRule in r))throw new Error(`Can't start parsing from rule "`+t.startRule+'".');o=r[t.startRule]}function I(s,l){return{type:"literal",text:s,ignoreCase:l}}function j(s,l,c){return{type:"class",parts:s,inverted:l,ignoreCase:c}}function dn(){return{type:"end"}}function R(s){return{type:"other",description:s}}function tt(s){var l=te[s],c;if(l)return l;if(s>=te.length)c=te.length-1;else for(c=s;!te[--c];);for(l=te[c],l={line:l.line,column:l.column};c<s;)i.charCodeAt(c)===10?(l.line++,l.column=1):l.column++,c++;return te[s]=l,l}function nt(s,l,c){var v=tt(s),x=tt(l),A={source:n,start:{offset:s,line:v.line,column:v.column},end:{offset:l,line:x.line,column:x.column}};return A}function _(s){a<F||(a>F&&(F=a,ue=[]),ue.push(s))}function pn(s,l,c){return new ie(ie.buildMessage(s,l),s,l,c)}function it(){var s,l,c;return s=a,l=gn(),c=vn(),s=tn(l,c),s}function gn(){var s,l,c;for(s=a,l=[],c=rt();c!==e;)l.push(c),c=rt();return c=L(),s=nn(l),s}function rt(){var s,l,c,v,x,A,Y;return p++,s=a,L(),i.charCodeAt(a)===91?(l=f,a++):(l=e,p===0&&_(Et)),l!==e?(L(),c=mn(),c!==e?(L(),i.charCodeAt(a)===34?(v=h,a++):(v=e,p===0&&_(Ge)),v!==e?(x=_n(),i.charCodeAt(a)===34?(A=h,a++):(A=e,p===0&&_(Ge)),A!==e?(L(),i.charCodeAt(a)===93?(Y=u,a++):(Y=e,p===0&&_(At)),Y!==e?s=rn(c,x):(a=s,s=e)):(a=s,s=e)):(a=s,s=e)):(a=s,s=e)):(a=s,s=e),p--,s===e&&p===0&&_(St),s}function mn(){var s,l,c;if(p++,s=a,l=[],c=i.charAt(a),ye.test(c)?a++:(c=e,p===0&&_(Ce)),c!==e)for(;c!==e;)l.push(c),c=i.charAt(a),ye.test(c)?a++:(c=e,p===0&&_(Ce));else l=e;return l!==e?s=i.substring(s,a):s=l,p--,s===e&&(l=e,p===0&&_($t)),s}function _n(){var s,l,c;for(p++,s=a,l=[],c=i.charAt(a),Fe.test(c)?a++:(c=e,p===0&&_(Ve));c!==e;)l.push(c),c=i.charAt(a),Fe.test(c)?a++:(c=e,p===0&&_(Ve));return s=i.substring(s,a),p--,l=e,p===0&&_(Tt),s}function vn(){var s,l,c;return s=a,l=st(),L(),c=Cn(),c===e&&(c=null),L(),s=sn(l,c),s}function st(){var s,l,c,v;for(s=a,l=Se(),l===e&&(l=null),c=[],v=ot();v!==e;)c.push(v),v=ot();return s=on(l,c),s}function ot(){var s,l,c,v,x,A,Y,de;if(s=a,L(),bn(),L(),l=xn(),l!==e){for(c=wn(),c===e&&(c=null),v=[],x=at();x!==e;)v.push(x),x=at();for(x=L(),A=Se(),A===e&&(A=null),Y=[],de=lt();de!==e;)Y.push(de),de=lt();s=an(l,c,v,A,Y)}else a=s,s=e;return s}function bn(){var s,l,c,v,x,A;for(p++,s=a,l=[],c=i.charAt(a),he.test(c)?a++:(c=e,p===0&&_(fe));c!==e;)l.push(c),c=i.charAt(a),he.test(c)?a++:(c=e,p===0&&_(fe));if(i.charCodeAt(a)===46?(c=d,a++):(c=e,p===0&&_(It)),c!==e){for(v=L(),x=[],A=i.charAt(a),je.test(A)?a++:(A=e,p===0&&_(We));A!==e;)x.push(A),A=i.charAt(a),je.test(A)?a++:(A=e,p===0&&_(We));l=[l,c,v,x],s=l}else a=s,s=e;return p--,s===e&&(l=e,p===0&&_(Mt)),s}function xn(){var s,l,c,v,x,A;if(p++,s=a,l=a,i.substr(a,5)===m?(c=m,a+=5):(c=e,p===0&&_(qt)),c===e&&(i.substr(a,3)===w?(c=w,a+=3):(c=e,p===0&&_(Nt)),c===e&&(i.substr(a,5)===g?(c=g,a+=5):(c=e,p===0&&_(Ot)),c===e&&(i.substr(a,3)===b?(c=b,a+=3):(c=e,p===0&&_(Lt)),c===e))))if(c=a,v=i.charAt(a),ye.test(v)?a++:(v=e,p===0&&_(Ce)),v!==e){if(x=[],A=i.charAt(a),Be.test(A)?a++:(A=e,p===0&&_(Ye)),A!==e)for(;A!==e;)x.push(A),A=i.charAt(a),Be.test(A)?a++:(A=e,p===0&&_(Ye));else x=e;x!==e?(v=[v,x],c=v):(a=c,c=e)}else a=c,c=e;return c!==e?(v=i.charAt(a),Ct.test(v)?a++:(v=e,p===0&&_(Kt)),v===e&&(v=null),c=[c,v],l=c):(a=l,l=e),l!==e?s=i.substring(s,a):s=l,p--,s===e&&(l=e,p===0&&_(Pt)),s}function wn(){var s,l,c;for(p++,s=a,l=[],c=i.charAt(a),Ue.test(c)?a++:(c=e,p===0&&_(Ze));c!==e;)l.push(c),l.length>=2?c=e:(c=i.charAt(a),Ue.test(c)?a++:(c=e,p===0&&_(Ze)));return l.length<1?(a=s,s=e):s=l,p--,s===e&&(l=e,p===0&&_(Dt)),s}function at(){var s,l,c,v,x;if(p++,s=a,L(),i.charCodeAt(a)===36?(l=S,a++):(l=e,p===0&&_(Ft)),l!==e){if(c=a,v=[],x=i.charAt(a),he.test(x)?a++:(x=e,p===0&&_(fe)),x!==e)for(;x!==e;)v.push(x),x=i.charAt(a),he.test(x)?a++:(x=e,p===0&&_(fe));else v=e;v!==e?c=i.substring(c,a):c=v,c!==e?s=ln(c):(a=s,s=e)}else a=s,s=e;return p--,s===e&&p===0&&_(Rt),s}function Se(){var s;return s=kn(),s===e&&(s=yn()),s}function kn(){var s,l,c,v,x;if(p++,s=a,i.charCodeAt(a)===123?(l=$,a++):(l=e,p===0&&_(Bt)),l!==e){for(c=a,v=[],x=i.charAt(a),ze.test(x)?a++:(x=e,p===0&&_(Je));x!==e;)v.push(x),x=i.charAt(a),ze.test(x)?a++:(x=e,p===0&&_(Je));c=i.substring(c,a),i.charCodeAt(a)===125?(v=U,a++):(v=e,p===0&&_(Ut)),v!==e?s=cn(c):(a=s,s=e)}else a=s,s=e;return p--,s===e&&(l=e,p===0&&_(jt)),s}function yn(){var s,l,c,v,x;if(p++,s=a,i.charCodeAt(a)===59?(l=we,a++):(l=e,p===0&&_(Ht)),l!==e){for(c=a,v=[],x=i.charAt(a),He.test(x)?a++:(x=e,p===0&&_(Xe));x!==e;)v.push(x),x=i.charAt(a),He.test(x)?a++:(x=e,p===0&&_(Xe));c=i.substring(c,a),s=hn(c)}else a=s,s=e;return p--,s===e&&(l=e,p===0&&_(zt)),s}function lt(){var s,l,c,v;return p++,s=a,L(),i.charCodeAt(a)===40?(l=ke,a++):(l=e,p===0&&_(Gt)),l!==e?(c=st(),c!==e?(L(),i.charCodeAt(a)===41?(v=kt,a++):(v=e,p===0&&_(Vt)),v!==e?s=fn(c):(a=s,s=e)):(a=s,s=e)):(a=s,s=e),p--,s===e&&p===0&&_(Qt),s}function Cn(){var s,l,c;return p++,s=a,i.substr(a,3)===Ke?(l=Ke,a+=3):(l=e,p===0&&_(Yt)),l===e&&(i.substr(a,3)===De?(l=De,a+=3):(l=e,p===0&&_(Zt)),l===e&&(i.substr(a,7)===Re?(l=Re,a+=7):(l=e,p===0&&_(Jt)),l===e&&(i.charCodeAt(a)===42?(l=yt,a++):(l=e,p===0&&_(Xt))))),l!==e?(L(),c=Se(),c===e&&(c=null),s=un(l,c)):(a=s,s=e),p--,s===e&&(l=e,p===0&&_(Wt)),s}function L(){var s,l;for(p++,s=[],l=i.charAt(a),Qe.test(l)?a++:(l=e,p===0&&_(et));l!==e;)s.push(l),l=i.charAt(a),Qe.test(l)?a++:(l=e,p===0&&_(et));return p--,l=e,p===0&&_(en),s}if(se=o(),t.peg$library)return{peg$result:se,peg$currPos:a,peg$FAILED:e,peg$maxFailExpected:ue,peg$maxFailPos:F};if(se!==e&&a===i.length)return se;throw se!==e&&a<i.length&&_(dn()),pn(ue,F<i.length?i.charAt(F):null,F<i.length?nt(F,F+1):nt(F,F))}var ge=0xffffffffffffffffn;function Ae(i,t){return(i<<t|i>>64n-t)&0xffffffffffffffffn}function ct(i,t){return i*t&ge}function In(i){return function(){let t=BigInt(i&ge),e=BigInt(i>>64n&ge),n=ct(Ae(ct(t,5n),7n),9n);return e^=t,t=(Ae(t,24n)^e^e<<16n)&ge,e=Ae(e,37n),i=e<<64n|t,n}}var ve=In(0xa187eb39cdcaed8f31c4b365b102e01en),Pn=Array.from({length:2},()=>Array.from({length:6},()=>Array.from({length:128},()=>ve()))),qn=Array.from({length:8},()=>ve()),Nn=Array.from({length:16},()=>ve()),$e=ve(),O="w",K="b",T="p",qe="n",me="b",ae="r",G="q",M="k",Te="rnbqkbnr/pppppppp/8/8/8/8/PPPPPPPP/RNBQKBNR w KQkq - 0 1",ne=class{color;from;to;piece;captured;promotion;flags;san;lan;before;after;constructor(t,e){let{color:n,piece:r,from:o,to:f,flags:h,captured:u,promotion:d}=e,m=P(o),w=P(f);this.color=n,this.piece=r,this.from=m,this.to=w,this.san=t._moveToSan(e,t._moves({legal:!0})),this.lan=m+w,this.before=t.fen(),t._makeMove(e),this.after=t.fen(),t._undoMove(),this.flags="";for(let g in y)y[g]&h&&(this.flags+=Z[g]);u&&(this.captured=u),d&&(this.promotion=d,this.lan+=d)}isCapture(){return this.flags.indexOf(Z.CAPTURE)>-1}isPromotion(){return this.flags.indexOf(Z.PROMOTION)>-1}isEnPassant(){return this.flags.indexOf(Z.EP_CAPTURE)>-1}isKingsideCastle(){return this.flags.indexOf(Z.KSIDE_CASTLE)>-1}isQueensideCastle(){return this.flags.indexOf(Z.QSIDE_CASTLE)>-1}isBigPawn(){return this.flags.indexOf(Z.BIG_PAWN)>-1}},q=-1,Z={NORMAL:"n",CAPTURE:"c",BIG_PAWN:"b",EP_CAPTURE:"e",PROMOTION:"p",KSIDE_CASTLE:"k",QSIDE_CASTLE:"q",NULL_MOVE:"-"};var y={NORMAL:1,CAPTURE:2,BIG_PAWN:4,EP_CAPTURE:8,PROMOTION:16,KSIDE_CASTLE:32,QSIDE_CASTLE:64,NULL_MOVE:128},Ne={Event:"?",Site:"?",Date:"????.??.??",Round:"?",White:"?",Black:"?",Result:"*"},On={WhiteTitle:null,BlackTitle:null,WhiteElo:null,BlackElo:null,WhiteUSCF:null,BlackUSCF:null,WhiteNA:null,BlackNA:null,WhiteType:null,BlackType:null,EventDate:null,EventSponsor:null,Section:null,Stage:null,Board:null,Opening:null,Variation:null,SubVariation:null,ECO:null,NIC:null,Time:null,UTCTime:null,UTCDate:null,TimeControl:null,SetUp:null,FEN:null,Termination:null,Annotator:null,Mode:null,PlyCount:null},Ln={...Ne,...On},k={a8:0,b8:1,c8:2,d8:3,e8:4,f8:5,g8:6,h8:7,a7:16,b7:17,c7:18,d7:19,e7:20,f7:21,g7:22,h7:23,a6:32,b6:33,c6:34,d6:35,e6:36,f6:37,g6:38,h6:39,a5:48,b5:49,c5:50,d5:51,e5:52,f5:53,g5:54,h5:55,a4:64,b4:65,c4:66,d4:67,e4:68,f4:69,g4:70,h4:71,a3:80,b3:81,c3:82,d3:83,e3:84,f3:85,g3:86,h3:87,a2:96,b2:97,c2:98,d2:99,e2:100,f2:101,g2:102,h2:103,a1:112,b1:113,c1:114,d1:115,e1:116,f1:117,g1:118,h1:119},Me={b:[16,32,17,15],w:[-16,-32,-17,-15]},ht={n:[-18,-33,-31,-14,18,33,31,14],b:[-17,-15,17,15],r:[-16,1,16,-1],q:[-17,-16,-15,1,17,16,15,-1],k:[-17,-16,-15,1,17,16,15,-1]},Kn=[20,0,0,0,0,0,0,24,0,0,0,0,0,0,20,0,0,20,0,0,0,0,0,24,0,0,0,0,0,20,0,0,0,0,20,0,0,0,0,24,0,0,0,0,20,0,0,0,0,0,0,20,0,0,0,24,0,0,0,20,0,0,0,0,0,0,0,0,20,0,0,24,0,0,20,0,0,0,0,0,0,0,0,0,0,20,2,24,2,20,0,0,0,0,0,0,0,0,0,0,0,2,53,56,53,2,0,0,0,0,0,0,24,24,24,24,24,24,56,0,56,24,24,24,24,24,24,0,0,0,0,0,0,2,53,56,53,2,0,0,0,0,0,0,0,0,0,0,0,20,2,24,2,20,0,0,0,0,0,0,0,0,0,0,20,0,0,24,0,0,20,0,0,0,0,0,0,0,0,20,0,0,0,24,0,0,0,20,0,0,0,0,0,0,20,0,0,0,0,24,0,0,0,0,20,0,0,0,0,20,0,0,0,0,0,24,0,0,0,0,0,20,0,0,20,0,0,0,0,0,0,24,0,0,0,0,0,0,20],Dn=[17,0,0,0,0,0,0,16,0,0,0,0,0,0,15,0,0,17,0,0,0,0,0,16,0,0,0,0,0,15,0,0,0,0,17,0,0,0,0,16,0,0,0,0,15,0,0,0,0,0,0,17,0,0,0,16,0,0,0,15,0,0,0,0,0,0,0,0,17,0,0,16,0,0,15,0,0,0,0,0,0,0,0,0,0,17,0,16,0,15,0,0,0,0,0,0,0,0,0,0,0,0,17,16,15,0,0,0,0,0,0,0,1,1,1,1,1,1,1,0,-1,-1,-1,-1,-1,-1,-1,0,0,0,0,0,0,0,-15,-16,-17,0,0,0,0,0,0,0,0,0,0,0,0,-15,0,-16,0,-17,0,0,0,0,0,0,0,0,0,0,-15,0,0,-16,0,0,-17,0,0,0,0,0,0,0,0,-15,0,0,0,-16,0,0,0,-17,0,0,0,0,0,0,-15,0,0,0,0,-16,0,0,0,0,-17,0,0,0,0,-15,0,0,0,0,0,-16,0,0,0,0,0,-17,0,0,-15,0,0,0,0,0,0,-16,0,0,0,0,0,0,-17],Rn={p:1,n:2,b:4,r:8,q:16,k:32},Fn="pnbrqkPNBRQK",ft=[qe,me,ae,G],jn=7,Bn=6,Un=1,zn=0,pe={[M]:y.KSIDE_CASTLE,[G]:y.QSIDE_CASTLE},H={w:[{square:k.a1,flag:y.QSIDE_CASTLE},{square:k.h1,flag:y.KSIDE_CASTLE}],b:[{square:k.a8,flag:y.QSIDE_CASTLE},{square:k.h8,flag:y.KSIDE_CASTLE}]},Hn={b:Un,w:Bn},Ie="--";function J(i){return i>>4}function le(i){return i&15}function dt(i){return"0123456789".indexOf(i)!==-1}function P(i){let t=le(i),e=J(i);return"abcdefgh".substring(t,t+1)+"87654321".substring(e,e+1)}function oe(i){return i===O?K:O}function Qn(i){let t=i.split(/\s+/);if(t.length!==6)return{ok:!1,error:"Invalid FEN: must contain six space-delimited fields"};let e=parseInt(t[5],10);if(isNaN(e)||e<=0)return{ok:!1,error:"Invalid FEN: move number must be a positive integer"};let n=parseInt(t[4],10);if(isNaN(n)||n<0)return{ok:!1,error:"Invalid FEN: half move counter number must be a non-negative integer"};if(!/^(-|[abcdefgh][36])$/.test(t[3]))return{ok:!1,error:"Invalid FEN: en-passant square is invalid"};if(/[^kKqQ-]/.test(t[2]))return{ok:!1,error:"Invalid FEN: castling availability is invalid"};if(!/^(w|b)$/.test(t[1]))return{ok:!1,error:"Invalid FEN: side-to-move is invalid"};let r=t[0].split("/");if(r.length!==8)return{ok:!1,error:"Invalid FEN: piece data does not contain 8 '/'-delimited rows"};for(let f=0;f<r.length;f++){let h=0,u=!1;for(let d=0;d<r[f].length;d++)if(dt(r[f][d])){if(u)return{ok:!1,error:"Invalid FEN: piece data is invalid (consecutive number)"};h+=parseInt(r[f][d],10),u=!0}else{if(!/^[prnbqkPRNBQK]$/.test(r[f][d]))return{ok:!1,error:"Invalid FEN: piece data is invalid (invalid piece)"};h+=1,u=!1}if(h!==8)return{ok:!1,error:"Invalid FEN: piece data is invalid (too many squares in rank)"}}if(t[3][1]=="3"&&t[1]=="w"||t[3][1]=="6"&&t[1]=="b")return{ok:!1,error:"Invalid FEN: illegal en-passant square"};let o=[{color:"white",regex:/K/g},{color:"black",regex:/k/g}];for(let{color:f,regex:h}of o){if(!h.test(t[0]))return{ok:!1,error:`Invalid FEN: missing ${f} king`};if((t[0].match(h)||[]).length>1)return{ok:!1,error:`Invalid FEN: too many ${f} kings`}}return Array.from(r[0]+r[7]).some(f=>f.toUpperCase()==="P")?{ok:!1,error:"Invalid FEN: some pawns are on the edge rows"}:{ok:!0}}function Gn(i,t){let e=i.from,n=i.to,r=i.piece,o=0,f=0,h=0;for(let u=0,d=t.length;u<d;u++){let m=t[u].from,w=t[u].to,g=t[u].piece;r===g&&e!==m&&n===w&&(o++,J(e)===J(m)&&f++,le(e)===le(m)&&h++)}return o>0?f>0&&h>0?P(e):h>0?P(e).charAt(1):P(e).charAt(0):""}function Q(i,t,e,n,r,o=void 0,f=y.NORMAL){let h=J(n);if(r===T&&(h===jn||h===zn))for(let u=0;u<ft.length;u++){let d=ft[u];i.push({color:t,from:e,to:n,piece:r,captured:o,promotion:d,flags:f|y.PROMOTION})}else i.push({color:t,from:e,to:n,piece:r,captured:o,flags:f})}function ut(i){let t=i.charAt(0);return t>="a"&&t<="h"?i.match(/[a-h]\d.*[a-h]\d/)?void 0:T:(t=t.toLowerCase(),t==="o"?M:t)}function Pe(i){return i.replace(/=/,"").replace(/[+#]?[?!]*$/,"")}var _e=class{_board=new Array(128);_turn=O;_header={};_kings={w:q,b:q};_epSquare=-1;_halfMoves=0;_moveNumber=0;_history=[];_comments={};_castling={w:0,b:0};_hash=0n;_positionCount=new Map;constructor(t=Te,{skipValidation:e=!1}={}){this.load(t,{skipValidation:e})}clear({preserveHeaders:t=!1}={}){this._board=new Array(128),this._kings={w:q,b:q},this._turn=O,this._castling={w:0,b:0},this._epSquare=q,this._halfMoves=0,this._moveNumber=1,this._history=[],this._comments={},this._header=t?this._header:{...Ln},this._hash=this._computeHash(),this._positionCount=new Map,this._header.SetUp=null,this._header.FEN=null}load(t,{skipValidation:e=!1,preserveHeaders:n=!1}={}){let r=t.split(/\s+/);if(r.length>=2&&r.length<6){let h=["-","-","0","1"];t=r.concat(h.slice(-(6-r.length))).join(" ")}if(r=t.split(/\s+/),!e){let{ok:h,error:u}=Qn(t);if(!h)throw new Error(u)}let o=r[0],f=0;this.clear({preserveHeaders:n});for(let h=0;h<o.length;h++){let u=o.charAt(h);if(u==="/")f+=8;else if(dt(u))f+=parseInt(u,10);else{let d=u<"a"?O:K;this._put({type:u.toLowerCase(),color:d},P(f)),f++}}this._turn=r[1],r[2].indexOf("K")>-1&&(this._castling.w|=y.KSIDE_CASTLE),r[2].indexOf("Q")>-1&&(this._castling.w|=y.QSIDE_CASTLE),r[2].indexOf("k")>-1&&(this._castling.b|=y.KSIDE_CASTLE),r[2].indexOf("q")>-1&&(this._castling.b|=y.QSIDE_CASTLE),this._epSquare=r[3]==="-"?q:k[r[3]],this._halfMoves=parseInt(r[4],10),this._moveNumber=parseInt(r[5],10),this._hash=this._computeHash(),this._updateSetup(t),this._incPositionCount()}fen({forceEnpassantSquare:t=!1}={}){let e=0,n="";for(let f=k.a8;f<=k.h1;f++){if(this._board[f]){e>0&&(n+=e,e=0);let{color:h,type:u}=this._board[f];n+=h===O?u.toUpperCase():u.toLowerCase()}else e++;f+1&136&&(e>0&&(n+=e),f!==k.h1&&(n+="/"),e=0,f+=8)}let r="";this._castling[O]&y.KSIDE_CASTLE&&(r+="K"),this._castling[O]&y.QSIDE_CASTLE&&(r+="Q"),this._castling[K]&y.KSIDE_CASTLE&&(r+="k"),this._castling[K]&y.QSIDE_CASTLE&&(r+="q"),r=r||"-";let o="-";if(this._epSquare!==q)if(t)o=P(this._epSquare);else{let f=this._epSquare+(this._turn===O?16:-16),h=[f+1,f-1];for(let u of h){if(u&136)continue;let d=this._turn;if(this._board[u]?.color===d&&this._board[u]?.type===T){this._makeMove({color:d,from:u,to:this._epSquare,piece:T,captured:T,flags:y.EP_CAPTURE});let m=!this._isKingAttacked(d);if(this._undoMove(),m){o=P(this._epSquare);break}}}}return[n,this._turn,r,o,this._halfMoves,this._moveNumber].join(" ")}_pieceKey(t){if(!this._board[t])return 0n;let{color:e,type:n}=this._board[t],r={w:0,b:1}[e],o={p:0,n:1,b:2,r:3,q:4,k:5}[n];return Pn[r][o][t]}_epKey(){return this._epSquare===q?0n:qn[this._epSquare&7]}_castlingKey(){let t=this._castling.w>>5|this._castling.b>>3;return Nn[t]}_computeHash(){let t=0n;for(let e=k.a8;e<=k.h1;e++){if(e&136){e+=7;continue}this._board[e]&&(t^=this._pieceKey(e))}return t^=this._epKey(),t^=this._castlingKey(),this._turn==="b"&&(t^=$e),t}_updateSetup(t){this._history.length>0||(t!==Te?(this._header.SetUp="1",this._header.FEN=t):(this._header.SetUp=null,this._header.FEN=null))}reset(){this.load(Te)}get(t){return this._board[k[t]]}findPiece(t){let e=[];for(let n=k.a8;n<=k.h1;n++){if(n&136){n+=7;continue}!this._board[n]||this._board[n]?.color!==t.color||this._board[n].color===t.color&&this._board[n].type===t.type&&e.push(P(n))}return e}put({type:t,color:e},n){return this._put({type:t,color:e},n)?(this._updateCastlingRights(),this._updateEnPassantSquare(),this._updateSetup(this.fen()),!0):!1}_set(t,e){this._hash^=this._pieceKey(t),this._board[t]=e,this._hash^=this._pieceKey(t)}_put({type:t,color:e},n){if(Fn.indexOf(t.toLowerCase())===-1||!(n in k))return!1;let r=k[n];if(t==M&&!(this._kings[e]==q||this._kings[e]==r))return!1;let o=this._board[r];return o&&o.type===M&&(this._kings[o.color]=q),this._set(r,{type:t,color:e}),t===M&&(this._kings[e]=r),!0}_clear(t){this._hash^=this._pieceKey(t),delete this._board[t]}remove(t){let e=this.get(t);return this._clear(k[t]),e&&e.type===M&&(this._kings[e.color]=q),this._updateCastlingRights(),this._updateEnPassantSquare(),this._updateSetup(this.fen()),e}_updateCastlingRights(){this._hash^=this._castlingKey();let t=this._board[k.e1]?.type===M&&this._board[k.e1]?.color===O,e=this._board[k.e8]?.type===M&&this._board[k.e8]?.color===K;(!t||this._board[k.a1]?.type!==ae||this._board[k.a1]?.color!==O)&&(this._castling.w&=-65),(!t||this._board[k.h1]?.type!==ae||this._board[k.h1]?.color!==O)&&(this._castling.w&=-33),(!e||this._board[k.a8]?.type!==ae||this._board[k.a8]?.color!==K)&&(this._castling.b&=-65),(!e||this._board[k.h8]?.type!==ae||this._board[k.h8]?.color!==K)&&(this._castling.b&=-33),this._hash^=this._castlingKey()}_updateEnPassantSquare(){if(this._epSquare===q)return;let t=this._epSquare+(this._turn===O?-16:16),e=this._epSquare+(this._turn===O?16:-16),n=[e+1,e-1];if(this._board[t]!==null||this._board[this._epSquare]!==null||this._board[e]?.color!==oe(this._turn)||this._board[e]?.type!==T){this._hash^=this._epKey(),this._epSquare=q;return}let r=o=>!(o&136)&&this._board[o]?.color===this._turn&&this._board[o]?.type===T;n.some(r)||(this._hash^=this._epKey(),this._epSquare=q)}_attacked(t,e,n){let r=[];for(let o=k.a8;o<=k.h1;o++){if(o&136){o+=7;continue}if(this._board[o]===void 0||this._board[o].color!==t)continue;let f=this._board[o],h=o-e;if(h===0)continue;let u=h+119;if(Kn[u]&Rn[f.type]){if(f.type===T){if(h>0&&f.color===O||h<=0&&f.color===K)if(n)r.push(P(o));else return!0;continue}if(f.type==="n"||f.type==="k")if(n){r.push(P(o));continue}else return!0;let d=Dn[u],m=o+d,w=!1;for(;m!==e;){if(this._board[m]!=null){w=!0;break}m+=d}if(!w)if(n){r.push(P(o));continue}else return!0}}return n?r:!1}attackers(t,e){return e?this._attacked(e,k[t],!0):this._attacked(this._turn,k[t],!0)}_isKingAttacked(t){let e=this._kings[t];return e===-1?!1:this._attacked(oe(t),e)}hash(){return this._hash.toString(16)}isAttacked(t,e){return this._attacked(e,k[t])}isCheck(){return this._isKingAttacked(this._turn)}inCheck(){return this.isCheck()}isCheckmate(){return this.isCheck()&&this._moves().length===0}isStalemate(){return!this.isCheck()&&this._moves().length===0}isInsufficientMaterial(){let t={b:0,n:0,r:0,q:0,k:0,p:0},e=[],n=0,r=0;for(let o=k.a8;o<=k.h1;o++){if(r=(r+1)%2,o&136){o+=7;continue}let f=this._board[o];f&&(t[f.type]=f.type in t?t[f.type]+1:1,f.type===me&&e.push(r),n++)}if(n===2)return!0;if(n===3&&(t[me]===1||t[qe]===1))return!0;if(n===t[me]+2){let o=0,f=e.length;for(let h=0;h<f;h++)o+=e[h];if(o===0||o===f)return!0}return!1}isThreefoldRepetition(){return this._getPositionCount(this._hash)>=3}isDrawByFiftyMoves(){return this._halfMoves>=100}isDraw(){return this.isDrawByFiftyMoves()||this.isStalemate()||this.isInsufficientMaterial()||this.isThreefoldRepetition()}isGameOver(){return this.isCheckmate()||this.isDraw()}moves({verbose:t=!1,square:e=void 0,piece:n=void 0}={}){let r=this._moves({square:e,piece:n});return t?r.map(o=>new ne(this,o)):r.map(o=>this._moveToSan(o,r))}_moves({legal:t=!0,piece:e=void 0,square:n=void 0}={}){let r=n?n.toLowerCase():void 0,o=e?.toLowerCase(),f=[],h=this._turn,u=oe(h),d=k.a8,m=k.h1,w=!1;if(r)if(r in k)d=m=k[r],w=!0;else return[];for(let b=d;b<=m;b++){if(b&136){b+=7;continue}if(!this._board[b]||this._board[b].color===u)continue;let{type:S}=this._board[b],$;if(S===T){if(o&&o!==S)continue;$=b+Me[h][0],this._board[$]||(Q(f,h,b,$,T),$=b+Me[h][1],Hn[h]===J(b)&&!this._board[$]&&Q(f,h,b,$,T,void 0,y.BIG_PAWN));for(let U=2;U<4;U++)$=b+Me[h][U],!($&136)&&(this._board[$]?.color===u?Q(f,h,b,$,T,this._board[$].type,y.CAPTURE):$===this._epSquare&&Q(f,h,b,$,T,T,y.EP_CAPTURE))}else{if(o&&o!==S)continue;for(let U=0,we=ht[S].length;U<we;U++){let ke=ht[S][U];for($=b;$+=ke,!($&136);){if(!this._board[$])Q(f,h,b,$,S);else{if(this._board[$].color===h)break;Q(f,h,b,$,S,this._board[$].type,y.CAPTURE);break}if(S===qe||S===M)break}}}}if((o===void 0||o===M)&&(!w||m===this._kings[h])){if(this._castling[h]&y.KSIDE_CASTLE){let b=this._kings[h],S=b+2;!this._board[b+1]&&!this._board[S]&&!this._attacked(u,this._kings[h])&&!this._attacked(u,b+1)&&!this._attacked(u,S)&&Q(f,h,this._kings[h],S,M,void 0,y.KSIDE_CASTLE)}if(this._castling[h]&y.QSIDE_CASTLE){let b=this._kings[h],S=b-2;!this._board[b-1]&&!this._board[b-2]&&!this._board[b-3]&&!this._attacked(u,this._kings[h])&&!this._attacked(u,b-1)&&!this._attacked(u,S)&&Q(f,h,this._kings[h],S,M,void 0,y.QSIDE_CASTLE)}}if(!t||this._kings[h]===-1)return f;let g=[];for(let b=0,S=f.length;b<S;b++)this._makeMove(f[b]),this._isKingAttacked(h)||g.push(f[b]),this._undoMove();return g}move(t,{strict:e=!1}={}){let n=null;if(typeof t=="string")n=this._moveFromSan(t,e);else if(t===null)n=this._moveFromSan(Ie,e);else if(typeof t=="object"){let o=this._moves();for(let f=0,h=o.length;f<h;f++)if(t.from===P(o[f].from)&&t.to===P(o[f].to)&&(!("promotion"in o[f])||t.promotion===o[f].promotion)){n=o[f];break}}if(!n)throw typeof t=="string"?new Error(`Invalid move: ${t}`):new Error(`Invalid move: ${JSON.stringify(t)}`);if(this.isCheck()&&n.flags&y.NULL_MOVE)throw new Error("Null move not allowed when in check");let r=new ne(this,n);return this._makeMove(n),this._incPositionCount(),r}_push(t){this._history.push({move:t,kings:{b:this._kings.b,w:this._kings.w},turn:this._turn,castling:{b:this._castling.b,w:this._castling.w},epSquare:this._epSquare,halfMoves:this._halfMoves,moveNumber:this._moveNumber})}_movePiece(t,e){this._hash^=this._pieceKey(t),this._board[e]=this._board[t],delete this._board[t],this._hash^=this._pieceKey(e)}_makeMove(t){let e=this._turn,n=oe(e);if(this._push(t),t.flags&y.NULL_MOVE){e===K&&this._moveNumber++,this._halfMoves++,this._turn=n,this._epSquare=q;return}if(this._hash^=this._epKey(),this._hash^=this._castlingKey(),t.captured&&(this._hash^=this._pieceKey(t.to)),this._movePiece(t.from,t.to),t.flags&y.EP_CAPTURE&&(this._turn===K?this._clear(t.to-16):this._clear(t.to+16)),t.promotion&&(this._clear(t.to),this._set(t.to,{type:t.promotion,color:e})),this._board[t.to].type===M){if(this._kings[e]=t.to,t.flags&y.KSIDE_CASTLE){let r=t.to-1,o=t.to+1;this._movePiece(o,r)}else if(t.flags&y.QSIDE_CASTLE){let r=t.to+1,o=t.to-2;this._movePiece(o,r)}this._castling[e]=0}if(this._castling[e]){for(let r=0,o=H[e].length;r<o;r++)if(t.from===H[e][r].square&&this._castling[e]&H[e][r].flag){this._castling[e]^=H[e][r].flag;break}}if(this._castling[n]){for(let r=0,o=H[n].length;r<o;r++)if(t.to===H[n][r].square&&this._castling[n]&H[n][r].flag){this._castling[n]^=H[n][r].flag;break}}if(this._hash^=this._castlingKey(),t.flags&y.BIG_PAWN){let r;e===K?r=t.to-16:r=t.to+16,!(t.to-1&136)&&this._board[t.to-1]?.type===T&&this._board[t.to-1]?.color===n||!(t.to+1&136)&&this._board[t.to+1]?.type===T&&this._board[t.to+1]?.color===n?(this._epSquare=r,this._hash^=this._epKey()):this._epSquare=q}else this._epSquare=q;t.piece===T?this._halfMoves=0:t.flags&(y.CAPTURE|y.EP_CAPTURE)?this._halfMoves=0:this._halfMoves++,e===K&&this._moveNumber++,this._turn=n,this._hash^=$e}undo(){let t=this._hash,e=this._undoMove();if(e){let n=new ne(this,e);return this._decPositionCount(t),n}return null}_undoMove(){let t=this._history.pop();if(t===void 0)return null;this._hash^=this._epKey(),this._hash^=this._castlingKey();let e=t.move;this._kings=t.kings,this._turn=t.turn,this._castling=t.castling,this._epSquare=t.epSquare,this._halfMoves=t.halfMoves,this._moveNumber=t.moveNumber,this._hash^=this._epKey(),this._hash^=this._castlingKey(),this._hash^=$e;let n=this._turn,r=oe(n);if(e.flags&y.NULL_MOVE)return e;if(this._movePiece(e.to,e.from),e.piece&&(this._clear(e.from),this._set(e.from,{type:e.piece,color:n})),e.captured)if(e.flags&y.EP_CAPTURE){let o;n===K?o=e.to-16:o=e.to+16,this._set(o,{type:T,color:r})}else this._set(e.to,{type:e.captured,color:r});if(e.flags&(y.KSIDE_CASTLE|y.QSIDE_CASTLE)){let o,f;e.flags&y.KSIDE_CASTLE?(o=e.to+1,f=e.to-1):(o=e.to-2,f=e.to+1),this._movePiece(f,o)}return e}pgn({newline:t=`
`,maxWidth:e=0}={}){let n=[],r=!1;for(let g in this._header)this._header[g]&&n.push(`[${g} "${this._header[g]}"]`+t),r=!0;r&&this._history.length&&n.push(t);let o=g=>{let b=this._comments[this.fen()];if(typeof b<"u"){let S=g.length>0?" ":"";g=`${g}${S}{${b}}`}return g},f=[];for(;this._history.length>0;)f.push(this._undoMove());let h=[],u="";for(f.length===0&&h.push(o(""));f.length>0;){u=o(u);let g=f.pop();if(!g)break;if(!this._history.length&&g.color==="b"){let b=`${this._moveNumber}. ...`;u=u?`${u} ${b}`:b}else g.color==="w"&&(u.length&&h.push(u),u=this._moveNumber+".");u=u+" "+this._moveToSan(g,this._moves({legal:!0})),this._makeMove(g)}if(u.length&&h.push(o(u)),h.push(this._header.Result||"*"),e===0)return n.join("")+h.join(" ");let d=function(){return n.length>0&&n[n.length-1]===" "?(n.pop(),!0):!1},m=function(g,b){for(let S of b.split(" "))if(S){if(g+S.length>e){for(;d();)g--;n.push(t),g=0}n.push(S),g+=S.length,n.push(" "),g++}return d()&&g--,g},w=0;for(let g=0;g<h.length;g++){if(w+h[g].length>e&&h[g].includes("{")){w=m(w,h[g]);continue}w+h[g].length>e&&g!==0?(n[n.length-1]===" "&&n.pop(),n.push(t),w=0):g!==0&&(n.push(" "),w++),n.push(h[g]),w+=h[g].length}return n.join("")}header(...t){for(let e=0;e<t.length;e+=2)typeof t[e]=="string"&&typeof t[e+1]=="string"&&(this._header[t[e]]=t[e+1]);return this._header}setHeader(t,e){return this._header[t]=e??Ne[t]??null,this.getHeaders()}removeHeader(t){return t in this._header?(this._header[t]=Ne[t]||null,!0):!1}getHeaders(){let t={};for(let[e,n]of Object.entries(this._header))n!==null&&(t[e]=n);return t}loadPgn(t,{strict:e=!1,newlineChar:n=`\r?
`}={}){n!==`\r?
`&&(t=t.replace(new RegExp(n,"g"),`
`));let r=Mn(t);this.reset();let o=r.headers,f="";for(let d in o)d.toLowerCase()==="fen"&&(f=o[d]),this.header(d,o[d]);if(!e)f&&this.load(f,{preserveHeaders:!0});else if(o.SetUp==="1"){if(!("FEN"in o))throw new Error("Invalid PGN: FEN tag must be supplied with SetUp tag");this.load(o.FEN,{preserveHeaders:!0})}let h=r.root;for(;h;){if(h.move){let d=this._moveFromSan(h.move,e);if(d==null)throw new Error(`Invalid move in PGN: ${h.move}`);this._makeMove(d),this._incPositionCount()}h.comment!==void 0&&(this._comments[this.fen()]=h.comment),h=h.variations[0]}let u=r.result;u&&Object.keys(this._header).length&&this._header.Result!==u&&this.setHeader("Result",u)}_moveToSan(t,e){let n="";if(t.flags&y.KSIDE_CASTLE)n="O-O";else if(t.flags&y.QSIDE_CASTLE)n="O-O-O";else{if(t.flags&y.NULL_MOVE)return Ie;if(t.piece!==T){let r=Gn(t,e);n+=t.piece.toUpperCase()+r}t.flags&(y.CAPTURE|y.EP_CAPTURE)&&(t.piece===T&&(n+=P(t.from)[0]),n+="x"),n+=P(t.to),t.promotion&&(n+="="+t.promotion.toUpperCase())}return this._makeMove(t),this.isCheck()&&(this.isCheckmate()?n+="#":n+="+"),this._undoMove(),n}_moveFromSan(t,e=!1){let n=Pe(t);if(e||(n==="0-0"?n="O-O":n==="0-0-0"&&(n="O-O-O")),n==Ie)return{color:this._turn,from:0,to:0,piece:"k",flags:y.NULL_MOVE};let r=ut(n),o=this._moves({legal:!0,piece:r});for(let g=0,b=o.length;g<b;g++)if(n===Pe(this._moveToSan(o[g],o)))return o[g];if(e)return null;let f,h,u,d,m,w=!1;if(h=n.match(/([pnbrqkPNBRQK])?([a-h][1-8])x?-?([a-h][1-8])([qrbnQRBN])?/),h?(f=h[1],u=h[2],d=h[3],m=h[4],u.length==1&&(w=!0)):(h=n.match(/([pnbrqkPNBRQK])?([a-h]?[1-8]?)x?-?([a-h][1-8])([qrbnQRBN])?/),h&&(f=h[1],u=h[2],d=h[3],m=h[4],u.length==1&&(w=!0))),r=ut(n),o=this._moves({legal:!0,piece:f||r}),!d)return null;for(let g=0,b=o.length;g<b;g++)if(u){if((!f||f.toLowerCase()==o[g].piece)&&k[u]==o[g].from&&k[d]==o[g].to&&(!m||m.toLowerCase()==o[g].promotion))return o[g];if(w){let S=P(o[g].from);if((!f||f.toLowerCase()==o[g].piece)&&k[d]==o[g].to&&(u==S[0]||u==S[1])&&(!m||m.toLowerCase()==o[g].promotion))return o[g]}}else if(n===Pe(this._moveToSan(o[g],o)).replace("x",""))return o[g];return null}ascii(){let t=`   +------------------------+
`;for(let e=k.a8;e<=k.h1;e++){if(le(e)===0&&(t+=" "+"87654321"[J(e)]+" |"),this._board[e]){let n=this._board[e].type,o=this._board[e].color===O?n.toUpperCase():n.toLowerCase();t+=" "+o+" "}else t+=" . ";e+1&136&&(t+=`|
`,e+=8)}return t+=`   +------------------------+
`,t+="     a  b  c  d  e  f  g  h",t}perft(t){let e=this._moves({legal:!1}),n=0,r=this._turn;for(let o=0,f=e.length;o<f;o++)this._makeMove(e[o]),this._isKingAttacked(r)||(t-1>0?n+=this.perft(t-1):n++),this._undoMove();return n}setTurn(t){return this._turn==t?!1:(this.move("--"),!0)}turn(){return this._turn}board(){let t=[],e=[];for(let n=k.a8;n<=k.h1;n++)this._board[n]==null?e.push(null):e.push({square:P(n),type:this._board[n].type,color:this._board[n].color}),n+1&136&&(t.push(e),e=[],n+=8);return t}squareColor(t){if(t in k){let e=k[t];return(J(e)+le(e))%2===0?"light":"dark"}return null}history({verbose:t=!1}={}){let e=[],n=[];for(;this._history.length>0;)e.push(this._undoMove());for(;;){let r=e.pop();if(!r)break;t?n.push(new ne(this,r)):n.push(this._moveToSan(r,this._moves())),this._makeMove(r)}return n}_getPositionCount(t){return this._positionCount.get(t)??0}_incPositionCount(){this._positionCount.set(this._hash,(this._positionCount.get(this._hash)??0)+1)}_decPositionCount(t){let e=this._positionCount.get(t)??0;e===1?this._positionCount.delete(t):this._positionCount.set(t,e-1)}_pruneComments(){let t=[],e={},n=r=>{r in this._comments&&(e[r]=this._comments[r])};for(;this._history.length>0;)t.push(this._undoMove());for(n(this.fen());;){let r=t.pop();if(!r)break;this._makeMove(r),n(this.fen())}this._comments=e}getComment(){return this._comments[this.fen()]}setComment(t){this._comments[this.fen()]=t.replace("{","[").replace("}","]")}deleteComment(){return this.removeComment()}removeComment(){let t=this._comments[this.fen()];return delete this._comments[this.fen()],t}getComments(){return this._pruneComments(),Object.keys(this._comments).map(t=>({fen:t,comment:this._comments[t]}))}deleteComments(){return this.removeComments()}removeComments(){return this._pruneComments(),Object.keys(this._comments).map(t=>{let e=this._comments[t];return delete this._comments[t],{fen:t,comment:e}})}setCastlingRights(t,e){for(let r of[M,G])e[r]!==void 0&&(e[r]?this._castling[t]|=pe[r]:this._castling[t]&=~pe[r]);this._updateCastlingRights();let n=this.getCastlingRights(t);return(e[M]===void 0||e[M]===n[M])&&(e[G]===void 0||e[G]===n[G])}getCastlingRights(t){return{[M]:(this._castling[t]&pe[M])!==0,[G]:(this._castling[t]&pe[G])!==0}}moveNumber(){return this._moveNumber}};var pt={"chess-rook":`<!-- @license lucide-static v1.85.0 - ISC -->
<svg
  class="lucide lucide-chess-rook"
  xmlns="http://www.w3.org/2000/svg"
  width="24"
  height="24"
  viewBox="0 0 24 24"
  fill="none"
  stroke="currentColor"
  stroke-width="2"
  stroke-linecap="round"
  stroke-linejoin="round"
>
  <path d="M5 20a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2v1a1 1 0 0 1-1 1H6a1 1 0 0 1-1-1z" />
  <path d="M10 2v2" />
  <path d="M14 2v2" />
  <path d="m17 18-1-9" />
  <path d="M6 2v5a2 2 0 0 0 2 2h8a2 2 0 0 0 2-2V2" />
  <path d="M6 4h12" />
  <path d="m7 18 1-9" />
</svg>
`,"volume-x":`<!-- @license lucide-static v1.85.0 - ISC -->
<svg
  class="lucide lucide-volume-x"
  xmlns="http://www.w3.org/2000/svg"
  width="24"
  height="24"
  viewBox="0 0 24 24"
  fill="none"
  stroke="currentColor"
  stroke-width="2"
  stroke-linecap="round"
  stroke-linejoin="round"
>
  <path d="M11 4.702a.7.7 0 0 0-1.203-.498L6.413 7.587A1.4 1.4 0 0 1 5.416 8H3a1 1 0 0 0-1 1v6a1 1 0 0 0 1 1h2.416a1.4 1.4 0 0 1 .997.413l3.383 3.384A.7.7 0 0 0 11 19.298z" />
  <path d="m16.5 14.5 5-5" />
  <path d="m16.5 9.5 5 5" />
</svg>
`,plus:`<!-- @license lucide-static v1.85.0 - ISC -->
<svg
  class="lucide lucide-plus"
  xmlns="http://www.w3.org/2000/svg"
  width="24"
  height="24"
  viewBox="0 0 24 24"
  fill="none"
  stroke="currentColor"
  stroke-width="2"
  stroke-linecap="round"
  stroke-linejoin="round"
>
  <path d="M5 12h14" />
  <path d="M12 5v14" />
</svg>
`,"users-round":`<!-- @license lucide-static v1.85.0 - ISC -->
<svg
  class="lucide lucide-users-round"
  xmlns="http://www.w3.org/2000/svg"
  width="24"
  height="24"
  viewBox="0 0 24 24"
  fill="none"
  stroke="currentColor"
  stroke-width="2"
  stroke-linecap="round"
  stroke-linejoin="round"
>
  <path d="M18 21a8 8 0 0 0-16 0" />
  <circle cx="10" cy="8" r="5" />
  <path d="M22 20c0-3.37-2-6.5-4-8a5 5 0 0 0-.45-8.3" />
</svg>
`,box:`<!-- @license lucide-static v1.85.0 - ISC -->
<svg
  class="lucide lucide-box"
  xmlns="http://www.w3.org/2000/svg"
  width="24"
  height="24"
  viewBox="0 0 24 24"
  fill="none"
  stroke="currentColor"
  stroke-width="2"
  stroke-linecap="round"
  stroke-linejoin="round"
>
  <path d="M21 8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16Z" />
  <path d="m3.3 7 8.7 5 8.7-5" />
  <path d="M12 22V12" />
</svg>
`,orbit:`<!-- @license lucide-static v1.85.0 - ISC -->
<svg
  class="lucide lucide-orbit"
  xmlns="http://www.w3.org/2000/svg"
  width="24"
  height="24"
  viewBox="0 0 24 24"
  fill="none"
  stroke="currentColor"
  stroke-width="2"
  stroke-linecap="round"
  stroke-linejoin="round"
>
  <path d="M20.341 6.484A10 10 0 0 1 10.266 21.85" />
  <path d="M3.659 17.516A10 10 0 0 1 13.74 2.152" />
  <circle cx="12" cy="12" r="3" />
  <circle cx="19" cy="5" r="2" />
  <circle cx="5" cy="19" r="2" />
</svg>
`,"rotate-cw":`<!-- @license lucide-static v1.85.0 - ISC -->
<svg
  class="lucide lucide-rotate-cw"
  xmlns="http://www.w3.org/2000/svg"
  width="24"
  height="24"
  viewBox="0 0 24 24"
  fill="none"
  stroke="currentColor"
  stroke-width="2"
  stroke-linecap="round"
  stroke-linejoin="round"
>
  <path d="M21 12a9 9 0 1 1-9-9c2.52 0 4.93 1 6.74 2.74L21 8" />
  <path d="M21 3v5h-5" />
</svg>
`,"notebook-pen":`<!-- @license lucide-static v1.85.0 - ISC -->
<svg
  class="lucide lucide-notebook-pen"
  xmlns="http://www.w3.org/2000/svg"
  width="24"
  height="24"
  viewBox="0 0 24 24"
  fill="none"
  stroke="currentColor"
  stroke-width="2"
  stroke-linecap="round"
  stroke-linejoin="round"
>
  <path d="M13.4 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-7.4" />
  <path d="M2 6h4" />
  <path d="M2 10h4" />
  <path d="M2 14h4" />
  <path d="M2 18h4" />
  <path d="M21.378 5.626a1 1 0 1 0-3.004-3.004l-5.01 5.012a2 2 0 0 0-.506.854l-.837 2.87a.5.5 0 0 0 .62.62l2.87-.837a2 2 0 0 0 .854-.506z" />
</svg>
`,"chess-knight":`<!-- @license lucide-static v1.85.0 - ISC -->
<svg
  class="lucide lucide-chess-knight"
  xmlns="http://www.w3.org/2000/svg"
  width="24"
  height="24"
  viewBox="0 0 24 24"
  fill="none"
  stroke="currentColor"
  stroke-width="2"
  stroke-linecap="round"
  stroke-linejoin="round"
>
  <path d="M5 20a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2v1a1 1 0 0 1-1 1H6a1 1 0 0 1-1-1z" />
  <path d="M16.5 18c1-2 2.5-5 2.5-9a7 7 0 0 0-7-7H6.635a1 1 0 0 0-.768 1.64L7 5l-2.32 5.802a2 2 0 0 0 .95 2.526l2.87 1.456" />
  <path d="m15 5 1.425-1.425" />
  <path d="m17 8 1.53-1.53" />
  <path d="M9.713 12.185 7 18" />
</svg>
`,"chess-pawn":`<!-- @license lucide-static v1.85.0 - ISC -->
<svg
  class="lucide lucide-chess-pawn"
  xmlns="http://www.w3.org/2000/svg"
  width="24"
  height="24"
  viewBox="0 0 24 24"
  fill="none"
  stroke="currentColor"
  stroke-width="2"
  stroke-linecap="round"
  stroke-linejoin="round"
>
  <path d="M5 20a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2v1a1 1 0 0 1-1 1H6a1 1 0 0 1-1-1z" />
  <path d="m14.5 10 1.5 8" />
  <path d="M7 10h10" />
  <path d="m8 18 1.5-8" />
  <circle cx="12" cy="6" r="4" />
</svg>
`,"undo-2":`<!-- @license lucide-static v1.85.0 - ISC -->
<svg
  class="lucide lucide-undo-2"
  xmlns="http://www.w3.org/2000/svg"
  width="24"
  height="24"
  viewBox="0 0 24 24"
  fill="none"
  stroke="currentColor"
  stroke-width="2"
  stroke-linecap="round"
  stroke-linejoin="round"
>
  <path d="M9 14 4 9l5-5" />
  <path d="M4 9h10.5a5.5 5.5 0 0 1 5.5 5.5a5.5 5.5 0 0 1-5.5 5.5H11" />
</svg>
`,"mouse-pointer-2":`<!-- @license lucide-static v1.85.0 - ISC -->
<svg
  class="lucide lucide-mouse-pointer-2"
  xmlns="http://www.w3.org/2000/svg"
  width="24"
  height="24"
  viewBox="0 0 24 24"
  fill="none"
  stroke="currentColor"
  stroke-width="2"
  stroke-linecap="round"
  stroke-linejoin="round"
>
  <path d="M4.037 4.688a.495.495 0 0 1 .651-.651l16 6.5a.5.5 0 0 1-.063.947l-6.124 1.58a2 2 0 0 0-1.438 1.435l-1.579 6.126a.5.5 0 0 1-.947.063z" />
</svg>
`,"volume-2":`<!-- @license lucide-static v1.85.0 - ISC -->
<svg
  class="lucide lucide-volume-2"
  xmlns="http://www.w3.org/2000/svg"
  width="24"
  height="24"
  viewBox="0 0 24 24"
  fill="none"
  stroke="currentColor"
  stroke-width="2"
  stroke-linecap="round"
  stroke-linejoin="round"
>
  <path d="M11 4.702a.705.705 0 0 0-1.203-.498L6.413 7.587A1.4 1.4 0 0 1 5.416 8H3a1 1 0 0 0-1 1v6a1 1 0 0 0 1 1h2.416a1.4 1.4 0 0 1 .997.413l3.383 3.384A.705.705 0 0 0 11 19.298z" />
  <path d="M16 9a5 5 0 0 1 0 6" />
  <path d="M19.364 18.364a9 9 0 0 0 0-12.728" />
</svg>
`,"grid-2x2":`<!-- @license lucide-static v1.85.0 - ISC -->
<svg
  class="lucide lucide-grid-2x2"
  xmlns="http://www.w3.org/2000/svg"
  width="24"
  height="24"
  viewBox="0 0 24 24"
  fill="none"
  stroke="currentColor"
  stroke-width="2"
  stroke-linecap="round"
  stroke-linejoin="round"
>
  <path d="M12 3v18" />
  <path d="M3 12h18" />
  <rect x="3" y="3" width="18" height="18" rx="2" />
</svg>
`};var C=i=>document.getElementById(i);function be(i,t){i.innerHTML=pt[t],i.firstElementChild.setAttribute("aria-hidden","true")}document.querySelectorAll("[data-icon]").forEach(i=>be(i,i.dataset.icon));var _t={club:{name:"Club green",tile:"#536d53",light:"#ebddbe",rim:"#394639"},walnut:{name:"Walnut",tile:"#986947",light:"#e5cda9",rim:"#503b30"},slate:{name:"Midnight slate",tile:"#54697a",light:"#e0e0d4",rim:"#36434c"}},Wn={p:"pawn",n:"knight",b:"bishop",r:"rook",q:"queen",k:"king"},Yn={p:"\u265F",n:"\u265E",b:"\u265D",r:"\u265C",q:"\u265B",k:"\u265A"},vt="flaskmate.club.v1",E=new _e,N=null,X="3d",ce="club",B=!1,z=!1,V=null,xe=!0,ee="e2",Oe=null,re=null;try{let i=JSON.parse(localStorage.getItem(vt));i&&(i.pgn&&E.loadPgn(i.pgn),Object.hasOwn(_t,i.finish)&&(ce=i.finish),i.view==="2d"&&(X="2d"),B=i.blackSide===!0,z=i.sound===!0)}catch{E.reset()}function W(){try{localStorage.setItem(vt,JSON.stringify({pgn:E.pgn(),view:X,finish:ce,blackSide:B,sound:z}))}catch{}}function bt(){if(z)try{re??=new AudioContext,re.resume().catch(()=>{});let i=re.createOscillator(),t=re.createGain(),e=re.currentTime;i.type="triangle",i.frequency.setValueAtTime(670,e),i.frequency.exponentialRampToValueAtTime(155,e+.065),t.gain.setValueAtTime(.15,e),t.gain.exponentialRampToValueAtTime(.001,e+.08),i.connect(t),t.connect(re.destination),i.start(e),i.stop(e+.09)}catch{}}function xt(i,t,e,n){C("dialog-title").textContent=i,C("dialog-copy").textContent=t,C("choices").replaceChildren(...e.map(([r,o])=>{let f=document.createElement("button");return f.value=r,f.textContent=o,f})),Oe=n,C("dialog").returnValue="cancel",C("dialog").showModal()}C("dialog").addEventListener("close",()=>{let i=Oe;Oe=null,C("dialog").returnValue!=="cancel"&&i?.(C("dialog").returnValue)});function gt(i,t,e){E.move({from:i,to:t,...e?{promotion:e}:{}}),N=null,ee=t,bt(),W(),D();let n=document.querySelector(".ledger");n.scrollTop=n.scrollHeight}function Le(i){if(!E.isGameOver()){if(N===i){N=null,D();return}if(N){let t=E.moves({square:N,verbose:!0}).filter(e=>e.to===i);if(t.length){let e=N;t[0].promotion?xt("Pawn promotion","Choose the piece your pawn becomes.",[["q","Queen"],["r","Rook"],["b","Bishop"],["n","Knight"]],n=>gt(e,i,n)):gt(e,i);return}}N=E.get(i)?.color===E.turn()?i:null,ee=i,D()}}function Zn(){let i=E.turn()==="w"?"White":"Black",t=i==="White"?"Black":"White";return E.isCheckmate()?"Checkmate. "+t+" wins.":E.isStalemate()?"Draw by stalemate.":E.isThreefoldRepetition()?"Draw by threefold repetition.":E.isInsufficientMaterial()?"Draw by insufficient material.":E.isDrawByFiftyMoves()?"Draw by the fifty-move rule.":N?N+" selected. Choose a highlighted square.":E.isCheck()?i+" is in check.":"Select a "+i.toLowerCase()+" piece to see its legal moves."}function Jn(i,t){let e=C("flat"),n=e.contains(document.activeElement),o=E.board().flatMap((f,h)=>f.map((u,d)=>{let m="abcdefgh"[d]+(8-h),w=document.createElement("button");w.className=["sq",(h+d)%2?"dark":"",u?.color==="w"?"whitepiece":"",N===m?"selected":"",i.includes(m)?"legal":"",u?"capture":"",t?.from===m||t?.to===m?"last":""].join(" "),w.dataset.square=m,w.tabIndex=m===ee?0:-1,w.setAttribute("aria-label",m+(u?" "+(u.color==="w"?"white ":"black ")+Wn[u.type]:" empty")+(i.includes(m)?", legal move":"")),w.setAttribute("aria-pressed",String(N===m)),u&&(w.textContent=Yn[u.type],w.draggable=u.color===E.turn()&&!E.isGameOver());let g=d===(B?7:0)?String(8-h):"",b=h===(B?0:7)?"abcdefgh"[d]:"";if(g||b){let S=document.createElement("small");S.textContent=b+g,w.append(S)}return w}));e.replaceChildren(...B?o.reverse():o),n&&e.querySelector('[tabindex="0"]')?.focus({preventScroll:!0})}C("flat").onclick=i=>{let t=i.target.closest("button")?.dataset.square;t&&(ee=t,Le(t))};C("flat").onkeydown=i=>{let t={ArrowLeft:[-1,0],ArrowRight:[1,0],ArrowUp:[0,-1],ArrowDown:[0,1]}[i.key];if(!t)return;i.preventDefault();let e=[...C("flat").children],n=e.indexOf(document.activeElement),r=n%8+t[0],o=Math.floor(n/8)+t[1];if(r<0||r>7||o<0||o>7)return;let f=e[o*8+r];e[n].tabIndex=-1,f.tabIndex=0,ee=f.dataset.square,f.focus()};C("flat").ondragstart=i=>{let t=i.target.closest("button")?.dataset.square;t&&i.dataTransfer.setData("text/plain",t)};C("flat").ondragover=i=>i.preventDefault();C("flat").ondrop=i=>{i.preventDefault();let t=i.dataTransfer.getData("text/plain"),e=i.target.closest("button")?.dataset.square;/^[a-h][1-8]$/.test(t)&&e&&t!==e&&E.get(t)?.color===E.turn()&&(N=t,Le(e))};function D(){let i=E.history({verbose:!0}),t=i.at(-1),e=N?[...new Set(E.moves({square:N,verbose:!0}).map(h=>h.to))]:[],n=X==="3d"&&xe,r=_t[ce];C("viewport").hidden=!n,C("flat").hidden=n,V?.show(n),n?V?.render(E,N,e,t,r):Jn(e,t),C("view3").setAttribute("aria-pressed",String(n)),C("view2").setAttribute("aria-pressed",String(!n)),C("view3").disabled=!xe,C("view-label").textContent=n?"3D BOARD":"2D BOARD",be(document.querySelector(".stage-tag i"),n?"box":"grid-2x2");let o=C("gesture");o.lastChild.textContent=n?" Drag to orbit":" Select to move",be(o.querySelector("i"),n?"orbit":"mouse-pointer-2"),C("finish-name").textContent=r.name,document.body.style.setProperty("--tile",r.tile),document.body.style.setProperty("--light",r.light),document.querySelectorAll("[data-finish]").forEach(h=>h.setAttribute("aria-pressed",String(h.dataset.finish===ce)));for(let[h,u]of[["w","white"],["b","black"]]){let d=E.turn()===h;C(u).querySelector(".turn").textContent=E.isCheckmate()?d?"":"Winner":E.isDraw()?"Draw":d?E.isCheck()?"In check":"To move":""}let f=[];for(let h=0;h<i.length;h+=2){let u=document.createElement("tr");for(let d of[h/2+1,i[h].san,i[h+1]?.san??"\u2014"]){let m=document.createElement("td");m.textContent=d,u.append(m)}f.push(u)}C("moves").replaceChildren(...f),C("empty").hidden=!!i.length,C("count").textContent=i.length+(i.length===1?" move":" moves"),C("undo").disabled=!i.length,C("status").textContent=Zn(),C("sound").setAttribute("aria-pressed",String(z)),C("sound").setAttribute("aria-label",z?"Turn sound off":"Turn sound on"),C("sound").querySelector("span").textContent=z?"Sound on":"Sound off",be(C("sound").querySelector("i"),z?"volume-2":"volume-x")}C("sound").onclick=()=>{z=!z,bt(),W(),D()};C("undo").onclick=()=>{let i=E.undo();N=null,i&&(ee=i.from),W(),D()};C("new").onclick=()=>xt("Start a new game?",E.history().length?"This clears the current scorebook and resets the pieces.":"Set the pieces for a fresh match. White moves first.",[["new","Start game"]],()=>{E.reset(),N=null,B=!1,ee="e2",V?.flip(!1),W(),D()});C("flip").onclick=()=>{B=!B,V?.flip(B),W(),D()};document.querySelectorAll("[data-finish]").forEach(i=>i.onclick=()=>{ce=i.dataset.finish,W(),D()});async function wt(){if(!(V||!xe))try{let{createBoard:i}=await import("./chunks/board3d-QE6JRWN6.js");if(V)return;V=i(C("viewport"),Le,mt),V.flip(B),D()}catch(i){console.warn("3D board unavailable",i),mt()}}function mt(){xe=!1,X="2d",C("view3").title="3D requires WebGL in this browser",D()}C("view2").onclick=()=>{X="2d",W(),D()};C("view3").onclick=()=>{X="3d",W(),D(),wt()};D();X==="3d"&&wt();
/*! Bundled license information:

chess.js/dist/esm/chess.js:
  (**
   * @license
   * Copyright (c) 2025, Jeff Hlywa (jhlywa@gmail.com)
   * All rights reserved.
   *
   * Redistribution and use in source and binary forms, with or without
   * modification, are permitted provided that the following conditions are met:
   *
   * 1. Redistributions of source code must retain the above copyright notice,
   *    this list of conditions and the following disclaimer.
   * 2. Redistributions in binary form must reproduce the above copyright notice,
   *    this list of conditions and the following disclaimer in the documentation
   *    and/or other materials provided with the distribution.
   *
   * THIS SOFTWARE IS PROVIDED BY THE COPYRIGHT HOLDERS AND CONTRIBUTORS "AS IS"
   * AND ANY EXPRESS OR IMPLIED WARRANTIES, INCLUDING, BUT NOT LIMITED TO, THE
   * IMPLIED WARRANTIES OF MERCHANTABILITY AND FITNESS FOR A PARTICULAR PURPOSE
   * ARE DISCLAIMED. IN NO EVENT SHALL THE COPYRIGHT OWNER OR CONTRIBUTORS BE
   * LIABLE FOR ANY DIRECT, INDIRECT, INCIDENTAL, SPECIAL, EXEMPLARY, OR
   * CONSEQUENTIAL DAMAGES (INCLUDING, BUT NOT LIMITED TO, PROCUREMENT OF
   * SUBSTITUTE GOODS OR SERVICES; LOSS OF USE, DATA, OR PROFITS; OR BUSINESS
   * INTERRUPTION) HOWEVER CAUSED AND ON ANY THEORY OF LIABILITY, WHETHER IN
   * CONTRACT, STRICT LIABILITY, OR TORT (INCLUDING NEGLIGENCE OR OTHERWISE)
   * ARISING IN ANY WAY OUT OF THE USE OF THIS SOFTWARE, EVEN IF ADVISED OF THE
   * POSSIBILITY OF SUCH DAMAGE.
   *)
*/
