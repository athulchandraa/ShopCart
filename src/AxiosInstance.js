import axios from "axios";

const axiosInstance=axios.create({
    baseURL:"https://shopcart-server-2.onrender.com",
    timeout:5000
})
export default axiosInstance