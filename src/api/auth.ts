import axios from "axios";
import type { SignInRequest, SignInResponse } from "../types/auth";
const Base_URL =
  "https://grocery-delivery-server-nu.vercel.app/api/products?sort=rating ";
export const signInApi = async (
  credentials: SignInRequest,
): Promise<SignInResponse> => {
 
  const response = await axios.post<SignInResponse>(
    `${Base_URL}/auth/login`,
    credentials,
  );

 
  return response.data;
};