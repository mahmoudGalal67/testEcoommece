import api from "./axios";

// categories
export const categoriesAPi = {
  getCategories: () => api.get("/categories"),
};
export const userInfoAPi = {
  getUserInfoAPis: () => api.get("/user"),
};
// products
export const productsAPi = {
  getProducts: (params = {}) => api.get("/products", { params }),
  getProductDetials: (id: string) => api.get(`/products/${id}`),
};
