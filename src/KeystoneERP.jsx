import React, { useState, useEffect, useMemo } from "react";
import {
  LayoutDashboard, Building2, ClipboardList, FileSpreadsheet, ShoppingCart,
  Boxes, HardHat, Truck, Users, Wallet, FileWarning, ShieldCheck, FolderOpen,
  Search, Bell, ChevronDown, ChevronRight, Plus, ArrowUpRight, ArrowDownRight,
  CircleDot, CheckCircle2, AlertTriangle, Clock, Filter, MoreHorizontal,
  Calendar, MapPin, TrendingUp, Menu, X, Settings, BarChart3, Hammer,
  ArrowRight, Download, Paperclip, Phone, Mail, ChevronLeft, Layers
} from "lucide-react";
import {
  ResponsiveContainer, AreaChart, Area, BarChart, Bar, LineChart, Line,
  XAxis, YAxis, CartesianGrid, Tooltip, Cell, PieChart, Pie
} from "recharts";

/* ============================== DESIGN TOKENS ============================== */
const C = {
  ink:"#15181E", steel:"#1B2027", steel2:"#222932", rail:"#13171D", railLine:"#2A313B",
  canvas:"#F3F4F7", surface:"#FFFFFF", surface2:"#FAFBFC",
  line:"#E4E7EC", line2:"#EEF0F3",
  text:"#161A20", sub:"#5C6373", faint:"#919AA8",
  amber:"#EC6A2C", amberDk:"#CF5418", amberSoft:"#FCEBE0",
  blue:"#2F5BD0", blueSoft:"#E8EEFC",
  green:"#13A05A", greenSoft:"#E2F4EC",
  red:"#DB3B3B", redSoft:"#FBE7E7",
  yellow:"#D69A00", yellowSoft:"#FBF1D5",
  purple:"#7459EE", purpleSoft:"#ECE8FD",
  teal:"#108B8B", tealSoft:"#DFF1F1",
};
const F = {
  disp:"'Space Grotesk', system-ui, sans-serif",
  body:"'Inter', system-ui, sans-serif",
  mono:"'JetBrains Mono', ui-monospace, monospace",
};

function GlobalStyle(){
  return (<style>{`
    @import url('https://fonts.googleapis.com/css2?family=Space+Grotesk:wght@400;500;600;700&family=Inter:wght@400;450;500;600;700&family=JetBrains+Mono:wght@400;500;600&display=swap');
    *{box-sizing:border-box;}
    ::selection{background:${C.amber};color:#fff;}
    .ks-scroll::-webkit-scrollbar{width:10px;height:10px;}
    .ks-scroll::-webkit-scrollbar-thumb{background:#cfd4dc;border-radius:8px;border:2px solid transparent;background-clip:padding-box;}
    .ks-scroll::-webkit-scrollbar-track{background:transparent;}
    .ks-row{transition:background .12s ease;}
    .ks-row:hover{background:${C.surface2};}
    .ks-nav{transition:background .12s ease,color .12s ease;}
    .ks-card{transition:box-shadow .15s ease,transform .15s ease,border-color .15s ease;}
    .ks-lift:hover{box-shadow:0 8px 24px -10px rgba(20,25,35,.18);border-color:#d6dbe3;transform:translateY(-1px);}
    .ks-btn{transition:all .12s ease;}
    .ks-fade{animation:ksfade .28s ease both;}
    @keyframes ksfade{from{opacity:0;transform:translateY(6px);}to{opacity:1;transform:none;}}
    @keyframes ksbar{from{width:0;}}
    @media (prefers-reduced-motion: reduce){*{animation:none!important;transition:none!important;}}
    .blueprint{background-image:linear-gradient(${C.railLine} 1px,transparent 1px),linear-gradient(90deg,${C.railLine} 1px,transparent 1px);background-size:22px 22px;}
  `}</style>);
}

/* ============================== MOCK DATA ============================== */
const PROJECTS = [
  {id:"PRJ-2041", name:"Harbourside Tower", type:"Commercial High-Rise", client:"Pacific REIT", loc:"Perth CBD, WA",
    value:48200000, spent:27800000, pct:62, status:"On Track", health:"green", pm:"D. Whitlock", start:"Mar 2025", end:"Sep 2026", crew:142, margin:11.4},
  {id:"PRJ-2038", name:"Riverview Medical Centre", type:"Healthcare", client:"WA Health Trust", loc:"Nedlands, WA",
    value:23600000, spent:11200000, pct:41, status:"Budget Risk", health:"red", pm:"S. Okafor", start:"Jun 2025", end:"Feb 2027", crew:64, margin:6.2},
  {id:"PRJ-2052", name:"Eastlake Industrial Park", type:"Industrial", client:"Lumen Logistics", loc:"Kewdale, WA",
    value:15900000, spent:2860000, pct:18, status:"On Track", health:"green", pm:"R. Castellano", start:"Jan 2026", end:"Nov 2026", crew:38, margin:13.1},
  {id:"PRJ-2029", name:"Northgate School Extension", type:"Education", client:"Dept. of Education", loc:"Joondalup, WA",
    value:8420000, spent:7410000, pct:88, status:"Schedule Watch", health:"yellow", pm:"M. Tran", start:"Aug 2024", end:"Aug 2026", crew:29, margin:9.0},
  {id:"PRJ-2055", name:"Parkland Townhomes — Stage 2", type:"Residential", client:"Greenfield Devs", loc:"Baldivis, WA",
    value:12100000, spent:840000, pct:7, status:"On Track", health:"green", pm:"R. Castellano", start:"May 2026", end:"Jul 2027", crew:21, margin:12.6},
  {id:"PRJ-2018", name:"Civic Library Refurbishment", type:"Government", client:"City of Fremantle", loc:"Fremantle, WA",
    value:5240000, spent:5030000, pct:96, status:"Closing Out", health:"green", pm:"M. Tran", start:"Feb 2025", end:"Jul 2026", crew:12, margin:10.2},
];

const fmtM = (n)=> "$"+(n/1e6).toFixed(n>=1e7?1:2)+"M";
const fmtK = (n)=> "$"+(n/1e3).toFixed(0)+"K";
const fmt$ = (n)=> "$"+n.toLocaleString("en-AU");
const healthColor = (h)=> ({green:C.green, yellow:C.yellow, red:C.red}[h]||C.sub);
const healthSoft  = (h)=> ({green:C.greenSoft, yellow:C.yellowSoft, red:C.redSoft}[h]||C.line2);

const CASHFLOW = [
  {m:"Jan",in:3.2,out:2.8},{m:"Feb",in:3.6,out:3.1},{m:"Mar",in:4.1,out:3.4},
  {m:"Apr",in:3.9,out:3.7},{m:"May",in:4.4,out:3.9},{m:"Jun",in:4.8,out:4.2},
  {m:"Jul",in:5.1,out:4.4},{m:"Aug",in:4.7,out:4.6},
];
const BIDPIPE = [
  {stage:"Identified",v:62},{stage:"Qualifying",v:48},{stage:"Estimating",v:31},
  {stage:"Submitted",v:24},{stage:"Negotiating",v:11},{stage:"Won",v:7},
];
const COSTCODES = [
  {code:"01-700", name:"Preliminaries & Site Setup", budget:2.1, actual:1.94, eac:2.05},
  {code:"03-300", name:"Concrete — Cast in Place", budget:9.6, actual:6.8, eac:9.9},
  {code:"05-120", name:"Structural Steel", budget:7.2, actual:5.1, eac:7.0},
  {code:"08-440", name:"Curtain Wall & Glazing", budget:6.4, actual:2.2, eac:6.7},
  {code:"23-000", name:"HVAC", budget:4.3, actual:1.6, eac:4.4},
  {code:"26-000", name:"Electrical", budget:3.9, actual:1.7, eac:3.8},
];

/* ============================== UI PRIMITIVES ============================== */
function Pill({children, color=C.sub, bg=C.line2, mono}){
  return <span style={{display:"inline-flex",alignItems:"center",gap:5,background:bg,color,
    fontFamily:mono?F.mono:F.body,fontWeight:600,fontSize:11.5,letterSpacing:mono?0.2:0,
    padding:"3px 9px",borderRadius:7,lineHeight:1.4,whiteSpace:"nowrap"}}>{children}</span>;
}
function StatusPill({h, label}){
  return <span style={{display:"inline-flex",alignItems:"center",gap:6,background:healthSoft(h),
    color:healthColor(h),fontWeight:600,fontSize:12,padding:"4px 10px",borderRadius:20}}>
    <span style={{width:7,height:7,borderRadius:9,background:healthColor(h)}}/>{label}</span>;
}
function Code({children}){
  return <span style={{fontFamily:F.mono,fontSize:12.5,color:C.sub,fontWeight:500,letterSpacing:0.2}}>{children}</span>;
}
function Btn({children, primary, ghost, sm, icon:Icon, onClick, style}){
  const base={display:"inline-flex",alignItems:"center",justifyContent:"center",gap:7,
    fontFamily:F.body,fontWeight:600,fontSize:sm?12.5:13.5,borderRadius:9,cursor:"pointer",
    padding:sm?"7px 12px":"9px 15px",border:"1px solid transparent",lineHeight:1,whiteSpace:"nowrap"};
  const variant = primary
    ? {background:C.amber,color:"#fff",boxShadow:"0 1px 2px rgba(207,84,24,.3)"}
    : ghost
    ? {background:"transparent",color:C.sub,border:`1px solid ${C.line}`}
    : {background:C.ink,color:"#fff"};
  return <button className="ks-btn" onClick={onClick} style={{...base,...variant,...style}}
    onMouseEnter={e=>{if(primary)e.currentTarget.style.background=C.amberDk; else if(ghost){e.currentTarget.style.background=C.surface2;e.currentTarget.style.color=C.text;} else e.currentTarget.style.background="#000";}}
    onMouseLeave={e=>{if(primary)e.currentTarget.style.background=C.amber; else if(ghost){e.currentTarget.style.background="transparent";e.currentTarget.style.color=C.sub;} else e.currentTarget.style.background=C.ink;}}>
    {Icon&&<Icon size={sm?14:15} strokeWidth={2.4}/>}{children}</button>;
}
function Card({children, pad=18, style, lift}){
  return <div className={"ks-card"+(lift?" ks-lift":"")} style={{background:C.surface,
    border:`1px solid ${C.line}`,borderRadius:14,padding:pad,...style}}>{children}</div>;
}
function SectionHead({eyebrow, title, sub, right}){
  return <div style={{display:"flex",justifyContent:"space-between",alignItems:"flex-end",gap:16,marginBottom:16,flexWrap:"wrap"}}>
    <div>
      {eyebrow&&<div style={{fontFamily:F.mono,fontSize:11,letterSpacing:1.4,color:C.amber,fontWeight:600,textTransform:"uppercase",marginBottom:6}}>{eyebrow}</div>}
      <h2 style={{margin:0,fontFamily:F.disp,fontWeight:700,fontSize:21,color:C.text,letterSpacing:-0.3}}>{title}</h2>
      {sub&&<p style={{margin:"5px 0 0",color:C.sub,fontSize:13.5,maxWidth:560,lineHeight:1.5}}>{sub}</p>}
    </div>
    {right}
  </div>;
}
function Meter({pct, color=C.amber, h=7, track=C.line2}){
  return <div style={{background:track,borderRadius:8,height:h,width:"100%",overflow:"hidden"}}>
    <div style={{width:Math.min(100,pct)+"%",height:"100%",background:color,borderRadius:8,animation:"ksbar .9s ease"}}/></div>;
}
function Avatar({name, size=30, bg=C.steel2}){
  const init=name.split(/[ .]+/).filter(Boolean).slice(0,2).map(s=>s[0]).join("").toUpperCase();
  return <div style={{width:size,height:size,borderRadius:size,background:bg,color:"#fff",
    display:"flex",alignItems:"center",justifyContent:"center",fontSize:size*0.36,fontWeight:600,
    fontFamily:F.body,flexShrink:0}}>{init}</div>;
}
function KPI({label, value, delta, deltaDir, icon:Icon, accent=C.amber, foot}){
  const up = deltaDir==="up";
  return <Card pad={17} lift style={{position:"relative",overflow:"hidden"}}>
    <div style={{position:"absolute",top:0,left:0,width:3,height:"100%",background:accent}}/>
    <div style={{display:"flex",justifyContent:"space-between",alignItems:"flex-start"}}>
      <div style={{fontSize:12.5,color:C.sub,fontWeight:500}}>{label}</div>
      {Icon&&<div style={{width:30,height:30,borderRadius:9,background:C.surface2,border:`1px solid ${C.line}`,display:"flex",alignItems:"center",justifyContent:"center"}}><Icon size={15} color={accent} strokeWidth={2.2}/></div>}
    </div>
    <div style={{fontFamily:F.disp,fontWeight:700,fontSize:27,color:C.text,marginTop:10,letterSpacing:-0.5}}>{value}</div>
    <div style={{display:"flex",alignItems:"center",gap:8,marginTop:7}}>
      {delta&&<span style={{display:"inline-flex",alignItems:"center",gap:3,color:up?C.green:C.red,fontWeight:600,fontSize:12.5}}>
        {up?<ArrowUpRight size={14}/>:<ArrowDownRight size={14}/>}{delta}</span>}
      {foot&&<span style={{color:C.faint,fontSize:12}}>{foot}</span>}
    </div>
  </Card>;
}
function Table({cols, children, minW=720}){
  return <div className="ks-scroll" style={{overflowX:"auto"}}>
    <table style={{width:"100%",minWidth:minW,borderCollapse:"collapse"}}>
      <thead><tr>{cols.map((c,i)=><th key={i} style={{textAlign:c.r?"right":"left",
        fontFamily:F.body,fontSize:11,letterSpacing:0.6,textTransform:"uppercase",color:C.faint,
        fontWeight:600,padding:"0 16px 11px",whiteSpace:"nowrap"}}>{c.h}</th>)}</tr></thead>
      <tbody>{children}</tbody>
    </table></div>;
}
function Td({children, r, style}){
  return <td style={{padding:"13px 16px",borderTop:`1px solid ${C.line2}`,fontSize:13.5,
    color:C.text,textAlign:r?"right":"left",verticalAlign:"middle",...style}}>{children}</td>;
}
function Tabs({tabs, active, onChange}){
  return <div style={{display:"flex",gap:4,borderBottom:`1px solid ${C.line}`,marginBottom:20,overflowX:"auto"}} className="ks-scroll">
    {tabs.map(t=>{const on=t===active;return <button key={t} onClick={()=>onChange(t)}
      style={{background:"none",border:"none",cursor:"pointer",padding:"10px 4px",marginRight:16,
      fontFamily:F.body,fontWeight:on?600:500,fontSize:13.5,color:on?C.text:C.faint,
      borderBottom:`2px solid ${on?C.amber:"transparent"}`,whiteSpace:"nowrap",transition:"color .12s"}}>{t}</button>;})}
  </div>;
}
function MiniDot({c}){return <span style={{width:8,height:8,borderRadius:9,background:c,display:"inline-block"}}/>;}

/* ============================== NAV CONFIG ============================== */
const NAV = [
  {group:"Overview", items:[
    {id:"dashboard", label:"Command Center", icon:LayoutDashboard},
  ]},
  {group:"Delivery", items:[
    {id:"projects", label:"Projects", icon:Building2, badge:"6"},
    {id:"estimating", label:"Estimating & Bids", icon:FileSpreadsheet},
    {id:"controls", label:"Variations & RFIs", icon:FileWarning, dot:C.amber},
  ]},
  {group:"Supply Chain", items:[
    {id:"procurement", label:"Procurement", icon:ShoppingCart},
    {id:"inventory", label:"Inventory & Materials", icon:Boxes},
    {id:"subcontractors", label:"Subcontractors", icon:HardHat},
    {id:"equipment", label:"Plant & Equipment", icon:Truck},
  ]},
  {group:"People & Cost", items:[
    {id:"workforce", label:"Workforce & Time", icon:Users},
    {id:"finance", label:"Finance", icon:Wallet},
  ]},
  {group:"Compliance", items:[
    {id:"safety", label:"Safety & HSE", icon:ShieldCheck, dot:C.red},
    {id:"documents", label:"Documents", icon:FolderOpen},
  ]},
];
const TITLES = {
  dashboard:"Command Center", projects:"Projects", estimating:"Estimating & Bids",
  controls:"Variations & RFIs", procurement:"Procurement", inventory:"Inventory & Materials",
  subcontractors:"Subcontractors", equipment:"Plant & Equipment", workforce:"Workforce & Time",
  finance:"Finance", safety:"Safety & HSE", documents:"Documents", project:"Project Detail",
};

/* ============================== SIDEBAR ============================== */
function Sidebar({view, setView, mobile, open, onClose}){
  const wrap = {width:248,background:C.rail,height:"100%",display:"flex",flexDirection:"column",
    flexShrink:0,borderRight:`1px solid ${C.railLine}`};
  const mob = mobile?{position:"fixed",top:0,left:0,zIndex:60,transform:open?"none":"translateX(-100%)",
    transition:"transform .25s ease",boxShadow:open?"0 0 0 100vw rgba(0,0,0,.45)":"none"}:{};
  return <aside style={{...wrap,...mob}}>
    {/* logo */}
    <div className="blueprint" style={{padding:"18px 18px 16px",borderBottom:`1px solid ${C.railLine}`,position:"relative"}}>
      <div style={{display:"flex",alignItems:"center",gap:11}}>
        <div style={{width:36,height:36,borderRadius:10,background:C.amber,display:"flex",alignItems:"center",justifyContent:"center",boxShadow:"0 2px 8px rgba(236,106,44,.4)"}}>
          <Layers size={20} color="#fff" strokeWidth={2.4}/></div>
        <div>
          <div style={{fontFamily:F.disp,fontWeight:700,fontSize:17,color:"#fff",letterSpacing:-0.3,lineHeight:1}}>KEYSTONE</div>
          <div style={{fontFamily:F.mono,fontSize:9.5,letterSpacing:1.5,color:"#7C8595",marginTop:3}}>CONSTRUCTION ERP</div>
        </div>
        {mobile&&<button onClick={onClose} style={{marginLeft:"auto",background:"none",border:"none",cursor:"pointer",color:"#7C8595"}}><X size={20}/></button>}
      </div>
    </div>
    {/* nav */}
    <nav className="ks-scroll" style={{flex:1,overflowY:"auto",padding:"12px 12px 16px"}}>
      {NAV.map(sec=>(
        <div key={sec.group} style={{marginBottom:16}}>
          <div style={{fontFamily:F.body,fontSize:10,letterSpacing:1.2,textTransform:"uppercase",
            color:"#5C6678",fontWeight:600,padding:"6px 10px 8px"}}>{sec.group}</div>
          {sec.items.map(it=>{
            const on = view===it.id || (view==="project"&&it.id==="projects");
            return <button key={it.id} className="ks-nav" onClick={()=>{setView(it.id);mobile&&onClose();}}
              style={{display:"flex",alignItems:"center",gap:11,width:"100%",border:"none",cursor:"pointer",
              background:on?C.steel2:"transparent",color:on?"#fff":"#A3ABBA",borderRadius:9,
              padding:"9px 10px",fontFamily:F.body,fontWeight:on?600:500,fontSize:13.5,textAlign:"left",
              position:"relative",marginBottom:2}}
              onMouseEnter={e=>{if(!on){e.currentTarget.style.background="#1A1F27";e.currentTarget.style.color="#D5DAE3";}}}
              onMouseLeave={e=>{if(!on){e.currentTarget.style.background="transparent";e.currentTarget.style.color="#A3ABBA";}}}>
              {on&&<span style={{position:"absolute",left:0,top:8,bottom:8,width:3,background:C.amber,borderRadius:4}}/>}
              <it.icon size={17} strokeWidth={2.1} color={on?C.amber:"#7C8595"}/>
              <span style={{flex:1}}>{it.label}</span>
              {it.badge&&<span style={{background:C.steel2,color:"#A3ABBA",fontSize:10.5,fontWeight:600,padding:"1px 7px",borderRadius:20}}>{it.badge}</span>}
              {it.dot&&<span style={{width:7,height:7,borderRadius:9,background:it.dot}}/>}
            </button>;
          })}
        </div>
      ))}
    </nav>
    {/* user */}
    <div style={{borderTop:`1px solid ${C.railLine}`,padding:12}}>
      <div style={{display:"flex",alignItems:"center",gap:10,padding:"6px 8px"}}>
        <Avatar name="Sandeep Kumar" size={34} bg={C.amber}/>
        <div style={{flex:1,minWidth:0}}>
          <div style={{color:"#fff",fontSize:13,fontWeight:600,whiteSpace:"nowrap",overflow:"hidden",textOverflow:"ellipsis"}}>Sandeep Kumar</div>
          <div style={{color:"#7C8595",fontSize:11}}>Systems Analyst</div>
        </div>
        <Settings size={16} color="#7C8595"/>
      </div>
    </div>
  </aside>;
}

/* ============================== TOPBAR ============================== */
function Topbar({title, onMenu, mobile}){
  return <header style={{height:62,background:C.surface,borderBottom:`1px solid ${C.line}`,
    display:"flex",alignItems:"center",gap:14,padding:"0 20px",flexShrink:0,position:"sticky",top:0,zIndex:30}}>
    {mobile&&<button onClick={onMenu} style={{background:"none",border:"none",cursor:"pointer",color:C.text}}><Menu size={22}/></button>}
    <div style={{display:mobile?"none":"flex",alignItems:"center",gap:9}}>
      <span style={{fontFamily:F.disp,fontWeight:600,fontSize:16,color:C.text}}>{title}</span>
    </div>
    {/* project switcher */}
    <button className="ks-btn" style={{display:mobile?"none":"flex",alignItems:"center",gap:9,marginLeft:14,
      background:C.surface2,border:`1px solid ${C.line}`,borderRadius:9,padding:"7px 12px",cursor:"pointer"}}>
      <Building2 size={15} color={C.amber} strokeWidth={2.2}/>
      <span style={{fontSize:13,fontWeight:600,color:C.text}}>Harbourside Tower</span>
      <Code>PRJ-2041</Code>
      <ChevronDown size={15} color={C.faint}/>
    </button>
    <div style={{flex:1}}/>
    {/* search */}
    <div style={{display:"flex",alignItems:"center",gap:9,background:C.surface2,border:`1px solid ${C.line}`,
      borderRadius:10,padding:"8px 13px",width:mobile?44:300,overflow:"hidden"}}>
      <Search size={16} color={C.faint}/>
      {!mobile&&<input placeholder="Search projects, POs, RFIs…" style={{border:"none",outline:"none",
        background:"none",fontFamily:F.body,fontSize:13,color:C.text,width:"100%"}}/>}
    </div>
    <button style={{position:"relative",background:C.surface2,border:`1px solid ${C.line}`,borderRadius:10,
      width:40,height:40,display:"flex",alignItems:"center",justifyContent:"center",cursor:"pointer"}}>
      <Bell size={18} color={C.sub}/>
      <span style={{position:"absolute",top:8,right:9,width:8,height:8,borderRadius:9,background:C.amber,border:"2px solid #fff"}}/>
    </button>
  </header>;
}

/* ============================== SCREEN: COMMAND CENTER ============================== */
function Dashboard({go}){
  const alerts=[
    {h:"red", t:"Riverview Medical forecast cost overrun", d:"EAC exceeds budget by $1.4M on structural package", tag:"PRJ-2038"},
    {h:"yellow", t:"3 subcontractor insurances expiring", d:"Public liability certs lapse within 14 days", tag:"Compliance"},
    {h:"amber", t:"Variation VO-118 awaiting client sign-off", d:"$214K curtain wall change — 6 days in queue", tag:"PRJ-2041"},
  ];
  return <div className="ks-fade" style={{padding:24,maxWidth:1320,margin:"0 auto"}}>
    {/* hero band */}
    <div className="blueprint" style={{background:C.ink,borderRadius:16,padding:"22px 24px",marginBottom:20,position:"relative",overflow:"hidden"}}>
      <div style={{position:"relative",zIndex:2,display:"flex",justifyContent:"space-between",flexWrap:"wrap",gap:18,alignItems:"flex-end"}}>
        <div>
          <div style={{fontFamily:F.mono,fontSize:11,letterSpacing:1.6,color:C.amber,fontWeight:600,marginBottom:8}}>MERIDIAN BUILD GROUP · LIVE</div>
          <h1 style={{margin:0,fontFamily:F.disp,fontWeight:700,fontSize:26,color:"#fff",letterSpacing:-0.5}}>Portfolio in good shape — one project needs attention</h1>
          <p style={{margin:"8px 0 0",color:"#A3ABBA",fontSize:14,maxWidth:560,lineHeight:1.5}}>6 active projects · $113.5M contract value under management · 306 workers on site today across 4 regions.</p>
        </div>
        <div style={{display:"flex",gap:10}}>
          <Btn primary icon={Plus}>New Project</Btn>
          <Btn ghost icon={Download} style={{color:"#A3ABBA",borderColor:C.railLine}}>Board Report</Btn>
        </div>
      </div>
    </div>
    {/* KPIs */}
    <div style={{display:"grid",gridTemplateColumns:"repeat(auto-fit,minmax(210px,1fr))",gap:14,marginBottom:20}}>
      <KPI label="Contract Value (active)" value="$113.5M" delta="8.2%" deltaDir="up" foot="vs last quarter" icon={Building2} accent={C.amber}/>
      <KPI label="Cash Position" value="$6.84M" delta="3.1%" deltaDir="up" foot="forecast 30d" icon={Wallet} accent={C.green}/>
      <KPI label="Blended Margin" value="10.4%" delta="0.6%" deltaDir="down" foot="target 11%" icon={TrendingUp} accent={C.blue}/>
      <KPI label="Open Variations" value="$2.31M" delta="4 new" deltaDir="up" foot="11 pending" icon={FileWarning} accent={C.purple}/>
    </div>
    {/* main grid */}
    <div style={{display:"grid",gridTemplateColumns:"minmax(0,1.7fr) minmax(0,1fr)",gap:18}}>
      {/* left col */}
      <div style={{display:"flex",flexDirection:"column",gap:18,minWidth:0}}>
        <Card>
          <SectionHead eyebrow="Cash Flow" title="Inflow vs outflow" sub="Rolling 8-month actuals and committed (A$M)"
            right={<Pill bg={C.greenSoft} color={C.green}>Net positive</Pill>}/>
          <div style={{height:230,width:"100%"}}>
            <ResponsiveContainer>
              <AreaChart data={CASHFLOW} margin={{left:-18,right:6,top:6}}>
                <defs>
                  <linearGradient id="gin" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stopColor={C.green} stopOpacity={.28}/><stop offset="100%" stopColor={C.green} stopOpacity={0}/></linearGradient>
                  <linearGradient id="gout" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stopColor={C.amber} stopOpacity={.22}/><stop offset="100%" stopColor={C.amber} stopOpacity={0}/></linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" stroke={C.line2} vertical={false}/>
                <XAxis dataKey="m" tick={{fontSize:11,fill:C.faint,fontFamily:F.body}} axisLine={false} tickLine={false}/>
                <YAxis tick={{fontSize:11,fill:C.faint,fontFamily:F.body}} axisLine={false} tickLine={false}/>
                <Tooltip contentStyle={{borderRadius:10,border:`1px solid ${C.line}`,fontFamily:F.body,fontSize:12.5}}/>
                <Area type="monotone" dataKey="in" name="Inflow" stroke={C.green} strokeWidth={2.4} fill="url(#gin)"/>
                <Area type="monotone" dataKey="out" name="Outflow" stroke={C.amber} strokeWidth={2.4} fill="url(#gout)"/>
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </Card>
        <Card pad={0}>
          <div style={{padding:"18px 18px 4px"}}>
            <SectionHead eyebrow="Delivery" title="Active projects" sub="Budget health across the live portfolio"
              right={<Btn ghost sm icon={ArrowRight} onClick={()=>go("projects")}>View all</Btn>}/>
          </div>
          <Table cols={[{h:"Project"},{h:"Stage"},{h:"% Complete"},{h:"Status"},{h:"Margin",r:1}]} minW={640}>
            {PROJECTS.slice(0,5).map(p=>(
              <tr key={p.id} className="ks-row" style={{cursor:"pointer"}} onClick={()=>go("project",p)}>
                <Td><div style={{fontWeight:600}}>{p.name}</div><Code>{p.id} · {p.type}</Code></Td>
                <Td><Pill bg={C.surface2} color={C.sub}>{p.start} → {p.end}</Pill></Td>
                <Td><div style={{display:"flex",alignItems:"center",gap:9,width:130}}><Meter pct={p.pct} color={healthColor(p.health)}/><span style={{fontSize:12.5,fontWeight:600,width:34}}>{p.pct}%</span></div></Td>
                <Td><StatusPill h={p.health} label={p.status}/></Td>
                <Td r><span style={{fontWeight:600,color:p.margin<8?C.red:C.text}}>{p.margin}%</span></Td>
              </tr>
            ))}
          </Table>
        </Card>
      </div>
      {/* right col */}
      <div style={{display:"flex",flexDirection:"column",gap:18,minWidth:0}}>
        <Card>
          <SectionHead eyebrow="Needs Action" title="Priority alerts"/>
          <div style={{display:"flex",flexDirection:"column",gap:11}}>
            {alerts.map((a,i)=>(
              <div key={i} style={{display:"flex",gap:12,padding:13,borderRadius:11,background:C.surface2,border:`1px solid ${C.line2}`}}>
                <div style={{width:32,height:32,borderRadius:9,background:healthSoft(a.h),display:"flex",alignItems:"center",justifyContent:"center",flexShrink:0}}>
                  <AlertTriangle size={16} color={healthColor(a.h)}/></div>
                <div style={{minWidth:0}}>
                  <div style={{fontSize:13.5,fontWeight:600,lineHeight:1.35}}>{a.t}</div>
                  <div style={{fontSize:12.5,color:C.sub,marginTop:3,lineHeight:1.4}}>{a.d}</div>
                  <Code>{a.tag}</Code>
                </div>
              </div>
            ))}
          </div>
        </Card>
        <Card>
          <SectionHead eyebrow="Pre-Construction" title="Bid pipeline"/>
          <div style={{height:180,width:"100%"}}>
            <ResponsiveContainer>
              <BarChart data={BIDPIPE} layout="vertical" margin={{left:10,right:14}}>
                <XAxis type="number" hide/>
                <YAxis type="category" dataKey="stage" width={78} tick={{fontSize:11.5,fill:C.sub,fontFamily:F.body}} axisLine={false} tickLine={false}/>
                <Tooltip cursor={{fill:C.surface2}} contentStyle={{borderRadius:10,border:`1px solid ${C.line}`,fontSize:12.5}}/>
                <Bar dataKey="v" radius={[0,6,6,0]} name="$M">
                  {BIDPIPE.map((e,i)=><Cell key={i} fill={i>=4?C.amber:C.blue} fillOpacity={0.45+i*0.1}/>)}
                </Bar>
              </BarChart>
            </ResponsiveContainer>
          </div>
          <div style={{display:"flex",justifyContent:"space-between",marginTop:8,paddingTop:14,borderTop:`1px solid ${C.line2}`}}>
            <div><div style={{fontSize:12,color:C.sub}}>Win rate (12mo)</div><div style={{fontFamily:F.disp,fontWeight:700,fontSize:20}}>34%</div></div>
            <div style={{textAlign:"right"}}><div style={{fontSize:12,color:C.sub}}>Weighted pipeline</div><div style={{fontFamily:F.disp,fontWeight:700,fontSize:20}}>$58M</div></div>
          </div>
        </Card>
      </div>
    </div>
  </div>;
}

/* ============================== SCREEN: PROJECTS ============================== */
function Projects({go}){
  const [f,setF]=useState("All");
  const filters=["All","On Track","At Risk","Closing"];
  const shown = PROJECTS.filter(p=> f==="All"?true: f==="At Risk"?(p.health!=="green"): f==="Closing"?p.pct>90: p.health==="green"&&p.pct<=90);
  return <div className="ks-fade" style={{padding:24,maxWidth:1320,margin:"0 auto"}}>
    <SectionHead eyebrow="Delivery" title="Project portfolio"
      sub="Every live job with real-time budget, schedule and margin health. Click a card to drill in."
      right={<div style={{display:"flex",gap:10}}><Btn ghost sm icon={Filter}>Filters</Btn><Btn primary sm icon={Plus}>New Project</Btn></div>}/>
    <div style={{display:"flex",gap:8,marginBottom:18,flexWrap:"wrap"}}>
      {filters.map(x=><button key={x} onClick={()=>setF(x)} style={{cursor:"pointer",border:`1px solid ${f===x?C.ink:C.line}`,
        background:f===x?C.ink:C.surface,color:f===x?"#fff":C.sub,borderRadius:20,padding:"6px 15px",
        fontSize:12.5,fontWeight:600,fontFamily:F.body}}>{x}</button>)}
    </div>
    <div style={{display:"grid",gridTemplateColumns:"repeat(auto-fill,minmax(330px,1fr))",gap:16}}>
      {shown.map(p=>(
        <Card key={p.id} lift pad={0} style={{cursor:"pointer",overflow:"hidden"}}>
          <div onClick={()=>go("project",p)}>
            <div style={{padding:18,borderBottom:`1px solid ${C.line2}`}}>
              <div style={{display:"flex",justifyContent:"space-between",alignItems:"flex-start",gap:10}}>
                <div><Code>{p.id}</Code><h3 style={{margin:"4px 0 0",fontFamily:F.disp,fontWeight:700,fontSize:17.5,letterSpacing:-0.3}}>{p.name}</h3></div>
                <StatusPill h={p.health} label={p.status}/>
              </div>
              <div style={{display:"flex",alignItems:"center",gap:6,marginTop:8,color:C.sub,fontSize:12.5}}>
                <MapPin size={13}/>{p.loc}<span style={{color:C.line}}>•</span>{p.type}</div>
            </div>
            <div style={{padding:18}}>
              <div style={{display:"flex",justifyContent:"space-between",marginBottom:7}}>
                <span style={{fontSize:12.5,color:C.sub}}>Progress</span>
                <span style={{fontSize:12.5,fontWeight:600}}>{p.pct}% · {fmtM(p.spent)} of {fmtM(p.value)}</span></div>
              <Meter pct={p.pct} color={healthColor(p.health)} h={8}/>
              <div style={{display:"grid",gridTemplateColumns:"repeat(3,1fr)",gap:8,marginTop:16}}>
                {[["Margin",p.margin+"%"],["Crew",p.crew],["PM",p.pm]].map(([k,v])=>(
                  <div key={k}><div style={{fontSize:11,color:C.faint,textTransform:"uppercase",letterSpacing:0.4,fontWeight:600}}>{k}</div>
                  <div style={{fontSize:13.5,fontWeight:600,marginTop:3}}>{v}</div></div>
                ))}
              </div>
            </div>
          </div>
        </Card>
      ))}
    </div>
  </div>;
}

/* ============================== SCREEN: PROJECT DETAIL ============================== */
const GANTT = [
  {name:"Site Establishment", start:0, len:2, pct:100, crit:false},
  {name:"Bulk Excavation", start:1, len:3, pct:100, crit:true},
  {name:"Piling & Foundations", start:3, len:4, pct:100, crit:true},
  {name:"Structure — Levels 1-12", start:6, len:7, pct:72, crit:true},
  {name:"Structure — Levels 13-24", start:11, len:6, pct:18, crit:true},
  {name:"Façade / Curtain Wall", start:13, len:6, pct:6, crit:false},
  {name:"MEP Rough-In", start:14, len:7, pct:0, crit:false},
  {name:"Fit-out & Finishes", start:18, len:6, pct:0, crit:false},
  {name:"Commissioning & Handover", start:22, len:3, pct:0, crit:true},
];
const MONTHS=["Mar","Apr","May","Jun","Jul","Aug","Sep","Oct","Nov","Dec","Jan","Feb"];

function ProjectDetail({proj, go}){
  const p = proj||PROJECTS[0];
  const [tab,setTab]=useState("Overview");
  const totalW=25;
  return <div className="ks-fade" style={{padding:24,maxWidth:1320,margin:"0 auto"}}>
    <button onClick={()=>go("projects")} style={{display:"inline-flex",alignItems:"center",gap:6,background:"none",border:"none",cursor:"pointer",color:C.sub,fontSize:13,fontWeight:600,marginBottom:14,fontFamily:F.body}}>
      <ChevronLeft size={16}/> All projects</button>
    {/* header */}
    <div style={{display:"flex",justifyContent:"space-between",alignItems:"flex-start",gap:18,flexWrap:"wrap",marginBottom:20}}>
      <div>
        <div style={{display:"flex",alignItems:"center",gap:10,marginBottom:6}}><Code>{p.id}</Code><StatusPill h={p.health} label={p.status}/></div>
        <h1 style={{margin:0,fontFamily:F.disp,fontWeight:700,fontSize:27,letterSpacing:-0.5}}>{p.name}</h1>
        <div style={{display:"flex",gap:16,marginTop:9,color:C.sub,fontSize:13,flexWrap:"wrap"}}>
          <span style={{display:"flex",alignItems:"center",gap:5}}><MapPin size={14}/>{p.loc}</span>
          <span style={{display:"flex",alignItems:"center",gap:5}}><Building2 size={14}/>{p.client}</span>
          <span style={{display:"flex",alignItems:"center",gap:5}}><Calendar size={14}/>{p.start} – {p.end}</span>
        </div>
      </div>
      <div style={{display:"flex",gap:10}}><Btn ghost icon={Paperclip}>Documents</Btn><Btn primary icon={Plus}>Log Variation</Btn></div>
    </div>
    {/* kpi strip */}
    <div style={{display:"grid",gridTemplateColumns:"repeat(auto-fit,minmax(170px,1fr))",gap:14,marginBottom:22}}>
      <KPI label="Contract Value" value={fmtM(p.value)} foot="incl. variations" icon={Wallet} accent={C.ink}/>
      <KPI label="Cost to Date" value={fmtM(p.spent)} foot={p.pct+"% complete"} icon={TrendingUp} accent={C.amber}/>
      <KPI label="Forecast Margin" value={p.margin+"%"} delta={p.margin<8?"−2.8pt":"on plan"} deltaDir={p.margin<8?"down":"up"} icon={BarChart3} accent={p.margin<8?C.red:C.green}/>
      <KPI label="Workers On Site" value={p.crew} foot="today" icon={HardHat} accent={C.blue}/>
    </div>
    <Tabs tabs={["Overview","Schedule","Budget","Team & Subs"]} active={tab} onChange={setTab}/>

    {tab==="Overview" && (
      <div style={{display:"grid",gridTemplateColumns:"minmax(0,1.6fr) minmax(0,1fr)",gap:18}}>
        <Card>
          <SectionHead eyebrow="Cost Performance" title="Budget vs forecast by package" sub="Estimate at completion (EAC) against budget, A$M"/>
          <div style={{display:"flex",flexDirection:"column",gap:14}}>
            {COSTCODES.map(cc=>{const over=cc.eac>cc.budget;return(
              <div key={cc.code}>
                <div style={{display:"flex",justifyContent:"space-between",marginBottom:6,fontSize:13}}>
                  <span><Code>{cc.code}</Code> <span style={{fontWeight:600}}>{cc.name}</span></span>
                  <span style={{fontWeight:600,color:over?C.red:C.green}}>EAC {cc.eac}M / {cc.budget}M</span>
                </div>
                <div style={{position:"relative"}}>
                  <Meter pct={(cc.actual/cc.budget)*100} color={C.blue} h={9} track={C.line2}/>
                  <span style={{position:"absolute",top:-2,left:`${Math.min(99,(cc.budget/Math.max(cc.budget,cc.eac))*100)}%`,width:2,height:13,background:C.ink}}/>
                </div>
              </div>
            );})}
          </div>
          <div style={{display:"flex",gap:18,marginTop:16,paddingTop:14,borderTop:`1px solid ${C.line2}`,fontSize:12,color:C.sub}}>
            <span style={{display:"flex",alignItems:"center",gap:6}}><MiniDot c={C.blue}/>Actual cost</span>
            <span style={{display:"flex",alignItems:"center",gap:6}}><span style={{width:2,height:12,background:C.ink}}/>Budget line</span>
          </div>
        </Card>
        <div style={{display:"flex",flexDirection:"column",gap:18}}>
          <Card>
            <SectionHead eyebrow="Site Diary" title="Latest activity"/>
            <div style={{display:"flex",flexDirection:"column",gap:0}}>
              {[["Concrete pour L14 slab completed","T. Nguyen","2h ago",C.green],
                ["RFI-241 raised: rebar clash zone 3B","S. Okafor","5h ago",C.amber],
                ["Crane #2 monthly inspection passed","Plant Team","Yesterday",C.blue],
                ["VO-118 submitted to client","D. Whitlock","2 days ago",C.purple]].map((a,i)=>(
                <div key={i} style={{display:"flex",gap:12,padding:"11px 0",borderTop:i?`1px solid ${C.line2}`:"none"}}>
                  <div style={{width:8,height:8,borderRadius:9,background:a[3],marginTop:5,flexShrink:0}}/>
                  <div style={{flex:1}}><div style={{fontSize:13.5,fontWeight:500,lineHeight:1.4}}>{a[0]}</div>
                  <div style={{fontSize:12,color:C.faint,marginTop:2}}>{a[1]} · {a[2]}</div></div>
                </div>
              ))}
            </div>
          </Card>
          <Card>
            <SectionHead eyebrow="Risk" title="Open items"/>
            <div style={{display:"grid",gridTemplateColumns:"1fr 1fr",gap:12}}>
              {[["RFIs open","7",C.amber],["Variations pending","3",C.purple],["Defects","12",C.red],["Inspections due","4",C.blue]].map(s=>(
                <div key={s[0]} style={{background:C.surface2,border:`1px solid ${C.line2}`,borderRadius:11,padding:13}}>
                  <div style={{fontFamily:F.disp,fontWeight:700,fontSize:24,color:s[2]}}>{s[1]}</div>
                  <div style={{fontSize:12,color:C.sub,marginTop:2}}>{s[0]}</div>
                </div>
              ))}
            </div>
          </Card>
        </div>
      </div>
    )}

    {tab==="Schedule" && (
      <Card>
        <SectionHead eyebrow="Programme" title="Construction schedule" sub="Master programme with critical path highlighted. Red bars sit on the critical path."
          right={<Pill bg={C.redSoft} color={C.red} mono>CRITICAL PATH</Pill>}/>
        <div className="ks-scroll" style={{overflowX:"auto"}}>
          <div style={{minWidth:760}}>
            <div style={{display:"flex",marginLeft:200,borderBottom:`1px solid ${C.line}`,paddingBottom:6,marginBottom:8}}>
              {MONTHS.map(m=><div key={m} style={{flex:1,fontSize:11,fontWeight:600,color:C.faint,textAlign:"center",fontFamily:F.mono}}>{m}</div>)}
            </div>
            {GANTT.map((g,i)=>(
              <div key={i} style={{display:"flex",alignItems:"center",height:38}}>
                <div style={{width:200,paddingRight:14,fontSize:13,fontWeight:500,display:"flex",alignItems:"center",gap:7}}>
                  {g.crit&&<span style={{width:6,height:6,borderRadius:9,background:C.red,flexShrink:0}}/>}{g.name}</div>
                <div style={{flex:1,position:"relative",height:"100%"}}>
                  <div style={{position:"absolute",top:10,height:18,borderRadius:7,
                    left:`${(g.start/totalW)*100}%`,width:`${(g.len/totalW)*100}%`,
                    background:g.crit?C.redSoft:C.blueSoft,border:`1px solid ${g.crit?"#f3b5b5":"#bcceef"}`,overflow:"hidden"}}>
                    <div style={{height:"100%",width:g.pct+"%",background:g.crit?C.red:C.blue,opacity:0.85,borderRadius:6}}/>
                    {g.pct>0&&g.pct<100&&<span style={{position:"absolute",right:5,top:1,fontSize:10,fontWeight:600,color:g.crit?C.red:C.blue}}>{g.pct}%</span>}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </Card>
    )}

    {tab==="Budget" && (
      <Card pad={0}>
        <div style={{padding:18}}><SectionHead eyebrow="Cost Control" title="Cost breakdown structure" sub="Committed, actual and estimate at completion by cost code"/></div>
        <Table cols={[{h:"Cost Code"},{h:"Package"},{h:"Budget",r:1},{h:"Actual",r:1},{h:"EAC",r:1},{h:"Variance",r:1}]} minW={780}>
          {COSTCODES.map(cc=>{const v=cc.budget-cc.eac;return(
            <tr key={cc.code} className="ks-row">
              <Td><Code>{cc.code}</Code></Td>
              <Td><span style={{fontWeight:500}}>{cc.name}</span></Td>
              <Td r>{cc.budget.toFixed(1)}M</Td>
              <Td r>{cc.actual.toFixed(1)}M</Td>
              <Td r>{cc.eac.toFixed(1)}M</Td>
              <Td r><span style={{fontWeight:600,color:v<0?C.red:C.green}}>{v<0?"":"+"}{v.toFixed(1)}M</span></Td>
            </tr>);})}
          <tr style={{background:C.surface2}}>
            <Td/><Td><span style={{fontWeight:700}}>Total</span></Td>
            <Td r><b>33.5M</b></Td><Td r><b>19.1M</b></Td><Td r><b>33.8M</b></Td>
            <Td r><b style={{color:C.red}}>−0.3M</b></Td>
          </tr>
        </Table>
      </Card>
    )}

    {tab==="Team & Subs" && (
      <div style={{display:"grid",gridTemplateColumns:"repeat(auto-fit,minmax(290px,1fr))",gap:16}}>
        <Card>
          <SectionHead eyebrow="Project Team" title="Key personnel"/>
          {[["D. Whitlock","Project Director"],["S. Okafor","Site Manager"],["A. Petrova","Contract Administrator"],["J. Mwangi","HSE Lead"]].map((m,i)=>(
            <div key={i} style={{display:"flex",alignItems:"center",gap:12,padding:"10px 0",borderTop:i?`1px solid ${C.line2}`:"none"}}>
              <Avatar name={m[0]} size={36}/><div><div style={{fontSize:14,fontWeight:600}}>{m[0]}</div><div style={{fontSize:12,color:C.sub}}>{m[1]}</div></div>
            </div>
          ))}
        </Card>
        <Card style={{gridColumn:"span 2",minWidth:0}}>
          <SectionHead eyebrow="Subcontractors" title="Engaged trades" right={<Btn ghost sm icon={ArrowRight}>Manage</Btn>}/>
          <Table cols={[{h:"Subcontractor"},{h:"Trade"},{h:"Contract",r:1},{h:"Insurance"},{h:"Status"}]} minW={520}>
            {[["Apex Concreting","Concrete","4.2M","green","Active"],
              ["SteelCore Fab","Structural Steel","3.1M","green","Active"],
              ["VueGlass Systems","Façade","5.4M","yellow","Cert expiring"],
              ["FlowMech Services","Mechanical","2.8M","green","Active"]].map((s,i)=>(
              <tr key={i} className="ks-row">
                <Td><span style={{fontWeight:600}}>{s[0]}</span></Td><Td>{s[1]}</Td><Td r>${s[2]}</Td>
                <Td>{s[3]==="green"?<Pill bg={C.greenSoft} color={C.green}><CheckCircle2 size={12}/>Valid</Pill>:<Pill bg={C.yellowSoft} color={C.yellow}><Clock size={12}/>14 days</Pill>}</Td>
                <Td><span style={{fontSize:13}}>{s[4]}</span></Td>
              </tr>
            ))}
          </Table>
        </Card>
      </div>
    )}
  </div>;
}

/* ============================== SCREEN: ESTIMATING & BIDS ============================== */
function Estimating(){
  const bids=[
    {id:"BID-0391",name:"Southern Cross Data Centre",client:"Hyperscale AU",val:"$72.0M",stage:"Estimating",p:55,due:"12 Jul",h:"yellow"},
    {id:"BID-0388",name:"Marina Residences T3",client:"Coastline Devs",val:"$31.5M",stage:"Submitted",p:80,due:"Submitted",h:"blue"},
    {id:"BID-0385",name:"Regional Hospital Wing",client:"WA Health Trust",val:"$44.2M",stage:"Negotiating",p:90,due:"19 Jul",h:"green"},
    {id:"BID-0382",name:"Airport Cargo Facility",client:"Freight West",val:"$18.9M",stage:"Qualifying",p:25,due:"02 Aug",h:"yellow"},
    {id:"BID-0379",name:"University STEM Building",client:"UWA",val:"$58.4M",stage:"Won",p:100,due:"Awarded",h:"green"},
  ];
  const stageColor={Estimating:C.yellow,Submitted:C.blue,Negotiating:C.purple,Qualifying:C.faint,Won:C.green};
  return <div className="ks-fade" style={{padding:24,maxWidth:1320,margin:"0 auto"}}>
    <SectionHead eyebrow="Pre-Construction" title="Estimating & bid pipeline"
      sub="Track tenders from identification to award. Build estimates from the cost library and convert wins to live projects."
      right={<Btn primary sm icon={Plus}>New Estimate</Btn>}/>
    <div style={{display:"grid",gridTemplateColumns:"repeat(auto-fit,minmax(190px,1fr))",gap:14,marginBottom:20}}>
      <KPI label="Open Tenders" value="14" foot="$284M total" icon={FileSpreadsheet} accent={C.blue}/>
      <KPI label="Win Rate (12mo)" value="34%" delta="3%" deltaDir="up" icon={TrendingUp} accent={C.green}/>
      <KPI label="Avg. Estimate Time" value="11 days" delta="2 days" deltaDir="down" icon={Clock} accent={C.amber}/>
      <KPI label="Weighted Pipeline" value="$58M" foot="probability-adj." icon={BarChart3} accent={C.purple}/>
    </div>
    <div style={{display:"grid",gridTemplateColumns:"minmax(0,1fr) 300px",gap:18}}>
      <Card pad={0}>
        <div style={{padding:18}}><SectionHead eyebrow="Active" title="Tenders in progress"/></div>
        <Table cols={[{h:"Tender"},{h:"Client"},{h:"Value",r:1},{h:"Stage"},{h:"Progress"},{h:"Due"}]} minW={760}>
          {bids.map(b=>(
            <tr key={b.id} className="ks-row" style={{cursor:"pointer"}}>
              <Td><div style={{fontWeight:600}}>{b.name}</div><Code>{b.id}</Code></Td>
              <Td>{b.client}</Td><Td r><span style={{fontWeight:600}}>{b.val}</span></Td>
              <Td><Pill bg="#fff" color={stageColor[b.stage]} style={{border:`1px solid ${C.line}`}}><MiniDot c={stageColor[b.stage]}/>{b.stage}</Pill></Td>
              <Td><div style={{width:90}}><Meter pct={b.p} color={stageColor[b.stage]}/></div></Td>
              <Td><span style={{fontSize:12.5,color:C.sub}}>{b.due}</span></Td>
            </tr>
          ))}
        </Table>
      </Card>
      <Card>
        <SectionHead eyebrow="Funnel" title="Conversion"/>
        <div style={{height:200}}><ResponsiveContainer>
          <BarChart data={BIDPIPE} margin={{left:-22,top:6}}>
            <CartesianGrid strokeDasharray="3 3" stroke={C.line2} vertical={false}/>
            <XAxis dataKey="stage" hide/><YAxis tick={{fontSize:10,fill:C.faint}} axisLine={false} tickLine={false}/>
            <Tooltip contentStyle={{borderRadius:10,border:`1px solid ${C.line}`,fontSize:12}}/>
            <Bar dataKey="v" radius={[6,6,0,0]}>{BIDPIPE.map((e,i)=><Cell key={i} fill={C.amber} fillOpacity={0.4+i*0.1}/>)}</Bar>
          </BarChart></ResponsiveContainer></div>
        <p style={{fontSize:12.5,color:C.sub,marginTop:6,lineHeight:1.5}}>62 identified opportunities narrowed to 7 awarded this year — a healthy top-of-funnel with disciplined qualification.</p>
      </Card>
    </div>
  </div>;
}

/* ============================== SCREEN: PROCUREMENT ============================== */
function Procurement(){
  const pos=[
    {id:"PO-04821",sup:"BlueScope Steel",pkg:"Structural steel — L13-24",val:"$1,284,000",proj:"PRJ-2041",status:"Approved",h:"green",eta:"04 Jul"},
    {id:"PO-04819",sup:"Boral Concrete",pkg:"40MPa supply — Q3",val:"$642,500",proj:"PRJ-2041",status:"Pending Approval",h:"yellow",eta:"—"},
    {id:"PO-04815",sup:"Rexel Electrical",pkg:"Switchboards & cable",val:"$318,900",proj:"PRJ-2038",status:"Delivered",h:"blue",eta:"Received"},
    {id:"PO-04810",sup:"VueGlass Systems",pkg:"Curtain wall units (lot 1)",val:"$2,140,000",proj:"PRJ-2041",status:"Partially Delivered",h:"yellow",eta:"22 Jul"},
    {id:"PO-04806",sup:"Reece Plumbing",pkg:"Hydraulic rough-in",val:"$96,400",proj:"PRJ-2052",status:"Approved",h:"green",eta:"11 Jul"},
  ];
  const sc={Approved:C.green,"Pending Approval":C.yellow,Delivered:C.blue,"Partially Delivered":C.amber};
  return <div className="ks-fade" style={{padding:24,maxWidth:1320,margin:"0 auto"}}>
    <SectionHead eyebrow="Supply Chain" title="Procurement & purchase orders"
      sub="Raise, approve and track purchase orders against project budgets with full commitment visibility."
      right={<div style={{display:"flex",gap:10}}><Btn ghost sm icon={Filter}>This Project</Btn><Btn primary sm icon={Plus}>Raise PO</Btn></div>}/>
    <div style={{display:"grid",gridTemplateColumns:"repeat(auto-fit,minmax(190px,1fr))",gap:14,marginBottom:20}}>
      <KPI label="Committed (open POs)" value="$8.9M" foot="42 active orders" icon={ShoppingCart} accent={C.amber}/>
      <KPI label="Awaiting Approval" value="$1.74M" delta="3 POs" deltaDir="up" icon={Clock} accent={C.yellow}/>
      <KPI label="Received This Month" value="$3.2M" delta="11%" deltaDir="up" icon={CheckCircle2} accent={C.green}/>
      <KPI label="Active Suppliers" value="86" foot="14 preferred" icon={Building2} accent={C.blue}/>
    </div>
    <Card pad={0}>
      <div style={{padding:18}}><SectionHead eyebrow="Orders" title="Purchase orders"/></div>
      <Table cols={[{h:"PO"},{h:"Supplier / Package"},{h:"Project"},{h:"Value",r:1},{h:"Status"},{h:"Delivery"}]} minW={820}>
        {pos.map(o=>(
          <tr key={o.id} className="ks-row" style={{cursor:"pointer"}}>
            <Td><Code>{o.id}</Code></Td>
            <Td><div style={{fontWeight:600}}>{o.sup}</div><span style={{fontSize:12,color:C.sub}}>{o.pkg}</span></Td>
            <Td><Code>{o.proj}</Code></Td><Td r><span style={{fontWeight:600}}>{o.val}</span></Td>
            <Td><Pill bg={healthSoft(o.h)} color={sc[o.status]}>{o.status}</Pill></Td>
            <Td><span style={{fontSize:12.5,color:C.sub}}>{o.eta}</span></Td>
          </tr>
        ))}
      </Table>
    </Card>
  </div>;
}

/* ============================== SCREEN: INVENTORY ============================== */
function Inventory(){
  const stock=[
    {sku:"STL-UB310",name:"Universal Beam 310UB46",site:"Harbourside — Laydown A",qty:48,unit:"len",val:"$62,400",status:"In Stock",h:"green"},
    {sku:"RBR-N16",name:"Reinforcing Bar N16 (6m)",site:"Harbourside — Yard",qty:120,unit:"bdl",val:"$38,900",status:"Low",h:"yellow"},
    {sku:"CMU-190",name:"Concrete Block 190 Series",site:"Eastlake — Store 2",qty:0,unit:"pal",val:"$0",status:"Out of Stock",h:"red"},
    {sku:"INS-R40",name:"Roof Insulation R4.0",site:"Riverview — Internal",qty:340,unit:"roll",val:"$11,200",status:"In Stock",h:"green"},
    {sku:"FXG-M16",name:"Chemical Anchor M16 Kit",site:"Central Store",qty:26,unit:"box",val:"$4,160",status:"Low",h:"yellow"},
  ];
  const sc={"In Stock":C.green,"Low":C.yellow,"Out of Stock":C.red};
  return <div className="ks-fade" style={{padding:24,maxWidth:1320,margin:"0 auto"}}>
    <SectionHead eyebrow="Supply Chain" title="Inventory & materials"
      sub="Track material stock across site stores and laydown yards, raise requisitions and avoid stand-down delays."
      right={<div style={{display:"flex",gap:10}}><Btn ghost sm icon={ClipboardList}>Requisitions</Btn><Btn primary sm icon={Plus}>Receive Stock</Btn></div>}/>
    <div style={{display:"grid",gridTemplateColumns:"repeat(auto-fit,minmax(190px,1fr))",gap:14,marginBottom:20}}>
      <KPI label="Stock Value On Hand" value="$1.42M" foot="across 6 stores" icon={Boxes} accent={C.amber}/>
      <KPI label="Low / Out of Stock" value="7 SKUs" delta="2 new" deltaDir="up" icon={AlertTriangle} accent={C.red}/>
      <KPI label="Open Requisitions" value="19" foot="awaiting fulfilment" icon={ClipboardList} accent={C.blue}/>
      <KPI label="Stock Turns (yr)" value="6.8×" delta="0.4×" deltaDir="up" icon={TrendingUp} accent={C.green}/>
    </div>
    <Card pad={0}>
      <div style={{padding:18}}><SectionHead eyebrow="Materials" title="Stock on hand"/></div>
      <Table cols={[{h:"SKU"},{h:"Material"},{h:"Location"},{h:"Qty",r:1},{h:"Value",r:1},{h:"Status"}]} minW={780}>
        {stock.map(s=>(
          <tr key={s.sku} className="ks-row">
            <Td><Code>{s.sku}</Code></Td><Td><span style={{fontWeight:600}}>{s.name}</span></Td>
            <Td><span style={{fontSize:12.5,color:C.sub}}>{s.site}</span></Td>
            <Td r>{s.qty} <span style={{color:C.faint,fontSize:12}}>{s.unit}</span></Td>
            <Td r>{s.val}</Td><Td><Pill bg={healthSoft(s.h)} color={sc[s.status]}>{s.status}</Pill></Td>
          </tr>
        ))}
      </Table>
    </Card>
  </div>;
}

/* ============================== SCREEN: SUBCONTRACTORS ============================== */
function Subcontractors(){
  const subs=[
    {name:"Apex Concreting",trade:"Concrete & Formwork",contracts:3,val:"$9.1M",ins:"green",lic:"green",rating:4.6},
    {name:"SteelCore Fabrication",trade:"Structural Steel",contracts:2,val:"$6.4M",ins:"green",lic:"green",rating:4.4},
    {name:"VueGlass Systems",trade:"Façade & Glazing",contracts:1,val:"$5.4M",ins:"yellow",lic:"green",rating:4.1},
    {name:"FlowMech Services",trade:"Mechanical / HVAC",contracts:4,val:"$7.8M",ins:"green",lic:"green",rating:4.7},
    {name:"Voltify Electrical",trade:"Electrical",contracts:2,val:"$4.2M",ins:"red",lic:"yellow",rating:3.9},
  ];
  return <div className="ks-fade" style={{padding:24,maxWidth:1320,margin:"0 auto"}}>
    <SectionHead eyebrow="Supply Chain" title="Subcontractor management"
      sub="Directory of engaged trades with live contract values, insurance & licence compliance and performance ratings."
      right={<div style={{display:"flex",gap:10}}><Btn ghost sm icon={ShieldCheck}>Compliance</Btn><Btn primary sm icon={Plus}>Add Subcontractor</Btn></div>}/>
    <div style={{display:"grid",gridTemplateColumns:"repeat(auto-fit,minmax(190px,1fr))",gap:14,marginBottom:20}}>
      <KPI label="Engaged Subbies" value="48" foot="across portfolio" icon={HardHat} accent={C.amber}/>
      <KPI label="Subcontract Value" value="$41.6M" foot="committed" icon={Wallet} accent={C.blue}/>
      <KPI label="Compliance Issues" value="4" delta="needs action" deltaDir="up" icon={AlertTriangle} accent={C.red}/>
      <KPI label="Avg. Performance" value="4.4 / 5" delta="0.2" deltaDir="up" icon={TrendingUp} accent={C.green}/>
    </div>
    <Card pad={0}>
      <div style={{padding:18}}><SectionHead eyebrow="Directory" title="Engaged subcontractors"/></div>
      <Table cols={[{h:"Subcontractor"},{h:"Trade"},{h:"Contracts",r:1},{h:"Value",r:1},{h:"Insurance"},{h:"Licence"},{h:"Rating",r:1}]} minW={840}>
        {subs.map(s=>(
          <tr key={s.name} className="ks-row" style={{cursor:"pointer"}}>
            <Td><div style={{display:"flex",alignItems:"center",gap:10}}><Avatar name={s.name} size={32} bg={C.steel2}/><span style={{fontWeight:600}}>{s.name}</span></div></Td>
            <Td>{s.trade}</Td><Td r>{s.contracts}</Td><Td r><span style={{fontWeight:600}}>{s.val}</span></Td>
            <Td>{s.ins==="green"?<Pill bg={C.greenSoft} color={C.green}><CheckCircle2 size={12}/>Valid</Pill>:s.ins==="yellow"?<Pill bg={C.yellowSoft} color={C.yellow}><Clock size={12}/>Expiring</Pill>:<Pill bg={C.redSoft} color={C.red}><AlertTriangle size={12}/>Lapsed</Pill>}</Td>
            <Td>{s.lic==="green"?<Pill bg={C.greenSoft} color={C.green}>Current</Pill>:<Pill bg={C.yellowSoft} color={C.yellow}>Review</Pill>}</Td>
            <Td r><span style={{fontWeight:600}}>{s.rating}</span></Td>
          </tr>
        ))}
      </Table>
    </Card>
  </div>;
}

/* ============================== SCREEN: PLANT & EQUIPMENT ============================== */
function Equipment(){
  const fleet=[
    {id:"CR-002",name:"Liebherr 280 EC-H Tower Crane",proj:"Harbourside Tower",util:91,status:"On Hire",h:"green",next:"Service 14 Jul"},
    {id:"EX-014",name:"CAT 320 Excavator",proj:"Eastlake Industrial",util:64,status:"On Hire",h:"green",next:"Service 02 Aug"},
    {id:"EWP-031",name:"JLG 600AJ Boom Lift",proj:"Riverview Medical",util:38,status:"Idle",h:"yellow",next:"Inspection due"},
    {id:"GEN-009",name:"100kVA Generator",proj:"Yard — Available",util:0,status:"Available",h:"blue",next:"—"},
    {id:"TLH-022",name:"Telehandler 17m",proj:"Harbourside Tower",util:78,status:"On Hire",h:"green",next:"Service 21 Jul"},
  ];
  const sc={"On Hire":C.green,"Idle":C.yellow,"Available":C.blue};
  return <div className="ks-fade" style={{padding:24,maxWidth:1320,margin:"0 auto"}}>
    <SectionHead eyebrow="Supply Chain" title="Plant & equipment"
      sub="Asset register with utilisation, allocation across sites and preventive maintenance scheduling."
      right={<div style={{display:"flex",gap:10}}><Btn ghost sm icon={Calendar}>Maintenance</Btn><Btn primary sm icon={Plus}>Add Asset</Btn></div>}/>
    <div style={{display:"grid",gridTemplateColumns:"repeat(auto-fit,minmax(190px,1fr))",gap:14,marginBottom:20}}>
      <KPI label="Fleet Assets" value="124" foot="38 owned · 86 hired" icon={Truck} accent={C.amber}/>
      <KPI label="Avg. Utilisation" value="72%" delta="5%" deltaDir="up" foot="target 75%" icon={TrendingUp} accent={C.green}/>
      <KPI label="Idle / Underused" value="9" delta="redeploy" deltaDir="up" icon={AlertTriangle} accent={C.yellow}/>
      <KPI label="Service Due (14d)" value="6" foot="scheduled" icon={Clock} accent={C.blue}/>
    </div>
    <Card pad={0}>
      <div style={{padding:18}}><SectionHead eyebrow="Register" title="Plant & equipment fleet"/></div>
      <Table cols={[{h:"Asset"},{h:"Equipment"},{h:"Allocation"},{h:"Utilisation"},{h:"Status"},{h:"Maintenance"}]} minW={840}>
        {fleet.map(e=>(
          <tr key={e.id} className="ks-row">
            <Td><Code>{e.id}</Code></Td><Td><span style={{fontWeight:600}}>{e.name}</span></Td>
            <Td><span style={{fontSize:12.5,color:C.sub}}>{e.proj}</span></Td>
            <Td><div style={{display:"flex",alignItems:"center",gap:9,width:120}}><Meter pct={e.util} color={e.util>70?C.green:e.util>40?C.yellow:C.red}/><span style={{fontSize:12.5,fontWeight:600,width:30}}>{e.util}%</span></div></Td>
            <Td><Pill bg={healthSoft(e.h)} color={sc[e.status]}>{e.status}</Pill></Td>
            <Td><span style={{fontSize:12.5,color:C.sub}}>{e.next}</span></Td>
          </tr>
        ))}
      </Table>
    </Card>
  </div>;
}

/* ============================== SCREEN: WORKFORCE & TIME ============================== */
function Workforce(){
  const ts=[
    {name:"T. Nguyen",role:"Leading Hand — Concrete",proj:"Harbourside",hrs:38,ot:4,cert:"green"},
    {name:"M. Abebe",role:"Steel Fixer",proj:"Harbourside",hrs:40,ot:6,cert:"green"},
    {name:"L. Costa",role:"Electrician (A-grade)",proj:"Riverview",hrs:36,ot:0,cert:"yellow"},
    {name:"K. Singh",role:"Crane Operator",proj:"Harbourside",hrs:40,ot:8,cert:"green"},
    {name:"R. Walker",role:"Labourer",proj:"Eastlake",hrs:32,ot:0,cert:"red"},
  ];
  const week=[{d:"Mon",h:268},{d:"Tue",h:284},{d:"Wed",h:291},{d:"Thu",h:276},{d:"Fri",h:262},{d:"Sat",h:88}];
  return <div className="ks-fade" style={{padding:24,maxWidth:1320,margin:"0 auto"}}>
    <SectionHead eyebrow="People & Cost" title="Workforce & timesheets"
      sub="Crew allocation, digital timesheets feeding labour cost, and certification / licence expiry tracking."
      right={<div style={{display:"flex",gap:10}}><Btn ghost sm icon={ShieldCheck}>Certifications</Btn><Btn primary sm icon={CheckCircle2}>Approve Timesheets</Btn></div>}/>
    <div style={{display:"grid",gridTemplateColumns:"repeat(auto-fit,minmax(190px,1fr))",gap:14,marginBottom:20}}>
      <KPI label="Workers On Site" value="306" foot="across 4 regions" icon={Users} accent={C.amber}/>
      <KPI label="Labour Cost (week)" value="$418K" delta="3%" deltaDir="up" icon={Wallet} accent={C.blue}/>
      <KPI label="Timesheets Pending" value="23" delta="approve" deltaDir="up" icon={Clock} accent={C.yellow}/>
      <KPI label="Certs Expiring (30d)" value="11" delta="action" deltaDir="up" icon={AlertTriangle} accent={C.red}/>
    </div>
    <div style={{display:"grid",gridTemplateColumns:"320px minmax(0,1fr)",gap:18}}>
      <Card>
        <SectionHead eyebrow="This Week" title="Site hours"/>
        <div style={{height:200}}><ResponsiveContainer>
          <BarChart data={week} margin={{left:-22,top:6}}>
            <CartesianGrid strokeDasharray="3 3" stroke={C.line2} vertical={false}/>
            <XAxis dataKey="d" tick={{fontSize:11,fill:C.faint}} axisLine={false} tickLine={false}/>
            <YAxis tick={{fontSize:10,fill:C.faint}} axisLine={false} tickLine={false}/>
            <Tooltip contentStyle={{borderRadius:10,border:`1px solid ${C.line}`,fontSize:12}}/>
            <Bar dataKey="h" name="hrs" radius={[6,6,0,0]} fill={C.amber}/>
          </BarChart></ResponsiveContainer></div>
        <p style={{fontSize:12.5,color:C.sub,marginTop:6,lineHeight:1.5}}>1,469 hours logged this week — 12% overtime, within the project labour budget.</p>
      </Card>
      <Card pad={0}>
        <div style={{padding:18}}><SectionHead eyebrow="Timesheets" title="Crew — week ending 28 Jun"/></div>
        <Table cols={[{h:"Worker"},{h:"Role"},{h:"Project"},{h:"Hours",r:1},{h:"OT",r:1},{h:"Tickets"}]} minW={620}>
          {ts.map(w=>(
            <tr key={w.name} className="ks-row">
              <Td><div style={{display:"flex",alignItems:"center",gap:10}}><Avatar name={w.name} size={30}/><span style={{fontWeight:600}}>{w.name}</span></div></Td>
              <Td><span style={{fontSize:12.5}}>{w.role}</span></Td><Td><Code>{w.proj}</Code></Td>
              <Td r>{w.hrs}</Td><Td r><span style={{color:w.ot>0?C.amber:C.faint,fontWeight:600}}>{w.ot||"—"}</span></Td>
              <Td>{w.cert==="green"?<Pill bg={C.greenSoft} color={C.green}>Current</Pill>:w.cert==="yellow"?<Pill bg={C.yellowSoft} color={C.yellow}>Expiring</Pill>:<Pill bg={C.redSoft} color={C.red}>Expired</Pill>}</Td>
            </tr>
          ))}
        </Table>
      </Card>
    </div>
  </div>;
}

/* ============================== SCREEN: FINANCE ============================== */
function Finance(){
  const claims=[
    {id:"PC-014",proj:"Harbourside Tower",period:"Jun 2026",val:"$3,820,000",status:"Certified",h:"green"},
    {id:"PC-009",proj:"Riverview Medical",period:"Jun 2026",val:"$1,640,000",status:"Submitted",h:"yellow"},
    {id:"PC-003",proj:"Eastlake Industrial",period:"Jun 2026",val:"$910,000",status:"Draft",h:"blue"},
  ];
  const ageing=[{b:"Current",v:4.2},{b:"30 days",v:2.1},{b:"60 days",v:0.8},{b:"90+ days",v:0.4}];
  const sc={Certified:C.green,Submitted:C.yellow,Draft:C.blue};
  return <div className="ks-fade" style={{padding:24,maxWidth:1320,margin:"0 auto"}}>
    <SectionHead eyebrow="People & Cost" title="Finance"
      sub="Progress claims to clients, subcontractor payments, accounts receivable / payable and cash-flow forecasting."
      right={<div style={{display:"flex",gap:10}}><Btn ghost sm icon={Download}>Export</Btn><Btn primary sm icon={Plus}>New Progress Claim</Btn></div>}/>
    <div style={{display:"grid",gridTemplateColumns:"repeat(auto-fit,minmax(190px,1fr))",gap:14,marginBottom:20}}>
      <KPI label="Accounts Receivable" value="$7.5M" delta="$3.8M certified" deltaDir="up" icon={ArrowDownRight} accent={C.green}/>
      <KPI label="Accounts Payable" value="$5.1M" foot="next 30 days" icon={ArrowUpRight} accent={C.amber}/>
      <KPI label="Cash Position" value="$6.84M" delta="3.1%" deltaDir="up" icon={Wallet} accent={C.blue}/>
      <KPI label="Retentions Held" value="$2.2M" foot="across projects" icon={ShieldCheck} accent={C.purple}/>
    </div>
    <div style={{display:"grid",gridTemplateColumns:"minmax(0,1.5fr) minmax(0,1fr)",gap:18}}>
      <Card pad={0}>
        <div style={{padding:18}}><SectionHead eyebrow="Billing" title="Progress claims"/></div>
        <Table cols={[{h:"Claim"},{h:"Project"},{h:"Period"},{h:"Amount",r:1},{h:"Status"}]} minW={560}>
          {claims.map(c=>(
            <tr key={c.id} className="ks-row">
              <Td><Code>{c.id}</Code></Td><Td><span style={{fontWeight:600}}>{c.proj}</span></Td><Td>{c.period}</Td>
              <Td r><span style={{fontWeight:600}}>{c.val}</span></Td>
              <Td><Pill bg={healthSoft(c.h)} color={sc[c.status]}>{c.status}</Pill></Td>
            </tr>
          ))}
        </Table>
        <div style={{padding:18,borderTop:`1px solid ${C.line2}`}}>
          <SectionHead eyebrow="Forecast" title="Cash flow (A$M)"/>
          <div style={{height:180}}><ResponsiveContainer>
            <LineChart data={CASHFLOW} margin={{left:-20,top:6}}>
              <CartesianGrid strokeDasharray="3 3" stroke={C.line2} vertical={false}/>
              <XAxis dataKey="m" tick={{fontSize:11,fill:C.faint}} axisLine={false} tickLine={false}/>
              <YAxis tick={{fontSize:10,fill:C.faint}} axisLine={false} tickLine={false}/>
              <Tooltip contentStyle={{borderRadius:10,border:`1px solid ${C.line}`,fontSize:12}}/>
              <Line type="monotone" dataKey="in" name="In" stroke={C.green} strokeWidth={2.4} dot={false}/>
              <Line type="monotone" dataKey="out" name="Out" stroke={C.amber} strokeWidth={2.4} dot={false}/>
            </LineChart></ResponsiveContainer></div>
        </div>
      </Card>
      <Card>
        <SectionHead eyebrow="Receivables" title="AR ageing"/>
        <div style={{height:190}}><ResponsiveContainer>
          <BarChart data={ageing} margin={{left:-22,top:6}}>
            <CartesianGrid strokeDasharray="3 3" stroke={C.line2} vertical={false}/>
            <XAxis dataKey="b" tick={{fontSize:10.5,fill:C.faint}} axisLine={false} tickLine={false}/>
            <YAxis tick={{fontSize:10,fill:C.faint}} axisLine={false} tickLine={false}/>
            <Tooltip contentStyle={{borderRadius:10,border:`1px solid ${C.line}`,fontSize:12}}/>
            <Bar dataKey="v" name="$M" radius={[6,6,0,0]}>
              {ageing.map((e,i)=><Cell key={i} fill={i<2?C.blue:i<3?C.yellow:C.red}/>)}
            </Bar>
          </BarChart></ResponsiveContainer></div>
        <div style={{marginTop:8,paddingTop:14,borderTop:`1px solid ${C.line2}`}}>
          <div style={{display:"flex",justifyContent:"space-between",fontSize:13,marginBottom:8}}><span style={{color:C.sub}}>Avg. days to pay</span><span style={{fontWeight:600}}>41 days</span></div>
          <div style={{display:"flex",justifyContent:"space-between",fontSize:13}}><span style={{color:C.sub}}>Overdue ({">"}90d)</span><span style={{fontWeight:600,color:C.red}}>$0.4M</span></div>
        </div>
      </Card>
    </div>
  </div>;
}

/* ============================== SCREEN: VARIATIONS & RFIs ============================== */
function Controls(){
  const [tab,setTab]=useState("Variations");
  const vos=[
    {id:"VO-118",desc:"Curtain wall spec upgrade — L18-24",proj:"PRJ-2041",val:"+$214,000",status:"Awaiting Client",h:"yellow",days:6},
    {id:"VO-112",desc:"Additional fire dampers — basement",proj:"PRJ-2041",val:"+$38,500",status:"Approved",h:"green",days:0},
    {id:"VO-104",desc:"Rock excavation — unforeseen",proj:"PRJ-2052",val:"+$96,200",status:"Approved",h:"green",days:0},
    {id:"VO-099",desc:"Ceiling height reduction credit",proj:"PRJ-2038",val:"−$22,000",status:"Disputed",h:"red",days:12},
  ];
  const rfis=[
    {id:"RFI-241",desc:"Rebar clash detail — zone 3B core wall",proj:"PRJ-2041",to:"Structural Eng.",status:"Open",h:"yellow",days:2},
    {id:"RFI-238",desc:"Confirm waterproofing membrane type",proj:"PRJ-2038",to:"Architect",status:"Answered",h:"green",days:0},
    {id:"RFI-235",desc:"Door schedule discrepancy L3",proj:"PRJ-2041",to:"Architect",status:"Open",h:"yellow",days:4},
    {id:"RFI-231",desc:"Slab penetration coordination MEP",proj:"PRJ-2052",to:"Services Eng.",status:"Overdue",h:"red",days:9},
  ];
  const sc={"Awaiting Client":C.yellow,Approved:C.green,Disputed:C.red,Open:C.yellow,Answered:C.green,Overdue:C.red};
  return <div className="ks-fade" style={{padding:24,maxWidth:1320,margin:"0 auto"}}>
    <SectionHead eyebrow="Delivery" title="Variations & RFIs"
      sub="Protect margin by capturing every scope change and resolving information requests before they delay the programme."
      right={<Btn primary sm icon={Plus}>{tab==="Variations"?"Log Variation":"Raise RFI"}</Btn>}/>
    <div style={{display:"grid",gridTemplateColumns:"repeat(auto-fit,minmax(190px,1fr))",gap:14,marginBottom:20}}>
      <KPI label="Open Variations" value="$2.31M" delta="4 new" deltaDir="up" foot="11 pending" icon={FileWarning} accent={C.amber}/>
      <KPI label="Approved (YTD)" value="$4.8M" delta="recovered" deltaDir="up" icon={CheckCircle2} accent={C.green}/>
      <KPI label="Open RFIs" value="27" foot="avg. 3.2 day close" icon={ClipboardList} accent={C.blue}/>
      <KPI label="Overdue RFIs" value="5" delta="escalate" deltaDir="up" icon={AlertTriangle} accent={C.red}/>
    </div>
    <Card pad={0}>
      <div style={{padding:"18px 18px 0"}}><Tabs tabs={["Variations","RFIs"]} active={tab} onChange={setTab}/></div>
      {tab==="Variations"?(
        <Table cols={[{h:"Variation"},{h:"Description"},{h:"Project"},{h:"Value",r:1},{h:"Status"},{h:"Age",r:1}]} minW={780}>
          {vos.map(v=>(
            <tr key={v.id} className="ks-row">
              <Td><Code>{v.id}</Code></Td><Td><span style={{fontWeight:500}}>{v.desc}</span></Td><Td><Code>{v.proj}</Code></Td>
              <Td r><span style={{fontWeight:600,color:v.val.startsWith("−")?C.red:C.green}}>{v.val}</span></Td>
              <Td><Pill bg={healthSoft(v.h)} color={sc[v.status]}>{v.status}</Pill></Td>
              <Td r><span style={{color:v.days>5?C.red:C.sub,fontSize:12.5}}>{v.days?v.days+"d":"—"}</span></Td>
            </tr>
          ))}
        </Table>
      ):(
        <Table cols={[{h:"RFI"},{h:"Question"},{h:"Project"},{h:"Directed To"},{h:"Status"},{h:"Age",r:1}]} minW={780}>
          {rfis.map(r=>(
            <tr key={r.id} className="ks-row">
              <Td><Code>{r.id}</Code></Td><Td><span style={{fontWeight:500}}>{r.desc}</span></Td><Td><Code>{r.proj}</Code></Td>
              <Td><span style={{fontSize:12.5,color:C.sub}}>{r.to}</span></Td>
              <Td><Pill bg={healthSoft(r.h)} color={sc[r.status]}>{r.status}</Pill></Td>
              <Td r><span style={{color:r.days>5?C.red:C.sub,fontSize:12.5}}>{r.days?r.days+"d":"—"}</span></Td>
            </tr>
          ))}
        </Table>
      )}
    </Card>
  </div>;
}

/* ============================== SCREEN: SAFETY & HSE ============================== */
function Safety(){
  const inc=[
    {id:"INC-058",type:"Near Miss",desc:"Unsecured load near hoist zone",proj:"PRJ-2041",sev:"Medium",h:"yellow",date:"27 Jun"},
    {id:"INC-057",type:"First Aid",desc:"Minor laceration — angle grinder",proj:"PRJ-2038",sev:"Low",h:"green",date:"25 Jun"},
    {id:"INC-055",type:"Hazard",desc:"Exposed trench without barrier",proj:"PRJ-2052",sev:"High",h:"red",date:"24 Jun"},
    {id:"INC-053",type:"Near Miss",desc:"Slip on wet scaffold plank",proj:"PRJ-2041",sev:"Low",h:"green",date:"22 Jun"},
  ];
  const sev={Low:C.green,Medium:C.yellow,High:C.red};
  const trend=[{m:"Feb",i:6},{m:"Mar",i:4},{m:"Apr",i:5},{m:"May",i:3},{m:"Jun",i:2}];
  return <div className="ks-fade" style={{padding:24,maxWidth:1320,margin:"0 auto"}}>
    <SectionHead eyebrow="Compliance" title="Safety & HSE"
      sub="Incident reporting, site inspections, toolbox talks and the safety metrics that keep your people and your licence protected."
      right={<div style={{display:"flex",gap:10}}><Btn ghost sm icon={ClipboardList}>Inspections</Btn><Btn primary sm icon={Plus}>Report Incident</Btn></div>}/>
    <div style={{display:"grid",gridTemplateColumns:"repeat(auto-fit,minmax(190px,1fr))",gap:14,marginBottom:20}}>
      <KPI label="Days Lost-Time Free" value="214" delta="record" deltaDir="up" icon={ShieldCheck} accent={C.green}/>
      <KPI label="Open Incidents" value="3" delta="1 high" deltaDir="up" icon={AlertTriangle} accent={C.red}/>
      <KPI label="Inspections (week)" value="18" foot="92% pass" icon={CheckCircle2} accent={C.blue}/>
      <KPI label="Toolbox Talks" value="46" foot="this month" icon={Users} accent={C.amber}/>
    </div>
    <div style={{display:"grid",gridTemplateColumns:"320px minmax(0,1fr)",gap:18}}>
      <Card>
        <SectionHead eyebrow="Trend" title="Incidents / month"/>
        <div style={{height:190}}><ResponsiveContainer>
          <AreaChart data={trend} margin={{left:-24,top:6}}>
            <defs><linearGradient id="ginc" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stopColor={C.amber} stopOpacity={.3}/><stop offset="100%" stopColor={C.amber} stopOpacity={0}/></linearGradient></defs>
            <CartesianGrid strokeDasharray="3 3" stroke={C.line2} vertical={false}/>
            <XAxis dataKey="m" tick={{fontSize:11,fill:C.faint}} axisLine={false} tickLine={false}/>
            <YAxis tick={{fontSize:10,fill:C.faint}} axisLine={false} tickLine={false}/>
            <Tooltip contentStyle={{borderRadius:10,border:`1px solid ${C.line}`,fontSize:12}}/>
            <Area type="monotone" dataKey="i" name="Incidents" stroke={C.amber} strokeWidth={2.4} fill="url(#ginc)"/>
          </AreaChart></ResponsiveContainer></div>
        <p style={{fontSize:12.5,color:C.sub,marginTop:6,lineHeight:1.5}}>Reportable incidents trending down for 4 straight months — proactive hazard reporting is working.</p>
      </Card>
      <Card pad={0}>
        <div style={{padding:18}}><SectionHead eyebrow="Register" title="Recent incidents & hazards"/></div>
        <Table cols={[{h:"Ref"},{h:"Type"},{h:"Description"},{h:"Project"},{h:"Severity"},{h:"Date"}]} minW={680}>
          {inc.map(x=>(
            <tr key={x.id} className="ks-row">
              <Td><Code>{x.id}</Code></Td><Td><span style={{fontWeight:600}}>{x.type}</span></Td>
              <Td><span style={{fontSize:13}}>{x.desc}</span></Td><Td><Code>{x.proj}</Code></Td>
              <Td><Pill bg={healthSoft(x.h)} color={sev[x.sev]}>{x.sev}</Pill></Td>
              <Td><span style={{fontSize:12.5,color:C.sub}}>{x.date}</span></Td>
            </tr>
          ))}
        </Table>
      </Card>
    </div>
  </div>;
}

/* ============================== SCREEN: DOCUMENTS ============================== */
function Documents(){
  const docs=[
    {name:"A-201 — Level 14 Floor Plan",type:"Drawing",rev:"Rev C",proj:"PRJ-2041",who:"Architect",date:"26 Jun",status:"Current"},
    {name:"S-340 — Core Wall Reinforcement",type:"Drawing",rev:"Rev B",proj:"PRJ-2041",who:"Structural",date:"24 Jun",status:"Current"},
    {name:"Head Contract — Executed",type:"Contract",rev:"Final",proj:"PRJ-2041",who:"Legal",date:"12 Mar",status:"Signed"},
    {name:"Concrete Pour ITP",type:"Quality",rev:"Rev A",proj:"PRJ-2052",who:"QA Team",date:"20 Jun",status:"Current"},
    {name:"VueGlass Subcontract",type:"Contract",rev:"Final",proj:"PRJ-2041",who:"Commercial",date:"08 May",status:"Signed"},
    {name:"A-110 — Site Plan",type:"Drawing",rev:"Rev D",proj:"PRJ-2041",who:"Architect",date:"03 Jun",status:"Superseded"},
  ];
  const typeColor={Drawing:C.blue,Contract:C.purple,Quality:C.teal};
  const stColor={Current:C.green,Signed:C.blue,Superseded:C.faint};
  return <div className="ks-fade" style={{padding:24,maxWidth:1320,margin:"0 auto"}}>
    <SectionHead eyebrow="Compliance" title="Document control"
      sub="Single source of truth for drawings, contracts and quality records — with revision control so the site always builds to current."
      right={<div style={{display:"flex",gap:10}}><Btn ghost sm icon={Filter}>By Project</Btn><Btn primary sm icon={Plus}>Upload</Btn></div>}/>
    <div style={{display:"grid",gridTemplateColumns:"repeat(auto-fit,minmax(190px,1fr))",gap:14,marginBottom:20}}>
      <KPI label="Controlled Documents" value="3,184" foot="across portfolio" icon={FolderOpen} accent={C.amber}/>
      <KPI label="Drawings Current" value="612" delta="9 new revs" deltaDir="up" icon={Layers} accent={C.blue}/>
      <KPI label="Contracts Executed" value="58" foot="fully signed" icon={CheckCircle2} accent={C.purple}/>
      <KPI label="Awaiting Review" value="14" delta="action" deltaDir="up" icon={Clock} accent={C.yellow}/>
    </div>
    <Card pad={0}>
      <div style={{padding:18}}><SectionHead eyebrow="Register" title="Recent documents"/></div>
      <Table cols={[{h:"Document"},{h:"Type"},{h:"Revision"},{h:"Project"},{h:"Owner"},{h:"Updated"},{h:"Status"}]} minW={880}>
        {docs.map((d,i)=>(
          <tr key={i} className="ks-row" style={{cursor:"pointer"}}>
            <Td><div style={{display:"flex",alignItems:"center",gap:10}}><div style={{width:30,height:30,borderRadius:8,background:C.surface2,border:`1px solid ${C.line}`,display:"flex",alignItems:"center",justifyContent:"center"}}><FileSpreadsheet size={15} color={typeColor[d.type]}/></div><span style={{fontWeight:600}}>{d.name}</span></div></Td>
            <Td><Pill bg="#fff" color={typeColor[d.type]} style={{border:`1px solid ${C.line}`}}>{d.type}</Pill></Td>
            <Td><Code>{d.rev}</Code></Td><Td><Code>{d.proj}</Code></Td>
            <Td><span style={{fontSize:12.5,color:C.sub}}>{d.who}</span></Td>
            <Td><span style={{fontSize:12.5,color:C.sub}}>{d.date}</span></Td>
            <Td><Pill bg={d.status==="Superseded"?C.line2:healthSoft("green")} color={stColor[d.status]}>{d.status}</Pill></Td>
          </tr>
        ))}
      </Table>
    </Card>
  </div>;
}

/* ============================== APP SHELL ============================== */
export default function App(){
  const [view,setView]=useState("dashboard");
  const [proj,setProj]=useState(PROJECTS[0]);
  const [open,setOpen]=useState(false);
  const [w,setW]=useState(typeof window!=="undefined"?window.innerWidth:1280);
  useEffect(()=>{const r=()=>setW(window.innerWidth);window.addEventListener("resize",r);return()=>window.removeEventListener("resize",r);},[]);
  const mobile = w<900;
  const go=(v,p)=>{ if(p)setProj(p); setView(v); if(typeof window!=="undefined")window.scrollTo(0,0); };

  const screens={
    dashboard:<Dashboard go={go}/>, projects:<Projects go={go}/>, project:<ProjectDetail proj={proj} go={go}/>,
    estimating:<Estimating/>, procurement:<Procurement/>, inventory:<Inventory/>, subcontractors:<Subcontractors/>,
    equipment:<Equipment/>, workforce:<Workforce/>, finance:<Finance/>, controls:<Controls/>,
    safety:<Safety/>, documents:<Documents/>,
  };

  return <div style={{fontFamily:F.body,color:C.text,background:C.canvas,height:"100vh",display:"flex",overflow:"hidden"}}>
    <GlobalStyle/>
    <Sidebar view={view} setView={setView} mobile={mobile} open={open} onClose={()=>setOpen(false)}/>
    <div style={{flex:1,display:"flex",flexDirection:"column",minWidth:0}}>
      <Topbar title={TITLES[view]} mobile={mobile} onMenu={()=>setOpen(true)}/>
      <main className="ks-scroll" style={{flex:1,overflowY:"auto"}}>
        {screens[view]}
        <div style={{textAlign:"center",padding:"8px 0 28px",color:C.faint,fontSize:11.5,fontFamily:F.mono,letterSpacing:0.4}}>
          KEYSTONE ERP · PROTOTYPE · MERIDIAN BUILD GROUP
        </div>
      </main>
    </div>
  </div>;
}
