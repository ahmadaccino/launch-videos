import React, {type CSSProperties} from "react";
import {AbsoluteFill, Easing, Html5Audio, Img, Sequence, interpolate, staticFile, useCurrentFrame} from "remotion";

const ink = "#071d38", paper = "#f7f6f1", blue = "#195caa";
const pace = (f:number,a:number,b:number) => interpolate(f,[a,b],[0,1],{extrapolateLeft:"clamp",extrapolateRight:"clamp",easing:Easing.bezier(.22,1,.36,1)});
const micro:CSSProperties={fontFamily:"Text",fontSize:21,letterSpacing:3.1,textTransform:"uppercase"};
const abs=(left:number,top:number):CSSProperties=>({position:"absolute",left,top});
const large:CSSProperties={fontFamily:"Display",fontWeight:400,lineHeight:1,letterSpacing:"-.048em",margin:0};

function Wordmark({light=false}:{light?:boolean}) {
  return <Img src={staticFile("america.svg")} style={{width:260,height:49,filter:light?"brightness(0) invert(1)":"brightness(0)"}}/>;
}
function Route({f,dark=false}:{f:number;dark?:boolean}){
  const x=pace(f,0,105);
  return <svg viewBox="0 0 1920 1080" style={{position:"absolute",inset:0,width:"100%",height:"100%"}} fill="none" aria-hidden>
    <defs><pattern id="dots" width="42" height="42" patternUnits="userSpaceOnUse"><circle cx="2" cy="2" r="1.4" fill={dark?"#7f9db2":"#85939a"}/></pattern></defs>
    <rect width="1920" height="1080" fill="url(#dots)" opacity=".22"/>
    {[0,1,2].map(i=><path key={i} transform={`translate(0,${i*14})`} d="M-80 970 H440 Q510 970 570 910 L1220 260 Q1280 200 1360 200 H2020" stroke={dark?"#91bde3":"#90aeb3"} strokeWidth={i===1?3:1} opacity={dark?".36":".42"} pathLength="1" strokeDasharray={`${x} 1`}/>)}
  </svg>;
}
function Intro(){
  const f=useCurrentFrame(),t=pace(f,0,22);
  return <AbsoluteFill style={{background:ink,color:paper}}><Route f={f} dark/>
    <div style={abs(106,83)}><Wordmark light/></div>
    <div style={{...abs(108,290),transform:`translateY(${26*(1-t)}px)`,opacity:t}}>
      <div style={{...micro,color:"#b3d8ee"}}>New on America.gov</div>
      <div style={{...large,fontSize:155,marginTop:38}}>TSA PreCheck<span style={{fontSize:42,verticalAlign:"top",lineHeight:2}}>®</span></div>
      <div style={{...large,fontSize:116,color:"#b7dcf4",marginTop:12}}>starts near you.</div>
    </div>
    <div style={{...abs(113,906),fontSize:31}}>Find a place to enroll.</div>
  </AbsoluteFill>;
}
type ShotProps={number:string;kicker:string;title:string[];caption:string;asset:string;prior?:string;cut?:number;anchor?:[number,number];duration:number};
function Shot({number,kicker,title,caption,asset,prior,cut=8,anchor,duration}:ShotProps){
  const f=useCurrentFrame(),intro=pace(f,0,16),reveal=pace(f,cut,cut+12);
  const cx=1406,cy=537,w=459,h=918;
  const phone=(src:string,opacity:number)=><Img src={staticFile(src+".png")} style={{width:"100%",height:"100%",position:"absolute",inset:0,opacity}}/>;
  const tap=anchor?pace(f,cut-16,cut+10):1;
  const closeUp=(number==="03"||number==="04")?0.36*pace(f,cut,cut+36):number==="02"?.12*pace(f,6,90):0;
  return <AbsoluteFill style={{background:paper,color:ink}}>
    <Route f={110}/>
    <div style={{...abs(82,64),transform:"scale(.75)",transformOrigin:"top left"}}><Wordmark/></div>
    <div style={{...abs(84,317),width:880,transform:`translateY(${18*(1-intro)}px)`,opacity:intro}}>
      <div style={{...micro,color:blue}}>{number} &nbsp;/&nbsp; {kicker}</div>
      <div style={{...large,fontSize:108,marginTop:29}}>{title.map(line=><div key={line}>{line}</div>)}</div>
      <div style={{fontSize:35,lineHeight:1.28,maxWidth:780,marginTop:31,color:"#354b60"}}>{caption}</div>
    </div>
    <div style={{...abs(cx-w/2-10,cy-h/2-10),width:w,height:h,transform:`scale(${1+closeUp})`,transformOrigin:number==="02"?"50% 50%":"50% 100%",background:"#101b24",border:"10px solid #101b24",outline:"2px solid #9fa7ac",borderRadius:58,overflow:"hidden",boxShadow:"0 30px 65px #142e4526"}}>
      {prior&&phone(prior,1)}{phone(asset,prior?reveal:1)}
      {anchor&&tap>0&&tap<1&&<div style={{position:"absolute",left:anchor[0]+"%",top:anchor[1]+"%",width:32+52*tap,height:32+52*tap,border:"4px solid #176bae",background:"#c5e5ff55",borderRadius:"50%",transform:"translate(-50%,-50%)",opacity:Math.sin(Math.PI*tap)}}/>}
    </div>
    <div style={{...abs(84,974),...micro,fontSize:16,color:"#516575"}}>TSA PreCheck &nbsp; / &nbsp; Enrollment finder</div>
    <div style={{...abs(84,948),display:"flex",gap:8}}>{[1,2,3,4].map((n)=><div key={n} style={{width:91,height:4,background:"#c4cdd0"}}><div style={{height:"100%",background:blue,width:`${n<Number(number)?100:n===Number(number)?Math.min(100,100*f/(duration-1)):0}%`}}/></div>)}</div>
  </AbsoluteFill>;
}
function Outro(){
  const f=useCurrentFrame(),t=pace(f,0,19);
  return <AbsoluteFill style={{background:ink,color:paper}}><Route f={f} dark/>
    <div style={abs(106,83)}><Wordmark light/></div>
    <div style={{...abs(108,280),opacity:t,transform:`translateY(${20*(1-t)}px)`}}>
      <div style={{...micro,color:"#b3d8ee"}}>Try it in chat</div>
      <div style={{...large,fontSize:112,marginTop:42}}>“How do I apply for<br/>TSA PreCheck?”</div>
      <div style={{marginTop:46,fontSize:39,color:"#b7dcf4"}}>America.gov/chat</div>
    </div>
  </AbsoluteFill>;
}
/** The first cut: a narrated walkthrough with a soundtrack. Kept for reference; the launch film is `Film.tsx`. */
export function Walkthrough(){return <AbsoluteFill style={{fontFamily:"Text",background:paper}}>
  <style>{`@font-face{font-family:Display;src:url('${staticFile("display.woff2")}')}@font-face{font-family:Text;src:url('${staticFile("text.woff2")}')}`}</style>
  <Sequence name="Title" durationInFrames={90}><Intro/></Sequence>
  <Sequence name="Ask and enter ZIP" from={90} durationInFrames={165}><Shot number="01" kicker="Start in chat" title={["Where can","I enroll?"]} caption="Ask about TSA PreCheck. Enter your ZIP code or share your location." prior="chat" asset="zip" cut={76} anchor={[49,44]} duration={165}/></Sequence>
  <Sequence name="Compare map pins" from={255} durationInFrames={135}><Shot number="02" kicker="Compare locations" title={["See nearby","enrollment fees."]} caption="Each price pin is an enrollment location. Pan the map to explore farther out." asset="map" duration={135}/></Sequence>
  <Sequence name="Filter by hours" from={390} durationInFrames={150}><Shot number="03" kicker="Narrow it down" title={["Need a","weekend?"]} caption="Open Hours and choose Weekends to find centers that fit your schedule." prior="map" asset="hours" cut={35} anchor={[45,4]} duration={150}/></Sequence>
  <Sequence name="Provider handoff" from={540} durationInFrames={165}><Shot number="04" kicker="Choose a center" title={["Check the hours.","Then book."]} caption="Tap a pin for the address and hours. Make appointment opens the provider’s site." prior="filtered" asset="detail" cut={40} duration={165}/></Sequence>
  <Sequence name="End card" from={705} durationInFrames={105}><Outro/></Sequence>
  <Html5Audio src={staticFile("score.wav")}/>
</AbsoluteFill>}
