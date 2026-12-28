import type {Metadata} from 'next';
import {notFound,redirect} from 'next/navigation';
import {content} from '@/lib/content';
import {Reader} from '@/components/reader/Reader';

export const dynamic='force-dynamic';
type Props={params:Promise<{slug:string}>;searchParams:Promise<{format?:string;page?:string}>};
export async function generateMetadata({params}:Props):Promise<Metadata>{
 const resource=await content.resource((await params).slug);
 return resource?{title:`Read ${resource.title}`,description:resource.excerpt,alternates:{canonical:`/learning/${resource.slug}`},robots:{index:false,follow:true}}:{};
}
export default async function ReadPage({params,searchParams}:Props){
 const [{slug},query]=await Promise.all([params,searchParams]);
 const resource=await content.resource(slug);
 if(!resource)notFound();
 if(!resource.reader)redirect(`/learning/${slug}`);
 const page=Number.parseInt(query.page||'',10);
 return <div data-reading><Reader slug={slug} title={resource.title} reader={resource.reader} downloadUrl={resource.downloadUrl} requested={query.format} initialPage={page>0?page:undefined}/></div>;
}
