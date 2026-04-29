import React, { createContext, useState } from "react";

const ThemeContent = createContext();

function ThemeContext({children}) {
    const [theme, setTheme] = useState(false);
    return <ThemeContent.Provider value={{ theme, setTheme }}>{ children}</ThemeContent.Provider>
}

export { ThemeContent };
export default ThemeContext;