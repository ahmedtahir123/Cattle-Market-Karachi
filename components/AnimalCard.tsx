import Image from 'next/image';
import Link from 'next/link';

interface AnimalCardProps {
  name: string;
  breed: string;
  age: string;
  price: number;
  imageUrl: string;
  status: string;
}

export default function AnimalCard({ name, breed, age, price, imageUrl, status }: AnimalCardProps) {
  const isAvailable = status.toLowerCase() === 'for sale';

  return (
    <div className="group bg-white rounded-2xl shadow-soft hover:shadow-hard overflow-hidden transition-all duration-300 hover:-translate-y-2">
      <div className="relative h-72 overflow-hidden">
        <Image
          src={imageUrl}
          alt={name}
          className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
          width={400}
          height={300}
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
        <div className={`absolute top-4 right-4 px-4 py-2 rounded-full text-sm font-bold shadow-medium backdrop-blur-sm ${
          isAvailable ? 'bg-primary-500 text-white' : 'bg-neutral-700 text-white'
        }`}>
          {status}
        </div>
        <div className="absolute top-4 left-4 px-3 py-1 glass rounded-lg text-xs font-semibold text-white border border-white/30">
          Premium Quality
        </div>
      </div>
      <div className="p-6">
        <h3 className="font-display text-2xl font-bold text-neutral-900 mb-3 group-hover:text-primary-600 transition-colors">{name}</h3>
        <div className="space-y-2 mb-4">
          <div className="flex items-center text-neutral-600">
            <svg className="w-5 h-5 mr-2 text-primary-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M7 7h.01M7 3h5c.512 0 1.024.195 1.414.586l7 7a2 2 0 010 2.828l-7 7a2 2 0 01-2.828 0l-7-7A1.994 1.994 0 013 12V7a4 4 0 014-4z" />
            </svg>
            <span className="font-semibold mr-2">Breed:</span> {breed}
          </div>
          <div className="flex items-center text-neutral-600">
            <svg className="w-5 h-5 mr-2 text-primary-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
            </svg>
            <span className="font-semibold mr-2">Age:</span> {age}
          </div>
        </div>
        <div className="flex items-center justify-between pt-4 border-t border-neutral-200">
          <div>
            <div className="text-sm text-neutral-500 mb-1">Starting from</div>
            <span className="font-display text-3xl font-bold text-primary-600">
              Rs. {price.toLocaleString()}
            </span>
          </div>
          {isAvailable && (
            <Link
              href="/contact"
              className="bg-gradient-to-r from-primary-600 to-primary-500 text-white px-6 py-3 rounded-xl font-semibold shadow-medium hover:shadow-hard transition-all duration-300 hover:scale-105 active:scale-95"
            >
              Inquire
            </Link>
          )}
        </div>
      </div>
    </div>
  );
}