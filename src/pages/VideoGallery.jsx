import SEO from '../components/common/SEO';
import PageHero from '../components/common/PageHero';
import VideoGallerySection from '../components/home/VideoGallerySection';

export default function VideoGallery() {
  const breadcrumbs = [{ label: 'Video Gallery', path: '/video-gallery' }];

  return (
    <>
      <SEO
        title="Video Gallery"
        description="Watch virtual campus tour, laboratory demonstrations, and student testimonials from SIPS."
        path="/video-gallery"
        breadcrumbs={breadcrumbs}
      />
      <PageHero
        eyebrow="Media"
        title="Video Gallery"
        subtitle="Explore our campus, academic laboratories, and student experiences through video."
        breadcrumbs={breadcrumbs}
      />
      <VideoGallerySection />
    </>
  );
}
