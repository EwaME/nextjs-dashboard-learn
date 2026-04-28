'use client';

import { lusitana } from '@/app/ui/fonts';
import {
    AtSymbolIcon,
    KeyIcon,
    ExclamationCircleIcon,
} from '@heroicons/react/24/outline';
import { ArrowRightIcon } from '@heroicons/react/20/solid';
import { Button } from '@/app/ui/button';
import { useActionState } from 'react';
import { authenticate } from '@/app/lib/actions';
import { useSearchParams } from 'next/navigation';

export default function LoginForm() {
    const searchParams = useSearchParams();
    const callbackUrl = searchParams.get('callbackUrl') || '/dashboard';
    const [errorMessage, formAction, isPending] = useActionState(
        authenticate,
        undefined,
    );

    return (
        <main className="relative flex min-h-screen flex-col items-center justify-center p-6 bg-gray-100 overflow-hidden">
        {/* Fondo difuminado de oficina y barra superior púrpura */}
        <div className="absolute inset-0 z-0 bg-[url('/blurry-office.png')] bg-cover bg-center blur-sm" />
        <div className="absolute top-0 left-0 right-0 h-10 bg-purple-900 z-10" />

        {/* Tarjeta de Login Centrada con sombra y bordes suaves */}
        <form action={formAction} className="relative z-20 w-full max-w-md space-y-4">
            <div className="flex-1 rounded-2xl bg-white px-8 pb-10 pt-12 shadow-2xl border border-gray-100">
            
            {/* Header con patrones y Lusitana centered */}
            <div className="relative mb-8 text-center">
                <h1 className={`${lusitana.className} text-2xl font-semibold text-gray-900 tracking-tight`}>
                Bienvenido de nuevo
                </h1>
                <div className="absolute top-0 right-0 flex space-x-2 -mt-4 text-gray-200">
                <span className="text-sm">■■■■</span>
                <span className="text-lg">■■■■</span>
                </div>
            </div>
            
            <div className="w-full space-y-6">
                {/* Campo de Email - Estado de Enfoque con halo */}
                <div>
                <label
                    className="mb-2 block text-xs font-semibold uppercase tracking-wider text-gray-600"
                    htmlFor="email"
                >
                    CORREO ELECTRÓNICO
                </label>
                <div className="relative">
                    <input
                    className="peer block w-full rounded-xl border-gray-300 bg-gray-50/50 py-3 pl-10 text-sm outline-none transition-all duration-200 focus:border-blue-400 focus:bg-white focus:ring-4 focus:ring-blue-400/20 placeholder:text-gray-400"
                    id="email"
                    type="email"
                    name="email"
                    placeholder="Ingresa tu correo"
                    required
                    autoFocus // Asegura que el foco esté en este campo al cargar
                    />
                    <AtSymbolIcon className="pointer-events-none absolute left-3 top-1/2 h-5 w-5 -translate-y-1/2 text-gray-400 transition-colors duration-200 peer-focus:text-blue-500" />
                </div>
                </div>

                {/* Campo de Contraseña - Estado de Inactividad */}
                <div>
                <label
                    className="mb-2 block text-xs font-semibold uppercase tracking-wider text-gray-600"
                    htmlFor="password"
                >
                    CONTRASEÑA
                </label>
                <div className="relative">
                    <input
                    className="peer block w-full rounded-xl border border-gray-200 bg-gray-50/50 py-3 pl-10 text-sm outline-none transition-all duration-200 focus:border-indigo-300 focus:bg-white focus:ring-4 focus:ring-indigo-300/10 placeholder:text-gray-400 placeholder:text-gray-400"
                    id="password"
                    type="password"
                    name="password"
                    placeholder="Ingresa tu contraseña"
                    required
                    minLength={6}
                    />
                    <KeyIcon className="pointer-events-none absolute left-3 top-1/2 h-5 w-5 -translate-y-1/2 text-gray-400 transition-colors duration-200 peer-focus:text-indigo-400" />
                </div>
                </div>
            </div>

            <input type="hidden" name="redirectTo" value={callbackUrl} />
            
            {/* Botón: Violeta oscuro y centrado con flecha */}
            <Button 
                className="mt-8 w-full flex justify-center py-3 rounded-xl bg-purple-700 hover:bg-purple-600 focus:ring-purple-700/50 active:bg-purple-800 transition-all duration-200" 
                aria-disabled={isPending}
            >
                Iniciar Sesión <ArrowRightIcon className="ml-2 h-5 w-5 text-purple-50" />
            </Button>

            {/* Mensaje de Error (Structure only, hidden when empty) */}
            <div
                className={`mt-4 flex h-8 items-center justify-center space-x-2 ${errorMessage ? '' : 'hidden'}`}
                aria-live="polite"
                aria-atomic="true"
            >
                {errorMessage && (
                <>
                    <ExclamationCircleIcon className="h-5 w-5 text-red-500" />
                    <p className="text-sm font-medium text-red-500">{errorMessage}</p>
                </>
                )}
            </div>
            </div>
        </form>

        {/* Pie de Página Centrado con Logotipos */}
        <footer className="relative z-10 mt-10 w-full max-w-md flex flex-col items-center justify-center space-y-4">
            <div className="flex items-center justify-center p-3 rounded-full bg-white shadow-xl border border-gray-100">
                <span className="text-2xl font-bold text-gray-900 lusitana">N</span>
            </div>
            <div className="w-full flex items-center justify-end">
                <span className="text-lg text-white">✦</span>
            </div>
        </footer>
        </main>
    );
}