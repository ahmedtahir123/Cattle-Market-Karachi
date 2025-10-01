import Link from 'next/link';
import AnimalCard from '@/components/AnimalCard';
import HeroSection from '@/components/HeroSection';
import StatsSection from '@/components/StatsSection';
import FeaturesSection from '@/components/FeaturesSection';
import VideoSection from '@/components/VideoSection';

export default function Home() {
  const featuredAnimals = [
    {
      id: 1,
      name: 'Premium Sahiwal Cow',
      breed: 'Sahiwal',
      age: '3 years',
      price: 250000,
      imageUrl: 'https://images.pexels.com/photos/422218/pexels-photo-422218.jpeg?auto=compress&cs=tinysrgb&w=800',
      status: 'For Sale',
    },
    {
      id: 2,
      name: 'Beetal Goat',
      breed: 'Beetal',
      age: '2 years',
      price: 45000,
      imageUrl: 'https://images.pexels.com/photos/36347/cow-pasture-animal-almabtrieb.jpg?auto=compress&cs=tinysrgb&w=800',
      status: 'For Sale',
    },
    {
      id: 3,
      name: 'Cholistani Cow',
      breed: 'Cholistani',
      age: '4 years',
      price: 180000,
      imageUrl: 'https://images.pexels.com/photos/460537/pexels-photo-460537.jpeg?auto=compress&cs=tinysrgb&w=800',
      status: 'For Sale',
    },
    {
      id: 4,
      name: 'Teddy Goat',
      breed: 'Teddy',
      age: '1.5 years',
      price: 65000,
      imageUrl: 'https://images.pexels.com/photos/1096658/pexels-photo-1096658.jpeg?auto=compress&cs=tinysrgb&w=800',
      status: 'For Sale',
    },
    {
      id: 5,
      name: 'Nili Ravi Buffalo',
      breed: 'Nili Ravi',
      age: '4 years',
      price: 320000,
      imageUrl: 'https://images.pexels.com/photos/158734/cow-bovine-eyes-agriculture-158734.jpeg?auto=compress&cs=tinysrgb&w=800',
      status: 'For Sale',
    },
    {
      id: 6,
      name: 'Kamori Goat',
      breed: 'Kamori',
      age: '2 years',
      price: 85000,
      imageUrl: 'https://images.pexels.com/photos/792032/pexels-photo-792032.jpeg?auto=compress&cs=tinysrgb&w=800',
      status: 'For Sale',
    },
  ];

  return (
    <div>
      <HeroSection />

      <StatsSection />

      <section className="py-20 bg-gradient-to-b from-white via-neutral-50 to-white">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16 animate-fade-in">
            <span className="inline-block px-4 py-2 bg-primary-100 text-primary-700 rounded-full text-sm font-semibold mb-4">
              Premium Selection
            </span>
            <h2 className="font-display text-4xl md:text-5xl font-bold text-neutral-900 mb-4">
              Featured <span className="gradient-text">Livestock</span>
            </h2>
            <p className="text-neutral-600 text-lg max-w-2xl mx-auto">
              Handpicked premium quality animals from trusted breeders across Pakistan
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {featuredAnimals.map((animal, index) => (
              <div
                key={animal.id}
                className="animate-slide-up"
                style={{ animationDelay: `${index * 0.1}s` }}
              >
                <AnimalCard {...animal} />
              </div>
            ))}
          </div>

          <div className="text-center mt-12">
            <Link
              href="/livestock"
              className="btn-primary inline-block"
            >
              View All Livestock
            </Link>
          </div>
        </div>
      </section>

      <VideoSection />

      <FeaturesSection />
    </div>
  );
}
