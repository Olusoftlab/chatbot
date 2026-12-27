
import ChatComponent from "./components/ChatComponent"


const App= () => {
  return (
    <div  className="max-w-lg mt-20 mx-auto rounded-lg shadow-md overflow-hidden bg-white" >
         <h1  className="text-3xl font-semibold text-center mb-4"  >Chat Bot Interactions</h1>
         <div className="w-full max-w-lg shadow-lg overflow-hidden rounded-lg">

              <ChatComponent/>              
               
         </div>
    </div>
  )
}

export default App
