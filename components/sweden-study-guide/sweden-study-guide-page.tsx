"use client";

import {
  ArrowRight,
  BookOpen,
  Check,
  ClipboardCheck,
  Download,
  GraduationCap,
  ListOrdered,
} from "lucide-react";
import { motion } from "framer-motion";
import Image from "next/image";

import { SiteFooter } from "@/components/layout/site-footer";
import { SiteHeader } from "@/components/layout/site-header";
import { SwedenGuideRegistrationForm } from "@/components/sweden-study-guide/sweden-guide-registration-form";

const reveal = {
  initial: { opacity: 0, y: 22 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, amount: 0.16 },
  transition: { duration: 0.5, ease: "easeOut" as const },
};

const guideContents = [
  {
    icon: ListOrdered,
    title: "Plan your programme choices",
    copy: "Understand programme research, ranking, eligibility, and the University Admissions process.",
  },
  {
    icon: ClipboardCheck,
    title: "Prepare the right documents",
    copy: "Work through the key university and SI scholarship requirements without mixing up the two applications.",
  },
  {
    icon: GraduationCap,
    title: "Strengthen your SI application",
    copy: "Review the scholarship focus, work experience, leadership evidence, and final checks before you submit.",
  },
];

const steps = [
  ["01", "Complete the form", "Share a few details so we can understand where applicants need the most support."],
  ["02", "Download immediately", "Your download button appears as soon as your registration is saved."],
  ["03", "Plan with confidence", "Use the guide as a practical companion and confirm current requirements on official websites."],
];

const faqs = [
  [
    "Is the guide free?",
    "Yes. Complete the short form and you can download the guide immediately.",
  ],
  [
    "Will the guide be emailed to me?",
    "No. The download appears on this page after registration, so you do not need to wait for an email.",
  ],
  [
    "Is this an official Swedish government guide?",
    "No. It is an independent practical resource from Cryptic Solutions. Always confirm current requirements and deadlines with University Admissions and the Swedish Institute.",
  ],
];

export function SwedenStudyGuidePage() {
  const scrollToRegistration = () => {
    document
      .getElementById("get-guide")
      ?.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  return (
    <div className="min-h-screen bg-background text-foreground">
      <SiteHeader
        links={[
          { href: "/#products", label: "Products" },
          { href: "/#about", label: "What we build" },
          { href: "/#contact", label: "Contact" },
        ]}
        ctaLabel="Get the guide"
        onCtaClick={scrollToRegistration}
      />

      <main className="pt-[4.5rem]">
        <section className="border-b border-border/60 py-12 sm:py-16 lg:py-16 xl:py-20">
          <div className="mx-auto grid max-w-7xl items-center gap-10 px-5 md:px-8 lg:grid-cols-[1fr_.82fr] xl:gap-14">
            <motion.div initial={false}>
              <p className="font-mono text-xs uppercase tracking-[0.2em] text-primary">
                Free Sweden Study Guide
              </p>

              <div className="relative mt-5 aspect-[4/3] overflow-hidden rounded-2xl border border-border/70 lg:hidden">
                <Image
                  src="/cryptic-assets/sweden-study-guide-student.png"
                  alt="A prospective international student walking beside the Stockholm waterfront"
                  fill
                  priority
                  sizes="calc(100vw - 40px)"
                  className="object-cover object-[center_34%]"
                />
              </div>

              <h1 className="mt-7 max-w-3xl text-balance text-4xl font-semibold leading-[1.02] tracking-[-0.05em] sm:text-5xl lg:mt-5 lg:text-[3.5rem] xl:text-6xl">
                Plan your study journey to Sweden with clarity.
              </h1>
              <p className="mt-6 max-w-2xl text-lg leading-8 text-muted-foreground">
                A practical guide to applying for a Swedish university programme
                and the SI Scholarship for Global Professionals, from programme
                selection to final checks.
              </p>
              <button
                type="button"
                onClick={scrollToRegistration}
                className="mt-8 inline-flex h-12 items-center justify-center gap-2 rounded-md bg-primary px-6 text-sm font-medium text-primary-foreground transition-colors hover:bg-primary/90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2"
              >
                Get the free guide <ArrowRight className="h-4 w-4" />
              </button>
              <div className="mt-8 flex flex-wrap gap-x-6 gap-y-3 text-sm text-muted-foreground">
                <span className="flex items-center gap-2">
                  <Check className="h-4 w-4 text-primary" /> Free PDF download
                </span>
                <span className="flex items-center gap-2">
                  <Check className="h-4 w-4 text-primary" /> Practical checklists
                </span>
                <span className="flex items-center gap-2">
                  <Check className="h-4 w-4 text-primary" /> Official links included
                </span>
              </div>
            </motion.div>

            <motion.div
              initial={false}
              className="relative hidden h-[480px] w-full max-w-[520px] overflow-hidden rounded-[1.5rem] border border-border/70 shadow-[0_24px_70px_rgba(17,19,15,.16)] lg:block lg:justify-self-end xl:h-[520px]"
            >
              <Image
                src="/cryptic-assets/sweden-study-guide-student.png"
                alt="A prospective international student walking beside the Stockholm waterfront"
                fill
                priority
                sizes="(max-width: 1279px) 42vw, 520px"
                className="object-cover object-center"
              />
              <div className="absolute inset-x-0 bottom-0 bg-black/70 p-5 text-white backdrop-blur-sm">
                <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[#aee744]">
                  Inside the guide
                </p>
                <p className="mt-2 text-sm leading-6 text-white/80">
                  University applications, SI preparation, document checks, and
                  practical final advice.
                </p>
              </div>
            </motion.div>
          </div>
        </section>

        <section className="border-b border-border/60 bg-muted/30 py-20 md:py-28">
          <div className="mx-auto max-w-7xl px-5 md:px-8">
            <motion.div {...reveal} className="max-w-3xl">
              <p className="font-mono text-xs uppercase tracking-[0.2em] text-primary">
                What the guide covers
              </p>
              <h2 className="mt-4 text-balance text-4xl font-semibold tracking-[-0.04em] sm:text-5xl">
                One clear path through two connected applications.
              </h2>
              <p className="mt-5 text-lg leading-8 text-muted-foreground">
                University admission and the SI scholarship have separate
                requirements. The guide helps you plan both without losing sight
                of how they work together.
              </p>
            </motion.div>

            <div className="mt-14 grid border-y border-border/70 lg:grid-cols-3">
              {guideContents.map(({ icon: Icon, title, copy }, index) => (
                <motion.article
                  key={title}
                  {...reveal}
                  className={`p-7 sm:p-8 ${
                    index < guideContents.length - 1
                      ? "border-b border-border/70 lg:border-b-0 lg:border-r"
                      : ""
                  }`}
                >
                  <span className="flex h-11 w-11 items-center justify-center rounded-lg bg-primary/12">
                    <Icon className="h-5 w-5 text-primary" />
                  </span>
                  <h3 className="mt-6 text-xl font-semibold">{title}</h3>
                  <p className="mt-3 leading-7 text-muted-foreground">{copy}</p>
                </motion.article>
              ))}
            </div>
          </div>
        </section>

        <section className="py-20 md:py-28">
          <div className="mx-auto max-w-7xl px-5 md:px-8">
            <motion.div {...reveal} className="max-w-3xl">
              <p className="font-mono text-xs uppercase tracking-[0.2em] text-primary">
                How it works
              </p>
              <h2 className="mt-4 text-balance text-3xl font-semibold tracking-[-0.04em] sm:text-5xl">
                Register once. Download immediately.
              </h2>
            </motion.div>

            <div className="mt-14 grid border-y border-border/70 md:grid-cols-3">
              {steps.map(([number, title, copy], index) => (
                <motion.article
                  key={number}
                  {...reveal}
                  className={`p-7 sm:p-8 ${
                    index < steps.length - 1
                      ? "border-b border-border/70 md:border-b-0 md:border-r"
                      : ""
                  }`}
                >
                  <span className="font-mono text-xs text-primary">{number}</span>
                  <h3 className="mt-5 text-xl font-semibold">{title}</h3>
                  <p className="mt-3 leading-7 text-muted-foreground">{copy}</p>
                </motion.article>
              ))}
            </div>
          </div>
        </section>

        <section
          id="get-guide"
          className="scroll-mt-24 border-y border-border/60 bg-muted/30 py-20 md:py-28"
        >
          <div className="mx-auto grid max-w-7xl gap-12 px-5 md:px-8 lg:grid-cols-[.78fr_1.22fr]">
            <motion.div {...reveal}>
              <p className="font-mono text-xs uppercase tracking-[0.2em] text-primary">
                Get the resource
              </p>
              <h2 className="mt-4 text-balance text-4xl font-semibold tracking-[-0.04em] sm:text-5xl">
                Download your free guide.
              </h2>
              <p className="mt-5 max-w-lg leading-7 text-muted-foreground">
                Complete the short form and the download will appear immediately.
                We will not send the guide by email.
              </p>
              <div className="mt-8 flex items-start gap-3 text-sm leading-6 text-muted-foreground">
                <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-primary/12">
                  <Download className="h-4 w-4 text-primary" />
                </span>
                <span>
                  Save the PDF to your device so you can return to the checklists
                  throughout your application.
                </span>
              </div>
            </motion.div>

            <motion.div
              {...reveal}
              className="rounded-2xl border border-border/70 bg-card p-6 sm:p-9"
            >
              <SwedenGuideRegistrationForm />
            </motion.div>
          </div>
        </section>

        <section className="py-20">
          <div className="mx-auto max-w-5xl px-5 md:px-8">
            <motion.div {...reveal} className="text-center">
              <BookOpen className="mx-auto h-6 w-6 text-primary" />
              <h2 className="mt-4 text-3xl font-semibold tracking-[-0.04em] sm:text-4xl">
                Common questions
              </h2>
            </motion.div>
            <div className="mt-12 divide-y divide-border/70 border-y border-border/70">
              {faqs.map(([question, answer]) => (
                <div
                  key={question}
                  className="grid gap-3 py-6 sm:grid-cols-[.8fr_1.2fr] sm:gap-10"
                >
                  <h3 className="font-semibold">{question}</h3>
                  <p className="leading-7 text-muted-foreground">{answer}</p>
                </div>
              ))}
            </div>
          </div>
        </section>
      </main>

      <SiteFooter />
    </div>
  );
}
