const BASE_URL = "https://dummyjson.com";

export async function fetchProducts() {
  try {
    const response = await fetch(`${BASE_URL}/products?limit=100`);
    if (!response.ok) {
      throw new Error("Gagal mengambil data produk");
    }
    const data = await response.json();
    return { success: true, data: data.products };
  } catch (error) {
    return { success: false, error: error.message };
  }
}

export async function fetchProductById(id) {
  try {
    const response = await fetch(`${BASE_URL}/products/${id}`);
    if (!response.ok) {
      throw new Error("Gagal mengambil detail produk");
    }
    const data = await response.json();
    return { success: true, data };
  } catch (error) {
    return { success: false, error: error.message };
  }
}

export async function fetchCategories() {
  try {
    const response = await fetch(`${BASE_URL}/products/categories`);
    if (!response.ok) {
      throw new Error("Gagal mengambil data kategori");
    }
    const data = await response.json();
    return { success: true, data };
  } catch (error) {
    return { success: false, error: error.message };
  }
}

export async function fetchProductsByCategory(category) {
  try {
    const response = await fetch(`${BASE_URL}/products/category/${category}`);
    if (!response.ok) {
      throw new Error("Gagal mengambil produk kategori ini");
    }
    const data = await response.json();
    return { success: true, data: data.products };
  } catch (error) {
    return { success: false, error: error.message };
  }
}

export async function fetchUsers() {
  try {
    const response = await fetch(`${BASE_URL}/users?limit=10`);
    if (!response.ok) {
      throw new Error("Gagal mengambil data user");
    }
    const data = await response.json();
    return { success: true, data: data.users };
  } catch (error) {
    return { success: false, error: error.message };
  }
}