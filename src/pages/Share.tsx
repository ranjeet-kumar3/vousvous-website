import React, { useEffect, useState } from 'react';

export default function Share() {
    const [status, setStatus] = useState('Opening app...');
    const [showReferralBadge, setShowReferralBadge] = useState(false);
    const [referralCode, setReferralCode] = useState('');
    const [androidUrl, setAndroidUrl] = useState('#');
    const [iosUrl, setIosUrl] = useState('#');
    const [showSpinner, setShowSpinner] = useState(true);
    


    const CONFIG = {
        androidPackage: "com.vrozart.vousvous",
        // iosAppId: "YOUR_IOS_APP_ID",
        iosAppId: "id6758098618",
        playStoreUrl: "https://play.google.com/store/apps/details?id=com.vrozart.vousvous",
        // appStoreUrl: "https://apps.apple.com/app/id6758098618",
        appStoreUrl: "https://apps.apple.com/us/app/vousvous/id6758098618",
        deepLinkScheme: "vousvous://share"
    };

    function getPlatform() {
        const ua = navigator.userAgent || "";
        return {
            isIOS: /iPad|iPhone|iPod/.test(ua) && !(window as any).MSStream,
            isAndroid: /android/i.test(ua)
        };
    }

    function getParams() {
        const params = new URLSearchParams(window.location.search);
        return {
            referralCode: params.get("refferalCode") || params.get("referralCode") || params.get("referral_code"),
        };
    }

    function buildDeepLink(params) {
        let url = CONFIG.deepLinkScheme;
        const query = [];

        if (params.referralCode) query.push(`refferalCode=${encodeURIComponent(params.referralCode)}`);

        return query.length ? `${url}?${query.join("&")}` : url;
    }

    function buildPlayStoreUrl(referralCode) {
        let url = CONFIG.playStoreUrl;

        if (referralCode) {
            const referrerParams = `utm_source=referral&refferalCode=${encodeURIComponent(referralCode)}`;
            url += `&referrer=${encodeURIComponent(referrerParams)}`;
        }

        return url;
    }

    function copyToClipboard(text) {
        try {
            const textarea = document.createElement("textarea");
            textarea.value = text;
            textarea.style.position = "fixed";
            textarea.style.opacity = "0";
            document.body.appendChild(textarea);
            textarea.select();
            document.execCommand("copy");
            document.body.removeChild(textarea);
            return true;
        } catch (e) {
            return false;
        }
    }

    function tryOpenApp(deepLink, onFail) {
        let opened = false;
        const start = Date.now();

        const onHidden = () => { opened = true; };
        document.addEventListener("visibilitychange", onHidden);
        window.addEventListener("blur", onHidden);

        window.location.href = deepLink;

        setTimeout(() => {
            document.removeEventListener("visibilitychange", onHidden);
            window.removeEventListener("blur", onHidden);

            if (!opened && !document.hidden && Date.now() - start < 2000) {
                onFail();
            }
        }, 1500);
    }

    useEffect(() => {
        const platform = getPlatform();
        const params = getParams();

        if (params.referralCode) {
            setShowReferralBadge(true);
            setReferralCode(params.referralCode);
        }

        const playStoreUrl = buildPlayStoreUrl(params.referralCode);
        const appStoreUrl = CONFIG.appStoreUrl;

        setAndroidUrl(playStoreUrl);
        setIosUrl(appStoreUrl);

        if (platform.isIOS && params.referralCode) {
            copyToClipboard(`refferalCode-${params.referralCode}`);
        }

        const deepLink = buildDeepLink(params);

        if (platform.isAndroid) {
            setStatus("Opening app...");

            tryOpenApp(deepLink, () => {
                setStatus("Redirecting to Play Store...");
                window.location.href = playStoreUrl;
            });

        } else if (platform.isIOS) {
            setStatus("Opening app...");

            tryOpenApp(deepLink, () => {
                setStatus("Redirecting to App Store...");
                window.location.href = appStoreUrl;
            });

        } else {
            setStatus("Choose your platform below");
            setShowSpinner(false);
        }
    }, []);

    return (
        <div className="min-h-screen flex flex-col items-center justify-center bg-background p-6 font-body relative overflow-hidden">
            {/* Background decoration */}
            <div className="absolute top-0 left-0 w-full h-full opacity-40 pointer-events-none overflow-hidden">
                <div className="absolute -top-[20%] -left-[10%] w-[50%] h-[50%] rounded-full bg-rose-100/50 blur-[100px]" />
                <div className="absolute top-[40%] -right-[10%] w-[40%] h-[40%] rounded-full bg-primary/10 blur-[100px]" />
            </div>

            <div className="z-10 w-full max-w-2xl flex flex-col items-center text-center animate-fade-up">
                {/* Main Logo */}
                <img
                    src="/favicon.svg"
                    alt="VousVous"
                    className="w-20 h-20 md:w-24 md:h-24 mb-10 object-contain drop-shadow-sm"
                />

                {/* Status Pill */}
                <div className="inline-flex items-center justify-center px-6 py-2.5 rounded-full bg-[#FCF5F3] border border-[#F0DED9] mb-10 shadow-sm">
                    {showSpinner && (
                        <div className="w-3 h-3 border-[1.5px] border-[#DFAcA2] border-t-[#B76E79] rounded-full animate-spin mr-3"></div>
                    )}
                    <span className="text-sm font-medium text-[#B76E79]">{status}</span>
                </div>

                {/* Headline */}
                <h1 className="text-5xl md:text-6xl lg:text-7xl font-display font-bold tracking-tight text-foreground mb-6 leading-[1.1]">
                    Experience AI <br />
                    <span className="font-serif italic text-[#B76E79]">Couture</span>
                </h1>

                {/* Subtext */}
                <p className="text-lg text-muted-foreground/80 max-w-lg mb-12 font-light leading-relaxed">
                    We're taking you to the app store to start your journey into personalized fashion.
                </p>

                {/* App Store Buttons */}
                <div className="flex flex-col sm:flex-row gap-4 w-full sm:w-auto justify-center mb-16">
                    <a
                        href={androidUrl}
                        className="group flex items-center bg-[#1a1a1a] text-white rounded-xl px-5 py-3 pr-8 transition-all hover:scale-105 active:scale-95 hover:shadow-xl hover:bg-black min-w-[200px]"
                    >
                        <svg viewBox="0 0 24 24" className="w-8 h-8 mr-4 fill-current">
                            <path d="M3,20.5V3.5C3,2.91 3.34,2.39 3.84,2.15L13.69,12L3.84,21.85C3.34,21.6 3,21.09 3,20.5M16.81,15.12L6.05,21.34L14.54,12.85L16.81,15.12M20.3,12C20.3,11.01 19.81,10.11 19,9.5L17.5,8.36L15.39,12L17.5,15.64L19,14.5C19.81,13.89 20.3,12.99 20.3,12M16.81,8.88L14.54,11.15L6.05,2.66L16.81,8.88Z" />
                        </svg>
                        <div className="flex flex-col items-start">
                            <span className="text-[10px] uppercase font-bold tracking-wider opacity-80">Get it on</span>
                            <span className="text-lg font-bold font-sans -mt-1">Google Play</span>
                        </div>
                    </a>

                    <a
                        href={iosUrl}
                        className="group flex items-center bg-white text-black border border-gray-200 rounded-xl px-5 py-3 pr-8 transition-all hover:scale-105 active:scale-95 hover:shadow-xl min-w-[200px]"
                    >
                        <svg viewBox="0 0 24 24" className="w-8 h-8 mr-4 fill-current">
                            <path d="M18.71 19.5c-.83 1.24-1.71 2.45-3.05 2.47-1.34.03-1.77-.79-3.29-.79-1.53 0-2 .77-3.27.82-1.31.05-2.3-1.32-3.14-2.53C4.25 17 2.94 12.45 4.7 9.39c.87-1.52 2.43-2.48 4.12-2.51 1.28-.02 2.5.87 3.29.87.78 0 2.26-1.07 3.81-.91.65.03 2.47.26 3.64 1.98-.09.06-2.17 1.28-2.15 3.81.03 3.02 2.65 4.03 2.68 4.04-.03.07-.42 1.44-1.38 2.83M13 3.5c.73-.83 1.94-1.46 2.94-1.5.13 1.17-.34 2.35-1.04 3.19-.69.85-1.83 1.51-2.95 1.42-.15-1.15.41-2.35 1.05-3.11z" />
                        </svg>
                        <div className="flex flex-col items-start">
                            <span className="text-[10px] uppercase font-bold tracking-wider opacity-60">Download on the</span>
                            <span className="text-lg font-bold font-sans -mt-1">App Store</span>
                        </div>
                    </a>
                </div>

                {/* Footer Text */}
                <p className="text-sm text-muted-foreground/50">
                    Not working? Click one of the buttons above.
                </p>

                {showReferralBadge && (
                    <div className="mt-8 bg-rose-50 border border-rose-100 rounded-lg py-2 px-4 shadow-sm animate-scale-in">
                        <span className="text-[#B76E79] text-sm">Referral code applied: </span>
                        <span className="font-mono font-bold text-[#B76E79]">{referralCode}</span>
                    </div>
                )}
            </div>
        </div>
    );
}