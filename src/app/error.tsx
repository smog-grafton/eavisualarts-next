'use client';
import Link from '@/components/link';
import {useRouter} from 'next/navigation';
import {startTransition} from 'react';

export default function ErrorPage({reset}:{error:Error&{digest?:string};reset:()=>void}){
 const router=useRouter();
 return <div className="container"><div className="listing-head"><p className="eyebrow">Something went wrong</p><h1>We couldn’t load this page.</h1><p>This is usually brief. Please try again in a moment.</p><div className="page-actions"><button className="button" type="button" onClick={()=>startTransition(()=>{router.refresh();reset()})}>Try again</button><Link className="text-link" href="/">Go to the homepage</Link></div></div></div>;
}
