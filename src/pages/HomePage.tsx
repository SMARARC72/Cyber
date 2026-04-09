import Hero from '../sections/Hero';
import FeaturedDrops from '../sections/FeaturedDrops';
import StyleLabPreview from '../sections/StyleLabPreview';
import BestSellers from '../sections/BestSellers';
import BrandPartners from '../sections/BrandPartners';
import ThePosse from '../sections/ThePosse';
import Newsletter from '../sections/Newsletter';

export default function HomePage() {
  return (
    <>
      <Hero />
      <FeaturedDrops />
      <StyleLabPreview />
      <BestSellers />
      <BrandPartners />
      <ThePosse />
      <Newsletter />
    </>
  );
}
