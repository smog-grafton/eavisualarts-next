import type {Metadata} from 'next';
import Link from 'next/link';
import {liveContent,type Program} from '@/lib/api';
import {Unavailable} from '@/components/live-content';
import {ProgramCard} from '@/components/programs/program-card';
import styles from '@/components/programs/programs.module.css';

export const dynamic='force-dynamic';
const description='Training, fellowships and community programs for artists, journalists, faith leaders and human rights defenders in East Africa.';
export const metadata:Metadata={title:'Programs',description,alternates:{canonical:'/programs'}};
export default async function Page(){
 let programs:Program[]|null=null;try{programs=await liveContent.programs()}catch{}
 const open=programs?.filter(program=>program.state==='open').length||0;
 return <div className="container">
  <header className="listing-head"><p className="eyebrow">Programs</p><h1>Learn, create and speak out together.</h1><p>{description}</p></header>
  <section className="listing">
   {!programs?<Unavailable subject="Programs"/>:!programs.length?<p className="notice">New programs will be announced here. In the meantime, <Link className="text-link" href="/our-work">explore our work</Link></p>:<>
    <p className={styles.count}>{programs.length} {programs.length===1?'program':'programs'}{open?`, ${open} open for applications`:''}</p>
    <div className={styles.grid}>{programs.map(program=><ProgramCard key={program.slug} program={program}/>)}</div>
   </>}
  </section>
 </div>;
}
