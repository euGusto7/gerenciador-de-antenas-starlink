'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { api } from '../../../../services/api';

export default function NewStarlink() {
    const router = useRouter();

    const [form, setForm] = useState({
        serial: '',
        status: 'ATIVO',
        latitude: '',
        longitude: '',
        responsible: '',
        value: '',
    });

    function handleChange(
        e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>
    ) {
        setForm({ ...form, [e.target.name]: e.target.value });
    }

    async function handleSubmit(e: React.FormEvent) {
        e.preventDefault();

        await api.post('/starlinks', {
            serial: form.serial,
            status: form.status,
            latitude: Number(form.latitude),
            longitude: Number(form.longitude),
            responsible: form.responsible,
            value: Number(form.value),
        });

        router.push('/starlinks');
    }

    return (
        <div className="flex min-h-[calc(100vh-80px)] items-center justify-center bg-gradient-to-br from-black via-[#0b0f1a] to-black px-4">
            <form
                onSubmit={handleSubmit}
                className="w-full max-w-2xl rounded-2xl border border-white/10 bg-[#0e1320] p-10 shadow-2xl"
            >
                {/* Header */}
                <div className="mb-8">
                    <h1 className="text-3xl font-bold tracking-tight">
                        Registrar Starlink
                    </h1>
                    <p className="mt-1 text-sm text-gray-400">
                        Cadastro de antena Starlink e localização geográfica.
                    </p>
                </div>

                {/* Campos */}
                <div className="grid grid-cols-2 gap-6">
                    <Input
                        label="Etiqueta"
                        name="serial"
                        placeholder="Starlink-1"
                        onChange={handleChange}
                    />

                    <Select label="Status" name="status" onChange={handleChange}>
                        <option value="ATIVO">Ativo</option>
                        <option value="PENDENTE">Pendente</option>
                        <option value="CANCELADO">Cancelado</option>
                        <option value="INATIVO">Inativo</option>
                    </Select>

                    <Input
                        label="Latitude"
                        name="latitude"
                        placeholder="-23.5505"
                        onChange={handleChange}
                    />

                    <Input
                        label="Longitude"
                        name="longitude"
                        placeholder="-46.6333"
                        onChange={handleChange}
                    />

                    <Input
                        label="Responsável"
                        name="responsible"
                        placeholder="Nome do responsável"
                        onChange={handleChange}
                    />

                    <Input
                        label="Valor"
                        name="value"
                        placeholder="1000"
                        onChange={handleChange}
                    />
                </div>

                {/* Ações */}
                <div className="mt-10 flex justify-between">
                    <button
                        type="button"
                        onClick={() => router.back()}
                        className="text-sm text-gray-400 hover:text-white"
                    >
                        ← Voltar
                    </button>

                    <button
                        type="submit"
                        className="text-sm text-gray-400 hover:text-white"
                    >
                        Salvar →
                    </button>
                </div>
            </form>
        </div>
    );
}

/* INPUT */
function Input({
    label,
    ...props
}: {
    label: string;
} & React.InputHTMLAttributes<HTMLInputElement>) {
    return (
        <div className="space-y-2">
            <label className="text-xs font-semibold uppercase tracking-wide text-gray-400">
                {label}
            </label>
            <input
                {...props}
                className="w-full rounded-lg border border-white/10 bg-black/40 px-4 py-3 text-sm text-white placeholder-gray-500 focus:border-blue-500 focus:outline-none focus:ring-2 focus:ring-blue-500/30"
                required
            />
        </div>
    );
}

/* SELECT */
function Select({
    label,
    children,
    ...props
}: {
    label: string;
    children: React.ReactNode;
} & React.SelectHTMLAttributes<HTMLSelectElement>) {
    return (
        <div className="space-y-2">
            <label className="text-xs font-semibold uppercase tracking-wide text-gray-400">
                {label}
            </label>
            <select
                {...props}
                className="w-full rounded-lg border border-white/10 bg-black/40 px-4 py-3 text-sm text-white focus:border-blue-500 focus:outline-none focus:ring-2 focus:ring-blue-500/30"
            >
                {children}
            </select>
        </div>
    );
}
