    import React, { useContext, useEffect, useState } from 'react'
    import { useParams } from 'react-router-dom'
    import { productContext } from '../Contexts/ProductContext'
    const SIngleProduct = () => {
        const { id } = useParams()
        // const [product, setProduct] = useState()
        const{singleProduct, isLoading, fetchSingleProduct} = useContext(productContext)
        useEffect(() => {
            fetchSingleProduct(id)
        }, [id])

        // const getSingleProduct = async () => {
        //     try {
        //         const res = await fetch(`https://fakestoreapi.com/products/${id}`)
        //         const data = await res.json()
        //         setProduct(data)
        //     } catch (error) {

        //     }
        // }

        return (
            <div>
                <h2>Single Product</h2>
            <div>
                <img src={singleProduct?.image} alt="" width={300} />
                <h1>{singleProduct?.title}</h1>

            </div>
            </div>
        )
    }

    export default SIngleProduct