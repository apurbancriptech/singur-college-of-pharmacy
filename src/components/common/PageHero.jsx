import Breadcrumb from './Breadcrumb';

export default function PageHero({
  title,
  subtitle,
  eyebrow,
  breadcrumbs = [],
  backgroundImage = 'https://images.unsplash.com/photo-1582719471384-894fbb16e074?auto=format&fit=crop&w=1600&q=80',
}) {
  return (
    <section className="relative bg-navy text-white overflow-hidden">
      <div
        className="absolute inset-0 bg-cover bg-center opacity-20"
        style={{ backgroundImage: `url(${backgroundImage})` }}
        aria-hidden="true"
      />
      <div
        className="absolute inset-0 bg-gradient-to-r from-navy-dark via-navy/95 to-navy/80"
        aria-hidden="true"
      />
      <div className="container-custom relative py-14 md:py-20">
        {breadcrumbs.length > 0 && (
          <div className="mb-4">
            <Breadcrumb items={breadcrumbs} light />
          </div>
        )}
        {eyebrow && (
          <span className="inline-block text-xs font-bold uppercase tracking-[0.18em] text-gold mb-2.5">
            {eyebrow}
          </span>
        )}
        <h1 className="text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-white max-w-4xl">
          {title}
        </h1>
        {subtitle && (
          <p className="mt-4 text-base sm:text-lg text-navy-100 max-w-2xl leading-relaxed">
            {subtitle}
          </p>
        )}
      </div>
    </section>
  );
}
