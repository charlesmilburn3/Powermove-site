import React, { useState } from 'react';
import { Phone, Mail, ShieldCheck, MapPin, Star, ChevronDown, Paintbrush, Sparkles, Hammer, Home, Check, ArrowRight, BadgeCheck, ChefHat } from 'lucide-react';
import logoImg from "container:///mnt/data/src/assets/d13ff2047739665a-image_B35A21A3-B627-4B20-8C50-81DE2D205631.jpeg";
import diningImg from "container:///mnt/data/src/assets/740281ff02e130f4-image_79B05164-8379-4493-B208-1DA8F335BCD5.jpeg";
import kitchenSplitImg from "container:///mnt/data/src/assets/7a05de8909b8f321-image_A6925A85-7EF1-484F-A730-6B6D0718AFD9.jpeg";
import kitchenPrepImg from "container:///mnt/data/src/assets/60616a1ccdb60985-image_08125527-CA8B-475B-8B1A-EE82431CA580.jpeg";
import foyerImg from "container:///mnt/data/src/assets/03f3f02427b405f9-image_A1BAF3FD-490B-4CCB-A2F2-1BF25959F53B.jpeg";
import foyer2Img from "container:///mnt/data/src/assets/474c5985f26ebb80-image_1D3E6B28-BC61-4683-B423-FDD329E68E1A.jpeg";
import hallwayImg from "container:///mnt/data/src/assets/59141ace274d7551-image_04DB70E0-A27A-4F62-9D3B-E7D055E7B558.jpeg";
import wallRemovalImg from "container:///mnt/data/src/assets/8055a2e6c0f28b2f-image_68E63022-236C-4286-A0AC-EB61F0AC9A50.jpeg";
import wallRemoval2Img from "container:///mnt/data/src/assets/89bc7415629abaab-image_01791553-751A-4AA9-814C-A537283D01A2.jpeg";
import cabinetsImg from "container:///mnt/data/src/assets/1a822acbac6e37d2-image_FCCC95DB-1619-40C1-A6D6-61EE15EB92B8.jpeg";
import kitchenTransImg from "container:///mnt/data/src/assets/80d1a563af47b7f4-image_A6583202-4F8C-4674-884C-A251910AF7E6.jpeg";
import exteriorBAImg from "container:///mnt/data/src/assets/aa97f93ac2676d22-image_21C172C1-62F4-4D6C-BCC2-4BC191EF458C.jpeg";
import exteriorTransImg from "container:///mnt/data/src/assets/58991d7c3c83dc50-image_25E4D94D-141E-457D-B8B8-E63566BD6888.jpeg";
import exteriorBeforeImg from "container:///mnt/data/src/assets/a7ac291e78d8db0b-image_75210D16-642B-4AFC-961C-F1AD0D6776B3.jpeg";
import exteriorPorchImg from "container:///mnt/data/src/assets/d9ce55ba622d2dac-image_B3875849-A24D-40B6-8AC9-DC814E85AEA5.jpeg";
import exteriorAfterImg from "container:///mnt/data/src/assets/6364290a9b15aa1a-image_912CE6D4-A1E5-40C6-A345-2C4C823B8D3C.jpeg";
import exteriorDuringImg from "container:///mnt/data/src/assets/3d10f8da4c345c4e-image_3443FAF3-F9AA-492F-8E93-43DCD2093F4D.jpeg";

const PHONE = "717-714-7845";
const EMAIL = "CharlesMilburn3@717powermoveusa.com";

const gallery = [
  { src: diningImg, caption: "Dining Room - Fresh Paint, Clean Finish", tag: "Interior" },
  { src: kitchenSplitImg, caption: "Kitchen - Prep & Protection to Clean Finish", tag: "Kitchen" },
  { src: kitchenPrepImg, caption: "Kitchen - Full Prep & Protection Before Painting", tag: "Prep" },
  { src: foyerImg, caption: "Two-Story Foyer - Yellow to Clean Light Gray", tag: "Interior" },
  { src: foyer2Img, caption: "Two-Story Foyer - Second Angle - Yellow to Light Gray", tag: "Interior" },
  { src: hallwayImg, caption: "Upstairs Hallway - Yellow to Light, Clean Finish", tag: "Interior" },
  { src: wallRemovalImg, caption: "Load-Bearing Wall Removal - Demo to Open Concept", tag: "Remodel" },
  { src: wallRemoval2Img, caption: "Load-Bearing Wall Removal - Second Angle - Open Concept", tag: "Remodel" },
  { src: cabinetsImg, caption: "Kitchen Cabinets - Oak to Gray + Tile Backsplash", tag: "Cabinets" },
  { src: kitchenTransImg, caption: "Kitchen Transformation - Before / During / After", tag: "Cabinets" },
  { src: exteriorBAImg, caption: "Exterior - Faded Brick to Coral + White Trim + Porch", tag: "Exterior" },
  { src: exteriorTransImg, caption: "Exterior Transformation - Before / During / After", tag: "Exterior" },
  { src: exteriorBeforeImg, caption: "Exterior Before - Faded Brick, Prep Starting", tag: "Exterior" },
  { src: exteriorPorchImg, caption: "Exterior Before - Porch Close-Up", tag: "Exterior" },
  { src: exteriorAfterImg, caption: "Exterior After - Coral Brick, White Trim, Clean Porch", tag: "Exterior" },
  { src: exteriorDuringImg, caption: "Exterior During - Painting Dormer & Trim", tag: "Exterior" },
];

const services: Array<{ icon: any; title: string; text: string; items: string[]; gallery?: { label: string; filter: string }[] }> = [
  { icon: ChefHat, title: "Kitchen Remodel", text: "Full kitchen transformations - cabinets painted / refinished, tile backsplash, trim, walls, and finishing details. From oak to clean gray + tile, handled start to finish with prep and protection.", items: ["Cabinet Painting & Refinishing", "Tile Backsplash", "Walls / Ceilings / Trim", "Hardware & Finishing Details"], gallery: [{ label: "Kitchen Cabinets — Oak to Gray + Tile Backsplash", filter: "Cabinets" }, { label: "Kitchen Transformation — Before / During / After", filter: "Cabinets" }, { label: "Kitchen — Full Prep & Protection Before Painting", filter: "Prep" }] },
  { icon: Paintbrush, title: "Interior Painting", text: "Rooms, ceilings, trim, doors, and cabinets — finished with careful prep, clean lines, and protection for floors and furnishings.", items: ["Walls & ceilings", "Trim, doors & cabinets", "Color changes"] },
  { icon: Home, title: "Exterior Painting", text: "Brick, siding, trim, porches, and dormers. Thorough prep and durable finishes that hold up and sharpen curb appeal.", items: ["Brick & siding", "Trim & porches", "Power wash prep"] },
  { icon: Sparkles, title: "Cleaning & Maintenance", text: "Detailed cleaning that leaves a home ready to live in, list, or move into — completed with the same care as our paint work.", items: ["Move-in / move-out", "Post-project cleanup", "Detailed refresh"] },
  { icon: Hammer, title: "Bathroom Remodels", text: "Practical, well-finished bathroom updates — from paint and prep to coordinated surfaces and fixtures.", items: ["Paint & prep", "Surface updates", "Finish details"] },
  { icon: Check, title: "Drywall / Prep", text: "The work behind a smooth finish: repairs, patching, sanding, caulking, and full protection before a brush touches the wall.", items: ["Patch & repair", "Sanding & caulk", "Full protection"] },
  { icon: BadgeCheck, title: "Load-Bearing Wall Removal", text: "Open-concept transformations handled with structural care, clean demolition, and a finished result that looks original to the home.", items: ["Open-concept layouts", "Structural coordination", "Clean finish"] },
];

const reviews = [
  { name: "Bryan Powe", text: "Professional from estimate to walkthrough. The prep was thorough, the lines were clean, and the house was left tidy.", stars: 5 },
  { name: "Julie Burns", text: "They listened to what we wanted, protected everything, and the color change completely refreshed the space.", stars: 5 },
  { name: "Eric Brewer", text: "Clear communication, careful work, and a finish that looks sharp in person. Easy to recommend.", stars: 5 },
  { name: "Rebecca Destiny", text: "The crew was respectful of our home, worked efficiently, and the final walkthrough made sure every detail was right.", stars: 5 },
  { name: "Michelle Castro", text: "From prep to cleanup, everything was handled. The rooms feel brighter, cleaner, and finished.", stars: 5 },
];

const faqs = [
  { q: "How do I get a free estimate?", a: "Call 717-714-7845, email us, or use the Free Estimate form below. Tell us about the rooms or exterior areas, and we will schedule a time to review the work in person." },
  { q: "What does prep include?", a: "Protection for floors and furnishings, patching and sanding where needed, caulking, and priming as required. Prep is a core part of the job, not an extra step." },
  { q: "Do you help with color selection?", a: "Yes. We can review color options with you during the estimate and help you choose finishes that work for the space." },
  { q: "Are you insured?", a: "Yes — Powermove is fully insured, PA225190." },
  { q: "Where do you work?", a: "Within 2.5 hours of York, PA — serving PA, MD, and Washington DC." },
  { q: "What happens at the final walkthrough?", a: "We walk the finished work with you, review details together, and address anything that needs attention before the job is complete." },
];

function GoldRule(){
  return <div className="flex items-center gap-3" aria-hidden="true"><span className="h-px flex-1" style={{background:'linear-gradient(90deg,transparent,#C6A035)'}}/><span className="block w-1.5 h-1.5 rotate-45" style={{background:'#E8C86A'}}/><span className="h-px flex-1" style={{background:'linear-gradient(90deg,#C6A035,transparent)'}}/></div>;
}

function SectionTitle({kicker,title}:{kicker:string;title:string}){
  return <div className="mb-10 sm:mb-12"><p className="text-[11px] font-extrabold tracking-[0.34em] flex items-center gap-3" style={{color:'#E8C86A'}}><span className="inline-block w-8 h-px bg-[#C6A035]"/>{kicker}</p><h2 className="font-serif-lux text-[clamp(2.4rem,5vw,3.75rem)] leading-[1.02] text-white mt-3 font-medium">{title}</h2><div className="w-24 h-px mt-6" style={{background:'linear-gradient(90deg,#E8C86A,#C6A035,transparent)'}}/></div>;
}

export default function App(){
  const [openFaq,setOpenFaq]=useState<number>(0);
  const [filter,setFilter]=useState('All');
  const [name,setName]=useState(''); const [phone,setPhone]=useState(''); const [service,setService]=useState('Interior Painting'); const [details,setDetails]=useState(''); const [submitted,setSubmitted]=useState('');
  const filters=['All','Interior','Kitchen','Cabinets','Prep','Remodel','Exterior'];
  const shown=gallery.filter(g=>filter==='All'||g.tag===filter);
  const submitEstimate=(e:React.FormEvent)=>{ e.preventDefault(); const subject=encodeURIComponent(`Free Estimate — ${service} — ${name}`); const body=encodeURIComponent(`Name: ${name}\nPhone: ${phone}\nService: ${service}\nProject details:\n${details}\n\nSent from the Powermove website.`); window.location.href=`mailto:${EMAIL}?subject=${subject}&body=${body}`; setSubmitted('Your email app has opened with the estimate request addressed to Powermove.'); };
  return <div data-safe-area-inset-root style={{boxSizing:'border-box',paddingTop:'var(--safe-area-inset-top)'}} className="min-h-screen text-[#EDEEF0] overflow-x-clip luxury-bg">
    <div className="h-px" style={{background:'linear-gradient(90deg,transparent,#E8C86A,#C0C0C8,#E8C86A,transparent)'}}/>
    <div className="bg-black/70 backdrop-blur text-[#C9CACF] text-[10px] sm:text-[11px] font-semibold tracking-[0.18em] uppercase border-b border-white/10"><div className="max-w-7xl mx-auto px-4 py-2.5 flex flex-wrap gap-x-6 gap-y-1 justify-center sm:justify-between"><span>Fully Insured · PA225190</span><span className="normal-case tracking-normal font-medium">Within 2.5 Hours of York, PA — PA, MD, Washington DC</span></div></div>

    <header data-safe-area-sticky-top style={{top:'var(--safe-area-inset-top)'}} className="sticky z-40 bg-[#060606]/95 backdrop-blur border-b border-[#C6A035]/50">
      <div className="max-w-7xl mx-auto px-4 pt-5 pb-4">
        <a href="#top" className="block w-fit mx-auto" aria-label="Powermove Reno — Painting & Cleaning Services — back to top">
          <img src={logoImg} alt="Powermove Reno — Painting & Cleaning Services" className="h-[132px] sm:h-[152px] w-auto max-w-[92vw] object-contain mx-auto drop-shadow-[0_18px_40px_rgba(198,160,53,0.22)]" />
        </a>
        <div className="flex flex-wrap items-center justify-center gap-x-6 gap-y-2 mt-4 pt-4 border-t border-white/10">
          <nav className="flex flex-wrap justify-center gap-x-6 gap-y-1 text-[11px] font-bold tracking-[0.22em] uppercase text-neutral-300"><a href="#services" className="hover:text-[#E8C86A] transition">Services</a><a href="#gallery" className="hover:text-[#E8C86A] transition">Gallery</a><a href="#reviews" className="hover:text-[#E8C86A] transition">Reviews</a><a href="#faq" className="hover:text-[#E8C86A] transition">FAQ</a></nav>
          <span className="hidden sm:inline text-white/25">|</span>
          <a href={`tel:${PHONE}`} className="flex items-center gap-2 text-xs font-extrabold tracking-wide text-[#F2DE96]"><Phone className="w-4 h-4"/>{PHONE}</a>
          <a href="#estimate" className="px-5 py-2.5 text-[11px] font-extrabold tracking-[0.18em] uppercase border border-[#C6A035] text-[#E8C86A] hover:bg-[#C6A035] hover:text-black transition">Free Estimate</a>
        </div>
      </div>
      <div className="h-px" style={{background:'linear-gradient(90deg,transparent,#E8C86A,#C0C0C8,#E8C86A,transparent)'}}/>
    </header>

    <main id="top">
      <section className="relative overflow-hidden">
        <div aria-hidden="true" className="absolute inset-0 pointer-events-none">
          <img src={logoImg} alt="" className="absolute -right-8 sm:right-0 top-1/2 -translate-y-1/2 w-[560px] max-w-[82vw] opacity-[0.20] object-contain" />
          <div className="absolute inset-0" style={{background:'linear-gradient(90deg,#060606 0%,rgba(6,6,6,0.82) 46%,rgba(6,6,6,0.12) 100%)'}} />
          <div className="absolute inset-0" style={{background:'radial-gradient(720px 320px at 18% 18%, rgba(198,160,53,0.14), transparent 65%)'}} />
        </div>
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 py-14 sm:py-20 lg:py-24">
          <div className="grid lg:grid-cols-12 gap-10 lg:gap-14 items-center">
            <div className="lg:col-span-6">
              <p className="text-[#E8C86A] text-[11px] font-extrabold tracking-[0.36em] flex items-center gap-3"><span className="inline-block w-10 h-px bg-[#C6A035]"/>POWERMOVE · YORK, PA AREA</p>
              <h1 className="font-serif-lux text-[clamp(3.1rem,6.2vw,5.4rem)] leading-[0.94] mt-5 text-white font-medium">Painting<br/>Done <em className="not-italic text-[#E8C86A]">Right.</em><br/><span className="italic font-medium text-[#F5F0DC]">Cleaning Done</span><br/><span style={{color:'#E8C86A'}}>Thorough.</span></h1>
              <div className="mt-7 max-w-[220px]"><GoldRule/></div>
              <p className="mt-6 max-w-xl text-[17px] text-[#D8D9DD] leading-relaxed font-light">Careful prep. Clean finishes. A home left ready to enjoy — from a single room to a full exterior, cabinet refinishing, and open-concept wall removal.</p>
              <div className="mt-9 flex flex-wrap items-center gap-3"><a href={`tel:${PHONE}`} className="btn-gold px-7 py-4 text-[12px] tracking-[0.14em] uppercase flex items-center gap-2.5"><Phone className="w-4 h-4"/> Call {PHONE}</a><a href="#estimate" className="btn-outline px-7 py-4 text-[12px] tracking-[0.14em] uppercase">Get a Free Estimate</a><a href="#gallery" className="px-2 py-4 text-sm font-bold text-white underline underline-offset-8 decoration-[#C6A035] decoration-1">View Real Work</a></div>
              <div className="mt-11 flex flex-wrap gap-x-8 gap-y-3 text-xs font-semibold text-[#D8D9DD] border-t border-white/10 pt-6"><span className="flex items-center gap-2.5"><ShieldCheck className="w-4 h-4 text-[#E8C86A]"/> Fully Insured · PA225190</span><span className="flex items-center gap-2.5"><MapPin className="w-4 h-4 text-[#E8C86A]"/> Within 2.5 Hours of York, PA</span><a href={`mailto:${EMAIL}`} className="flex items-center gap-2.5 [overflow-wrap:anywhere]"><Mail className="w-4 h-4 text-[#E8C86A] shrink-0"/>{EMAIL}</a></div>
            </div>
            <div className="lg:col-span-6">
              <div className="lux-frame relative bg-black p-2.5 sm:p-3 shadow-[0_30px_80px_rgba(0,0,0,0.65)]">
                <div className="absolute -inset-px border border-[#C6A035]/35 pointer-events-none" />
                <img src={exteriorBAImg} alt="Exterior before and after — faded dark brick and white porch on the left, bright coral brick with white trim and black railings on the right, labeled Before and After" className="w-full aspect-[4/3] object-cover"/>
                <div className="flex items-center justify-between gap-4 px-2 sm:px-3 py-4"><p className="text-[12px] font-bold tracking-[0.12em] uppercase text-[#EDEEF0]">Exterior — Faded Brick to Coral + White Trim + Porch</p><span className="hidden sm:block w-8 h-px bg-[#C6A035] shrink-0"/></div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section id="services" className="max-w-7xl mx-auto px-4 sm:px-6 py-20 sm:py-24"><div className="flex flex-wrap justify-between items-end gap-5"><SectionTitle kicker="WHAT WE DO" title="Services, finished properly."/><a href="#estimate" className="text-sm font-bold text-white flex items-center gap-2 underline underline-offset-8 decoration-[#C6A035] decoration-1 pb-1">Request an estimate <ArrowRight className="w-4 h-4"/></a></div><div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">{services.map((s,idx)=><article key={s.title} className={`lux-card group bg-[#111111] p-7 sm:p-8 border transition duration-300 ${idx===0?'border-[#E8C86A] ring-1 ring-[#E8C86A]/40 shadow-[0_24px_60px_rgba(198,160,53,0.14)]':'border-[#C6A035]/55 hover:border-[#E8C86A]'}`}><div className="flex items-start justify-between"><s.icon className="w-8 h-8 text-[#E8C86A]" strokeWidth={1.5}/><span className="font-serif-lux text-2xl text-white/20">{String(idx+1).padStart(2,'0')}</span></div><h3 className="font-serif-lux text-[28px] leading-tight mt-6 text-white font-medium">{s.title}</h3><div className="w-10 h-px bg-[#C6A035] mt-4"/><p className="text-[15px] text-[#C9CACF] leading-relaxed mt-4 font-light">{s.text}</p><ul className="mt-6 space-y-2.5 border-t border-white/10 pt-5">{s.items.map(i=><li key={i} className="text-[13px] text-[#D8D9DD] flex gap-2.5"><Check className="w-4 h-4 text-[#E8C86A] shrink-0 mt-0.5"/>{i}</li>)}</ul>{s.gallery && <div className="mt-6 border-t border-white/10 pt-5"><p className="text-[10px] font-extrabold tracking-[0.24em] text-[#E8C86A]">SEE IT IN THE GALLERY</p><div className="mt-3 space-y-2.5">{s.gallery.map(g=><button key={g.label} type="button" onClick={()=>{setFilter(g.filter); document.getElementById('gallery')?.scrollIntoView({behavior:'smooth'});}} className="block w-full text-left text-[13px] font-semibold leading-snug text-white underline underline-offset-4 decoration-[#C6A035]/70 hover:text-[#E8C86A] transition [overflow-wrap:anywhere]">{g.label}<ArrowRight className="inline w-3.5 h-3.5 ml-1.5 -mt-0.5 shrink-0"/></button>)}</div></div>}</article>)}</div></section>

      <section className="bg-[#0B0B0D] py-20 sm:py-24 border-y border-[#C6A035]/30"><div className="max-w-7xl mx-auto px-4 sm:px-6"><SectionTitle kicker="HOW IT WORKS" title="A clear process, start to finish."/><div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">{[{n:'01',t:'Free Estimate',d:'We review the space, discuss color and scope, and provide a clear estimate.'},{n:'02',t:'Prep',d:'Protection, repairs, sanding, caulking, and priming — the foundation of a lasting finish.'},{n:'03',t:'Paint / Clean',d:'Careful application and detailed cleaning, with the home respected throughout.'},{n:'04',t:'Walkthrough',d:'We walk the finished work with you and confirm every detail is right.'}].map(s=><div key={s.n} className="lux-card bg-[#121212] border border-[#C6A035]/45 p-7"><span className="font-serif-lux text-5xl text-[#E8C86A] font-medium">{s.n}</span><div className="w-10 h-px bg-[#C6A035] mt-5"/><h3 className="font-serif-lux text-[26px] leading-tight mt-4 text-white font-medium">{s.t}</h3><p className="text-[15px] text-[#C9CACF] leading-relaxed mt-3 font-light">{s.d}</p></div>)}</div></div></section>

      <section id="gallery" className="max-w-7xl mx-auto px-4 sm:px-6 py-20 sm:py-24"><div className="flex flex-wrap justify-between items-end gap-5"><SectionTitle kicker="GALLERY / BEFORE & AFTER" title="Real work. Real photos."/><p className="text-[15px] text-[#C9CACF] max-w-sm font-light leading-relaxed pb-2">Every photo below is from an actual Powermove project, captioned to match what is shown.</p></div><div className="flex flex-wrap gap-2 mt-2">{filters.map(f=><button key={f} onClick={()=>setFilter(f)} className={`px-5 py-2.5 text-[11px] font-bold tracking-[0.16em] uppercase border transition ${filter===f?'bg-[#C6A035] text-black border-[#C6A035]':'bg-black/40 border-[#C6A035]/50 text-[#EDEEF0] hover:border-[#E8C86A] hover:text-[#E8C86A]'}`}>{f}</button>)}</div><div className="grid sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5 mt-8">{shown.map((g,i)=><figure key={g.caption} className="group bg-[#111111] border border-[#C6A035]/45 overflow-hidden hover:border-[#E8C86A] transition duration-300"><div className="aspect-[4/3] overflow-hidden bg-neutral-900"><img src={g.src} alt={g.caption} className="w-full h-full object-cover group-hover:scale-[1.04] transition duration-700"/></div><figcaption className="p-5"><span className="text-[10px] font-extrabold tracking-[0.24em] text-[#E8C86A]">{g.tag.toUpperCase()} · {String(i+1).padStart(2,'0')}</span><p className="text-[14px] font-semibold leading-snug mt-2 text-white [overflow-wrap:anywhere]">{g.caption}</p></figcaption></figure>)}</div></section>

      <section id="reviews" className="max-w-7xl mx-auto px-4 sm:px-6 py-20 sm:py-24 border-t border-white/10"><SectionTitle kicker="REVIEWS" title="Clients on the finished work."/><div className="grid md:grid-cols-2 lg:grid-cols-3 gap-5">{reviews.map(r=><blockquote key={r.name} className="lux-card bg-[#111111] p-7 sm:p-8 flex flex-col border border-[#C6A035]/45"><div className="flex items-center justify-between"><div className="flex gap-1 text-[#E8C86A]">{Array.from({length:r.stars}).map((_,i)=><Star key={i} className="w-4 h-4 fill-current"/>)}</div><span className="font-serif-lux text-5xl leading-none text-[#C6A035]/50 -mt-2">”</span></div><p className="font-serif-lux text-[21px] leading-snug text-[#F5F0DC] mt-4 flex-1">“{r.text}”</p><footer className="mt-6 pt-5 border-t border-white/10 font-bold text-sm tracking-[0.12em] uppercase text-white">{r.name}</footer></blockquote>)}<div className="lux-card bg-black text-white p-8 flex flex-col justify-between border border-[#C6A035]"><p className="font-serif-lux text-[34px] leading-[1.08] font-medium">Ready to see your home finished this way?</p><div className="mt-8"><GoldRule/></div><a href="#estimate" className="mt-8 px-6 py-3.5 text-[12px] font-bold tracking-[0.16em] uppercase w-fit border border-[#C6A035] text-[#E8C86A] hover:bg-[#C6A035] hover:text-black transition">Get a Free Estimate</a></div></div></section>

      <section id="faq" className="bg-[#0B0B0D] py-20 sm:py-24 border-y border-[#C6A035]/30"><div className="max-w-4xl mx-auto px-4 sm:px-6"><SectionTitle kicker="FAQ" title="Questions, answered."/><div className="mt-2 divide-y divide-white/10 border-y border-white/10">{faqs.map((f,idx)=><div key={f.q} className="py-6"><button type="button" aria-expanded={openFaq===idx} onClick={()=>setOpenFaq(openFaq===idx?-1:idx)} className="w-full flex justify-between items-start gap-4 font-serif-lux text-[22px] leading-snug text-left text-white [overflow-wrap:anywhere]"><span>{f.q}</span><ChevronDown className={`w-5 h-5 shrink-0 mt-1.5 text-[#E8C86A] transition-transform ${openFaq===idx?'rotate-180':''}`}/></button>{openFaq===idx && <p className="text-[15px] text-[#C9CACF] leading-relaxed mt-3 pr-8 font-light [overflow-wrap:anywhere]">{f.a}</p>}</div>)}</div></div></section>

      <section id="estimate" className="max-w-7xl mx-auto px-4 sm:px-6 py-20 sm:py-24"><div className="grid lg:grid-cols-2 gap-10 lg:gap-16"><div><SectionTitle kicker="FREE ESTIMATE" title="Start with a conversation."/><p className="text-[#C9CACF] text-[16px] leading-relaxed mt-2 max-w-md font-light">Tell us about the project. Submitting opens your email app with the request addressed to Powermove — nothing is sent until you send it.</p><div className="mt-10"><GoldRule/></div><div className="mt-8 space-y-5 text-sm text-white"><a href={`tel:${PHONE}`} className="flex gap-4 items-center group"><span className="w-11 h-11 shrink-0 border border-[#C6A035]/60 flex items-center justify-center"><Phone className="text-[#E8C86A] w-5 h-5"/></span> <span><b className="text-[11px] tracking-[0.22em] uppercase text-[#E8C86A]">Phone</b><br/><span className="text-base">{PHONE}</span></span></a><a href={`mailto:${EMAIL}`} className="flex gap-4 items-center [overflow-wrap:anywhere]"><span className="w-11 h-11 shrink-0 border border-[#C6A035]/60 flex items-center justify-center"><Mail className="text-[#E8C86A] w-5 h-5 shrink-0"/></span> <span><b className="text-[11px] tracking-[0.22em] uppercase text-[#E8C86A]">Email</b><br/>{EMAIL}</span></a><p className="flex gap-4"><span className="w-11 h-11 shrink-0 border border-[#C6A035]/60 flex items-center justify-center"><MapPin className="text-[#E8C86A] w-5 h-5 shrink-0"/></span> <span><b className="text-[11px] tracking-[0.22em] uppercase text-[#E8C86A]">Service area</b><br/>Within 2.5 Hours of York, PA — PA, MD, Washington DC</span></p></div></div><form onSubmit={submitEstimate} className="lux-card bg-[#111111] text-white p-7 sm:p-9 border border-[#C6A035]/60 shadow-[0_30px_80px_rgba(0,0,0,0.5)]"><p className="font-serif-lux text-3xl mb-7">Request your estimate</p><label className="block text-[11px] font-extrabold tracking-[0.2em]">YOUR NAME<input required value={name} onChange={e=>setName(e.target.value)} className="lux-input mt-2.5 w-full border border-[#3A3320] bg-black px-4 py-3.5 text-[15px] text-white placeholder:text-neutral-500" placeholder="Full name"/></label><label className="block text-[11px] font-extrabold tracking-[0.2em] mt-5">PHONE<input required value={phone} onChange={e=>setPhone(e.target.value)} className="lux-input mt-2.5 w-full border border-[#3A3320] bg-black px-4 py-3.5 text-[15px] text-white placeholder:text-neutral-500" placeholder="Best phone number"/></label><label className="block text-[11px] font-extrabold tracking-[0.2em] mt-5">SERVICE NEEDED<select value={service} onChange={e=>setService(e.target.value)} className="lux-input mt-2.5 w-full border border-[#3A3320] bg-black px-4 py-3.5 text-[15px] text-white">{['Kitchen Remodel','Interior Painting','Exterior Painting','Cleaning & Maintenance','Bathroom Remodels','Drywall / Prep','Load-Bearing Wall Removal','Other'].map(s=><option key={s}>{s}</option>)}</select></label><label className="block text-[11px] font-extrabold tracking-[0.2em] mt-5">PROJECT DETAILS<textarea required value={details} onChange={e=>setDetails(e.target.value)} rows={4} className="lux-input mt-2.5 w-full border border-[#3A3320] bg-black px-4 py-3.5 text-[15px] text-white placeholder:text-neutral-500 [overflow-wrap:anywhere]" placeholder="Rooms, approximate size, colors you are considering, and timing."/></label><button type="submit" className="btn-gold w-full py-4 mt-7 text-[12px] tracking-[0.16em] uppercase">Open Email to Request Free Estimate</button>{submitted && <p role="status" className="text-sm text-[#E8C86A] bg-black border border-[#C6A035] p-3.5 mt-4">{submitted}</p>}<p className="text-xs text-neutral-400 mt-4 text-center">Opens your email app addressed to {EMAIL}.</p></form></div></section>
    </main>
    <footer className="bg-black border-t border-[#C6A035]/60"><div className="max-w-7xl mx-auto px-4 sm:px-6 pt-14 pb-10"><div className="flex flex-col items-center text-center"><img src={logoImg} alt="Powermove Reno — Painting & Cleaning Services" className="h-[112px] w-auto max-w-[88vw] object-contain" /><div className="w-full max-w-xl mt-7"><GoldRule/></div><p className="font-serif-lux italic text-xl text-[#F5F0DC] mt-5">Painting Done Right. Cleaning Done Thorough.</p></div><div className="flex flex-wrap justify-center gap-x-14 gap-y-8 mt-12 text-center sm:text-left"><div className="text-sm text-neutral-300 space-y-2.5"><p className="font-bold text-[11px] tracking-[0.24em] uppercase text-[#E8C86A]">Contact</p><a href={`tel:${PHONE}`} className="block hover:text-[#E8C86A]">{PHONE}</a><a href={`mailto:${EMAIL}`} className="block hover:text-[#E8C86A] [overflow-wrap:anywhere]">{EMAIL}</a></div><div className="text-sm text-neutral-300 space-y-2.5"><p className="font-bold text-[11px] tracking-[0.24em] uppercase text-[#E8C86A]">Credentials &amp; Area</p><p>Fully Insured</p><p>PA225190</p><p>Within 2.5 Hours of York, PA</p></div></div></div><div className="border-t border-white/10 py-5 text-center text-[11px] tracking-wide text-neutral-500">© {new Date().getFullYear()} Powermove Painting &amp; Cleaning Services. All rights reserved.</div></footer>
  </div>;
}
