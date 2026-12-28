'use client';
import NextLink from 'next/link';
import {useState,type ComponentProps} from 'react';

/** Pre-loads a page when someone points at or touches its link, not for every link on screen. This saves visitors' data. */
export default function Link(props:Omit<ComponentProps<typeof NextLink>,'prefetch'|'onMouseEnter'|'onTouchStart'>){
 const [wanted,setWanted]=useState(false);const want=()=>setWanted(true);
 return <NextLink {...props} prefetch={wanted?null:false} onMouseEnter={want} onTouchStart={want}/>;
}
