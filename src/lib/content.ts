import {liveContent,type LearningResource,type ReaderInfo,type WorkArea as ApiWorkArea} from './api';

export type WorkArea={slug:string;title:string;headline:string;summary:string|null;intro:string;image:string|null;alt:string;programmes:{title:string;slug:string;text:string;image?:string|null}[]};
export type Resource={slug:string;title:string;category:string;summary:string;excerpt:string;description:string|null;image:string|null;alt:string;cover:string|null;author:string|null;tags:string[];url:string|null;fileType:string;fileSize:string|null;pageCount:number|null;downloadUrl:string|null;reader:ReaderInfo|null};
const work=(area:ApiWorkArea):WorkArea=>({slug:area.slug,title:area.title,headline:area.headline,summary:area.summary?.trim()||null,intro:area.intro,image:area.image,alt:area.alt,programmes:area.programmes||[]});
const shorten=(text:string)=>text.length>200?`${text.slice(0,200).replace(/\s+\S*$/,'')}…`:text;
// Reader fields are optional so the site keeps working against an API that has not been updated yet.
const resource=(item:LearningResource):Resource=>({slug:item.slug,title:item.title,category:item.category,summary:item.summary,excerpt:item.excerpt||shorten(item.summary),description:item.description,image:item.image,alt:item.alt,cover:item.cover||null,author:item.author?.trim()||null,tags:item.tags||[],url:item.file_url,fileType:item.file_type,fileSize:item.file_size?item.file_size_formatted:null,pageCount:item.page_count||null,downloadUrl:item.download_url||null,reader:item.reader?.modes.length?item.reader:null});

/** Laravel is the only production editorial source. No fixture fallback is intentional. */
export const content={
 async page(key:string){const page=await liveContent.page(key);return page?.data},
 async workAreas(){return (await liveContent.workAreas()).map(work)},
 async workArea(slug:string){const result=await liveContent.workArea(slug);return result?work(result.data):undefined},
 async resources(options:{q?:string;category?:string}={}){return (await liveContent.resources({...options,per_page:50})).data.map(resource)},
 async resource(slug:string){const result=await liveContent.resource(slug);return result?resource(result.data):undefined},
};
