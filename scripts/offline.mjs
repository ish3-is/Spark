import {readdir,writeFile} from 'node:fs/promises'
const files=await readdir('dist',{recursive:true})
const assets=files.filter(f=>/\.(js|css|html|woff2|png|svg|ps1)$/.test(f)).map(f=>'/Spark/'+f.replaceAll('\\','/'))
const version='readiness-'+Date.now()
await writeFile('dist/sw.js',`const CACHE=${JSON.stringify(version)},ASSETS=${JSON.stringify(assets)};
self.addEventListener('install',event=>event.waitUntil(caches.open(CACHE).then(cache=>cache.addAll(ASSETS))));
self.addEventListener('activate',event=>event.waitUntil(caches.keys().then(keys=>Promise.all(keys.filter(key=>key.startsWith('readiness-')&&key!==CACHE).map(key=>caches.delete(key))))));
self.addEventListener('fetch',event=>{if(event.request.method!=='GET'||new URL(event.request.url).origin!==self.location.origin)return;event.respondWith(fetch(event.request).catch(()=>caches.match(event.request).then(cached=>cached||(event.request.mode==='navigate'?caches.match('/Spark/index.html'):Response.error()))));});`)
console.log('Offline cache: '+assets.length+' assets. Updates activate after old tabs close.')
