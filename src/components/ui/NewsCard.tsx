import React from "react";
import Link from "next/link";
import Image from "next/image";
import { NewsArticle } from "@/types";
import { Calendar, User, ArrowRight } from "lucide-react";
import { formatDate } from "@/lib/utils";

export default function NewsCard({ article }: { article: NewsArticle }) {
  return (
    <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl overflow-hidden shadow-sm hover:shadow-lg transition-all duration-300 flex flex-col h-full group relative">
      {/* Article Image */}
      <div className="relative w-full h-48 bg-slate-100 dark:bg-slate-850 overflow-hidden shrink-0">
        <Image
          src={article.image}
          alt={article.title}
          fill
          sizes="(max-width: 768px) 100vw, 33vw"
          className="object-cover group-hover:scale-105 transition-transform duration-500"
        />
        <div className="absolute top-3 left-3 bg-primary text-white text-[9px] font-bold px-2 py-0.5 rounded uppercase tracking-wider">
          {article.category}
        </div>
      </div>

      {/* Article Body */}
      <div className="p-5 flex-grow flex flex-col justify-between">
        <div>
          {/* Metadata */}
          <div className="flex items-center gap-4 text-[10px] text-slate-500 dark:text-slate-400 mb-2.5">
            <span className="flex items-center gap-1">
              <Calendar className="h-3.5 w-3.5 text-primary" /> {formatDate(article.date)}
            </span>
            <span className="flex items-center gap-1">
              <User className="h-3.5 w-3.5 text-primary" /> {article.author.split(" ")[0]}
            </span>
          </div>

          {/* Title */}
          <h3 className="font-serif font-bold text-base md:text-lg text-slate-800 dark:text-white group-hover:text-primary dark:group-hover:text-secondary transition-colors line-clamp-2 leading-snug mb-3">
            {article.title}
          </h3>

          {/* Excerpt */}
          <p className="text-xs text-slate-600 dark:text-slate-400 line-clamp-3 leading-relaxed">
            {article.excerpt}
          </p>
        </div>

        {/* Read More */}
        <div className="mt-6 pt-4 border-t border-slate-100 dark:border-slate-800 flex items-center justify-between text-xs font-bold text-primary dark:text-secondary group-hover:underline">
          <span>Read Full Article</span>
          <ArrowRight className="h-4 w-4 transform group-hover:translate-x-1 transition-transform" />
        </div>
      </div>

      {/* Link Overlay */}
      <Link href={`/news/${article.slug}`} className="absolute inset-0 z-10" aria-label={`Read ${article.title}`} />
    </div>
  );
}
