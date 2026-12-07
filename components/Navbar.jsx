'use client';
import Link from 'next/link';
import {usePathname} from 'next/navigation';
import {useState,useEffect} from 'react';
import {Menu,X,Download} from 'lucide-react';
const links=[['/','Home'],['/about','About'],['/projects','Projects'],['/contact','Contact']];
export default function Navbar(){const path=usePathname();const [open,setOpen]=useState(false);useEffect(()=>setOpen(false),[path]);return <header className="site-nav"><nav className="nav-inner" aria-label="Main navigation"><Link href="/" className="brand"><span>NJ</span><strong>NEELAY JAIN</strong></Link><button className="menu-toggle" onClick={()=>setOpen(!open)} aria-label={open?'Close menu':'Open menu'} aria-expanded={open} aria-controls="main-links">{open?<X/>:<Menu/>}</button><div id="main-links" className={`nav-links ${open?'is-open':''}`}>{links.map(([url,label])=><Link key={url} href={url} aria-current={path===url?'page':undefined} onClick={()=>setOpen(false)}>{label}</Link>)}<a href="/Neelay-Jain-CV.pdf" download className="nav-cv" onClick={()=>setOpen(false)}><Download size={16}/> CV</a></div></nav></header>}
