import { Sheet, SheetClose, SheetContent, SheetFooter, SheetHeader, SheetTitle, } from "@/components/ui/sheet"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Form } from "@/components/ui/form"
import { Field } from "@/components/ui/field"
import { Input } from "@/components/ui/input"
import { Button } from "@/components/ui/button"
import { toast } from "sonner"
import { useEffect, useRef, useState } from "react"
import { fetchProductById, updateProductById, uploadImage } from "@/reguests/axiosInstance"
import { Controller, useForm } from "react-hook-form"
import { zodResolver } from "@hookform/resolvers/zod"
import { useCategories } from "@/hooks/useCategories"
import { editProductFormShema, type Product } from "@/models/Product"
import { myRegexs } from "@/helper/MyRegexs"
import CustomFormField from "@/components/CustomFormField"
import TextInput from "@/components/TextInput"
import NumberInput from "@/components/NumberInput"
import { useProducts } from "@/hooks/useProducts"
import { toastDestructiveStyle, toastSuccessStyle } from "@/helper/ToastStyles"
import type z from "zod"
interface IProps {
    id: number;
    setOpenUpdateSheet: any
    setProductId: any
    openUpdateSheet: any
    setRefreshTrigger: any

}
const UpdateSheetComponent = ({ id, setOpenUpdateSheet, openUpdateSheet, setProductId, setRefreshTrigger }: IProps) => {
    const imageRef = useRef<HTMLInputElement>(null);
    const { categories, fetchCategories } = useCategories();
    const [isChangedImage, setIsChangedImage] = useState(false)
    const [loading, setLoading] = useState(false);
    const [selectedImage, setSelectedImage] = useState<string>();
    const { fetchProducts } = useProducts()
    const form = useForm<z.infer<typeof editProductFormShema>>({
        resolver: zodResolver(editProductFormShema),
        defaultValues: {
            productName: "",
            productPrice: 0,
            productBarcode: 0,
            productCategory: 0,
            productImg: undefined,

        },

    })

    useEffect(() => {
        fetchCategories()
    }, [])

    useEffect(() => {
        if (id > 0) {
            (async () => {
                const data = await fetchProductById(id);
                // datayı kontrol et 
                if (data) {
                    form.reset({
                        productName: data.ProductName,
                        productPrice: data.ProductPrice,
                        productBarcode: Number(data.ProductBarcode),
                        productCategory: data.CategoryId,
                        productImg: undefined // Burada string alamaz çünkü z.file() tanımlı
                    });
                    setSelectedImage(data.ProductImg)
                }else{
                    return
                }
            })();
        } else {
            return
        }
    }, [id]);



    const updateProduct = async () => {
        console.log("form getValues:", form.getValues())
        try {
            setLoading(true)
            const formData = form.getValues();
            const productPayload = {
                ProductName: formData.productName,
                ProductPrice: formData.productPrice,
                ProductBarcode: formData.productBarcode,
                CategoryId: formData.productCategory,
                ProductImg: selectedImage // varsayılan olarak mevcut URL
            };
            console.log(productPayload)
            // Resim değişmişse upload et ve payload'u güncelle
            if (isChangedImage) {
                console.log("resim degismiş ")
                const uploadedUrl = await uploadImage(formData.productImg ? formData.productImg : undefined);
                if (!uploadedUrl) {
                    toast.error("Resim yüklenirken hata oluştu, ürün güncellenemedi",
                        { style: toastDestructiveStyle }

                    );
                    return;
                }
                productPayload.ProductImg = uploadedUrl;
                setIsChangedImage(false)
            }


            await updateProductById(id, productPayload as Product);

            await fetchProducts()
            setRefreshTrigger((prev: boolean) => !prev)
            setOpenUpdateSheet(false)
            setSelectedImage("")
            setLoading(false)
            toast.success("Ürün başarıyla güncellendi!",
                { style: toastSuccessStyle }
            )

        } catch (err: any) {
            console.error("Ürün güncellenemedi:", err.response?.data || err.message);
            toast.error("Bir hata oluştu.",
                { style: toastDestructiveStyle }
            );
        }
    }
    return (
        <Sheet open={openUpdateSheet} onOpenChange={(state) => {
            setOpenUpdateSheet(state)
            if (!state) setProductId(0) // sheet kapanınca id sıfırla
        }}  >
            <SheetContent className="overflow-scroll !max-w-[540px]">
                <SheetHeader>
                    <SheetTitle>{"Edit Product"}</SheetTitle>
                </SheetHeader>

                <div className="grid flex-1  gap-6 px-4">
                    <Form {...form}>
                        <form className="space-y-8" onSubmit={form.handleSubmit(updateProduct)} >
                            <CustomFormField
                                name="productName"
                                title="isim"
                                control={form.control}
                            >
                                {(field) => (
                                    <TextInput
                                        placeholder={field.placeholder}
                                        //kisitlama={myRegexs.barkod}
                                        disabled={field.disabled} 
                                        value={field.value} 
                                        onChange={field.onChange}
                                    />
                                )}
                            </CustomFormField>

                            <CustomFormField
                                name="productPrice"
                                title="fiyat"
                                control={form.control}
                            >
                                {(field) => (
                                    <NumberInput
                                        placeholder={"lutfen fiyat giriniz "}
                                        kisitlama={myRegexs.fiyat}
                                        value={field.value} 
                                        onChange={field.onChange}


                                    />
                                )}
                            </CustomFormField>

                            <CustomFormField
                                name="productBarcode"
                                title="barkod numarası"
                                control={form.control}
                            >
                                {(field) => (
                                    <NumberInput
                                    disabled={true}
                                        kisitlama={myRegexs.barkod}
                                        value={field.value}
                                        onChange={field.onChange}

                                    />
                                )}
                            </CustomFormField>

                            
                                        <CustomFormField
                                            name="productCategory"
                                            control={form.control}
                                            title="Kategori seciniz">
                                            {(field) => (<Select
                                           
                                                name={field.name}
                                                onValueChange={(value) => field.onChange(Number(value))}
                                                value={field.value?.toString()}
                                            >
                                                <SelectTrigger
                                                    id="form-rhf-select-language"
                                                    className="min-w-[120px]"
                                                >
                                                    <SelectValue placeholder="Select category" />
                                                </SelectTrigger>
                                                <SelectContent position="item-aligned">
                                                    {categories.map((category) => (
                                                        <SelectItem key={category.id} value={category.id}

                                                        >
                                                            {category.name}
                                                        </SelectItem>
                                                    ))}
                                                </SelectContent>
                                            </Select>)}
                                        </CustomFormField>



                           

                                        <CustomFormField name="productImg" control={form.control} title="ürün resmi">
                                            {(field) => (
                                                <div>
                                                    <div
                                                        onClick={() => imageRef.current!.click()}
                                                        className="w-full h-40 border-2 border-dashed flex items-center justify-center cursor-pointer rounded"
                                                    >
                                                        {selectedImage ? (
                                                            <img
                                                                src={selectedImage}
                                                                alt="Preview"
                                                                className="w-full h-full  rounded"

                                                            />
                                                        ) : (
                                                            <span>Resim Sec</span>
                                                        )}
                                                    </div>

                                                    <Input
                                                        type="file"
                                                        ref={imageRef}
                                                        accept="image/*"
                                                        name={field.name}
                                                        onBlur={field.onBlur}
                                                        className="hidden"
                                                        onChange={(e) => {
                                                            const file = e.target.files?.[0];
                                                            field.onChange(file);
                                                            setSelectedImage(file ? URL.createObjectURL(file) : "");
                                                            setIsChangedImage(true)
                                                        }}
                                                    />

                                                </div>
                                            )}
                                        </CustomFormField>



                                  


                            <SheetFooter className="flex flex-row justify-around" >
                                <SheetClose asChild>
                                    <Button variant="outline">Close</Button>
                                </SheetClose>
                                <Button type="submit">{loading ? "yukleniyor" : "Güncelle"}</Button>
                                <Button type="reset" onClick={() => form.reset()}> Temizle</Button>
                            </SheetFooter>


                        </form>
                    </Form>

                </div>

            </SheetContent>
        </Sheet>
    )
}

export default UpdateSheetComponent