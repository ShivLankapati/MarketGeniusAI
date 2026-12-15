import Link from "next/link";
import { ArrowUpRight, Sparkles, WandSparkles, Search, Target, ChartNoAxesCombined, Check, ChevronRight, Zap, ShieldCheck, MessageCircle } from "lucide-react";

const features = [
  { icon: WandSparkles, title: "Content that connects", text: "Create platform-ready captions, emails and long-form content in your brand voice." },
  { icon: Search, title: "SEO, made simpler", text: "Find useful keywords, sharpen metadata and make every page easier to discover." },
  { icon: Target, title: "A smarter strategy", text: "Turn your business goals into practical campaigns and audience insights." }
];
const plans = [
  { name: "Starter", price: "Free", desc: "Explore your AI marketing workflow.", items: ["10 AI generations / month", "Content & SEO tools", "Save your ideas"], featured: false },
  { name: "Pro", price: "₹999", desc: "For creators and growing businesses.", items: ["Unlimited saved content", "All AI tools", "Brand strategy workspace", "Priority generation"], featured: true },
  { name: "Agency", price: "₹2,999", desc: "For teams managing multiple brands.", items: ["Everything in Pro", "Multiple brand workspaces", "Campaign planning", "Team-ready workflow"], featured: false }
];

export default function Home() {
  return <main className="landing">
    <nav className="topnav container">
      <Link href="/" className="brand"><span className="brand-mark"><Sparkles size={19}/></span>MarketGenius<span className="brand-ai">AI</span></Link>
      <div className="navlinks"><a href="#features">Features</a><a href="#how">How it works</a><a href="#pricing">Pricing</a></div>
      <div className="nav-actions"><Link href="/dashboard" className="text-link">Log in</Link><Link href="/dashboard" className="btn btn-dark btn-sm">Try the demo <ArrowUpRight size={15}/></Link></div>
    </nav>

    <section className="hero container">
      <div className="hero-copy">
        <div className="eyebrow"><span className="pulse-dot"/> THE AI MARKETING WORKSPACE</div>
        <h1>Your AI marketing team, <span>available 24/7.</span></h1>
        <p className="hero-lede">Go from scattered ideas to standout campaigns. Create content, strengthen your SEO and build a marketing strategy — all in one intelligent workspace.</p>
        <div className="hero-actions"><Link href="/dashboard" className="btn btn-primary">Start creating for free <ArrowUpRight size={17}/></Link><a href="#features" className="btn btn-ghost">Explore features <ChevronRight size={16}/></a></div>
        <div className="social-proof"><div className="avatar-stack"><i>J</i><i>M</i><i>A</i><i>+</i></div><div><strong>Built for ambitious teams</strong><small>Creators · Startups · Agencies</small></div></div>
      </div>
      <div className="hero-visual">
        <div className="glow-orb"/>
        <div className="floating-tag tag-top"><span className="tag-icon"><Sparkles size={15}/></span> AI-powered creativity</div>
        <div className="preview-window">
          <div className="preview-head"><div className="window-dots"><i/><i/><i/></div><span>YOUR WORKSPACE</span><span className="live-pill">● LIVE</span></div>
          <div className="preview-body">
            <div className="preview-greeting"><small>MONDAY, 09:41 AM</small><h3>Good morning, Alex <span>✦</span></h3><p>What would you like to create today?</p></div>
            <div className="prompt-box"><span>✦</span><div>Write a launch campaign for my new sustainable skincare brand...</div><button>↑</button></div>
            <div className="preview-grid">
              <div className="mini-tool"><span className="tool-emoji purple">✧</span><b>Content studio</b><small>Make something memorable</small><div className="mini-line"/><div className="mini-line short"/></div>
              <div className="mini-tool"><span className="tool-emoji peach">⌕</span><b>SEO assistant</b><small>Get discovered faster</small><div className="mini-line"/><div className="mini-line short"/></div>
            </div>
            <div className="generated-card"><div className="generated-label"><span/> GENERATED JUST NOW</div><b>Small rituals. A healthier planet.</b><p>Discover skincare that feels good — for you and the world around you.</p><div className="generated-footer"><span>Instagram caption</span><span>♡ &nbsp; Copy</span></div></div>
          </div>
        </div>
        <div className="floating-tag tag-bottom"><span className="sparkle-badge">✦</span><div><b>Ideas to impact</b><small>One workspace. More momentum.</small></div></div>
      </div>
    </section>

    <section className="trust-strip"><div className="container trust-inner"><span>MADE FOR THE PEOPLE BUILDING WHAT'S NEXT</span><div><b>CREATORS</b><b>STARTUPS</b><b>SMALL BUSINESS</b><b>AGENCIES</b></div></div></section>

    <section id="features" className="section container">
      <div className="section-heading"><div className="eyebrow">YOUR MARKETING, IN ONE PLACE</div><h2>Less busywork. <span>More brilliant work.</span></h2><p>Everything you need to move from “what should we post?” to “what's next?”</p></div>
      <div className="feature-grid">{features.map(({icon: Icon,title,text},i)=><article className="feature-card" key={title}><div className={`feature-icon feature-${i}`}><Icon size={22}/></div><h3>{title}</h3><p>{text}</p><Link href="/dashboard">Explore tool <ArrowUpRight size={15}/></Link></article>)}</div>
    </section>

    <section id="how" className="how-section"><div className="container how-grid"><div><div className="eyebrow">A BETTER WAY TO WORK</div><h2>From blank page to <span>big ideas.</span></h2><p>MarketGenius turns your goals into a repeatable creative workflow. You stay in control; AI helps you get there faster.</p><Link href="/dashboard" className="btn btn-dark">Explore the workspace <ArrowUpRight size={16}/></Link></div><div className="steps"><div className="step"><b>01</b><div><h3>Tell us what you're building</h3><p>Add your business, audience and goals. Start with the context that matters.</p></div></div><div className="step"><b>02</b><div><h3>Generate your next move</h3><p>Create content, explore SEO opportunities or map out your marketing strategy.</p></div></div><div className="step"><b>03</b><div><h3>Make it yours and grow</h3><p>Refine, save and organize your ideas. Your best work is ready when you are.</p></div></div></div></div></section>

    <section id="pricing" className="section container"><div className="section-heading"><div className="eyebrow">SIMPLE, CLEAR PRICING</div><h2>Start small. <span>Think bigger.</span></h2><p>Choose the workspace that fits the way you work.</p></div><div className="pricing-grid">{plans.map(plan=><article className={`price-card ${plan.featured?"price-featured":""}`} key={plan.name}>{plan.featured&&<div className="popular">MOST POPULAR</div>}<h3>{plan.name}</h3><p>{plan.desc}</p><div className="price">{plan.price}<small>{plan.price!=="Free"&&"/ month"}</small></div><Link href="/dashboard" className={`btn ${plan.featured?"btn-primary":"btn-outline"}`}>Get started <ArrowUpRight size={16}/></Link><div className="price-divider"/>{plan.items.map(item=><div className="price-item" key={item}><Check size={15}/>{item}</div>)}</article>)}</div></section>

    <section className="final-cta container"><div className="cta-spark">✦</div><h2>Your next great campaign<br/>starts with one idea.</h2><p>Make room for more creative thinking. Let AI handle the first draft.</p><Link href="/dashboard" className="btn btn-white">Try MarketGenius AI <ArrowUpRight size={17}/></Link></section>
    <footer className="footer container"><Link href="/" className="brand"><span className="brand-mark"><Sparkles size={18}/></span>MarketGenius<span className="brand-ai">AI</span></Link><span>© 2026 MarketGenius AI. Demo product for portfolio showcase.</span><div><a href="#features">Features</a><a href="#pricing">Pricing</a><Link href="/dashboard">Workspace</Link></div></footer>
  </main>;
}
