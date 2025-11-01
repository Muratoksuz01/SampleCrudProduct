import { useEffect, useState } from "react"
import { Button } from "@/components/ui/button"
import { useCategories } from "@/hooks/useCategories"
import { Card, CardHeader, CardTitle, CardContent, } from "@/components/ui/card"
import { Loader2, Plus } from "lucide-react"
import { useNavigate } from "react-router-dom"
import CustomDeleteAlertDialog from "@/components/CustomAlertDialog"
import { useProducts } from "@/hooks/useProducts"
import ErrorComponent from "./dialogs/ErrorComponent"
import CreateSheetComponent from "./dialogs/CreateSheetComponent"
import UpdateSheetComponent from "./dialogs/UpdateSheetComponent"

export default function ProductsPage() {
    const [openCreateSheet, setOpenCreateSheet] = useState(false)
    const [openUpdateSheet, setOpenUpdateSheet] = useState(false)
    const [openAlert, setOpenAlert] = useState(false)
    const { categories, fetchCategories } = useCategories();
    const { products, loading, error, fetchProducts } = useProducts()
    const [productId, setProductId] = useState<number>(0)
    const [refreshTrigger, setRefreshTrigger] = useState<boolean>(false);

    const navigate = useNavigate()
    useEffect(() => {
        console.log("tetiklendi");
        fetchProducts();
    }, [refreshTrigger]);

    useEffect(() => {
        fetchCategories()
    }, [])



    if (error)
        return (
            <ErrorComponent message={error} />
        )



    return (
        <div className="p-8">
            <CustomDeleteAlertDialog
                id={Number(productId)}
                setOpenAlert={setOpenAlert}
                openAlert={openAlert}
                setProductId={setProductId}
                setRefreshTrigger={setRefreshTrigger}
            />


            {/* Header */}
            <div className="flex justify-between items-center mb-6">
                <h1 className="text-3xl font-semibold tracking-tight">Ürün Listesi</h1>

                <Button onClick={() => setOpenCreateSheet(true)} variant="outline"><Plus className="w-4 h-4" />
                    Yeni Ürün
                </Button>
            </div>

            {/* Grid */}
            <div className="grid gap-6 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4">
                {products.map((product) => (
                    <div className="relative group" key={product.id}>
                        {!loading ?
                            (
                                <Card
                                    onClick={() => navigate(`/product/${product.id}`)}

                                    className="overflow-hidden transition-transform transform group-hover:scale-105"
                                >
                                    <CardHeader className=" flex justify-center">
                                        <img
                                            src={product.ProductImg}
                                            alt={product.ProductName}
                                            className="w-72 h-48 object-cover bg-muted "
                                        />
                                    </CardHeader>

                                    <CardContent className="p-4">
                                        <CardTitle className="text-lg mb-2 line-clamp-1 ">
                                            {(product.ProductName)}
                                        </CardTitle>
                                        <p className="text-muted-foreground font-medium">
                                            {categories.find(cat => cat.id === String(product.CategoryId))?.name || "Kategori yok"}
                                        </p>
                                        <p className="text-muted-foreground font-medium">
                                            ${product.ProductPrice}
                                        </p>
                                    </CardContent>

                                    <div className="absolute bottom-2 left-1/2 -translate-x-1/2 opacity-0 group-hover:opacity-100 transition-opacity flex gap-2">
                                        <Button
                                            className="bg-red-600 hover:bg-red-700 text-white px-3 py-1 text-sm"
                                            onClick={async (e) => {
                                                e.stopPropagation();
                                                setProductId(Number(product.id))
                                                setOpenAlert(true)

                                            }}
                                        >
                                            Sil
                                        </Button>
                                        <Button
                                            className="bg-yellow-600 hover:bg-yellow-700 text-white px-3 py-1 text-sm"
                                            onClick={(e) => {
                                                e.stopPropagation()
                                                setProductId(Number(product.id))
                                                setOpenUpdateSheet(true)
                                            }}
                                        >
                                            Düzenle
                                        </Button>
                                    </div>
                                </Card>

                            ) : (
                                <div className="flex justify-center items-center min-h-screen">
                                    <Loader2 className="animate-spin w-6 h-6 mr-2 text-primary" />
                                    <span>Yükleniyor...</span>
                                </div>
                            )
                        }

                    </div>


                ))}

                <CreateSheetComponent setOpenCreateSheet={setOpenCreateSheet} openCreateSheet={openCreateSheet} setRefreshTrigger={setRefreshTrigger} />
                <UpdateSheetComponent setOpenUpdateSheet={setOpenUpdateSheet} openUpdateSheet={openUpdateSheet} setRefreshTrigger={setRefreshTrigger} setProductId={setProductId} id={productId} />
            </div>


        </div>
    )
}
