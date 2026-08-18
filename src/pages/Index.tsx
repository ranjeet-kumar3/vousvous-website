import { useEffect, useState, useCallback, useRef } from "react";
import emailjs from '@emailjs/browser';
import useEmblaCarousel from 'embla-carousel-react';
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import heroBanner from "@/assets/hero-banner.png";
import model1 from "@/assets/model1.jpg";
import model2 from "@/assets/model2.jpg";
import model3 from "@/assets/model3.jpg";
import model3Back from "@/assets/img08.png";
import model4 from "@/assets/model5.jpg";
import model5 from '@/assets/model4.jpg';
import model01 from '@/assets/img09.png';
import model02 from '@/assets/img02.png';
import model04 from '@/assets/img04.png';
import model05 from '@/assets/img05.png';
import model07 from '@/assets/img07.png';
import model10 from '@/assets/img10.png';
import model11 from '@/assets/img11.jpeg';
import style1 from '@/assets/style01.png';
import style2 from '@/assets/style2.png';
import style3 from '@/assets/style3.png';
import style4 from '@/assets/style6.png';
import style5 from '@/assets/style5.png';
import style7 from '@/assets/style8.png';
import style8 from '@/assets/style9.png';
import playStore from '@/assets/download (1).png';
// import video1 from '@/assets/video1.mp4';
// import video2 from '@/assets/Video2.mp4';
import img1 from '@/assets/1img.png';
import img2 from '@/assets/2img.png';
import img3 from '@/assets/3img.png';
import img4 from '@/assets/4img.png';
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Button } from "@/components/ui/button";
import { toast } from "sonner";



const Index = () => {
  useEffect(() => {
    // Handle hash navigation when page loads
    const hash = window.location.hash;
    if (hash) {
      const sectionId = hash.substring(1); // Remove the # symbol
      setTimeout(() => {
        const element = document.getElementById(sectionId);
        if (element) {
          element.scrollIntoView({ behavior: "smooth", block: "start" });
        }
      }, 100);
    }
  }, []);

  const [activeStep, setActiveStep] = useState(0);
  const [showInputs, setShowInputs] = useState(false);

  const [showNewsletterContact, setShowNewsletterContact] = useState(false);
  const [isClosingNewsletter, setIsClosingNewsletter] = useState(false);
  const [newsletterContactData, setNewsletterContactData] = useState({ name: "", phone: "", email: "" });
  const [isSubmittingContact, setIsSubmittingContact] = useState(false);
  const newsletterContactRef = useRef<HTMLDivElement>(null);
  const [isFlipped, setIsFlipped] = useState(false);
  const [downloadUrl, setDownloadUrl] = useState("https://play.google.com/store/apps/details?id=com.vrozart.vousvous");

  useEffect(() => {
    const isIOS = /iPad|iPhone|iPod/.test(navigator.userAgent);
    if (isIOS) {
      setDownloadUrl("https://apps.apple.com/app/vousvous/id6477065094");
    }
  }, []);


  const closeNewsletter = useCallback(() => {
    setIsClosingNewsletter(true);
    setTimeout(() => {
      setShowNewsletterContact(false);
      setIsClosingNewsletter(false);
    }, 300); // match duration-300
  }, []);

  // Initialize EmailJS
  useEffect(() => {
    emailjs.init("yXt-4n23fOazC0fc1");
  }, []);

  // Close form when clicking outside
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (newsletterContactRef.current && !newsletterContactRef.current.contains(event.target as Node)) {
        closeNewsletter();
      }
    };
    if (showNewsletterContact) {
      document.addEventListener("mousedown", handleClickOutside);
    }
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, [showNewsletterContact, closeNewsletter]);

  const handleNewsletterContactSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmittingContact(true);

    try {
      const SERVICE_ID = "service_9vjxwnv";
      const TEMPLATE_ID = "template_yt224bc";
      const PUBLIC_KEY = "yXt-4n23fOazC0fc1";
      // REPLACE with your actual Google Sheets Web App URL
      const GOOGLE_SHEETS_URL = "https://script.google.com/macros/s/AKfycbwsAQb0e60polCcteSfyiYsuNaqRAqW_g6Q6M_QMcfdP6CzFUp1h_JGOZkGr6FPiXWW/exec";

      console.log("Sending data to Email & Google Sheets...");

      const templateParams = {
        form_name: newsletterContactData.name,
        form_email: newsletterContactData.email,
        form_phone: newsletterContactData.phone,
        user_name: newsletterContactData.name,
        user_email: newsletterContactData.email,
        user_phone: newsletterContactData.phone,
        message: `New contact request from ${newsletterContactData.name}.\nPhone: ${newsletterContactData.phone}\nEmail: ${newsletterContactData.email}`,
      };

      const formData = { ...newsletterContactData };

      // FIRE AND FORGET IN BACKGROUND
      Promise.all([
        emailjs.send(SERVICE_ID, TEMPLATE_ID, templateParams, PUBLIC_KEY).catch(e => console.error(e)),
        fetch(GOOGLE_SHEETS_URL, {
          method: "POST",
          mode: "no-cors",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(formData),
        }).catch(e => console.error(e))
      ]);

      // 1-SECOND UI DELAY FOR SNAPPIER RESPONSE
      await new Promise(resolve => setTimeout(resolve, 1000));

      toast.success("Message sent successfully!");
      setNewsletterContactData({ name: "", phone: "", email: "" });
      closeNewsletter();
    } catch (error: any) {
      console.error("Submission Error:", error);
      toast.error(error.message || "Something went wrong");
    } finally {
      setIsSubmittingContact(false);
    }
  };

  const [showShowcaseContact, setShowShowcaseContact] = useState(false);
  const [showcaseContactData, setShowcaseContactData] = useState({ name: "", phone: "", email: "" });
  const [isSubmittingShowcase, setIsSubmittingShowcase] = useState(false);
  const showcaseContactRef = useRef<HTMLDivElement>(null);

  // Close Showcase form when clicking outside
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (showcaseContactRef.current && !showcaseContactRef.current.contains(event.target as Node)) {
        setShowShowcaseContact(false);
      }
    };
    if (showShowcaseContact) {
      document.addEventListener("mousedown", handleClickOutside);
    }
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, [showShowcaseContact]);

  const handleShowcaseContactSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmittingShowcase(true);

    try {
      const SERVICE_ID = "service_9vjxwnv";
      const TEMPLATE_ID = "template_yt224bc";
      const PUBLIC_KEY = "yXt-4n23fOazC0fc1";
      const GOOGLE_SHEETS_URL: string = "https://script.google.com/macros/s/AKfycbwsAQb0e60polCcteSfyiYsuNaqRAqW_g6Q6M_QMcfdP6CzFUp1h_JGOZkGr6FPiXWW/exec";

      const templateParams = {
        from_name: showcaseContactData.name,
        from_email: showcaseContactData.email,
        from_phone: showcaseContactData.phone,
        user_name: showcaseContactData.name,
        user_email: showcaseContactData.email,
        user_phone: showcaseContactData.phone,
        message: `Showcase Contact: New request from ${showcaseContactData.name}.\nPhone: ${showcaseContactData.phone}\nEmail: ${showcaseContactData.email}`,
      };

      const formData = { ...showcaseContactData };

      // BACKGROUND PROCESSSING
      Promise.all([
        emailjs.send(SERVICE_ID, TEMPLATE_ID, templateParams, PUBLIC_KEY).catch(e => console.error(e)),
        fetch(GOOGLE_SHEETS_URL, {
          method: "POST",
          mode: "no-cors",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(formData),
        }).catch(e => console.error(e))
      ]);

      // 1-SECOND UI DELAY FOR SNAPPIER RESPONSE
      await new Promise(resolve => setTimeout(resolve, 1000));

      toast.success("Message sent successfully!");
      setShowcaseContactData({ name: "", phone: "", email: "" });
      setShowShowcaseContact(false);
    } catch (error: any) {
      console.error("Submission Error:", error);
      toast.error(error.message || "Something went wrong");
    } finally {
      setIsSubmittingShowcase(false);
    }
  };

  // const [name, setName] = useState("");
  // const [phone, setPhone] = useState("+91 ");
  // const [referralCode, setReferralCode] = useState("");
  // const [isSubmitted, setIsSubmitted] = useState(false);
  // const [isLoading, setIsLoading] = useState(false);

  {/*const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!name || !phone) {
      toast.error("Please fill in all fields");
      return;
    }

    setIsLoading(true);
    try {
      const response = await fetch("https://api.vousvous.com/v1/referrals/generate", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ name, phone }),
      });

      if (!response.ok) {
        throw new Error("Failed to generate code");
      }

      const data = await response.json();
      const code = data.referralCode || ("VOUS" + Math.random().toString(36).substring(2, 7).toUpperCase());

      setReferralCode(code);
      setIsSubmitted(true);

      toast.success("Referral code generated!");

      // Automatically redirect to SMS after a short delay
      setTimeout(() => {
        const message = `Hello! My Fashion VousVous referral code is: ${code}. Check it out!`;
        const smsUrl = `sms:${phone.replace(/\D/g, '')}${navigator.userAgent.match(/iPhone/i) ? '&' : '?'}body=${encodeURIComponent(message)}`;
        window.location.href = smsUrl;
      }, 1500);

    } catch (error) {
      console.error("API Error:", error);
      // Fallback for development
      const code = "VOUS" + Math.random().toString(36).substring(2, 7).toUpperCase();
      setReferralCode(code);
      setIsSubmitted(true);
      toast.success("Referral code generated (Demo Mode)");

      // Also redirect in demo mode
      setTimeout(() => {
        const message = `Hello! My Fashion VousVous referral code is: ${code}. Check it out!`;
        const smsUrl = `sms:${phone.replace(/\D/g, '')}${navigator.userAgent.match(/iPhone/i) ? '&' : '?'}body=${encodeURIComponent(message)}`;
        window.location.href = smsUrl;
      }, 1500);
    } finally {
      setIsLoading(false);
    }
  };*/}

  // const handleCloseModal = () => {
  //   setShowInputs(false);
  //   setIsSubmitted(false);
  //   setReferralCode("");
  //   setName("");
  //   setPhone("+91 ");
  // };

  const HOW_IT_WORKS_STEPS = [
    {
      id: 0,
      num: "1",
      title: "Explore Styles",
      description: "Browse curated womenwear inspirations silhouettes and occasion looks",
      // video: video1
      image: img1
    },
    {
      id: 1,
      num: "2",
      title: "Visualize Your Outfit",
      description: "See your ideas take shape through AI-powered design visualization",
      // video: video2
      image: img2
    },
    {
      id: 2,
      num: "3",
      title: "Every Details",
      description: "Refine fabrics fits silhouettes and styling elements",
      // video: video1
      image: img3
    },
    {
      id: 3,
      num: "4",
      title: "Review Your Quote",
      description: "Receive transparent pricing based on your design selections materials and craftsmanship",
      // video: video2
      image: img4
    },
    {
      id: 4,
      num: "5",
      title: "Confirm Your Order",
      description: "Finalize your design and place your order seamlessly using our VOUSVOUS app",
      // video: video1
      image: img1
    },
    {
      id: 5,
      num: "6",
      title: "Crafted & Delivered",
      description: "Your outfit is tailored with precision and care by our expert artisans and delivered to you",
      // video: video1
      image: img2
    }
  ];

  // tuch scroll section

  const touchStartRef = useRef<number | null>(null);

  const handleTouchStart = (e: React.TouchEvent) => {
    touchStartRef.current = e.touches[0].clientY;
  };

  const handleTouchEnd = (e: React.TouchEvent) => {
    if (touchStartRef.current === null) return;
    const touchEnd = e.changedTouches[0].clientY;
    const diff = touchStartRef.current - touchEnd;

    if (Math.abs(diff) > 50) {
      if (diff > 0) {
        setActiveStep((prev) => (prev + 1) % HOW_IT_WORKS_STEPS.length);
      } else {
        setActiveStep((prev) => (prev - 1 + HOW_IT_WORKS_STEPS.length) % HOW_IT_WORKS_STEPS.length);
      }
    }
    touchStartRef.current = null;
  };

  const handleWheel = (e: React.WheelEvent) => {
    // Only scroll if the user is explicitly scrolling over the phone
    if (Math.abs(e.deltaY) > 10) {
      if (e.deltaY > 0) {
        setActiveStep((prev) => (prev + 1) % HOW_IT_WORKS_STEPS.length);
      } else {
        setActiveStep((prev) => (prev - 1 + HOW_IT_WORKS_STEPS.length) % HOW_IT_WORKS_STEPS.length);
      }
    }
  };

  // Auto-step logic for How It Works
  useEffect(() => {
    const timer = setInterval(() => {
      setActiveStep((prev) => (prev + 1) % HOW_IT_WORKS_STEPS.length);
    }, 10000); // 10s interval
    return () => clearInterval(timer);
  }, [HOW_IT_WORKS_STEPS.length]);




  return (
    <div className="min-h-screen bg-background">
      <Header />

      {/* REFINED FASHION HERO SECTION */}
      <section id="hero" className="relative w-full h-screen xl:w-full xl:h-[100vh] 2xl:h-[100vh] 3xl:h-[100vh] flex flex-col pt-16 md:pt-20 overflow-hidden bg-[#FAF9F6]">

        {/* Main Grid Container */}
        <div className="flex-1 w-full h-full min-h-0 relative flex flex-col md:flex-row ">

          {/* Grid Overlay Lines */}
          <div className="absolute inset-0 z-20 pointer-events-none">
            {/* Horizontal Line */}
            <div className="absolute top-[62.5%] sm:block hidden left-0 w-full md:h-[3px] h-[4px] bg-white shadow-sm"></div>

            {/* Vertical Lines */}
            <div className="absolute top-0 left-[22%]  3xl:left-[20%] md:w-[3px] w-[4px] h-full bg-white hidden md:block"></div>
            <div className="absolute top-0 left-[49.94%] md:w-[3px] w-[4px] h-full bg-white hidden md:block"></div>

            {/* Small Heart Icon - Intersection */}
            <div className="absolute top-[62.5%] left-[50%] -translate-x-1/2 -translate-y-1/2 text-white z-30 pointer-events-none">
              <svg width="24" height="24" viewBox="0 0 24 24" fill="white" xmlns="http://www.w3.org/2000/svg" className="drop-shadow-sm transform sm:block hidden scale-125 md:scale-150">
                <path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z" />
              </svg>
            </div>
          </div>

          {/* COLUMN 1 */}
          <div className="relative hidden md:block w-full  md:w-[22%] xl:w-[22%] 2xl:w-[22%] 3xl:w-[20%] h-[33.3vh] md:h-full overflow-hidden group">
            <img
              src={model01}
              alt="Editorial 1"
              className="w-full h-full object-cover object-center sm:object-top sm:object-cover desaturate-[0.3] brightness-95 transition-transform duration-1000 group-hover:scale-105"
            />
            <div className="absolute inset-0 bg-[#3D2B1F]/10 "></div>
          </div>

          {/* COLUMN 2 */}
          <div className="relative hidden md:block w-full md:w-[28%] xl:w-[28%] 2xl:w-[28%] 3xl:w-[30%] h-[33.3vh] md:h-full overflow-hidden group">
            <img
              src={model05}
              alt="Editorial 2"
              className="w-full h-full object-cover  object-top desaturate-[0.3] brightness-90 transition-transform duration-1000 group-hover:scale-105"
            />
            <div className="absolute inset-0 bg-[#3D2B1F]/5"></div>
          </div>

          {/* COLUMN 3 */}
          <div 
            onClick={() => setIsFlipped(!isFlipped)}
            className={`relative flex-1 w-full md:w-[50%] xl:w-[50%] 2xl:w-[50%] h-full group image-card cursor-pointer ${isFlipped ? 'is-flipped' : ''}`}
          >

            <div className="image-inner">
              {/* Front side */}
              <div className="front">
                <img
                  src={model07}
                  alt="Editorial 3 Front"
                  className="w-full h-full object-cover object-center sm:object-top desaturate-[0.3] brightness-90 transition-transform duration-1000 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-[#3D2B1F]/15"></div>
              </div>

              {/* Back side */}
              <div className="back">
                <img
                  src={model3Back}
                  alt="Editorial 3 Back"
                  className="w-full h-full object-cover object-center sm:object-top xl:object-cover min-[1440px]:object-cover desaturate-[0.3] brightness-90 transition-transform duration-1000 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-[#3D2B1F]/20"></div>
              </div>
            </div>

            {/* Content (Catalog Button & Slogan) */}
            <div className="absolute inset-0 z-30 flex flex-col justify-end items-center pb-[18vh] md:pb-[5vh]  lg:pb-[8vh] xl:pb-[10vh] 2xl:pb-[10vh] 3xl:pb-[10vh] px-6 pointer-events-none">
              {!showInputs && (
                <a
                  href={downloadUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={(e) => {
                    e.stopPropagation();
                  }}
                  className="order-2 md:order-1 bg-white border-none py-[10px] md:py-[12px] 3xl:py-[30px] lg:py-[14px] xl:py-[18px] 2xl:py-[24px] px-[20px] md:px-[24px] lg:px-[32px] xl:px-[40px] 2xl:px-[48px] shadow-2xl transition-all duration-300 hover:bg-gray-50 transform hover:-translate-y-1 w-[76%] md:w-[85%] lg:w-[70%] xl:w-[60%] 2xl:max-w-[400px] 3xl:max-w-[500px] pointer-events-auto flex flex-col items-center justify-center no-underline gap-1 cursor-pointer"
                >
                  <span className="text-black font-bold uppercase tracking-[0.15em] text-[10px] md:text-[12px] lg:text-[14px] xl:text-[15px] min-[1440px] 3xl:text-[18px] 2xl:text-[18px] 4xl:text-[20px]">
                    Download VousVous
                  </span>
                </a>
              )}
              <div className="order-1 md:order-2 mt-2 md:mt-3 lg:mt-4 xl:mt-5 2xl:mt-6 w-[95%] md:w-[90%] lg:w-[80%] xl:w-[75%] 2xl:max-w-[450px] 3xl:max-w-[500px]">
                <p className="text-white text-[8px] md:text-[8px] lg:text-[10px] xl:text-[11.5px] min-[1440px]:text-[12px] 2xl:text-[14px] 3xl:text-[19px] font-body tracking-[0.2em] leading-relaxed uppercase opacity-90 text-center mx-auto pb-4">
                  AI-DESIGNED COUTURE FOR YOUR FIT & STYLE
                </p>
              </div>
            </div>

          </div>

          <div className="absolute inset-0 z-40 pointer-events-none">
            <span
              className="absolute font-['Cinzel'] font-medium uppercase text-white drop-shadow-2xl opacity-95 min-[540px]:bottom-[42%] min-[540px]:left-[-2%]   min-[660px]:[bottom:40%] min-[660px]:left-[7%]   [bottom:42%] left-[1%] w-[50%] text-right pr-3 sm:w-auto sm:text-left sm:pr-0 sm:top-[12%] sm:bottom-auto sm:[left:6%] md:top-auto md:[bottom:38.2%] md:[left:7.5%] lg:[bottom:38.5%] lg:[left:8.5%] xl:[bottom:38.5%] xl:[left:8.5%] min-[1440px]:[bottom:38.5%] min-[1440px]:[left:8.5%] 2xl:[bottom:38.5%] 2xl:[left:8.5%] 3xl:[bottom:38.5%] 3xl:[left:6.2%] 4xl:[bottom:38.5%] 4xl:[left:8.1%]"
              style={{
                fontSize: 'clamp(2rem, 3.8vw, 4.7rem)',
                lineHeight: 1,
              }}
            >
              WEAR
            </span>


            <span
              className="absolute font-['Cinzel'] font-medium uppercase text-white drop-shadow-2xl opacity-95   min-[540px]:bottom-[42%] min-[540px]:left-[44%]  [bottom:42%] left-[46.5%] w-1/2 text-left pl-3 sm:w-auto sm:pl-0 sm:top-[12%] sm:bottom-auto sm:[left:55%] md:top-auto md:[bottom:38.2%] md:[left:24%] lg:[bottom:38.5%] lg:[left:24.5%] xl:[bottom:38.5%] xl:[left:24.5%] min-[1440px]:[bottom:38.5%] min-[1440px]:[left:24.5%] 2xl:[bottom:38.5%] 2xl:[left:24.5%] 3xl:[bottom:38.5%] 3xl:[left:23%] 4xl:[bottom:38.5%] 4xl:[left:23%]"
              style={{
                fontSize: 'clamp(2rem, 3.8vw, 4.7rem)',
                lineHeight: 1,
              }}
            >
              WHAT
            </span>


            <span
              className="absolute font-['Cinzel'] font-medium  uppercase  text-white drop-shadow-2xl [top:58%] sm:[left:-5%] [left:-9%]  w-1/2 text-right pr-3 sm:w-auto sm:text-left sm:pr-0 sm:top-[45%] sm:[left:6%] md:[top:64.4%] md:[left:7.9%] lg:[top:64.9%] lg:[left:8.9%] xl:[top:64.5%] xl:[left:8.5%] min-[1440px]:[top:64.5%] min-[1440px]:[left:8.9%] 2xl:[top:64.5%] 2xl:[left:8.5%] 3xl:[top:64.5%] 3xl:[left:6.6%] 4xl:[top:63.5%] 4xl:[left:8.4%]"
              style={{
                fontSize: 'clamp(2rem, 3.8vw, 4.7rem)',
                lineHeight: 1,
              }}
            >
              YOU
            </span>


            <span
              className="absolute font-['Cinzel'] font-medium uppercase text-white drop-shadow-2xl [top:58%] [left:38%] w-1/2 text-left pl-3 sm:w-auto sm:pl-0 sm:top-[45%] sm:[left:55%] md:[top:64.4%] md:[left:24%] lg:[top:64.9%] lg:[left:24.5%] xl:[top:64.5%] xl:[left:24.5%] min-[1440px]:[top:64.5%] min-[1440px]:[left:24.5%] 2xl:[top:64.5%] 2xl:[left:24.5%] 3xl:[top:64.5%] 3xl:[left:23%] 4xl:[top:63.5%] 4xl:[left:23%]"
              style={{
                fontSize: 'clamp(2rem, 3.8vw, 4.7rem)',
                lineHeight: 1,
              }}
            >
              IMAGINE
            </span>

          </div>
        </div>
      </section>


      {/* How It Works Section - Interactive Redesign */}
      <section id="how-it-works" className="bg-[#FAF9F6] text-black py-12 sm:py-16 lg:py-20 xl:py-24 3xl:py-24 relative overflow-hidden">
        {/* Decorative Background Elements */}
        <div className="absolute top-1/4 -right-20 w-[300px]  h-[300px] sm:w-[600px] sm:h-[600px] bg-[#997862]/5 blur-[80px] sm:blur-[120px] rounded-full pointer-events-none"></div>
        <div className="absolute bottom-1/4 -left-20 w-[200px] h-[200px] sm:w-[400px] sm:h-[400px] bg-blue-600/5 blur-[70px] sm:blur-[100px] rounded-full pointer-events-none"></div>

        <div className="max-w-[1400px] 3xl:max-w-[1900px] 4xl:max-w-[2300px] mx-auto px-6 lg:px-10 xl:px-12 3xl:px-20 relative z-10">
          {/* Section Header How VOUSVOUS Works */}
          <div className="mb-10 pl-0 md:pl-0 lg:pl-0 xl:pl-0 2xl:pl-0 3xl:pl-0 sm:mb-12 lg:mb-10 mt-10 lg:ml-6 md:ml-2 lg:mt-2 animate-fade-up text-center">
            <h2 className="font-['Cinzel'] font-medium justify-center md:justify-start text-[1.4rem] sm:text-[1.3rem] md:text-[1.4rem] flex gap-3 3xl:gap-6 lg:text-[1.6rem] xl:text-[2rem] 2xl:text-[2.4rem] 3xl:text-[2.6rem] 4xl:text-[2.8rem] mb-1 tracking-tighter uppercase text-[#997862]">
              How <span className="text-[#2D241E]">VOUSVOUS</span> <span className="text-[#997862]">Works</span>
            </h2>
            <p className="text-[#2D241E] text-center md:text-left max-w-2xl 3xl:max-w-3xl py-2 font-body text-[11px] md:text-[12px] lg:text-[13px] xl:text-[14px] 2xl:text-[18px] 3xl:text-[18px] 4xl:text-[20px] xl:leading-[1.3] tracking-[0.08em]  mx-auto md:mx-0">
              From ideas to outfit bring your personalized <br className="hidden md:block" />design to life in three seamless steps
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-10 md:gap-8 lg:gap-12 xl:gap-16 3xl:gap-16 items-center">
            {/* Left side: Interactive Steps */}
            <div className="space-y-2 md:space-y-3  lg:space-y-4 3xl:space-y-6 order-2 md:order-1">
              {HOW_IT_WORKS_STEPS.map((step) => (
                <div
                  key={step.id}
                  onClick={() => setActiveStep(step.id)}
                  className={`cursor-pointer p-3 md:p-3 lg:p-4 3xl:p-6 rounded-xl transition-all duration-500 relative group border
                    ${activeStep === step.id
                      ? 'bg-[#997862] border-[#997862] shadow-[0_10px_30px_rgba(153,120,98,0.1)] md:translate-x-2'
                      : 'bg-white border-[#997862]/10 hover:border-[#997862]/30 hover:bg-[#997862]/5'
                    }`}
                >
                  <div className="flex items-start gap-3 lg:gap-4 3xl:gap-5">
                    <div className={`w-7 h-7 sm:w-8 sm:h-8 md:w-7 md:h-7 lg:w-8 lg:h-8 3xl:w-12 3xl:h-10 rounded-lg flex items-center justify-center font-bold text-sm lg:text-base 3xl:text-xl font-[Cinzel] transition-all duration-500 flex-shrink-0
                      ${activeStep === step.id ? 'bg-white text-[#997862]' : 'bg-[#997862]/10 text-[#997862]'}`}>
                      {step.num}
                    </div>
                    <div className="flex-1 min-w-0">
                      <h3 className={`text-base sm:text-lg md:text-base lg:text-[17px] xl:text-[21px] 3xl:text-2xl mb-0.5 lg:mb-1 font-[Nunito] font-medium tracking-wide transition-colors
                        ${activeStep === step.id ? 'text-white' : 'text-[#2D241E] group-hover:text-[#997862]'}`}>
                        {step.title}
                      </h3>
                      <div className={`overflow-hidden transition-all duration-500 ease-in-out ${activeStep === step.id ? 'max-h-32 opacity-100 mt-1 lg:mt-2' : 'max-h-0 opacity-0'}`}>
                        <p className={`text-[11px] sm:text-[10px] md:text-[12px] lg:text-[13px] xl:text-[14px] 2xl:text-[18px] 3xl:text-[18px] 4xl:text-[20px] leading-relaxed font-body tracking-[0.1em] opacity-90 transition-colors
                          ${activeStep === step.id ? 'text-white/90' : 'text-[#4A3B32]'}`}>
                          {step.description}
                        </p>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            {/* Right side: Reimagined Visual with Phone Mockup */}
            <div className="relative flex items-center justify-center  py-6 order-1 md:order-2">
              {/* Decorative soft glow inside the box */}
              {/* <div className="absolute inset-0 bg-white/10 backdrop-blur-3xl bg-red-300 "></div> */}

              {/* Realistic iPhone Mockup */}
              <div className="relative z-10 w-full max-w-[220px]  md:max-w-[240px] lg:max-w-[260px] xl:max-w-[280px] 3xl:max-w-[340px] aspect-[10.5/20.5] bg-[#1a1a1a] rounded-[2.2rem] lg:rounded-[2.8rem] xl:rounded-[3rem] 3xl:rounded-[3.2rem] p-[4px] lg:p-[5px] xl:p-[6px] 3xl:p-[8px] ring-1 ring-white/20">
                {/* Metallic Frame Detail */}
                <div className="absolute inset-0 rounded-[2rem] lg:rounded-[2.4rem] xl:rounded-[2.5rem] 3xl:rounded-[2.8rem] border-[1px] border-white/30 pointer-events-none"></div>

                {/* Side Buttons - Left (Volume) */}
                <div className="absolute left-[-1px] top-16 w-[1.5px] h-8 bg-gray-400 rounded-l-sm"></div>
                <div className="absolute left-[-1px] top-28 w-[1.5px] h-8 bg-gray-400 rounded-l-sm"></div>

                {/* Side Buttons - Right (Power) */}
                <div className="absolute right-[-1px] top-24 w-[1.5px] h-12 bg-gray-400 rounded-r-sm"></div>

                {/* Screen Container */}
                <div
                  className="relative w-full h-full bg-black rounded-[1.8rem] lg:rounded-[2.2rem] 3xl:rounded-[2.5rem] overflow-hidden border-[3px] lg:border-[4px] border-black touch-none"
                  onTouchStart={handleTouchStart}
                  onTouchEnd={handleTouchEnd}
                  onWheel={handleWheel}
                >
                  {/* Internal Screen Content - Sliding Container */}
                  <div
                    className="absolute inset-0 flex flex-col transition-transform  duration-1000 ease-[cubic-bezier(0.65,0,0.35,1)]"
                    style={{ transform: `translateY(-${activeStep * 100}%)` }}
                  >
                    {HOW_IT_WORKS_STEPS.map((step, idx) => (
                      <div key={idx} className="relative w-full h-full flex-shrink-0 bg-black overflow-hidden">
                        <img
                          src={step.image}
                          alt={step.title}
                          className="w-full h-full object-cover object-top" />
                        {/* Screen Glass Shine */}
                        <div className="absolute inset-0 bg-gradient-to-tr from-white/10 via-transparent to-transparent pointer-events-none"></div>
                      </div>
                    ))}
                  </div>

                  {/* Proper Dynamic Island */}
                  <div className="absolute top-2 left-1/2 -translate-x-1/2 w-[35px] lg:w-[45px] xl:w-[50px] 3xl:w-[60px] h-[10px] lg:h-[14px] xl:h-[16px] 3xl:h-[18px] bg-black rounded-full z-30 flex items-center justify-center">
                    <div className="absolute right-2 xl:right-3 w-0.8 lg:w-1 xl:h-1.5 h-0.8 lg:h-1 sm:w-1.5 rounded-full bg-[#1a1a1a] border border-white/5"></div>
                    <div className="w-1 lg:w-1.5 xl:w-2 h-0.3 lg:h-0.5 bg-[#1a1a1a] rounded-full mr-1"></div>
                  </div>

                  {/* Bottom Indicator Bar */}
                  <div className="absolute bottom-1.5 left-1/2 -translate-x-1/2 w-10 lg:w-14 xl:w-16 h-0.5 bg-white/20 rounded-full z-20"></div>
                </div>
              </div>

              {/* Corner Accents */}
              <div className="absolute top-0 right-0 w-24 h-24 sm:w-32 sm:h-32 bg-white/20 blur-2xl sm:blur-3xl rounded-full"></div>
              <div className="absolute bottom-0 left-0 w-24 h-24 sm:w-32 sm:h-32 bg-blue-300/20 blur-2xl sm:blur-3xl rounded-full"></div>
            </div>
          </div>
        </div>
      </section>

      <section id="features" className="bg-white  scroll-mt-20  ">
        <div className="w-full  ">
          <div className="grid grid-cols-1  md:grid-cols-2 ">
            {/* Left Column - Large Image */}
            <div className="relative h-[550px]  sm:h-[650px] md:h-[800px] lg:h-[750px] xl:h-[900px] 3xl:h-[1300px]  border-b border-white md:border-b-0 md:border-r group overflow-hidden bg-[#EADDCD]">
              <img src={style7} alt="Novaelle Model" className="w-full h-full object-cover object-top transition-transform duration-1000 group-hover:scale-105" />

              {/* Grid Lines - Split to break behind the heart */}
              <div className="absolute top-0 left-[15%] md:left-[12.70%] w-[2px] md:h-[calc(15%+18px)]  md:w-[3px] h-[calc(20.3%-18px)]  3xl:h-[calc(18.5%-18px)] 4xl:h-[calc(18.5%-18px)] bg-white -translate-x-1/2"></div>
              <div className="absolute top-[calc(16.9%+18px)] 3xl:top-[calc(17.8%+18px)] 4xl:top-[calc(17.98%+18px)] bottom-0 left-[15%] md:left-[12.70%] w-[2px] md:w-[3px] bg-white -translate-x-1/2"></div>
              <div className="absolute lg:top-[50.2%] xl:top-[50%] 3xl:top-[50.2%] top-1/2  left-0 w-full h-[2px] md:h-[3px]  bg-white -translate-y-1/2"></div>

              <div className="absolute top-[18%] left-[15%] md:left-[12.70%] -translate-x-1/2 -translate-y-1/2 z-30 flex items-center justify-center">
                <svg width="33" height="33" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="1" className="drop-shadow-sm 3xl:scale-150">
                  <path d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
                </svg>
              </div>
            </div>

            {/* Right Column */}
            <div className="flex flex-col  h-full relative ">
              {/* Grid Lines for Right Column */}
              <div className="absolute top-0 left-[0%] w-[4px]  md:w-[3px] h-full bg-white -translate-x-1/2 z-20 "></div>
              <div className="absolute lg:top-[50.2%]  xl:top-[49.8%] md:h-[3px] top-1/2 left-0 w-full h-[4px] bg-white z-20 "></div>

              {/* Heart Icon for Right Column */}
              <div className="absolute hidden md:block lg:top-[50.2%] top-1/2 left-[0%] -translate-x-1/2 -translate-y-1/2 text-white z-20 flex items-center justify-center">
                <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" className="drop-shadow-md w-8 h-8">
                  <path d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" fill="white" />
                </svg>
              </div>

              {/* Top Content Area - Image with Overlay Text */}
              <div className="relative h-[500px] sm:h-[550px] md:h-[400px] lg:h-[380px] xl:h-[450px] 3xl:h-[650px] border-b border-white bg-white">
                {/* NOVAELLE heading absolute to this div, overlapping to the left */}
                <div className="absolute top-[19%]  md:top-[18%] lg:top-[20%] lg:left-[11%] xl:top-[22%] 2xl:top-[20%] 2xl:left-[8.4%] xl:left-[9%] 3xl:top-[20%]  3xl:left-[10.8%] 4xl:left-[8.5%] left-1/2 md:left-[12%] lg:md:left-[40%] -translate-x-1/2 -translate-y-1/2 z-10 text-center w-full md:w-max pointer-events-none px-6 md:px-0">
                  <h3 className="font-['Cinzel'] font-medium text-[22px] sm:text-4xl md:text-[1.5rem] lg:text-[1.8rem] xl:text-[2.1rem] 2xl:text-[2.5rem]  3xl:text-[3.6rem]  uppercase text-[#997862] tracking-widest leading-none drop-shadow-2xl opacity-90">
                    <span className="text-black">WHY</span> VOUSVOUS
                  </h3>
                  {/* Decorative Elements placed under heading */}
                  <h5 className="font-body text-center md:text-left text-[11px] sm:text-[13px] md:text-[12px] lg:text-[13px] xl:text-[14px] 2xl:text-[18px] 3xl:text-[18px] 4xl:text-[20px] tracking-[0.08em] md:tracking-[0.08em] lg:leading-[1.3] lg:tracking-[0.09em] xl:tracking-[0.10em] text-[#2D241E] max-w-[280px] sm:max-w-xl md:max-w-[340px] lg:max-w-[470px]  xl:max-w-[600px] 2xl:max-w-[700px] 3xl:max-w-[900px] mx-auto md:ml-[300px] lg:ml-[420px] xl:ml-[560px] 2xl:ml-[640px] 3xl:ml-[830px] 4xl:ml-[830px] mt-4 md:mt-2">
                    AI design intelligence craftsmanship and personalization brought together to create womenswear that feels truly yours
                  </h5>
                </div>

                <div className="absolute top-[34%] sm:top-[42%] md:top-[38%] lg:top-[38%] xl:top-[40%] 2xl:top-[34%] 3xl:top-[38%] left-6 right-6 sm:left-10 sm:right-10 md:left-[0%] md:right-4 z-20 max-w-xl md:max-w-xl 3xl:max-w-3xl text-left flex gap-4 md:gap-4 lg:gap-6 xl:gap-10">
                  <div className="hidden md:block w-[3px] md:w-[3px] lg:w-[4px] bg-[#997862] self-stretch"></div>
                  <ul className="space-y-4 sm:space-y-5  md:space-y-2 lg:space-y-4 3xl:space-y-6 py-1">
                    {[
                      "Design outfits beyond retail collections and shopping catalogs",
                      "See your designs rendered in detail before they’re brought to life",
                      "Every design aligns to your measurements, proportions, and comfort",
                      "Refine and evolve your creations until they feel exactly right",
                      "Advanced AI design intelligence and expert styling turn your ideas into reality",
                    ].map((item) => (
                      <li key={item} className="flex items-center gap-3 sm:gap-4 md:gap-2 lg:gap-4 3xl:gap-6 text-[#4A3B32] group">
                        <div className="flex w-5 h-5  sm:w-7 sm:h-7 md:w-4 md:h-4 lg:w-5 lg:h-5 xl:w-6 xl:h-6 3xl:w-10 3xl:h-10 rounded-full bg-[#997862] items-center justify-center flex-shrink-0 shadow-sm transition-transform duration-300 group-hover:scale-110">
                          <svg className="w-2.5 h-2.5 sm:w-4 sm:h-4 md:w-2 md:h-2 lg:w-3 lg:h-3 xl:w-4 xl:h-4 3xl:w-6 3xl:h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path d="M5 13l4 4L19 7" stroke="currentColor" strokeWidth="3.5" strokeLinecap="round" strokeLinejoin="round" />
                          </svg>
                        </div>
                        <span className="text-[11px] sm:text-sm  md:text-[12px] lg:text-[13px] xl:text-[14px] 2xl:text-[18px] 3xl:text-[18px] 4xl:text-[20px] font-body tracking-[0.10em] text-[#2D241E] lg:leading-[1.1] xl:leading-[1.2]">
                          {item}
                        </span>
                      </li>
                    ))}
                  </ul>
                </div>

              </div>

              {/* Bottom Image */}
              <div className="h-[380px] sm:h-[420px] hidden md:block  md:h-[400px] lg:h-[370px] xl:h-[450px] 3xl:h-[650px] w-full overflow-hidden group relative border-b border-white">
                <img src={style8} alt="Novaelle Detail" className="w-full h-full object-cover object-center transition-transform duration-1000 group-hover:scale-105" />
                <div className="absolute inset-0 bg-[#A69080]/10 mix-blend-multiply"></div>
              </div>

              {/* Mobile Only: Split Brown Horizontal Lines and Outline Heart */}
              <div className="absolute bottom-0 left-0 w-[calc(17.7%-16px)] h-[1px] bg-[#997862] md:hidden z-20"></div>
              <div className="absolute bottom-0  right-0 w-[calc(87.7%-16px)] h-[1px] bg-[#997862] md:hidden z-20"></div>

              <div className="absolute bottom-[-29px] left-[15%] -translate-x-1/2 -translate-y-1/2 z-30 flex items-center justify-center md:hidden">
                <svg width="30" height="30" viewBox="0 0 24 24" fill="#997862" stroke="#997862" strokeWidth="1" className="drop-shadow-sm px-1">
                  <path d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
                </svg>
              </div>

            </div>
          </div>
        </div>
      </section>


      {/* App Showcase Section - Redesigned based on editorial portfolio style bg-[#FAF9F6]*/}
      <section id="app-showcase" className="relative overflow-hidden min-h-[550px] md:min-h-[600px] lg:min-h-[750px] xl:min-h-[850px] 3xl:min-h-[1000px] flex items-center border-t border-[#997862]/10 scroll-mt-20">
        <div className="max-w-[1400px]  3xl:max-w-none w-full mx-auto pt-20 pb-2 md:py-12 lg:py-16 xl:py-20 relative z-10 px-6 sm:px-10 md:px-8 lg:px-12 3xl:px-40">
          <div className="grid grid-cols-1   md:grid-cols-2 gap-10 md:gap-8 lg:gap-12 xl:gap-20 items-center justify-center">
            {/* Left Content */}
            <div className="flex flex-col space-y-4 sm:space-y-12 md:space-y-6 lg:space-y-12 3xl:space-y-16 animate-fade-up max-w-2xl 3xl:max-w-4xl md:h-auto lg:h-[520px] xl:h-[600px] 3xl:h-[700px] md:ml-2 lg:ml-6 lg:-mt-2 xl:mt-2 text-center md:text-left justify-center md:items-start">

              {/* Header Title */}
              <div className="space-y-4  md:space-y-3 lg:space-y-2 xl:space-y-4 3xl:space-y-6">
                <h3 className="font-['Cinzel'] font-medium text-[22px] sm:text-3xl md:text-[1.4rem] lg:text-[1.6rem] xl:text-[2rem] 3xl:text-[2.6rem] leading-[1.2] md:leading-[1.1] uppercase tracking-tight text-[#997862]">
                  Where Your Ideas Become <br className="hidden md:block" /> <span className="text-black"> Designer Wear</span>
                </h3>
                <div className="max-w-md 3xl:max-w-xl mx-auto md:mx-0">
                  <p className="text-[#2D241E] text-[11px] sm:text-sm md:text-[12px] lg:text-[13px] xl:text-[14px] 2xl:text-[18px] 3xl:text-[18px] 4xl:text-[20px] font-body tracking-[0.09em] leading-relaxed ">
                    Designs imagined by you crafted into designer wear
                  </p>
                </div>
              </div>

              {/* Numbered Feature List */}
              <div className="space-y-2 md:space-y-1 lg:space-y-1 xl:space-y-2 2xl:space-y-4 3xl:space-y-2 w-full max-w-lg 3xl:max-w-2xl">
                {[
                  { id: "01", title: "Describe your inspirations occasions or styling ideas and let AI translate them into designs instantly" },
                  { id: "02", title: "Experiment with gowns drapes fusion silhouettes and occasion-led styles" },
                  { id: "03", title: "Visualize and refine fabrics textures and embellishments" },
                  { id: "04", title: "Personalize silhouettes, necklines, sleeves, and fits with styles cuts and designs" },
                  { id: "05", title: "Brought to life through precision tailoring and couture craftsmanship" }
                ].map((item, index) => (
                  <div key={item.id} className="cursor-default w-full">
                    <div className="flex items-center justify-center md:justify-start gap-4 sm:gap-6 md:gap-4 lg:gap-10 3xl:gap-14 py-1 md:py-3 lg:py-4.5 3xl:py-4">
                      <span className="text-[11px]  sm:text-xs md:text-[12px] lg:text-[13px] xl:text-[14px] 2xl:text-[18px] 3xl:text-[18px] 4xl:text-[20px] font-body text-[#2D241E] md:leading-[1.2] tracking-wide md:tracking-[0.07em] lg:tracking-[0.08em] xl:tracking-[0.09em] lg:leading-[1.4] text-left md:text-left">
                        {item.title}
                      </span>
                    </div>
                  </div>
                ))}
              </div>

            </div>

            {/* Right Side - Visual Phone Mockups matching the reference image */}
            <div className="relative h-[450px]  sm:h-[550px] md:h-[450px] lg:h-[520px] xl:h-[600px] 3xl:h-[750px] w-full flex items-center justify-center perspective-[2000px] animate-fade-up mt-12 md:mt-0">

              {/* Left Phone shadow-2xl */}
              <div className="absolute left-[0%] sm:left-[2%] md:left-[-5%] lg:left-[5%] 3xl:left-[10%] top-10 w-[140px] h-[300px] sm:w-[180px] sm:h-[380px] md:w-[150px] md:h-[320px] lg:w-[220px] lg:h-[460px] xl:w-[260px] xl:h-[540px] 3xl:w-[320px] 3xl:h-[660px] bg-black rounded-[1.8rem] sm:rounded-[2.5rem] md:rounded-[2rem] 3xl:rounded-[3rem] border-[4px] sm:border-[8px] md:border-[6px] border-zinc-900 transform -rotate-y-12 rotate-z-[-6deg] scale-90 sm:scale-95 md:scale-100 lg:scale-100 z-10 transition-all duration-700 hover:z-40 hover:scale-110 hover:rotate-0">
                <img src="/s1.jpeg" alt="Screen 1" className="w-full h-full object-cover rounded-[1.5rem] sm:rounded-[2.2rem] md:rounded-[1.8rem]" />
              </div>

              {/* Right Phone shadow-2xl */}
              <div className="absolute right-[0%] sm:right-[2%] md:right-[-5%] lg:right-[5%] 3xl:right-[10%] top-10 w-[140px] h-[300px] sm:w-[180px] sm:h-[380px] md:w-[150px] md:h-[320px] lg:w-[220px] lg:h-[460px] xl:w-[260px] xl:h-[540px] 3xl:w-[320px] 3xl:h-[660px] bg-black rounded-[1.8rem] sm:rounded-[2.5rem] md:rounded-[2rem] 3xl:rounded-[3rem] border-[4px] sm:border-[8px] md:border-[6px] border-zinc-900 transform rotate-y-12 rotate-z-[6deg] scale-90 sm:scale-95 md:scale-100 lg:scale-100 z-10 transition-all duration-700 hover:z-40 hover:scale-110 hover:rotate-0">
                <img src="/s3.jpeg" alt="Screen 3" className="w-full h-full object-cover rounded-[1.5rem] sm:rounded-[2.2rem] md:rounded-[1.8rem]" />
              </div>

              {/* Center Phone */}
              <div className="absolute w-[160px] h-[340px] sm:w-[210px] sm:h-[440px] md:w-[175px] md:h-[370px] lg:w-[240px] lg:h-[500px] xl:w-[280px] xl:h-[580px] 3xl:w-[350px] 3xl:h-[720px] top-0 bg-black rounded-[2.2rem] sm:rounded-[3rem] md:rounded-[2.2rem] 3xl:rounded-[4rem] border-[6px] sm:border-[10px] md:border-[8px] border-zinc-950  z-30 overflow-hidden transform hover:scale-110 transition-all duration-700">
                <img src="/s2.jpeg" alt="Screen 2" className="w-full h-full object-cover" />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Newsletter / CTA Section - Redesigned based on editorial image */}
      <div className="relative ">
        <section id="newsletter" className=" py-10 md:py-24 3xl:py-32 bg-[#FAF9F6] border-t border-[#997862]/10 overflow-hidden  ">
          {/* Soft Background Accent / Shadow */}
          <div className="absolute top-0 left-0 w-1/2 h-full bg-gradient-to-r from-[#997862]/40 to-transparent pointer-events-none"></div>
          <div className="absolute top-0 right-0 w-1/2 h-full bg-gradient-to-l from-[#997862]/40 to-transparent pointer-events-none"></div>

          {/* Grid Overlay Lines */}
          <div className="absolute inset-0 z-20 pointer-events-none hidden md:block">
            {/* Vertical Line */}
            <div className="absolute top-0 left-[7%] w-[2px] 3xl:w-[3px] h-full 3xl:left-[5%] bg-white -translate-x-1/2"></div>

            {/* Horizontal Line */}
            <div className="absolute top-[46%] left-0 md:top-[40%] lg:top-[46%] w-full h-[2px] bg-white bg-red-300 -translate-y-1/2"></div>

            {/* Heart Icon at Intersection */}
            <div className="absolute top-[46.1%] md:top-[40.1%] lg:top-[46.1%] left-[7%] 3xl:top-[46%] 3xl:left-[5%] -translate-x-1/2 -translate-y-1/2 z-20 flex items-center justify-center">
              {/* <div className="bg-white p-1 rounded-full shadow-sm"> */}
              <svg width="36" height="36" viewBox="0 0 24 24" fill="white" xmlns="http://www.w3.org/2000/svg" className="scale-75">
                <path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z" />
              </svg>
              {/* </div> */}
            </div>
          </div>

          <div className="container-wide px-6 md:px-12 lg:px-6 3xl:px-32 relative z-10">
            <div className="max-w-4xl 3xl:max-w-5xl mx-auto text-center space-y-12 3xl:space-y-16 animate-fade-up">

              {/* Main Headline */}
              <div className="space-y-2 md:space-y-3 3xl:space-y-4 px-2 sm:px-4">
                <h3 className="text-[22px] sm:text-2xl md:text-[1.4rem] lg:text-[1.6rem] xl:text-[2rem] 3xl:text-5xl leading-snug md:leading-[1.2] text-[#997862] uppercase font-['Cinzel'] font-medium tracking-tight">
                  Your Design Studio Now in Your Hands
                </h3>
                <p className="text-[#2D241E] text-[11px] sm:text-[12px] md:text-[13px] lg:text-[13px] xl:text-[14px] 2xl:text-[18px] 3xl:text-[18px] 4xl:text-[20px] font-body max-w-2xl 3xl:max-w-3xl mx-auto leading-relaxed md:tracking-wide">
                  Design today Customized and crafted just for you
                </p>
              </div>

              {/* button area  */}
              <div className="flex flex-col items-center justify-center py-2 md:py-6">
                <div className="flex flex-wrap justify-center items-center gap-4 md:gap-6 w-full">
                  {/* <button */}
                  <a
                    href="https://play.google.com/store/apps/details?id=com.vrozart.vousvous"
                    onClick={() => setShowInputs(true)}
                    className="px-8 md:px-10 lg:px-12 3xl:px-14 h-[48px] md:h-[52px] lg:h-[56px] 3xl:h-[64px] bg-[#d6c9be]/80 border border-white/10 hover:bg-zinc-900 transition-all duration-300 inline-flex items-center justify-center group rounded-sm shadow-md cursor-pointer"
                  >
                    <div className="flex items-center gap-3">
                      <svg className="w-5 h-5 md:w-6 md:h-6 3xl:w-7 3xl:h-7 transition-colors" viewBox="0 0 512 512">
                        <path fill="#34A853" d="M325.3 234.3L104.6 13l280.8 161.2-60.1 60.1z" className="transition-colors" />
                        <path fill="#4285F4" d="M47 0C34 6.8 25.3 19.2 25.3 35.3v441.3c0 16.1 8.7 28.5 21.7 35.3l256.6-256L47 0z" className="transition-colors" />
                        <path fill="#FBBC04" d="M425.2 225.6l-58.9-34.1-65.7 64.5 65.7 64.5 60.1-34.1c18-14.3 18-46.5-1.2-60.8z" className="transition-colors" />
                        <path fill="#EA4335" d="M104.6 499l220.7-121.2-60.7-60.7L104.6 499z" className="transition-colors" />
                      </svg>
                      <div className="flex flex-col items-start leading-tight">
                        <span className="text-[7px] md:text-[8px] 3xl:text-[9px] uppercase tracking-tighter text-black/60 group-hover:text-white/60">GET IT ON</span>
                        <span className="text-xs md:text-sm 3xl:text-base font-bold text-black group-hover:text-white transition-colors">Google Play</span>
                      </div>
                    </div>
                  </a>
                  {/* </button> */}

                  {/* <button */}
                  <a
                    href="https://apps.apple.com/in/app/vousvous/id6758098618"
                    onClick={() => setShowInputs(true)}
                    className="px-8 md:px-10 lg:px-12 3xl:px-14 h-[48px] md:h-[52px] lg:h-[56px] 3xl:h-[64px] bg-[#d6c9be]/80 border border-white/10 hover:bg-zinc-900 transition-all duration-300 inline-flex items-center justify-center group rounded-sm shadow-md cursor-pointer"
                  >
                    <div className="flex items-center gap-3">
                      <svg className="w-5 h-5 md:w-6 md:h-6 3xl:w-7 3xl:h-7 text-black group-hover:text-white transition-colors" viewBox="0 0 384 512" fill="currentColor">
                        <path d="M318.7 268.7c-.2-36.7 16.4-64.4 50-84.8-18.8-26.9-47.2-41.7-84.7-44.6-35.5-2.8-74.3 20.7-88.5 20.7-15 0-49.4-19.7-76.4-19.7C63.3 141.2 4 184.8 4 273.5q0 39.3 14.4 81.2c12.8 36.7 59 126.7 107.2 125.2 25.2-.6 43-17.9 75.8-17.9 31.8 0 48.3 17.9 76.4 17.9 48.6-.7 90.4-82.5 102.6-119.3-65.2-30.7-61.7-90-61.7-91.9zm-56.6-164.2c31.1-33.1 27.6-70.9 26.5-81.2-22.1.9-46.7 15-62 31.5a66.2 66.2 0 0 0-16 41.6c0 .1.1.2.1.2 24.1 0 40.7-11.2 51.4-22.1z" />
                      </svg>
                      <div className="flex flex-col items-start leading-tight">
                        <span className="text-[7px] md:text-[8px] 3xl:text-[9px] uppercase tracking-tighter text-black/60 group-hover:text-white/60">Download on the</span>
                        <span className="text-xs md:text-sm 3xl:text-base font-bold text-black group-hover:text-white transition-colors">App Store</span>
                      </div>
                    </div>
                  </a>
                  {/* </button> */}
                </div>
              </div>
            </div>
          </div>

          {/* Floating Email Icon - hides when form open */}
          {!showNewsletterContact && (
            <div className="fixed bottom-3 md:bottom-6 lg:bottom-6 xl:bottom-6 right-3 md:right-6 lg:right-6 xl:right-6 z-[100]">
              <button
                onClick={() => setShowNewsletterContact(true)}
                className="bg-[#997862] hover:bg-[#2D241E] transition-all duration-300 flex items-center  justify-center w-[52px] h-[52px] md:w-[52px] md:h-[52px] lg:w-[60px] lg:h-[60px] xl:w-[62px] xl:h-[62px] 2xl:w-[62px] 2xl:h-[62px] 3xl:w-[62px] 3xl:h-[62px] 4xl:w-[62px] 4xl:h-[62px] rounded-full shadow-xl group"
                aria-label="Open Contact Form"
              >
                <svg className="w-8 h-8 transition-transform group-hover:scale-110" fill="none" stroke="white" strokeWidth="1.6" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M21.75 6.75v10.5a2.25 2.25 0 01-2.25 2.25h-15a2.25 2.25 0 01-2.25-2.25V6.75m19.5 0A2.25 2.25 0 0019.5 4.5h-15a2.25 2.25 0 00-2.25 2.25m19.5 0v.243a2.25 2.25 0 01-1.07 1.916l-7.5 4.615a2.25 2.25 0 01-2.36 0L3.32 8.91a2.25 2.25 0 01-1.07-1.916V6.75" />
                </svg>
              </button>
            </div>
          )}

          {/* Contact Form Popup */}
          {showNewsletterContact && (
            <div
              ref={newsletterContactRef}
              className={`fixed bottom-4 right-4 sm:bottom-6 sm:right-6 md:bottom-8 md:right-8 lg:bottom-6 lg:right-6 xl:bottom-6 xl:right-6 w-[91%] sm:w-[340px] md:w-[380px] h-auto max-h-[88vh] bg-white rounded-2xl z-[100] overflow-y-auto ${isClosingNewsletter
                ? "animate-out fade-out zoom-out slide-out-to-bottom-4 duration-300"
                : "animate-in fade-in zoom-in slide-in-from-bottom-4 duration-300"
                }`}
              style={{
                boxShadow: "0 8px 32px rgba(0,0,0,0.15)",
                border: "0.5px solid rgba(0,0,0,0.08)",
                transformOrigin: "bottom right",
                overflow: "visible",
              }}
            >
              {/*  Close Button — top center */}
              <button
                onClick={closeNewsletter}
                className="absolute -top-[58px] left-[90%] -translate-x-1/2 w-11 h-11 rounded-full flex items-center justify-center z-[110] transition-all duration-200 hover:scale-110 active:scale-95"
                style={{
                  background: "#997862",
                  boxShadow: "0 4px 12px rgba(81, 58, 66, 0.4)",
                }}
              >
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M6 9l6 6 6-6" />
                </svg>
              </button>

              {/* Form Content */}
              <div className="p-6 sm:p-7 mt-2 md:mt-4">
                <h2 className="text-[22px] sm:text-[26px] font-body text-[#2D241E] mb-6 md:mb-10 ">
                  Contact Us
                </h2>

                <form onSubmit={handleNewsletterContactSubmit} className="flex flex-col gap-2">

                  {/* Name */}
                  <div className="mb-6">
                    <input
                      type="text"
                      placeholder="Name"
                      required
                      value={newsletterContactData.name}
                      onChange={(e) => setNewsletterContactData({ ...newsletterContactData, name: e.target.value })}
                      className="w-full h-11  bg-transparent text-[15px] 3xl:text-[18px] text-gray-800 placeholder-gray-400 outline-none transition-all duration-200 focus:border-b-[#997862]"
                      style={{ border: "none", borderBottom: "1.5px solid #e0e0e0" }}
                      onFocus={(e) => (e.target.style.borderBottomColor = "#997862")}
                      onBlur={(e) => (e.target.style.borderBottomColor = "#e0e0e0")}
                    />
                  </div>

                  {/* Phone */}
                  <div className="mb-6 flex items-center transition-all duration-200" style={{ borderBottom: "1.5px solid #e0e0e0" }}>
                    {newsletterContactData.phone && (
                      <span className="text-[15px] 3xl:text-[18px] text-gray-800 pr-1 animate-in fade-in slide-in-from-left-2 duration-300">
                        +91
                      </span>
                    )}
                    <input
                      type="tel"
                      placeholder={newsletterContactData.phone ? "" : "+91 Phone number"}
                      required
                      maxLength={10}
                      minLength={0}
                      value={newsletterContactData.phone}
                      onChange={(e) => {
                        const val = e.target.value.replace(/\D/g, "");
                        setNewsletterContactData({ ...newsletterContactData, phone: val });
                      }}
                      className="w-full h-11 bg-transparent text-[15px] 3xl:text-[18px] text-gray-800 placeholder-gray-400 outline-none"
                      style={{ border: "none" }}
                      onFocus={(e) => {
                        const parent = e.currentTarget.parentElement;
                        if (parent) parent.style.borderBottomColor = "#997862";
                      }}
                      onBlur={(e) => {
                        const parent = e.currentTarget.parentElement;
                        if (parent) parent.style.borderBottomColor = "#e0e0e0";
                      }}
                    />
                  </div>

                  {/* Email */}
                  <div className="mb-8">
                    <input
                      type="email"
                      placeholder="E-mail address"
                      required
                      value={newsletterContactData.email}
                      onChange={(e) => setNewsletterContactData({ ...newsletterContactData, email: e.target.value })}
                      className="w-full h-11 bg-transparent text-[15px] 3xl:text-[18px]  text-gray-800 placeholder-gray-400 outline-none transition-all duration-200"
                      style={{ border: "none", borderBottom: "1.5px solid #e0e0e0" }}
                      onFocus={(e) => (e.target.style.borderBottomColor = "#997862")}
                      onBlur={(e) => (e.target.style.borderBottomColor = "#e0e0e0")}
                    />
                  </div>

                  {/* Privacy Text */}
                  <p className="text-[12px] text-[#2D241E] leading-relaxed mb-5">
                    Tell us your vision, occasion, or mood — our AI stylist will transform it into a signature look crafted just for you
                  </p>

                  {/* Submit Button */}
                  <div className="flex justify-end">
                    <button
                      type="submit"
                      disabled={isSubmittingContact}
                      className="px-11 py-3 rounded  text-white text-[15px] font-semibold transition-all duration-200 hover:scale-105 active:scale-95"
                      style={{
                        background: isSubmittingContact ? "#2D241E" : "#997862",
                        boxShadow: "0 4px 14px rgba(153,120,98,0.35)",
                      }}
                    >
                      {isSubmittingContact ? "Sending..." : "Submit"}
                    </button>
                  </div>

                </form>
              </div>
            </div>
          )}
        </section>
        <Footer />
      </div>
    </div >
  );
};

export default Index;
// ayus