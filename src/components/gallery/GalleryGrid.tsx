"use client";
import Image from "next/image";
import { useState } from "react";
import { galleryItems } from "@/data/school";
import "./gallery.css";

export default function GalleryGrid() {
  const [category,setCategory]=useState("All");
  const categories=["All","Classrooms","Academics","Facilities","Activities","Culture"];
  const filtered=category==="All"?galleryItems:galleryItems.filter(item=>item.category===category);
  return <><div className="filters">{categories.map(item=><button key={item} className={category===item?"active":""} onClick={()=>setCategory(item)}>{item}</button>)}</div><div className="gallery-grid">{filtered.map(item=><figure key={item.title} className="gallery-item"><Image src={item.image} alt={item.title} fill sizes="(max-width:640px) 100vw, (max-width:900px) 50vw, 33vw"/><figcaption><span>{item.category}</span><strong>{item.title}</strong></figcaption></figure>)}</div></>;
}
