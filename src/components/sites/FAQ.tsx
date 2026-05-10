"use client";

import { Accordion as AccordionPrimitive } from "@base-ui/react/accordion";
import { ChevronDown } from "lucide-react";

const faqs = [
  {
    q: "Why is your pricing visible? Most agencies hide it.",
    a: "Because we are confident in our value, and we want to save you time. If you cannot afford ₹50K for a landing page, we are not the right fit, and we both find that out in 30 seconds instead of 30 minutes.",
  },
  {
    q: "Who actually builds my site?",
    a: "ZippyScale, in-house, with an AI-assisted workflow. The same workflow that built this page you are reading. No outsourcing, no freelancer marketplaces.",
  },
  {
    q: "What if my project is bigger than your standard scope?",
    a: "That is the Custom tier. We quote it on the call after understanding what you actually need. No padding, no surprises.",
  },
  {
    q: "Do you do WordPress?",
    a: "We default away from WordPress because Framer and Next.js are faster, cleaner, and score better on Core Web Vitals. If you require WordPress (existing plugin ecosystem, hosted shop, etc.), we add ₹25K to the quote.",
  },
  {
    q: "What if I am unhappy with the design?",
    a: "Sprint Page includes 1 revision round. Quick Site includes 2 rounds plus 30 days of post-launch bug-fix support. Beyond that, we charge ₹5K per hour for changes.",
  },
  {
    q: "How fast do you actually deliver?",
    a: "Sprint Page in 7 calendar days from payment. Quick Site in 14. The clock pauses if you go silent on us, but otherwise we hit those dates every time.",
  },
];

export function FAQ() {
  return (
    <section id="faq" className="bg-[#F8F6EE] py-24">
      <div className="mx-auto max-w-3xl px-6 sm:px-10">
        <h2 className="mb-12 text-center font-heading text-5xl text-zippy-charcoal sm:text-6xl">
          Things people ask before they buy.
        </h2>

        <AccordionPrimitive.Root
          keepMounted
          className="flex w-full flex-col"
        >
          {faqs.map((faq, i) => (
            <AccordionPrimitive.Item
              key={faq.q}
              value={`item-${i}`}
              className="group border-b border-zippy-charcoal/10 last:border-b-0"
            >
              <AccordionPrimitive.Header className="flex">
                <AccordionPrimitive.Trigger className="group/trigger relative flex flex-1 items-center justify-between gap-6 py-6 text-left outline-none transition-colors focus-visible:ring-2 focus-visible:ring-zippy-lime/60 focus-visible:ring-offset-2 focus-visible:ring-offset-[#F8F6EE]">
                  <span className="relative font-heading text-xl text-zippy-charcoal sm:text-2xl">
                    {faq.q}
                    <span
                      aria-hidden
                      className="absolute -bottom-1 left-0 h-[2px] w-0 bg-zippy-lime transition-all duration-300 ease-out group-hover/trigger:w-full group-aria-expanded/trigger:w-full"
                    />
                  </span>
                  <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-zippy-charcoal/15 bg-zippy-cream text-zippy-charcoal transition-transform duration-300 ease-out group-aria-expanded/trigger:rotate-180 group-aria-expanded/trigger:bg-zippy-lime group-aria-expanded/trigger:border-zippy-lime">
                    <ChevronDown className="h-4 w-4" strokeWidth={2.2} />
                  </span>
                </AccordionPrimitive.Trigger>
              </AccordionPrimitive.Header>
              <AccordionPrimitive.Panel className="overflow-hidden text-base data-open:animate-accordion-down data-closed:animate-accordion-up">
                <div className="h-(--accordion-panel-height) pb-6 font-body text-base leading-relaxed text-zippy-charcoal/75 data-ending-style:h-0 data-starting-style:h-0 sm:text-lg">
                  {faq.a}
                </div>
              </AccordionPrimitive.Panel>
            </AccordionPrimitive.Item>
          ))}
        </AccordionPrimitive.Root>
      </div>
    </section>
  );
}
