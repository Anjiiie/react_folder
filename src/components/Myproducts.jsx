import {useState, useEffect, useContext  } from "react";
import { productContext } from "../Contexts/ProductContext";




const MyProducts = ()=>{
    // const [isLoggedIn, setIsLoggedIn] = useState(false)
    // const [userToken, setUserToken] = useState("")
    // const [products,setProducts] = useState([])
    // const [loading, setLoading] = useState(false)


const {fetchProducts, isLoading, products} = useContext
(productContext)

       useEffect(()=>{
    fetchProducts()
}, [])
console.log(products);
console.log(isLoading);

return (
    <div>
        <h2>My Products</h2>
      <div>
        {
            isLoading? (
                <h1>Loading...</h1>
            ): (  
            <>
            {
               products?.length == 0 ? (
                 <h1>No Result</h1>
                ) : (
                    <>
                    {
             products?.map((product, index)=>(
                <a href={`/products/${product.id}`} key={index}>
                    <img src={product.image} alt="" />
                    <h2>{product.title}</h2>
                    <p>{product.category}</p>
                    <p>{product.price}</p>
                </a>
            ))
            }
            </>
        )
        }
         </>
         )
        }
      </div>
    </div>
)
}

export default MyProducts

   







