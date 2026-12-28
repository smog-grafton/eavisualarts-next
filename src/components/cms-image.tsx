'use client';
import Image from 'next/image';
import {useCallback,useState,type ReactNode} from 'react';

const uploads='https://portal.eavisualarts.org/storage/';
/** Only the site's own files and CMS uploads can be resized. Anything else is shown as it is. */
const resizable=(source:string)=>source.startsWith('/')||source.startsWith(uploads);

/** Fills its container. Tries the resized image, then the original file, then the fallback, so no photo shows as broken. */
export function CmsImage({source,alt,sizes,priority=false,fallback=null}:{source:string;alt:string;sizes:string;priority?:boolean;fallback?:ReactNode}){
 const [failed,setFailed]=useState<{source:string;attempt:number}>();
 const attempt=failed?.source===source?failed.attempt+1:resizable(source)?0:1;
 // One failure can be reported twice, so it names the attempt that failed instead of counting.
 const fail=useCallback(()=>setFailed({source,attempt}),[source,attempt]);
 // An image can fail before the page is interactive, when no error event is left to catch.
 const check=useCallback((img:HTMLImageElement|null)=>{if(img?.complete&&!img.naturalWidth&&img.currentSrc)fail()},[fail]);
 if(attempt>1)return fallback;
 return <Image key={attempt} ref={check} src={source} alt={alt} fill sizes={sizes} priority={priority} unoptimized={attempt===1} onError={fail}/>;
}
