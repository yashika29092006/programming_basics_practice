// import React from "react";
// import Books from "./pages/Books";

// export default function App() {
//   return (
//     <div>
//       <Books />
//     </div>
//   );
// }
import React from "react";
import { RouterProvider } from "react-router-dom";
import "./App.css";
import router from "./routes/router";
import ThemeContext from "./context/ThemeContext";
import { BookProvider } from "./context/BookContext";

function App() {
  return (
    <ThemeContext>
      <BookProvider>
        <RouterProvider router={router} />
      </BookProvider>
    </ThemeContext>
  );
}
export default App;