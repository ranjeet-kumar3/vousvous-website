import { useEffect, useState } from "react";
import { Link, useNavigate, useLocation } from "react-router-dom"
import Logo from "../assets/vousvouslogo.svg";
import logo2 from "../assets/vouslogo2.svg";
import logo3 from "../assets/linear black (1).svg";

const Header = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [hasScrolled, setHasScrolled] = useState(false);
  const navigate = useNavigate();
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => {
      setHasScrolled(window.scrollY > 12);
    };

    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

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
    setIsMenuOpen(false);
  };

  return (
    <header
      // className={`fixed top-0 left-0 right-0 z-50 transition-colors duration-300 ${hasScrolled || isMenuOpen
      //   ? "bg-background/100 backdrop-blur-md border-b border-border/60 shadow-sm"
      //   : "bg-transparent border-transparent"
      //   }`}
      className={`fixed top-0 left-0 right-0 z-50 transition-colors duration-300 bg-background/100 backdrop-blur-md border-b border-border/60 shadow-sm`}
    >
      <nav className="max-w-[1400px]  3xl:max-w-none mx-auto  px-4 min-[375px]:px-6 lg:px-12 3xl:px-40">
        {/* container-wide */}
        <div className="flex items-center justify-between  h-16 min-[375px]:h-20 3xl:h-[85px]">
          {/* Logo */}
          <a href="#hero" onClick={(e) => handleSectionClick("hero", e)} className="flex-shrink-0">
            <img src={logo3} alt="VousVous" className="h-6 min-[375px]:h-7 min-[425px]:h-8 md:h-8 lg:h-9 xl:h-10 3xl:h-16 w-auto object-contain" />
          </a>
          {/* <a href="#home" onClick={(e) => handleSectionClick("home", e)} className="flex-shrink-0">
            <img src={logo2} alt="VousVous" className="h-10 md:h-12 w-auto object-contain" />
          </a> */}

          <div className="hidden md:flex items-center md:gap-4 lg:gap-8 3xl:gap-14">
            <a href="#how-it-works" onClick={(e) => handleSectionClick("how-it-works", e)} className="md:text-[12px] lg:text-[12px] xl:text-[14px] 2xl:text-[15px] 3xl:text-[20px]  font-semibold text-black hover:text-white font-['Cinzel'] transition-colors py-1 px-3 lg:px-4 3xl:px-6 hover:bg-[#997862] ">
              How It Works
            </a>
            <a href="#features" onClick={(e) => handleSectionClick("features", e)} className="md:text-[12px] lg:text-[12px] xl:text-[14px] 3xl:text-[20px]  font-semibold text-black hover:text-white font-['Cinzel']  transition-colors py-1 px-3 lg:px-4 3xl:px-6 hover:bg-[#997862]">
              Features
            </a>
            <Link to="/privacy" className="md:text-[12px] lg:text-[12px] xl:text-[14px] 3xl:text-[20px] font-semibold text-black hover:text-white font-['Cinzel']  transition-colors py-1 px-3 lg:px-4 3xl:px-6  hover:bg-[#997862]">
              Privacy
            </Link>
            <Link to="/terms" className="md:text-[12px] lg:text-[12px] xl:text-[14px] 3xl:text-[20px] font-semibold text-black hover:text-white  font-['Cinzel'] transition-colors py-1 px-3 lg:px-4 3xl:px-6 hover:bg-[#997862] ">
              Terms
            </Link>
            {/* <Link to="/About" className="md:text-[12px] lg:text-[12px] xl:text-[14px] 3xl:text-[20px] font-semibold text-black hover:text-white  font-['Cinzel'] transition-colors py-1 px-3 lg:px-4 3xl:px-6 hover:bg-[#997862]">About</Link> */}
            {/* <a
              href="https://play.google.com/store/apps/details?id=com.vrozart.vousvous"
              target="_blank"
              rel="noopener noreferrer"
              className="gradient-btn"
            >
              Get Started
            </a> */}
          </div>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setIsMenuOpen(!isMenuOpen)}
            className="md:hidden p-1.5 min-[375px]:p-2 text-foreground"
            aria-label="Toggle menu"
          >
            <svg
              className="w-6 h-6"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              {isMenuOpen ? (
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              ) : (
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
              )}
            </svg>
          </button>
        </div>

        {/* Mobile Navigation */}
        {isMenuOpen && (
          <div className="md:hidden py-6 border-t border-border/50 animate-fade-in shadow-xl bg-white rounded-b-2xl">
            <div className="flex flex-col gap-4 px-4 ">
              <a
                href="#how-it-works"
                onClick={(e) => handleSectionClick("how-it-works", e)}
                className="text-[12px] font-[Cinzel] font-medium text-muted-foreground hover:text-foreground transition-colors py-2"
              >
                How It Works
              </a>
              <a
                href="#features"
                onClick={(e) => handleSectionClick("features", e)}
                className="text-[12px] font-[Cinzel] font-medium text-muted-foreground hover:text-foreground transition-colors py-2"
              >
                Features
              </a>
              <Link
                to="/privacy"
                onClick={() => setIsMenuOpen(false)}
                className="text-[12px]  font-[Cinzel]  font-medium text-muted-foreground hover:text-foreground transition-colors py-2"
              >
                Privacy
              </Link>
              <Link
                to="/terms"
                onClick={() => setIsMenuOpen(false)}
                className="text-[12px] font-[Cinzel]  font-medium text-muted-foreground hover:text-foreground transition-colors py-2"
              >
                Terms
              </Link>
              {/* <a href="https://play.google.com/store/apps/details?id=com.vrozart.vousvous" target="_blank" rel="noopener noreferrer" className="btn-primary text-center mt-2">
                Get Started
              </a> */}
            </div>
          </div>
        )}
      </nav>
    </header>
  );
};

export default Header;
