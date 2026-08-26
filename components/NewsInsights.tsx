"use client";

import Image from "next/image";

interface Article {
  category: string;
  title: string;
  excerpt: string;
  date: string;
  image: string;
}

const articles: Article[] = [
  {
    category: "Partner Summit",
    title:
      'Hash Malik at a cloud partner panel discussion for "Succeeding with IBM"',
    excerpt:
      "Hash Malik joins industry leaders to discuss strategies for succeeding with IBM partnerships.",
    date: "Asnet Partner Summit",
    image: "/news1.jpg",
  },
  {
    category: "IoT Summit",
    title: "SPS makes a push into IoT through Mars rover demo",
    excerpt:
      "SPS showcases its IoT capabilities through an interactive Mars rover demonstration at the summit.",
    date: "IoT Summit - SPS Participation",
    image: "/news2.jpg",
  },
  {
    category: "AI & Security",
    title: "How To Secure & Monitor Your AI Models",
    excerpt:
      "Mr. Eugene Willard, a 35+ year industry veteran, shares his expert opinion on AI-based technologies.",
    date: "Mr. Eugene Willard, Industry Veteran",
    image: "/news3.jpg",
  },
];

function ArticleCard({ article }: { article: Article }) {
  return (
    <div className="group bg-white rounded-2xl overflow-hidden shadow-sm hover:shadow-xl hover:-translate-y-1 transition-all duration-300 ease-in-out flex flex-col">
      <div className="w-full aspect-video bg-linear-to-br from-slate-200 via-slate-100 to-slate-300 relative overflow-hidden">
        <Image
          src={article.image}
          alt={article.category}
          fill
          className="object-cover transition-all duration-500"
          unoptimized
        />
        <div className="absolute inset-0 bg-blue-600/50 group-hover:opacity-0 transition-opacity duration-500" />
        <span className="absolute top-3 left-3 text-[11px] font-semibold uppercase tracking-widest px-2.5 py-1 rounded-full bg-white/90 text-blue-700 backdrop-blur-sm z-10">
          {article.category}
        </span>
      </div>

      <div className="bg-blue-950 text-white p-6 flex flex-col flex-1">
        <h3 className="text-base font-bold leading-snug mb-3 group-hover:text-blue-300 transition-colors duration-300">
          {article.title}
        </h3>
        <p className="text-sm text-blue-200/80 leading-relaxed flex-1 mb-4">
          {article.excerpt}
        </p>
        <div className="relative mt-auto pt-4">
          <div className="absolute top-0 left-0 h-0.5 w-full bg-white/10 group-hover:bg-linear-to-r group-hover:from-cyan-400 group-hover:via-blue-400 group-hover:to-cyan-300 transition-all duration-700">
            <div className="absolute top-0 left-0 h-full w-full bg-linear-to-r from-transparent via-white/60 to-transparent -translate-x-full group-hover:translate-x-full transition-transform duration-1000 ease-in-out" />
          </div>
          <div className="flex items-center justify-between mt-1">
            <span className="text-xs text-blue-300/70 tracking-wide">
              {article.date}
            </span>
            <span className="text-xs font-semibold text-white group-hover:text-blue-300 transition-colors duration-300 cursor-pointer inline-flex items-center gap-1">
              Read More
              <svg
                className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform duration-300"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
                strokeWidth={2}
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M17 8l4 4m0 0l-4 4m4-4H3"
                />
              </svg>
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}

export default function NewsInsights() {
  return (
    <section className="bg-slate-50 py-20">
      <div className="max-w-6xl mx-auto px-6">
        <div className="text-center mb-12">
          <p className="text-sm font-semibold text-blue-600 uppercase tracking-widest mb-2">
            Resources
          </p>
          <h2 className="text-3xl md:text-4xl font-bold text-slate-900 mb-3">
            News and Insights
          </h2>
          <p className="text-slate-500 max-w-lg mx-auto text-base">
            Know what our speakers are saying on digital platforms.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {articles.map((article) => (
            <ArticleCard key={article.title} article={article} />
          ))}
        </div>
      </div>
    </section>
  );
}
