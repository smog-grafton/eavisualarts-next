import type {Resource} from '@/lib/content';
import {CmsImage} from '@/components/cms-image';
import styles from './learning.module.css';

/** Shows page one of the PDF when the CMS has drawn it, otherwise the uploaded thumbnail, otherwise the title. */
export function ResourceCover({resource,sizes,priority=false}:{resource:Resource;sizes:string;priority?:boolean}){
 const source=resource.cover||resource.image;
 const title=<span className={styles.coverTitle}>{resource.title}</span>;
 return <span className={styles.cover} data-book={resource.reader?'true':undefined} style={resource.cover&&resource.reader?.page_ratio?{aspectRatio:resource.reader.page_ratio}:undefined}>
  {source?<CmsImage source={source} alt={resource.cover?`Cover of ${resource.title}`:resource.alt} sizes={sizes} priority={priority} fallback={title}/>:title}
 </span>;
}
