import {liveContent,type LearningResource,type WorkArea as ApiWorkArea} from './api';

export type WorkArea={slug:string;title:string;headline:string;intro:string;image:string|null;alt:string;programmes:{title:string;slug:string;text:string;image?:string|null}[]};
export type Resource={slug:string;title:string;category:string;summary:string;image:string|null;alt:string;url:string|null;fileType:string;viewableOnline:boolean;downloadable:boolean};
const work=(area:ApiWorkArea):WorkArea=>({slug:area.slug,title:area.title,headline:area.headline,intro:area.intro,image:area.image,alt:area.alt,programmes:area.programmes||[]});
const resource=(item:LearningResource):Resource=>({slug:item.slug,title:item.title,category:item.category,summary:item.summary,image:item.image,alt:item.alt,url:item.file_url,fileType:item.file_type,viewableOnline:item.is_viewable_online,downloadable:item.is_downloadable});

/** Laravel is the only production editorial source. No fixture fallback is intentional. */
export const content={
 async page(key:string){const page=await liveContent.page(key);return page?.data},
 async workAreas(){return (await liveContent.workAreas()).map(work)},
 async workArea(slug:string){const result=await liveContent.workArea(slug);return result?work(result.data):undefined},
 async resources(options:{q?:string;category?:string}={}){return (await liveContent.resources({...options,per_page:50})).data.map(resource)},
 async resource(slug:string){const result=await liveContent.resource(slug);return result?resource(result.data):undefined},
};
