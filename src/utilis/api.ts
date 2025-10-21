import api from "./axios";

// categories
export const categoriesAPi = {
  getCategories: () => api.get("/categories"),
};
// products
export const productsAPi = {
  getProducts: (params = {}) => api.get("/products", { params }),
  getProductDetials: (id: string) => api.get(`/products/${id}`),
};
