import type {Metadata} from 'next';
import Link from '@/components/link';
import {notFound} from 'next/navigation';
import {BookOpen,Download,ExternalLink,FileText} from 'lucide-react';
import {content,type Resource} from '@/lib/content';
import {breadcrumbs,pageMetadata} from '@/lib/metadata';
import {structuredContent} from '@/lib/rich-content';
import {JsonLd} from '@/components/json-ld';
import {Share} from '@/components/share';
import {ContinueReading} from '@/components/learning/continue-reading';
import {Formats} from '@/components/learning/formats';
import {ResourceCover} from '@/components/learning/resource-cover';
import styles from '@/components/learning/learning.module.css';

/** Pages are built on their first visit, then reused. */
export const generateStaticParams=()=>[];
type Props={params:Promise<{slug:string}>};
export async function generateMetadata({params}:Props):Promise<Metadata>{
 const r=await content.resource((await params).slug);
 return r?pageMetadata({title:r.title,description:r.excerpt,path:`/learning/${r.slug}`,image:r.cover||r.image}):{};
}

async function related(resource:Resource){
 try{
  const others=(await content.resources()).filter(item=>item.slug!==resource.slug);
  const score=(item:Resource)=>(item.category===resource.category?2:0)+(item.reader?1:0);
  return others.sort((a,b)=>score(b)-score(a)).slice(0,3);
 }catch{return []}
}

export default async function Page({params}:Props){
 const r=await content.resource((await params).slug);
 if(!r)notFound();
 const others=await related(r);
 const {reader}=r;
 const read=(format:string,page?:number)=>`/learning/${r.slug}/read?format=${format}${page?`&page=${page}`:''}`;
 const first=reader?.preferred==='pdf'||!reader?.modes.includes('flipbook')?'pdf':'flipbook';
 const inside=reader?.previews?Array.from({length:Math.min(reader.previews.count,10)},(_,i)=>i+1):[];
 const size=r.fileSize?`PDF, ${r.fileSize}`:'PDF file';
 const facts=[['Type',r.category],['Written by',r.author],['Length',r.pageCount?`${r.pageCount} ${r.pageCount===1?'page':'pages'}`:null],['Topics',r.tags.join(', ')]].filter(fact=>fact[1]);
 return <>
  <JsonLd data={breadcrumbs([['Home','/'],['Learning library','/learning'],[r.title,`/learning/${r.slug}`]])}/>
  <div className={styles.band}><div className="container">
   <nav className={styles.crumbs} aria-label="Breadcrumb"><Link href="/learning">Learning library</Link> / {r.category}</nav>
   <div className={styles.intro}>
    <div className={styles.book}>{reader?<Link href={read(first)} aria-label={`Open ${r.title}`}><ResourceCover resource={r} sizes="(max-width: 820px) 48vw, 360px" priority/></Link>:<ResourceCover resource={r} sizes="(max-width: 820px) 48vw, 360px" priority/>}</div>
    <div className={styles.heading}>
     <p className="eyebrow light">{r.category}</p>
     <h1 data-long={r.title.length>60||undefined}>{r.title}</h1>
     {r.author&&<p className={styles.byline}>By {r.author}</p>}
     {reader||r.url?<>
      <p className={styles.versionsTitle} id="versions">Available versions</p>
      <ul className={styles.versions} aria-labelledby="versions">
       {reader?.modes.includes('flipbook')&&<li data-main={first==='flipbook'||undefined}><Link href={read('flipbook')}><BookOpen aria-hidden="true"/><strong>Flipbook</strong><span>Turn the pages on screen</span></Link></li>}
       {reader&&<li data-main={first==='pdf'||undefined}><Link href={read('pdf')}><FileText aria-hidden="true"/><strong>PDF pages</strong><span>Scroll, zoom and search</span></Link></li>}
       {!reader&&r.url&&<li data-main><a href={r.url} target="_blank" rel="noreferrer"><ExternalLink aria-hidden="true"/><strong>Read online</strong><span>Opens in a new tab</span></a></li>}
       {r.downloadUrl&&<li><a href={r.downloadUrl}><Download aria-hidden="true"/><strong>Download</strong><span>{size}</span></a></li>}
      </ul>
      {reader&&<ContinueReading slug={r.slug} revision={reader.revision}/>}
     </>:<p className="notice" style={{color:'var(--ink)'}}>This resource is being prepared for online reading.</p>}
    </div>
   </div>
  </div></div>
  <div className="container">
   <div className={styles.body}>
    <dl className={styles.facts}>{facts.map(([label,value])=><div key={label}><dt>{label}</dt><dd>{value}</dd></div>)}</dl>
    <div>
     <div className={`rich-content ${styles.text}`} dangerouslySetInnerHTML={{__html:structuredContent(r.description||'')}}/>
     <Share title={r.title} path={`/learning/${r.slug}`}/>
     {inside.length>1&&<section className={styles.block}><h2>Look inside</h2><ul className={styles.inside}>{inside.map(page=><li key={page}><Link href={read(first,page)}>
      {/* Small generated previews, already sized for this strip. */}
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src={reader!.previews!.url.replace('{page}',String(page))} alt="" loading="lazy" style={{aspectRatio:reader!.page_ratio??.707}}/>Page {page}</Link></li>)}</ul></section>}
     {!!reader?.toc.length&&<section className={styles.block}><h2>Contents</h2><ul className={styles.contents}>{reader.toc.slice(0,30).map((entry,i)=><li key={i}><Link href={read(first,entry.page)}>{entry.title}<span>{entry.page}</span></Link></li>)}</ul></section>}
    </div>
   </div>
   {!!others.length&&<section className={styles.related}><div className="section-heading"><h2>More from the library</h2><Link className="text-link" href="/learning">Browse all <span aria-hidden="true">↗</span></Link></div><div className={styles.relatedGrid}>{others.map(item=><article key={item.slug}><Link href={`/learning/${item.slug}`}><ResourceCover resource={item} sizes="110px"/><div><p className="meta" style={{marginTop:0}}>{item.category}</p><h3>{item.title}</h3><Formats resource={item}/></div></Link></article>)}</div></section>}
  </div>
 </>;
}
