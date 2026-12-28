'use client';
import Image from 'next/image';
import {useCallback,useState,type ReactNode} from 'react';

/** Swaps in the title when an image can't be loaded, so a cover never shows as a broken picture. */
export function CoverImage({source,alt,sizes,priority,fallback}:{source:string;alt:string;sizes:string;priority:boolean;fallback:ReactNode}){
 const [failed,fail]=useState<string>();
 // An image can fail before the page is interactive, when no error event is left to catch.
 const check=useCallback((img:HTMLImageElement|null)=>{if(img?.complete&&!img.naturalWidth&&img.currentSrc)fail(source)},[source]);
 if(failed===source)return fallback;
 return <Image ref={check} src={source} alt={alt} fill sizes={sizes} priority={priority} unoptimized={source.startsWith('http')} onError={()=>fail(source)}/>;
}
