import { useEffect } from "react";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { Link } from "react-router-dom";


const Privacy = () => {
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <div className="min-h-screen bg-background">
      <Header />

      <main className="pt-32 pb-20">
        <div className="container-wide px-6 lg:px-12 animate-fade-up">
          {/* Breadcrumb */}
          <nav className="mb-8">
            <ol className="flex items-center gap-2 text-[12px] md:text-[14px] lg:text-[16px] xl:text-[18px] text-muted-foreground">
              <li>
                <Link to="/" className="hover:text-primary transition-colors">Home</Link>
              </li>
              <li>/</li>
              <li className="text-foreground  ">Privacy Policy</li>
            </ol>
          </nav>

          {/* <h1 className="font-display text-4xl md:text-5xl font-semibold text-foreground mb-4">
            Privacy Policy
          </h1> */}

          <div className="prose prose-lg max-w-none">
            <section className="mb-12">
              <h2 className="font-body text-[14px] md:text-[16px] lg:text-[18px] xl:text-[20px]  font-semibold text-foreground mb-4">
                1. Introduction
              </h2>
              <p className="text-muted-foreground text-[12px] md:text-[14px] lg:text-[16px] xl:text-[18px] leading-relaxed">
                Welcome to{" "}
                <span
                  onClick={() => (window.location.href = "https://vousvous.com/")}
                  className="text-primary cursor-pointer hover:underline"
                >
                  vousvous.com
                </span>
                . Your privacy is important to us, and we are committed to safeguarding your personal information. This Privacy Policy explains how we collect, use, share, and protect your data when you visit our APP, make a purchase, or interact with our services.
              </p>
            </section>

            <section className="mb-12">
              <h2 className="font-body text-[14px]  md:text-[16px] lg:text-[18px] xl:text-[20px]  font-semibold text-foreground mb-4">
                2. Information We Collect
              </h2>
              <p className="text-muted-foreground text-[12px] md:text-[14px] lg:text-[16px] xl:text-[18px] leading-relaxed mb-4">
                We collect personal information to provide you with the best possible experience. This includes:
              </p>

              <div className="space-y-4 mb-4">
                <div>
                  <p className="text-foreground font-semibold mb-2 text-[14px] md:text-[16px] lg:text-[18px] xl:text-[20px] ">Information You Provide Directly</p>
                  <p className="text-muted-foreground leading-relaxed mb-2 text-[12px] md:text-[14px] lg:text-[16px] xl:text-[18px] ">
                    <strong>Account and Profile Information:</strong> Your name, email address, password, and clothing preferences when creating an account.
                  </p>
                  <p className="text-muted-foreground leading-relaxed mb-2 text-[12px] md:text-[14px] lg:text-[16px] xl:text-[18px] ">
                    <strong>Order Details:</strong> Billing and shipping addresses, phone number, and payment information (e.g., credit/debit card details) for processing purchases.
                  </p>
                  <p className="text-muted-foreground leading-relaxed mb-2 text-[12px] md:text-[14px] lg:text-[16px] xl:text-[18px] ">
                    <strong>Customer Support:</strong> Any information you provide when contacting our support team.
                  </p>
                  <p className="text-muted-foreground leading-relaxed mb-2 text-[12px] md:text-[14px] lg:text-[16px] xl:text-[18px] ">
                    <strong>Marketing Preferences:</strong> Your choices regarding promotional emails, newsletters, and offers.
                  </p>
                </div>

                <div>
                  <p className="text-foreground font-semibold mb-2 text-[14px] md:text-[16px] lg:text-[18px] xl:text-[20px] ">Information Collected Automatically</p>
                  <p className="text-muted-foreground leading-relaxed mb-2 text-[12px] md:text-[14px] lg:text-[16px] xl:text-[18px] ">
                    <strong>Device Information:</strong> Your IP address, browser type, operating system, and device identifiers.
                  </p>
                  <p className="text-muted-foreground leading-relaxed mb-2 text-[12px] md:text-[14px] lg:text-[16px] xl:text-[18px] ">
                    <strong>Browsing Activity:</strong> Details of your interactions with our website, including viewed products and visited pages.
                  </p>
                  <p className="text-muted-foreground leading-relaxed mb-2 text-[12px] md:text-[14px] lg:text-[16px] xl:text-[18px] ">
                    <strong>Cookies and Tracking Technologies:</strong> We use cookies, pixels, and similar tools to enhance your experience, analyze site usage, and personalize content. You can manage cookie preferences via your browser settings.
                  </p>
                </div>

                <div>
                  <p className="text-foreground font-semibold mb-2 text-[14px] md:text-[16px] lg:text-[18px] xl:text-[20px] ">Information from Third Parties</p>
                  <p className="text-muted-foreground leading-relaxed mb-2 text-[12px] md:text-[14px] lg:text-[16px] xl:text-[18px] ">
                    <strong>Payment Processors:</strong> Securely handle financial transactions; we do not store full payment card details.
                  </p>
                  <p className="text-muted-foreground leading-relaxed mb-2 text-[12px] md:text-[14px] lg:text-[16px] xl:text-[18px] ">
                    <strong>Shipping Partners:</strong> Use your contact and address details to deliver orders.
                  </p>
                  <p className="text-muted-foreground leading-relaxed text-[12px] md:text-[14px] lg:text-[16px] xl:text-[18px] ">
                    <strong>Analytics and Advertising Providers:</strong> Services like Google Analytics help us understand usage trends and improve our marketing efforts.
                  </p>
                </div>
              </div>
            </section>

            <section className="mb-12">
              <h2 className="font-body text-[14px] md:text-[16px] lg:text-[18px] xl:text-[20px]  font-semibold text-foreground mb-4">
                3. How We Use Your Information
              </h2>
              <p className="text-muted-foreground leading-relaxed mb-4 text-[12px] md:text-[14px] lg:text-[16px] xl:text-[18px] ">
                We use your information for the following purposes:
              </p>
              <div className="space-y-2 text-muted-foreground  text-[12px] md:text-[14px] lg:text-[16px] xl:text-[18px] ">
                <p className="leading-relaxed">
                  <strong>To Provide Our Services:</strong> Process orders, manage accounts, and offer customer support.
                </p>
                <p className="leading-relaxed">
                  <strong>To Personalize Your Experience:</strong> Display relevant products and recommendations based on your browsing and purchase history.
                </p>
                <p className="leading-relaxed">
                  <strong>For Marketing:</strong> With your consent, send updates about new arrivals, promotions, and offers. You may opt out anytime.
                </p>
                <p className="leading-relaxed">
                  <strong>For Analytics and Improvement:</strong> Evaluate and enhance our website, products, and services.
                </p>
                <p className="leading-relaxed">
                  <strong>To Prevent Fraud:</strong> Detect and mitigate unauthorized or suspicious activities.
                </p>
              </div>
            </section>

            <section className="mb-12">
              <h2 className="font-body text-[14px] md:text-[16px] lg:text-[18px] xl:text-[20px]  font-semibold text-foreground mb-4  ">
                4. Sharing Your Information
              </h2>
              <p className="text-muted-foreground leading-relaxed mb-4 text-[12px] md:text-[14px] lg:text-[16px] xl:text-[18px] ">
                We share your data only when necessary and with trusted partners who comply with applicable privacy laws.
              </p>
              <div className="space-y-2 text-muted-foreground text-[12px] md:text-[14px] lg:text-[16px] xl:text-[18px] ">
                <p className="leading-relaxed">
                  <strong>Service Providers:</strong> Payment processors, delivery partners, and marketing platforms assisting in our operations.
                </p>
                <p className="leading-relaxed">
                  <strong>Legal Obligations:</strong> We may disclose information if required by law or to protect our rights, property, or safety.
                </p>
                <p className="leading-relaxed">
                  We never sell your personal information.
                </p>
              </div>
            </section>

            <section className="mb-12">
              <h2 className="font-body text-[14px] md:text-[16px] lg:text-[18px] xl:text-[20px]  font-semibold text-foreground mb-4  ">
                5. Your Rights and Choices
              </h2>
              <p className="text-muted-foreground leading-relaxed mb-4 text-[12px] md:text-[14px] lg:text-[16px] xl:text-[18px] ">
                Depending on your jurisdiction, you may have the following rights:
              </p>
              <div className="space-y-2 text-muted-foreground text-[12px] md:text-[14px] lg:text-[16px] xl:text-[18px] ">
                <p className="leading-relaxed">
                  <strong>Access & Correction:</strong> Request access to or correction of the personal data we hold about you.
                </p>
                <p className="leading-relaxed">
                  <strong>Deletion:</strong> Request deletion of your data where legally applicable.
                </p>
                <p className="leading-relaxed">
                  <strong>Opt-Out of Marketing:</strong> Unsubscribe via email links or contact us directly.
                </p>
                <p className="leading-relaxed">
                  <strong>Do Not Track:</strong> We do not modify our data collection practices in response to browser DNT signals.
                </p>
              </div>
            </section>

            <section className="mb-12">
              <h2 className="font-body text-[14px] md:text-[16px] lg:text-[18px] xl:text-[20px]  font-semibold text-foreground mb-4  ">
                6. Data Security
              </h2>
              <p className="text-muted-foreground leading-relaxed text-[12px] md:text-[14px] lg:text-[16px] xl:text-[18px] ">
                We implement appropriate technical and organizational measures—such as encryption, secure servers, and firewalls—to protect your information. However, please note that no online transmission or storage method is completely secure.
              </p>
            </section>

            <section className="mb-12">
              <h2 className="font-body text-[14px] md:text-[16px] lg:text-[18px] xl:text-[20px]  font-semibold text-foreground mb-4  ">
                7. Updates to This Policy
              </h2>
              <p className="text-muted-foreground leading-relaxed text-[12px] md:text-[14px] lg:text-[16px] xl:text-[18px] ">
                We may update this Privacy Policy periodically. Any changes will be posted here with an updated "Last Updated" date. Significant updates will be communicated via email or a notice on our website.
              </p>
            </section>

            <section>
              <h2 className="font-body text-[14px] md:text-[16px] lg:text-[18px] xl:text-[20px]  font-semibold text-foreground mb-4  ">
                8. Contact Us
              </h2>
              <p className="text-muted-foreground leading-relaxed mb-4 text-[12px] md:text-[14px] lg:text-[16px] xl:text-[18px] ">
                For questions or concerns about this Privacy Policy, please contact us:
              </p>
              <div className="mt-4 p-6 bg-secondary rounded-2xl">
                <p className="text-muted-foreground leading-relaxed mb-2 text-[12px] md:text-[14px] lg:text-[16px] xl:text-[18px] ">
                  📧 Email:
                </p>
                <p className="text-muted-foreground leading-relaxed text-[12px] md:text-[14px] lg:text-[16px] xl:text-[18px] ">
                  🏢 Address: E331, Phase 8B, Industrial Area, Sector 74, Sahibzada Ajit Singh Nagar, Punjab 160055
                </p>
              </div>
            </section>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
};

export default Privacy;
