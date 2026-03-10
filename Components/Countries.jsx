import { useContext } from "react"
import { CountriesContext } from "../Context/CountriesContext"
import { NavLink } from "react-router"

function Countries() {
    const { filteredCountries, loading, error } = useContext(CountriesContext)
    // console.log(fetchedCountries)
    // console.log(typeof(fetchedCountries))  //object
    // console.log(typeof(loading))  //bool
    // console.log(typeof(error)) //object

    if (loading) {
        return <p className="text-center mt-10 text-blue-500">Loading countries...</p>
    }

    if (error) {
        return <p className="text-center mt-10 text-red-500">Failed to load countries</p>
    }

  return (
    <div className="bg-gray-200">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4">
            {
                // iterating in fetched Countries
                filteredCountries.map((e,index)=>(
                    <NavLink to="/country" key={e.name.common} state={e}>
                        <div className="flex flex-col justify-center items-center text-center m-2 p-2 hover:shadow-lg transition cursor-pointer">
                            <img src={e.flags.png} alt={e.name.common || "Country flag" } 
                                className="w-[60%] border"/>
                            <p className="font-bold">{e.name.common}</p>
                            <p>{e.capital?.[0]}</p>
                            {/* iterating in currencies of every country */}
                            {e.currencies && Object.entries(e.currencies).map(([code, currency]) => (
                                <p key={code} className="mb-3">
                                    {code}: {currency.name} ({currency.symbol})
                                </p>
                                ))}
                        </div>
                    </NavLink>

                ))
            }
        </div>
    </div>
  )
}

export default Countries