'use client';
import {useEffect,useRef,useState} from 'react';
import styles from './programs.module.css';

type Errors=Record<string,string[]>;
export default function ProgramForm({slug}:{slug:string}){
 const [errors,setErrors]=useState<Errors>({});const [message,setMessage]=useState('');const [busy,setBusy]=useState(false);const [sent,setSent]=useState(false);
 const result=useRef<HTMLDivElement>(null);const form=useRef<HTMLFormElement>(null);
 useEffect(()=>{if(sent)result.current?.focus()},[sent]);
 useEffect(()=>{if(Object.keys(errors).length)form.current?.querySelector<HTMLElement>('[aria-invalid=true]')?.focus()},[errors]);
 async function submit(event:React.FormEvent<HTMLFormElement>){
  event.preventDefault();setBusy(true);setMessage('');setErrors({});
  try{
   const response=await fetch(`/api/programs/${encodeURIComponent(slug)}/applications`,{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify(Object.fromEntries(new FormData(event.currentTarget)))});
   const data=await response.json();
   if(response.ok){setMessage(data.message);setSent(true);return}
   if(data.errors){setErrors(data.errors);setMessage('Please check the highlighted answers and send the form again.');return}
   setMessage(response.status===429?'You have sent several applications in a short time. Please wait a minute and try again.':data.message||'Your application could not be sent. Please try again.');
  }catch{setMessage('Your application could not be sent. Your answers are still here, so please try again.')}finally{setBusy(false)}
 }
 const field=(name:string)=>({name,id:`program-${name}`,'aria-invalid':errors[name]?true:undefined,'aria-describedby':errors[name]?`program-${name}-error`:undefined});
 const error=(name:string)=>errors[name]&&<span className={styles.error} id={`program-${name}-error`}>{errors[name][0]}</span>;
 if(sent)return <div className={styles.sent} ref={result} tabIndex={-1} role="status"><h3>Application sent</h3><p>{message}</p></div>;
 return <form className={styles.form} onSubmit={submit} ref={form}>
  <label htmlFor="program-name">Full name<input {...field('name')} required maxLength={255} autoComplete="name"/>{error('name')}</label>
  <div className={styles.pair}>
   <label htmlFor="program-email">Email address<input {...field('email')} type="email" required maxLength={255} autoComplete="email"/>{error('email')}</label>
   <label htmlFor="program-phone"><span>Phone number <small>Optional</small></span><input {...field('phone')} type="tel" maxLength={20} autoComplete="tel"/>{error('phone')}</label>
  </div>
  <label htmlFor="program-message">About you, and why you want to join<textarea {...field('message')} required maxLength={2000} rows={5}/>{error('message')}</label>
  <label htmlFor="program-experience"><span>Relevant experience <small>Optional</small></span><textarea {...field('experience')} maxLength={2000} rows={3}/>{error('experience')}</label>
  <label htmlFor="program-motivation"><span>What you hope to gain <small>Optional</small></span><textarea {...field('motivation')} maxLength={2000} rows={3}/>{error('motivation')}</label>
  <label className={styles.consent}><input type="checkbox" name="privacy" value="1" required/>I agree that EAVA may use these details to review my application and contact me about it.</label>
  <label className="sr-only" aria-hidden="true">Leave this field empty<input name="website" tabIndex={-1} autoComplete="off"/></label>
  {message&&<p role="alert" className={styles.alert}>{message}</p>}
  <button className="button" disabled={busy}>{busy?'Sending…':'Send application'}</button>
 </form>;
}
