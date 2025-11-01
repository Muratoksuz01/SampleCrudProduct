const BASE_URL="https://68ecb2e6eff9ad3b1402e5b6.mockapi.io/api/"
export const  API_PATH={
    getProduct:BASE_URL+"Product",
    updateProduct:(id:string)=>  BASE_URL+"Product/"+id,
    deleteProduct:(id:string)=>BASE_URL+"Product/"+id,
    FetchProductById:(id:string)=>BASE_URL+"Product/"+id,

    getCategory:BASE_URL+"Category",
    updateCategory:(id:string)=>  BASE_URL+"Category/"+id,
    deleteCategory:(id:string)=>BASE_URL+"Category/"+id,
}
