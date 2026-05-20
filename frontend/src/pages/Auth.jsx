import { useForm } from "react-hook-form";
import { Link, useNavigate } from "react-router-dom";
import { toast } from "sonner";
import { Button } from "../components/ui/Button";
import { Field, Select } from "../components/ui/Field";
import { useAuthStore } from "../store/authStore";

export function AuthPage({ mode = "login" }) {
  const { register, handleSubmit, formState: { errors, isSubmitting } } = useForm({ defaultValues: { role: "AGENT" } });
  const navigate = useNavigate();
  const auth = useAuthStore();
  const isRegister = mode === "register";

  async function onSubmit(values) {
    try {
      if (isRegister) await auth.register(values);
      else await auth.login(values);
      toast.success("Welcome to CallFlow");
      navigate("/");
    } catch (error) {
      toast.error(error.response?.data?.message || "Authentication failed");
    }
  }

  return (
    <div className="grid min-h-screen place-items-center bg-ink px-4 text-white">
      <div className="w-full max-w-md">
        <div className="mb-8 text-center">
          <div className="mx-auto mb-4 grid h-14 w-14 place-items-center rounded-2xl bg-teal-300 text-xl font-black text-ink">CF</div>
          <h1 className="text-3xl font-bold">{isRegister ? "Create your workspace" : "Welcome back"}</h1>
          <p className="mt-2 text-white/55">Manage leads, agents, calls, and commissions in one premium CRM.</p>
        </div>
        <form onSubmit={handleSubmit(onSubmit)} className="glass space-y-4 rounded-2xl p-6">
          {isRegister && <Field label="Name" placeholder="Omar Benali" error={errors.name?.message} {...register("name", { required: "Name is required" })} />}
          <Field label="Email" type="email" placeholder="admin@callflow.test" error={errors.email?.message} {...register("email", { required: "Email is required" })} />
          <Field label="Password" type="password" placeholder="password123" error={errors.password?.message} {...register("password", { required: "Password is required", minLength: { value: 8, message: "Use at least 8 characters" } })} />
          {isRegister && (
            <>
              <Field label="Phone" placeholder="+212600000000" {...register("phone")} />
              <Select label="Role" {...register("role")}>
                <option value="AGENT">Agent</option>
                <option value="MANAGER">Manager</option>
                <option value="ADMIN">Admin</option>
              </Select>
            </>
          )}
          <Button className="w-full" type="submit" disabled={isSubmitting}>{isSubmitting ? "Please wait..." : isRegister ? "Create account" : "Login"}</Button>
          <p className="text-center text-sm text-white/50">
            {isRegister ? "Already have an account?" : "New to CallFlow?"}{" "}
            <Link className="font-semibold text-teal-300" to={isRegister ? "/login" : "/register"}>
              {isRegister ? "Login" : "Register"}
            </Link>
          </p>
        </form>
      </div>
    </div>
  );
}
