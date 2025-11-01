// src/hooks/useCategories.ts
import type { Category } from "@/models/Category"
import { API_PATH } from "@/reguests/API_PATH"
import axios from "axios"
import { useState } from "react"



export const  useCategories=()=> {
  const [categories, setCategories] = useState<Category[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)

  const fetchCategories = async () => {
    try {
      const res = await axios.get<Category[]>(API_PATH.getCategory)
      let data=res.data
      setCategories(data)
    } catch (err: any) {
      setError(err.message || "Bilinmeyen bir hata oluştu")
    } finally {
      setLoading(false)
    }
  }
 

    
 

  return { categories, loading, error ,fetchCategories}
}
