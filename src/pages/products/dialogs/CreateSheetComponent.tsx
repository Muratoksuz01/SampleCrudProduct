import { Sheet, SheetClose, SheetContent, SheetFooter, SheetHeader, SheetTitle, } from "@/components/ui/sheet"
import { Form } from "@/components/ui/form"
import { Input } from "@/components/ui/input"
import { Button } from "@/components/ui/button"
import { toast } from "sonner"
import { useEffect, useRef, useState } from "react"
import { postProduct, uploadImage } from "@/reguests/axiosInstance"
import { Controller, useForm } from "react-hook-form"
import { zodResolver } from "@hookform/resolvers/zod"
import { useCategories } from "@/hooks/useCategories"
import { createProductFormShema, type Product } from "@/models/Product"
import { myRegexs } from "@/helper/MyRegexs"
import { toastDestructiveStyle, toastSuccessStyle } from "@/helper/ToastStyles"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import CustomFormField from "@/components/CustomFormField"
import TextInput from "@/components/TextInput"
import NumberInput from "@/components/NumberInput"
import { useProducts } from "@/hooks/useProducts"
import { Field } from "@/components/ui/field"
import z from "zod"
interface IProps {

    setRefreshTrigger: any
    setOpenCreateSheet: any
    openCreateSheet: boolean

}
const CreateSheetComponent = ({ setOpenCreateSheet, openCreateSheet, setRefreshTrigger }: IProps) => {
    const { fetchProducts } = useProducts()

    const imageRef = useRef<HTMLInputElement>(null);
    const { categories, fetchCategories } = useCategories();
    const [loading, setLoading] = useState(false);
    const [selectedImage, setSelectedImage] = useState<string>("");

    const form = useForm<z.infer<typeof createProductFormShema>>({
        resolver: zodResolver(createProductFormShema),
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


    const createProduct = async () => {
        console.log("ilk satır")
        // create mode 
        const data = form.getValues()

        try {
            console.log("create mode")
            setLoading(true);

            let imageUrl = "";
            if (data.productImg) {
                imageUrl = await uploadImage(data.productImg);
                console.log("Cloudinary URL:", imageUrl);
                if (imageUrl == "") {
                    toast.error("rsim yuklenirken hata olustu urun eklenemedi", { style: toastDestructiveStyle })
                    return
                }
            } else {
                toast.error("data prog image null yada baska bri sey geldi upload calişmadı ", { style: toastDestructiveStyle })
                return
            }

            const productPayload = {
                ProductName: data.productName,
                ProductImg: imageUrl,
                ProductPrice: data.productPrice,
                ProductBarcode: data.productBarcode,
                CategoryId: data.productCategory,
            };
            let result = await postProduct(productPayload as Product)
            if (result.success) {

                await fetchProducts()
                setRefreshTrigger((prev: boolean) => !prev);
                setLoading(false);

                imageRef.current!.value = ""; //resim dosya ismini sil

                form.reset()

                setOpenCreateSheet(false)
                toast.success("urun basarı ile kayıt edildi", { style: toastSuccessStyle })
                setSelectedImage("")
            }

        } catch (error: any) {
            console.error("Product creation failed:", error.response?.data || error.message);
            toast.error(error.message || "Something went wrong",
                { style: toastDestructiveStyle }
            );
        }



    };

    return (
        <Sheet open={openCreateSheet} onOpenChange={state => {
            // form.reset()
            // setSelectedImage("")
            setOpenCreateSheet(state)
        }} >
            <SheetContent className="overflow-scroll !max-w-[540px]">
                <SheetHeader>
                    <SheetTitle>{"create  product"}</SheetTitle>
                </SheetHeader>

                <div className="grid flex-1  gap-6 px-4">
                    <Form {...form}>
                        <form className="space-y-8" onSubmit={form.handleSubmit(createProduct)}>
                            <CustomFormField
                                name="productName"
                                title="isim"
                                control={form.control}
                            >
                                {(field) => (
                                    <TextInput
                                        value={field.value} // bunun gibi digerlenirde gelecek placeholder gibi ama placeholder'ı nasıl tanımlayacagız 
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
                                        placeholder="urun fıyatı giriniz"
                                        kisitlama={myRegexs.fiyat}
                                        value={field.value} // bunun gibi digerlenirde gelecek placeholder gibi ama placeholder'ı nasıl tanımlayacagız 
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
                                    value={field.value}
                                    onValueChange={field.onChange}
                                >
                                    <SelectTrigger
                                        id="form-rhf-select-language"
                                        className="min-w-[120px]"
                                    >
                                        <SelectValue placeholder="Select category" />
                                    </SelectTrigger>
                                    <SelectContent position="item-aligned">
                                        {categories.map((category) => (
                                            <SelectItem key={category.id} value={category.id.toString()}>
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
                                                        }}
                                                    />

                                                </div>
                                            )}
                                        </CustomFormField>
                                   


                            <SheetFooter className="flex   flex-row justify-around" >
                                <SheetClose asChild>
                                    <Button variant="outline">Kapat</Button>
                                </SheetClose>

                                <Button type="submit">{loading ? "yukleniyor" : "Kayıt Et"}</Button>
                                <Button type="reset" onClick={() => {
                                    form.reset()
                                    // ImageRef.current!.value=""
                                    setSelectedImage("")
                                }}> Temizle</Button>
                            </SheetFooter>


                        </form>
                    </Form>

                </div>

            </SheetContent>
        </Sheet >
    )
}

export default CreateSheetComponent