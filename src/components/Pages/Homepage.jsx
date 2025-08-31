import React, { useContext } from "react"
import Header from "../Header"
import { authContext } from "../../Contexts/AuthContext"
function Homepage() {
    const {user, signup} = useContext
    (authContext)
    console.log(user);
    return(
        <div>
            <h1>
                Home Page
            </h1>
            <div style={homePageStyle}></div>
        </div>
    )
}

const homePageStyle = {
    width: "300px",
    height: "400px",
    border: "thin solid black"
}
export default  Homepage