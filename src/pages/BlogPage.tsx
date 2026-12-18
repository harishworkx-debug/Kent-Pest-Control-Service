import { SEO } from '@/components/SEO';
import { PageHero } from '@/components/PageHero';
import { FinalCTA } from '@/components/FinalCTA';
import { CallButton } from '@/components/CallButton';
import { BUSINESS } from '@/data/business';
import { BLOG_POSTS, getBlogPost } from '@/data/blog';
import { buildBreadcrumbSchema } from '@/data/schema';
import { ArrowRight, Calendar, Clock } from 'lucide-react';

interface BlogPageProps {
  slug?: string;
  navigate: (to: string) => void;
}

export function BlogPage({ slug, navigate }: BlogPageProps) {
  if (slug) {
    const post = getBlogPost(slug);
    if (!post) return null;

    const articleSchema = {
      '@context': 'https://schema.org',
      '@type': 'Article',
      headline: post.title,
      description: post.metaDescription,
      datePublished: post.publishedAt,
      author: {
        '@type': 'Organization',
        name: BUSINESS.name,
      },
      publisher: {
        '@type': 'Organization',
        name: BUSINESS.name,
        url: BUSINESS.website,
      },
      mainEntityOfPage: `${BUSINESS.website}blog/${post.slug}`,
    };

    const jsonLd = [
      articleSchema,
      buildBreadcrumbSchema([
        { name: 'Home', url: '/' },
        { name: 'Blog', url: '/blog' },
        { name: post.title, url: `/blog/${post.slug}` },
      ]),
    ];

    return (
      <>
        <SEO
          title={post.seoTitle}
          description={post.metaDescription}
          canonical={`/blog/${post.slug}`}
          jsonLd={jsonLd}
        />

        <PageHero
          eyebrow={post.category}
          title={post.title}
          description={post.excerpt}
          breadcrumbItems={[
            { name: 'Home', url: '/' },
            { name: 'Blog', url: '/blog' },
            { name: post.title, url: `/blog/${post.slug}` },
          ]}
          navigate={navigate}
        />

        <article className="bg-white py-14 lg:py-18">
          <div className="container-page">
            <div className="mx-auto max-w-3xl">
              <div className="flex flex-wrap items-center gap-4 text-sm text-neutral-500 mb-6">
                <span className="inline-flex items-center gap-1.5">
                  <Calendar className="h-4 w-4 text-brand-500" />
                  {post.publishedAt}
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <Clock className="h-4 w-4 text-brand-500" />
                  {post.readTime}
                </span>
              </div>

              <div className="overflow-hidden rounded-2xl shadow-lg ring-1 ring-neutral-200/60 mb-10">
                <img
                  src={post.image}
                  alt={post.imageAlt}
                  loading="lazy"
                  className="h-[320px] w-full object-cover"
                />
              </div>

              <div className="space-y-8">
                {post.sections.map((section, idx) => (
                  <section key={idx}>
                    <h2 className="text-2xl font-bold text-navy-700">{section.heading}</h2>
                    <div className="mt-3 space-y-4 text-base leading-relaxed text-neutral-600">
                      {section.paragraphs.map((p, pIdx) => (
                        <p key={pIdx}>{p}</p>
                      ))}
                    </div>
                  </section>
                ))}
              </div>

              <div className="mt-12 rounded-2xl bg-neutral-50 p-6 ring-1 ring-neutral-200/60">
                <h3 className="text-lg font-bold text-navy-700">Related Restoration Services</h3>
                <div className="mt-4 grid gap-3 sm:grid-cols-2">
                  {post.relatedLinks.map((link) => (
                    <a
                      key={link.url}
                      href={link.url}
                      onClick={(e) => {
                        e.preventDefault();
                        navigate(link.url);
                      }}
                      className="flex items-center justify-between rounded-xl bg-white p-4 text-sm font-semibold text-navy-700 ring-1 ring-neutral-200/60 transition-colors hover:text-brand-500"
                    >
                      <span>{link.label}</span>
                      <ArrowRight className="h-4 w-4 shrink-0 text-brand-500" />
                    </a>
                  ))}
                </div>
              </div>

              <div className="mt-10 rounded-2xl bg-navy-700 p-6 text-white flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
                <div>
                  <h3 className="text-lg font-bold">Need Water Damage Assistance in Kent, WA?</h3>
                  <p className="mt-1 text-sm text-neutral-200">
                    Call {BUSINESS.phone} to discuss your property&apos;s water removal and drying needs.
                  </p>
                </div>
                <CallButton variant="default" label={`Call ${BUSINESS.phone}`} />
              </div>
            </div>
          </div>
        </article>

        <FinalCTA />
      </>
    );
  }

  // Blog index page
  return (
    <>
      <SEO
        title="Water Damage Restoration Guides & Tips | Kent, WA"
        description="Practical homeowner guides on water damage restoration, burst pipes, water removal vs. extraction, and structural drying in Kent, WA."
        canonical="/blog"
        jsonLd={buildBreadcrumbSchema([
          { name: 'Home', url: '/' },
          { name: 'Blog', url: '/blog' },
        ])}
      />

      <PageHero
        eyebrow="Homeowner Resources"
        title="Water Damage Restoration Guides"
        description="Practical information for Kent, WA homeowners on handling water emergencies, burst pipes, and structural drying."
        breadcrumbItems={[
          { name: 'Home', url: '/' },
          { name: 'Blog', url: '/blog' },
        ]}
        navigate={navigate}
      />

      <section className="bg-white py-16 lg:py-20">
        <div className="container-page">
          <div className="grid gap-8 md:grid-cols-3">
            {BLOG_POSTS.map((post) => (
              <a
                key={post.slug}
                href={`/blog/${post.slug}`}
                onClick={(e) => {
                  e.preventDefault();
                  navigate(`/blog/${post.slug}`);
                }}
                className="card group flex flex-col overflow-hidden text-left"
              >
                <div className="h-48 overflow-hidden">
                  <img
                    src={post.image}
                    alt={post.imageAlt}
                    loading="lazy"
                    className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
                  />
                </div>
                <div className="flex flex-1 flex-col p-6">
                  <span className="text-xs font-semibold uppercase tracking-wider text-brand-500">
                    {post.category}
                  </span>
                  <h2 className="mt-2 text-lg font-bold text-navy-700 group-hover:text-brand-500">
                    {post.title}
                  </h2>
                  <p className="mt-2 flex-1 text-sm leading-relaxed text-neutral-600">
                    {post.excerpt}
                  </p>
                  <span className="mt-4 inline-flex items-center gap-1.5 text-sm font-semibold text-brand-500">
                    Read Guide
                    <ArrowRight className="h-4 w-4" />
                  </span>
                </div>
              </a>
            ))}
          </div>
        </div>
      </section>

      <FinalCTA />
    </>
  );
}
