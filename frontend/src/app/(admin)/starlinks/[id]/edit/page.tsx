'use client';

import { useEffect, useState } from 'react';
import { useRouter, useParams } from 'next/navigation';
import { api } from '../../../../../services/api';

export default function EditStarlink() {
    const router = useRouter();
    const { id } = useParams();

    const [form, setForm] = useState({
        serial: '',
        status: 'ATIVO',
        latitude: '',
        longitude: '',
        responsible: '',
        value: '',
    });

    const inputClass =
    "w-full rounded-lg bg-black/40 border border-white/10 px-4 py-3 text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-500";


    useEffect(() => {
        api.get(`/starlinks/${id}`).then(res => {
            const s = res.data;
            setForm({
                serial: s.serial,
                status: s.status,
                latitude: s.latitude?.toString() || '',
                longitude: s.longitude?.toString() || '',
                responsible: s.responsible || '',
                value: s.value?.toString() || '',
            });
        });
    }, [id]);

    function handleChange(e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) {
        setForm({ ...form, [e.target.name]: e.target.value });
    }

    async function handleSubmit(e: React.FormEvent) {
        e.preventDefault();

        const latitude = parseFloat(form.latitude);
        const longitude = parseFloat(form.longitude);

        if (isNaN(latitude) || isNaN(longitude)) {
            alert('Latitude e Longitude precisam ser números válidos');
            return;
        }

        await api.put(`/starlinks/${id}`, {
            serial: form.serial,
            status: form.status,
            latitude,
            longitude,
            responsible: form.responsible || '-',
            value: form.value ? Number(form.value) : 0,
        });

        router.push('/starlinks');
    }

    return (
        <div className="flex justify-center p-8 min-h-screen bg-gradient-to-br from-black via-[#0b0f1a] to-black">
            <form
                onSubmit={handleSubmit}
                className="w-full max-w-3xl bg-[#0e1320] rounded-2xl p-10 shadow-2xl space-y-8"
            >
                <h1 className="text-3xl font-bold text-white">Editar Starlink</h1>
                <p className="text-gray-400">Atualização de antena Starlink.</p>

                <div className="grid grid-cols-2 gap-6">
                    <Field label="Etiqueta">
                        <input
                            name="serial"
                            value={form.serial}
                            onChange={handleChange}
                            placeholder="Serial"
                            required
                            className="w-full rounded-lg bg-black/40 border border-white/10 px-4 py-3 text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-500"
                        />
                    </Field>

                    <Field label="Status">
                        <select name="status" value={form.status} onChange={handleChange} className={inputClass}>
                            <option value="ATIVO">Ativo</option>
                            <option value="PENDENTE">Pendente</option>
                            <option value="CANCELADO">Cancelado</option>
                            <option value="INATIVO">Inativo</option>
                        </select>
                    </Field>

                    <Field label="Latitude">
                        <input
                            name="latitude"
                            value={form.latitude}
                            onChange={handleChange}
                            placeholder="-23.5505"
                            required
                            className="w-full rounded-lg bg-black/40 border border-white/10 px-4 py-3 text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-500"
                        />
                    </Field>

                    <Field label="Longitude">
                        <input
                            name="longitude"
                            value={form.longitude}
                            onChange={handleChange}
                            placeholder="-46.6333"
                            required
                            className="w-full rounded-lg bg-black/40 border border-white/10 px-4 py-3 text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-500"
                        />
                    </Field>

                    <Field label="Responsável">
                        <input
                            name="responsible"
                            value={form.responsible}
                            onChange={handleChange}
                            placeholder="Nome do responsável"
                            className="w-full rounded-lg bg-black/40 border border-white/10 px-4 py-3 text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-500"
                        />
                    </Field>

                    <Field label="Valor Mensal">
                        <input
                            name="value"
                            value={form.value}
                            onChange={handleChange}
                            placeholder="1000"
                            type="number"
                            className="w-full rounded-lg bg-black/40 border border-white/10 px-4 py-3 text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-500"
                        />
                    </Field>
                </div>

                <div className="flex justify-end gap-4 mt-6">
                    <button
                        type="button"
                        onClick={() => router.back()}
                        className="px-6 py-2 rounded-lg border border-gray-600 text-gray-400 hover:bg-gray-700/50 transition"
                    >
                        Cancelar
                    </button>

                    <button
                        type="submit"
                        className="px-6 py-2 rounded-lg bg-starlink-blue text-white font-semibold hover:opacity-90 transition"
                    >
                        Salvar
                    </button>
                </div>
            </form>
        </div>
    );
}

/* Campo reutilizável */
function Field({ label, children }: { label: string; children: React.ReactNode }) {
    return (
        <div className="flex flex-col space-y-2">
            <label className="text-sm font-semibold text-gray-400 uppercase">{label}</label>
            {children}
        </div>
    );
}

/* Inputs e selects padrão */
const inputClass = `w-full rounded-lg border border-white/20 bg-black/40 px-4 py-3 text-sm text-white placeholder-gray-500
focus:border-blue-500 focus:outline-none focus:ring-2 focus:ring-blue-500/30`;

Field.prototype['input'] = (props: any) => <input {...props} className={inputClass} />;
Field.prototype['select'] = (props: any) => <select {...props} className={inputClass} />;
