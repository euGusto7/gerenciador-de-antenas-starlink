'use client';

import { useEffect, useState } from 'react';
import {
    BarChart,
    Bar,
    XAxis,
    YAxis,
    Tooltip,
    ResponsiveContainer,
} from 'recharts';
import { api } from '../../../services/api';

export default function Dashboard() {
    const [stats, setStats] = useState({
        total: 0,
        inativos: 0,
        ativos: 0,
        cancelados: 0,
        pendentes: 0,
    });

    const [chartData, setChartData] = useState<any[]>([]);

    useEffect(() => {
        api.get('/starlinks').then((res) => {
            const data = res.data;

            const total = data.length;
            const ativos = data.filter((s: any) => s.status === 'ATIVO').length;
            const inativos = data.filter((s: any) => s.status === 'INATIVO').length;
            const cancelados = data.filter((s: any) => s.status === 'CANCELADO').length;
            const pendentes = data.filter(
                (s: any) => s.status === 'PENDENTE'
            ).length;

            setStats({ total, ativos, inativos, pendentes, cancelados });

            setChartData([
                { name: 'Ativos', value: ativos },
                { name: 'Inativos', value: inativos },
                { name: 'Cancelados', value: cancelados },
                { name: 'Pendentes', value: pendentes }
            ]);
        });
    }, []);

    return (
        <div className="space-y-6">
            <h1 className="text-2xl font-bold">Dashboard</h1>

            {/* Cards */}
            <div className="grid grid-cols-3 gap-6">
                <Card title="Total Starlinks" value={stats.total} />
                <Card title="Ativos" value={stats.ativos} color="text-green-400" />
                <Card title="Inativos" value={stats.inativos} color="text-red-400" />
                <Card title="Cancelados" value={stats.cancelados} color="text-red-400" />
                <Card
                    title="Pendente"
                    value={stats.pendentes}
                    color="text-yellow-400"
                />
            </div>

            {/* Gráfico */}
            <div className="rounded-xl bg-starlink-gray p-6">
                <h2 className="mb-4 font-semibold">Status das Starlinks</h2>

                <div className="h-64">
                    <ResponsiveContainer width="100%" height="100%">
                        <BarChart data={chartData}>
                            <XAxis dataKey="name" />
                            <YAxis allowDecimals={false} />
                            <Tooltip />
                            <Bar dataKey="value" fill="#3b82f6" radius={[6, 6, 0, 0]} />
                        </BarChart>
                    </ResponsiveContainer>
                </div>
            </div>
        </div>
    );
}

/* Card reutilizável */
function Card({
    title,
    value,
    color = 'text-white',
}: {
    title: string;
    value: number;
    color?: string;
}) {
    return (
        <div className="rounded-xl bg-starlink-gray p-6">
            <p className="text-sm text-gray-400">{title}</p>
            <strong className={`text-3xl ${color}`}>{value}</strong>
        </div>
    );
}
