import { useState } from 'react';
import { Search, User, Phone, ToggleLeft, ToggleRight } from 'lucide-react';

interface Driver {
    id: string;
    name: string;
    plate: string;
    phone: string;
    pendingCommission: number;
    tripsToday: number;
    isEnabled: boolean;
    photoUrl?: string;
}

export default function Mototaxistas() {
    const [search, setSearch] = useState('');
    const [filter, setFilter] = useState<'all' | 'enabled' | 'disabled' | 'debt'>('all');

    const [drivers, setDrivers] = useState<Driver[]>([
        { id: '1', name: 'Carlos Mendoza', plate: 'ABC-123', phone: '987654321', pendingCommission: 0, tripsToday: 12, isEnabled: true },
        { id: '2', name: 'Luis García', plate: 'XYZ-789', phone: '912345678', pendingCommission: 2.40, tripsToday: 8, isEnabled: false },
        { id: '3', name: 'Miguel Torres', plate: 'DEF-456', phone: '998877665', pendingCommission: 0, tripsToday: 15, isEnabled: true },
        { id: '4', name: 'Pedro Rojas', plate: 'GHI-012', phone: '933445566', pendingCommission: 1.80, tripsToday: 6, isEnabled: true },
        { id: '5', name: 'José Vargas', plate: 'JKL-345', phone: '955667788', pendingCommission: 0, tripsToday: 0, isEnabled: false },
    ]);

    const toggleDriver = (id: string) => {
        setDrivers(drivers.map(d =>
            d.id === id ? { ...d, isEnabled: !d.isEnabled } : d
        ));
    };

    const filteredDrivers = drivers.filter(d => {
        const matchesSearch = d.name.toLowerCase().includes(search.toLowerCase()) ||
            d.plate.toLowerCase().includes(search.toLowerCase());
        const matchesFilter = filter === 'all' ||
            (filter === 'enabled' && d.isEnabled) ||
            (filter === 'disabled' && !d.isEnabled) ||
            (filter === 'debt' && d.pendingCommission > 0);
        return matchesSearch && matchesFilter;
    });

    return (
        <div className="space-y-6">
            {/* Header */}
            <div>
                <h1 className="text-3xl font-bold text-white">Mototaxistas</h1>
                <p className="text-gray-400 mt-1">Gestiona la habilitación de conductores</p>
            </div>

            {/* Filters */}
            <div className="flex flex-wrap gap-4 items-center">
                <div className="relative">
                    <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
                    <input
                        type="text"
                        placeholder="Buscar por nombre o placa..."
                        value={search}
                        onChange={(e) => setSearch(e.target.value)}
                        className="input pl-10 max-w-xs"
                    />
                </div>
                <div className="flex gap-2">
                    {[
                        { value: 'all', label: 'Todos' },
                        { value: 'enabled', label: 'Habilitados' },
                        { value: 'disabled', label: 'Deshabilitados' },
                        { value: 'debt', label: 'Con deuda' },
                    ].map((opt) => (
                        <button
                            key={opt.value}
                            onClick={() => setFilter(opt.value as typeof filter)}
                            className={`px-4 py-2 rounded-lg text-sm font-medium transition-colors ${filter === opt.value
                                    ? 'bg-tumoto-primary text-tumoto-background'
                                    : 'bg-tumoto-surface text-gray-400 hover:text-white'
                                }`}
                        >
                            {opt.label}
                        </button>
                    ))}
                </div>
            </div>

            {/* Table */}
            <div className="card overflow-hidden p-0">
                <table className="w-full">
                    <thead>
                        <tr className="bg-tumoto-surface-light">
                            <th className="text-left text-gray-400 text-sm font-medium px-6 py-4">Conductor</th>
                            <th className="text-left text-gray-400 text-sm font-medium px-6 py-4">Placa</th>
                            <th className="text-left text-gray-400 text-sm font-medium px-6 py-4">Teléfono</th>
                            <th className="text-left text-gray-400 text-sm font-medium px-6 py-4">Comisión Pendiente</th>
                            <th className="text-left text-gray-400 text-sm font-medium px-6 py-4">Viajes Hoy</th>
                            <th className="text-center text-gray-400 text-sm font-medium px-6 py-4">Estado</th>
                        </tr>
                    </thead>
                    <tbody>
                        {filteredDrivers.map((driver) => (
                            <tr key={driver.id} className="border-t border-tumoto-border hover:bg-tumoto-surface-light/50">
                                <td className="px-6 py-4">
                                    <div className="flex items-center gap-3">
                                        <div className="w-10 h-10 bg-tumoto-surface-light rounded-full flex items-center justify-center">
                                            <User className="w-5 h-5 text-tumoto-primary" />
                                        </div>
                                        <span className="text-white font-medium">{driver.name}</span>
                                    </div>
                                </td>
                                <td className="px-6 py-4">
                                    <span className="text-tumoto-primary font-mono">{driver.plate}</span>
                                </td>
                                <td className="px-6 py-4">
                                    <span className="text-gray-400 flex items-center gap-1">
                                        <Phone className="w-3 h-3" /> {driver.phone}
                                    </span>
                                </td>
                                <td className="px-6 py-4">
                                    {driver.pendingCommission > 0 ? (
                                        <span className="text-red-400 font-medium">S/ {driver.pendingCommission.toFixed(2)}</span>
                                    ) : (
                                        <span className="text-green-400">S/ 0.00</span>
                                    )}
                                </td>
                                <td className="px-6 py-4 text-white">{driver.tripsToday}</td>
                                <td className="px-6 py-4 text-center">
                                    <button
                                        onClick={() => toggleDriver(driver.id)}
                                        className="inline-flex items-center"
                                    >
                                        {driver.isEnabled ? (
                                            <ToggleRight className="w-10 h-10 text-tumoto-primary" />
                                        ) : (
                                            <ToggleLeft className="w-10 h-10 text-gray-500" />
                                        )}
                                    </button>
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>
        </div>
    );
}
