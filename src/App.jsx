import { useState, useEffect } from "react"
import { createBrowserRouter, RouterProvider } from "react-router"
import RootLayout from "../Components/RootLayout"
import Countries from "../Components/Countries"
import Country from "../Components/Country"
import CountrieProvider from "../Context/CountriesProvider"

function App() {

    const router = createBrowserRouter([
        {
            path: '/',
            element: <RootLayout/>,
            children:[
                {
                    path: '',
                    element: <Countries/>
                },
                {
                    path: '/country',
                    element: <Country/>
                }
            ]
        }
    ])
  return (
    <div>
        <CountrieProvider>
            <RouterProvider router={router}/>
        </CountrieProvider>
    </div>
  )
}

export default App