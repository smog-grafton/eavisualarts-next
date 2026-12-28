import type {Metadata} from 'next';
import Link from '@/components/link';
import {content} from '@/lib/content';
import {pageMetadata} from '@/lib/metadata';
import {Formats} from '@/components/learning/formats';
import {ResourceCover} from '@/components/learning/resource-cover';
import styles from '@/components/learning/learning.module.css';
import {Quiz} from '@/components/learning-tools';
import {notFound} from 'next/navigation';

export const metadata:Metadata=pageMetadata({title:'Learning library',description:'Explore comics, research and visual explainers from EAVA Artists.',path:'/learning'});
export default async function Page({searchParams}:{searchParams:Promise<{q?:string;category?:string}>}){
 const {q='',category='All'}=await searchParams;
 const [page,resources]=await Promise.all([content.page('learning'),content.resources()]);
 if(!page)notFound();
 const data=page.content as {hero:{eyebrow:string;heading:string;description:string}};
 const categories=Array.from(new Set(resources.map(resource=>resource.category).filter(Boolean))).sort();
 const items=resources.filter(resource=>(category==='All'||resource.category===category)&&`${resource.title} ${resource.summary}`.toLowerCase().includes(q.toLowerCase()));
 return <div className="container"><header className="listing-head"><p className="eyebrow">{data.hero.eyebrow}</p><h1>{data.hero.heading}</h1><p>{data.hero.description}</p></header><section className="listing"><form className="filter-form"><label className="sr-only" htmlFor="q">Search the library</label><input id="q" name="q" defaultValue={q} placeholder="Search the library"/><label className="sr-only" htmlFor="category">Resource type</label><select id="category" name="category" defaultValue={category}><option>All</option>{categories.map(item=><option key={item}>{item}</option>)}</select><button className="button">Search</button></form><p>{items.length} {items.length===1?'resource':'resources'}</p><div className="resource-list">{items.map(resource=><article className={styles.row} key={resource.slug}><Link href={`/learning/${resource.slug}`} tabIndex={-1} aria-hidden="true"><ResourceCover resource={resource} sizes="128px"/></Link><div><p className="meta" style={{marginTop:0}}>{resource.category}</p><h2><Link href={`/learning/${resource.slug}`}>{resource.title}</Link></h2><p>{resource.excerpt}</p><Formats resource={resource}/></div><div className={styles.rowActions}>{resource.reader&&<Link className="button" href={`/learning/${resource.slug}/read`}>{resource.reader.modes.includes('flipbook')&&resource.reader.preferred!=='pdf'?'Read flipbook':'Read online'}</Link>}<Link className="text-link" href={`/learning/${resource.slug}`}>View details</Link></div></article>)}{!items.length&&<p className="notice">No resources match this search. Try another word or category.</p>}</div><Quiz/></section></div>;
}
