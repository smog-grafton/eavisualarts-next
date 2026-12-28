import type {Metadata} from 'next';
import Link from '@/components/link';
import {liveContent} from '@/lib/api';
import {pageMetadata} from '@/lib/metadata';
import {ProgramCard} from '@/components/programs/program-card';
import styles from '@/components/programs/programs.module.css';

const description='Training, fellowships and community programs for artists, journalists, faith leaders and human rights defenders in East Africa.';
export const metadata:Metadata=pageMetadata({title:'Programs',description,path:'/programs'});
export default async function Page(){
 const programs=await liveContent.programs();
 const open=programs.filter(program=>program.state==='open').length;
 return <div className="container">
  <header className="listing-head"><p className="eyebrow">Programs</p><h1>Learn, create and speak out together.</h1><p>{description}</p></header>
  <section className="listing">
   {!programs.length?<p className="notice">New programs will be announced here. In the meantime, <Link className="text-link" href="/our-work">explore our work</Link></p>:<>
    <p className={styles.count}>{programs.length} {programs.length===1?'program':'programs'}{open?`, ${open} open for applications`:''}</p>
    <div className={styles.grid}>{programs.map((program,index)=><ProgramCard key={program.slug} program={program} priority={index<2}/>)}</div>
   </>}
  </section>
 </div>;
}
