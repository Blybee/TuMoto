import { Outlet, NavLink } from 'react-router-dom';
import {
    LayoutDashboard,
    ClipboardCheck,
    Bike,
    MapPin,
    LogOut,
    User
} from 'lucide-react';

const navItems = [
    { path: '/dashboard', label: 'Dashboard', icon: LayoutDashboard },
    { path: '/verification', label: 'Verificación', icon: ClipboardCheck },
    { path: '/mototaxistas', label: 'Mototaxistas', icon: Bike },
    { path: '/zones', label: 'Zonas', icon: MapPin },
];

export default function Layout() {
    return (
        <div className="min-h-screen flex bg-tumoto-background">
            {/* Sidebar */}
            <aside className="w-64 bg-tumoto-surface border-r border-tumoto-border p-4 flex flex-col">
                {/* Logo */}
                <div className="flex items-center gap-3 px-4 py-4 mb-6">
                    <div className="w-10 h-10 bg-tumoto-primary rounded-xl flex items-center justify-center">
                        <span className="text-tumoto-background font-bold text-xl">T</span>
                    </div>
                    <div>
                        <h1 className="text-xl font-bold text-white">TuMoto</h1>
                        <p className="text-xs text-gray-400">Panel Admin</p>
                    </div>
                </div>

                {/* Navigation */}
                <nav className="flex-1 space-y-1">
                    {navItems.map((item) => (
                        <NavLink
                            key={item.path}
                            to={item.path}
                            className={({ isActive }) =>
                                isActive ? 'sidebar-link-active' : 'sidebar-link'
                            }
                        >
                            <item.icon className="w-5 h-5" />
                            <span>{item.label}</span>
                        </NavLink>
                    ))}
                </nav>

                {/* User Section */}
                <div className="border-t border-tumoto-border pt-4 mt-4">
                    <div className="flex items-center gap-3 px-4 py-2">
                        <div className="w-10 h-10 bg-tumoto-surface-light rounded-full flex items-center justify-center">
                            <User className="w-5 h-5 text-tumoto-primary" />
                        </div>
                        <div className="flex-1">
                            <p className="text-sm font-medium text-white">Admin</p>
                            <p className="text-xs text-gray-400">admin@tumoto.pe</p>
                        </div>
                        <button className="p-2 hover:bg-tumoto-surface-light rounded-lg transition-colors">
                            <LogOut className="w-4 h-4 text-gray-400" />
                        </button>
                    </div>
                </div>
            </aside>

            {/* Main Content */}
            <main className="flex-1 p-8 overflow-auto">
                <Outlet />
            </main>
        </div>
    );
}
