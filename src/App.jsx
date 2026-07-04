import "./App.css";   
import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import Team from "./components/Team";
import Services from "./components/Services";
import Products from "./components/Products";
import Brands from "./components/Brands";
// import SpinWin from "./components/SpinWin";
function App() {
  return (
    <>
      <Navbar />
      <Hero />
      <Team/>
      <Services />
      <Brands />
      <Products />
      {/* <SpinWin /> */}
    </>
  );
}

export default App;