'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { api } from '../../../services/api';

type Starlink = {
    id: string;
    serial: string;
    status: string;
    latitude: number;
    longitude: number;
    responsible: string;
    value: number;
};

type SortDirection = 'asc' | 'desc';

export default function Starlinks() {
    const [data, setData] = useState<Starlink[]>([]);
    const [sortDirection, setSortDirection] = useState<SortDirection>('asc');

    useEffect(() => {
        api.get('/starlinks').then(res => {
            setData(res.data);
        });
    }, []);

    function extractNumber(serial: string): number {
        const match = serial.match(/\d+$/);
        return match ? Number(match[0]) : 0;
    }

    function handleSortBySerial() {
        const direction = sortDirection === 'asc' ? 'desc' : 'asc';

        const sorted = [...data].sort((a, b) => {
            const numA = extractNumber(a.serial);
            const numB = extractNumber(b.serial);

            return direction === 'asc'
                ? numA - numB
                : numB - numA;
        });

        setSortDirection(direction);
        setData(sorted);
    }

    return (
        <div className="space-y-6">
            {/* Header */}
            <div className="flex items-center justify-between">
                <div>
                    <h1 className="text-2xl font-bold">Starlinks</h1>
                    <p className="text-sm text-gray-400">
                        Gerencie as antenas Starlinks cadastradas.
                    </p>
                </div>

                <Link
                    href="/starlinks/new"
                    className="rounded-lg bg-starlink-blue px-4 py-2 text-sm font-semibold text-white hover:opacity-90"
                >
                    + Nova Starlink
                </Link>
            </div>

            {/* Tabela */}
            <div className="overflow-hidden rounded-xl border border-border bg-starlink-gray">
                <table className="w-full text-sm">
                    <thead className="bg-black/30 text-gray-400">
                        <tr>
                            <th
                                className="px-6 py-4 text-left font-medium cursor-pointer select-none hover:text-white"
                                onClick={handleSortBySerial}
                            >
                                Etiqueta
                                <span className="ml-2 text-xs">
                                    {sortDirection === 'asc' ? '▲' : '▼'}
                                </span>
                            </th>

                            <th className="px-6 py-4 text-left font-medium">Status</th>
                            <th className="px-6 py-4 text-left font-medium">Latitude</th>
                            <th className="px-6 py-4 text-left font-medium">Longitude</th>
                            <th className="px-6 py-4 text-left font-medium">Responsável</th>
                            <th className="px-6 py-4 text-left font-medium">Valor Mensal</th>
                            <th className="px-6 py-4 text-left font-medium">Ações</th>
                        </tr>
                    </thead>

                    <tbody>
                        {data.map((s) => (
                            <tr
                                key={s.id}
                                className="border-t border-border hover:bg-black/40 transition"
                            >
                                <td className="px-6 py-4 font-medium">
                                    {s.serial}
                                </td>

                                <td className="px-6 py-4">
                                    <StatusBadge status={s.status} />
                                </td>

                                <td className="px-6 py-4">{s.latitude}</td>
                                <td className="px-6 py-4">{s.longitude}</td>
                                <td className="px-6 py-4">{s.responsible}</td>
                                <td className="px-6 py-4">
                                    R$ {s.value?.toLocaleString('pt-BR')}
                                </td>

                                <td className="px-6 py-4">
                                    <Link
                                        href={`/starlinks/${s.id}/edit`}
                                        className="text-blue-400 hover:underline"
                                    >
                                        Editar
                                    </Link>
                                </td>
                            </tr>
                        ))}

                        {data.length === 0 && (
                            <tr>
                                <td
                                    colSpan={7}
                                    className="px-6 py-8 text-center text-gray-500"
                                >
                                    Nenhuma Starlink cadastrada
                                </td>
                            </tr>
                        )}
                    </tbody>
                </table>
            </div>
        </div>
    );
}

/* Badge de status */
function StatusBadge({ status }: { status: string }) {
    const styles: Record<string, string> = {
        ATIVO: 'bg-green-500/20 text-green-400',
        PENDENTE: 'bg-yellow-500/20 text-yellow-400',
        INATIVO: 'bg-red-500/20 text-red-400',
        CANCELADO: 'bg-red-500/20 text-red-400'
    };

    return (
        <span
            className={`inline-flex rounded-full px-3 py-1 text-xs font-semibold ${styles[status] || 'bg-gray-500/20 text-gray-400'
                }`}
        >
            {status}
        </span>
    );
}
