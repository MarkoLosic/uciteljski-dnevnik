import ToolLinks from '../components/ToolLinks';
import { useRef, type CSSProperties } from 'react';
import { Link } from 'react-router-dom';
import {
  BookOpenCheck,
  FileCheck2,
  GraduationCap,
  House,
  Layers,
  Printer,
  type LucideIcon,
} from 'lucide-react';
import { getRecentPosts } from '../lib/posts';
import PostCard from '../components/PostCard';
import EmptyState from '../components/EmptyState';
import Icon from '../components/Icon';
import { useLocale } from '../i18n/LocaleContext';
import { usePageMeta } from '../lib/usePageMeta';
import { pageMeta } from '../lib/seo';
import { hasRoditelji } from '../roditelji/types';
import { siteConfig } from '../config/site';
import { clamp01, useScrollFrame } from '../lib/motion';
import { CountUp, MaskWords, Reveal, StackCards, Statue, WordLight, type StatueName } from '../components/Motion';

const statIcons: LucideIcon[] = [BookOpenCheck, Layers, Printer, FileCheck2];
// redom kao t.home.pillars: pripreme, 3 nivoa, e-Dnevnik/Word, listići, bojanke i igre, blog i svijet
const pillarStatues: StatueName[] = ['pripreme', 'tri-nivoa', 'papiri', 'listici', 'kocke', 'globus'];

export default function Home() {
  const { locale, t, paths } = useLocale();
  const recentPosts = getRecentPosts(locale, 3);
  usePageMeta(pageMeta.home(t));

  const heroRef = useRef<HTMLElement>(null);
  const titleRef = useRef<HTMLHeadingElement>(null);
  const haloRef = useRef<HTMLDivElement>(null);

  // Paralaksa heroja: naslov se diže sporije od stranice, sjaj se gasi.
  useScrollFrame(() => {
    const hero = heroRef.current;
    if (!hero || !titleRef.current || !haloRef.current) return;
    const progress = clamp01(window.scrollY / hero.offsetHeight);
    titleRef.current.style.transform = `translate3d(0, ${(-18 * progress).toFixed(2)}%, 0)`;
    haloRef.current.style.opacity = (1 - progress).toFixed(3);
  });

  const pillarCount = String(t.home.pillars.length).padStart(2, '0');

  return (
    <>
      {/* Hero: naslov preko cijelog ekrana, riječi izlaze iz maske jedna za drugom */}
      <section ref={heroRef} className="hero wrap" aria-labelledby="hero-naslov">
        <div ref={haloRef} className="hero-halo" aria-hidden="true" />
        <Statue name="sova" priority depth={14} sizes="(min-width: 768px) 640px, min(64vw, 350px)" className="hero-statue" />
        <span
          className="hero-in inline-flex w-fit items-center gap-2.5 rounded-full border border-line bg-surface px-3.5 py-1.5 text-[13.5px] font-medium text-muted"
          style={{ '--i': 0 } as CSSProperties}
        >
          <i className="status-dot" />
          {t.home.heroBadge}
        </span>
        <h1 id="hero-naslov" ref={titleRef} className="hero-title mt-4 md:mt-7">
          <MaskWords
            trigger="mount"
            delay={0.1}
            stagger={0.07}
            parts={[{ text: t.home.heroTitleBefore }, { text: t.home.heroTitleHighlight, className: 'grad' }]}
          />
        </h1>

        <div className="mt-6 grid items-end gap-6 border-line md:mt-10 md:gap-7 md:border-t md:pt-7 md:grid-cols-[1fr_auto]">
          <ul className="hero-tags flex flex-wrap gap-x-6">
            {t.home.heroTags.map((tag, i) => (
              <li key={tag} className="hero-in" style={{ '--i': i + 1 } as CSSProperties}>
                [ <span className={i === 0 ? 'text-ink' : undefined}>{tag}</span> ]
              </li>
            ))}
          </ul>
          <nav
            aria-label={t.home.entriesLabel}
            className="hero-in order-first grid grid-cols-2 gap-3 md:order-none md:w-[560px]"
            style={{ '--i': 1 } as CSSProperties}
          >
            <a href="/pripreme" className="hero-entry hero-entry-main focus-ring">
              <GraduationCap aria-hidden="true" />
              <strong>{t.home.entries.teacher.title}</strong>
              <span>{t.home.entries.teacher.text}</span>
            </a>
            <Link to={hasRoditelji(locale) ? paths.parents : paths.worksheets} className="hero-entry focus-ring">
              <House aria-hidden="true" />
              <strong>{t.home.entries.parent.title}</strong>
              <span>{t.home.entries.parent.text}</span>
            </Link>
          </nav>
        </div>
        <p className="hero-hint hero-in mt-9 text-center" aria-hidden="true" style={{ '--i': 6 } as CSSProperties}>
          <span>[ {t.home.scrollHint} ↓ ]</span>
        </p>
      </section>

      <ToolLinks />
      {/* Brojke: odbrojavaju od nule kad uđu u ekran */}
      <section className="wrap border-y border-line">
        <ul className="grid gap-px bg-line sm:grid-cols-2 lg:grid-cols-4">
          {t.home.stats.map(({ value, label, detail }, i) => {
            const StatIcon = statIcons[i] ?? BookOpenCheck;
            return (
              <Reveal as="li" key={label} delay={i * 0.08} className="bg-bg">
                <a
                  href={i === 2 ? paths.worksheets : '/pripreme'}
                  className="focus-ring group flex h-full flex-col px-1 py-8 sm:px-6"
                >
                  <span className="flex items-center justify-between gap-3">
                    <span className="font-head text-[clamp(34px,4vw,52px)] leading-none font-bold tracking-[-0.04em] text-ink transition-colors group-hover:text-accent">
                      <CountUp value={value} />
                    </span>
                    <StatIcon aria-hidden="true" className="h-5 w-5 text-accent" />
                  </span>
                  <span className="mono-label mt-5">{label}</span>
                  <span className="mt-2 text-[14px] leading-relaxed text-muted">{detail}</span>
                </a>
              </Reveal>
            );
          })}
        </ul>
      </section>

      {/* Izjava: riječi se pale redom dok se skroluje */}
      <section className="wrap pt-24 sm:pt-36">
        <span className="mono-label" aria-hidden="true">
          [00] {siteConfig.name}
        </span>
        <WordLight
          className="mt-6"
          parts={[{ text: t.home.statementBefore }, { text: t.home.statementHighlight, className: 'text-accent' }]}
        />
        <div className="mt-12 grid items-center gap-8 md:grid-cols-2 md:gap-14">
          <Statue name="stubovi" depth={10} sizes="(min-width: 768px) 560px, 100vw" />
          <Reveal as="p" className="text-[17px] leading-relaxed text-muted">
            {t.home.heroLead}
          </Reveal>
        </div>
      </section>

      {/* 01 — Podrška: kartice se slažu jedna preko druge dok se skroluje */}
      <section className="wrap pt-24 sm:pt-36" aria-labelledby="podrska-uciteljima">
        <Reveal as="span" className="eyebrow">
          {t.home.pillarsEyebrow}
        </Reveal>
        <h2 id="podrska-uciteljima" className="section-title mb-5">
          <MaskWords parts={[{ text: t.home.pillarsTitle }]} />
        </h2>
        <Reveal as="p" className="mb-14 max-w-[740px] text-lg text-muted">
          {t.home.pillarsIntro}
        </Reveal>

        <StackCards
          label={t.home.pillarsTitle}
          items={t.home.pillars.map(({ badge, title, text, linkText, href }, i) => {
            const isInternal = !href.startsWith('/pripreme');
            const linkClass =
              'focus-ring inline-flex items-center gap-2 rounded text-[15px] font-semibold text-accent hover:underline';
            return (
              <div className="grid h-full min-h-[inherit] md:grid-cols-[1.1fr_.9fr]">
                <div className="flex flex-col justify-between gap-10 p-7 sm:p-10">
                  <div>
                    <span className="cat">{badge}</span>
                    <h3 className="mt-6 font-head text-[clamp(28px,3.6vw,48px)] leading-[1.02] font-bold tracking-[-0.04em]">
                      {title}
                    </h3>
                  </div>
                  <div>
                    <p className="max-w-[52ch] text-[15.5px] leading-relaxed text-muted">{text}</p>
                    <div className="mt-6 flex items-center justify-between gap-4 border-t border-line pt-5">
                      {isInternal ? (
                        <Link to={href} className={linkClass}>
                          {linkText}
                        </Link>
                      ) : (
                        <a href={href} className={linkClass}>
                          {linkText}
                        </a>
                      )}
                      <span className="mono-label" aria-hidden="true">
                        {String(i + 1).padStart(2, '0')} / {pillarCount}
                      </span>
                    </div>
                  </div>
                </div>
                <div className="stack-art min-h-[220px] border-line max-md:order-first max-md:border-b md:border-l">
                  <Statue
                    name={pillarStatues[i] ?? 'pripreme'}
                    depth={6}
                    sizes="(min-width: 768px) 500px, 100vw"
                    className="w-[94%]"
                  />
                </div>
              </div>
            );
          })}
        />
      </section>

      {/* 02 — Baza nastavnih priprema po razredima (1–5. razred) */}
      <section className="wrap pt-20 sm:pt-28" aria-labelledby="baza-po-razredima">
        <Reveal as="span" className="eyebrow">
          {t.home.gradesEyebrow}
        </Reveal>
        <h2 id="baza-po-razredima" className="section-title mb-4">
          <MaskWords parts={[{ text: t.home.gradesTitle }]} />
        </h2>
        <Reveal as="p" className="mb-10 max-w-[760px] text-lg text-muted">
          {t.home.gradesIntro}
        </Reveal>

        <ul className="grid gap-[18px] sm:grid-cols-2 lg:grid-cols-3">
          {t.home.gradesList.map(({ grade, count, title, desc }, i) => (
            <Reveal as="li" key={grade} delay={(i % 3) * 0.08}>
              <a
                href={`/pripreme/${grade}-razred`}
                className="card hoverable focus-ring group flex h-full flex-col justify-between"
              >
                <div>
                  <div className="flex items-center justify-between gap-2">
                    <span className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-accent font-head text-lg font-bold text-accent-ink">
                      {grade}.
                    </span>
                    <span className="rounded-full border border-line bg-surface-2 px-3 py-1 font-mono text-xs font-semibold text-accent">
                      {count}
                    </span>
                  </div>
                  <h3 className="mt-4 text-[19px] font-semibold tracking-tight group-hover:text-accent">{title}</h3>
                  <p className="mt-2 text-[14.5px] leading-relaxed text-muted">{desc}</p>
                </div>
                <span className="mt-5 inline-flex items-center gap-1.5 text-sm font-semibold text-accent">
                  {t.pripremePromo.gradeLabel(grade)} <Icon name="arrow" size={14} />
                </span>
              </a>
            </Reveal>
          ))}

          {/* Kartica za otvaranje kompletne biblioteke svih razreda */}
          <Reveal as="li" delay={(t.home.gradesList.length % 3) * 0.08}>
            <a
              href="/pripreme"
              className="card hoverable focus-ring flex h-full flex-col justify-between border-accent/40 bg-surface-2/70"
            >
              <div>
                <span className="cat">{t.pripremePromo.eyebrow}</span>
                <h3 className="mt-4 text-[19px] font-semibold tracking-tight">{t.pripremePromo.title}</h3>
                <p className="mt-2 text-[14.5px] leading-relaxed text-muted">{t.pripremePromo.desc}</p>
              </div>
              <span className="mt-5 inline-flex items-center gap-1.5 text-sm font-semibold text-accent">
                {t.pripremePromo.ctaAll} <Icon name="arrow" size={14} />
              </span>
            </a>
          </Reveal>
        </ul>
      </section>

      {/* 03 — Kako izgleda priprema časa u 3 koraka */}
      <section className="wrap pt-20 sm:pt-28" aria-labelledby="kako-funkcionise">
        <Reveal as="span" className="eyebrow">
          {t.home.workflowEyebrow}
        </Reveal>
        <h2 id="kako-funkcionise" className="section-title mb-10">
          <MaskWords parts={[{ text: t.home.workflowTitle }]} />
        </h2>
        <ul className="grid gap-[18px] sm:grid-cols-3">
          {t.home.workflowSteps.map(({ step, title, text }, i) => (
            <Reveal as="li" key={step} delay={i * 0.1} className="card">
              <span className="mb-3.5 inline-block font-mono text-xs font-semibold tracking-[0.08em] text-accent">
                {step}
              </span>
              <h3 className="text-[19px] leading-snug font-semibold tracking-tight">{title}</h3>
              <p className="mt-2.5 text-[15px] leading-relaxed text-muted">{text}</p>
            </Reveal>
          ))}
        </ul>
      </section>

      {/* 04 — Najnoviji članci sa bloga */}
      <section className="wrap pt-20 sm:pt-28" aria-labelledby="najnovije">
        <Reveal as="span" className="eyebrow">
          {t.home.blogEyebrow}
        </Reveal>
        <div className="mb-11 flex flex-wrap items-end justify-between gap-4">
          <h2 id="najnovije" className="section-title">
            <MaskWords parts={[{ text: t.home.blogTitle }]} />
          </h2>
          {recentPosts.length > 0 && (
            <Link
              to={paths.blog}
              className="focus-ring inline-flex items-center gap-2 rounded font-semibold text-accent hover:underline"
            >
              {t.blog.allPosts} <Icon name="arrow" size={16} />
            </Link>
          )}
        </div>
        {recentPosts.length > 0 ? (
          <ul className="grid gap-[18px] md:grid-cols-2 lg:grid-cols-3">
            {recentPosts.map((post, i) => (
              <Reveal as="li" key={post.slug} delay={i * 0.1}>
                <PostCard post={post} />
              </Reveal>
            ))}
          </ul>
        ) : (
          <EmptyState headingLevel={3} title={t.blog.emptyTitle} message={t.blog.emptyMessage} />
        )}
      </section>
    </>
  );
}
