import LoginForm from "@/app/(auth)/login/login-form";

function LoginPage() {
  return (
    <div suppressHydrationWarning>
      <h1 className="text-xl font-semibold text-center">Đăng Nhập</h1>
      <div className="flex justify-center shrink-0">
        <LoginForm />
      </div>
    </div>
  );
}

export default LoginPage;
