import type {Metadata} from 'next';
import Link from '@/components/link';
import {content} from '@/lib/content';
import {safeHref} from '@/lib/links';
import {Button,Headline,headlineSize,Photo,SectionTitle,WorkTile} from '@/components/visual';
import HeroVideo from '@/components/hero-video';
import {HomeNews,HomeCampaigns} from '@/components/home-live';
import {OurStory} from '@/components/our-story';

export const metadata:Metadata={alternates:{canonical:'/'}};
type Copy={eyebrow?:string;heading?:string;description?:string;cta_label?:string;cta_url?:string;image?:string;image_alt?:string;primary_label?:string;primary_url?:string;video?:string;poster?:string};

export default async function Home(){
 const [page,areas]=await Promise.all([content.page('home'),content.workAreas()]);
 if(!page)throw new Error('Homepage content is unavailable.');
 const home=page.content as {hero:Copy;about:Copy;news:Copy&{items?:number};work:Copy;forum:Copy;campaign?:Copy;learning?:Copy;festival?:Copy;quote?:Copy;explore?:Copy&{links:{label:string;description?:string;url:string}[]}};
 const hero=home.hero;
 return <>
  <section className="home-hero"><HeroVideo source={hero.video} poster={hero.poster}/><div className="container home-hero-inner"><div className="hero-kicker"><span></span> {hero.eyebrow}</div><h1 data-size={headlineSize(hero.heading||'')}><Headline>{hero.heading||''}</Headline></h1><p>{hero.description}</p>{hero.primary_url&&<Button href={safeHref(hero.primary_url,'/contact')}>{hero.primary_label||'Explore'}</Button>}</div><div className="hero-caption">ART HAS THE POWER TO OPEN A CONVERSATION</div></section>
  <section className="intro-band" id="about"><div className="container intro-grid"><p className="eyebrow">{home.about.eyebrow}</p><h2>{home.about.heading}</h2><div><p>{home.about.description}</p>{home.about.cta_url&&<Link className="text-link" href={home.about.cta_url}>{home.about.cta_label||'Explore'} <span>↗</span></Link>}</div></div></section>
  <OurStory/>
  <HomeNews settings={home.news}/>
  <section className="section work-section"><div className="container"><SectionTitle eyebrow={home.work.eyebrow} title={home.work.heading||''} href={home.work.cta_url} link={home.work.cta_label}/><p className="section-lede">{home.work.description}</p><div className="work-grid">{areas.map((area,index)=><WorkTile key={area.slug} area={area} index={index}/>)}</div></div></section>
  <section className="feature-band"><Photo src={home.forum.image||null} alt={home.forum.image_alt||''}/><div className="feature-copy"><p className="eyebrow light">{home.forum.eyebrow}</p><h2>{home.forum.heading}</h2><p>{home.forum.description}</p>{home.forum.cta_url&&<Button href={home.forum.cta_url}>{home.forum.cta_label||'Explore'}</Button>}</div></section>
  <HomeCampaigns settings={home.campaign}/>
  {home.learning&&<section className="learning-band"><div className="container learning-grid"><div><p className="eyebrow light">{home.learning.eyebrow}</p><h2>{home.learning.heading}</h2><p>{home.learning.description}</p>{home.learning.cta_url&&<Button href={home.learning.cta_url} light>{home.learning.cta_label||'Explore the library'}</Button>}</div><Photo src={home.learning.image||null} alt={home.learning.image_alt||''}/></div></section>}
  {home.festival&&<section className="section"><div className="container action-grid"><Photo src={home.festival.image||null} alt={home.festival.image_alt||''}/><div><p className="eyebrow">{home.festival.eyebrow}</p><h2>{home.festival.heading}</h2><p>{home.festival.description}</p>{home.festival.cta_url&&<Button href={home.festival.cta_url}>{home.festival.cta_label||'Explore'}</Button>}</div></div></section>}
  {home.quote&&<section className="quote-band"><div className="container quote-grid"><Photo src={home.quote.image||null} alt={home.quote.image_alt||''}/><div><p className="eyebrow">{home.quote.eyebrow}</p><blockquote>“{home.quote.heading}”</blockquote><p>{home.quote.description}</p>{home.quote.cta_url&&<Link className="text-link" href={home.quote.cta_url}>{home.quote.cta_label||'Explore'} <span>↗</span></Link>}</div></div></section>}
  {home.explore&&<section className="section"><div className="container"><SectionTitle eyebrow={home.explore.eyebrow} title={home.explore.heading||''}/><p className="section-lede">{home.explore.description}</p><div className="simple-grid">{home.explore.links?.map(link=><article key={link.url}><h3>{link.label}</h3>{link.description&&<p>{link.description}</p>}<Link className="text-link" href={link.url}>{link.label} ↗</Link></article>)}</div></div></section>}
 </>;
}
