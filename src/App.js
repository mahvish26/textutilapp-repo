import "./App.css";
import Navbar from "./components/Navbar";
import UtilityBox from "./components/UtilityBox";
import About from "./components/About";

function App() {
  return (
    <>
      <Navbar title="TextUtils" aboutText="About Us" />
      <div className="container my-3">
        <UtilityBox heading="Enter Text here to analyze" />
      </div>
      <div className="container my-5">
        <About className="mt-3" heading="About Section" />
      </div>
    </>
  );
}

export default App;
