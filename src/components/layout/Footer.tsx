import Link from "next/link";

export default function Footer() {
  return <footer className="footer"><div className="container footer-main">
    <div><h3 className="footer-brand display">Zikorra Academy</h3><p>A fictional Nigerian school community, presented as a premium demonstration by Zikorra Technologies.</p></div>
    <div><h3>Explore</h3><Link href="/about">About Us</Link><Link href="/academics">Academics</Link><Link href="/admissions">Admissions</Link><Link href="/gallery">Gallery</Link></div>
    <div><h3>School</h3><Link href="/facilities">Facilities</Link><Link href="/news">News & Events</Link><Link href="/contact">Contact</Link></div>
    <div><h3>Contact</h3><p>[School Address Placeholder]<br/>Lagos, Nigeria</p><p>+234 903 997 1286<br/>admissions@zikorra.edu.ng</p></div>
  </div><div className="footer-bottom"><div className="container"><span>© 2026 Zikorra Academy</span><span>Designed by Zikorra Technologies — We help businesses go digital.</span></div></div></footer>;
}
