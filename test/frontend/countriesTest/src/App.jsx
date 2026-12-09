function App(){

    const [countries, setCountries] = useState([]);
    

    useEffect(() => {
        const fetchCountries = async () => {
            try {
                const response = await fetch("http://localhost:3000/countries");
            
                if(!response){
                    throw new Error("failed to fetch")
                }

                const data = await response.json();
                console.log("data: ", data)
                setCountries(data);
            } catch(error){
                setError(error.message)
            }
        }
        // console.log("countries data: ", fetchCountries)
        fetchCountries();
    }, [])


}