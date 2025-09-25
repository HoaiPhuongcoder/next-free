"use client";

import authApiRequest from "@/apiRequests/auth";
import { DataError } from "@/app/(auth)/login/login-form";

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

import {
  RegisterBody,
  RegisterBodyType,
} from "@/schemaValidations/auth.schema";
import { zodResolver } from "@hookform/resolvers/zod";
import { useRouter } from "next/navigation";
import { useForm } from "react-hook-form";
import { toast } from "sonner";

function RegisterForm() {
  const router = useRouter();

  const form = useForm<RegisterBodyType>({
    resolver: zodResolver(RegisterBody),
    defaultValues: {
      email: "",
      name: "",
      password: "",
      confirmPassword: "",
    },
  });
  const onSubmit = async (values: RegisterBodyType) => {
    try {
      const result = await authApiRequest.register(values);
      toast.success(result.payload.message, {
        description: "Bạn đã đăng ký thành công",
      });
      await authApiRequest.auth({
        sessionToken: result.payload.data.token,
      });
      clientSessionToken.value = result.payload.data.token;
      router.push("/me");
    } catch (error) {
      const errors = (error as DataError).payload.errors;
      const status = (error as DataError).status;
      if (status === 422) {
        console.log(status);
        errors.forEach((error) => {
          form.setError(
            error.field as "email" | "password" | "name" | "confirmPassword",
            {
              type: "server",
              message: error.message,
            }
          );
        });
      } else {
        toast.error("Đăng ký thất bại", {
          description: "Bạn đã Đăng ký thất bại vui lòng kiểm tra mạng",
        });
      }
    }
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
          name="name"
          render={({ field }) => (
            <FormItem>
              <FormLabel>Tên</FormLabel>
              <FormControl>
                <Input placeholder="Nhập Tên Của Bạn" {...field} />
              </FormControl>

              <FormMessage />
            </FormItem>
          )}
        />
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
        <FormField
          control={form.control}
          name="confirmPassword"
          render={({ field }) => (
            <FormItem>
              <FormLabel>Nhập lại mật khẩu</FormLabel>
              <FormControl>
                <Input
                  placeholder="Nhập Mật Khẩu Xác Nhận"
                  type="password"
                  {...field}
                />
              </FormControl>

              <FormMessage />
            </FormItem>
          )}
        />
        <Button className="mt-5 w-full" type="submit">
          Đăng Ký
        </Button>
      </form>
    </Form>
  );
}

export default RegisterForm;
