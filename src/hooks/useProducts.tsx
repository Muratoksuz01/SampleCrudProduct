// src/hooks/useProducts.ts
import type { Product } from "@/models/Product";
import { API_PATH } from "@/reguests/API_PATH";
import axios from "axios";
import { useEffect, useState } from "react";



export function useProducts() {
  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  async function fetchProducts() {
    try {
      const res = await axios.get<Product[]>(API_PATH.getProduct);
      setProducts(res.data);
    } catch (err: any) {
      setError(err.message || "Veri alınamadı");
    } finally {
      setLoading(false);
    }

  }
 

  return { products, loading, error ,fetchProducts,setProducts};
}
