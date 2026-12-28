import 'server-only';
import sanitizeHtml from 'sanitize-html';

export function cleanRichContent(html:string):string {
 const api=process.env.EAVA_API_BASE_URL;
 const origin=api?new URL(api).origin:undefined;
 // Uploads moved to the CMS address when this site took over eavisualarts.org. Older content still points here.
 const moved=(url:string|undefined)=>origin&&url?url.replace(/^https?:\/\/(?:www\.)?eavisualarts\.org(?=\/storage\/)/i,origin):url;
 return sanitizeHtml(html,{allowedTags:['p','br','h2','h3','h4','ul','ol','li','strong','b','em','i','blockquote','a','img','figure','figcaption','hr','table','thead','tbody','tr','th','td','iframe'],allowedAttributes:{a:['href','title','target','rel'],img:['src','alt','width','height','loading'],iframe:['src','title','allowfullscreen','loading'],th:['colspan','rowspan'],td:['colspan','rowspan']},allowedSchemes:['https','http','mailto'],allowedSchemesByTag:{img:['https','http'],iframe:['https']},allowedIframeHostnames:['www.youtube-nocookie.com','www.youtube.com','player.vimeo.com','w.soundcloud.com'],allowProtocolRelative:false,transformTags:{a:(tag,attribs)=>({tagName:tag,attribs:{...attribs,...(attribs.href?{href:moved(attribs.href)!}:{}),...(attribs.target==='_blank'?{rel:'noopener noreferrer'}:{})}}),img:(tag,attribs)=>{const src=moved(attribs.src);if(src)attribs.src=src;if(src?.startsWith('/')&&!src.startsWith('//')&&origin)attribs.src=new URL(src,origin).toString();return {tagName:tag,attribs:{...attribs,loading:'lazy'}}},iframe:(tag,attribs)=>({tagName:tag,attribs:{...attribs,loading:'lazy',title:attribs.title||'Embedded media'}})}})
  // The editor's automatic caption is only the file name and size.
  .replace(/<figcaption>[^<]*\.(?:jpe?g|png|gif|webp)\s+[\d.,]+\s*(?:bytes|[km]b)\s*<\/figcaption>/gi,'');
}
export function videoEmbed(url:string|null|undefined):string|null{if(!url)return null;try{const u=new URL(url);if(['youtube.com','www.youtube.com','youtu.be'].includes(u.hostname)){const id=u.hostname==='youtu.be'?u.pathname.slice(1):u.pathname.startsWith('/embed/')?u.pathname.split('/')[2]:u.searchParams.get('v');return id&&/^[\w-]{11}$/.test(id)?`https://www.youtube-nocookie.com/embed/${id}`:null}if(['vimeo.com','www.vimeo.com','player.vimeo.com'].includes(u.hostname)){const id=u.pathname.split('/').filter(Boolean).pop();return id&&/^\d+$/.test(id)?`https://player.vimeo.com/video/${id}`:null}return null}catch{return null}}
const plain=(html:string)=>html.replace(/<[^>]+>/g,'').replace(/&nbsp;/g,' ').trim();
const balanced=(html:string)=>(html.match(/<[a-z][^>]*(?<!\/)>/gi)||[]).length===(html.match(/<\/[a-z]/gi)||[]).length;
export function hasContent(html:string|null|undefined){const clean=cleanRichContent(html||'');return plain(clean).length>0||/<(?:img|iframe)/.test(clean)}
const paragraphs=/<p>((?:(?!<\/p>)[\s\S])*)<\/p>/g;
/** True when every word sits inside bold or italic. */
function emphasised(html:string){let rest=html,before;do{before=rest;rest=rest.replace(/<(strong|b|em|i)>[^<]*<\/\1>/g,'')}while(rest!==before);return rest!==html&&!rest.trim()}
/** Gives text pasted into the CMS the structure it was meant to have. The words are never changed. */
export function structuredContent(html:string):string {
 return cleanRichContent(html)
  // Text typed straight after a photo is left without a paragraph of its own.
  .replace(/<\/figure>((?:(?!<(?:p|figure|h[1-6]|ul|ol|blockquote|table|hr|iframe)\b)[\s\S])+)/g,(whole,text:string)=>plain(text)&&balanced(text)?`</figure><p>${text}</p>`:whole)
  // Spare line breaks at the edges of a paragraph.
  .replace(/<p>(?:\s|&nbsp;|<br \/>)+/g,'<p>').replace(/(?:\s|&nbsp;|<br \/>)+<\/p>/g,'</p>')
  // Several full paragraphs, headings or quotes joined by single line breaks.
  .replace(paragraphs,(whole,inner:string)=>{
   const parts=inner.split(/(?:\s*<br \/>\s*)+/).filter(part=>plain(part));
   return parts.length>1&&parts.every(part=>balanced(part)&&(plain(part).length>=50||emphasised(part)))?parts.map(part=>`<p>${part}</p>`).join(''):whole;
  })
  .replace(/<(p|blockquote)>(?:\s|&nbsp;|<br \/>)*<\/\1>/g,'')
  .replace(paragraphs,(whole,inner:string)=>{
   if(!emphasised(inner))return whole;
   const text=plain(inner);
   // A line in italics with quotation marks is a quote.
   if(/<(?:em|i)>/.test(inner)&&/^["“]|["”]$/.test(text)&&text.length>20)return `<blockquote>${text}</blockquote>`;
   // A short line that is only bold is a heading.
   return /^(?:<(?:strong|b)>[^<]*<\/(?:strong|b)>)+$/.test(inner)&&text.length>2&&text.length<=90&&!/[,;]$/.test(text)&&!(text.endsWith('.')&&text.length>60)?`<h2>${text.replace(/\s*[:.]$/,'')}</h2>`:whole;
  })
  // "1. Title" on its own line, followed by its own text, is a step.
  .replace(/<p>(\d{1,2}[.)]\s+[^<]{3,70})<\/p>(?=\s*<p>(?!\d{1,2}[.)]\s))/g,(whole,text:string)=>/[.,;:]\s*$/.test(text)?whole:`<h3>${text.trim()}</h3>`);
}
