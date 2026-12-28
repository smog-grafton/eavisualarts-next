import {CmsImage} from './cms-image';
import Link from '@/components/link';
import type { WorkArea } from '@/lib/content';

export function Photo({src,alt,className='',priority=false,sizes='(max-width: 768px) 100vw, 60vw'}:{src:string|null;alt:string;className?:string;priority?:boolean;sizes?:string}) { const url=src?(src.startsWith('https://')||src.startsWith('http://')||src.startsWith('/')?src:`/images/${src}`):null;return <div className={`photo ${className}`}>{url&&<CmsImage source={url} alt={alt} sizes={sizes} priority={priority}/>}</div> }
/** Longer headlines get smaller type, so a hero keeps its shape whatever the CMS sends. */
export function headlineSize(text:string){const length=text.trim().length;return length<=58?'short':length<=80?'medium':length<=110?'long':'full'}
export function Headline({children}:{children:React.ReactNode}) {return <span className="headline-highlight">{children}</span>}
export function Button({href,children,light=false}:{href:string;children:React.ReactNode;light?:boolean}) {return <Link className={`button ${light?'button-light':''}`} href={href}>{children}</Link>}
export function SectionTitle({eyebrow,title,href,link}:{eyebrow?:string;title:string;href?:string;link?:string}) {return <div className="section-heading"><div>{eyebrow&&<p className="eyebrow">{eyebrow}</p>}<h2>{title}</h2></div>{href&&<Link className="text-link" href={href}>{link||'Explore more'} <span aria-hidden="true">↗</span></Link>}</div>}
export function WorkTile({area,index}:{area:WorkArea;index:number}) {return <Link className="work-tile" href={`/our-work/${area.slug}`}><Photo src={area.image} alt={area.alt} sizes="(max-width: 700px) 50vw, 33vw"/><div className="work-tile-copy"><span className="work-number">{String(index+1).padStart(2,'0')}</span><div><h3>{area.title}</h3>{area.summary&&<p>{area.summary}</p>}</div><span aria-hidden="true" className="work-arrow">↗</span></div></Link>}
export function PageHero({eyebrow,title,intro,image,alt}:{eyebrow:string;title:string;intro:string;image:string|null;alt:string}) {return <section className="page-hero">{image&&<Photo src={image} alt={alt} sizes="100vw" priority/>}<div className="container page-hero-content"><p className="hero-label">{eyebrow}</p><h1 data-size={headlineSize(title)}><Headline>{title}</Headline></h1><p className="hero-intro">{intro}</p></div></section>}
