import { createContext,useState } from "react";


export const themeContext=createContext(null);

export const ThemeProvider=(props)=>{

    const [theme,setTheme]=useState("light");

    const ToggleTheme=()=>{
        setTheme(prev=>(prev==="light"?"dark":"light"));

    }
    return(
    <themeContext.Provider value={{theme,ToggleTheme}}>
        {props.children}
    </themeContext.Provider>
    )

}