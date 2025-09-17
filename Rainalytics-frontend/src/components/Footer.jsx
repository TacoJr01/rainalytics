const Footer = () => {
  const currentYear = new Date().getFullYear();
  const displayYear = currentYear === 2025 ? '2025' : `2025-${currentYear}`;

  return (
    <footer className="bg-gradient-to-r from-blue-900 to-purple-900 text-white border-t border-blue-700/30">
      <div className="max-w-7xl mx-auto py-8 px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {/* Brand section */}
          <div className="col-span-1">
            <div className="flex items-center">
              <div className="bg-gradient-to-br from-blue-500 to-purple-600 rounded-lg p-2 mr-2 shadow-md">
                <svg className="h-6 w-6 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} 
                    d="M3 15a4 4 0 004 4h9a5 5 0 10-.1-9.999 5.002 5.002 0 10-9.78 2.096A4.001 4.001 0 003 15z" />
                </svg>
              </div>
              <span className="text-xl font-semibold bg-clip-text text-transparent bg-gradient-to-r from-blue-200 to-purple-200">
                RainHarvest
              </span>
            </div>
            <p className="mt-4 text-blue-200 text-sm">
              Transform rainwater into a sustainable resource with our precision calculator and personalized solutions.
            </p>
          </div>

          {/* Links section */}
          <div className="col-span-1 md:col-span-2">
            <div className="grid grid-cols-2 md:grid-cols-3 gap-8">
              <div>
                <h3 className="text-sm font-semibold text-blue-100 uppercase tracking-wider">Solutions</h3>
                <ul className="mt-4 space-y-2">
                  <li><a href="/calculate" className="text-blue-200 hover:text-white transition-colors duration-200">Calculator</a></li>
                  <li><a href="/dashboard" className="text-blue-200 hover:text-white transition-colors duration-200">Dashboard</a></li>
                  <li><a href="/guide" className="text-blue-200 hover:text-white transition-colors duration-200">Guidance</a></li>
                </ul>
              </div>
              <div>
                <h3 className="text-sm font-semibold text-blue-100 uppercase tracking-wider">Support</h3>
                <ul className="mt-4 space-y-2">
                  <li><a href="/help" className="text-blue-200 hover:text-white transition-colors duration-200">Help Center</a></li>
                  <li><a href="/contact" className="text-blue-200 hover:text-white transition-colors duration-200">Contact Us</a></li>
                  <li><a href="/status" className="text-blue-200 hover:text-white transition-colors duration-200">System Status</a></li>
                </ul>
              </div>
              <div>
                <h3 className="text-sm font-semibold text-blue-100 uppercase tracking-wider">Company</h3>
                <ul className="mt-4 space-y-2">
                  <li><a href="/about" className="text-blue-200 hover:text-white transition-colors duration-200">About</a></li>
                  <li><a href="/blog" className="text-blue-200 hover:text-white transition-colors duration-200">Blog</a></li>
                  <li><a href="/careers" className="text-blue-200 hover:text-white transition-colors duration-200">Careers</a></li>
                </ul>
              </div>
            </div>
          </div>
        </div>
        
        {/* Bottom section */}
        <div className="mt-8 pt-8 border-t border-blue-700/30 flex flex-col md:flex-row justify-between items-center">
          <p className="text-blue-200 text-sm">
            © {displayYear} RainHarvest. All rights reserved.
          </p>
          <div className="mt-4 md:mt-0 flex space-x-6">
            <a href="/privacy" className="text-blue-200 hover:text-white text-sm transition-colors duration-200">
              Privacy Policy
            </a>
            <a href="/terms" className="text-blue-200 hover:text-white text-sm transition-colors duration-200">
              Terms of Service
            </a>
            <a href="/sitemap" className="text-blue-200 hover:text-white text-sm transition-colors duration-200">
              Sitemap
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;