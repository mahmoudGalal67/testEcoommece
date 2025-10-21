// src/utils/cartStorage.ts
export const getGuestCart = () => {
  if (typeof window === "undefined") return [];
  return JSON.parse(localStorage.getItem("guestCart") || "[]");
};

export const saveGuestCart = (cart: any) => {
  localStorage.setItem("guestCart", JSON.stringify(cart));
};

export const clearGuestCart = () => {
  localStorage.removeItem("guestCart");
};
