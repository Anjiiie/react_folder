import Button from "./Button";
import { Link } from "react-router-dom";
import { useContext } from "react";
import { themeContext } from "../Contexts/ThemeContext";

function Header (){
    const {mode, toggleMode} = useContext(themeContext);
    return (
        <header style={{
            display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    padding: ".5rem 1rem",
    borderBottom: "1px solid",
    background: `${mode == "light" ? "white" : "black"}`
        }}>
            <h1 style={{
                color: `${mode == "light" ? "black": "white"}`
            }}>Logo</h1>
            <div style={itemStyle}>
                <button onClick={toggleMode}>{mode == "light" ? "Dark" : "Light"}</button>
                <Link to="/">Home</Link>
                <Link to="products">Products</Link>
                <Link>Signin</Link>
                <Link>Signup</Link>
                <Link>Contact us</Link>
            </div>
            {/* <Button text="Explore"/> */}
        </header>
    )
}

// const headerStyle={
    
// }

const itemStyle = {
    display: "flex",
    gap: "2em"
}

export default Header