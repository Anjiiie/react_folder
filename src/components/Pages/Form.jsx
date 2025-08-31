import {useState} from "react"
import { useNavigate } from "react-router-dom"
const Form = ()=>{
    const [formData, setFormData] = useState({
        email: "",
        password: "",
        name: "",
    })
    const [submitting, setSubmitting] = useState(false)
    const navigate = useNavigate()
    console.log(formData);

    const handleInput = (e) =>{
        const {name, value} = e.target
        setFormData((prev) => ({
            ...prev, [name]: value
        }))
        console.log(formData);
        
    }
    
    const handleSubmit = async (e) => {
       e.preventDefault()
       setSubmitting(true)
       try {
        const res = await fetch("http://localhost:5000/users",{
            method: "POST",
            body: JSON.stringify(formData),
            headers: {
                "Content-Type": "application/json"
            }
        })
        const data = await res.json()
        if (data.status === "success") {
            alert("Welcome onboard! Redirecting...")
            navigate("/signin")
        }
        console.log(data);
        
       } catch (error) {
        console.log(error);
        
       } finally{
        setSubmitting(false)
       }
    }
    return(
        <div className="signup-container">
            <h2>Sign up</h2>
            <form onSubmit={handleSubmit}>
                <div>
                    <label htmlFor="email">Email</label>
                    <input type="email" placeholder="john@email.com" id="email" onChange={handleInput} name="email" />
                </div>
                 <div>
                    <label htmlFor="fullName">FullName</label>
                    <input type="text" placeholder="Elon Musk" id="fullName" name="name" onChange={handleInput} />
                </div>
                <div>
                    <label htmlFor="password">Password</label>
                    <input type="password" placeholder="******" id="password" name="password" onChange={handleInput} />
                </div>
                <button disabled={submitting}>{submitting ? "Authenticating..." : "Create Account"}</button>
            </form>
        </div>
    )
}
export default Form