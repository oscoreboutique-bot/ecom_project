import { useState } from "react";
import { useForm } from "react-hook-form";
import { Lock, ShieldCheck } from "lucide-react";
import { verifyAdminCredentials, saveAdminSession } from "../data/adminAuth";

type AdminLoginProps = {
  onSuccess: (email: string, name: string) => void;
  onBack: () => void;
};

type LoginFormValues = {
  email: string;
  password: string;
};

export function AdminLogin({ onSuccess, onBack }: AdminLoginProps) {
  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<LoginFormValues>({
    defaultValues: {
      email: "admin@labootik.ci",
      password: "",
    },
  });

  const [loginError, setLoginError] = useState<string | null>(null);

  const onSubmit = async (values: LoginFormValues) => {
    setLoginError(null);
    const result = await verifyAdminCredentials(values.email, values.password);
    if (!result) {
      setLoginError("Email ou mot de passe invalide. Vérifiez vos identifiants.");
      return;
    }

    saveAdminSession({ email: result.user.email, name: result.user.name, token: result.token });
    onSuccess(result.user.email, result.user.name);
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-[#FFF5FB] px-4 py-10">
      <div className="w-full max-w-md rounded-3xl border border-[#E91E8C]/15 bg-white p-8 shadow-xl shadow-pink-100/20">
        <div className="mb-8 text-center">
          <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-3xl bg-[#E91E8C]/10 text-[#E91E8C]">
            <ShieldCheck size={32} />
          </div>
          <h1 className="mt-4 text-2xl font-bold text-[#1A1A1A]">Connexion admin</h1>
          <p className="mt-2 text-sm text-[#9B7A92]">Accès sécurisé au tableau de bord Labootik.</p>
        </div>

        <form onSubmit={handleSubmit(onSubmit)} className="space-y-5">
          <div>
            <label className="text-sm font-medium text-[#1A1A1A]">Email</label>
            <input
              type="email"
              {...register("email", {
                required: "L’email est requis.",
              })}
              className="mt-2 w-full rounded-2xl border border-[#E91E8C]/15 bg-[#FFF5FB] px-4 py-3 text-sm text-[#1A1A1A] outline-none transition focus:border-[#E91E8C]"
            />
            {errors.email && <p className="mt-1 text-xs text-red-500">{errors.email.message}</p>}
          </div>

          <div>
            <label className="text-sm font-medium text-[#1A1A1A]">Mot de passe</label>
            <div className="relative mt-2">
              <Lock className="pointer-events-none absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-[#9B7A92]" />
              <input
                type="password"
                {...register("password", {
                  required: "Le mot de passe est requis.",
                  minLength: { value: 8, message: "Minimum 8 caractères." },
                })}
                className="w-full rounded-2xl border border-[#E91E8C]/15 bg-[#FFF5FB] px-11 py-3 text-sm text-[#1A1A1A] outline-none transition focus:border-[#E91E8C]"
              />
            </div>
            {errors.password && <p className="mt-1 text-xs text-red-500">{errors.password.message}</p>}
          </div>

          {loginError && <div className="rounded-2xl bg-red-50 p-3 text-sm text-red-700">{loginError}</div>}

          <button
            type="submit"
            disabled={isSubmitting}
            className="w-full rounded-2xl bg-[#E91E8C] px-4 py-3 text-sm font-semibold text-white transition hover:bg-[#C2185B] disabled:cursor-not-allowed disabled:opacity-70"
          >
            {isSubmitting ? "Connexion..." : "Se connecter"}
          </button>
        </form>

        <button
          type="button"
          onClick={onBack}
          className="mt-6 w-full rounded-2xl border border-[#E91E8C]/20 bg-white px-4 py-3 text-sm font-medium text-[#1A1A1A] transition hover:bg-[#FCE8F4]"
        >
          Retour à la boutique
        </button>
      </div>
    </div>
  );
}
