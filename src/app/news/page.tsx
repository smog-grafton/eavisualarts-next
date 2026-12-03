import type {Metadata} from 'next';
import {content} from '@/lib/content';
import {StoryCard} from '@/components/visual';
export const metadata:Metadata={title:'News and stories',description:'News, perspectives and stories from EAVA Artists.',alternates:{canonical:'/news'}};
export default async function Page(){const stories=await content.stories();return <div className="container"><header className="listing-head"><p className="eyebrow">News & perspectives</p><h1>Stories worth paying attention to.</h1><p>Ideas, conversations and voices from our work across East Africa.</p></header><section className="listing"><div className="stories-grid">{stories.map(s=><StoryCard key={s.slug} story={s}/>)}</div></section></div>}
