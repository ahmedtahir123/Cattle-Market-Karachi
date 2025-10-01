'use client';

import { useState } from 'react';
import AnimalCard from '@/components/AnimalCard';
import Link from 'next/link';

export default function LivestockPage() {
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [searchQuery, setSearchQuery] = useState('');

  const allAnimals = [
    {
      id: 1,
      name: 'Premium Sahiwal Cow',
      breed: 'Sahiwal',
      age: '3 years',
      price: 250000,
      imageUrl: 'https://images.pexels.com/photos/422218/pexels-photo-422218.jpeg?auto=compress&cs=tinysrgb&w=800',
      status: 'For Sale',
      category: 'cow',
    },
    {
      id: 2,
      name: 'Beetal Goat',
      breed: 'Beetal',
      age: '2 years',
      price: 45000,
      imageUrl: 'https://images.pexels.com/photos/36347/cow-pasture-animal-almabtrieb.jpg?auto=compress&cs=tinysrgb&w=800',
      status: 'For Sale',
      category: 'goat',
    },
    {
      id: 3,
      name: 'Cholistani Cow',
      breed: 'Cholistani',
      age: '4 years',
      price: 180000,
      imageUrl: 'https://images.pexels.com/photos/460537/pexels-photo-460537.jpeg?auto=compress&cs=tinysrgb&w=800',
      status: 'For Sale',
      category: 'cow',
    },
    {
      id: 4,
      name: 'Teddy Goat',
      breed: 'Teddy',
      age: '1.5 years',
      price: 65000,
      imageUrl: 'https://images.pexels.com/photos/1096658/pexels-photo-1096658.jpeg?auto=compress&cs=tinysrgb&w=800',
      status: 'For Sale',
      category: 'goat',
    },
    {
      id: 5,
      name: 'Nili Ravi Buffalo',
      breed: 'Nili Ravi',
      age: '4 years',
      price: 320000,
      imageUrl: 'https://images.pexels.com/photos/158734/cow-bovine-eyes-agriculture-158734.jpeg?auto=compress&cs=tinysrgb&w=800',
      status: 'For Sale',
      category: 'buffalo',
    },
    {
      id: 6,
      name: 'Kamori Goat',
      breed: 'Kamori',
      age: '2 years',
      price: 85000,
      imageUrl: 'https://images.pexels.com/photos/792032/pexels-photo-792032.jpeg?auto=compress&cs=tinysrgb&w=800',
      status: 'For Sale',
      category: 'goat',
    },
    {
      id: 7,
      name: 'Red Sindhi Cow',
      breed: 'Red Sindhi',
      age: '3.5 years',
      price: 220000,
      imageUrl: 'https://images.pexels.com/photos/422218/pexels-photo-422218.jpeg?auto=compress&cs=tinysrgb&w=800',
      status: 'For Sale',
      category: 'cow',
    },
    {
      id: 8,
      name: 'Barbari Goat',
      breed: 'Barbari',
      age: '1 year',
      price: 35000,
      imageUrl: 'https://images.pexels.com/photos/1096658/pexels-photo-1096658.jpeg?auto=compress&cs=tinysrgb&w=800',
      status: 'For Sale',
      category: 'goat',
    },
    {
      id: 9,
      name: 'Kundi Buffalo',
      breed: 'Kundi',
      age: '5 years',
      price: 350000,
      imageUrl: 'https://images.pexels.com/photos/158734/cow-bovine-eyes-agriculture-158734.jpeg?auto=compress&cs=tinysrgb&w=800',
      status: 'For Sale',
      category: 'buffalo',
    },
    {
      id: 10,
      name: 'Pateri Goat',
      breed: 'Pateri',
      age: '2.5 years',
      price: 55000,
      imageUrl: 'https://images.pexels.com/photos/792032/pexels-photo-792032.jpeg?auto=compress&cs=tinysrgb&w=800',
      status: 'For Sale',
      category: 'goat',
    },
    {
      id: 11,
      name: 'Dhanni Cow',
      breed: 'Dhanni',
      age: '3 years',
      price: 200000,
      imageUrl: 'https://images.pexels.com/photos/460537/pexels-photo-460537.jpeg?auto=compress&cs=tinysrgb&w=800',
      status: 'For Sale',
      category: 'cow',
    },
    {
      id: 12,
      name: 'Dera Din Panah Goat',
      breed: 'Dera Din Panah',
      age: '1.5 years',
      price: 48000,
      imageUrl: 'https://images.pexels.com/photos/36347/cow-pasture-animal-almabtrieb.jpg?auto=compress&cs=tinysrgb&w=800',
      status: 'For Sale',
      category: 'goat',
    },
  ];

  const categories = [
    { id: 'all', label: 'All Animals', icon: '🐄' },
    { id: 'cow', label: 'Cows', icon: '🐄' },
    { id: 'buffalo', label: 'Buffaloes', icon: '🐃' },
    { id: 'goat', label: 'Goats', icon: '🐐' },
  ];

  const filteredAnimals = allAnimals.filter((animal) => {
    const matchesCategory = selectedCategory === 'all' || animal.category === selectedCategory;
    const matchesSearch = animal.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
                          animal.breed.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  return (
    <div className="min-h-screen bg-gradient-to-b from-white via-neutral-50 to-white">
      <section className="relative py-20 bg-gradient-to-br from-primary-600 via-primary-500 to-secondary-500 text-white overflow-hidden">
        <div className="absolute inset-0 bg-[url('https://images.pexels.com/photos/422218/pexels-photo-422218.jpeg?auto=compress&cs=tinysrgb&w=1920')] bg-cover bg-center mix-blend-overlay opacity-20"></div>

        <div className="absolute inset-0">
          <div className="absolute top-10 left-10 w-64 h-64 bg-primary-400 rounded-full mix-blend-multiply filter blur-3xl opacity-30 animate-float"></div>
          <div className="absolute bottom-10 right-10 w-80 h-80 bg-secondary-400 rounded-full mix-blend-multiply filter blur-3xl opacity-30 animate-float" style={{ animationDelay: '1s' }}></div>
        </div>

        <div className="container mx-auto px-4 relative z-10">
          <div className="max-w-3xl mx-auto text-center">
            <nav className="flex justify-center mb-6 text-sm">
              <ol className="flex items-center space-x-2 text-white/80">
                <li><Link href="/" className="hover:text-white transition-colors">Home</Link></li>
                <li><span className="mx-2">/</span></li>
                <li className="text-white font-semibold">Livestock</li>
              </ol>
            </nav>

            <h1 className="font-display text-4xl md:text-6xl font-bold mb-6 animate-slide-up text-shadow-lg">
              Our Livestock Collection
            </h1>
            <p className="text-xl md:text-2xl text-white/90 mb-8 animate-slide-up" style={{ animationDelay: '0.1s' }}>
              Browse our complete selection of premium quality animals
            </p>
          </div>
        </div>
      </section>

      <section className="py-16">
        <div className="container mx-auto px-4">
          <div className="max-w-7xl mx-auto">
            <div className="mb-12">
              <div className="flex flex-col md:flex-row gap-6 items-center justify-between">
                <div className="flex-1 w-full max-w-2xl">
                  <div className="relative">
                    <input
                      type="text"
                      placeholder="Search by name or breed..."
                      value={searchQuery}
                      onChange={(e) => setSearchQuery(e.target.value)}
                      className="w-full px-6 py-4 pl-12 rounded-xl border-2 border-neutral-200 focus:border-primary-500 focus:outline-none focus:ring-4 focus:ring-primary-100 transition-all duration-200 text-neutral-900"
                    />
                    <svg className="w-5 h-5 text-neutral-400 absolute left-4 top-1/2 transform -translate-y-1/2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
                    </svg>
                  </div>
                </div>

                <div className="flex flex-wrap gap-3 justify-center">
                  {categories.map((category) => (
                    <button
                      key={category.id}
                      onClick={() => setSelectedCategory(category.id)}
                      className={`px-6 py-3 rounded-xl font-semibold transition-all duration-300 flex items-center space-x-2 ${
                        selectedCategory === category.id
                          ? 'bg-gradient-to-r from-primary-600 to-primary-500 text-white shadow-medium scale-105'
                          : 'bg-white text-neutral-700 hover:bg-primary-50 hover:text-primary-600 border-2 border-neutral-200'
                      }`}
                    >
                      <span>{category.icon}</span>
                      <span>{category.label}</span>
                      {selectedCategory === category.id && (
                        <span className="bg-white/20 px-2 py-0.5 rounded-full text-xs">
                          {filteredAnimals.length}
                        </span>
                      )}
                    </button>
                  ))}
                </div>
              </div>
            </div>

            <div className="mb-8">
              <p className="text-neutral-600 text-lg">
                Showing <span className="font-bold text-primary-600">{filteredAnimals.length}</span> animals
              </p>
            </div>

            {filteredAnimals.length > 0 ? (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                {filteredAnimals.map((animal, index) => (
                  <div
                    key={animal.id}
                    className="animate-slide-up"
                    style={{ animationDelay: `${index * 0.05}s` }}
                  >
                    <AnimalCard {...animal} />
                  </div>
                ))}
              </div>
            ) : (
              <div className="text-center py-20">
                <div className="w-24 h-24 bg-neutral-100 rounded-full flex items-center justify-center mx-auto mb-6">
                  <svg className="w-12 h-12 text-neutral-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9.172 16.172a4 4 0 015.656 0M9 10h.01M15 10h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                  </svg>
                </div>
                <h3 className="font-display text-2xl font-bold text-neutral-900 mb-2">No animals found</h3>
                <p className="text-neutral-600 mb-6">Try adjusting your search or filter criteria</p>
                <button
                  onClick={() => {
                    setSearchQuery('');
                    setSelectedCategory('all');
                  }}
                  className="btn-primary"
                >
                  Clear Filters
                </button>
              </div>
            )}

            <div className="mt-16 bg-gradient-to-r from-primary-600 to-primary-500 rounded-3xl p-8 md:p-12 text-white shadow-hard">
              <div className="max-w-3xl mx-auto text-center">
                <h3 className="font-display text-3xl md:text-4xl font-bold mb-4">
                  Interested in Our Livestock?
                </h3>
                <p className="text-xl text-white/90 mb-8">
                  Contact us today for pricing, availability, and expert consultation
                </p>
                <div className="flex flex-wrap gap-4 justify-center">
                  <Link
                    href="/contact"
                    className="inline-block bg-white text-primary-700 px-8 py-4 rounded-xl font-bold shadow-medium hover:shadow-2xl hover:scale-105 transition-all duration-300 active:scale-95"
                  >
                    Contact Us
                  </Link>
                  <Link
                    href="/services"
                    className="inline-block glass border-2 border-white/30 text-white px-8 py-4 rounded-xl font-bold hover:bg-white hover:text-primary-600 transition-all duration-300 hover:scale-105 active:scale-95"
                  >
                    View Services
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}