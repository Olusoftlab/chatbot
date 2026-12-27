import { useState } from 'react'
import { LuBot, LuSendHorizontal } from "react-icons/lu"
import useChatBot from "../hooks/useChatbot"


type Props = {}

function ChatComponent({}: Props) {

   const [input, setInput]=useState("")
   const {sendMessage, messages}=useChatBot() 

   console.log(messages)


  const handleSend=()=>{
 
      if (input.trim()){

          sendMessage(input)
          setInput("")
      }

  }

  return (
    <div   className="flex flex-col h-[80vh] bg-white">
        
         <h2 className="text-lg font-semibold text-center bg-blue-100 flex items-center text-blue-700 p-4 gap-2">

              React + GroqAI chatbot <LuBot/>          

         </h2>
         
         <div className="flex-1 overflow-y-auto space-y-2 p-2"  >
             {
                
                messages.map((msg, index)=>(

                     <div  key={index}  className=   {`p-2 rounded-lg max-w-xs ${msg.sender === "user"? "bg-blue-500 text-white ml-auto": "bg-gray-300 text-gray-800"   }`} >
                           
                         {msg.text}   
                            
                     </div>

                )) 

             }

         </div>

         <div className="flex items-center gap-2 bg-gray-50 p-4">
              
              <input
                  
                   type="text"
                   value={input}
                   placeholder="Enter prompt"
                   onChange={(e)=>setInput(e.target.value) }
                   className="flex-1 focus:outline-none border p-2 rounded-lg"
              />
              <button  onClick={handleSend}  >
                 <LuSendHorizontal  className="cursor-pointer"  size={20} />
              </button>
         </div>
    </div>
  )
}

export default ChatComponent