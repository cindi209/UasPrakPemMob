import { useState, useEffect, useMemo } from "react";
import { fetchProducts, fetchCategories } from "../services/api";
import { useDebounce } from "./useDebounce";

export function useProducts() {
  const [products, setProducts] = useState([]);
  const [categories, setCategories] = useState([]);
  const [status, setStatus] = useState("loading");
  const [errorMessage, setErrorMessage] = useState("");
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("all");

  const debouncedSearch = useDebounce(searchQuery, 400);

  useEffect(() => {
    loadData();
  }, []);

  async function loadData() {
    setStatus("loading");
    const productResult = await fetchProducts();
    const categoryResult = await fetchCategories();

    if (!productResult.success) {
      setStatus("error");
      setErrorMessage(productResult.error);
      return;
    }

    setProducts(productResult.data);
    if (categoryResult.success) {
      setCategories(categoryResult.data);
    }
    setStatus("success");
  }

  const filteredProducts = useMemo(() => {
    let result = products;

    if (selectedCategory !== "all") {
      result = result.filter((product) => product.category === selectedCategory);
    }

    if (debouncedSearch.trim().length > 0) {
      const query = debouncedSearch.toLowerCase();
      result = result.filter((product) =>
        product.title.toLowerCase().includes(query)
      );
    }

    return result;
  }, [products, selectedCategory, debouncedSearch]);

  return {
    products: filteredProducts,
    categories,
    status,
    errorMessage,
    searchQuery,
    setSearchQuery,
    selectedCategory,
    setSelectedCategory,
    retry: loadData,
  };
}