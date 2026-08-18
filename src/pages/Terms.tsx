import { useEffect } from "react";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { Link } from "react-router-dom";



const Terms = () => {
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
                <Link to="/" className="hover:text-primary  transition-colors"> Home</Link>
              </li>
              <li>/</li>
              <li className="text-foreground  ">Terms & Conditions</li>
            </ol>
          </nav>

          {/* <h1 className="font-display text-4xl md:text-5xl font-semibold text-foreground mb-4">
            Terms & Conditions
          </h1>
          <p className="text-muted-foreground mb-12">
            Last updated: December 5, 2024
          </p> */}

          <div className="prose prose-lg max-w-none">
            <section className="mb-12">
              <h2 className="font-body text-[14px] md:text-[16px] lg:text-[18px] xl:text-[20px]  font-semibold text-foreground mb-4  ">
                {/* 1. Agreement to Terms */}
                1. Acceptance of Terms
              </h2>
              <p className="text-muted-foreground leading-relaxed mb-4 text-[12px] md:text-[14px] lg:text-[16px] xl:text-[18px] ">
                Welcome to{" "}
                <span
                  onClick={() => (window.location.href = "https://vousvous.com/")}
                  className="text-primary cursor-pointer hover:underline"
                >
                  vousvous.com
                </span>
                {" "}By accessing or using our platform you agree to be bound by these Terms & Conditions.<br /> If you do not agree we kindly request that you refrain from using the app
              </p>
              {/* <p className="text-muted-foreground leading-relaxed">
                These Terms apply to all visitors, users, and others who access or use our AI-powered
                fashion design platform and custom dress manufacturing services.
              </p> */}
            </section>

            <section className="mb-12">
              <h2 className="font-body text-[14px] md:text-[16px] lg:text-[18px] xl:text-[20px]  font-semibold text-foreground mb-4  ">
                2. Our Platform
              </h2>
              <p className="text-muted-foreground leading-relaxed mb-4 text-[12px] md:text-[14px] lg:text-[16px] xl:text-[18px] ">
                VousVous is a design-led fashion platform that enables users to create personalized outfits through an AI-powered styling experience.

              </p>
              <p className="text-muted-foreground leading-relaxed mb-4 text-[12px] md:text-[14px] lg:text-[16px] xl:text-[18px] ">
                You agree to use the platform responsibly and provide accurate information to ensure the best possible experience.

              </p>
              {/* <ul className="list-disc list-inside text-muted-foreground space-y-2">
                <li>Create custom dress designs using artificial intelligence technology</li>
                <li>Input personal style preferences, measurements, and design inspirations</li>
                <li>Generate and refine unique fashion designs</li>
                <li>Order custom-manufactured dresses based on approved AI-generated designs</li>
                <li>Receive professionally crafted garments delivered to your address</li>
              </ul> */}
            </section>

            <section className="mb-12">
              <h2 className="font-body text-[14px] md:text-[16px] lg:text-[18px] xl:text-[20px]  font-semibold text-foreground mb-4  ">
                3 AI-Driven Design Experience
              </h2>
              <p className="text-muted-foreground leading-relaxed mb-4 text-[12px] md:text-[14px] lg:text-[16px] xl:text-[18px] ">
                Our AI styling assistant generates outfit concepts based on your preferences and inputs.
              </p>
              <ul className="list-disc list-inside text-muted-foreground space-y-2 text-[12px] md:text-[14px] lg:text-[16px] xl:text-[18px] ">
                <li>These designs are curated for inspiration and visualization</li>
                <li>Final garments may vary slightly due to fabric, craftsmanship, and production processes</li>
                <li>VousVous strives to maintain the closest possible alignment with the generated design</li>
              </ul>
            </section>

            <section className="mb-12">
              <h2 className="font-body text-[14px] md:text-[16px] lg:text-[18px] xl:text-[20px]  font-semibold text-foreground mb-4  ">
                4. Customization & Order Process
              </h2>
              <p className="text-muted-foreground leading-relaxed mb-4 text-[12px] md:text-[14px] lg:text-[16px] xl:text-[18px] ">
                Every piece created on VousVous is uniquely tailored
              </p>
              <ul className="list-disc list-inside text-muted-foreground space-y-2 mb-4  text-[12px] md:text-[14px] lg:text-[16px] xl:text-[18px] ">
                <li>Customization requests are processed based on your selected preferences</li>
                <li>Once a design request or order is confirmed, modifications may be limited</li>
                <li>All orders are subject to feasibility, material availability, and designer approval</li>
              </ul>
              {/* <p className="text-muted-foreground leading-relaxed">
                You represent that any images, references, or content you upload does not infringe on
                third-party intellectual property rights.
              </p> */}
            </section>

            <section className="mb-12">
              <h2 className="font-body text-[14px] md:text-[16px] lg:text-[18px] xl:text-[20px]  font-semibold text-foreground mb-4  ">
                5. Pricing & Quotations
              </h2>
              <p className="text-muted-foreground leading-relaxed mb-4 text-[12px] md:text-[14px] lg:text-[16px] xl:text-[18px] ">
                Pricing is determined based on design complexity and customization requirements
              </p>
              <ul className="list-disc list-inside text-muted-foreground space-y-2  text-[12px] md:text-[14px] lg:text-[16px] xl:text-[18px] ">
                <li>Quotes are shared after review and validation</li>
                <li>VousVous reserves the right to accept or decline requests based on internal criteria</li>
                <li>Final pricing may vary depending on selected customizations</li>
              </ul>
            </section>

            <section className="mb-12">
              <h2 className="font-body text-[14px] md:text-[16px] lg:text-[18px] xl:text-[20px]  font-semibold text-foreground mb-4  ">
                6. Designer Network
              </h2>
              <p className="text-muted-foreground leading-relaxed mb-4 text-[12px] md:text-[14px] lg:text-[16px] xl:text-[18px] ">
                VousVous collaborates with a curated network of independent designers and partners:
              </p>
              <ul className="list-disc list-inside text-muted-foreground space-y-2 text-[12px] md:text-[14px] lg:text-[16px] xl:text-[18px] ">
                <li>Designers are responsible for the creation and fulfillment of garments</li>
                <li>VousVous acts as a facilitator, ensuring a seamless connection between you and the designer</li>
                <li>We strive to maintain high standards of quality and craftsmanship across all orders</li>
              </ul>
            </section>

            <section className="mb-12">
              <h2 className="font-body text-[14px] md:text-[16px] lg:text-[18px] xl:text-[20px]  font-semibold text-foreground mb-4  ">
                7. Payments & Refunds
              </h2>
              {/* <p className="text-muted-foreground leading-relaxed mb-4">
                Our shipping policies include:
              </p> */}
              <ul className="list-disc list-inside text-muted-foreground space-y-2 text-[12px] md:text-[14px] lg:text-[16px] xl:text-[18px] ">
                <li>Payments are to be made as per the confirmed quotation</li>
                <li>Due to the personalized nature of products, customized orders may not be eligible for refunds</li>
                <li>Any exceptions will be handled in accordance with our internal policies</li>
              </ul>
            </section>
            <section className="mb-12">
              <h2 className="font-body text-[14px] md:text-[16px] lg:text-[18px] xl:text-[20px]  font-semibold text-foreground mb-4  ">
                8. Return & Refund Policy

              </h2>
              <p className="text-muted-foreground leading-relaxed mb-4 text-[12px] md:text-[14px] lg:text-[16px] xl:text-[18px] ">
                We accept return requests within 7 days, starting from the day your order was delivered.
              </p>
              <p className="text-muted-foreground leading-relaxed mb-4 text-[12px] md:text-[14px] lg:text-[16px] xl:text-[18px] ">
                Returned items must comply with our returns policy:
              </p>
              <ul className="list-disc list-inside text-muted-foreground space-y-2 text-[12px] md:text-[14px] lg:text-[16px] xl:text-[18px] ">
                <li>Items must be returned unused, unworn, undamaged and with all original tags and packaging included</li>
                <li>Custom-made or personalized items cannot be returned unless the item arrives damaged, defective, or significantly different from the confirmed design</li>
                <li>Minor variations in color, fabric, or detailing may occur due to AI-generated visualization and handcrafted production, and will not be considered a defect</li>
                <li>Items that are altered, used, or damaged after delivery will not be accepted</li>
                <li>Any return request must be raised within 7 days of deliver</li>
              </ul>
              <p className="text-muted-foreground leading-relaxed mb-2 mt-4 text-[12px] md:text-[14px] lg:text-[16px] xl:text-[18px] ">Please ensure that products are handled with care while trying them on. Any returns that do not meet our policy will not be accepted</p>
              <p className="text-muted-foreground leading-relaxed mb-4 text-[12px] md:text-[14px] lg:text-[16px] xl:text-[18px] ">Customers may be required to bear return shipping costs unless:</p>
              <ul className="list-disc list-inside text-muted-foreground space-y-2 text-[12px] md:text-[14px] lg:text-[16px] xl:text-[18px] ">
                <li>The item received is incorrect</li>
                <li>The item is damaged or defective</li>
              </ul>
              <p className="text-muted-foreground leading-relaxed mb-2 mt-4 text-[12px] md:text-[14px] lg:text-[16px] xl:text-[18px] ">Returns will only be accepted after approval from the VousVous team. Any returns sent without prior approval may not be processed</p>
              <p className="text-muted-foreground leading-relaxed mb-4 text-[12px] md:text-[14px] lg:text-[16px] xl:text-[18px] ">Due to the personalized nature of our platform:</p>
              <ul className="list-disc list-inside text-muted-foreground space-y-2 text-[12px] md:text-[14px] lg:text-[16px] xl:text-[18px] ">
                <li>Most VousVous designs are made-to-order based on your selected preferences</li>
                <li>These items are non-returnable and non-refundable except in eligible cases mentioned above</li>
              </ul>
            </section>
            <section className="mb-12">
              <h2 className="font-body text-[14px] md:text-[16px] lg:text-[18px] xl:text-[20px]  font-semibold text-foreground mb-4  ">
                9. Refunds
              </h2>
              <p className="text-muted-foreground leading-relaxed mb-4 text-[12px] md:text-[14px] lg:text-[16px] xl:text-[18px] ">
                Approved refunds will be issued in the form of VousVous Wallet Coins:
              </p>
              <ul className="list-disc list-inside text-muted-foreground space-y-2 text-[12px] md:text-[14px] lg:text-[16px] xl:text-[18px] ">
                <li>The refund amount will be 50% of the total amount paid for the product</li>
                <li>Coins will be credited to your VousVous Wallet within a reasonable timeframe</li>
                <li>Wallet coins can be used for future purchases on the platform only</li>
                <li>Coins are non-transferable, non-withdrawable, and cannot be converted into cash</li>
              </ul>
              <p className="text-muted-foreground leading-relaxed mb-2 mt-4 text-[12px] md:text-[14px] lg:text-[16px] xl:text-[18px] ">To ensure a fair and high-quality experience, VousVous reserves the right to monitor return activity and may restrict future <br /> orders or accounts in case of misuse of the return policy.</p>
            </section>

            <section className="mb-12">
              <h2 className="font-body text-[14px] md:text-[16px] lg:text-[18px] xl:text-[20px]  font-semibold text-foreground mb-4  ">
                10. Order Cancellation
              </h2>
              <p className="text-muted-foreground leading-relaxed mb-4 text-[12px] md:text-[14px] lg:text-[16px] xl:text-[18px] ">If you wish to cancel your order:</p>
              <ul className="list-disc list-inside text-muted-foreground space-y-2 text-[12px] md:text-[14px] lg:text-[16px] xl:text-[18px] ">
                <li>TOrders can only be cancelled before production begins</li>
                <li>Once the product enters production, cancellation may not be possible</li>
              </ul>
              <p className="text-muted-foreground leading-relaxed mb-2 mt-4 text-[12px] md:text-[14px] lg:text-[16px] xl:text-[18px] ">To request a cancellation, you may contact us through the app with your order details.</p>
            </section>
            <section className="mb-12">
              <h2 className="font-body text-[14px] md:text-[16px] lg:text-[18px] xl:text-[20px]  font-semibold text-foreground mb-4  ">
                11. Important Note
              </h2>
              <p className="text-muted-foreground leading-relaxed mb-4 text-[12px] md:text-[14px] lg:text-[16px] xl:text-[18px] ">VousVous acts as a platform connecting users with independent designers. While we strive to ensure quality and accuracy,<br /> final products may vary slightly from digital designs due to production processes</p>
            </section>







            <section className="mb-12">
              <h2 className="font-body text-[14px] md:text-[16px] lg:text-[18px] xl:text-[20px]  font-semibold text-foreground mb-4  ">
                12. Intellectual Property
              </h2>
              <p className="text-muted-foreground leading-relaxed mb-4 text-[12px] md:text-[14px] lg:text-[16px] xl:text-[18px] ">
                All content on VousVous including AI-generated designs visuals and platform assets is owned or licensed by VousVous
              </p>
              <ul className="list-disc list-inside text-muted-foreground space-y-2 text-[12px] md:text-[14px] lg:text-[16px] xl:text-[18px] ">
                <li>Unauthorized use reproduction or distribution is strictly prohibited</li>
                <li>Designs generated on the platform remain part of the VousVous creative ecosystem</li>
              </ul>
            </section>

            <section className="mb-12">
              <h2 className="font-body text-[14px] md:text-[16px] lg:text-[18px] xl:text-[20px]  font-semibold text-foreground mb-4  ">
                13. Limitation of Liability
              </h2>
              <p className="text-muted-foreground leading-relaxed mb-4 text-[12px] md:text-[14px] lg:text-[16px] xl:text-[18px] ">
                While we aim to deliver excellence VousVous shall not be held liable for:
              </p>
              <ul className="list-disc list-inside text-muted-foreground space-y-2 text-[12px] md:text-[14px] lg:text-[16px] xl:text-[18px] ">
                <li>Minor variations between design visualization and final product</li>
                <li>Delays caused by external partners or unforeseen circumstances</li>
                <li>Outcomes affected by inaccurate user inputs</li>
              </ul>
            </section>

            <section className="mb-12">
              <h2 className="font-body text-[14px] md:text-[16px] lg:text-[18px] xl:text-[20px]  font-semibold text-foreground mb-4  ">
                14. Updates to Terms
              </h2>
              <p className="text-muted-foreground leading-relaxed text-[12px] md:text-[14px] lg:text-[16px] xl:text-[18px] ">
                VousVous reserves the right to update these Terms & Conditions at any time. Continued use of the platform indicates your acceptance of any revised terms

              </p>
            </section>

            <section>
              <h2 className="font-body text-[14px] md:text-[16px] lg:text-[18px] xl:text-[20px]  font-semibold text-foreground mb-4  ">
                15. Contact & Support
              </h2>
              <p className="text-muted-foreground leading-relaxed mb-4 text-[12px] md:text-[14px] lg:text-[16px] xl:text-[18px] ">
                For any queries, assistance, or feedback, please reach out to us through the app. We’re here to help you create your perfect look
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

export default Terms;
