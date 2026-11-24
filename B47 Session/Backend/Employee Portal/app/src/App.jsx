import SignInForm from "./components/SignInform"
import SignUpForm from "./components/SignUpForm"

function App(){
  const isUserLoggedIn = true;
  return (
    <div>
      { !isUserLoggedIn ? <SignInForm/> : <SignUpForm/>}
      </div>
  )
}
export default App