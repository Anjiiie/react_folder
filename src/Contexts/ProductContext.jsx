import { createContext, useState } from "react";
export const productContext = createContext()
const productProvider = ({children}) => {
    const [products, setProducts] = useState([])
    const [isLoading, setIsLoading] = useState(false)
    const [singleProduct, setSingleProduct] = useState(null)
    const fakeStoreUrl = import.meta.env.VITE_FAKESTOREAPI_BASE_URL

    const fetchProducts = async () =>{
        setIsLoading(true)
        try {
            const res = await fetch(`${fakeStoreUrl}/products`)
            const data = await res.json()
            setProducts(data)
        } catch (error) {
            console.log(error);
        } finally{
            setIsLoading(false)
        }
    }
    
    const fetchSingleProduct = async(id)=>{
        setIsLoading(true)
        try{
            const res = await fetch(`${fakeStoreUrl}/products/${id}`)
            const data = await res.json()
            setSingleProduct(data)
        } catch(error){
            console.log(error);
        } finally{
            setIsLoading(false)
        }
    }

    const value = {
        products,
        isLoading,
        singleProduct,
        fetchProducts,
        fetchSingleProduct
    }
    return(
        <productContext.Provider value={value}>{children}</productContext.Provider>
    )
}
export default productProvider