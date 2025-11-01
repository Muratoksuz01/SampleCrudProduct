import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
} from "@/components/ui/alert-dialog"
import { toastDestructiveStyle, toastSuccessStyle } from "@/helper/ToastStyles";
import { useProducts } from "@/hooks/useProducts";
import type { Product } from "@/models/Product";
import { API_PATH } from "@/reguests/API_PATH";
import axiosInstance, { fetchProductById } from "@/reguests/axiosInstance";
import { useEffect, useState } from "react";
import { toast } from "sonner";
interface Gelenler {
  id: number,
  setOpenAlert: Function
  openAlert: boolean
  setProductId: Function
  setRefreshTrigger: Function

}
function CustomDeleteAlertDialog({ id, setOpenAlert, openAlert, setProductId, setRefreshTrigger }: Gelenler) {
  const { fetchProducts } = useProducts()
  const [product, setProduct] = useState<Product>()

  useEffect(() => {
   const fetch= async () => {
    if(id <= 0)return
      let data
      data = await fetchProductById(id)
      setProduct(data)
    }
    fetch()
  }, [id])

  const handleDelete = async () => {
    try {
      await axiosInstance.delete(API_PATH.deleteProduct(String(id)))
      await fetchProducts()
      setRefreshTrigger((prev: boolean) => !prev);

      toast.success("Product deleted successfully",{ style: toastSuccessStyle })
    } catch (err: any) {
      toast.error(err.response?.data?.message || err.message || "Bir hata oluştu",{ style: toastDestructiveStyle })
    }
    setOpenAlert(false)
  }

  return (
    <AlertDialog open={openAlert} onOpenChange={(state) => {
      setOpenAlert(state)
      if (!state) setProductId(0) // sheet kapanınca id sıfırla
    }}>
      <AlertDialogContent>
        <AlertDialogHeader>
          <AlertDialogTitle>Gercekten emin misin bu ürünü silmek istediginden <p className="text-red-600">{product?.ProductName}</p> </AlertDialogTitle>
        </AlertDialogHeader>
        <AlertDialogFooter>
          <AlertDialogCancel>İptal Et</AlertDialogCancel>
          <AlertDialogAction onClick={handleDelete}>Sil</AlertDialogAction>
        </AlertDialogFooter>
      </AlertDialogContent>
    </AlertDialog>
  )
}

export default CustomDeleteAlertDialog