import { useEffect, useRef, useState } from "react"
import { useForm, Controller } from "react-hook-form"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Select, SelectTrigger, SelectValue, SelectContent, SelectItem, SelectSeparator } from "@/components/ui/select"
import { useCategories } from "@/hooks/useCategories"
import { useNavigate } from "react-router-dom";
import { createProductFormShema } from "@/models/Product";
import { Form, FormMessage } from "@/components/ui/form";
import { zodResolver } from "@hookform/resolvers/zod";

import { Field } from "@/components/ui/field";
import { postProduct, uploadImage } from "@/reguests/axiosInstance";


export default function CreateProductPage() {
  const navigate = useNavigate();
  const [loading, setLoading] = useState(false);
  const imageRef = useRef<HTMLInputElement>(null);



  const [SelectedImage, setSelectedImage] = useState<string>();
  const { categories, fetchCategories } = useCategories();

  useEffect(() => {
    fetchCategories()
  }, [])
  const form = useForm<CreateProductZod>({
    resolver: zodResolver(createProductFormShema),
    defaultValues: {
      productName: "",
      productPrice: 0,
      productBarcode: 0,
      productCategory: "",
      productImg: undefined,

    },
  })





  const onSubmit = async () => {
    try {
      const data=form.getValues()
      setLoading(true);

      let imageUrl = "";
      console.log(data)
      if (data.productImg) {
        imageUrl = await uploadImage(data.productImg);
        console.log("Cloudinary URL:", imageUrl);
        if (imageUrl == "") {
          alert("rsim yuklenirken hata olustu urun eklenemedi")
          return
        }
      } else {
        alert("data prog image null yada baska bri sey geldi upload calişmadı ")
        return
      }

      const productPayload = {
        ProductName: data.productName,
        ProductPrice: Number(data.productPrice),
        ProductBarcode: data.productBarcode,
        CategoryId: Number(data.productCategory),
        ProductImg: imageUrl,
      };
      let status = await postProduct(productPayload)
      if (status) {
        alert("Product created successfully!");
        setLoading(false);
        imageRef.current!.value = "";

        form.reset()
        // setImageRef(undefined)
        // if (ImageRef.current) ImageRef.current.value = ""; // input’u sıfırlar

        setSelectedImage("")
      }

    } catch (error: any) {
      console.error("Product creation failed:", error.response?.data || error.message);
      alert(error.message || "Something went wrong");
    }
  };


  return (
    <div className="max-w-2xl mx-auto p-8 bg-white rounded-lg shadow-lg">
      <div className="flex items-center justify-between mb-6">
        <h1 className="text-3xl font-bold text-black">Add New Product</h1>

        <Button
          type="button"
          onClick={() => navigate(-1)} // bir önceki sayfaya döner
          className="text-sm bg-gray-200 cursor-pointer text-gray-800 px-4 py-2 rounded-md hover:bg-gray-300 transition"
        >
          ← Back
        </Button>
      </div>
      {SelectedImage && <img src={SelectedImage} alt="Preview" />}

      <Form {...form}>
        <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-8">
        

          <Controller
            name="productCategory"
            control={form.control}
            render={({ field, fieldState }) => (
              <Field
                orientation="responsive"
                data-invalid={fieldState.invalid}
              >

                <Select
                  name={field.name}
                  value={field.value}
                  onValueChange={field.onChange}
                >
                  <SelectTrigger
                    id="form-rhf-select-language"
                    aria-invalid={fieldState.invalid}
                    className="min-w-[120px]"
                  >
                    <SelectValue placeholder="Select" />
                  </SelectTrigger>
                  <SelectContent position="item-aligned">
                    <SelectItem value="auto">Auto</SelectItem>
                    <SelectSeparator />
                    {categories.map((category) => (
                      <SelectItem key={category.id} value={category.id}>
                        {category.name}
                      </SelectItem>
                    ))}
                  </SelectContent>

                </Select>
                <FormMessage />
              </Field>
            )}
          />

          <Controller
            name="productImg"
            control={form.control}
            render={({ field: { name, onBlur, onChange } }) => {
              return (
                <Input
                  type="file"
                  ref={imageRef}
                  accept="image/*"
                  name={name}
                  onBlur={onBlur}
                  onChange={(e) => {
                    const file = e.target.files?.[0];
                    onChange(file);
                    setSelectedImage(file ? URL.createObjectURL(file) : undefined);
                  }}
                />
              );
            }}
          />




          <Button type="submit">  {loading ? "yukleniyor" : "Submit"}</Button>
        </form>
      </Form>



    </div>
  );
}



