import React,{useContext} from "react";
import { themeContext,ToggleTheme } from "../context/ThemeContext";
const Toggle=()=>{
    const {theme,ToggleTheme}=useContext(themeContext);
    return(
        <div>
            <button onClick={ToggleTheme} className="toggle-button">
      Switch to {theme === "light" ? "Dark" : "Light"} Mode
    </button>
        </div>

    )
}
export default Toggle;