import axios from "axios";
import React from "react";

interface Message {
    
     text:string,
     sender: "user" | "bot"

}

const useChatBot=()=>{

   const [messages, setMessages]=React.useState<Message[]>([])

   const sendMessage=async(message:string)=>{

       const newMessages:Message[]=[...messages, {text:message, sender:"user"}]
    
       setMessages(newMessages)

       try {
        
           const res=await axios.post("https://api.groq.com/openai/v1/chat/completions",{

               model:"openai/gpt-oss-20b",
               messages:[{role:"user", content:message}]

           },

           {

              headers:{

                  Authorization:`Bearer ${import.meta.env.VITE_GROQ_API_KEY}`,
                  "Content-Type":"application/json"
              }
           }
           
        )

         const botMessage=res.data.choices[0].message.content
         
         setMessages([...newMessages, {text:botMessage, sender:"bot"}])


       } catch (error) {
        
           console.error("error getting messages from bot", error instanceof Error ? error.message : error);
       }

   }

    return {sendMessage, messages}

}

export default useChatBot;