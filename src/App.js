import React,{useContext} from "react";
import Toggle from "./Component/toggle";
import { ThemeProvider,themeContext } from "./context/ThemeContext";
import "./App.css";

function App(){
  const {theme}=useContext(themeContext)
  return(
    <div className="App"
    style={{
        backgroundColor: theme === "light" ? "#ffffff" : "#121212",
        color: theme === "light" ? "#000000" : "#ffffff",
        minHeight: "100vh",
        padding: "20px"
      }}>
      <Toggle/>

    </div>
  )
}

export default App;
