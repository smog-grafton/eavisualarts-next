import Link from '@/components/link';
import {CalendarDays,Clock,Users} from 'lucide-react';
import type {Program} from '@/lib/api';
import {programDate,programDates,programStatus} from '@/lib/programs';
import {CmsImage} from '@/components/cms-image';
import styles from './programs.module.css';

export function ProgramStatus({program}:{program:Program}){const label=programStatus(program);return label?<span className={styles.status} data-open={program.state==='open'||undefined}>{label}</span>:null}

export function ProgramCard({program,level=2,priority=false}:{program:Program;level?:2|3;priority?:boolean}){
 const Heading=level===2?'h2':'h3';const dates=programDates(program);const title=<Heading>{program.title}</Heading>;
 return <article className={styles.card}><Link href={`/programs/${program.slug}`}>
  <div className={styles.picture} data-plain={!program.image||undefined}>
   {program.image?<CmsImage source={program.image} alt="" sizes="(max-width: 700px) 100vw, 50vw" priority={priority}/>:title}
   <ProgramStatus program={program}/>
  </div>
  {program.image&&title}
  {program.excerpt&&<p className={styles.excerpt}>{program.excerpt}</p>}
  <ul className={styles.meta}>
   {program.state==='open'&&program.application_deadline&&<li><Clock aria-hidden="true"/>Apply by {programDate(program.application_deadline)}</li>}
   {dates&&<li><CalendarDays aria-hidden="true"/>{dates}</li>}
   {program.max_participants&&program.state!=='completed'?<li><Users aria-hidden="true"/>{program.max_participants} places</li>:null}
  </ul>
  <span className="underlink">View the program</span>
 </Link></article>;
}
