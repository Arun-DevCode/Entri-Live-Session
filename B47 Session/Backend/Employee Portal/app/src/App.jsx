import SignInForm from "./components/SignInform"
import SignUpForm from "./components/SignUpForm"

function App(){
  const isUserLoggedIn = true;
  return (
    <div>
      {/* Write a code to filter user category */}
      { !isUserLoggedIn ? <SignInForm/> : <SignUpForm/>}
      </div>
  )
}
export default App