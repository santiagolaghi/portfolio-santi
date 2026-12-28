import {defineConfig} from 'vite';
import react from '@vitejs/plugin-react';
import {fileURLToPath,URL} from 'node:url';
import {publishedPortfolio} from './api/portfolio';

export default defineConfig({
  plugins:[react(),{
    name:'portfolio-public-api',
    configureServer(server){
      server.middlewares.use('/api/portfolio',async(req,res)=>{
        const result=await publishedPortfolio(new Request('https://portfolio.local/api/portfolio',{method:req.method}));
        res.statusCode=result.status;
        result.headers.forEach((value,key)=>res.setHeader(key,value));
        res.end(await result.text());
      });
    },
  }],
  server:{proxy:Object.fromEntries(['/assets','/media','/fonts'].map(path=>[path,{target:'https://santi-apps-portfolio.laghisantiagonicolas.chatgpt.site',changeOrigin:true}]))},
  build:{assetsDir:'static'},
  resolve:{alias:{'@':fileURLToPath(new URL('.',import.meta.url))}},
});
