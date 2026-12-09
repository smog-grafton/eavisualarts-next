import 'server-only';import {liveContent} from './api';import type {SearchItem} from './search';
export async function searchAll(q:string):Promise<{data:SearchItem[];liveAvailable:boolean}>{try{return {data:await liveContent.search(q),liveAvailable:true}}catch{return {data:[],liveAvailable:false}}}
