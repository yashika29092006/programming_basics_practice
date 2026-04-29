// import React, { useEffect, useState } from 'react';

// function Countries() {
//     const [list,setList] = useState(0)
//     const getCountries = async () => {
//         try {
//             let response = await fetch(
//               "https://restcountries.com/v3.1/all?fields=name,flags`",
//             );
//             if (response.status !== 200) {
//                 console.log("some error happened")
//             }
//             else {
//                 let result = await response.json();
//                 console.log(result);
//                 setList(result);
//             }  
//         }
//         catch (err) {
//             console.log(err)
//         };

//     };
//     useEffect(() => {
//         getCountries();
//     },[])
//     return <div>
//         {list.map((country) => {
//             return <div key={country.name.common}></div>
//         })}
//     </div>
// }
// export default Countries;