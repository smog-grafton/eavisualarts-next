import {BookOpen,ExternalLink,FileText} from 'lucide-react';
import type {Resource} from '@/lib/content';
import styles from './learning.module.css';

/** The versions a visitor can choose from, before opening the resource. */
export function Formats({resource}:{resource:Resource}){
 const {reader,pageCount}=resource;
 return <ul className={styles.formats} aria-label="Available versions">
  {reader?.modes.includes('flipbook')&&<li data-main><BookOpen aria-hidden="true"/>Flipbook</li>}
  {reader&&<li><FileText aria-hidden="true"/>PDF</li>}
  {!reader&&resource.url&&<li><ExternalLink aria-hidden="true"/>{resource.fileType==='html'?'Web page':resource.fileType||'File'}</li>}
  {pageCount&&<li>{pageCount} {pageCount===1?'page':'pages'}</li>}
 </ul>;
}
