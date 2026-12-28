'use client';
import {useState} from 'react';
import {siteUrl} from '@/lib/site';

/** Plain links, so nothing is loaded from these services until someone chooses to share. */
export function Share({title,path}:{title:string;path:string}){
 const [message,setMessage]=useState('');
 const url=`${siteUrl}${encodeURI(path)}`;const link=encodeURIComponent(url);const text=encodeURIComponent(title);
 async function copy(){try{await navigator.clipboard.writeText(url);setMessage('Link copied')}catch{setMessage(url)}}
 return <div className="share" role="group" aria-label="Share this page"><span className="share-label">Share</span>
  <a href={`https://wa.me/?text=${encodeURIComponent(`${title} ${url}`)}`} target="_blank" rel="noopener noreferrer">WhatsApp</a>
  <a href={`https://www.facebook.com/sharer/sharer.php?u=${link}`} target="_blank" rel="noopener noreferrer">Facebook</a>
  <a href={`https://x.com/intent/post?text=${text}&url=${link}`} target="_blank" rel="noopener noreferrer">X</a>
  <button type="button" onClick={copy}>Copy link</button><span className="share-message" role="status">{message}</span>
 </div>;
}
