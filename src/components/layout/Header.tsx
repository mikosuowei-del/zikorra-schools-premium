"use client";

import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { Menu, X, Phone } from "lucide-react";
import { useState } from "react";
import "./layout.css";

const links = [
  { href:"/", label:"Home" }, { href:"/about", label:"About" },
  { href:"/academics", label:"Academics" }, { href:"/admissions", label:"Admissions" },
  { href:"/facilities", label:"Facilities" }, { href:"/news", label:"News & Events" },
  { href:"/gallery", label:"Gallery" }, { href:"/contact", label:"Contact" },
];

export default function Header() {
  const [open,setOpen] = useState(false);
  const pathname = usePathname();
  return (
    <>
      <div className="topbar"><div className="container topbar-inner"><span>Lagos, Nigeria</span><a href="tel:+2349039971286"><Phone size={14}/> +234 903 997 1286</a></div></div>
      <header className="header"><div className="container nav-inner">
        <Link href="/" className="brand" aria-label="Zikorra Academy home"><Image className="brand-logo" src="/images/zikorra-mark.png" alt="Zikorra Technologies logo" width={58} height={58} /><span><strong>ZIKORRA</strong><small>ACADEMY</small></span></Link>
        <button className="menu-btn" type="button" onClick={() => setOpen(!open)} aria-expanded={open} aria-controls="primary-navigation" aria-label="Toggle navigation">{open?<X/>:<Menu/>}</button>
        <nav id="primary-navigation" className={`nav${open ? " nav-open" : ""}`} aria-label="Primary navigation">{links.map(link => <Link key={link.href} href={link.href} onClick={()=>setOpen(false)} className={pathname===link.href?"active":""}>{link.label}</Link>)}</nav>
        <Link href="/admissions" className="nav-apply">Apply</Link>
      </div></header>
    </>
  );
}
