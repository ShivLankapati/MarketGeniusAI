"use client";

import { useEffect, useMemo, useState } from "react";
import { Activity, ArrowDownToLine, ArrowLeft, ArrowUpRight, BarChart3, Bookmark, Check, ChevronDown, CircleHelp, Copy, FileText, FolderKanban, Gauge, Globe2, LayoutDashboard, LogOut, Menu, MessageSquareText, MoreHorizontal, Plus, Search, Settings, ShieldCheck, Sparkles, Target, Trash2, TrendingUp, WandSparkles, X, Zap } from "lucide-react";
import type { SavedItem, ToolKind } from "@/lib/types";
import type { LucideIcon } from "lucide-react";

const initialItems: SavedItem[] = [
  { id: "sample-1", kind: "content", title: "Summer launch Instagram caption", prompt: "Launch campaign for a sustainable skincare brand", result: "Small rituals. A healthier planet. 🌿 Discover skincare that feels good — for you and the world around you. Ready to make your routine a little greener? Explore the collection today. #ConsciousBeauty #SustainableSkincare", createdAt: new Date(Date.now()-86400000).toISOString() },
  { id: "sample-2", kind: "seo", title: "SEO ideas for local businesses", prompt: "Local marketing for independent cafes", result: "SEO TITLE\nLocal Cafe Marketing: 7 Ways to Bring More Customers In\n\nMETA DESCRIPTION\nDiscover practical local marketing ideas for independent cafes, from Google Business Profile basics to community-led content.\n\nKEYWORDS\nlocal cafe marketing · promote a coffee shop · cafe social media ideas", createdAt: new Date(Date.now()-172800000).toISOString() },
  { id: "sample-3", kind: "strategy", title: "A simple 7-day growth plan", prompt: "Growth plan for a boutique fitness studio", result: "POSITIONING\nA welcoming fitness space built around progress, community and expert guidance.\n\nCAMPAIGNS\n1. Member stories\n2. Beginner-friendly weekly tips\n3. Bring-a-friend trial week\n\nNEXT STEP\nTalk to three members and turn their stories into useful social content.", createdAt: new Date(Date.now()-259200000).toISOString() }
];

const nav = [
  { label: "OVERVIEW", items: [{ id: "overview", label: "Dashboard", icon: LayoutDashboard }] },
  { label: "AI WORKSPACE", items: [{ id: "content", label: "Content studio", icon: WandSparkles }, { id: "seo", label: "SEO assistant", icon: Search }, { id: "strategy", label: "Business strategy", icon: Target }] },
  { label: "LIBRARY", items: [{ id: "library", label: "Saved content", icon: Bookmark }] }
];

type Section = "overview" | "content" | "seo" | "strategy" | "library";

export default function Workspace() {
  const [section, setSection] = useState<Section>("overview");
  const [items, setItems] = useState<SavedItem[]>(initialItems);
  const [prompt, setPrompt] = useState("");
  const [platform, setPlatform] = useState("Instagram");
  const [tone, setTone] = useState("Friendly & confident");
  const [businessName, setBusinessName] = useState("Bloom & Root");
  const [industry, setIndustry] = useState("Sustainable skincare");
  const [audience, setAudience] = useState("Eco-conscious adults aged 24–40");
  const [result, setResult] = useState("");
  const [mode, setMode] = useState<"demo" | "live" | "">("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [mobileOpen, setMobileOpen] = useState(false);
  const [query, setQuery] = useState("");
  const [toast, setToast] = useState("");

  useEffect(() => {
    try {
      const stored = localStorage.getItem("marketgenius-items");
      if (stored) setItems(JSON.parse(stored));
    } catch { /* use sample data */ }
  }, []);
  useEffect(() => {
    try { localStorage.setItem("marketgenius-items", JSON.stringify(items)); } catch { /* storage may be unavailable */ }
  }, [items]);

  const savedCount = items.length;
  const contentCount = items.filter(x => x.kind === "content").length;
  const recent = [...items].sort((a,b)=>b.createdAt.localeCompare(a.createdAt)).slice(0,4);
  const filtered = useMemo(() => items.filter(x => `${x.title} ${x.prompt} ${x.result}`.toLowerCase().includes(query.toLowerCase())), [items, query]);

  const notify = (message: string) => { setToast(message); window.setTimeout(()=>setToast(""), 2200); };
  const generate = async () => {
    setError(""); setResult("");
    if (prompt.trim().length < 4) { setError("Please describe what you want to create."); return; }
    setLoading(true);
    try {
      const response = await fetch("/api/generate", { method: "POST", headers: { "content-type": "application/json" }, body: JSON.stringify({ kind: section, prompt, platform, tone, businessName, industry, audience }) });
      const data = await response.json();
      if (!response.ok) throw new Error(data.error || "Generation failed.");
      setResult(data.result); setMode(data.mode);
    } catch (e) { setError(e instanceof Error ? e.message : "Something went wrong."); }
    finally { setLoading(false); }
  };
  const saveResult = () => {
    if (!result) return;
    const title = prompt.trim().slice(0, 58) || "Untitled idea";
    setItems(prev => [{ id: crypto.randomUUID(), kind: section as ToolKind, title, prompt, result, createdAt: new Date().toISOString() }, ...prev]);
    notify("Saved to your library");
  };
  const copy = async (text: string) => { try { await navigator.clipboard.writeText(text); notify("Copied to clipboard"); } catch { notify("Clipboard access unavailable"); } };
  const remove = (id: string) => { setItems(prev => prev.filter(x=>x.id!==id)); notify("Item deleted"); };
  const openTool = (id: Section) => { setSection(id); setResult(""); setPrompt(""); setError(""); setMobileOpen(false); };

  const title = ({overview:"Your workspace",content:"Content studio",seo:"SEO assistant",strategy:"Business strategy",library:"Your content library"} as Record<Section,string>)[section];
  const subtitle = ({overview:"A little inspiration goes a long way. Here's your marketing at a glance.",content:"Turn a simple brief into content your audience wants to engage with.",seo:"Make your website easier to find with smarter on-page SEO.",strategy:"Turn your business goals into a focused, actionable marketing plan.",library:"All your saved ideas, drafts and marketing assets in one place."} as Record<Section,string>)[section];

  return <div className="app-shell">
    <aside className={`sidebar ${mobileOpen?"sidebar-open":""}`}>
      <div className="side-brand"><span className="brand-mark"><Sparkles size={18}/></span><span>MarketGenius<b>AI</b></span><button className="mobile-close" onClick={()=>setMobileOpen(false)}><X size={18}/></button></div>
      <div className="workspace-switch"><div className="workspace-avatar">B</div><div><b>Bloom & Root</b><small>Free workspace</small></div><ChevronDown size={15}/></div>
      {nav.map(group=><div className="nav-group" key={group.label}><div className="nav-caption">{group.label}</div>{group.items.map(item=><button key={item.id} onClick={()=>openTool(item.id as Section)} className={`side-link ${section===item.id?"side-active":""}`}><item.icon size={17}/>{item.label}{item.id==="library"&&<span className="side-count">{savedCount}</span>}</button>)}</div>)}
      <div className="side-spacer"/>
      <div className="usage-card"><div className="usage-head"><span>Monthly usage</span><Zap size={14}/></div><div className="usage-numbers"><b>{contentCount+4} <small>/ 50 credits</small></b><span>12%</span></div><div className="usage-track"><i style={{width:"12%"}}/></div><button onClick={()=>notify("Plan options coming soon")}>Explore plans <ArrowUpRight size={13}/></button></div>
      <button className="side-link side-muted" onClick={()=>notify("Settings are coming soon")}><Settings size={17}/>Settings</button>
      <div className="profile-row"><div className="profile-avatar">A</div><div><b>Alex Morgan</b><small>alex@bloomroot.co</small></div><MoreHorizontal size={18}/></div>
    </aside>
    {mobileOpen&&<button className="mobile-scrim" onClick={()=>setMobileOpen(false)} aria-label="Close menu"/>}
    <main className="main-panel">
      <header className="workspace-topbar"><button className="mobile-menu" onClick={()=>setMobileOpen(true)}><Menu size={20}/></button><div className="breadcrumb">Workspace <span>/</span> <b>{title}</b></div><div className="topbar-right"><span className="demo-chip"><span/> DEMO MODE</span><button className="help-button" onClick={()=>notify("Welcome to MarketGenius AI demo")}><CircleHelp size={18}/></button><div className="top-avatar">A</div></div></header>
      <div className="workspace-content">
        <div className="page-title-row"><div><div className="welcome-eyebrow">TUESDAY, YOUR NEXT BIG IDEA AWAITS</div><h1>{section==="overview"?"Good morning, Alex":title}<span className="title-spark">✦</span></h1><p>{subtitle}</p></div>{section==="overview"&&<button className="btn btn-primary" onClick={()=>openTool("content")}><Plus size={17}/> Create something <ArrowUpRight size={15}/></button>}</div>

        {section==="overview"&&<><div className="stats-grid">
          <Stat icon={FileText} label="Content created" value={String(contentCount+12)} change="+18.4%" color="violet"/>
          <Stat icon={Bookmark} label="Saved ideas" value={String(savedCount+8)} change="+6 this week" color="blue"/>
          <Stat icon={TrendingUp} label="Engagement rate" value="8.6%" change="+2.1%" color="green"/>
          <Stat icon={Zap} label="AI credits used" value="12%" change="of 50 credits" color="orange"/>
        </div>
        <div className="overview-grid"><section className="panel quick-panel"><div className="panel-heading"><div><h2>What would you like to create?</h2><p>Pick a tool and bring your next idea to life.</p></div><Sparkles size={20}/></div><div className="quick-tools"><button onClick={()=>openTool("content")}><span className="quick-icon quick-purple"><WandSparkles size={19}/></span><b>Social content</b><small>Captions, posts & emails</small><ArrowUpRight size={15}/></button><button onClick={()=>openTool("seo")}><span className="quick-icon quick-blue"><Search size={19}/></span><b>SEO ideas</b><small>Keywords & optimization</small><ArrowUpRight size={15}/></button><button onClick={()=>openTool("strategy")}><span className="quick-icon quick-peach"><Target size={19}/></span><b>Business strategy</b><small>Campaigns & audience</small><ArrowUpRight size={15}/></button></div><div className="tip-banner"><span><Sparkles size={17}/></span><div><b>Pro tip: Give AI the context</b><p>Include your audience, offer and goal for more useful results.</p></div></div></section>
          <section className="panel activity-panel"><div className="panel-heading"><div><h2>Recent activity</h2><p>Your latest creative moments.</p></div><button className="subtle-link" onClick={()=>openTool("library")}>View all <ArrowUpRight size={14}/></button></div><div className="activity-list">{recent.slice(0,3).map(item=><div className="activity-item" key={item.id}><span className={`activity-icon ${item.kind}`}><Activity size={16}/></span><div><b>{item.title}</b><small>{item.kind==="content"?"Content generated":item.kind==="seo"?"SEO research":"Strategy created"} · {timeAgo(item.createdAt)}</small></div><button onClick={()=>{setSection(item.kind);setPrompt(item.prompt);setResult(item.result);setMode("demo");}}><ArrowUpRight size={15}/></button></div>)}</div></section></div>
        <section className="bottom-insight"><div className="insight-icon"><BarChart3 size={20}/></div><div><b>Your creative momentum is building</b><p>You've got ideas saved and a workflow ready. Keep experimenting to find what resonates with your audience.</p></div><button onClick={()=>openTool("strategy")}>Plan next campaign <ArrowUpRight size={15}/></button></section></>}

        {section!=="overview"&&section!=="library"&&<div className="tool-layout"><section className="panel generator-panel"><div className="tool-panel-title"><span className={`tool-big-icon ${section}`} >{section==="content"?<WandSparkles/>:section==="seo"?<Search/>:<Target/>}</span><div><h2>{section==="content"?"Create engaging content":section==="seo"?"Optimize for search":"Build your marketing strategy"}</h2><p>{section==="content"?"Choose a format and tell us what you have in mind.":section==="seo"?"Describe a page, product or topic to get SEO recommendations.":"Share a little about your business and where you want to go."}</p></div></div>
          <div className="form-fields">
            <label>Business name<input value={businessName} onChange={e=>setBusinessName(e.target.value)} placeholder="e.g. Bloom & Root"/></label>
            {section==="strategy"&&<label>Industry<input value={industry} onChange={e=>setIndustry(e.target.value)} placeholder="e.g. Wellness"/></label>}
            <label>Target audience<input value={audience} onChange={e=>setAudience(e.target.value)} placeholder="Who are you trying to reach?"/></label>
            {section==="content"&&<div className="two-fields"><label>Content format<select value={platform} onChange={e=>setPlatform(e.target.value)}>{["Instagram","Facebook","LinkedIn","Blog article","Marketing email"].map(x=><option key={x}>{x}</option>)}</select></label><label>Brand tone<select value={tone} onChange={e=>setTone(e.target.value)}>{["Friendly & confident","Professional","Playful","Inspirational","Minimal & direct"].map(x=><option key={x}>{x}</option>)}</select></label></div>}
            <label>{section==="content"?"Your content brief":section==="seo"?"Page or topic details":"Business goals & context"}<textarea value={prompt} onChange={e=>setPrompt(e.target.value)} placeholder={section==="content"?"e.g. Announce our new refillable skincare range. Focus on sustainability and a 15% launch offer...":section==="seo"?"e.g. A landing page for an independent yoga studio in Surat offering beginner classes...":"e.g. We are a boutique skincare brand launching in India. We want to grow awareness and convert more first-time buyers..."} rows={6}/><small className="field-hint">{prompt.length}/6000 characters · The more context, the better the result.</small></label>
            {error&&<div className="error-note">{error}</div>}
            <button className="btn btn-primary generate-btn" onClick={generate} disabled={loading}>{loading?<><span className="spinner"/> Working on your idea...</>:<><Sparkles size={17}/> Generate with AI <ArrowUpRight size={16}/></>}</button>
            <div className="privacy-note"><ShieldCheck size={14}/> Your brief is sent securely to the server for generation.</div>
          </div>
        </section>
        <section className="panel result-panel"><div className="result-header"><div><span className="result-kicker">YOUR CREATIVE SPACE</span><h2>{result?"Your generated result":"Your result will appear here"}</h2></div><span className="result-spark"><Sparkles size={18}/></span></div>
          {!result&&!loading&&<div className="empty-result"><div className="empty-art"><div className="empty-art-inner"><Sparkles size={30}/></div><i/><i/><i/></div><h3>Good ideas start here</h3><p>Fill in your brief and hit generate. Your AI-crafted result will show up in this space.</p><div className="suggestion-chips"><span>✨ Fresh ideas</span><span>✦ Clear strategy</span><span>↗ Better reach</span></div></div>}
          {loading&&<div className="loading-result"><div className="loading-orb"><Sparkles size={25}/></div><h3>Creating something brilliant</h3><p>Our AI is shaping your next idea...</p><div className="skeleton-line"/><div className="skeleton-line"/><div className="skeleton-line short"/></div>}
          {result&&<><div className="result-mode"><span/> {mode==="live"?"GENERATED WITH CLAUDE":"DEMO SAMPLE RESULT"}</div><div className="result-text">{result}</div><div className="result-actions"><button className="btn btn-outline" onClick={()=>copy(result)}><Copy size={15}/> Copy result</button><button className="btn btn-primary" onClick={saveResult}><Bookmark size={15}/> Save to library</button></div></>}
        </section></div>}

        {section==="library"&&<section className="panel library-panel"><div className="library-toolbar"><div className="search-input"><Search size={16}/><input value={query} onChange={e=>setQuery(e.target.value)} placeholder="Search your saved content..."/></div><span>{filtered.length} saved items</span></div>{filtered.length===0?<div className="empty-library"><FolderKanban size={34}/><h3>No saved content found</h3><p>Generate an idea and save it here for later.</p><button className="btn btn-primary" onClick={()=>openTool("content")}>Create content <Plus size={15}/></button></div>:<div className="saved-grid">{filtered.map(item=><article className="saved-card" key={item.id}><div className="saved-card-top"><span className={`saved-type ${item.kind}`}>{item.kind==="content"?"CONTENT":item.kind==="seo"?"SEO":"STRATEGY"}</span><button onClick={()=>remove(item.id)} aria-label="Delete saved item"><Trash2 size={16}/></button></div><h3>{item.title}</h3><p>{item.result.slice(0,180)}{item.result.length>180?"...":""}</p><div className="saved-card-bottom"><small>{new Date(item.createdAt).toLocaleDateString()}</small><div><button onClick={()=>copy(item.result)}><Copy size={14}/> Copy</button><button onClick={()=>{setSection(item.kind);setPrompt(item.prompt);setResult(item.result);setMode("demo");}}><ArrowUpRight size={14}/> Open</button></div></div></article>)}</div>}</section>}
      </div>
      <footer className="workspace-footer"><span>© 2026 MarketGenius AI</span><span><span className="footer-status"/> All systems operational</span><span>Made for marketers, with a little AI magic ✦</span></footer>
    </main>
    {toast&&<div className="toast"><Check size={16}/>{toast}</div>}
  </div>;
}

function Stat({icon:Icon,label,value,change,color}:{icon:LucideIcon;label:string;value:string;change:string;color:string}) {
  return <article className="stat-card"><div className="stat-top"><span>{label}</span><i className={`stat-icon ${color}`}><Icon size={18}/></i></div><div className="stat-value">{value}</div><div className="stat-change"><span>↗</span> {change}</div></article>;
}
function timeAgo(date:string) { const d=Math.max(1,Math.floor((Date.now()-new Date(date).getTime())/86400000)); return d===1?"Yesterday":`${d} days ago`; }
