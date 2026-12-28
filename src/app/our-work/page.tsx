import type {Metadata} from 'next';
import {content} from '@/lib/content';
import {pageMetadata} from '@/lib/metadata';
import {PageHero,WorkTile} from '@/components/visual';
export const metadata:Metadata=pageMetadata({title:'Our work',description:'Explore the ways EAVA uses art and storytelling to make human rights visible.',path:'/our-work'});
export default async function Page(){const [areas,page]=await Promise.all([content.workAreas(),content.page('our-work')]);if(!page)return null;const data=page.content as {hero:{eyebrow:string;heading:string;description:string;image:string;image_alt:string};intro:{heading:string;description:string}};return <><PageHero eyebrow={data.hero.eyebrow} title={data.hero.heading} intro={data.hero.description} image={data.hero.image} alt={data.hero.image_alt}/><div className="container"><div className="editorial-intro"><h2>{data.intro.heading}</h2><p>{data.intro.description}</p></div><div className="work-grid" style={{marginBottom:100}}>{areas.map((a,i)=><WorkTile key={a.slug} area={a} index={i}/>)}</div></div></>}
