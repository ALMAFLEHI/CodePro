import { Menu } from 'lucide-react'

export default function Navbar() {
  return (
    <nav className="fixed top-0 w-full z-50 transition-all duration-300 bg-slate-950/20 backdrop-blur-sm">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-14 sm:h16 md:h-20">
            <div className="flex items-center gap-x-1 group cursor-pointer">
                <div>
                    <img src="/logo.png"
                    alt="CodeByMohammed"
                    className="w-10 h-10 sm:w-10 sm:h-10"
                    />
                </div>   
                <span className="text-lg sm:text-xl md:text-2xl font-medium">
                    <span className="text-white">Almaflehi</span>
                    <span className="text-blue-400">Code</span>
                </span>
            </div>

            {/*Nav Links */}
            <div className="flex items-center space-x-6 lg:space-x8">
                <a href="#" className="text-gray-300 hover:text-white text-sm lg:text-base">Home</a>
                <a href="#" className="text-gray-300 hover:text-white text-sm lg:text-base">About</a>
                <a href="#" className="text-gray-300 hover:text-white text-sm lg:text-base">Services</a>
                <a href="#" className="text-gray-300 hover:text-white text-sm lg:text-base">Contact</a>
            </div>

            <button>
                <Menu />
            </button>
        </div>
      </div>
    </nav>
  );
}