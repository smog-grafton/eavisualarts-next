import type {Metadata} from 'next';
import Link from '@/components/link';
import {notFound} from 'next/navigation';
import {liveContent,type Program} from '@/lib/api';
import {hasContent,structuredContent} from '@/lib/rich-content';
import {breadcrumbs,pageMetadata} from '@/lib/metadata';
import {programDate,programDates,programFee,programStatus} from '@/lib/programs';
import {PageHero,SectionTitle} from '@/components/visual';
import {JsonLd} from '@/components/json-ld';
import {Share} from '@/components/share';
import {ProgramCard,ProgramStatus} from '@/components/programs/program-card';
import ProgramForm from '@/components/programs/program-form';
import styles from '@/components/programs/programs.module.css';

/** Pages are built on their first visit, then reused. */
export const generateStaticParams=()=>[];
type Props={params:Promise<{slug:string}>};
export async function generateMetadata({params}:Props):Promise<Metadata>{
 const program=await liveContent.program((await params).slug);return program?pageMetadata({title:program.title,description:program.excerpt,path:`/programs/${program.slug}`,image:program.image}):{};
}
async function others(current:Program){try{return (await liveContent.programs()).filter(program=>program.slug!==current.slug).sort((a,b)=>Number(b.state==='open')-Number(a.state==='open')).slice(0,2)}catch{return []}}

export default async function Page({params}:Props){
 const program=await liveContent.program((await params).slug);
 if(!program)notFound();
 const more=await others(program);
 const open=program.state==='open';const deadline=programDate(program.application_deadline);
 const facts=[['Dates',programDates(program)],[open?'Apply by':'Applications closed',deadline],['Places',program.max_participants],['Application fee',open?programFee(program):null]].filter(([,value])=>value);
 return <>
  <JsonLd data={breadcrumbs([['Home','/'],['Programs','/programs'],[program.title,`/programs/${program.slug}`]])}/>
  <PageHero eyebrow={programStatus(program)||'Program'} title={program.title} intro={program.excerpt} image={program.image} alt=""/>
  <div className="container">
   <nav className="breadcrumbs" aria-label="Breadcrumb"><Link href="/">Home</Link> / <Link href="/programs">Programs</Link> / {program.title}</nav>
   <div className={styles.detail}>
    <div className={styles.main}>
     <div className={`rich-content ${styles.text}`} dangerouslySetInnerHTML={{__html:structuredContent(program.content||'')}}/>
     {hasContent(program.requirements)&&<section className={styles.involved}><h2>Get involved</h2><div className={`rich-content ${styles.text}`} dangerouslySetInnerHTML={{__html:structuredContent(program.requirements||'')}}/></section>}
    </div>
    <aside className={styles.side} aria-label="Program details">
     <ProgramStatus program={program}/>
     {!!facts.length&&<dl>{facts.map(([label,value])=><div key={label}><dt>{label}</dt><dd>{value}</dd></div>)}</dl>}
     {open?<a className="button" href="#apply">Apply now</a>:<Link className="text-link" href="/contact">Ask about this program</Link>}
     <Share title={program.title} path={`/programs/${program.slug}`}/>
    </aside>
   </div>
  </div>
  {open&&<section className={styles.apply} id="apply"><div className={`container ${styles.applyGrid}`}><div><p className="eyebrow">Apply</p><h2>Apply for {program.title}</h2><p>Send your application by {deadline}. The EAVA team will review it and contact you.</p>{program.application_fee>0&&<p>This program has an application fee of {programFee(program)}. Nothing is charged when you send this form.</p>}</div><ProgramForm slug={program.slug}/></div></section>}
  {!!more.length&&<section className="section"><div className="container"><SectionTitle title="More programs" href="/programs" link="All programs"/><div className={styles.grid}>{more.map(item=><ProgramCard key={item.slug} program={item} level={3}/>)}</div></div></section>}
 </>;
}
