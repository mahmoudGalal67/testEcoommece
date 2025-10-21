// src/services/baseApi.ts
import { createApi, fetchBaseQuery } from "@reduxjs/toolkit/query/react";

export const baseApi = createApi({
  reducerPath: "api",
  baseQuery: fetchBaseQuery({
    baseUrl: "http://localhost:8000/api",
    prepareHeaders: (headers, { getState }: { getState: any }) => {
      headers.set(
        "Authorization",
        `Bearer eyJ0eXAiOiJKV1QiLCJhbGciOiJIUzI1NiJ9.eyJzdWIiOjIsImVtYWlsIjoiYWRtaW5AZ21haWwuY29tIiwiaWF0IjoxNzYwOTg1MzQ5LCJleHAiOjE3NjEyODUzNDl9.2UHW_wz1y7z4OHN556GczWURhTjhlQ3ULP1Nennh-JA`
      );
    },
  }),
  tagTypes: ["Cart", "Wishlist"],
  endpoints: () => ({}),
});
