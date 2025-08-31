import { useEffect, useState } from "react"
import { useNavigate } from "react-router-dom"
const Dashboard = ()=> {
    const [profile, setProfile] = useState()
    const navigate = useNavigate()
    useEffect(()=>{
        const token = localStorage.getItem("token")
        if(!token){
          navigate("/signin")
            return;
        }

        const fetchProfile = async ()=>{
            try {
                const res = await fetch("http://localhost:5000/users",{
                    method: "GET",
                    headers: {
                        "Authorization": `Bearer ${token}`,
                    }
                });
                if (error) {
                 localStorage.removeItem("token");
          navigate("/");     
            } else {
          const data = await res.json();
          setProfile(data);
        }
      } catch (error) {
                console.error("Error fetching profile:", error); 
            }
        }
        fetchProfile()
    }, [navigate])
    return(
        <div>
            <h1>
                Dashboard
            </h1>
                  {profile ? (
        <div>
          <h2>Welcome, {profile.name} </h2>
          <p>Email: {profile.email}</p>
        </div>
      ) : (
        <p></p>
      )}
        </div>
    )
}
export default Dashboard