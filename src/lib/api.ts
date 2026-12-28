import 'server-only';
import {segment} from './links';

export type Taxonomy={name:string;slug:string};
export type News={id:string;slug:string;title:string;excerpt:string;body?:string;image:string|null;image_alt:string;category:Taxonomy|null;tags:Taxonomy[];author:string|null;published_at:string;updated_at:string|null;featured:boolean;reading_minutes:number;type:string;video_url?:string|null;audio_embed?:string|null;gallery?:string[];seo:{title:string;description:string}};
export type Campaign={id:string;slug:string;title:string;excerpt:string;body?:string;image:string|null;image_alt:string;category:Taxonomy|null;tags:Taxonomy[];status:'active'|'completed';display_status:'active'|'completed'|'ended'|'upcoming';featured:boolean;urgent:boolean;start_date:string|null;end_date:string|null;published_at:string;updated_at:string|null;objectives:string|null;can_sign:boolean;participation:{verified_signatures:number;manual_signatures:number;goal:number|null}|null;actions:{type:string;url:string}[];seo:{title:string;description:string}};
export type Page<T>={data:T[];meta:{current_page:number;last_page:number;per_page:number;total:number}};
type Detail<T>={data:T;related:T[]};
export type WebsitePage={key:string;name:string;status:string;content:Record<string,unknown>;seo_title:string|null;seo_description:string|null;seo_image:string|null};
export type WorkArea={slug:string;title:string;headline:string;summary?:string|null;intro:string;content:string|null;image:string|null;alt:string;objectives:string[];seo:{title:string|null;description:string|null};programmes:{title:string;slug:string;text:string;image:string|null}[]};
export type Program={slug:string;title:string;excerpt:string;image:string|null;state:'open'|'upcoming'|'running'|'completed'|null;application_deadline:string|null;start_date:string|null;end_date:string|null;max_participants:number|null;application_fee:number;content?:string|null;requirements?:string|null};
export type Service={slug:string;name:string;category:string|null;summary:string;description:string|null;image:string|null;alt:string;deliverables:string[];cta_label:string;seo:{title:string|null;description:string|null}};
export type ReaderMode='flipbook'|'pdf';
export type ReaderInfo={modes:ReaderMode[];preferred:string;document_url:string;revision:string;starts_with_cover:boolean;page_ratio:number|null;toc:{title:string;page:number}[];previews:{count:number;url:string}|null};
export type LearningResource={slug:string;title:string;category:string;summary:string;description:string|null;image:string|null;alt:string;file_url:string|null;file_type:string;file_size:number|null;file_size_formatted:string;is_downloadable:boolean;is_viewable_online:boolean;author:string|null;tags:string[];excerpt?:string;cover?:string|null;page_count?:number|null;download_url?:string|null;reader?:ReaderInfo|null};
export type QuizQuestion={id:string;type:'single'|'true-false'|'multiple'|'scenario'|'image';prompt:string;image?:string|null;imageAlt?:string|null;options:{id:string;text:string}[]};
export type Quiz={slug:string;title:string;category:string;difficulty:string;minutes:number;summary:string;image:string|null;imageAlt:string;version:number;questions_count?:number;questions?:QuizQuestion[];seo:{title:string|null;description:string|null}};
export type SearchResult={title:string;description:string;href:string;type:string};
export class ContentUnavailable extends Error {constructor(){super('Content service unavailable');this.name='ContentUnavailable'}}
function base(){const url=process.env.EAVA_API_BASE_URL;if(!url)throw new ContentUnavailable();return url.replace(/\/$/,'')}
/**
 * Content is reused for a minute, then refreshed in the background. If the CMS is slow, busy or down, visitors keep
 * seeing the last good copy. Forms and quiz scores are sent straight to the CMS and never reused.
 */
async function request<T>(path:string):Promise<T|null>{const url=`${base()}${path}`;for(let attempt=0;attempt<2;attempt++){try{const response=await fetch(url,{headers:{Accept:'application/json'},next:{revalidate:60},signal:AbortSignal.timeout(5000)});if(response.status===404)return null;if(!response.ok){if(response.status>=500&&attempt===0)continue;throw new ContentUnavailable()}return await response.json() as T}catch(error){if(attempt===1||error instanceof ContentUnavailable)throw new ContentUnavailable()}}throw new ContentUnavailable()}
function params(options:Record<string,string|number|boolean|undefined>){const p=new URLSearchParams();for(const [key,value] of Object.entries(options)){if(value!==undefined&&value!=='')p.set(key,typeof value==='boolean'?(value?'1':'0'):String(value))}const qs=p.toString();return qs?`?${qs}`:''}
export const liveContent={
 async news(options:Record<string,string|number|boolean|undefined>={}){const result=await request<Page<News>>(`/news${params(options)}`);if(!result)throw new ContentUnavailable();return result},
 async newsDetail(slug:string){return request<Detail<News>>(`/news/${segment(slug)}`)},
 async newsCategories(){return (await request<{data:Taxonomy[]}>('/news/categories'))?.data||[]},
 async campaigns(options:Record<string,string|number|boolean|undefined>={}){const result=await request<Page<Campaign>>(`/campaigns${params(options)}`);if(!result)throw new ContentUnavailable();return result},
 async campaignDetail(slug:string){return request<Detail<Campaign>>(`/campaigns/${segment(slug)}`)},
 async campaignCategories(){return (await request<{data:Taxonomy[]}>('/campaigns/categories'))?.data||[]},
 async page(key:string){return request<{data:WebsitePage}>(`/pages/${encodeURIComponent(key)}`)},
 async workAreas(){const result=await request<{data:WorkArea[]}>('/work-areas');if(!result)throw new ContentUnavailable();return result.data},
 async workArea(slug:string){return request<{data:WorkArea}>(`/work-areas/${segment(slug)}`)},
 async programs(){const result=await request<{data:Program[]}>('/programs');if(!result)throw new ContentUnavailable();return result.data},
 async program(slug:string){return (await request<{data:Program}>(`/programs/${segment(slug)}`))?.data||null},
 async services(options:Record<string,string|number|boolean|undefined>={}){const result=await request<Page<Service>>(`/services${params(options)}`);if(!result)throw new ContentUnavailable();return result},
 async service(slug:string){return request<{data:Service}>(`/services/${segment(slug)}`)},
 async resources(options:Record<string,string|number|boolean|undefined>={}){const result=await request<Page<LearningResource>>(`/resources${params(options)}`);if(!result)throw new ContentUnavailable();return result},
 async resource(slug:string){return request<{data:LearningResource}>(`/resources/${segment(slug)}`)},
 async quizzes(){const result=await request<{data:Quiz[]}>('/quizzes');if(!result)throw new ContentUnavailable();return result.data},
 async quiz(slug:string){return request<{data:Quiz}>(`/quizzes/${segment(slug)}`)},
 async search(q:string){const result=await request<{data:SearchResult[]}>(`/search${params({q})}`);if(!result)throw new ContentUnavailable();return result.data},
 async discovery(){const result=await request<{data:{work_areas:WorkArea[];quizzes:Quiz[];resources:LearningResource[]}}>('/discovery');if(!result)throw new ContentUnavailable();return result.data},
};
