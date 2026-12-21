import type { Metadata } from "next";
import PageHeader from "@/components/ui/PageHeader";
import NewsFilter from "@/components/news/NewsFilter";
export const metadata:Metadata={title:"News & Events"};
export default function News(){return <main><PageHeader title="News & Events" subtitle="Updates and editorial previews from the Zikorra Academy community." image="/images/school-life/bloombreed-cultural-day.jpg"/><section className="section"><div className="container"><div className="section-heading"><span className="eyebrow">Latest updates</span><h2 className="display">News from our community.</h2></div><NewsFilter/></div></section></main>}
