import axiosService from "./AxiosService";

//Save Product Details: when user click add product btn it store into json-server product resource
export const product_Save=async (Product_Data)=>{
    return await axiosService("POST",'/products',Product_Data)
}

//View Product Details: when user click add product btn it view in product page
export const product_View=async ()=>{
    return await axiosService("GET",'/products',{})
}

//View Orders: when user open the Orders page Manually Ordered items shown in display
export const order_View=async ()=>{
    return await axiosService("GET",'/orders',{})
}

//edit Products: when user edit the item 
export const edit_item=async (id,editInp)=>{
    return await axiosService("PUT",`/products/${id}`,editInp)
}

//Delete Product: when user Delete the item 
export const delete_item=async (id)=>{
    return await axiosService("DELETE",`/products/${id}`,{})
}

