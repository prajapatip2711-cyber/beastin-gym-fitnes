'use client';

import { useEffect, useState } from 'react';
import { ArrowDown, ArrowUpRight, Check, ChevronDown, Dumbbell, Instagram, MapPin, Menu, MessageCircle, Phone, Play, ShieldCheck, Sparkles, Star, X } from 'lucide-react';
import { site, wa } from '../config/site';

const images = [
  'https://images.unsplash.com/photo-1534438327276-14e5300c3a48?auto=format&fit=crop&w=1200&q=85',
  'https://images.unsplash.com/photo-1581009146145-b5ef050c2e1e?auto=format&fit=crop&w=900&q=85',
  'https://images.unsplash.com/photo-1583454110551-21f2fa2afe61?auto=format&fit=crop&w=900&q=85',
  'https://images.unsplash.com/photo-1517836357463-d25dfeac3438?auto=format&fit=crop&w=900&q=85',
  'https://images.unsplash.com/photo-1532029837206-abbe2b7620e3?auto=format&fit=crop&w=900&q=85'
];

const programs = [
  ['01','Strength Training','Build a foundation that performs beyond the gym.'], ['02','Body Building','Precision training for your strongest physique.'], ['03','Weight Loss','Sustainable results with a plan you can own.'], ['04','CrossFit','High-energy sessions. One united community.'], ['05','HIIT','Maximum output. Minimal compromise.'], ['06','Personal Training','Focused coaching built around your goals.']
];
const faqs = ['Can beginners join BeastIn?', 'Do you offer a free trial?', 'What are the membership plans?', 'Is personal training available?', 'Do you provide nutrition advice?', 'What time does the gym open?'];

export default function Home() {
  const [menu, setMenu] = useState(false); const [trial, setTrial] = useState(false); const [faq, setFaq] = useState<number | null>(null); const [scrolled, setScrolled] = useState(false);
  useEffect(() => { const handler=()=>setScrolled(window.scrollY > 30); window.addEventListener('scroll',handler); return()=>window.removeEventListener('scroll',handler); },[]);
  const go = (msg:string) => window.open(wa(msg), '_blank', 'noopener,noreferrer');
  return <main>
    <nav className={scrolled ? 'nav nav-solid' : 'nav'}><a href="#top" className="brand"><span>BEAST</span>IN<small>GYM & FITNESS</small></a><div className={menu ? 'nav-links open' : 'nav-links'}>{['About','Programs','Membership','Gallery','Reviews','Contact'].map(x=><a onClick={()=>setMenu(false)} href={`#${x.toLowerCase()}`} key={x}>{x}</a>)}<button className="nav-cta" onClick={()=>setTrial(true)}>Book trial <ArrowUpRight size={15}/></button></div><button aria-label="menu" className="menu" onClick={()=>setMenu(!menu)}>{menu?<X/>:<Menu/>}</button></nav>

    <section className="hero" id="top"><div className="hero-photo"/><div className="noise"/><div className="hero-copy"><p className="eyebrow"><i/> SURAT&apos;S PERFORMANCE CLUB</p><h1>TRAIN<br/><em>WITHOUT</em><br/>LIMITS.</h1><p className="hero-intro">Not just a gym. Your personal arena for strength, confidence and a stronger life.</p><div className="hero-actions"><button className="primary" onClick={()=>setTrial(true)}>Start your evolution <ArrowUpRight/></button><a className="play" href="#about"><span><Play size={15} fill="currentColor"/></span> See our story</a></div></div><div className="hero-bottom"><span>SCROLL TO EXPLORE <ArrowDown size={15}/></span><div className="rating"><b>4.4</b><span>★★★★★</span><small>198 GOOGLE REVIEWS</small></div></div><div className="hero-mark">BEASTIN</div></section>

    <section id="about" className="about section"><div className="section-label">01 / THE BEASTIN STANDARD</div><div className="about-grid"><div><h2>YOUR BEST<br/>SELF IS <em>BUILT.</em></h2><p className="lede">Welcome to BeastIn Gym & Fitness. A premium, high-energy space created for people who choose progress.</p></div><div className="about-copy"><p>From first-time lifters to committed athletes, our coaches and equipment meet you where you are - then take you further.</p><a className="text-link" href="#programs">Discover BeastIn <ArrowUpRight size={18}/></a></div></div><div className="metrics"><Metric n="5K+" t="WORKOUTS COMPLETED"/><Metric n="198+" t="GOOGLE REVIEWS"/><Metric n="4.4★" t="AVERAGE RATING"/><Metric n="100%" t="ALL IN"/></div></section>

    <section id="programs" className="programs section"><div className="section-head"><div><div className="section-label">02 / FIND YOUR EDGE</div><h2>TRAINING WITH<br/><em>INTENT.</em></h2></div><p>Every goal needs a method. Choose your discipline, commit to it, and let&apos;s put in the work.</p></div><div className="program-grid">{programs.map(([n,title,body])=><article className="program-card" key={title}><span>{n}</span><Dumbbell/><h3>{title}</h3><p>{body}</p><a href="#contact" aria-label={`Learn more about ${title}`}><ArrowUpRight/></a></article>)}</div></section>

    <section className="statement"><div className="statement-bg"/><p className="eyebrow"><i/> POWER HAS A PLACE</p><h2>DESIGNED TO<br/>MAKE YOU <em>MOVE.</em></h2><a className="circle-link" href="#gallery">Explore the space <ArrowUpRight/></a></section>

    <section id="membership" className="membership section"><div className="section-label">03 / MEMBERSHIP</div><div className="section-head"><h2>INVEST IN<br/><em>YOURSELF.</em></h2><p>Simple plans. Serious value. Speak to us for the plan that fits your goals.</p></div><div className="plans">{[['Essential','Build the habit.','Gym floor access','Trainer guidance','Flexible timings'],['Performance','Our member favorite.','Everything in Essential','Personalized program','Nutrition support'],['Elite','Full focus. Full support.','Everything in Performance','1:1 personal coaching','Priority guidance']].map((p,i)=><article className={i===1?'plan featured':'plan'} key={p[0]}>{i===1&&<b className="badge">MOST POPULAR</b>}<p>{p[0]}</p><h3>{i===0?'START':i===1?'PERFORM':'EXCEL'}</h3><ul>{p.slice(2).map(f=><li key={f}><Check size={15}/>{f}</li>)}</ul><button onClick={()=>go(`I would like to know about the ${p[0]} membership plan.`)}>{i===1?'Join the movement':'Enquire now'} <ArrowUpRight size={16}/></button></article>)}</div></section>

    <section id="gallery" className="gallery section"><div className="section-head"><div><div className="section-label">04 / THE SPACE</div><h2>WHERE THE<br/><em>WORK GETS DONE.</em></h2></div><a className="text-link" href={site.instagram} target="_blank">Follow on Instagram <Instagram size={18}/></a></div><div className="masonry">{images.map((src,i)=><div className={`shot shot-${i+1}`} key={src}><img src={src} alt="BeastIn gym training environment"/><span><Sparkles size={17}/> BEASTIN GYM</span></div>)}</div></section>

    <section id="reviews" className="reviews section"><div><div className="section-label">05 / MEMBER VOICES</div><h2>THE RESULTS<br/><em>SPEAK LOUDER.</em></h2><div className="score"><b>4.4</b><div><span>★★★★★</span><p>Based on 198 Google Reviews</p></div></div></div><div className="review-stack">{site.reviews.map((r,i)=><article className="review" key={r.name}><span className="stars">★★★★★</span><p>“{r.quote}”</p><footer><b>{r.name}</b><small>GOOGLE REVIEW</small></footer><span className="review-no">0{i+1}</span></article>)}</div></section>

    <section className="why section"><div className="section-label">06 / NO EXCUSES</div><h2>EVERYTHING YOU<br/>NEED. <em>NOTHING<br/>YOU DON&apos;T.</em></h2><div className="why-grid">{['Latest equipment','Certified trainers','Personal guidance','Nutrition advice','Flexible timings','Clean environment','Friendly community','Results-driven coaching'].map((x,i)=><div key={x}><b>0{i+1}</b><ShieldCheck/><p>{x}</p></div>)}</div></section>

    <section id="contact" className="contact"><div><div className="section-label">07 / MAKE YOUR MOVE</div><h2>YOUR NEXT<br/>CHAPTER <em>STARTS<br/>NOW.</em></h2><button className="primary" onClick={()=>setTrial(true)}>Book a free trial <ArrowUpRight/></button></div><div className="contact-info"><div><MapPin/><p>{site.address.map(x=><span key={x}>{x}<br/></span>)}</p><a href={site.maps} target="_blank">Get directions <ArrowUpRight size={15}/></a></div><div><Phone/><p><b>{site.phone}</b><br/><span>{site.hours}</span></p><a href={`tel:${site.phone.replace(/ /g,'')}`}>Call us <ArrowUpRight size={15}/></a></div></div></section>
    <footer><a href="#top" className="brand"><span>BEAST</span>IN<small>GYM & FITNESS</small></a><p>TRAIN LIKE A BEAST. BECOME YOUR STRONGEST SELF.</p><span>© 2026 BEASTIN GYM & FITNESS</span></footer>
    <div className="social-rail"><a href={wa('I would like to make an enquiry.')} target="_blank" aria-label="WhatsApp"><MessageCircle/></a><a href={site.instagram} target="_blank" aria-label="Instagram"><Instagram/></a><a href={`tel:${site.phone.replace(/ /g,'')}`} aria-label="Call"><Phone/></a></div>
    {trial&&<div className="modal-wrap" role="dialog" aria-modal="true"><div className="modal"><button className="close" onClick={()=>setTrial(false)}><X/></button><p className="eyebrow"><i/> FREE TRIAL</p><h2>READY TO<br/><em>UNLEASH?</em></h2><p>Tell us what you&apos;re training for and we&apos;ll get your first session booked.</p><button className="primary" onClick={()=>go('I want to book a free trial session.')}>Book on WhatsApp <MessageCircle/></button></div></div>}
  </main>;
}
function Metric({n,t}:{n:string;t:string}) { return <div><b>{n}</b><span>{t}</span></div>; }
