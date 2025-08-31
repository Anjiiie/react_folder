import { createContext, useState } from "react"
export const authContext = createContext()
const AuthProvider = ({children}) => {
const [user, setUser] = useState({
    name: "James",
    email: "james@gmail.com",
    age: 50,
    address: "Nigeria"
})
const signup =()=>{
    alert("sign up!")
}
const value = {
    user,
    signup
}
return(
    <authContext.Provider value={value}>{children}</authContext.Provider>
)
}
export default AuthProvider