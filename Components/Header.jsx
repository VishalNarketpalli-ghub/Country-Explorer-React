import { CountriesContext } from "../Context/CountriesContext"
import { useContext } from "react"

function Header() {

    const {setSearchTerm} = useContext(CountriesContext)

  return (
    <div className="flex justify-center bg-blue-950">
        <input type="text"
                placeholder="Enter the country name"
                onChange={(e)=> setSearchTerm(e.target.value)}
                className="w-2xl border rounded text-center mt-5 mb-5 p-2 bg-blue-100"/>
    </div>
  )
}

export default Header