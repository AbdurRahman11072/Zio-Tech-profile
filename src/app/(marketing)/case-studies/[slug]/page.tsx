import React from "react";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowUpRight, BarChart3, CheckCircle2 } from "lucide-react";
import { SectionContainer } from "@/components/ui/section-container";
import { featuredProjects } from "@/data/featured-projects.data";

interface PageProps {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  return featuredProjects.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: PageProps) {
  const { slug } = await params;
  const project =
    featuredProjects.find((p) => p.slug === slug || p.id === slug) ||
    featuredProjects[0];

  return {
    title: project.title,
    description: project.description,
  };
}

export default async function CaseStudyDetailPage({ params }: PageProps) {
  const { slug } = await params;
  const project = featuredProjects.find(
    (p) => p.slug === slug || p.id === slug
  );

  if (!project) {
    notFound();
  }

  return (
    <div
      className="min-h-screen w-full text-primary-text overflow-x-hidden bg-[var(--case-bg-light)] dark:bg-[var(--case-bg-dark)]"
      style={
        {
          "--case-bg-light": project.lightBgColor || "#F0F6FC",
          "--case-bg-dark": project.bgColor,
        } as React.CSSProperties
      }
    >
      <div className="pt-28 md:pt-36 pb-8 border-b border-[#103A5E]/12 dark:border-[#5EC2F0]/15 bg-white/50 dark:bg-black/20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 md:px-8 flex flex-wrap items-center justify-between gap-4">
          <Link
            href="/#industries"
            className="inline-flex items-center gap-2 text-sm text-[#475569] dark:text-slate-300 hover:text-foreground dark:hover:text-white transition-colors"
          >
            <ArrowLeft className="w-4 h-4 text-[#0587CA] dark:text-[#06B6D4]" />
            <span>Back to Industries &amp; Impact</span>
          </Link>
          <Link
            href="/#contact"
            className="inline-flex items-center gap-2 text-xs md:text-sm font-semibold px-4 py-2 rounded-full bg-primary hover:bg-[#046BA3] text-white transition-all shadow-[0_6px_20px_rgba(5,135,202,0.3)] dark:shadow-[0_0_24px_rgba(5,135,202,0.45)]"
          >
            <span>Scope a Similar Project</span>
            <ArrowUpRight className="w-4 h-4" />
          </Link>
        </div>
      </div>

      <SectionContainer showTopBorder={false} showBottomBorder={true}>
        <div className="max-w-5xl mx-auto">
          <span className="text-[#0369A1] dark:text-[#06B6D4] font-mono text-sm uppercase tracking-wider">
            [ {project.tag} ]
          </span>
          <h1 className="text-3xl sm:text-4xl md:text-5xl font-display font-bold text-foreground tracking-tight leading-[1.15] mt-3">
            {project.title}
          </h1>
          <p className="text-base md:text-xl text-[#475569] dark:text-slate-300 leading-relaxed mt-6">
            {project.description}
          </p>

          <div className="mt-12 p-6 sm:p-8 rounded-2xl bg-white dark:bg-[#07111F]/80 border border-[#103A5E]/14 dark:border-[#5EC2F0]/18 shadow-sm dark:shadow-none">
            <div className="text-xs font-mono uppercase tracking-wider text-[#0F766E] dark:text-[#4DC9A0] font-semibold mb-6 flex items-center gap-2">
              <BarChart3 className="w-4 h-4" />
              Key Architecture Outcomes
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
              {project.metrics.map((stat, idx) => (
                <div key={idx}>
                  <div className="text-3xl sm:text-4xl font-display font-extrabold zio-gradient-text">
                    {stat.value}
                  </div>
                  <div className="text-sm text-[#475569] dark:text-slate-300 mt-1.5">
                    {stat.label}
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="mt-10 grid grid-cols-1 sm:grid-cols-2 gap-4">
            {project.offerings.map((item) => (
              <div
                key={item}
                className="flex items-center gap-3 p-4 rounded-xl bg-white dark:bg-[#0C1A29] border border-[#103A5E]/14 dark:border-[#5EC2F0]/14 text-[#1E293B] dark:text-slate-200 text-sm sm:text-base shadow-xs dark:shadow-none"
              >
                <CheckCircle2 className="w-5 h-5 text-[#0F766E] dark:text-[#4DC9A0] shrink-0" />
                <span>{item}</span>
              </div>
            ))}
          </div>
        </div>
      </SectionContainer>
    </div>
  );
}
