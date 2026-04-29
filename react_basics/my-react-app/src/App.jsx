import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import Wordcounter from './components/wordcounter'  
import Greetings from './components/Greetings'
import Count from './components/Count'
import Textchange from './components/Textchange'
import List from './components/List'
import Color from './components/Color'
import ProductCard from './components/ProductCard'
import Calculator from './components/calculator'
import StopWatch from './components/StopWatch'
// function App() {
//   return(
//     <div>
//       <h1>Hello World!!</h1>
//       <p>Welcome to my universe</p>
//     </div>
//   );
// }

// function App(){
//     // return <Wordcounter />
//     return (
//         <div>
//             <Greetings name = "Yashika" age= {19}/>
//             <Greetings name = "Rehana" age= {19}/>
//         </div>
//     )
// }

// function App(){
//     return(
//         <Count/>
//     )
// }

// function App(){
//     return <Textchange/>
// }

function App(){
    // return <Wordcounter/>
    return <StopWatch/>
}

// function App(){
//     // return <List/>
//     // return <Color/>
//     return <Textchange/>
    
// }

// export default App;

// function App() {
//   return (
//     <ProductCard/>
//     // <Calculator/>
//   )
// }

export default App;
