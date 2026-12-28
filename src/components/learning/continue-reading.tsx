'use client';
import Link from '@/components/link';
import {useEffect,useState} from 'react';
import {readSaved,type Saved} from '@/components/reader/types';

/** Offers the last page this browser had open. */
export function ContinueReading({slug,revision}:{slug:string;revision:string}){
 const [saved,setSaved]=useState<Saved>();
 useEffect(()=>setSaved(readSaved(slug,revision)),[slug,revision]);
 const page=saved?.location.page||1;
 if(!saved||page<2)return null;
 return <Link className="text-link" href={`/learning/${slug}/read?format=${saved.mode}`}>Continue from page {page} <span aria-hidden="true">→</span></Link>;
}
