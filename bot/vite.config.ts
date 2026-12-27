import tailwindcss from "@tailwindcss/vite"
import react from '@vitejs/plugin-react'
import { defineConfig, loadEnv } from 'vite'
// https://vite.dev/config/



export default defineConfig(({mode})=>{
 
   const env=loadEnv(mode, process.cwd(), "")

   return {

          devtools: {
            // Remove this `apply` property to enable devtools for build as well
            apply: 'serve',
          },
          plugins: [react(), tailwindcss()],
          server:{
            open:true,
            port:3001,
            proxy:{
            
                "/api/chat":{
                target:"https://api.groq.com",
                changeOrigin:true,
                rewrite:()=>"/openai/v1/chat/completions",
                headers:{

                  Authorization:`Bearer ${env.GROQ_API_KEY}`
                }
                }
            }
          }

   }

})
