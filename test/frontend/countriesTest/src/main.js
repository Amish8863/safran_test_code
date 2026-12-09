import React, {useEffect, useState } from 'react';
function App(){

    const [countries, setCountries] = useState([]);
    console.log("counrr: ", countries)

    useEffect(() => {
        // const fetchCountries = async () => {
        //     try {
        //         const response = await fetch("http://localhost:3000/countries");
            
        //         if(!response){
        //             throw new Error("failed to fetch")
        //         }

        //         const data = await response.json();
        //         console.log("data: ", data)
        //         setCountries(data);
        //     } catch(error){
        //         setError(error.message)
        //     }
        // }

        fetch("http://localhost:3000/countries").then((res) => res.json()
      .then((data) =>{
        console.log("countries: ", data);
        setCountries(data)
      }))
        // console.log("countries data: ", fetchCountries)
        fetchCountries();
    }, [])

    return (
      <>
        <p>{countries}</p>
      </>
    )

}

export default App;