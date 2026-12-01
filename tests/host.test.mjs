import test from 'node:test';
import assert from 'node:assert/strict';
import {canonicalRedirect} from '../functions/_lib/host.js';

test('pages.dev en kaal domein gaan naar www, met pad en query', ()=>{
 assert.equal(canonicalRedirect('https://van-ommen-schilderwerken.pages.dev/offerte/?dienst=Spuitwerk'),'https://www.vanommenschilderwerken.nl/offerte/?dienst=Spuitwerk');
 assert.equal(canonicalRedirect('https://vanommenschilderwerken.nl/schilder-elburg/'),'https://www.vanommenschilderwerken.nl/schilder-elburg/');
});
test('www en previewadressen blijven staan', ()=>{
 assert.equal(canonicalRedirect('https://www.vanommenschilderwerken.nl/'),null);
 assert.equal(canonicalRedirect('https://abc123.van-ommen-schilderwerken.pages.dev/'),null);
 assert.equal(canonicalRedirect('http://localhost:8788/'),null);
});
