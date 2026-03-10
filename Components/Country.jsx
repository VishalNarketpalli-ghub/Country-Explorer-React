import { useLocation } from "react-router"

function Country() {
    const location = useLocation()
    const country = location.state
    // console.log(country)

  return (
    <div className="flex flex-wrap justify-around items-start m-20 h-screen">
        <img src={country.flags.png} alt="Flag"/>
        <div className="flex flex-col justify-around ">
            <h3 className="font-mono text-3xl m-2 text-center">{country.name.common}</h3>
            <div className="flex m-2 text-2xl">
                <p className="font-bold">Official name : </p> <p>{country.name.official}</p>
            </div>
            <div className="flex m-2 text-2xl">
                <p className="font-bold">Capital : </p> <p> {country.capital?.[0] || "None"}</p>
            </div>
            {/* iterating in currencies of every country */} 
            {country.currencies && Object.entries(country.currencies).map(([code, currency]) => (
                <p key={code} className="mb-3">
                    Corrency : {code}: {currency.name} ({currency.symbol})
                </p>
            ))}
        </div>
    </div>
  )
}

export default Country