import type { Product } from "@/models/Product";
import axios from "axios";
import { API_PATH } from "./API_PATH";
const axiosInstance = axios.create();
export default axiosInstance;
const UPLOAD_PRESET = import.meta.env.VITE_UPLOAD_PRESET
const CLOUD_NAME = import.meta.env.VITE_CLOUD_NAME

interface PostProductResponse {
    success: boolean;
    data?: Product; // backend'den dönen ürün objesi
}

export async function postProduct(Payload: Product): Promise<PostProductResponse> {
    try {
        const res = await axios.post(
            API_PATH.getProduct,
            Payload,
            {
                headers: { "Content-Type": "application/json" },
            }
        );

        if (res.status !== 201 && res.status !== 200) {
            alert("Bazı şeyler ters gitti: " + res.data.error);
            return { success: false };
        }

        return { success: true, data: res.data };
    } catch (err) {
        console.error(err);
        return { success: false };
    }
}

export async function uploadImage(file: File | undefined,): Promise<string> {
    if (file != undefined) {

        const formData = new FormData();
        formData.append("file", file);
        formData.append("upload_preset", UPLOAD_PRESET);

        try {
            const res = await axios.post(
                `https://api.cloudinary.com/v1_1/${CLOUD_NAME}/image/upload`,
                formData,
                {
                    headers: { "Content-Type": "multipart/form-data" },
                }
            );

            return res.data.secure_url;
        } catch (error: any) {
            console.error("Cloudinary upload failed:", error.response?.data || error.message);
            throw new Error("Image upload failed");
        }
    }
    else return ""
}

export  const fetchProductById=async(id: number) =>{
    const res = await axiosInstance.get<Product>(API_PATH.FetchProductById(String(id)))
    return res.data

}
export async function updateProductById(id: number, form: Product) {
     await axiosInstance.put<Product>(API_PATH.updateProduct(String(id)),
        form)
    

}


