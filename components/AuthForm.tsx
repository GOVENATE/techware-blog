"use client";

import Link from "next/link";
import { useActionState } from "react";
import { login, register, type AuthState } from "@/app/actions/auth";

const input =
  "w-full rounded-xl bg-white px-4 py-3 ring-1 ring-gray-200 outline-none focus:ring-2 focus:ring-emerald-500";

// El mismo formulario sirve para login y registro
export function AuthForm({ mode }: { mode: "login" | "register" }) {
  const isRegister = mode === "register";
  // state trae el error y pending indica que se está enviando
  const [state, action, pending] = useActionState<AuthState, FormData>(
    isRegister ? register : login,
    {},
  );

  return (
    <div className="mx-auto max-w-sm">
      <h1 className="text-3xl font-bold tracking-tight">
        {isRegister ? "Crear cuenta" : "Iniciar sesión"}
      </h1>

      <form action={action} className="mt-6 space-y-4">
        {isRegister && (
          <label className="block text-sm font-medium">
            Nombre
            <input name="name" required minLength={2} maxLength={100} defaultValue={state.name} autoComplete="name" className={input} />
          </label>
        )}
        <label className="block text-sm font-medium">
          Correo
          <input name="email" type="email" required defaultValue={state.email} autoComplete="email" className={input} />
        </label>
        <label className="block text-sm font-medium">
          Contraseña
          <input
            name="password"
            type="password"
            required
            minLength={isRegister ? 8 : undefined}
            maxLength={72}
            autoComplete={isRegister ? "new-password" : "current-password"}
            className={input}
          />
        </label>

        {state.error && (
          <p role="alert" className="rounded-xl bg-red-50 px-4 py-3 text-sm text-red-700">
            {state.error}
          </p>
        )}

        <button disabled={pending} className="w-full rounded-full bg-emerald-800 py-3 font-medium text-white hover:bg-emerald-900 disabled:opacity-60">
          {pending ? "Enviando..." : isRegister ? "Registrarme" : "Entrar"}
        </button>
      </form>

      <p className="mt-4 text-center text-sm text-gray-600">
        {isRegister ? "¿Ya tienes cuenta?" : "¿No tienes cuenta?"}{" "}
        <Link href={isRegister ? "/login" : "/registro"} className="text-emerald-600 hover:underline">
          {isRegister ? "Inicia sesión" : "Regístrate"}
        </Link>
      </p>
    </div>
  );
}
