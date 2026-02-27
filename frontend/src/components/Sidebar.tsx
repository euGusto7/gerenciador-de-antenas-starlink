import Link from 'next/link';

export function Sidebar() {
    return (
        <aside className="w-64 bg-surface h-screen p-6 fixed">
            <h1 className="text-xl font-semibold mb-8">Starlinks (Nome da Empresa)</h1>
            <nav className="flex flex-col gap-4 text-gray-300">
                <Link href="/dashboard">Dashboard</Link>
                <Link href="/starlinks">Starlinks</Link>
                <Link href="/clients">Clientes</Link>
                <Link href="/map">Mapa</Link>
                <Link href="/alerts">Alertas</Link>
                {/* <Link href="/audit">Auditoria</Link> */}
            </nav>
        </aside>
    );
}
