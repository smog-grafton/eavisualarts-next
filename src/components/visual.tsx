import Image from 'next/image';
import Link from 'next/link';
import type { Story, WorkArea } from '@/lib/content';

export function Photo({src,alt,className='',priority=false}:{src:string;alt:string;className?:string;priority?:boolean}) { return <div className={`photo ${className}`}><Image src={`/images/${src}`} alt={alt} fill sizes="(max-width: 768px) 100vw, 60vw" priority={priority} /></div> }
export function Headline({children}:{children:React.ReactNode}) {return <span className="headline-highlight">{children}</span>}
export function Button({href,children,light=false}:{href:string;children:React.ReactNode;light?:boolean}) {return <Link className={`button ${light?'button-light':''}`} href={href}>{children}</Link>}
export function SectionTitle({eyebrow,title,href,link}:{eyebrow?:string;title:string;href?:string;link?:string}) {return <div className="section-heading"><div>{eyebrow&&<p className="eyebrow">{eyebrow}</p>}<h2>{title}</h2></div>{href&&<Link className="text-link" href={href}>{link||'Explore more'} <span aria-hidden="true">↗</span></Link>}</div>}
export function StoryCard({story}:{story:Story}) {return <article className="story-card"><Link href={`/news/${story.slug}`}><Photo src={story.image} alt={story.alt}/><p className="meta">{story.category} <span> / </span> {story.date}</p><h3>{story.title}</h3><p>{story.summary}</p><span className="underlink">Read the story</span></Link></article>}
export function WorkTile({area,index}:{area:WorkArea;index:number}) {return <Link className="work-tile" href={`/our-work/${area.slug}`}><Photo src={area.image} alt={area.alt}/><div className="work-tile-copy"><span className="work-number">0{index+1}</span><h3>{area.title}</h3><span aria-hidden="true" className="work-arrow">↗</span></div></Link>}
export function PageHero({eyebrow,title,intro,image,alt}:{eyebrow:string;title:string;intro:string;image:string;alt:string}) {return <section className="page-hero"><Photo src={image} alt={alt} priority/><div className="container page-hero-content"><p className="hero-label">{eyebrow}</p><h1><Headline>{title}</Headline></h1><p className="hero-intro">{intro}</p></div></section>}
