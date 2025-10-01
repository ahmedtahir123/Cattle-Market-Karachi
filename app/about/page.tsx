export default function About() {
  return (
    <div className="py-16">
      <div className="container mx-auto px-4">
        <div className="max-w-4xl mx-auto">
          <h1 className="text-4xl md:text-5xl font-bold text-gray-800 mb-6 text-center">
            About Us
          </h1>
          <p className="text-xl text-gray-600 mb-12 text-center">
            Your trusted partner in quality livestock farming
          </p>

          <div className="bg-white rounded-lg shadow-lg p-8 mb-12">
            <h2 className="text-3xl font-bold text-primary mb-4">Our Story</h2>
            <p className="text-gray-700 leading-relaxed mb-4">
              Welcome to our livestock farm, where tradition meets quality. For over two decades,
              we have been dedicated to raising and providing the finest cows and goats across Pakistan.
              Our journey began with a simple mission: to offer healthy, well-bred livestock to farmers
              and individuals who value quality and trust.
            </p>
            <p className="text-gray-700 leading-relaxed">
              Located in the heart of Pakistan&apos;s agricultural region, our farm spans acres of
              lush grazing land where our animals are raised with care and attention. We believe
              in sustainable farming practices and the humane treatment of all our livestock.
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-8 mb-12">
            <div className="bg-primary text-white rounded-lg p-8">
              <h3 className="text-2xl font-bold mb-4">Our Mission</h3>
              <p className="leading-relaxed">
                To provide the highest quality livestock through ethical farming practices,
                exceptional care, and trusted service. We aim to support Pakistan&apos;s agricultural
                community with healthy animals that contribute to their success and livelihood.
              </p>
            </div>

            <div className="bg-secondary text-white rounded-lg p-8">
              <h3 className="text-2xl font-bold mb-4">Our Values</h3>
              <ul className="space-y-2">
                <li className="flex items-start">
                  <span className="mr-2">•</span>
                  <span>Quality and health of every animal</span>
                </li>
                <li className="flex items-start">
                  <span className="mr-2">•</span>
                  <span>Honest and transparent dealings</span>
                </li>
                <li className="flex items-start">
                  <span className="mr-2">•</span>
                  <span>Customer satisfaction and trust</span>
                </li>
                <li className="flex items-start">
                  <span className="mr-2">•</span>
                  <span>Sustainable farming practices</span>
                </li>
              </ul>
            </div>
          </div>

          <div className="bg-gray-50 rounded-lg p-8">
            <h2 className="text-3xl font-bold text-gray-800 mb-6 text-center">
              What Makes Us Different
            </h2>
            <div className="grid md:grid-cols-3 gap-6">
              <div className="text-center">
                <div className="text-4xl mb-3">🏆</div>
                <h4 className="font-bold text-lg mb-2">Premium Breeds</h4>
                <p className="text-gray-600">
                  We specialize in premium breeds like Sahiwal, Cholistani cows, and Beetal goats.
                </p>
              </div>

              <div className="text-center">
                <div className="text-4xl mb-3">💚</div>
                <h4 className="font-bold text-lg mb-2">Health First</h4>
                <p className="text-gray-600">
                  All animals are regularly vaccinated and undergo health screenings.
                </p>
              </div>

              <div className="text-center">
                <div className="text-4xl mb-3">🤝</div>
                <h4 className="font-bold text-lg mb-2">Expert Guidance</h4>
                <p className="text-gray-600">
                  Our experienced team provides consultation and after-sale support.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}