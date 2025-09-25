"use client";

import authApiRequest from "@/apiRequests/auth";
import { Button } from "@/components/ui/button";
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { clientSessionToken } from "@/lib/http";
import { handleErrorApi } from "@/lib/utils";
import { LoginBody, LoginBodyType } from "@/schemaValidations/auth.schema";

import { zodResolver } from "@hookform/resolvers/zod";
import clsx from "clsx";
import { useRouter } from "next/navigation";
import { useState } from "react";

import { useForm } from "react-hook-form";
import { toast } from "sonner";

export type DataError = {
  status: number;
  payload: LoginError;
};

export type LoginError = {
  code: string;
  errors: { field: string; message: string }[];
  statusCode: number;
};

function LoginForm() {
  const [isLoading, setIsLoading] = useState(false);
  const router = useRouter();
  const form = useForm<LoginBodyType>({
    resolver: zodResolver(LoginBody),
    defaultValues: {
      email: "",
      password: "",
    },
  });
  const onSubmit = async (values: LoginBodyType) => {
    if (isLoading) return;
    setIsLoading(true);
    try {
      const result = await authApiRequest.login(values);
      toast.success(result.payload.message, {
        description: "Bạn đã đăng nhập thành công",
      });
      await authApiRequest.auth({
        sessionToken: result.payload.data.token,
      });
      clientSessionToken.value = result.payload.data.token;
      router.push("/me");
    } catch (error) {
      handleErrorApi({ error, setError: form.setError });
    }
    setIsLoading(false);
  };

  return (
    <Form {...form}>
      <form
        onSubmit={form.handleSubmit(onSubmit)}
        className="space-y-2 max-w-[400px] shrink-0 w-full "
        noValidate
      >
        <FormField
          control={form.control}
          name="email"
          render={({ field }) => (
            <FormItem>
              <FormLabel>Email</FormLabel>
              <FormControl>
                <Input placeholder="Nhập Email" {...field} />
              </FormControl>

              <FormMessage />
            </FormItem>
          )}
        />
        <FormField
          control={form.control}
          name="password"
          render={({ field }) => (
            <FormItem>
              <FormLabel>Mật Khẩu</FormLabel>
              <FormControl>
                <Input placeholder="Nhập Mật Khẩu" {...field} type="password" />
              </FormControl>

              <FormMessage />
            </FormItem>
          )}
        />
        <Button
          className={clsx("mt-5 w-full")}
          type="submit"
          disabled={isLoading}
        >
          {isLoading ? "Đang sử lý" : "Đăng Nhập"}
        </Button>
      </form>
    </Form>
  );
}

export default LoginForm;
