import { Link, useParams } from 'react-router-dom';
import { Head } from 'vite-react-ssg';
import { InsightsShell } from '@/components/InsightsShell';
import {
  absoluteUrl,
  buildArticleJsonLd,
  formatArticleDate,
  getArticleBySlug,
} from '@/content/articles';

export function ArticlePage() {
  const { slug = '' } = useParams();
  const article = getArticleBySlug(slug);

  if (!article) {
    return (
      <>
        <Head>
          <title>Article not found — Innovix Designs</title>
          <meta name="robots" content="noindex" />
        </Head>
        <InsightsShell>
          <div className="max-w-3xl mx-auto px-6 md:px-8 py-24 md:py-32 text-center">
            <h1 className="text-3xl font-semibold tracking-tight text-[#E8E8E8]">
              Article not found
            </h1>
            <p className="mt-4 text-[#A0A0A0]">
              That insight doesn&apos;t exist or has moved.
            </p>
            <Link
              to="/insights"
              className="inline-block mt-8 text-sm font-semibold text-accent hover:text-accent-hover transition-colors duration-200"
            >
              Back to Insights
            </Link>
          </div>
        </InsightsShell>
      </>
    );
  }

  const pageUrl = absoluteUrl(`/insights/${article.slug}`);
  const articleJsonLd = buildArticleJsonLd(article);

  return (
    <>
      <Head>
        <title>{`${article.headline} — Innovix Designs`}</title>
        <meta name="description" content={article.description} />
        <link rel="canonical" href={pageUrl} />
        <script type="application/ld+json">{JSON.stringify(articleJsonLd)}</script>
      </Head>

      <InsightsShell>
        <article className="max-w-3xl mx-auto px-6 md:px-8 py-24 md:py-32">
          <Link
            to="/insights"
            className="text-sm text-[#6B6B6B] hover:text-accent transition-colors duration-200"
          >
            &larr; All insights
          </Link>

          <header className="mt-8">
            <time
              dateTime={article.datePublished}
              className="text-xs uppercase tracking-[0.12em] text-[#6B6B6B]"
            >
              {formatArticleDate(article.datePublished)}
            </time>
            <h1 className="mt-4 text-3xl md:text-4xl lg:text-5xl leading-[1.15] font-semibold tracking-tight text-[#E8E8E8]">
              {article.headline}
            </h1>
            <p className="mt-6 text-base md:text-lg leading-relaxed text-[#A0A0A0]">
              {article.description}
            </p>
          </header>

          <div className="mt-12 md:mt-16 space-y-10">
            {article.sections.map((section) => (
              <section key={section.heading ?? section.paragraphs[0]}>
                {section.heading && (
                  <h2 className="text-xl md:text-2xl font-semibold tracking-tight text-[#E8E8E8]">
                    {section.heading}
                  </h2>
                )}
                <div className={section.heading ? 'mt-4 space-y-4' : 'space-y-4'}>
                  {section.paragraphs.map((paragraph) => (
                    <p
                      key={paragraph}
                      className="text-base md:text-lg leading-relaxed text-[#A0A0A0]"
                    >
                      {paragraph}
                    </p>
                  ))}
                </div>
              </section>
            ))}
          </div>
        </article>
      </InsightsShell>
    </>
  );
}

export default ArticlePage;
