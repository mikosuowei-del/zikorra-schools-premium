import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { newsPosts } from "@/data/school";

export function generateStaticParams(){return newsPosts.map(post=>({slug:post.slug}))}
export async function generateMetadata({params}:{params:Promise<{slug:string}>}):Promise<Metadata>{const {slug}=await params;const post=newsPosts.find(item=>item.slug===slug);return {title:post?.title??"News"}}
export default async function Article({params}:{params:Promise<{slug:string}>}){const {slug}=await params;const post=newsPosts.find(item=>item.slug===slug);if(!post)return <main className="section"><div className="container"><h1>Article unavailable</h1></div></main>;
return <main><section className="page-header"><Image src={post.image} alt="" fill priority/><div className="container"><span className="eyebrow" style={{color:"#dcc58b"}}>{post.category} · {post.date}</span><h1 className="display" style={{maxWidth:900,fontSize:"clamp(2.7rem,6vw,5rem)"}}>{post.title}</h1></div></section><article className="section"><div className="container" style={{maxWidth:760}}><Link href="/news" className="text-link" style={{marginBottom:30}}><ArrowLeft size={16}/> Back to news</Link>{post.body.map(paragraph=><p key={paragraph} style={{fontSize:"1.1rem",lineHeight:1.9,color:"#566174",marginBottom:22}}>{paragraph}</p>)}</div></article></main>}
