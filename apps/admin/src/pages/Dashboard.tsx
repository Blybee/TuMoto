import {
    Bike,
    MapPin,
    DollarSign,
    ClipboardCheck,
    CheckCircle
} from 'lucide-react';

export default function Dashboard() {
    const stats = [
        { label: 'Conductores Activos', value: '156', change: '+12%', icon: Bike },
        { label: 'Viajes Hoy', value: '1,234', change: '+8%', icon: MapPin },
        { label: 'Comisiones Hoy', value: 'S/ 456.80', change: '+15%', icon: DollarSign },
        { label: 'Pendientes Verificación', value: '23', change: '-5%', icon: ClipboardCheck },
    ];

    return (
        <div className="space-y-8">
            {/* Header */}
            <div>
                <h1 className="text-3xl font-bold text-white">Dashboard</h1>
                <p className="text-gray-400 mt-1">Resumen operativo de TuMoto</p>
            </div>

            {/* Stats Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                {stats.map((stat) => (
                    <div key={stat.label} className="card hover:border-tumoto-primary/30 transition-colors">
                        <div className="flex items-start justify-between">
                            <div>
                                <p className="text-gray-400 text-sm">{stat.label}</p>
                                <p className="text-2xl font-bold text-white mt-1">{stat.value}</p>
                                <p className={`text-sm mt-2 ${stat.change.startsWith('+') ? 'text-green-400' : 'text-red-400'}`}>
                                    {stat.change} vs ayer
                                </p>
                            </div>
                            <div className="p-3 bg-tumoto-surface-light rounded-xl">
                                <stat.icon className="w-6 h-6 text-tumoto-primary" />
                            </div>
                        </div>
                    </div>
                ))}
            </div>

            {/* Recent Activity */}
            <div className="card">
                <h2 className="text-xl font-semibold text-white mb-4">Actividad Reciente</h2>
                <div className="space-y-4">
                    {[1, 2, 3, 4, 5].map((i) => (
                        <div key={i} className="flex items-center gap-4 py-3 border-b border-tumoto-border last:border-0">
                            <div className="w-10 h-10 bg-tumoto-surface-light rounded-full flex items-center justify-center">
                                <CheckCircle className="w-5 h-5 text-tumoto-primary" />
                            </div>
                            <div className="flex-1">
                                <p className="text-white text-sm">Nuevo conductor verificado</p>
                                <p className="text-gray-400 text-xs">Juan Pérez - ABC-123</p>
                            </div>
                            <span className="text-gray-400 text-xs">Hace {i * 5} min</span>
                        </div>
                    ))}
                </div>
            </div>
        </div>
    );
}
