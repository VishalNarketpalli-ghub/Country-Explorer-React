import { useState, useEffect } from "react";
import { CountriesContext } from "./CountriesContext";

function CountrieProvider({children}){
    // to know what user typed
    const [searchTerm, setSearchTerm] = useState("")
    // to store the api data
    const [fetchedCountries, setFetchedCountries] = useState([])
    // to know what user sees
    const [filteredCountries, setFilteredCountries] = useState([])
    // to show loading state
    const [loading, setLoading] = useState(false)
    // to store and handle errors
    const [error, setError] = useState(null)

    useEffect(()=>{
        try {
            setLoading(true)
            async function fetchCountries(){
                const res = await fetch('https://restcountries.com/v3.1/all?fields=name,capital,currencies,flags')
                if(!res.ok){
                    console.log("Fetching data failed")
                    setError(res)
                }
                const countries = await res.json()
                // console.log(countries)
                setFetchedCountries(countries)
                setFilteredCountries(countries)
            }
            fetchCountries()
        } catch (error) {
            console.log("Error fetching data", error)
        }finally{
            setLoading(false)
        }
    },[])

    useEffect(()=>{
        // check each term name
        // compare it with countries
        // return matching countries

        const filtered = fetchedCountries.filter((country)=>
            country.name.common.toLowerCase().includes(searchTerm.toLocaleLowerCase())
        )
        setFilteredCountries(filtered)

    }, [searchTerm, fetchedCountries])

    if(loading){
        return <p className="font-sans text-center text-red-600">Loading...</p>
    }
    if(error){
        console.log(error)
    }


    return(
            <CountriesContext.Provider value={{fetchedCountries, filteredCountries, searchTerm , setSearchTerm, loading, error}} >
                {children}
            </CountriesContext.Provider>
    )
}

export default CountrieProvider;