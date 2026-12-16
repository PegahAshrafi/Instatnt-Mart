import { useMutation } from "@tanstack/react-query";
import { signUpApi } from "@/api/auth";
import type { SignUpRequest, SignUpResponse } from "@/types/auth";

export const useSignUp = () => {
  return useMutation<SignUpResponse, Error, SignUpRequest>({
    mutationFn: (data: SignUpRequest) => signUpApi(data),

    onSuccess: (data: SignUpResponse) => {
      if (data.token) {
        localStorage.setItem("token", data.token);
      }
      if (data.user) {
        localStorage.setItem("user", JSON.stringify(data.user));
      }
    },
    onError: (error: any) => {
      console.error(
        "SIGNUP ERROR!:",
        error?.response?.data?.message || error.message,
      );
    },
  });
};
