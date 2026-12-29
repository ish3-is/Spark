import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'
import {readFile} from 'node:fs/promises'
export default defineConfig({base:'/Spark/',plugins:[react(),{name:'local-reported-workspace',configureServer(server){server.middlewares.use(async(req,res,next)=>{if(req.url==='/Spark/private-reported.json'||req.url==='/private-reported.json'){try{const body=await readFile('private/reported-workspace.json','utf8');res.setHeader('Content-Type','application/json');res.end(body)}catch{res.statusCode=404;res.end()}return}next()})}}]})
