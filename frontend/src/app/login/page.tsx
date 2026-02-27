'use client';

import { useRouter } from 'next/navigation';

export default function LoginPage() {
    const router = useRouter();

    function handleLogin() {
        localStorage.setItem('token', 'admin');
        router.push('/dashboard');
    }

    return (
        <div className="flex min-h-screen items-center justify-center bg-starlink-dark">
            <div className="w-96 rounded-xl bg-starlink-gray p-6 shadow-xl">
                <h1 className="mb-6 text-center text-2xl font-bold text-starlink-blue">
                    Starlinks (Nome da Empresa)
                </h1>

                <input
                    className="mb-3 w-full rounded bg-black px-3 py-2"
                    placeholder="Usuário"
                />
                <input
                    type="password"
                    className="mb-4 w-full rounded bg-black px-3 py-2"
                    placeholder="Senha"
                />

                <button
                    onClick={handleLogin}
                    className="w-full rounded bg-starlink-blue py-2 font-semibold"
                >
                    Entrar
                </button>
            </div>
        </div>
    );
}
