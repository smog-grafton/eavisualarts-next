import {segment} from '@/lib/links';
import {NextRequest,NextResponse} from 'next/server';
export async function POST(request:NextRequest,{params}:{params:Promise<{slug:string}>}){
 if(request.headers.get('origin')!==request.nextUrl.origin)return NextResponse.json({message:'Request could not be accepted.'},{status:403});
 const base=process.env.EAVA_API_BASE_URL;if(!base)return NextResponse.json({message:'Quiz scoring is unavailable.'},{status:503});
 try{const body=await request.text();if(body.length>10000)return NextResponse.json({message:'Request is too large.'},{status:413});const response=await fetch(`${base.replace(/\/$/,'')}/quizzes/${segment((await params).slug)}/score`,{method:'POST',headers:{'Content-Type':'application/json',Accept:'application/json'},body,cache:'no-store',signal:AbortSignal.timeout(10000)});return NextResponse.json(await response.json(),{status:response.status,headers:{'Cache-Control':'no-store'}})}catch{return NextResponse.json({message:'Quiz scoring is unavailable.'},{status:503})}
}
