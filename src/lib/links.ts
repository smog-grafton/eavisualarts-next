/** A link typed into the CMS, or the fallback when it is not an address that can open (such as a page name). */
export const safeHref=(url:string|null|undefined,fallback:string)=>url&&/^(?:https?:\/\/|mailto:|tel:|\/|#)\S*$/i.test(url.trim())?url.trim():fallback;
/** Page addresses arrive already encoded, and some campaign addresses contain spaces, so this avoids encoding them twice. */
export function segment(slug:string){let plain=slug;try{plain=decodeURIComponent(slug)}catch{}return encodeURIComponent(plain)}
