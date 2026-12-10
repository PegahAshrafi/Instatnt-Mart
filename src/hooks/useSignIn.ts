import { useMutation } from "@tanstack/react-query";
import { signInApi } from "../api/auth";
import type { SignInRequest, SignInResponse } from "../types/auth";


export const useSignIn = () => {
  
  return useMutation<SignInResponse, Error, SignInRequest>({
  
    mutationFn: (data: SignInRequest) => signInApi(data),


    onSuccess: (data: SignInResponse) => {
     
      localStorage.setItem("token", data.token);

    
      localStorage.setItem("user", JSON.stringify(data.user));
    },
    onError: (error: any) => {
      console.error(
    "ERROR!:",
        error?.response?.data?.message || error.message,
      );
    },
  });
};

