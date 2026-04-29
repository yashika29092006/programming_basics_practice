// import "./App.css";
import ProductCard from "./components/ProductCard";

import one from "./assets/1.png";
import two from "./assets/2.png";
import three from "./assets/3.png";

// function App() {
//   const products = [
//     {
//       id: 1,
//       image: One,
//       title: "Snickers Off-White",
//       plus: "+",
//       date: "2024",
//       brand: "NIKE",
//       price: "$38.00",
//     },
//     {
//       id: 2,
//       image: Two,
//       title: "Snickers Off-White",
//       plus: "+",
//       date: "2024",
//       brand: "NIKE",
//       price: "$38.00",
//     },
//     {
//       id: 3,
//       image: Three,
//       title: "Snickers Off-White",
//       plus: "+",
//       date: "2024",
//       brand: "NIKE",
//       price: "$38.00",
//     },
//   ];

//   return (
//     <div className="main">
//       <div className="section">
//         {products.map((images) => (
//           <ProductCard key={images.id} {...images} />
//         ))}
//       </div>
//     </div>
//   );
// }

function App(){
  const products = [
    {id:1,image:one},
    {id:2,image:two},
    {id:3,image:three}
  ];
  return(
    <div className="products">
      {products.map((prod)=>(
        <ProductCard key={prod.id} image={prod.image} />
))}
    </div>
  )
  // return <ProductCard/>
}
export default App;
