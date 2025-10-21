// actions/authActions.ts

interface RegisterData {
  name: string;
  email: string;
  password: string;
  password_confirmation: string;
}
interface LoginData {
  email: string;
  password: string;
}

/**
 * Handles register logic
 */
export const handleRegister = async (
  data: RegisterData,
  registerAPi: any,
  resetForm: () => void
) => {
  try {
    const response = await registerAPi({
      name: data.name,
      email: data.email,
      password: data.password,
      password_confirmation: data.password_confirmation,
    }).unwrap();

    console.log("✅ Registration success:", response);
    resetForm(); // clears the form
    // You can dispatch user or token to Redux here if needed

    // return response;
  } catch (error: any) {
    console.error("❌ Registration failed:", error);
    throw error;
  }
};

export const handleLogin = async (
  data: LoginData,
  loginApi: any,
  resetForm: () => void
) => {
  try {
    const response = await loginApi({
      email: data.email,
      password: data.password,
    }).unwrap();

    resetForm(); // clears the form
    console.log("✅ login success:", response);
    return response;
    // You can dispatch user or token to Redux here if needed

    // return response;
  } catch (error: any) {
    console.error("❌ Registration failed:", error);
    throw error;
  }
};
