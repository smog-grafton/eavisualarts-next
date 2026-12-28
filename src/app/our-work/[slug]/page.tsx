import type {Metadata} from 'next';
import Link from '@/components/link';
import {notFound} from 'next/navigation';
import {content} from '@/lib/content';
import {breadcrumbs,pageMetadata} from '@/lib/metadata';
import {JsonLd} from '@/components/json-ld';
import {PageHero,Photo,Button} from '@/components/visual';
import {Checklist} from '@/components/learning-tools';
type Props={params:Promise<{slug:string}>};
/** Pages are built on their first visit, then reused. */
export const generateStaticParams=()=>[];
export async function generateMetadata({params}:Props):Promise<Metadata>{const a=await content.workArea((await params).slug);return a?pageMetadata({title:a.title.replace(/\.$/,''),description:a.intro,path:`/our-work/${a.slug}`,image:a.image}):{}}
export default async function Page({params}:Props){const a=await content.workArea((await params).slug);if(!a)notFound();return <><JsonLd data={breadcrumbs([['Home','/'],['Our work','/our-work'],[a.title,`/our-work/${a.slug}`]])}/><PageHero eyebrow={a.title} title={a.headline} intro={a.intro} image={a.image} alt={a.alt}/><div className="container"><nav className="breadcrumbs" aria-label="Breadcrumb"><Link href="/">Home</Link> / <Link href="/our-work">Our work</Link> / {a.title}</nav><div className="editorial-intro"><div><p className="eyebrow">Our approach</p><h2>Stories that bring people closer.</h2></div><p>{a.intro} We listen to the people closest to the issues and work together to share ideas in ways that reach beyond the usual conversation.</p></div><div className="section-heading"><div><p className="eyebrow">In this area</p><h2>What this work looks like</h2></div></div>{a.programmes.map((p,i)=><article className="programme" key={p.title}><Photo src={p.image||a.image} alt={p.image?`EAVA work: ${p.title}`:a.alt}/><div><p className="eyebrow">{a.title} / 0{i+1}</p><h2>{p.title}</h2><p>{p.text}</p><p><Link className="text-link" href={`/programs/${p.slug}`}>View the program <span aria-hidden="true">↗</span></Link></p>{p.title.includes('Forum')&&<Button href="/belonging-forum">Explore the forum</Button>}{p.title.includes('Residency')&&<Button href="https://apply.eavisualarts.org">Explore the residency</Button>}</div></article>)}{a.slug==='ai-and-creativity'&&<Checklist/>}<div className="notice"><strong>Keep exploring.</strong> Find stories, research and visual resources connected to this work. <Link className="text-link" href="/learning">Visit the library</Link></div></div></>}
