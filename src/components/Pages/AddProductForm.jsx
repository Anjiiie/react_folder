import React, { useState } from "react";
import {useForm} from "react-hook-form"
import * as yup from "yup"
import { yupResolver } from "@hookform/resolvers/yup";
import {toast} from "sooner"


const productSchema = yup.object({
    name: yup.string().required("Product name is required"),
    price: yup.string().required("Price is required")
})


const AddProductForm = () =>{
    const {handleSubmit, register, formState:{errors}} = useForm({
        resolver: yupResolver(productSchema),
        defaultValues: {
            name: "",
            price: "",
            category: ""
        }
    })
    const [submitting, setSubmitting] = useState(false)
    const onSubmit = async(data) =>{
        toast.error("Product added successfully")
        console.log(data);   
    }
    return(
        <div className="signup-container">
             <h1>Add New Product</h1>
            <form onSubmit={handleSubmit(onSubmit)}>
                <div>
                    <label htmlFor="name">Product Name</label>
                    <input type="text" placeholder="Nike shoe" id="name" {...register("name")}  />
                </div>
                 <div>
                    <label htmlFor="price">Price</label>
                    <input type="text" placeholder="5,000" id="price" {...register("price")} />
                </div>
                <button disabled={submitting}>{submitting ? "Authenticating..." : "Create Account"}</button>
            </form>
        </div>
    )
}

export default AddProductForm