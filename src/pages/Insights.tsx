import { Link } from 'react-router-dom';
import { Head } from 'vite-react-ssg';
import { InsightsShell } from '@/components/InsightsShell';
import {
  absoluteUrl,
  articles,
  formatArticleDate,
  insightsHub,
} from '@/content/articles';

export function Insights() {
  return (
    <>
      <Head>
        <title>{insightsHub.metaTitle}</title>
        <meta name="description" content={insightsHub.description} />
        <link rel="canonical" href={absoluteUrl('/insights')} />
      </Head>

      <InsightsShell>
        <div className="max-w-6xl mx-auto px-6 md:px-8 py-24 md:py-32">
          <div className="max-w-3xl">
            <p className="text-xs uppercase tracking-[0.12em] font-medium text-[#6B6B6B]">
              {insightsHub.title}
            </p>
            <h1 className="mt-4 text-3xl md:text-4xl lg:text-5xl leading-[1.15] font-semibold tracking-tight text-[#E8E8E8]">
              {insightsHub.headline}
            </h1>
            <p className="mt-6 text-base md:text-lg leading-relaxed text-[#A0A0A0]">
              {insightsHub.subheadline}
            </p>
          </div>

          <ul className="mt-16 md:mt-20 space-y-6">
            {articles.map((article) => (
              <li key={article.slug}>
                <article className="rounded-lg bg-gradient-to-b from-[#151515] to-[#0D0D0D] border border-[#2A2A2A] p-8 md:p-10 transition-all duration-300 hover:border-accent/40">
                  <time
                    dateTime={article.datePublished}
                    className="text-xs uppercase tracking-[0.12em] text-[#6B6B6B]"
                  >
                    {formatArticleDate(article.datePublished)}
                  </time>
                  <h2 className="mt-3 text-xl md:text-2xl font-semibold tracking-tight text-[#E8E8E8]">
                    <Link
                      to={`/insights/${article.slug}`}
                      className="hover:text-accent transition-colors duration-200"
                    >
                      {article.headline}
                    </Link>
                  </h2>
                  <p className="mt-4 text-base md:text-lg leading-relaxed text-[#A0A0A0]">
                    {article.description}
                  </p>
                  <Link
                    to={`/insights/${article.slug}`}
                    className="inline-block mt-6 text-sm font-semibold text-accent hover:text-accent-hover transition-colors duration-200"
                  >
                    Read article
                  </Link>
                </article>
              </li>
            ))}
          </ul>
        </div>
      </InsightsShell>
    </>
  );
}

export default Insights;
