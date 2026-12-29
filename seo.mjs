import fs from 'fs'
import {services} from './src/data.js'
const base='https://tennesseetransparent.com'
const pages=[...'services,memberships,areas,gallery,reviews,about,faq,contact'.split(',').map(p=>[p,p[0].toUpperCase()+p.slice(1),'Tennessee Transparent, Nashville window cleaning.']),...services.map(s=>['services/'+s.slug,s.name+' in Nashville, TN',s.text])]
const html=fs.readFileSync('dist/index.html','utf8')
for(const [p,t,d] of pages){fs.mkdirSync('dist/'+p,{recursive:true});fs.writeFileSync(`dist/${p}/index.html`,html.replace(/<title>.*<\/title>/,`<title>${t} | Tennessee Transparent</title><meta name="description" content="${d}"><link rel="canonical" href="${base}/${p}/">`))}
fs.writeFileSync('dist/sitemap.xml','<?xml version="1.0"?><urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">'+['',...pages.map(p=>p[0]+'/')].map(p=>`<url><loc>${base}/${p}</loc></url>`).join('')+'</urlset>')
