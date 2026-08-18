import { Link, useNavigate, useLocation } from "react-router-dom";

const Footer = () => {
  const navigate = useNavigate();
  const location = useLocation();

  // Handle scroll to section on home page or navigate to home first
  const handleSectionClick = (sectionId: string, e: React.MouseEvent<HTMLAnchorElement>) => {
    e.preventDefault();

    if (location.pathname === "/") {
      // Already on home page, just scroll to section
      const element = document.getElementById(sectionId);
      if (element) {
        element.scrollIntoView({ behavior: "smooth", block: "start" });
      }
    } else {
      // Navigate to home page with hash, then scroll
      navigate(`/#${sectionId}`);
      setTimeout(() => {
        const element = document.getElementById(sectionId);
        if (element) {
          element.scrollIntoView({ behavior: "smooth", block: "start" });
        }
      }, 100);
    }
  };

  return (
    <footer className="bg-[#997862] border-t border-border relative overflow-hidden">
      {/* Right Side Shadow Effect */}
      <div className="absolute top-0 right-0 w-1/3 h-full bg-gradient-to-l from-black/35 to-transparent pointer-events-none z-0"></div>

      <div className="max-w-[1400px] 3xl:max-w-none mx-auto px-6 md:px-12 lg:px-28 3xl:px-40 py-12 md:py-16 3xl:py-24 relative z-10">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 md:gap-10 lg:gap-16 3xl:gap-24">
          {/* Brand section */}
          <div className="md:col-span-1 lg:col-span-2 space-y-4 sm:space-y-6 md:space-y-6 lg:space-6 xl:space-6 2xl:space-6 md:pl-10 lg:pl-0">
            <Link to="/" className="inline-block">
              <img src="/favicon.svg" alt="VousVous" className="h-10 md:h-12 3xl:h-20 brightness-0 invert w-auto object-contain" />
            </Link>
            <p className="text-white max-w-sm 3xl:max-w-xl text-[11px] lg:text-[14px] xl:text-[14px] 2xl:text-[18px]  md:text-[12px] 3xl:text-[18px] 4xl:text-[20px] font-body leading-relaxed opacity-90">
              Design your dream dress with AI assistance. We bring your unique vision to life, crafting bespoke fashion just for you.
            </p>
          </div>

          {/* Links sections container for mobile stacking */}
          <div className="grid grid-cols-2 lg:grid-cols-3 gap-8 md:gap-8 lg:gap-4 md:col-span-1 lg:col-span-2">
            {/* Company Links */}
            <div className="md:pl-4 lg:pl-0">
              <h4 className="font-['Cinzel'] text-lg md:text-base lg:text-xl 3xl:text-3xl font-medium text-white mb-4">Company</h4>
              <ul className="space-y-2 sm:space-y-2 md:space-y-3 lg:space-y-4 xl:space-y-4 2xl:space-y-4">
                <li>
                  <a href="#how-it-works" onClick={(e) => handleSectionClick("how-it-works", e)} className="text-white/80 hover:text-white transition-colors text-[11px] md:text-[12px] lg:text-[13px] xl:text-[14px] 2xl:text-[18px] 3xl:text-[18px] 4xl:text-[20px] font-body ">
                    How It Works
                  </a>
                </li>
                <li>
                  <a href="#features" onClick={(e) => handleSectionClick("features", e)} className="text-white/80 hover:text-white transition-colors text-[11px] md:text-[12px] lg:text-[13px] xl:text-[14px] 2xl:text-[18px] 3xl:text-[18px] 4xl:text-[20px] font-body">
                    Features
                  </a>
                </li>
                {/* <li>
                  <a href="#cta" onClick={(e) => handleSectionClick("cta", e)} className="text-white/80 hover:text-white transition-colors text-sm md:text-[15px] lg:text-[17px] font-body">
                    Get Started
                  </a>
                </li> */}
              </ul>
            </div>

            {/* Legal Links */}
            <div>
              <h4 className="font-['Cinzel'] text-lg md:text-base lg:text-xl 3xl:text-3xl font-medium text-white mb-4">Legal</h4>

              <ul className="space-y-2 sm:space-y-2 md:space-y-3 lg:space-y-4 xl:space-y-4 2xl:space-y-4">
                <li>
                  <Link to="/privacy" className="text-white/80 hover:text-white transition-colors text-[11px] md:text-[12px] lg:text-[13px] xl:text-[14px] 2xl:text-[18px] 3xl:text-[18px] 4xl:text-[20px] font-body">
                    Privacy Policy
                  </Link>
                </li>
                <li>
                  <Link to="/terms" className="text-white/80 hover:text-white transition-colors text-[11px] md:text-[12px] lg:text-[13px] xl:text-[14px] 2xl:text-[18px] 3xl:text-[18px] 4xl:text-[20px] font-body">
                    Terms & Conditions
                  </Link>
                </li>
                {/* <li>
                  <Link to="/about" className="text-white/80 hover:text-white transition-colors text-[11px] md:text-[12px] lg:text-[13px] xl:text-[14px] 2xl:text-[18px] 3xl:text-[18px] 4xl:text-[20px] font-body">
                    About
                  </Link>
                </li> */}
              </ul>
            </div>

            {/* Contact Links */}
            <div className='md:pl-4 lg:pl-0'>
              <h4 className="font-['Cinzel'] text-lg md:text-base lg:text-xl 3xl:text-3xl font-semibold text-white mb-4">Contact</h4>

              <ul className="space-y-2 sm:space-y-2 md:space-y-3 lg:space-y-4 xl:space-y-4 2xl:space-y-4 ">
                <li>
                  <a href="mailto:info@vousvous.com" className="text-white/80 hover:text-white transition-colors text-[11px] md:text-[12px] lg:text-[13px] xl:text-[14px] 2xl:text-[18px] 3xl:text-[18px] 4xl:text-[20px] font-body">
                    info@vousvous.com
                  </a>
                </li>
              </ul>
            </div>
          </div>
        </div>

        {/* Bottom Section */}
        <div className="mt-8 pt-8 border-t border-white/10 flex flex-col md:flex-row justify-between items-center gap-6">
          <p className="text-[11px] md:ml-10 lg:ml-0 md:text-[12px] lg:text-[15px] xl:text-[14px] 2xl:text-[18px] 3xl:text-[18px] text-white/70 font-body order-2 md:order-1">
            © {new Date().getFullYear()} VousVous. All rights reserved.
          </p>
          <div className="flex items-center gap-6 3xl:gap-10 order-1 md:order-2">
            <a href="https://www.instagram.com/vousvous_fashion?igsh=MmowYjhwdnhqbm9u" className="text-white hover:text-white/70 transition-colors" aria-label="Instagram">
              <svg className="w-5 h-5 3xl:w-8 3xl:h-8" fill="currentColor" viewBox="0 0 24 24">
                <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z" />
              </svg>
            </a>
            <a href="#" className="text-white hover:text-white/70 transition-colors" aria-label="Twitter">
              <svg className="w-5 h-5 3xl:w-8 3xl:h-8" fill="currentColor" viewBox="0 0 24 24">
                <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
              </svg>
            </a>
            <a href="#" className="text-white hover:text-white/70 transition-colors" aria-label="Pinterest">
              <svg className="w-5 h-5 3xl:w-8 3xl:h-8" fill="currentColor" viewBox="0 0 24 24">
                <path d="M12 0c-6.627 0-12 5.372-12 12 0 5.084 3.163 9.426 7.627 11.174-.105-.949-.2-2.405.042-3.441.218-.937 1.407-5.965 1.407-5.965s-.359-.719-.359-1.782c0-1.668.967-2.914 2.171-2.914 1.023 0 1.518.769 1.518 1.69 0 1.029-.655 2.568-.994 3.995-.283 1.194.599 2.169 1.777 2.169 2.133 0 3.772-2.249 3.772-5.495 0-2.873-2.064-4.882-5.012-4.882-3.414 0-5.418 2.561-5.418 5.207 0 1.031.397 2.138.893 2.738.098.119.112.224.083.345l-.333 1.36c-.053.22-.174.267-.402.161-1.499-.698-2.436-2.889-2.436-4.649 0-3.785 2.75-7.262 7.929-7.262 4.163 0 7.398 2.967 7.398 6.931 0 4.136-2.607 7.464-6.227 7.464-1.216 0-2.359-.631-2.75-1.378l-.748 2.853c-.271 1.043-1.002 2.35-1.492 3.146 1.124.347 2.317.535 3.554.535 6.627 0 12-5.373 12-12 0-6.628-5.373-12-12-12z" />
              </svg>
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;

