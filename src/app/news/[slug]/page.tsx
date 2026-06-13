import React from "react";
import { Metadata } from "next";
import { notFound } from "next/navigation";
import Image from "next/image";
import Link from "next/link";
import PublicLayout from "@/components/layout/PublicLayout";
import Breadcrumb from "@/components/ui/Breadcrumb";
import { newsData } from "@/lib/data/news";
import { Calendar, User, ArrowLeft } from "lucide-react";
import { formatDate } from "@/lib/utils";
import NewsCard from "@/components/ui/NewsCard";

interface NewsDetailPageProps {
  params: {
    slug: string;
  };
}

// Static Params Generation
export async function generateStaticParams() {
  return newsData.map((art) => ({
    slug: art.slug,
  }));
}

// Metadata Generator
export async function generateMetadata({ params }: NewsDetailPageProps): Promise<Metadata> {
  const article = newsData.find((a) => a.slug === params.slug);
  if (!article) return {};

  return {
    title: article.title,
    description: article.excerpt,
    openGraph: {
      title: article.title,
      description: article.excerpt,
      type: "article",
      publishedTime: article.date,
      authors: [article.author],
      images: [{ url: article.image }],
    },
  };
}

export default function NewsDetailPage({ params }: NewsDetailPageProps) {
  const article = newsData.find((a) => a.slug === params.slug);

  if (!article) {
    notFound();
  }

  // Related News
  const related = newsData.filter((a) => a.category === article.category && a.slug !== article.slug).slice(0, 2);

  const breadcrumbs = [
    { label: "News Feed", href: "/news" },
    { label: article.title }
  ];

  return (
    <PublicLayout>
      <div className="bg-slate-50 dark:bg-slate-950 pt-20">
        <Breadcrumb items={breadcrumbs} />

        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12 space-y-8">
          {/* Back button */}
          <Link href="/news" className="inline-flex items-center gap-1.5 text-xs font-bold text-primary dark:text-secondary hover:underline">
            <ArrowLeft className="h-4 w-4" /> Back to News Feed
          </Link>

          {/* Title Header */}
          <div className="space-y-4">
            <span className="bg-primary text-white text-[9px] font-bold px-2.5 py-0.5 rounded uppercase tracking-wider">
              {article.category}
            </span>
            <h1 className="font-serif font-black text-2xl sm:text-3xl md:text-4xl text-slate-850 dark:text-white leading-tight">
              {article.title}
            </h1>
            
            {/* Metadata */}
            <div className="flex items-center gap-4 text-xs text-slate-500 border-b border-slate-200 dark:border-slate-800 pb-4">
              <span className="flex items-center gap-1">
                <Calendar className="h-4 w-4 text-primary" /> {formatDate(article.date)}
              </span>
              <span className="flex items-center gap-1">
                <User className="h-4 w-4 text-primary" /> {article.author}
              </span>
            </div>
          </div>

          {/* Featured Image */}
          <div className="relative w-full h-[40vh] md:h-[50vh] bg-slate-100 dark:bg-slate-900 rounded-2xl overflow-hidden shadow">
            <Image
              src={article.image}
              alt={article.title}
              fill
              className="object-cover"
              priority
            />
          </div>

          {/* Article Body */}
          <article className="prose prose-slate dark:prose-invert max-w-none text-xs md:text-sm text-slate-650 dark:text-slate-350 leading-relaxed space-y-6 pt-4 border-b border-slate-200 dark:border-slate-800 pb-12">
            {article.content.split("\n\n").map((para, idx) => (
              <p key={idx}>{para}</p>
            ))}
          </article>

          {/* Related Articles */}
          {related.length > 0 && (
            <div className="space-y-6 pt-6">
              <h3 className="font-serif font-bold text-xl text-slate-850 dark:text-white border-b pb-3">Related News Coverage</h3>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-8">
                {related.map((art) => (
                  <NewsCard key={art.slug} article={art} />
                ))}
              </div>
            </div>
          )}

        </div>
      </div>
    </PublicLayout>
  );
}
