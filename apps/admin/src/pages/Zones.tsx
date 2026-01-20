import { useState } from 'react';
import { Search, MapPin, Download, Map, Pencil, Check } from 'lucide-react';

interface ColloquialLocation {
    id: string;
    label: string;
    coordinates: { lat: number; lng: number };
    district: string;
    usageCount: number;
    createdBy: string;
    createdAt: string;
    isOfficial: boolean;
}

export default function Zones() {
    const [search, setSearch] = useState('');
    const [districtFilter, setDistrictFilter] = useState('');

    const locations: ColloquialLocation[] = [
        { id: '1', label: 'La Cachina', coordinates: { lat: -12.0464, lng: -77.0428 }, district: 'Cercado de Lima', usageCount: 156, createdBy: 'usuario123', createdAt: '2026-01-15', isOfficial: true },
        { id: '2', label: 'El Hueco', coordinates: { lat: -12.0520, lng: -77.0310 }, district: 'Cercado de Lima', usageCount: 89, createdBy: 'usuario456', createdAt: '2026-01-16', isOfficial: false },
        { id: '3', label: 'Polvos Azules', coordinates: { lat: -12.0560, lng: -77.0250 }, district: 'La Victoria', usageCount: 234, createdBy: 'usuario789', createdAt: '2026-01-14', isOfficial: true },
        { id: '4', label: 'Metro de Chorrillos', coordinates: { lat: -12.1750, lng: -77.0150 }, district: 'Chorrillos', usageCount: 45, createdBy: 'usuario012', createdAt: '2026-01-18', isOfficial: false },
        { id: '5', label: 'Paradero del Tajo', coordinates: { lat: -12.0890, lng: -77.0020 }, district: 'San Juan de Lurigancho', usageCount: 78, createdBy: 'usuario345', createdAt: '2026-01-17', isOfficial: false },
    ];

    const districts = [...new Set(locations.map(l => l.district))];

    const filteredLocations = locations.filter(l => {
        const matchesSearch = l.label.toLowerCase().includes(search.toLowerCase());
        const matchesDistrict = !districtFilter || l.district === districtFilter;
        return matchesSearch && matchesDistrict;
    });

    return (
        <div className="space-y-6">
            {/* Header */}
            <div>
                <h1 className="text-3xl font-bold text-white">Zonas Coloquiales</h1>
                <p className="text-gray-400 mt-1">Ubicaciones guardadas con nombres locales</p>
            </div>

            {/* Filters */}
            <div className="flex flex-wrap gap-4 items-center">
                <div className="relative">
                    <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
                    <input
                        type="text"
                        placeholder="Buscar etiqueta..."
                        value={search}
                        onChange={(e) => setSearch(e.target.value)}
                        className="input pl-10 max-w-xs"
                    />
                </div>
                <select
                    value={districtFilter}
                    onChange={(e) => setDistrictFilter(e.target.value)}
                    className="input max-w-xs cursor-pointer"
                >
                    <option value="">Todos los distritos</option>
                    {districts.map((d) => (
                        <option key={d} value={d}>{d}</option>
                    ))}
                </select>
                <div className="flex-1" />
                <button className="btn-secondary text-sm flex items-center gap-2">
                    <Download className="w-4 h-4" /> Exportar CSV
                </button>
            </div>

            {/* Table */}
            <div className="card overflow-hidden p-0">
                <table className="w-full">
                    <thead>
                        <tr className="bg-tumoto-surface-light">
                            <th className="text-left text-gray-400 text-sm font-medium px-6 py-4">Etiqueta</th>
                            <th className="text-left text-gray-400 text-sm font-medium px-6 py-4">Coordenadas</th>
                            <th className="text-left text-gray-400 text-sm font-medium px-6 py-4">Distrito</th>
                            <th className="text-left text-gray-400 text-sm font-medium px-6 py-4">Usos</th>
                            <th className="text-center text-gray-400 text-sm font-medium px-6 py-4">Oficial</th>
                            <th className="text-center text-gray-400 text-sm font-medium px-6 py-4">Acciones</th>
                        </tr>
                    </thead>
                    <tbody>
                        {filteredLocations.map((location) => (
                            <tr key={location.id} className="border-t border-tumoto-border hover:bg-tumoto-surface-light/50">
                                <td className="px-6 py-4">
                                    <span className="text-white font-medium flex items-center gap-2">
                                        <MapPin className="w-4 h-4 text-tumoto-primary" /> {location.label}
                                    </span>
                                </td>
                                <td className="px-6 py-4">
                                    <span className="text-gray-400 font-mono text-sm">
                                        {location.coordinates.lat.toFixed(4)}, {location.coordinates.lng.toFixed(4)}
                                    </span>
                                </td>
                                <td className="px-6 py-4 text-gray-400">{location.district}</td>
                                <td className="px-6 py-4">
                                    <span className="text-tumoto-primary font-semibold">{location.usageCount}</span>
                                </td>
                                <td className="px-6 py-4 text-center">
                                    {location.isOfficial ? (
                                        <span className="inline-flex items-center gap-1 px-2 py-1 bg-green-500/20 text-green-400 rounded-full text-xs">
                                            <Check className="w-3 h-3" /> Oficial
                                        </span>
                                    ) : (
                                        <span className="inline-flex items-center gap-1 px-2 py-1 bg-gray-500/20 text-gray-400 rounded-full text-xs">
                                            Pendiente
                                        </span>
                                    )}
                                </td>
                                <td className="px-6 py-4 text-center">
                                    <div className="flex items-center justify-center gap-2">
                                        <button className="p-2 hover:bg-tumoto-surface-light rounded-lg transition-colors" title="Ver en mapa">
                                            <Map className="w-4 h-4 text-gray-400" />
                                        </button>
                                        <button className="p-2 hover:bg-tumoto-surface-light rounded-lg transition-colors" title="Editar">
                                            <Pencil className="w-4 h-4 text-gray-400" />
                                        </button>
                                        {!location.isOfficial && (
                                            <button className="p-2 hover:bg-green-500/20 rounded-lg transition-colors" title="Aprobar">
                                                <Check className="w-4 h-4 text-green-400" />
                                            </button>
                                        )}
                                    </div>
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>
        </div>
    );
}
