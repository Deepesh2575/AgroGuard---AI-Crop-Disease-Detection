import { Sprout, Globe, User } from 'lucide-react'

export function Navbar() {
    return (
        <nav className="w-full bg-white px-8 py-4 flex justify-between items-center shadow-sm fixed top-0 z-50">
            {/* Brand */}
            <div className="flex items-center gap-2">
                <div className="w-10 h-10 rounded-lg bg-green-100 flex items-center justify-center text-fasal-primary">
                    <Sprout className="w-6 h-6" />
                </div>
                <h1 className="text-xl font-display font-bold text-gray-800 tracking-tight">Fasal Mitra</h1>
            </div>

            {/* Center Links */}
            <div className="hidden md:flex items-center gap-10 font-medium text-gray-600">
                <a href="#" className="text-fasal-primary font-semibold">Home</a> {/* Active State */}
                <a href="#" className="hover:text-fasal-primary transition-colors">Dashboard</a>
                <a href="#" className="hover:text-fasal-primary transition-colors">Detection</a>
                <a href="#" className="hover:text-fasal-primary transition-colors">Teleconsulting</a>
            </div>

            {/* Right Actions */}
            <div className="flex items-center gap-4">
                <button className="flex items-center justify-center w-10 h-10 rounded-full border border-gray-200 text-gray-600 hover:border-fasal-primary hover:text-fasal-primary transition-all">
                    <span className="text-xs font-bold">EN</span>
                </button>
                <button className="flex items-center justify-center w-10 h-10 rounded-full bg-orange-400 text-white font-bold shadow-md hover:bg-orange-500 transition-colors">
                    JD
                </button>
            </div>
        </nav>
    )
}
