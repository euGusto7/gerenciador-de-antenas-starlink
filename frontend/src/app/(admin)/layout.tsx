'use client';

import { useEffect } from 'react';
import { useRouter, usePathname } from 'next/navigation';

export default function AdminLayout({
    children,
}: {
    children: React.ReactNode;
}) {
    const router = useRouter();
    const pathname = usePathname();

    useEffect(() => {
        const token = localStorage.getItem('token');
        if (!token) router.push('/login');
    }, []);

    const menu = [
        { label: 'Início', href: '/dashboard' },
        { label: 'Starlinks', href: '/starlinks' },
        { label: 'Mapa', href: '/map' },
    ];

    return (
        <div className="flex min-h-screen bg-[#0b0f14] text-gray-100">
            {/* SIDEBAR */}
            <aside className="w-64 border-r border-white/10 bg-[#0f1621] px-6 py-8">
                <h2 className="mb-10 text-2xl font-bold text-starlink-blue">
                    (NOME DA EMPRESA)
                </h2>

                <nav className="space-y-2">
                    {menu.map(item => {
                        const active = pathname === item.href;

                        return (
                            <a
                                key={item.href}
                                href={item.href}
                                className={`
                                    flex items-center gap-3 rounded-lg px-4 py-3
                                    transition-all
                                    ${active
                                        ? 'bg-starlink-blue/20 text-starlink-blue'
                                        : 'text-gray-300 hover:bg-white/5 hover:text-white'}
                                `}
                            >
                                <span className="font-medium">
                                    {item.label}
                                </span>
                            </a>
                        );
                    })}
                </nav>
            </aside>

            {/* CONTEÚDO */}
            <div className="flex flex-1 flex-col">
                {/* HEADER */}
                <header className="flex items-center justify-between border-b border-white/10 bg-[#0b0f14] px-8 py-4">
                    <div>
                        <h1 className="text-lg font-semibold">
                            Starlinks (Nome da Empresa)
                        </h1>
                        <span className="text-sm text-gray-400">
                            Painel Administrativo de Starlinks.
                        </span>
                    </div>

                    <div className="flex items-center gap-4">
                        <div className="flex h-9 w-9 items-center justify-center rounded-full bg-starlink-blue/20 text-starlink-blue">
                            A
                        </div>

                        <button
                            onClick={() => {
                                localStorage.removeItem('token');
                                router.push('/login');
                            }}
                            className="rounded-md border border-red-500/30 px-3 py-1.5 text-sm text-red-400 hover:bg-red-500/10"
                        >
                            Sair
                        </button>
                    </div>
                </header>

                {/* MAIN */}
                <main className="flex-1 bg-[#0b0f14] p-8">
                    <div className="rounded-xl border border-white/10 bg-[#0f1621] p-6 shadow-lg">
                        {children}
                    </div>
                </main>

                <footer className="border-t border-white/10 bg-black/40 px-6 py-4 text-center text-xs text-gray-400">
                    © {new Date().getFullYear()} —{' '}
                    <span className="font-semibold text-gray-300">
                        Guilherme Augusto
                    </span>
                    . Direitos reservados.
                </footer>
            </div>
        </div>
    );
}
