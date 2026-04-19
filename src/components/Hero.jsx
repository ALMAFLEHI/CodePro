export default function Hero() {
  return (
    // Hero Section - Main landing area with headline and call-to-action
    <section className="min-h-screen flex items-center justify-center relative">
      
      {/* Background gradient overlay */}
      <div className="absolute inset-0 bg-gradient-to-br from-slate-950 via-slate-900 to-slate-950"></div>
      
      {/* Hero content container */}
      <div className="relative z-10 text-center px-4 sm:px-6 lg:px-8">
        
        {/* Main headline */}
        <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold text-white mb-6">
          <span className="block">Build Modern</span>
          <span className="block text-blue-400">Web Experiences</span>
        </h1>
        
        {/* Subheading/description */}
        <p className="text-lg sm:text-xl md:text-2xl text-gray-300 mb-8 max-w-3xl mx-auto">
          Create stunning, responsive websites with cutting-edge technology and modern design principles
        </p>
        
        {/* Call-to-action buttons */}
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <button className="px-8 py-3 bg-blue-500 hover:bg-blue-600 text-white font-semibold rounded-lg transition-colors duration-200">
            Get Started
          </button>
          <button className="px-8 py-3 border border-gray-600 hover:border-gray-500 text-white font-semibold rounded-lg transition-colors duration-200">
            Learn More
          </button>
        </div>
        
      </div>
      
      {/* Scroll indicator */}
      <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 text-gray-400 animate-bounce">
        <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 14l-7 7m0 0l-7-7m7 7V3" />
        </svg>
      </div>
      
    </section>
  );
}