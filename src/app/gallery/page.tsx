import type { Metadata } from "next";
import PageHeader from "@/components/ui/PageHeader";
import GalleryGrid from "@/components/gallery/GalleryGrid";
import ScrollVideo from "@/components/gallery/ScrollVideo";
export const metadata:Metadata={title:"Gallery"};
export default function Gallery(){return <main><PageHeader title="Gallery" subtitle="A visual introduction to learning, creativity and school life." image="/images/school-life/bloombreed-cultural-day.jpg"/><section className="section"><div className="container"><div className="section-heading"><span className="eyebrow">Photo gallery</span><h2 className="display">Life at Zikorra Academy.</h2></div><GalleryGrid/><div style={{marginTop:"70px"}}><span className="eyebrow">Video gallery</span><h2 className="display" style={{color:"#071b3b"}}>A London secondary school in focus.</h2><ScrollVideo/><p style={{color:"#687080",lineHeight:1.7}}>Demonstration video: City of London School admissions. This external video is not affiliated with Zikorra Academy.</p></div></div></section></main>}
