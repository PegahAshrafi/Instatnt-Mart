import axios from "axios";
import type { SignInRequest, SignInResponse, SignUpRequest,SignUpResponse} from "../types/auth";

const Base_URL =
  "https://grocery-delivery-server-nu.vercel.app/api";

  export const signInApi = async (credentials: SignInRequest,): Promise<SignInResponse> => {
  const response = await axios.post<SignInResponse>(
    `${Base_URL}/auth/login`,
    credentials,
  );return response.data;
};
export const signUpApi = async (
  data: SignUpRequest,
): Promise<SignUpResponse> => {
  const response = await axios.post<SignUpResponse>("/auth/register", data);
  return response.data;
};
// // تابع استعلام وضعیت کاربر جاری از سرور
// export const getMeApi = async (): Promise<User> => {
//   const token = localStorage.getItem("token");

//   const response = await axios.get(`${Base_URL}/auth/me`, {
//     headers: {
//       Authorization: `Bearer ${token}`,
//     },
//   });

//   return response.data;
// };