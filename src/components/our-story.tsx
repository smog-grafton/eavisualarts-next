import {content} from '@/lib/content';

type About={heading?:string;introduction?:string;story?:string;mission?:string;vision?:string};

/** Uses the About EAVA page in the CMS, so mission, vision and story are edited in one place. */
export async function OurStory(){
 let about:About|undefined;
 try{about=(await content.page('about'))?.content as About|undefined}catch{return null}
 if(!about||!(about.story||about.mission||about.vision))return null;
 const [first,...rest]=(about.story||'').split(/\n\s*\n/).map(text=>text.trim()).filter(Boolean);
 return <section className="section" id="our-story"><div className="container story-grid">
  <div className="story-copy"><p className="eyebrow">Our story</p>{about.heading&&<h2>{about.heading}</h2>}{about.introduction&&<p className="story-lead">{about.introduction}</p>}{first&&<p>{first}</p>}
   {!!rest.length&&<details className="story-more"><summary><span className="when-closed">Read our full story</span><span className="when-open">Show less</span></summary>{rest.map((text,i)=><p key={i}>{text}</p>)}</details>}
  </div>
  {(about.mission||about.vision)&&<div className="story-statements">{about.mission&&<article className="story-mission"><h3>Our mission</h3><p>{about.mission}</p></article>}{about.vision&&<article className="story-vision"><h3>Our vision</h3><p>{about.vision}</p></article>}</div>}
 </div></section>;
}
