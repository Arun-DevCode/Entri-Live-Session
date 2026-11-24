import Message from "./Message"

export default function App(){
  let title = "Welcome to Home"
  const name ="varun"

  console.log(title)
  function updateMessage(msg){
    title = msg
    console.log(title)
  }

  return(
<Message message = {title} action={updateMessage}/>    
  )
}