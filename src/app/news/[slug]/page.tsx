import type {Metadata} from 'next';
import Link from '@/components/link';
import {notFound} from 'next/navigation';
import {liveContent} from '@/lib/api';
import {cleanRichContent,videoEmbed} from '@/lib/rich-content';
import {Photo,SectionTitle} from '@/components/visual';
import {NewsCard} from '@/components/live-content';
import {JsonLd} from '@/components/json-ld';
import {Share} from '@/components/share';
import {breadcrumbs,pageMetadata} from '@/lib/metadata';
import {siteUrl} from '@/lib/site';

/** Pages are built on their first visit, then reused. */
export const generateStaticParams=()=>[];
type Props={params:Promise<{slug:string}>};
export async function generateMetadata({params}:Props):Promise<Metadata>{const result=await liveContent.newsDetail((await params).slug);if(!result)return {};const s=result.data;return pageMetadata({title:s.seo.title||s.title,description:s.seo.description||s.excerpt,path:`/news/${s.slug}`,image:s.image,article:{published:s.published_at,modified:s.updated_at}})}
export default async function Page({params}:Props){
 const result=await liveContent.newsDetail((await params).slug);
 if(!result)notFound();const s=result.data;const embed=videoEmbed(s.video_url);
 const structured={'@context':'https://schema.org','@type':'NewsArticle',headline:s.title,datePublished:s.published_at,dateModified:s.updated_at,description:s.excerpt,...(s.image?{image:s.image}:{}),mainEntityOfPage:`${siteUrl}/news/${s.slug}`,author:{'@type':s.author?'Person':'Organization',name:s.author||'EAVA Artists'},publisher:{'@id':`${siteUrl}/#organisation`}};
 return <div className="container"><nav className="breadcrumbs" aria-label="Breadcrumb"><Link href="/">Home</Link> / <Link href="/news">News</Link> / {s.category?.name||'Story'}</nav><article className="article-layout"><JsonLd data={structured}/><JsonLd data={breadcrumbs([['Home','/'],['News','/news'],[s.title,`/news/${s.slug}`]])}/><p className="meta">{s.category?.name||'News'} / {new Date(s.published_at).toLocaleDateString('en-GB',{day:'numeric',month:'long',year:'numeric',timeZone:'Africa/Kampala'})} / {s.reading_minutes} min read</p><h1>{s.title}</h1><p className="lead">{s.excerpt}</p>{s.author&&<p>By {s.author}</p>}{s.image&&<Photo src={s.image} alt={s.image_alt} sizes="(max-width: 900px) 100vw, 850px" priority/>}{embed&&<div className="rich-content article-video"><iframe src={embed} title={`Video: ${s.title}`} loading="lazy" allowFullScreen/></div>}{s.audio_embed&&<div className="rich-content" dangerouslySetInnerHTML={{__html:cleanRichContent(s.audio_embed)}}/>}<div className="article-body rich-content" dangerouslySetInnerHTML={{__html:cleanRichContent(s.body||'')}}/>{s.gallery&&s.gallery.length>0&&<div className="article-gallery">{s.gallery.map((image,i)=><Photo key={image} src={image} alt={`${s.title} – image ${i+1}`} sizes="(max-width: 900px) 50vw, 420px"/>)}</div>}<Share title={s.title} path={`/news/${s.slug}`}/><Link className="text-link" href="/news">More stories</Link></article>{result.related.length>0&&<section className="section"><SectionTitle title="Related stories"/><div className="stories-grid">{result.related.map(item=><NewsCard key={item.id} story={item}/>)}</div></section>}</div>
}
