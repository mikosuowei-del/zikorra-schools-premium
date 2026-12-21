import type { Metadata } from "next";
import Image from "next/image";
import PageHeader from "@/components/ui/PageHeader";
import "@/components/gallery/gallery.css";
export const metadata:Metadata={title:"Facilities"};
const facilities=[
["Modern classrooms","/images/school-life/greenoak-classroom-learning.jpg"],["Science laboratories","/images/school-life/bloombreed-science-lab.jpg"],["ICT & digital learning","/images/school-life/bloombreed-ict-classroom.jpg"],["Library","/images/school-life/bloombreed-library-reading.jpg"],["Creative arts","/images/school-life/bloombreed-music-studio.jpg"],["Sports and playground","/images/school-life/music-choir.jpg"],["Practical learning","/images/school-life/catering-skills.jpg"],["Transport facilities","/images/hero/nigeria-classroom.jpg"]
];
export default function Facilities(){return <main><PageHeader title="Facilities" subtitle="Safe, purposeful spaces that support learning, wellbeing and discovery." image="/images/school-life/bloombreed-ict-classroom.jpg"/><section className="section"><div className="container"><div className="section-heading"><span className="eyebrow">Our environment</span><h2 className="display">Designed around the whole learner.</h2></div><div className="gallery-grid">{facilities.map(([title,image])=><figure className="gallery-item" key={title}><Image src={image} alt={title} fill sizes="(max-width:900px) 50vw,33vw"/><figcaption><span>Facility</span><strong>{title}</strong></figcaption></figure>)}</div></div></section></main>}
