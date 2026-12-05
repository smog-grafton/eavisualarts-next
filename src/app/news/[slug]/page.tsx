import type {Metadata} from 'next';
import Link from 'next/link';
import {notFound} from 'next/navigation';
import {liveContent} from '@/lib/api';
import {cleanRichContent,videoEmbed} from '@/lib/rich-content';
import {Photo,SectionTitle} from '@/components/visual';
import {NewsCard,Unavailable} from '@/components/live-content';

export const dynamic='force-dynamic';
type Props={params:Promise<{slug:string}>};
export async function generateMetadata({params}:Props):Promise<Metadata>{try{const result=await liveContent.newsDetail((await params).slug);if(!result)return {};const s=result.data;return {title:s.seo.title,description:s.seo.description,alternates:{canonical:`/news/${s.slug}`},openGraph:{type:'article',publishedTime:s.published_at,modifiedTime:s.updated_at||undefined,images:s.image?[s.image]:undefined}}}catch{return {title:'News'}}}
export default async function Page({params}:Props){
 let result;try{result=await liveContent.newsDetail((await params).slug)}catch{return <div className="container listing"><Unavailable subject="This story"/></div>}
 if(!result)notFound();const s=result.data;const embed=videoEmbed(s.video_url);
 const structured={'@context':'https://schema.org','@type':'NewsArticle',headline:s.title,datePublished:s.published_at,dateModified:s.updated_at,description:s.excerpt,...(s.image?{image:s.image}:{}),author:{'@type':s.author?'Person':'Organization',name:s.author||'EAVA Artists'}};
 return <div className="container"><nav className="breadcrumbs" aria-label="Breadcrumb"><Link href="/">Home</Link> / <Link href="/news">News</Link> / {s.category?.name||'Story'}</nav><article className="article-layout"><script type="application/ld+json" dangerouslySetInnerHTML={{__html:JSON.stringify(structured).replace(/</g,'\\u003c')}}/><p className="meta">{s.category?.name||'News'} / {new Date(s.published_at).toLocaleDateString('en-GB',{day:'numeric',month:'long',year:'numeric',timeZone:'Africa/Kampala'})} / {s.reading_minutes} min read</p><h1>{s.title}</h1><p className="lead">{s.excerpt}</p>{s.author&&<p>By {s.author}</p>}{s.image&&<Photo src={s.image} alt={s.image_alt} priority/>}{embed&&<div className="rich-content article-video"><iframe src={embed} title={`Video: ${s.title}`} loading="lazy" allowFullScreen/></div>}{s.audio_embed&&<div className="rich-content" dangerouslySetInnerHTML={{__html:cleanRichContent(s.audio_embed)}}/>}<div className="article-body rich-content" dangerouslySetInnerHTML={{__html:cleanRichContent(s.body||'')}}/>{s.gallery&&s.gallery.length>0&&<div className="article-gallery">{s.gallery.map((image,i)=><Photo key={image} src={image} alt={`${s.title} – image ${i+1}`}/>)}</div>}<Link className="text-link" href="/news">More stories</Link></article>{result.related.length>0&&<section className="section"><SectionTitle title="Related stories"/><div className="stories-grid">{result.related.map(item=><NewsCard key={item.id} story={item}/>)}</div></section>}</div>
}
