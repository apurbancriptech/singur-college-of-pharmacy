import { useState, useEffect, useMemo } from 'react';
import { useParams, Link } from 'react-router-dom';
import {
  ArrowLeft,
  ArrowRight,
  Calendar,
  Clock,
  Share2,
  CheckCircle2,
  Tag,
  Quote,
  ListOrdered,
} from 'lucide-react';
import SEO from '../components/common/SEO';
import Breadcrumb from '../components/common/Breadcrumb';
import Button from '../components/common/Button';
import { useSiteData } from '../context/DataContext';
import { formatDate, slugify } from '../utils/helpers';
import { useToast } from '../components/common/ToastContext';

export default function BlogDetails() {
  const { slug } = useParams();
  const { addToast } = useToast();
  const { blogs: blogsData } = useSiteData();
  const post = blogsData.find((b) => b.slug === slug) || blogsData[0];
  const related = blogsData.filter((b) => b.id !== post.id).slice(0, 3);

  const tocItems = useMemo(() => {
    const items = [];
    if (post.keyTakeaways && post.keyTakeaways.length > 0) {
      items.push({ id: 'key-takeaways', title: 'Key Takeaways' });
    }
    (post.sections || []).forEach((sec) => {
      if (sec.heading && sec.includeInToc !== false) {
        items.push({
          id: slugify(sec.heading),
          title: sec.tocLabel?.trim() || sec.heading,
        });
      }
    });
    return items;
  }, [post]);

  const [activeId, setActiveId] = useState(tocItems[0]?.id || '');
  const [readProgress, setReadProgress] = useState(0);

  useEffect(() => {
    setActiveId(tocItems[0]?.id || '');
  }, [tocItems]);

  useEffect(() => {
    const handleScroll = () => {
      const docHeight =
        document.documentElement.scrollHeight - document.documentElement.clientHeight;
      if (docHeight > 0) {
        setReadProgress(Math.min(100, Math.round((window.scrollY / docHeight) * 100)));
      }

      const offsets = tocItems
        .map((item) => {
          const el = document.getElementById(item.id);
          if (!el) return null;
          return { id: item.id, top: el.getBoundingClientRect().top };
        })
        .filter(Boolean);

      const current = offsets.filter((o) => o.top <= 160).pop();
      if (current) {
        setActiveId(current.id);
      } else if (offsets[0]) {
        setActiveId(offsets[0].id);
      }
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, [tocItems]);

  const scrollToSection = (id) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
      setActiveId(id);
    }
  };

  const breadcrumbs = [
    { label: 'Blogs', path: '/blogs' },
    { label: post.category, path: `/blogs/${post.slug}` },
  ];

  const handleShare = async () => {
    try {
      if (navigator.clipboard) {
        await navigator.clipboard.writeText(window.location.href);
        addToast('Article link copied to clipboard!', 'success');
      }
    } catch {
      addToast('Copy the URL from your browser address bar to share.', 'info');
    }
  };

  return (
    <>
      <SEO
        title={post.title}
        description={post.excerpt}
        path={`/blogs/${post.slug}`}
        breadcrumbs={breadcrumbs}
      />

      {/* Editorial Article Header */}
      <section className="bg-navy text-white py-12 md:py-16">
        <div className="container-custom max-w-5xl">
          <div className="mb-5">
            <Breadcrumb items={breadcrumbs} light />
          </div>

          <div className="flex flex-wrap items-center gap-3 text-xs text-navy-100 mb-4">
            <span className="px-3 py-1 rounded-full bg-gold text-navy-dark font-bold uppercase tracking-wider text-[11px]">
              {post.category}
            </span>
            <span className="inline-flex items-center gap-1.5">
              <Calendar className="w-3.5 h-3.5 text-gold" />
              {formatDate(post.publishedAt)}
            </span>
            <span className="inline-flex items-center gap-1.5">
              <Clock className="w-3.5 h-3.5 text-gold" />
              {post.readTime}
            </span>
          </div>

          <h1 className="text-2xl sm:text-4xl lg:text-[2.5rem] font-extrabold leading-tight text-white max-w-4xl">
            {post.title}
          </h1>

          <p className="mt-4 text-base sm:text-lg text-navy-100 leading-relaxed max-w-3xl">
            {post.excerpt}
          </p>

          <div className="mt-7 pt-6 border-t border-white/15 flex flex-wrap items-center justify-between gap-4">
            <div className="flex items-center gap-3.5">
              <img
                src={post.author.avatar}
                alt={post.author.name}
                className="w-12 h-12 rounded-full object-cover border-2 border-gold/60"
              />
              <div>
                <p className="text-sm font-bold text-white">{post.author.name}</p>
                <p className="text-xs text-gold-light">{post.author.role}</p>
              </div>
            </div>

            <button
              type="button"
              onClick={handleShare}
              className="inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-white/10 hover:bg-white/20 text-xs font-semibold text-white transition-colors"
            >
              <Share2 className="w-4 h-4 text-gold" />
              Share Article
            </button>
          </div>
        </div>
      </section>

      {/* Main Article Body + Interactive Table of Contents */}
      <article className="section-padding bg-white border-b border-line">
        <div className="container-custom max-w-6xl">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
            {/* Dynamic & Interactive Table of Contents Sidebar */}
            <aside className="lg:col-span-4 lg:sticky lg:top-24 order-2 lg:order-1">
              <div className="rounded-2xl border border-line bg-surface overflow-hidden shadow-sm">
                {/* Reading Progress Bar */}
                <div className="h-1 w-full bg-line">
                  <div
                    className="h-full bg-emerald transition-all duration-150"
                    style={{ width: `${readProgress}%` }}
                  />
                </div>

                <div className="p-5 sm:p-6 space-y-4">
                  <div className="flex items-center justify-between gap-2">
                    <div className="flex items-center gap-2 text-navy font-bold text-sm">
                      <ListOrdered className="w-4 h-4 text-emerald" />
                      <span>Table of Contents</span>
                    </div>
                    <span className="text-[11px] font-semibold text-emerald bg-emerald-50 px-2 py-0.5 rounded-full">
                      {readProgress}% read
                    </span>
                  </div>

                  <nav aria-label="Table of Contents" className="space-y-1.5">
                    {tocItems.map((item, idx) => {
                      const isActive = activeId === item.id;
                      return (
                        <button
                          key={item.id}
                          type="button"
                          onClick={() => scrollToSection(item.id)}
                          className={`w-full text-left px-3 py-2.5 rounded-xl text-xs font-semibold transition-all flex items-start gap-2.5 ${
                            isActive
                              ? 'bg-white text-emerald shadow-sm border border-emerald/30'
                              : 'text-ink-muted hover:text-navy hover:bg-white/60'
                          }`}
                        >
                          <span
                            className={`w-5 h-5 rounded-md text-[10px] font-bold flex items-center justify-center shrink-0 mt-0.5 ${
                              isActive
                                ? 'bg-emerald text-white'
                                : 'bg-navy-50 text-navy'
                            }`}
                          >
                            {idx + 1}
                          </span>
                          <span className="leading-snug">{item.title}</span>
                        </button>
                      );
                    })}
                  </nav>

                  <div className="pt-3 border-t border-line">
                    <Button to="/admission" variant="secondary" size="sm" className="w-full">
                      Explore Admissions 2026–27
                      <ArrowRight className="w-4 h-4" />
                    </Button>
                  </div>
                </div>
              </div>
            </aside>

            {/* Main Content Column */}
            <div className="lg:col-span-8 space-y-8 order-1 lg:order-2">
              {/* Compact Hero Photo */}
              <div className="rounded-2xl overflow-hidden border border-line shadow-sm h-56 sm:h-72 lg:h-80">
                <img
                  src={post.image}
                  alt={post.alt}
                  className="w-full h-full object-cover"
                />
              </div>

              {/* Key Takeaways Callout */}
              {post.keyTakeaways && post.keyTakeaways.length > 0 && (
                <div
                  id="key-takeaways"
                  className="scroll-mt-24 rounded-2xl bg-surface border border-emerald/30 p-6 sm:p-7"
                >
                  <h2 className="text-sm font-bold uppercase tracking-wider text-emerald mb-3">
                    Key Takeaways
                  </h2>
                  <ul className="space-y-2.5">
                    {post.keyTakeaways.map((point) => (
                      <li
                        key={point}
                        className="flex items-start gap-2.5 text-sm text-navy font-medium"
                      >
                        <CheckCircle2 className="w-4 h-4 text-emerald shrink-0 mt-0.5" />
                        <span>{point}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              )}

              {/* Structured Sections */}
              <div className="space-y-8">
                {post.sections.map((sec) => {
                  const secId = slugify(sec.heading);
                  return (
                    <section key={sec.heading} id={secId} className="scroll-mt-24 space-y-4">
                      <h2 className="text-2xl font-bold text-navy">{sec.heading}</h2>
                      {sec.paragraphs.map((p, idx) => (
                        <p key={idx} className="text-base text-ink-muted leading-relaxed">
                          {p}
                        </p>
                      ))}
                      {sec.quote && (
                        <blockquote className="my-6 rounded-2xl bg-navy-50/70 border-l-4 border-emerald p-6 flex items-start gap-4">
                          <Quote className="w-6 h-6 text-emerald shrink-0 mt-0.5" />
                          <p className="text-base font-semibold text-navy italic leading-relaxed">
                            &ldquo;{sec.quote}&rdquo;
                          </p>
                        </blockquote>
                      )}
                    </section>
                  );
                })}
              </div>

              {/* Tags & Back Link */}
              <div className="pt-6 border-t border-line flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div className="flex flex-wrap items-center gap-2">
                  <span className="text-xs font-bold text-navy mr-1">Topics:</span>
                  {post.tags.map((tag) => (
                    <span
                      key={tag}
                      className="inline-flex items-center gap-1 text-xs px-3 py-1 rounded-full bg-surface border border-line text-ink-muted"
                    >
                      <Tag className="w-3 h-3 text-emerald" />
                      {tag}
                    </span>
                  ))}
                </div>

                <Link
                  to="/blogs"
                  className="inline-flex items-center gap-1.5 text-sm font-semibold text-navy hover:text-emerald"
                >
                  <ArrowLeft className="w-4 h-4" />
                  Back to All Blogs
                </Link>
              </div>

              {/* Author Bio Box */}
              <div className="rounded-2xl bg-surface border border-line p-6 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-5">
                <div className="flex items-center gap-4">
                  <img
                    src={post.author.avatar}
                    alt={post.author.name}
                    className="w-16 h-16 rounded-full object-cover border border-line shrink-0"
                  />
                  <div>
                    <span className="text-[11px] font-bold uppercase tracking-wider text-emerald">
                      Written By
                    </span>
                    <h3 className="text-lg font-bold text-navy">{post.author.name}</h3>
                    <p className="text-xs text-ink-muted">{post.author.role}</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </article>

      {/* Related Articles */}
      <section className="section-padding bg-surface">
        <div className="container-custom">
          <div className="flex items-center justify-between gap-4 mb-8">
            <h2 className="text-2xl font-bold text-navy">More From SIPS Blogs</h2>
            <Link
              to="/blogs"
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-emerald hover:text-navy"
            >
              View All
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {related.map((item) => (
              <Link
                key={item.id}
                to={`/blogs/${item.slug}`}
                className="group rounded-2xl border border-line bg-white overflow-hidden hover:shadow-card-hover transition-all flex flex-col"
              >
                <div className="h-44 overflow-hidden">
                  <img
                    src={item.image}
                    alt={item.alt}
                    loading="lazy"
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                </div>
                <div className="p-5 flex-1 flex flex-col justify-between">
                  <div>
                    <span className="text-[11px] font-bold uppercase tracking-wider text-emerald">
                      {item.category}
                    </span>
                    <h3 className="text-base font-bold text-navy mt-1 group-hover:text-emerald transition-colors">
                      {item.title}
                    </h3>
                  </div>
                  <p className="text-xs text-ink-muted mt-3">
                    {formatDate(item.publishedAt)} • {item.readTime}
                  </p>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
