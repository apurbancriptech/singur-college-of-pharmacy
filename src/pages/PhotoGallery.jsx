import SEO from '../components/common/SEO';
import PageHero from '../components/common/PageHero';
import GallerySection from '../components/home/GallerySection';

export default function PhotoGallery() {
  const breadcrumbs = [{ label: 'Photo Gallery', path: '/photo-gallery' }];

  return (
    <>
      <SEO
        title="Photo Gallery"
        description="Browse campus, laboratory, seminar, and student activity photographs of SIPS."
        path="/photo-gallery"
        breadcrumbs={breadcrumbs}
      />
      <PageHero
        eyebrow="Campus Visuals"
        title="Photo Gallery"
        subtitle="Filterable collection of campus spaces, pharmaceutical laboratories, industrial visits, and events."
        breadcrumbs={breadcrumbs}
      />
      <GallerySection />
    </>
  );
}
