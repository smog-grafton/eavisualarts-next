import 'server-only';

export type Taxonomy={name:string;slug:string};
export type News={id:string;slug:string;title:string;excerpt:string;body?:string;image:string|null;image_alt:string;category:Taxonomy|null;tags:Taxonomy[];author:string|null;published_at:string;updated_at:string|null;featured:boolean;reading_minutes:number;type:string;video_url?:string|null;audio_embed?:string|null;gallery?:string[];seo:{title:string;description:string}};
export type Campaign={id:string;slug:string;title:string;excerpt:string;body?:string;image:string|null;image_alt:string;category:Taxonomy|null;tags:Taxonomy[];status:'active'|'completed';display_status:'active'|'completed'|'ended'|'upcoming';featured:boolean;urgent:boolean;start_date:string|null;end_date:string|null;published_at:string;updated_at:string|null;objectives:string|null;can_sign:boolean;participation:{verified_signatures:number;manual_signatures:number;goal:number|null}|null;actions:{type:string;url:string}[];seo:{title:string;description:string}};
export type Page<T>={data:T[];meta:{current_page:number;last_page:number;per_page:number;total:number}};
type Detail<T>={data:T;related:T[]};
export class ContentUnavailable extends Error {constructor(){super('Content service unavailable');this.name='ContentUnavailable'}}
function base(){const url=process.env.EAVA_API_BASE_URL;if(!url)throw new ContentUnavailable();return url.replace(/\/$/,'')}
async function request<T>(path:string):Promise<T|null>{const url=`${base()}${path}`;for(let attempt=0;attempt<2;attempt++){try{const response=await fetch(url,{headers:{Accept:'application/json'},cache:'no-store',signal:AbortSignal.timeout(5000)});if(response.status===404)return null;if(!response.ok){if(response.status>=500&&attempt===0)continue;throw new ContentUnavailable()}return await response.json() as T}catch(error){if(attempt===1||error instanceof ContentUnavailable)throw new ContentUnavailable()}}throw new ContentUnavailable()}
function params(options:Record<string,string|number|boolean|undefined>){const p=new URLSearchParams();for(const [key,value] of Object.entries(options)){if(value!==undefined&&value!=='')p.set(key,typeof value==='boolean'?(value?'1':'0'):String(value))}const qs=p.toString();return qs?`?${qs}`:''}
export const liveContent={
 async news(options:Record<string,string|number|boolean|undefined>={}){const result=await request<Page<News>>(`/news${params(options)}`);if(!result)throw new ContentUnavailable();return result},
 async newsDetail(slug:string){return request<Detail<News>>(`/news/${encodeURIComponent(slug)}`)},
 async newsCategories(){return (await request<{data:Taxonomy[]}>('/news/categories'))?.data||[]},
 async campaigns(options:Record<string,string|number|boolean|undefined>={}){const result=await request<Page<Campaign>>(`/campaigns${params(options)}`);if(!result)throw new ContentUnavailable();return result},
 async campaignDetail(slug:string){return request<Detail<Campaign>>(`/campaigns/${encodeURIComponent(slug)}`)},
 async campaignCategories(){return (await request<{data:Taxonomy[]}>('/campaigns/categories'))?.data||[]},
};
