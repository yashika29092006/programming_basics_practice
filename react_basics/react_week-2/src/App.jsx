import { useState } from 'react'
// import reactLogo from './assets/react.svg'
// import viteLogo from '/vite.svg'
import "bootstrap/dist/css/bootstrap.min.css";
import './App.css'
import Effect from './components/Effect'
import UserContext from './components/UserContext';
import Profile from './components/profile';
import FocusInput from './components/FocusInput';
import AutoFocus from './components/AutoFocus';
import ProductCard from './components/ProductCard';

function App() {
  return <Effect/>
}

//  useContext
// function App(){
//   return(
//     <UserContext.Provider value="Yashika">
//       <Profile />
//     </UserContext.Provider>
//   )
// }
// export default App;
// function App() {
//   const [name, setName] = useState("Yashika");

//   return (
//     <UserContext.Provider value={name}>
//       <Profile />
//       <button onClick={() => setName("good Girl")}>
//         Change Name
//       </button>
//     </UserContext.Provider>
//   );
// }

// useRef
// function App(){
//   return <FocusInput/>
//   return <AutoFocus/>
// }
// function App() {
//   return (
//     <div className="container">
//       <h2 className="text-center my-4">Products</h2>

//       <div className="d-flex justify-content-center flex-wrap">
//         <ProductCard
//           name="Laptop"
//           price="55000"
//           description="High performance laptop for work and study."
//         />

//         <ProductCard
//           name="Smartphone"
//           price="25000"
//           description="Latest smartphone with amazing camera."
//         />

//         <ProductCard
//           name="Headphones"
//           price="3000"
//           description="Noise cancelling wireless headphones."
//         />
//         <ProductCard
//         name="Speaker"
//         price="2499"
//         description="Good product"
//         />
//       </div>
//     </div>
//   );
// }

export default App;