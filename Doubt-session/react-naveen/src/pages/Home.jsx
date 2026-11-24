import { Link } from "react-router";
import Hero from "../components/layouts/Hero";

export default function Home() {
  // js
  const title = "Welcomet to React JS";

  return (
    <div>
      <h1>Welcome to Home Page</h1>
      <Link to="/product">Go to about page</Link>
      <Hero content={title}/>
    </div>
  );
}
