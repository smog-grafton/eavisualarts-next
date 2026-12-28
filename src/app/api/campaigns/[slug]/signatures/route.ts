import {segment} from '@/lib/links';
import {NextRequest,NextResponse} from 'next/server';

export async function POST(request:NextRequest,{params}:{params:Promise<{slug:string}>}){
 const origin=request.headers.get('origin');
 if(!origin||origin!==request.nextUrl.origin)return NextResponse.json({message:'Request could not be accepted.'},{status:403});
 if(Number(request.headers.get('content-length')||0)>10000)return NextResponse.json({message:'Request is too large.'},{status:413});
 const base=process.env.EAVA_API_BASE_URL;if(!base)return NextResponse.json({message:'The form is temporarily unavailable.'},{status:503});
 try{
  const reader=request.body?.getReader();const chunks:Uint8Array[]=[];let size=0;
  if(reader){for(;;){const {done,value}=await reader.read();if(done)break;size+=value.byteLength;if(size>10000){await reader.cancel();return NextResponse.json({message:'Request is too large.'},{status:413})}chunks.push(value)}}
  const bytes=new Uint8Array(size);let offset=0;for(const chunk of chunks){bytes.set(chunk,offset);offset+=chunk.byteLength}const body=new TextDecoder().decode(bytes);
  const response=await fetch(`${base.replace(/\/$/,'')}/campaigns/${segment((await params).slug)}/signatures`,{method:'POST',headers:{'Content-Type':'application/json',Accept:'application/json'},body,cache:'no-store',signal:AbortSignal.timeout(15000)});
  return NextResponse.json(await response.json(),{status:response.status,headers:{'Cache-Control':'no-store'}});
 }catch{return NextResponse.json({message:'The form is temporarily unavailable. Please try again.'},{status:503})}
}
