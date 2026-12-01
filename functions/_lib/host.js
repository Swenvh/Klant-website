// Het pages.dev-adres en het kale domein sturen we door naar de echte site, zodat er maar één adres bestaat.
export const CANONICAL_HOST='www.vanommenschilderwerken.nl';
const FORWARD=new Set(['van-ommen-schilderwerken.pages.dev','vanommenschilderwerken.nl']);

/** Geeft de doel-URL terug als dit adres moet worden doorgestuurd, anders null. */
export function canonicalRedirect(url){
 const u=new URL(url);
 if(!FORWARD.has(u.hostname))return null;
 u.protocol='https:';u.hostname=CANONICAL_HOST;u.port='';
 return u.href;
}
