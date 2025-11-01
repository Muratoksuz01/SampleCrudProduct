import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import { Loader2 } from "lucide-react";
import { useCategories } from "@/hooks/useCategories";
import { type Product } from "@/models/Product";
import { API_PATH } from "@/reguests/API_PATH";
import axiosInstance, { } from "@/reguests/axiosInstance";
import ErrorComponent from "./dialogs/ErrorComponent";


export default function ProductDetailPage() {
  const { id } = useParams();
  const { categories, loading: catLoading, fetchCategories } = useCategories();
  const [product, setProduct] = useState<Product>();
  const [loading, setLoading] = useState(true);


  useEffect(() => {
    fetchCategories()
  }, [])
  // Ürün bilgisini al
  useEffect(() => {
    const fetchProduct = async () => {
      try {
        const res = await axiosInstance.get<Product>(
          API_PATH.updateProduct(String(id))
        );
        const data = res.data;
        setProduct(data);
      } catch (error) {
        console.error("Ürün getirilemedi:", error);
      } finally {
        setLoading(false);
      }
    };
    fetchProduct();
  }, [id]);


  if (loading || catLoading)
    return (
      <div className="flex justify-center items-center min-h-screen">
        <Loader2 className="animate-spin w-6 h-6 mr-2 text-primary" />
        <span>Yükleniyor...</span>
      </div>
    );

  if (!product) return <ErrorComponent message="urun bulunamadı" />;

  const categoryName =
    categories.find((c) => String(c.id) === String(product.CategoryId))
      ?.name || "Kategori bulunamadı";

  return (
    <div className="md:flex h-screen px-4 py-8 ">
      {/* Sol taraf - Resim */}
      <div className=" bg-red-100 h-full md:flex-5  rounded-lg p-4 md:p-6">
        <img
          src={product.ProductImg}
          alt={product.ProductName}
          className=" h-screen md:h-80 object-contain"
          style={{ height: "100%" }}
        />
      </div>

      {/* Sağ taraf - Bilgiler */}
      <div className="md:flex-5 pl-2  md:flex ">
        <div className="flex flex-col justify-center  gap-2">

          <div className="flex  md:flex-row justify-between items-start md:items-center mb-2 gap-2 md:gap-0">
            <h1 className="text-2xl font-bold text-gray-800 flex-1">
              {product.ProductName}
            </h1>
            <hr className="h-0.5 bg-black " />
          </div>

          <LabelField
            label="Fiyat"
            display={product.ProductPrice}
          />
          <LabelField
            label="Barkod"
            display={product.ProductBarcode}
          />
          <LabelField
            label="Kategori"
            display={categoryName}
          />
        </div>

      </div>
    </div>

  );
}

function LabelField({ label, display }: any) {
  return (
    <div className="mb-3 ">
      <p className="text-2xl  mb-3 font-medium text-black">{label}</p>
      <p className="text-gray-800 font-medium text-5xl">{display}</p>
    </div>
  );
}
