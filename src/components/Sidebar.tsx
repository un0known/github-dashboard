// components/Sidebar.tsx
export default function Sidebar() {
    return (
        <div className="w-64 h-screen bg-zinc-900 border-r border-zinc-800 p-4">
            <h1 className="text-xl font-bold text-white mb-6">DevDash</h1>

            <nav className="space-y-3 text-zinc-400">
                <p className="hover:text-white cursor-pointer">Dashboard</p>
                <p className="hover:text-white cursor-pointer">Repositories</p>
                <p className="hover:text-white cursor-pointer">Stars</p>
                <p className="hover:text-white cursor-pointer">Profile</p>
            </nav>
        </div>
    );
}