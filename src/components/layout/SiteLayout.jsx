import { useState } from 'react';
import { Link, NavLink } from 'react-router-dom';
import { ArrowUpRight, Github, Linkedin, Mail, Menu, X } from 'lucide-react';
import { navigationItems } from '../../config/navigation';

export function Logo({light=false}) { return <Link className={`logo ${light?'logo-light':''}`} to="/" aria-label="KAIRN home">K<span className="logo-a">A</span>IRN<span className="logo-dot">.</span></Link>; }
export function Header() {
  const [open,setOpen]=useState(false);
  return <header className="header"><div className="nav-wrap"><Logo /><nav id="primary-navigation" className={open?'nav nav-open':'nav'} aria-label="Primary navigation">{navigationItems.map(n=><NavLink key={n.to} to={n.to} end={n.to==='/'} onClick={()=>setOpen(false)}>{n.label}</NavLink>)}</nav><Link className="nav-cta" to="/contact">Let's talk <ArrowUpRight size={15}/></Link><button className="menu-toggle" type="button" aria-label={open?'Close navigation':'Open navigation'} aria-expanded={open} aria-controls="primary-navigation" onClick={()=>setOpen(!open)}>{open?<X/>:<Menu/>}</button></div></header>
}
export function Footer(){return <footer className="footer"><div className="footer-top"><Logo/><p>Building thoughtful digital experiences.<br/>One line of code at a time.</p><Link to="/contact" className="text-link">Have a project in mind? <ArrowUpRight size={16}/></Link></div><div className="footer-bottom"><span>© 2026 KAIRN. All rights reserved.</span><span>Designed & built with intention.</span><div className="socials"><a href="https://github.com/" target="_blank" rel="noreferrer" aria-label="GitHub"><Github size={16}/></a><a href="https://linkedin.com/" target="_blank" rel="noreferrer" aria-label="LinkedIn"><Linkedin size={16}/></a><a href="mailto:hello@kairn.dev" aria-label="Email"><Mail size={16}/></a></div></div></footer>}
export function Layout({children}){return <><a className="skip-link" href="#main-content">Skip to content</a><Header/><main id="main-content" tabIndex="-1">{children}</main><Footer/></>}
