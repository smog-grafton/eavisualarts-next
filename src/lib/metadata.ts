import type {Metadata} from 'next';
import {siteUrl} from './site';

type Options={title:string;description?:string|null;path:string;image?:string|null;article?:{published?:string|null;modified?:string|null}};
/** One place for what search results and shared links show. */
export function pageMetadata({title,description,path,image,article}:Options):Metadata{
 const text=description?.replace(/\s+/g,' ').trim()||undefined;const images=[image||'/images/hero-mural.jpg'];
 const shared={title,description:text,images};
 return {title,description:text,alternates:{canonical:encodeURI(path)},
  openGraph:{...shared,siteName:'EAVA Artists',locale:'en_GB',url:encodeURI(path),...(article?{type:'article' as const,publishedTime:article.published||undefined,modifiedTime:article.modified||undefined}:{type:'website' as const})},
  twitter:{...shared,card:'summary_large_image'}};
}

/** The trail search engines show in place of a bare address. */
export const breadcrumbs=(trail:[name:string,path:string][])=>({'@context':'https://schema.org','@type':'BreadcrumbList',itemListElement:trail.map(([name,path],index)=>({'@type':'ListItem',position:index+1,name,item:`${siteUrl}${encodeURI(path)}`}))});
