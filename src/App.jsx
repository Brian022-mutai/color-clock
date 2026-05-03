import { useEffect, useState } from "react"
import { format } from "date-fns"
import "./App.css"

function App(){ 
  const [currentTime, setcurrentTime] = useState(new Date())

   useEffect (() => {
    const timer = setInterval(() => {
      setCurrentTime(new Date())
    }, 1000) 
    return () =>clearInterval(timer)
   }, []) 
   return ( 
    <div className="container">
      <h1>Dynamic Color Clock</h1>
      <p className="clock"> 
        {format(currentTime, "EEEE, MMMM do yyyy - hh:mm:ss a")}

      </p>

    </div>
   )
}
export default App