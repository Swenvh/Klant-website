// Stuurt van-ommen-schilderwerken.pages.dev en het kale domein met een 301 door naar www.vanommenschilderwerken.nl.
import {canonicalRedirect} from './_lib/host.js';

export async function onRequest({request,next}){
 const target=canonicalRedirect(request.url);
 return target?Response.redirect(target,301):next();
}
