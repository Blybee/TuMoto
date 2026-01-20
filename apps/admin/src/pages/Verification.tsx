import { useState } from 'react';
import { User, Phone, Check, X } from 'lucide-react';

export default function Verification() {
    const [filter, setFilter] = useState<'pending' | 'approved' | 'rejected'>('pending');

    const pendingDrivers = [
        { id: '1', name: 'Carlos Mendoza', plate: 'ABC-123', phone: '987654321', submittedAt: '2026-01-19' },
        { id: '2', name: 'Luis García', plate: 'XYZ-789', phone: '912345678', submittedAt: '2026-01-19' },
        { id: '3', name: 'Miguel Torres', plate: 'DEF-456', phone: '998877665', submittedAt: '2026-01-18' },
    ];

    return (
        <div className="space-y-8">
            {/* Header */}
            <div className="flex items-center justify-between">
                <div>
                    <h1 className="text-3xl font-bold text-white">Verificación de Documentos</h1>
                    <p className="text-gray-400 mt-1">Revisa y aprueba los documentos de nuevos conductores</p>
                </div>
                <div className="flex gap-2">
                    {(['pending', 'approved', 'rejected'] as const).map((status) => (
                        <button
                            key={status}
                            onClick={() => setFilter(status)}
                            className={`px-4 py-2 rounded-lg text-sm font-medium transition-colors ${filter === status
                                    ? 'bg-tumoto-primary text-tumoto-background'
                                    : 'bg-tumoto-surface text-gray-400 hover:text-white'
                                }`}
                        >
                            {status === 'pending' && 'Pendientes'}
                            {status === 'approved' && 'Aprobados'}
                            {status === 'rejected' && 'Rechazados'}
                        </button>
                    ))}
                </div>
            </div>

            {/* Driver Cards */}
            <div className="grid grid-cols-1 lg:grid-cols-2 xl:grid-cols-3 gap-6">
                {pendingDrivers.map((driver) => (
                    <div key={driver.id} className="card hover:border-tumoto-primary/30 transition-colors">
                        <div className="flex items-start gap-4">
                            <div className="w-16 h-16 bg-tumoto-surface-light rounded-xl flex items-center justify-center">
                                <User className="w-8 h-8 text-gray-400" />
                            </div>
                            <div className="flex-1">
                                <h3 className="text-white font-semibold">{driver.name}</h3>
                                <p className="text-tumoto-primary text-sm font-mono">{driver.plate}</p>
                                <p className="text-gray-400 text-xs mt-1 flex items-center gap-1">
                                    <Phone className="w-3 h-3" /> {driver.phone}
                                </p>
                            </div>
                        </div>

                        {/* Documents Preview */}
                        <div className="mt-4 grid grid-cols-4 gap-2">
                            {['Perfil', 'DNI', 'Licencia', 'SOAT'].map((doc) => (
                                <div
                                    key={doc}
                                    className="aspect-square bg-tumoto-surface-light rounded-lg flex items-center justify-center text-xs text-gray-400 cursor-pointer hover:border hover:border-tumoto-primary/50"
                                >
                                    {doc}
                                </div>
                            ))}
                        </div>

                        {/* Actions */}
                        <div className="mt-4 flex gap-2">
                            <button className="flex-1 btn-primary text-sm py-2 flex items-center justify-center gap-2">
                                <Check className="w-4 h-4" /> Aprobar
                            </button>
                            <button className="flex-1 btn-danger text-sm py-2 flex items-center justify-center gap-2">
                                <X className="w-4 h-4" /> Rechazar
                            </button>
                        </div>

                        <p className="text-gray-500 text-xs mt-3 text-center">
                            Enviado: {driver.submittedAt}
                        </p>
                    </div>
                ))}
            </div>
        </div>
    );
}
