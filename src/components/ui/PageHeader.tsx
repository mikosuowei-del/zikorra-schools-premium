import Image from "next/image";

export default function PageHeader({title,subtitle,image}: {title:string;subtitle:string;image:string}) {
  return <section className="page-header"><Image src={image} alt="" fill sizes="100vw" priority/><div className="container"><span className="eyebrow" style={{color:"#e0c27a"}}>Zikorra Academy</span><h1 className="display">{title}</h1><p>{subtitle}</p></div></section>;
}
