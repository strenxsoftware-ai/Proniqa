"use client";

import { Navbar } from "@/components/navbar";
import { 
  Accordion, 
  AccordionContent, 
  AccordionItem, 
  AccordionTrigger 
} from "@/components/ui/accordion";
import { Truck, RotateCcw, ShieldCheck, Globe } from "lucide-react";

export default function ShippingAndReturns() {
  return (
    <div className="min-h-screen bg-background text-foreground flex flex-col">
      <Navbar />

      <main className="flex-1 max-w-4xl mx-auto w-full px-6 py-24 space-y-16">
        {/* Header Section */}
        <section className="text-center space-y-4">
          <h1 className="text-5xl md:text-6xl font-headline tracking-widest uppercase">
            Client <span className="text-primary italic">Concierge</span>
          </h1>
          <p className="opacity-60 max-w-xl mx-auto font-body text-lg">
            Our commitment to your experience transcends the purchase. Discover our policies crafted for your peace of mind.
          </p>
        </section>

        {/* Highlight Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 py-12 border-y border-border/20">
          <div className="flex flex-col items-center text-center space-y-3">
            <Truck className="w-6 h-6 text-primary" />
            <h3 className="text-xs font-bold tracking-widest uppercase">Secure Shipping</h3>
            <p className="text-[10px] opacity-60">Insured & Tracked</p>
          </div>
          <div className="flex flex-col items-center text-center space-y-3">
            <RotateCcw className="w-6 h-6 text-primary" />
            <h3 className="text-xs font-bold tracking-widest uppercase">7-Day Returns</h3>
            <p className="text-[10px] opacity-60">Easy & Seamless</p>
          </div>
          <div className="flex flex-col items-center text-center space-y-3">
            <ShieldCheck className="w-6 h-6 text-primary" />
            <h3 className="text-xs font-bold tracking-widest uppercase">Purity Guaranteed</h3>
            <p className="text-[10px] opacity-60">Quality Inspected</p>
          </div>
          <div className="flex flex-col items-center text-center space-y-3">
            <Globe className="w-6 h-6 text-primary" />
            <h3 className="text-xs font-bold tracking-widest uppercase">Worldwide</h3>
            <p className="text-[10px] opacity-60">Luxury Everywhere</p>
          </div>
        </div>

        {/* Detailed Policies */}
        <section className="space-y-12">
          <div className="space-y-6">
            <h2 className="text-2xl font-headline tracking-wider uppercase text-primary">Shipping Philosophy</h2>
            <div className="space-y-4 text-sm opacity-80 leading-relaxed font-light">
              <p>
                At Proniqa, we believe the arrival of your jewellery should be as magical as the pieces themselves. 
                Each order is hand-packed in our signature velvet-lined boxes and shipped via our elite courier partners.
              </p>
              <ul className="list-disc pl-5 space-y-2">
                <li><strong>Domestic (India):</strong> Complimentary standard shipping on orders over ₹5,000. Delivery typically within 3-5 business days.</li>
                <li><strong>International:</strong> Flat rate shipping of $35. Delivery within 7-12 business days depending on customs.</li>
                <li><strong>Tracking:</strong> A unique tracking link will be whispered to your email as soon as your package departs our atelier.</li>
              </ul>
            </div>
          </div>

          <div className="space-y-6">
            <h2 className="text-2xl font-headline tracking-wider uppercase text-primary">Returns & Exchanges</h2>
            <div className="space-y-4 text-sm opacity-80 leading-relaxed font-light">
              <p>
                If your chosen sparkle doesn't sing to your soul, we offer a graceful return process within 7 days of delivery.
              </p>
              <Accordion type="single" collapsible className="w-full">
                <AccordionItem value="item-1" className="border-border/30">
                  <AccordionTrigger className="font-headline tracking-wide hover:no-underline">How do I initiate a return?</AccordionTrigger>
                  <AccordionContent className="opacity-70 leading-relaxed">
                    Simply log into your Proniqa account or contact our concierge at <span className="text-primary italic">concierge@proniqa.com</span>. We will provide a pre-paid shipping label for eligible returns.
                  </AccordionContent>
                </AccordionItem>
                <AccordionItem value="item-2" className="border-border/30">
                  <AccordionTrigger className="font-headline tracking-wide hover:no-underline">Are there non-returnable items?</AccordionTrigger>
                  <AccordionContent className="opacity-70 leading-relaxed">
                    For hygiene reasons, earrings cannot be returned. Custom-made "Bespoqe" pieces are final sale.
                  </AccordionContent>
                </AccordionItem>
                <AccordionItem value="item-3" className="border-border/30">
                  <AccordionTrigger className="font-headline tracking-wide hover:no-underline">What is the exchange policy?</AccordionTrigger>
                  <AccordionContent className="opacity-70 leading-relaxed">
                    We offer one complimentary exchange per order. Should you wish for a different piece, we will arrange a swap at no additional courier cost to you.
                  </AccordionContent>
                </AccordionItem>
                <AccordionItem value="item-4" className="border-border/30">
                  <AccordionTrigger className="font-headline tracking-wide hover:no-underline">When will I receive my refund?</AccordionTrigger>
                  <AccordionContent className="opacity-70 leading-relaxed">
                    Once our quality inspection team verifies the item is in its original, unworn condition, your refund will be processed within 5 business days back to your original payment method.
                  </AccordionContent>
                </AccordionItem>
              </Accordion>
            </div>
          </div>
        </section>

        {/* Contact CTA */}
        <section className="bg-secondary/20 p-12 text-center space-y-6">
          <h3 className="font-headline text-2xl italic">Still seeking clarity?</h3>
          <p className="text-sm opacity-60">Our personal stylists are available 24/7 to assist with your journey.</p>
          <div className="pt-4">
            <span className="text-primary font-bold tracking-[0.3em] uppercase border-b border-primary/50 pb-2 cursor-pointer hover:opacity-80 transition-opacity">
              Live Chat Now
            </span>
          </div>
        </section>
      </main>

      {/* Reusing existing footer logic from home page but simplified for this view */}
      <footer className="border-t border-border/30 bg-background pt-24 pb-12 px-6 mt-24">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-6 opacity-40 text-[10px] tracking-widest">
          <p>© 2026 PRONIQA. ALL RIGHTS RESERVED.</p>
          <div className="flex gap-8 uppercase">
            <a href="/" className="hover:text-primary transition-colors">Home</a>
            <span className="cursor-default">Privacy Policy</span>
            <span className="cursor-default">Terms of Service</span>
          </div>
        </div>
      </footer>
    </div>
  );
}
