"use client";
import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { ArrowRight } from "lucide-react";
import { newsPosts } from "@/data/school";
import "./news.css";

export default function NewsFilter() {
  const [category,setCategory]=useState("All");
  const categories=["All","Admissions","School Life","Activities"];
  const posts=category==="All"?newsPosts:newsPosts.filter(post=>post.category===category);
  return <><div className="filters">{categories.map(item=><button key={item} className={category===item?"active":""} onClick={()=>setCategory(item)}>{item}</button>)}</div><div className="news-grid">{posts.map(post=><article className="news-card" key={post.slug}><Link href={`/news/${post.slug}`}><div className="news-image"><Image src={post.image} alt={post.title} fill sizes="(max-width:640px) 100vw, (max-width:900px) 50vw, 33vw"/></div><div className="news-body"><span>{post.category} · {post.date}</span><h2 className="display">{post.title}</h2><p>{post.excerpt}</p><b className="text-link">Read update <ArrowRight size={16}/></b></div></Link></article>)}</div></>;
}
