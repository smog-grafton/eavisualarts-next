import type {Program} from './api';

const parts=(value:string)=>{const date=new Date(`${value}T00:00:00Z`);return Number.isNaN(date.getTime())?null:date};
const format=(date:Date,options:Intl.DateTimeFormatOptions)=>new Intl.DateTimeFormat('en-GB',{...options,timeZone:'UTC'}).format(date);
export function programDate(value:string|null){const date=value?parts(value):null;return date?format(date,{day:'numeric',month:'short',year:'numeric'}):null}
/** "9 Mar to 9 Sep 2027": the first year is left out when both dates share it. */
export function programDates(program:Program){
 const start=program.start_date?parts(program.start_date):null,end=program.end_date?parts(program.end_date):null;
 if(!start)return end?`Until ${programDate(program.end_date)}`:null;
 if(!end)return `From ${programDate(program.start_date)}`;
 return `${format(start,{day:'numeric',month:'short',...(start.getUTCFullYear()===end.getUTCFullYear()?{}:{year:'numeric'})})} to ${programDate(program.end_date)}`;
}
export function programStatus(program:Program){
 switch(program.state){
  case 'open':return 'Applications open';
  case 'upcoming':return `Starts ${programDate(program.start_date)}`;
  case 'running':return 'In progress';
  case 'completed':return 'Completed';
  default:return null;
 }
}
export function programFee(program:Program){return program.application_fee>0?`US$${program.application_fee.toLocaleString('en-US',{minimumFractionDigits:Number.isInteger(program.application_fee)?0:2,maximumFractionDigits:2})}`:'Free'}
