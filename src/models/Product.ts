import z from "zod"


const productShema=z.object({
  id: z.number().optional(),
  ProductName: z.string(),
  ProductImg: z.string(),
  ProductPrice: z.number(),
  CategoryId: z.number(),
  ProductBarcode: z.number()
})

export const createProductFormShema=z.object({
  productName: z.string().min(3,"minumum 3 karakter"),

  productPrice: z.number()
  .min(1, 'fiyat boş olamaz')
  //.regex(/^([^0-9$%]*)$/)
    
    .refine(val=>0<val,
    {message:"lütfen pozitif sayı girin"}),

  productBarcode: z.number()
    .min(1, ' barkod boş olamaz')
    .refine(val=>0<val,
    {message:"lütfen pozitif sayı girin"})
    ,

  productImg:z.file("lutfen resim seciniz ") ,
   
  productCategory: z.number()
    

})

export const editProductFormShema=z.object({
  productName: z.string().min(3,"min 3 karakter"),

  productPrice: z.number()
  .min(1, 'fiyat boş olamaz')
  //.regex(/^([^0-9$%]*)$/)
    .refine(val=>0<Number(val),
    {message:"lütfen pozitif sayı girin"}),

  productBarcode: z.number()
    .min(1, 'barkod boş olamaz')
    .refine(val=>0<Number(val),
    {message:"lütfen pozitif sayı girin"}),

  productImg:z.file().optional(),
   
  productCategory: z.number()
    
})

export type Product= z.infer<typeof productShema>



/*
  {
    "createdAt": "2025-10-21T00:00:00.000Z",
    "ProductName": "Pierced Owl Rose Gold Plated Stainless Steel Double",
    "ProductImg": "https://fakestoreapi.com/img/51UDEzMJVpL._AC_UL640_QL65_ML3_t.png",
    "ProductBarcode": 8,
    "ProductPrice": 10.99,
    "CategoryId": 2,
    "id": "8"
  },
*/


  /**
   * coerce olunca dewfault deger tanımlamıyorsun 
   */