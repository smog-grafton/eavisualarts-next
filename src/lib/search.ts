import {content} from './content';
import {quizProvider} from './quizzes';
export type SearchItem={title:string;description:string;href:string;type:string};
export interface SearchProvider {list():Promise<SearchItem[]>}
export const mockSearchProvider:SearchProvider={async list(){const [stories,areas,campaigns,resources,quizzes]=await Promise.all([content.stories(),content.workAreas(),content.campaigns(),content.resources(),quizProvider.list()]);return [
 ...stories.map(s=>({title:s.title,description:s.summary,href:`/news/${s.slug}`,type:'Story'})),
 ...areas.flatMap(a=>[{title:a.title,description:a.intro,href:`/our-work/${a.slug}`,type:'Work area'},...a.programmes.map(p=>({title:p.title,description:p.text,href:`/our-work/${a.slug}`,type:'Programme'}))]),
 ...campaigns.map(c=>({title:c.title,description:c.summary,href:`/campaigns/${c.slug}`,type:'Campaign'})),
 ...resources.map(r=>({title:r.title,description:r.summary,href:`/learning/${r.slug}`,type:'Resource'})),
 ...quizzes.map(q=>({title:q.title,description:q.summary,href:`/learning/quizzes/${q.slug}`,type:'Quiz'})),
 {title:'East Africa Belonging Forum',description:'Faith, law, media and technology at one table.',href:'/belonging-forum',type:'Initiative'},
 {title:'Creative services',description:'Film, publications, research and training.',href:'/services',type:'Services'},
 {title:'EAVA documentaries and films',description:'Watch visual stories from our work.',href:'https://www.youtube.com/@eavaartists',type:'Film'}
]}};
export function searchItems(items:SearchItem[],query:string):SearchItem[]{const q=query.trim().toLocaleLowerCase();if(!q)return [];const words=q.split(/\s+/);return items.map(item=>{const title=item.title.toLocaleLowerCase();const all=`${title} ${item.description.toLocaleLowerCase()} ${item.type.toLocaleLowerCase()}`;const score=(title===q?100:0)+(title.startsWith(q)?50:0)+(title.includes(q)?25:0)+words.reduce((n,w)=>n+(all.includes(w)?4:0),0);return {item,score}}).filter(x=>x.score>0).sort((a,b)=>b.score-a.score||a.item.title.localeCompare(b.item.title)).map(x=>x.item)}
