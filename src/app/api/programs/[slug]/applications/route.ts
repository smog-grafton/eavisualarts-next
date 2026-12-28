import {segment} from '@/lib/links';
import {NextRequest,NextResponse} from 'next/server';

const unavailable=()=>NextResponse.json({message:'Applications are temporarily unavailable. Please try again.'},{status:503});
export async function POST(request:NextRequest,{params}:{params:Promise<{slug:string}>}){
 if(request.headers.get('origin')!==request.nextUrl.origin)return NextResponse.json({message:'Request could not be accepted.'},{status:403});
 const base=process.env.EAVA_API_BASE_URL;if(!base)return unavailable();
 // Three answers of 2,000 characters, with room for scripts that need several bytes per character.
 const limit=40000,tooLarge=()=>NextResponse.json({message:'Your answers are too long to send.'},{status:413});
 if(Number(request.headers.get('content-length')||0)>limit)return tooLarge();
 try{
  const body=await request.text();if(new TextEncoder().encode(body).byteLength>limit)return tooLarge();
  const response=await fetch(`${base.replace(/\/$/,'')}/programs/${segment((await params).slug)}/applications`,{method:'POST',headers:{'Content-Type':'application/json',Accept:'application/json'},body,cache:'no-store',signal:AbortSignal.timeout(15000)});
  return NextResponse.json(await response.json(),{status:response.status,headers:{'Cache-Control':'no-store'}});
 }catch{return unavailable()}
}
