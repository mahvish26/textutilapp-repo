import "./App.css";
import Navbar from "./components/Navbar";
import UtilityBox from "./components/UtilityBox";
import About from "./components/About";
import React, { useState } from "react";

function App(props) {
  const [mode, setMode] = useState("dark");

  const [toggleText, setToggleText] = useState("Enable Light Mode");

  const toggleMode = () => {
    if (mode === "dark") {
      setMode("light");
      setToggleText("Enable Dark Mode");
    } else {
      setMode("dark");
      setToggleText("Enable Light Mode");
    }
  };
  return (
    <>
      <Navbar
        title="TextUtils"
        aboutText="About Us"
        mode={mode}
        toggleMode={toggleMode}
        toggleText={toggleText}
      />
      
      {/* <div
        className={`container-fluid my-3 text-${props.mode === "light" ? "black" : "white"} bg-${props.mode === "light" ? "dark" : "light"}`}
      > */}
      <div
        className={`container-fluid py-3 text-${mode === 'light' ? 'white' : 'black'} bg-${mode === 'light' ? 'dark' : 'light'} my-4`}
      >
        <div className="container my-3">
          <UtilityBox heading="Enter Text here to analyze" />
        </div>
        <hr />
        <div className="container my-3">
          <About className="mt-3" heading="About Section" />
        </div>
      </div>
    </>
  );
}

export default App;
