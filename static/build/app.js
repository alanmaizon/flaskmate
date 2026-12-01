function Ln(n){return n!==null?{comment:n,variations:[]}:{variations:[]}}function Dn(n,t,e,i,r){let o={move:n,variations:r};return t&&(o.suffix=t),e&&(o.nag=e),i!==null&&(o.comment=i),o}function Rn(...n){let[t,...e]=n,i=t;for(let r of e)r!==null&&(i.variations=[r,...r.variations],r.variations=[],i=r);return t}function Fn(n,t){if(t.marker&&t.marker.comment){let e=t.root;for(;;){let i=e.variations[0];if(!i){e.comment=t.marker.comment;break}e=i}}return{headers:n,root:t.root,result:(t.marker&&t.marker.result)??void 0}}function jn(n,t){function e(){this.constructor=n}e.prototype=t.prototype,n.prototype=new e}function oe(n,t,e,i){var r=Error.call(this,n);return Object.setPrototypeOf&&Object.setPrototypeOf(r,oe.prototype),r.expected=t,r.found=e,r.location=i,r.name="SyntaxError",r}jn(oe,Error);function Pe(n,t,e){return e=e||" ",n.length>t?n:(t-=n.length,e+=e.repeat(t),n+e.slice(0,t))}oe.prototype.format=function(n){var t="Error: "+this.message;if(this.location){var e=null,i;for(i=0;i<n.length;i++)if(n[i].source===this.location.source){e=n[i].text.split(/\r\n|\n|\r/g);break}var r=this.location.start,o=this.location.source&&typeof this.location.source.offset=="function"?this.location.source.offset(r):r,f=this.location.source+":"+o.line+":"+o.column;if(e){var h=this.location.end,u=Pe("",o.line.toString().length," "),p=e[r.line-1],d=r.line===h.line?h.column:p.length+1,v=d-r.column||1;t+=`
 --> `+f+`
`+u+` |
`+o.line+" | "+p+`
`+u+" | "+Pe("",r.column-1," ")+Pe("",v,"^")}else t+=`
 at `+f}return t};oe.buildMessage=function(n,t){var e={literal:function(p){return'"'+r(p.text)+'"'},class:function(p){var d=p.parts.map(function(v){return Array.isArray(v)?o(v[0])+"-"+o(v[1]):o(v)});return"["+(p.inverted?"^":"")+d.join("")+"]"},any:function(){return"any character"},end:function(){return"end of input"},other:function(p){return p.description}};function i(p){return p.charCodeAt(0).toString(16).toUpperCase()}function r(p){return p.replace(/\\/g,"\\\\").replace(/"/g,'\\"').replace(/\0/g,"\\0").replace(/\t/g,"\\t").replace(/\n/g,"\\n").replace(/\r/g,"\\r").replace(/[\x00-\x0F]/g,function(d){return"\\x0"+i(d)}).replace(/[\x10-\x1F\x7F-\x9F]/g,function(d){return"\\x"+i(d)})}function o(p){return p.replace(/\\/g,"\\\\").replace(/\]/g,"\\]").replace(/\^/g,"\\^").replace(/-/g,"\\-").replace(/\0/g,"\\0").replace(/\t/g,"\\t").replace(/\n/g,"\\n").replace(/\r/g,"\\r").replace(/[\x00-\x0F]/g,function(d){return"\\x0"+i(d)}).replace(/[\x10-\x1F\x7F-\x9F]/g,function(d){return"\\x"+i(d)})}function f(p){return e[p.type](p)}function h(p){var d=p.map(f),v,m;if(d.sort(),d.length>0){for(v=1,m=1;v<d.length;v++)d[v-1]!==d[v]&&(d[m]=d[v],m++);d.length=m}switch(d.length){case 1:return d[0];case 2:return d[0]+" or "+d[1];default:return d.slice(0,-1).join(", ")+", or "+d[d.length-1]}}function u(p){return p?'"'+r(p)+'"':"end of input"}return"Expected "+h(n)+" but "+u(t)+" found."};function Bn(n,t){t=t!==void 0?t:{};var e={},i=t.grammarSource,r={pgn:pt},o=pt,f="[",h='"',u="]",p=".",d="O-O-O",v="O-O",m="0-0-0",_="0-0",S="$",A="{",z="}",Ee=";",Ae="(",qt=")",We="1-0",Ge="0-1",Ye="1/2-1/2",Ot="*",$e=/^[a-zA-Z]/,Ze=/^[^"]/,ge=/^[0-9]/,Je=/^[.]/,Xe=/^[a-zA-Z1-8\-=]/,Kt=/^[+#]/,et=/^[!?]/,tt=/^[^}]/,nt=/^[^\r\n]/,it=/^[ \t\r\n]/,Lt=F("tag pair"),Dt=I("[",!1),rt=I('"',!1),Rt=I("]",!1),Ft=F("tag name"),Te=B([["a","z"],["A","Z"]],!1,!1),jt=F("tag value"),st=B(['"'],!0,!1),Bt=F("move number"),me=B([["0","9"]],!1,!1),Ut=I(".",!1),ot=B(["."],!1,!1),zt=F("standard algebraic notation"),Ht=I("O-O-O",!1),Qt=I("O-O",!1),Vt=I("0-0-0",!1),Wt=I("0-0",!1),at=B([["a","z"],["A","Z"],["1","8"],"-","="],!1,!1),Gt=B(["+","#"],!1,!1),Yt=F("suffix annotation"),lt=B(["!","?"],!1,!1),Zt=F("NAG"),Jt=I("$",!1),Xt=F("brace comment"),en=I("{",!1),ct=B(["}"],!0,!1),tn=I("}",!1),nn=F("rest of line comment"),rn=I(";",!1),ht=B(["\r",`
`],!0,!1),sn=F("variation"),on=I("(",!1),an=I(")",!1),ln=F("game termination marker"),cn=I("1-0",!1),hn=I("0-1",!1),fn=I("1/2-1/2",!1),un=I("*",!1),dn=F("whitespace"),ft=B([" ","	","\r",`
`],!1,!1),pn=function(s,l){return Fn(s,l)},gn=function(s){return Object.fromEntries(s)},mn=function(s,l){return[s,l]},vn=function(s,l){return{root:s,marker:l}},_n=function(s,l){return Rn(Ln(s),...l.flat())},bn=function(s,l,c,x,w){return Dn(s,l,c,x,w)},xn=function(s){return s},wn=function(s){return s.replace(/[\r\n]+/g," ")},kn=function(s){return s.trim()},yn=function(s){return s},Cn=function(s,l){return{result:s,comment:l}},a=t.peg$currPos|0,re=[{line:1,column:1}],j=a,ve=t.peg$maxFailExpected||[],g=t.peg$silentFails|0,le;if(t.startRule){if(!(t.startRule in r))throw new Error(`Can't start parsing from rule "`+t.startRule+'".');o=r[t.startRule]}function I(s,l){return{type:"literal",text:s,ignoreCase:l}}function B(s,l,c){return{type:"class",parts:s,inverted:l,ignoreCase:c}}function Sn(){return{type:"end"}}function F(s){return{type:"other",description:s}}function ut(s){var l=re[s],c;if(l)return l;if(s>=re.length)c=re.length-1;else for(c=s;!re[--c];);for(l=re[c],l={line:l.line,column:l.column};c<s;)n.charCodeAt(c)===10?(l.line++,l.column=1):l.column++,c++;return re[s]=l,l}function dt(s,l,c){var x=ut(s),w=ut(l),E={source:i,start:{offset:s,line:x.line,column:x.column},end:{offset:l,line:w.line,column:w.column}};return E}function b(s){a<j||(a>j&&(j=a,ve=[]),ve.push(s))}function En(s,l,c){return new oe(oe.buildMessage(s,l),s,l,c)}function pt(){var s,l,c;return s=a,l=An(),c=Mn(),s=pn(l,c),s}function An(){var s,l,c;for(s=a,l=[],c=gt();c!==e;)l.push(c),c=gt();return c=L(),s=gn(l),s}function gt(){var s,l,c,x,w,E,X;return g++,s=a,L(),n.charCodeAt(a)===91?(l=f,a++):(l=e,g===0&&b(Dt)),l!==e?(L(),c=$n(),c!==e?(L(),n.charCodeAt(a)===34?(x=h,a++):(x=e,g===0&&b(rt)),x!==e?(w=Tn(),n.charCodeAt(a)===34?(E=h,a++):(E=e,g===0&&b(rt)),E!==e?(L(),n.charCodeAt(a)===93?(X=u,a++):(X=e,g===0&&b(Rt)),X!==e?s=mn(c,w):(a=s,s=e)):(a=s,s=e)):(a=s,s=e)):(a=s,s=e)):(a=s,s=e),g--,s===e&&g===0&&b(Lt),s}function $n(){var s,l,c;if(g++,s=a,l=[],c=n.charAt(a),$e.test(c)?a++:(c=e,g===0&&b(Te)),c!==e)for(;c!==e;)l.push(c),c=n.charAt(a),$e.test(c)?a++:(c=e,g===0&&b(Te));else l=e;return l!==e?s=n.substring(s,a):s=l,g--,s===e&&(l=e,g===0&&b(Ft)),s}function Tn(){var s,l,c;for(g++,s=a,l=[],c=n.charAt(a),Ze.test(c)?a++:(c=e,g===0&&b(st));c!==e;)l.push(c),c=n.charAt(a),Ze.test(c)?a++:(c=e,g===0&&b(st));return s=n.substring(s,a),g--,l=e,g===0&&b(jt),s}function Mn(){var s,l,c;return s=a,l=mt(),L(),c=Kn(),c===e&&(c=null),L(),s=vn(l,c),s}function mt(){var s,l,c,x;for(s=a,l=Me(),l===e&&(l=null),c=[],x=vt();x!==e;)c.push(x),x=vt();return s=_n(l,c),s}function vt(){var s,l,c,x,w,E,X,_e;if(s=a,L(),Pn(),L(),l=In(),l!==e){for(c=Nn(),c===e&&(c=null),x=[],w=_t();w!==e;)x.push(w),w=_t();for(w=L(),E=Me(),E===e&&(E=null),X=[],_e=bt();_e!==e;)X.push(_e),_e=bt();s=bn(l,c,x,E,X)}else a=s,s=e;return s}function Pn(){var s,l,c,x,w,E;for(g++,s=a,l=[],c=n.charAt(a),ge.test(c)?a++:(c=e,g===0&&b(me));c!==e;)l.push(c),c=n.charAt(a),ge.test(c)?a++:(c=e,g===0&&b(me));if(n.charCodeAt(a)===46?(c=p,a++):(c=e,g===0&&b(Ut)),c!==e){for(x=L(),w=[],E=n.charAt(a),Je.test(E)?a++:(E=e,g===0&&b(ot));E!==e;)w.push(E),E=n.charAt(a),Je.test(E)?a++:(E=e,g===0&&b(ot));l=[l,c,x,w],s=l}else a=s,s=e;return g--,s===e&&(l=e,g===0&&b(Bt)),s}function In(){var s,l,c,x,w,E;if(g++,s=a,l=a,n.substr(a,5)===d?(c=d,a+=5):(c=e,g===0&&b(Ht)),c===e&&(n.substr(a,3)===v?(c=v,a+=3):(c=e,g===0&&b(Qt)),c===e&&(n.substr(a,5)===m?(c=m,a+=5):(c=e,g===0&&b(Vt)),c===e&&(n.substr(a,3)===_?(c=_,a+=3):(c=e,g===0&&b(Wt)),c===e))))if(c=a,x=n.charAt(a),$e.test(x)?a++:(x=e,g===0&&b(Te)),x!==e){if(w=[],E=n.charAt(a),Xe.test(E)?a++:(E=e,g===0&&b(at)),E!==e)for(;E!==e;)w.push(E),E=n.charAt(a),Xe.test(E)?a++:(E=e,g===0&&b(at));else w=e;w!==e?(x=[x,w],c=x):(a=c,c=e)}else a=c,c=e;return c!==e?(x=n.charAt(a),Kt.test(x)?a++:(x=e,g===0&&b(Gt)),x===e&&(x=null),c=[c,x],l=c):(a=l,l=e),l!==e?s=n.substring(s,a):s=l,g--,s===e&&(l=e,g===0&&b(zt)),s}function Nn(){var s,l,c;for(g++,s=a,l=[],c=n.charAt(a),et.test(c)?a++:(c=e,g===0&&b(lt));c!==e;)l.push(c),l.length>=2?c=e:(c=n.charAt(a),et.test(c)?a++:(c=e,g===0&&b(lt)));return l.length<1?(a=s,s=e):s=l,g--,s===e&&(l=e,g===0&&b(Yt)),s}function _t(){var s,l,c,x,w;if(g++,s=a,L(),n.charCodeAt(a)===36?(l=S,a++):(l=e,g===0&&b(Jt)),l!==e){if(c=a,x=[],w=n.charAt(a),ge.test(w)?a++:(w=e,g===0&&b(me)),w!==e)for(;w!==e;)x.push(w),w=n.charAt(a),ge.test(w)?a++:(w=e,g===0&&b(me));else x=e;x!==e?c=n.substring(c,a):c=x,c!==e?s=xn(c):(a=s,s=e)}else a=s,s=e;return g--,s===e&&g===0&&b(Zt),s}function Me(){var s;return s=qn(),s===e&&(s=On()),s}function qn(){var s,l,c,x,w;if(g++,s=a,n.charCodeAt(a)===123?(l=A,a++):(l=e,g===0&&b(en)),l!==e){for(c=a,x=[],w=n.charAt(a),tt.test(w)?a++:(w=e,g===0&&b(ct));w!==e;)x.push(w),w=n.charAt(a),tt.test(w)?a++:(w=e,g===0&&b(ct));c=n.substring(c,a),n.charCodeAt(a)===125?(x=z,a++):(x=e,g===0&&b(tn)),x!==e?s=wn(c):(a=s,s=e)}else a=s,s=e;return g--,s===e&&(l=e,g===0&&b(Xt)),s}function On(){var s,l,c,x,w;if(g++,s=a,n.charCodeAt(a)===59?(l=Ee,a++):(l=e,g===0&&b(rn)),l!==e){for(c=a,x=[],w=n.charAt(a),nt.test(w)?a++:(w=e,g===0&&b(ht));w!==e;)x.push(w),w=n.charAt(a),nt.test(w)?a++:(w=e,g===0&&b(ht));c=n.substring(c,a),s=kn(c)}else a=s,s=e;return g--,s===e&&(l=e,g===0&&b(nn)),s}function bt(){var s,l,c,x;return g++,s=a,L(),n.charCodeAt(a)===40?(l=Ae,a++):(l=e,g===0&&b(on)),l!==e?(c=mt(),c!==e?(L(),n.charCodeAt(a)===41?(x=qt,a++):(x=e,g===0&&b(an)),x!==e?s=yn(c):(a=s,s=e)):(a=s,s=e)):(a=s,s=e),g--,s===e&&g===0&&b(sn),s}function Kn(){var s,l,c;return g++,s=a,n.substr(a,3)===We?(l=We,a+=3):(l=e,g===0&&b(cn)),l===e&&(n.substr(a,3)===Ge?(l=Ge,a+=3):(l=e,g===0&&b(hn)),l===e&&(n.substr(a,7)===Ye?(l=Ye,a+=7):(l=e,g===0&&b(fn)),l===e&&(n.charCodeAt(a)===42?(l=Ot,a++):(l=e,g===0&&b(un))))),l!==e?(L(),c=Me(),c===e&&(c=null),s=Cn(l,c)):(a=s,s=e),g--,s===e&&(l=e,g===0&&b(ln)),s}function L(){var s,l;for(g++,s=[],l=n.charAt(a),it.test(l)?a++:(l=e,g===0&&b(ft));l!==e;)s.push(l),l=n.charAt(a),it.test(l)?a++:(l=e,g===0&&b(ft));return g--,l=e,g===0&&b(dn),s}if(le=o(),t.peg$library)return{peg$result:le,peg$currPos:a,peg$FAILED:e,peg$maxFailExpected:ve,peg$maxFailPos:j};if(le!==e&&a===n.length)return le;throw le!==e&&a<n.length&&b(Sn()),En(ve,j<n.length?n.charAt(j):null,j<n.length?dt(j,j+1):dt(j,j))}var xe=0xffffffffffffffffn;function Ie(n,t){return(n<<t|n>>64n-t)&0xffffffffffffffffn}function xt(n,t){return n*t&xe}function Un(n){return function(){let t=BigInt(n&xe),e=BigInt(n>>64n&xe),i=xt(Ie(xt(t,5n),7n),9n);return e^=t,t=(Ie(t,24n)^e^e<<16n)&xe,e=Ie(e,37n),n=e<<64n|t,i}}var ye=Un(0xa187eb39cdcaed8f31c4b365b102e01en),zn=Array.from({length:2},()=>Array.from({length:6},()=>Array.from({length:128},()=>ye()))),Hn=Array.from({length:8},()=>ye()),Qn=Array.from({length:16},()=>ye()),Ne=ye(),O="w",R="b",M="p",De="n",we="b",he="r",G="q",P="k",qe="rnbqkbnr/pppppppp/8/8/8/8/PPPPPPPP/RNBQKBNR w KQkq - 0 1",se=class{color;from;to;piece;captured;promotion;flags;san;lan;before;after;constructor(t,e){let{color:i,piece:r,from:o,to:f,flags:h,captured:u,promotion:p}=e,d=N(o),v=N(f);this.color=i,this.piece=r,this.from=d,this.to=v,this.san=t._moveToSan(e,t._moves({legal:!0})),this.lan=d+v,this.before=t.fen(),t._makeMove(e),this.after=t.fen(),t._undoMove(),this.flags="";for(let m in y)y[m]&h&&(this.flags+=ee[m]);u&&(this.captured=u),p&&(this.promotion=p,this.lan+=p)}isCapture(){return this.flags.indexOf(ee.CAPTURE)>-1}isPromotion(){return this.flags.indexOf(ee.PROMOTION)>-1}isEnPassant(){return this.flags.indexOf(ee.EP_CAPTURE)>-1}isKingsideCastle(){return this.flags.indexOf(ee.KSIDE_CASTLE)>-1}isQueensideCastle(){return this.flags.indexOf(ee.QSIDE_CASTLE)>-1}isBigPawn(){return this.flags.indexOf(ee.BIG_PAWN)>-1}},q=-1,ee={NORMAL:"n",CAPTURE:"c",BIG_PAWN:"b",EP_CAPTURE:"e",PROMOTION:"p",KSIDE_CASTLE:"k",QSIDE_CASTLE:"q",NULL_MOVE:"-"};var y={NORMAL:1,CAPTURE:2,BIG_PAWN:4,EP_CAPTURE:8,PROMOTION:16,KSIDE_CASTLE:32,QSIDE_CASTLE:64,NULL_MOVE:128},Re={Event:"?",Site:"?",Date:"????.??.??",Round:"?",White:"?",Black:"?",Result:"*"},Vn={WhiteTitle:null,BlackTitle:null,WhiteElo:null,BlackElo:null,WhiteUSCF:null,BlackUSCF:null,WhiteNA:null,BlackNA:null,WhiteType:null,BlackType:null,EventDate:null,EventSponsor:null,Section:null,Stage:null,Board:null,Opening:null,Variation:null,SubVariation:null,ECO:null,NIC:null,Time:null,UTCTime:null,UTCDate:null,TimeControl:null,SetUp:null,FEN:null,Termination:null,Annotator:null,Mode:null,PlyCount:null},Wn={...Re,...Vn},k={a8:0,b8:1,c8:2,d8:3,e8:4,f8:5,g8:6,h8:7,a7:16,b7:17,c7:18,d7:19,e7:20,f7:21,g7:22,h7:23,a6:32,b6:33,c6:34,d6:35,e6:36,f6:37,g6:38,h6:39,a5:48,b5:49,c5:50,d5:51,e5:52,f5:53,g5:54,h5:55,a4:64,b4:65,c4:66,d4:67,e4:68,f4:69,g4:70,h4:71,a3:80,b3:81,c3:82,d3:83,e3:84,f3:85,g3:86,h3:87,a2:96,b2:97,c2:98,d2:99,e2:100,f2:101,g2:102,h2:103,a1:112,b1:113,c1:114,d1:115,e1:116,f1:117,g1:118,h1:119},Oe={b:[16,32,17,15],w:[-16,-32,-17,-15]},wt={n:[-18,-33,-31,-14,18,33,31,14],b:[-17,-15,17,15],r:[-16,1,16,-1],q:[-17,-16,-15,1,17,16,15,-1],k:[-17,-16,-15,1,17,16,15,-1]},Gn=[20,0,0,0,0,0,0,24,0,0,0,0,0,0,20,0,0,20,0,0,0,0,0,24,0,0,0,0,0,20,0,0,0,0,20,0,0,0,0,24,0,0,0,0,20,0,0,0,0,0,0,20,0,0,0,24,0,0,0,20,0,0,0,0,0,0,0,0,20,0,0,24,0,0,20,0,0,0,0,0,0,0,0,0,0,20,2,24,2,20,0,0,0,0,0,0,0,0,0,0,0,2,53,56,53,2,0,0,0,0,0,0,24,24,24,24,24,24,56,0,56,24,24,24,24,24,24,0,0,0,0,0,0,2,53,56,53,2,0,0,0,0,0,0,0,0,0,0,0,20,2,24,2,20,0,0,0,0,0,0,0,0,0,0,20,0,0,24,0,0,20,0,0,0,0,0,0,0,0,20,0,0,0,24,0,0,0,20,0,0,0,0,0,0,20,0,0,0,0,24,0,0,0,0,20,0,0,0,0,20,0,0,0,0,0,24,0,0,0,0,0,20,0,0,20,0,0,0,0,0,0,24,0,0,0,0,0,0,20],Yn=[17,0,0,0,0,0,0,16,0,0,0,0,0,0,15,0,0,17,0,0,0,0,0,16,0,0,0,0,0,15,0,0,0,0,17,0,0,0,0,16,0,0,0,0,15,0,0,0,0,0,0,17,0,0,0,16,0,0,0,15,0,0,0,0,0,0,0,0,17,0,0,16,0,0,15,0,0,0,0,0,0,0,0,0,0,17,0,16,0,15,0,0,0,0,0,0,0,0,0,0,0,0,17,16,15,0,0,0,0,0,0,0,1,1,1,1,1,1,1,0,-1,-1,-1,-1,-1,-1,-1,0,0,0,0,0,0,0,-15,-16,-17,0,0,0,0,0,0,0,0,0,0,0,0,-15,0,-16,0,-17,0,0,0,0,0,0,0,0,0,0,-15,0,0,-16,0,0,-17,0,0,0,0,0,0,0,0,-15,0,0,0,-16,0,0,0,-17,0,0,0,0,0,0,-15,0,0,0,0,-16,0,0,0,0,-17,0,0,0,0,-15,0,0,0,0,0,-16,0,0,0,0,0,-17,0,0,-15,0,0,0,0,0,0,-16,0,0,0,0,0,0,-17],Zn={p:1,n:2,b:4,r:8,q:16,k:32},Jn="pnbrqkPNBRQK",kt=[De,we,he,G],Xn=7,ei=6,ti=1,ni=0,be={[P]:y.KSIDE_CASTLE,[G]:y.QSIDE_CASTLE},V={w:[{square:k.a1,flag:y.QSIDE_CASTLE},{square:k.h1,flag:y.KSIDE_CASTLE}],b:[{square:k.a8,flag:y.QSIDE_CASTLE},{square:k.h8,flag:y.KSIDE_CASTLE}]},ii={b:ti,w:ei},Ke="--";function te(n){return n>>4}function fe(n){return n&15}function Ct(n){return"0123456789".indexOf(n)!==-1}function N(n){let t=fe(n),e=te(n);return"abcdefgh".substring(t,t+1)+"87654321".substring(e,e+1)}function ce(n){return n===O?R:O}function ri(n){let t=n.split(/\s+/);if(t.length!==6)return{ok:!1,error:"Invalid FEN: must contain six space-delimited fields"};let e=parseInt(t[5],10);if(isNaN(e)||e<=0)return{ok:!1,error:"Invalid FEN: move number must be a positive integer"};let i=parseInt(t[4],10);if(isNaN(i)||i<0)return{ok:!1,error:"Invalid FEN: half move counter number must be a non-negative integer"};if(!/^(-|[abcdefgh][36])$/.test(t[3]))return{ok:!1,error:"Invalid FEN: en-passant square is invalid"};if(/[^kKqQ-]/.test(t[2]))return{ok:!1,error:"Invalid FEN: castling availability is invalid"};if(!/^(w|b)$/.test(t[1]))return{ok:!1,error:"Invalid FEN: side-to-move is invalid"};let r=t[0].split("/");if(r.length!==8)return{ok:!1,error:"Invalid FEN: piece data does not contain 8 '/'-delimited rows"};for(let f=0;f<r.length;f++){let h=0,u=!1;for(let p=0;p<r[f].length;p++)if(Ct(r[f][p])){if(u)return{ok:!1,error:"Invalid FEN: piece data is invalid (consecutive number)"};h+=parseInt(r[f][p],10),u=!0}else{if(!/^[prnbqkPRNBQK]$/.test(r[f][p]))return{ok:!1,error:"Invalid FEN: piece data is invalid (invalid piece)"};h+=1,u=!1}if(h!==8)return{ok:!1,error:"Invalid FEN: piece data is invalid (too many squares in rank)"}}if(t[3][1]=="3"&&t[1]=="w"||t[3][1]=="6"&&t[1]=="b")return{ok:!1,error:"Invalid FEN: illegal en-passant square"};let o=[{color:"white",regex:/K/g},{color:"black",regex:/k/g}];for(let{color:f,regex:h}of o){if(!h.test(t[0]))return{ok:!1,error:`Invalid FEN: missing ${f} king`};if((t[0].match(h)||[]).length>1)return{ok:!1,error:`Invalid FEN: too many ${f} kings`}}return Array.from(r[0]+r[7]).some(f=>f.toUpperCase()==="P")?{ok:!1,error:"Invalid FEN: some pawns are on the edge rows"}:{ok:!0}}function si(n,t){let e=n.from,i=n.to,r=n.piece,o=0,f=0,h=0;for(let u=0,p=t.length;u<p;u++){let d=t[u].from,v=t[u].to,m=t[u].piece;r===m&&e!==d&&i===v&&(o++,te(e)===te(d)&&f++,fe(e)===fe(d)&&h++)}return o>0?f>0&&h>0?N(e):h>0?N(e).charAt(1):N(e).charAt(0):""}function W(n,t,e,i,r,o=void 0,f=y.NORMAL){let h=te(i);if(r===M&&(h===Xn||h===ni))for(let u=0;u<kt.length;u++){let p=kt[u];n.push({color:t,from:e,to:i,piece:r,captured:o,promotion:p,flags:f|y.PROMOTION})}else n.push({color:t,from:e,to:i,piece:r,captured:o,flags:f})}function yt(n){let t=n.charAt(0);return t>="a"&&t<="h"?n.match(/[a-h]\d.*[a-h]\d/)?void 0:M:(t=t.toLowerCase(),t==="o"?P:t)}function Le(n){return n.replace(/=/,"").replace(/[+#]?[?!]*$/,"")}var ke=class{_board=new Array(128);_turn=O;_header={};_kings={w:q,b:q};_epSquare=-1;_halfMoves=0;_moveNumber=0;_history=[];_comments={};_castling={w:0,b:0};_hash=0n;_positionCount=new Map;constructor(t=qe,{skipValidation:e=!1}={}){this.load(t,{skipValidation:e})}clear({preserveHeaders:t=!1}={}){this._board=new Array(128),this._kings={w:q,b:q},this._turn=O,this._castling={w:0,b:0},this._epSquare=q,this._halfMoves=0,this._moveNumber=1,this._history=[],this._comments={},this._header=t?this._header:{...Wn},this._hash=this._computeHash(),this._positionCount=new Map,this._header.SetUp=null,this._header.FEN=null}load(t,{skipValidation:e=!1,preserveHeaders:i=!1}={}){let r=t.split(/\s+/);if(r.length>=2&&r.length<6){let h=["-","-","0","1"];t=r.concat(h.slice(-(6-r.length))).join(" ")}if(r=t.split(/\s+/),!e){let{ok:h,error:u}=ri(t);if(!h)throw new Error(u)}let o=r[0],f=0;this.clear({preserveHeaders:i});for(let h=0;h<o.length;h++){let u=o.charAt(h);if(u==="/")f+=8;else if(Ct(u))f+=parseInt(u,10);else{let p=u<"a"?O:R;this._put({type:u.toLowerCase(),color:p},N(f)),f++}}this._turn=r[1],r[2].indexOf("K")>-1&&(this._castling.w|=y.KSIDE_CASTLE),r[2].indexOf("Q")>-1&&(this._castling.w|=y.QSIDE_CASTLE),r[2].indexOf("k")>-1&&(this._castling.b|=y.KSIDE_CASTLE),r[2].indexOf("q")>-1&&(this._castling.b|=y.QSIDE_CASTLE),this._epSquare=r[3]==="-"?q:k[r[3]],this._halfMoves=parseInt(r[4],10),this._moveNumber=parseInt(r[5],10),this._hash=this._computeHash(),this._updateSetup(t),this._incPositionCount()}fen({forceEnpassantSquare:t=!1}={}){let e=0,i="";for(let f=k.a8;f<=k.h1;f++){if(this._board[f]){e>0&&(i+=e,e=0);let{color:h,type:u}=this._board[f];i+=h===O?u.toUpperCase():u.toLowerCase()}else e++;f+1&136&&(e>0&&(i+=e),f!==k.h1&&(i+="/"),e=0,f+=8)}let r="";this._castling[O]&y.KSIDE_CASTLE&&(r+="K"),this._castling[O]&y.QSIDE_CASTLE&&(r+="Q"),this._castling[R]&y.KSIDE_CASTLE&&(r+="k"),this._castling[R]&y.QSIDE_CASTLE&&(r+="q"),r=r||"-";let o="-";if(this._epSquare!==q)if(t)o=N(this._epSquare);else{let f=this._epSquare+(this._turn===O?16:-16),h=[f+1,f-1];for(let u of h){if(u&136)continue;let p=this._turn;if(this._board[u]?.color===p&&this._board[u]?.type===M){this._makeMove({color:p,from:u,to:this._epSquare,piece:M,captured:M,flags:y.EP_CAPTURE});let d=!this._isKingAttacked(p);if(this._undoMove(),d){o=N(this._epSquare);break}}}}return[i,this._turn,r,o,this._halfMoves,this._moveNumber].join(" ")}_pieceKey(t){if(!this._board[t])return 0n;let{color:e,type:i}=this._board[t],r={w:0,b:1}[e],o={p:0,n:1,b:2,r:3,q:4,k:5}[i];return zn[r][o][t]}_epKey(){return this._epSquare===q?0n:Hn[this._epSquare&7]}_castlingKey(){let t=this._castling.w>>5|this._castling.b>>3;return Qn[t]}_computeHash(){let t=0n;for(let e=k.a8;e<=k.h1;e++){if(e&136){e+=7;continue}this._board[e]&&(t^=this._pieceKey(e))}return t^=this._epKey(),t^=this._castlingKey(),this._turn==="b"&&(t^=Ne),t}_updateSetup(t){this._history.length>0||(t!==qe?(this._header.SetUp="1",this._header.FEN=t):(this._header.SetUp=null,this._header.FEN=null))}reset(){this.load(qe)}get(t){return this._board[k[t]]}findPiece(t){let e=[];for(let i=k.a8;i<=k.h1;i++){if(i&136){i+=7;continue}!this._board[i]||this._board[i]?.color!==t.color||this._board[i].color===t.color&&this._board[i].type===t.type&&e.push(N(i))}return e}put({type:t,color:e},i){return this._put({type:t,color:e},i)?(this._updateCastlingRights(),this._updateEnPassantSquare(),this._updateSetup(this.fen()),!0):!1}_set(t,e){this._hash^=this._pieceKey(t),this._board[t]=e,this._hash^=this._pieceKey(t)}_put({type:t,color:e},i){if(Jn.indexOf(t.toLowerCase())===-1||!(i in k))return!1;let r=k[i];if(t==P&&!(this._kings[e]==q||this._kings[e]==r))return!1;let o=this._board[r];return o&&o.type===P&&(this._kings[o.color]=q),this._set(r,{type:t,color:e}),t===P&&(this._kings[e]=r),!0}_clear(t){this._hash^=this._pieceKey(t),delete this._board[t]}remove(t){let e=this.get(t);return this._clear(k[t]),e&&e.type===P&&(this._kings[e.color]=q),this._updateCastlingRights(),this._updateEnPassantSquare(),this._updateSetup(this.fen()),e}_updateCastlingRights(){this._hash^=this._castlingKey();let t=this._board[k.e1]?.type===P&&this._board[k.e1]?.color===O,e=this._board[k.e8]?.type===P&&this._board[k.e8]?.color===R;(!t||this._board[k.a1]?.type!==he||this._board[k.a1]?.color!==O)&&(this._castling.w&=-65),(!t||this._board[k.h1]?.type!==he||this._board[k.h1]?.color!==O)&&(this._castling.w&=-33),(!e||this._board[k.a8]?.type!==he||this._board[k.a8]?.color!==R)&&(this._castling.b&=-65),(!e||this._board[k.h8]?.type!==he||this._board[k.h8]?.color!==R)&&(this._castling.b&=-33),this._hash^=this._castlingKey()}_updateEnPassantSquare(){if(this._epSquare===q)return;let t=this._epSquare+(this._turn===O?-16:16),e=this._epSquare+(this._turn===O?16:-16),i=[e+1,e-1];if(this._board[t]!==null||this._board[this._epSquare]!==null||this._board[e]?.color!==ce(this._turn)||this._board[e]?.type!==M){this._hash^=this._epKey(),this._epSquare=q;return}let r=o=>!(o&136)&&this._board[o]?.color===this._turn&&this._board[o]?.type===M;i.some(r)||(this._hash^=this._epKey(),this._epSquare=q)}_attacked(t,e,i){let r=[];for(let o=k.a8;o<=k.h1;o++){if(o&136){o+=7;continue}if(this._board[o]===void 0||this._board[o].color!==t)continue;let f=this._board[o],h=o-e;if(h===0)continue;let u=h+119;if(Gn[u]&Zn[f.type]){if(f.type===M){if(h>0&&f.color===O||h<=0&&f.color===R)if(i)r.push(N(o));else return!0;continue}if(f.type==="n"||f.type==="k")if(i){r.push(N(o));continue}else return!0;let p=Yn[u],d=o+p,v=!1;for(;d!==e;){if(this._board[d]!=null){v=!0;break}d+=p}if(!v)if(i){r.push(N(o));continue}else return!0}}return i?r:!1}attackers(t,e){return e?this._attacked(e,k[t],!0):this._attacked(this._turn,k[t],!0)}_isKingAttacked(t){let e=this._kings[t];return e===-1?!1:this._attacked(ce(t),e)}hash(){return this._hash.toString(16)}isAttacked(t,e){return this._attacked(e,k[t])}isCheck(){return this._isKingAttacked(this._turn)}inCheck(){return this.isCheck()}isCheckmate(){return this.isCheck()&&this._moves().length===0}isStalemate(){return!this.isCheck()&&this._moves().length===0}isInsufficientMaterial(){let t={b:0,n:0,r:0,q:0,k:0,p:0},e=[],i=0,r=0;for(let o=k.a8;o<=k.h1;o++){if(r=(r+1)%2,o&136){o+=7;continue}let f=this._board[o];f&&(t[f.type]=f.type in t?t[f.type]+1:1,f.type===we&&e.push(r),i++)}if(i===2)return!0;if(i===3&&(t[we]===1||t[De]===1))return!0;if(i===t[we]+2){let o=0,f=e.length;for(let h=0;h<f;h++)o+=e[h];if(o===0||o===f)return!0}return!1}isThreefoldRepetition(){return this._getPositionCount(this._hash)>=3}isDrawByFiftyMoves(){return this._halfMoves>=100}isDraw(){return this.isDrawByFiftyMoves()||this.isStalemate()||this.isInsufficientMaterial()||this.isThreefoldRepetition()}isGameOver(){return this.isCheckmate()||this.isDraw()}moves({verbose:t=!1,square:e=void 0,piece:i=void 0}={}){let r=this._moves({square:e,piece:i});return t?r.map(o=>new se(this,o)):r.map(o=>this._moveToSan(o,r))}_moves({legal:t=!0,piece:e=void 0,square:i=void 0}={}){let r=i?i.toLowerCase():void 0,o=e?.toLowerCase(),f=[],h=this._turn,u=ce(h),p=k.a8,d=k.h1,v=!1;if(r)if(r in k)p=d=k[r],v=!0;else return[];for(let _=p;_<=d;_++){if(_&136){_+=7;continue}if(!this._board[_]||this._board[_].color===u)continue;let{type:S}=this._board[_],A;if(S===M){if(o&&o!==S)continue;A=_+Oe[h][0],this._board[A]||(W(f,h,_,A,M),A=_+Oe[h][1],ii[h]===te(_)&&!this._board[A]&&W(f,h,_,A,M,void 0,y.BIG_PAWN));for(let z=2;z<4;z++)A=_+Oe[h][z],!(A&136)&&(this._board[A]?.color===u?W(f,h,_,A,M,this._board[A].type,y.CAPTURE):A===this._epSquare&&W(f,h,_,A,M,M,y.EP_CAPTURE))}else{if(o&&o!==S)continue;for(let z=0,Ee=wt[S].length;z<Ee;z++){let Ae=wt[S][z];for(A=_;A+=Ae,!(A&136);){if(!this._board[A])W(f,h,_,A,S);else{if(this._board[A].color===h)break;W(f,h,_,A,S,this._board[A].type,y.CAPTURE);break}if(S===De||S===P)break}}}}if((o===void 0||o===P)&&(!v||d===this._kings[h])){if(this._castling[h]&y.KSIDE_CASTLE){let _=this._kings[h],S=_+2;!this._board[_+1]&&!this._board[S]&&!this._attacked(u,this._kings[h])&&!this._attacked(u,_+1)&&!this._attacked(u,S)&&W(f,h,this._kings[h],S,P,void 0,y.KSIDE_CASTLE)}if(this._castling[h]&y.QSIDE_CASTLE){let _=this._kings[h],S=_-2;!this._board[_-1]&&!this._board[_-2]&&!this._board[_-3]&&!this._attacked(u,this._kings[h])&&!this._attacked(u,_-1)&&!this._attacked(u,S)&&W(f,h,this._kings[h],S,P,void 0,y.QSIDE_CASTLE)}}if(!t||this._kings[h]===-1)return f;let m=[];for(let _=0,S=f.length;_<S;_++)this._makeMove(f[_]),this._isKingAttacked(h)||m.push(f[_]),this._undoMove();return m}move(t,{strict:e=!1}={}){let i=null;if(typeof t=="string")i=this._moveFromSan(t,e);else if(t===null)i=this._moveFromSan(Ke,e);else if(typeof t=="object"){let o=this._moves();for(let f=0,h=o.length;f<h;f++)if(t.from===N(o[f].from)&&t.to===N(o[f].to)&&(!("promotion"in o[f])||t.promotion===o[f].promotion)){i=o[f];break}}if(!i)throw typeof t=="string"?new Error(`Invalid move: ${t}`):new Error(`Invalid move: ${JSON.stringify(t)}`);if(this.isCheck()&&i.flags&y.NULL_MOVE)throw new Error("Null move not allowed when in check");let r=new se(this,i);return this._makeMove(i),this._incPositionCount(),r}_push(t){this._history.push({move:t,kings:{b:this._kings.b,w:this._kings.w},turn:this._turn,castling:{b:this._castling.b,w:this._castling.w},epSquare:this._epSquare,halfMoves:this._halfMoves,moveNumber:this._moveNumber})}_movePiece(t,e){this._hash^=this._pieceKey(t),this._board[e]=this._board[t],delete this._board[t],this._hash^=this._pieceKey(e)}_makeMove(t){let e=this._turn,i=ce(e);if(this._push(t),t.flags&y.NULL_MOVE){e===R&&this._moveNumber++,this._halfMoves++,this._turn=i,this._epSquare=q;return}if(this._hash^=this._epKey(),this._hash^=this._castlingKey(),t.captured&&(this._hash^=this._pieceKey(t.to)),this._movePiece(t.from,t.to),t.flags&y.EP_CAPTURE&&(this._turn===R?this._clear(t.to-16):this._clear(t.to+16)),t.promotion&&(this._clear(t.to),this._set(t.to,{type:t.promotion,color:e})),this._board[t.to].type===P){if(this._kings[e]=t.to,t.flags&y.KSIDE_CASTLE){let r=t.to-1,o=t.to+1;this._movePiece(o,r)}else if(t.flags&y.QSIDE_CASTLE){let r=t.to+1,o=t.to-2;this._movePiece(o,r)}this._castling[e]=0}if(this._castling[e]){for(let r=0,o=V[e].length;r<o;r++)if(t.from===V[e][r].square&&this._castling[e]&V[e][r].flag){this._castling[e]^=V[e][r].flag;break}}if(this._castling[i]){for(let r=0,o=V[i].length;r<o;r++)if(t.to===V[i][r].square&&this._castling[i]&V[i][r].flag){this._castling[i]^=V[i][r].flag;break}}if(this._hash^=this._castlingKey(),t.flags&y.BIG_PAWN){let r;e===R?r=t.to-16:r=t.to+16,!(t.to-1&136)&&this._board[t.to-1]?.type===M&&this._board[t.to-1]?.color===i||!(t.to+1&136)&&this._board[t.to+1]?.type===M&&this._board[t.to+1]?.color===i?(this._epSquare=r,this._hash^=this._epKey()):this._epSquare=q}else this._epSquare=q;t.piece===M?this._halfMoves=0:t.flags&(y.CAPTURE|y.EP_CAPTURE)?this._halfMoves=0:this._halfMoves++,e===R&&this._moveNumber++,this._turn=i,this._hash^=Ne}undo(){let t=this._hash,e=this._undoMove();if(e){let i=new se(this,e);return this._decPositionCount(t),i}return null}_undoMove(){let t=this._history.pop();if(t===void 0)return null;this._hash^=this._epKey(),this._hash^=this._castlingKey();let e=t.move;this._kings=t.kings,this._turn=t.turn,this._castling=t.castling,this._epSquare=t.epSquare,this._halfMoves=t.halfMoves,this._moveNumber=t.moveNumber,this._hash^=this._epKey(),this._hash^=this._castlingKey(),this._hash^=Ne;let i=this._turn,r=ce(i);if(e.flags&y.NULL_MOVE)return e;if(this._movePiece(e.to,e.from),e.piece&&(this._clear(e.from),this._set(e.from,{type:e.piece,color:i})),e.captured)if(e.flags&y.EP_CAPTURE){let o;i===R?o=e.to-16:o=e.to+16,this._set(o,{type:M,color:r})}else this._set(e.to,{type:e.captured,color:r});if(e.flags&(y.KSIDE_CASTLE|y.QSIDE_CASTLE)){let o,f;e.flags&y.KSIDE_CASTLE?(o=e.to+1,f=e.to-1):(o=e.to-2,f=e.to+1),this._movePiece(f,o)}return e}pgn({newline:t=`
`,maxWidth:e=0}={}){let i=[],r=!1;for(let m in this._header)this._header[m]&&i.push(`[${m} "${this._header[m]}"]`+t),r=!0;r&&this._history.length&&i.push(t);let o=m=>{let _=this._comments[this.fen()];if(typeof _<"u"){let S=m.length>0?" ":"";m=`${m}${S}{${_}}`}return m},f=[];for(;this._history.length>0;)f.push(this._undoMove());let h=[],u="";for(f.length===0&&h.push(o(""));f.length>0;){u=o(u);let m=f.pop();if(!m)break;if(!this._history.length&&m.color==="b"){let _=`${this._moveNumber}. ...`;u=u?`${u} ${_}`:_}else m.color==="w"&&(u.length&&h.push(u),u=this._moveNumber+".");u=u+" "+this._moveToSan(m,this._moves({legal:!0})),this._makeMove(m)}if(u.length&&h.push(o(u)),h.push(this._header.Result||"*"),e===0)return i.join("")+h.join(" ");let p=function(){return i.length>0&&i[i.length-1]===" "?(i.pop(),!0):!1},d=function(m,_){for(let S of _.split(" "))if(S){if(m+S.length>e){for(;p();)m--;i.push(t),m=0}i.push(S),m+=S.length,i.push(" "),m++}return p()&&m--,m},v=0;for(let m=0;m<h.length;m++){if(v+h[m].length>e&&h[m].includes("{")){v=d(v,h[m]);continue}v+h[m].length>e&&m!==0?(i[i.length-1]===" "&&i.pop(),i.push(t),v=0):m!==0&&(i.push(" "),v++),i.push(h[m]),v+=h[m].length}return i.join("")}header(...t){for(let e=0;e<t.length;e+=2)typeof t[e]=="string"&&typeof t[e+1]=="string"&&(this._header[t[e]]=t[e+1]);return this._header}setHeader(t,e){return this._header[t]=e??Re[t]??null,this.getHeaders()}removeHeader(t){return t in this._header?(this._header[t]=Re[t]||null,!0):!1}getHeaders(){let t={};for(let[e,i]of Object.entries(this._header))i!==null&&(t[e]=i);return t}loadPgn(t,{strict:e=!1,newlineChar:i=`\r?
`}={}){i!==`\r?
`&&(t=t.replace(new RegExp(i,"g"),`
`));let r=Bn(t);this.reset();let o=r.headers,f="";for(let p in o)p.toLowerCase()==="fen"&&(f=o[p]),this.header(p,o[p]);if(!e)f&&this.load(f,{preserveHeaders:!0});else if(o.SetUp==="1"){if(!("FEN"in o))throw new Error("Invalid PGN: FEN tag must be supplied with SetUp tag");this.load(o.FEN,{preserveHeaders:!0})}let h=r.root;for(;h;){if(h.move){let p=this._moveFromSan(h.move,e);if(p==null)throw new Error(`Invalid move in PGN: ${h.move}`);this._makeMove(p),this._incPositionCount()}h.comment!==void 0&&(this._comments[this.fen()]=h.comment),h=h.variations[0]}let u=r.result;u&&Object.keys(this._header).length&&this._header.Result!==u&&this.setHeader("Result",u)}_moveToSan(t,e){let i="";if(t.flags&y.KSIDE_CASTLE)i="O-O";else if(t.flags&y.QSIDE_CASTLE)i="O-O-O";else{if(t.flags&y.NULL_MOVE)return Ke;if(t.piece!==M){let r=si(t,e);i+=t.piece.toUpperCase()+r}t.flags&(y.CAPTURE|y.EP_CAPTURE)&&(t.piece===M&&(i+=N(t.from)[0]),i+="x"),i+=N(t.to),t.promotion&&(i+="="+t.promotion.toUpperCase())}return this._makeMove(t),this.isCheck()&&(this.isCheckmate()?i+="#":i+="+"),this._undoMove(),i}_moveFromSan(t,e=!1){let i=Le(t);if(e||(i==="0-0"?i="O-O":i==="0-0-0"&&(i="O-O-O")),i==Ke)return{color:this._turn,from:0,to:0,piece:"k",flags:y.NULL_MOVE};let r=yt(i),o=this._moves({legal:!0,piece:r});for(let m=0,_=o.length;m<_;m++)if(i===Le(this._moveToSan(o[m],o)))return o[m];if(e)return null;let f,h,u,p,d,v=!1;if(h=i.match(/([pnbrqkPNBRQK])?([a-h][1-8])x?-?([a-h][1-8])([qrbnQRBN])?/),h?(f=h[1],u=h[2],p=h[3],d=h[4],u.length==1&&(v=!0)):(h=i.match(/([pnbrqkPNBRQK])?([a-h]?[1-8]?)x?-?([a-h][1-8])([qrbnQRBN])?/),h&&(f=h[1],u=h[2],p=h[3],d=h[4],u.length==1&&(v=!0))),r=yt(i),o=this._moves({legal:!0,piece:f||r}),!p)return null;for(let m=0,_=o.length;m<_;m++)if(u){if((!f||f.toLowerCase()==o[m].piece)&&k[u]==o[m].from&&k[p]==o[m].to&&(!d||d.toLowerCase()==o[m].promotion))return o[m];if(v){let S=N(o[m].from);if((!f||f.toLowerCase()==o[m].piece)&&k[p]==o[m].to&&(u==S[0]||u==S[1])&&(!d||d.toLowerCase()==o[m].promotion))return o[m]}}else if(i===Le(this._moveToSan(o[m],o)).replace("x",""))return o[m];return null}ascii(){let t=`   +------------------------+
`;for(let e=k.a8;e<=k.h1;e++){if(fe(e)===0&&(t+=" "+"87654321"[te(e)]+" |"),this._board[e]){let i=this._board[e].type,o=this._board[e].color===O?i.toUpperCase():i.toLowerCase();t+=" "+o+" "}else t+=" . ";e+1&136&&(t+=`|
`,e+=8)}return t+=`   +------------------------+
`,t+="     a  b  c  d  e  f  g  h",t}perft(t){let e=this._moves({legal:!1}),i=0,r=this._turn;for(let o=0,f=e.length;o<f;o++)this._makeMove(e[o]),this._isKingAttacked(r)||(t-1>0?i+=this.perft(t-1):i++),this._undoMove();return i}setTurn(t){return this._turn==t?!1:(this.move("--"),!0)}turn(){return this._turn}board(){let t=[],e=[];for(let i=k.a8;i<=k.h1;i++)this._board[i]==null?e.push(null):e.push({square:N(i),type:this._board[i].type,color:this._board[i].color}),i+1&136&&(t.push(e),e=[],i+=8);return t}squareColor(t){if(t in k){let e=k[t];return(te(e)+fe(e))%2===0?"light":"dark"}return null}history({verbose:t=!1}={}){let e=[],i=[];for(;this._history.length>0;)e.push(this._undoMove());for(;;){let r=e.pop();if(!r)break;t?i.push(new se(this,r)):i.push(this._moveToSan(r,this._moves())),this._makeMove(r)}return i}_getPositionCount(t){return this._positionCount.get(t)??0}_incPositionCount(){this._positionCount.set(this._hash,(this._positionCount.get(this._hash)??0)+1)}_decPositionCount(t){let e=this._positionCount.get(t)??0;e===1?this._positionCount.delete(t):this._positionCount.set(t,e-1)}_pruneComments(){let t=[],e={},i=r=>{r in this._comments&&(e[r]=this._comments[r])};for(;this._history.length>0;)t.push(this._undoMove());for(i(this.fen());;){let r=t.pop();if(!r)break;this._makeMove(r),i(this.fen())}this._comments=e}getComment(){return this._comments[this.fen()]}setComment(t){this._comments[this.fen()]=t.replace("{","[").replace("}","]")}deleteComment(){return this.removeComment()}removeComment(){let t=this._comments[this.fen()];return delete this._comments[this.fen()],t}getComments(){return this._pruneComments(),Object.keys(this._comments).map(t=>({fen:t,comment:this._comments[t]}))}deleteComments(){return this.removeComments()}removeComments(){return this._pruneComments(),Object.keys(this._comments).map(t=>{let e=this._comments[t];return delete this._comments[t],{fen:t,comment:e}})}setCastlingRights(t,e){for(let r of[P,G])e[r]!==void 0&&(e[r]?this._castling[t]|=be[r]:this._castling[t]&=~be[r]);this._updateCastlingRights();let i=this.getCastlingRights(t);return(e[P]===void 0||e[P]===i[P])&&(e[G]===void 0||e[G]===i[G])}getCastlingRights(t){return{[P]:(this._castling[t]&be[P])!==0,[G]:(this._castling[t]&be[G])!==0}}moveNumber(){return this._moveNumber}};var Fe=n=>n.split(" ").slice(0,4).join(" "),je=n=>Number(n.split(" ")[4]);function Be(n){let t=n.history({verbose:!0}),e=n.fen(),i=new Map;function r(d){let v=Fe(d);i.set(v,(i.get(v)??0)+1)}r(t[0]?.before??e);for(let d of t)r(d.after);let o="*",f="",h=[];if(n.isCheckmate()?(o=n.turn()==="w"?"0-1":"1-0",f="Checkmate. "+(o==="1-0"?"White":"Black")+" wins."):(n.isStalemate()?f="Draw by stalemate.":n.isInsufficientMaterial()?f="Draw by insufficient material.":i.get(Fe(e))>=5?f="Draw by fivefold repetition.":je(e)>=150&&(f="Draw by the seventy-five-move rule."),f&&(o="1/2-1/2")),!f){let d=function(v,m,_,S){let A;(i.get(Fe(v))??0)>=m?A="Draw claimed by threefold repetition.":je(v)>=100&&(A="Draw claimed under the fifty-move rule."),A&&h.push({value:_,label:S,reason:A})};if(d(e,3,"now","Claim now"),!h.length&&(je(e)>=99||[...i.values()].some(v=>v>=2)))for(let v of n.moves({verbose:!0}))d(v.after,2,v.lan,v.san)}let p=n.isCheck()?n.findPiece({type:"k",color:n.turn()})[0]:null;return{history:t,result:o,reason:f,claims:h,checkedKing:p}}var St={"chess-rook":`<!-- @license lucide-static v1.85.0 - ISC -->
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
`};var C=n=>document.getElementById(n);function Ce(n,t){n.innerHTML=St[t],n.firstElementChild.setAttribute("aria-hidden","true")}document.querySelectorAll("[data-icon]").forEach(n=>Ce(n,n.dataset.icon));var $t={club:{name:"Club green",tile:"#536d53",light:"#ebddbe",rim:"#394639"},walnut:{name:"Walnut",tile:"#986947",light:"#e5cda9",rim:"#503b30"},slate:{name:"Midnight slate",tile:"#54697a",light:"#e0e0d4",rim:"#36434c"}},ze={p:"pawn",n:"knight",b:"bishop",r:"rook",q:"queen",k:"king"},ai={p:"\u265F",n:"\u265E",b:"\u265D",r:"\u265C",q:"\u265B",k:"\u265A"},Tt="flaskmate.club.v1",$=new ke,T=null,ie="3d",ue="club",U=!1,H=!1,Y=null,Se=!0,pe=null,Z="",J="e2",Ue=null,ae=null;try{let n=JSON.parse(localStorage.getItem(Tt));n&&(n.pgn&&$.loadPgn(n.pgn),pe=n.claimed??null,Object.hasOwn($t,n.finish)&&(ue=n.finish),n.view==="2d"&&(ie="2d"),U=n.blackSide===!0,H=n.sound===!0)}catch{$.reset()}var D=Be($);function de(){return D.claims.find(n=>n.value===pe)}function ne(){return de()?"1/2-1/2":D.result}function He(){pe=null,Z="",D=Be($)}function Q(){$.setHeader("Result",ne());try{localStorage.setItem(Tt,JSON.stringify({pgn:$.pgn(),claimed:pe,view:ie,finish:ue,blackSide:U,sound:H}))}catch{}}function Mt(){if(H)try{ae??=new AudioContext,ae.resume().catch(()=>{});let n=ae.createOscillator(),t=ae.createGain(),e=ae.currentTime;n.type="triangle",n.frequency.setValueAtTime(670,e),n.frequency.exponentialRampToValueAtTime(155,e+.065),t.gain.setValueAtTime(.15,e),t.gain.exponentialRampToValueAtTime(.001,e+.08),n.connect(t),t.connect(ae.destination),n.start(e),n.stop(e+.09)}catch{}}function Qe(n,t,e,i){C("dialog-title").textContent=n,C("dialog-copy").textContent=t,C("choices").replaceChildren(...e.map(([r,o])=>{let f=document.createElement("button");return f.value=r,f.textContent=o,f})),Ue=i,C("dialog").returnValue="cancel",C("dialog").showModal()}C("dialog").addEventListener("close",()=>{let n=Ue;Ue=null,C("dialog").returnValue!=="cancel"&&n?.(C("dialog").returnValue)});function Et(n,t,e){$.move({from:n,to:t,...e?{promotion:e}:{}}),T=null,He(),J=t,Mt(),Q(),K();let i=document.querySelector(".ledger");i.scrollTop=i.scrollHeight}function Ve(n){if(ne()!=="*")return;if(Z="",T===n){T=null,K();return}if(T){let e=$.moves({square:T,verbose:!0}).filter(i=>i.to===n);if(e.length){let i=T;e[0].promotion?Qe("Pawn promotion","Choose the piece your pawn becomes.",[["q","Queen"],["r","Rook"],["b","Bishop"],["n","Knight"]],r=>Et(i,n,r)):Et(i,n);return}}$.get(n)?.color===$.turn()?T=n:T?Z="The "+ze[$.get(T).type]+" on "+T+" cannot move to "+n+".":$.get(n)&&(Z=($.turn()==="w"?"White":"Black")+" moves next."),J=n,K()}function li(n){let t=de()?.reason||D.reason;if(t)return t;let e=$.turn()==="w"?"White":"Black",i=D.checkedKing?e+" is in check. ":"";return Z?i+Z:T&&!n.length?i+"The "+ze[$.get(T).type]+" on "+T+" has no legal moves.":T?i+T+" selected. Choose a highlighted square.":i.trim()||"Select a "+e.toLowerCase()+" piece to see its legal moves."}function ci(n,t){let e=C("flat"),i=e.contains(document.activeElement),o=$.board().flatMap((f,h)=>f.map((u,p)=>{let d="abcdefgh"[p]+(8-h),v=document.createElement("button");v.className=["sq",(h+p)%2?"dark":"",u?.color==="w"?"whitepiece":"",T===d?"selected":"",D.checkedKing===d?"in-check":"",n.includes(d)?"legal":"",u?"capture":"",t?.from===d||t?.to===d?"last":""].join(" "),v.dataset.square=d,v.tabIndex=d===J?0:-1,v.setAttribute("aria-label",d+(u?" "+(u.color==="w"?"white ":"black ")+ze[u.type]:" empty")+(n.includes(d)?", legal move":"")+(D.checkedKing===d?", in check":"")),v.setAttribute("aria-pressed",String(T===d)),u&&(v.textContent=ai[u.type],v.draggable=u.color===$.turn()&&ne()==="*");let m=p===(U?7:0)?String(8-h):"",_=h===(U?0:7)?"abcdefgh"[p]:"";if(m||_){let S=document.createElement("small");S.textContent=_+m,v.append(S)}return v}));e.replaceChildren(...U?o.reverse():o),i&&e.querySelector('[tabindex="0"]')?.focus({preventScroll:!0})}C("flat").onclick=n=>{let t=n.target.closest("button")?.dataset.square;t&&(J=t,Ve(t))};C("flat").onkeydown=n=>{let t={ArrowLeft:[-1,0],ArrowRight:[1,0],ArrowUp:[0,-1],ArrowDown:[0,1]}[n.key];if(!t)return;n.preventDefault();let e=[...C("flat").children],i=e.indexOf(document.activeElement),r=i%8+t[0],o=Math.floor(i/8)+t[1];if(r<0||r>7||o<0||o>7)return;let f=e[o*8+r];e[i].tabIndex=-1,f.tabIndex=0,J=f.dataset.square,f.focus()};C("flat").ondragstart=n=>{let t=n.target.closest("button")?.dataset.square;t&&n.dataTransfer.setData("text/plain",t)};C("flat").ondragover=n=>n.preventDefault();C("flat").ondrop=n=>{n.preventDefault();let t=n.dataTransfer.getData("text/plain"),e=n.target.closest("button")?.dataset.square;/^[a-h][1-8]$/.test(t)&&e&&t!==e&&It(t,e)};function Pt(n){return ne()==="*"&&$.get(n)?.color===$.turn()}function hi(n){T=n,J=n,Z="",K()}function It(n,t){Pt(n)&&(T=n,$.get(t)?.color===$.turn()?(Z="Your own piece occupies "+t+".",K()):Ve(t))}function K(){let n=D.history,t=n.at(-1),e=T?[...new Set($.moves({square:T,verbose:!0}).map(h=>h.to))]:[],i=ie==="3d"&&Se,r=$t[ue];C("viewport").hidden=!i,C("flat").hidden=i,Y?.show(i),i?Y?.render($,T,e,t,r,D.checkedKing):ci(e,t),C("view3").setAttribute("aria-pressed",String(i)),C("view2").setAttribute("aria-pressed",String(!i)),C("view3").disabled=!Se,C("view-label").textContent=i?"3D BOARD":"2D BOARD",Ce(document.querySelector(".stage-tag i"),i?"box":"grid-2x2");let o=C("gesture");o.lastChild.textContent=i?" Drag a piece to move":" Select to move",Ce(o.querySelector("i"),i?"orbit":"mouse-pointer-2"),C("finish-name").textContent=r.name,document.body.style.setProperty("--tile",r.tile),document.body.style.setProperty("--light",r.light),document.querySelectorAll("[data-finish]").forEach(h=>h.setAttribute("aria-pressed",String(h.dataset.finish===ue)));for(let[h,u]of[["w","white"],["b","black"]]){let p=$.turn()===h,d="";ne()==="1/2-1/2"?d="Draw":ne()!=="*"?d=p?"":"Winner":p&&(d=D.checkedKing?"In check":"To move"),C(u).querySelector(".turn").textContent=d}let f=[];for(let h=0;h<n.length;h+=2){let u=document.createElement("tr");for(let p of[h/2+1,n[h].san,n[h+1]?.san??"\u2014"]){let d=document.createElement("td");d.textContent=p,u.append(d)}f.push(u)}C("moves").replaceChildren(...f),C("empty").hidden=!!n.length,C("count").textContent=n.length+(n.length===1?" move":" moves"),C("undo").disabled=!n.length&&!de(),C("undo-label").textContent=de()?"Undo claim":"Undo move",C("claim").hidden=!D.claims.length||ne()!=="*",C("status").textContent=li(e),C("sound").setAttribute("aria-pressed",String(H)),C("sound").setAttribute("aria-label",H?"Turn sound off":"Turn sound on"),C("sound").querySelector("span").textContent=H?"Sound on":"Sound off",Ce(C("sound").querySelector("i"),H?"volume-2":"volume-x")}C("sound").onclick=()=>{H=!H,Mt(),Q(),K()};C("undo").onclick=()=>{let n=de()?null:$.undo();He(),T=null,n&&(J=n.from),Q(),K()};C("claim").onclick=()=>{let n=D.claims[0]?.value==="now";Qe("Claim a draw?",n?D.claims[0].reason.replace("Draw claimed","You can claim a draw"):"Choose the move you intend to play. A successful claim ends the game before that move is played.",D.claims.map(t=>[t.value,t.label]),t=>{D.claims.some(e=>e.value===t)&&(pe=t,T=null,Q(),K())})};C("new").onclick=()=>Qe("Start a new game?",$.history().length?"This clears the current scorebook and resets the pieces.":"Set the pieces for a fresh match. White moves first.",[["new","Start game"]],()=>{$.reset(),He(),T=null,U=!1,J="e2",Y?.flip(!1),Q(),K()});C("flip").onclick=()=>{U=!U,Y?.flip(U),Q(),K()};document.querySelectorAll("[data-finish]").forEach(n=>n.onclick=()=>{ue=n.dataset.finish,Q(),K()});async function Nt(){if(!(Y||!Se))try{let{createBoard:n}=await import("./chunks/board3d-B2VORSBF.js");if(Y)return;Y=n(C("viewport"),{onSelect:Ve,canDrag:Pt,startDrag:hi,drop:It,onFailure:At}),Y.flip(U),K()}catch(n){console.warn("3D board unavailable",n),At()}}function At(){Se=!1,ie="2d",C("view3").title="3D requires WebGL in this browser",K()}C("view2").onclick=()=>{ie="2d",Q(),K()};C("view3").onclick=()=>{ie="3d",Q(),K(),Nt()};K();ie==="3d"&&Nt();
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
