import RegisterForm from "@/app/(auth)/register/register-form";

function RegisterPage() {
  return (
    <div>
      <h1 className="text-xl font-semibold text-center">Đăng Ký</h1>
      <div className="flex justify-center shrink-0">
        <RegisterForm />
      </div>
    </div>
  );
}

export default RegisterPage;
