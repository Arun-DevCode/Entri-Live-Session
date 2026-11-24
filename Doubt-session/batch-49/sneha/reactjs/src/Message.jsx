export default function Message({message,action}){
  
  action("Hi everyone")
  return(
    <h1>{
       message
      }</h1>
  )
}