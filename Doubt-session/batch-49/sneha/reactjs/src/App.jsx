// import Message from "./Message"

// export default function App(){
//   let title = "Welcome to Home"
//   const name ="varun"

//   console.log(title)
//   function updateMessage(msg){
//     title = msg
//     console.log(title)
//   }

//   return(
// <Message message = {title} action={updateMessage}/>
//   )
// }

import { useState } from "react";

export default function App() {
  let [state, setState] = useState({ name: "", email: " ", password: "" });

  function handleState(event) {
    // setState(val); // directly
    const name = event.target.name;
    const val = event.target.value;
    // console.log(name);
    // console.log({ ...state, [name]: val });

    // Dynamically
    setState((prev) => ({ ...prev, [name]: val })); // directly
  }

  console.log("Initial Val : ", state);
  return (
    <>
      <div>
        <input
          type="text"
          placeholder="enter your name"
          name="name"
          onChange={(e) => handleState(e)}
        />
        <input
          type="text"
          placeholder="enter your email"
          name="email"
          onChange={(e) => handleState(e)}
        />
        <input
          type="text"
          name="password"
          placeholder="enter your password"
          onChange={(e) => handleState(e)}
        />
      </div>

      {/* Display User details  */}
      <div>
        <h4 style={{ backgroundColor: "red" }}>User Details : </h4>
        {state.name && <p> Name : {state.name}</p>}
        {state.email && <p> Email : {state.email}</p>}
        {state.password && <p> Password : {state.password}</p>}
      </div>
    </>
  );
}
