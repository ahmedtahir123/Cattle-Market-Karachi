import Link from 'next/link';

export default function Services() {
  const palaiPackages = [
    {
      name: 'Basic Palai Package',
      duration: '3 Months',
      price: 25000,
      features: [
        'Quality feed and nutrition',
        'Regular health monitoring',
        'Shelter and care',
        'Basic vaccination',
      ],
    },
    {
      name: 'Premium Palai Package',
      duration: '6 Months',
      price: 45000,
      features: [
        'Premium quality feed',
        'Daily health checkups',
        'Climate-controlled shelter',
        'Complete vaccination',
        'Weight gain guarantee',
        'Monthly progress reports',
      ],
    },
    {
      name: 'Elite Palai Package',
      duration: '9 Months',
      price: 65000,
      features: [
        'Top-grade nutritional feed',
        'Dedicated veterinary care',
        'Premium shelter facilities',
        'Full medical coverage',
        'Maximum weight optimization',
        'Weekly progress updates',
        'Free delivery after completion',
      ],
    },
  ];

  return (
    <div className="py-16">
      <div className="container mx-auto px-4">
        <div className="max-w-4xl mx-auto text-center mb-12">
          <h1 className="text-4xl md:text-5xl font-bold text-gray-800 mb-6">
            Our Services
          </h1>
          <p className="text-xl text-gray-600">
            Professional livestock care and Palai services for your animals
          </p>
        </div>

        <div className="max-w-5xl mx-auto mb-16">
          <div className="bg-gradient-to-r from-primary to-primary-light text-white rounded-lg p-8 md:p-12">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">
              What is Palai Service?
            </h2>
            <p className="text-lg leading-relaxed mb-4">
              Palai is a traditional and trusted animal upbringing service where we take care
              of your livestock on our farm. We provide complete care including feeding, shelter,
              and health management to ensure your animals grow healthy and strong.
            </p>
            <p className="text-lg leading-relaxed">
              Our experienced team uses proven methods to fatten and prepare animals for sale
              or breeding, ensuring maximum value for your investment.
            </p>
          </div>
        </div>

        <div className="mb-12">
          <h2 className="text-3xl font-bold text-gray-800 text-center mb-8">
            Palai Service Packages
          </h2>
          <div className="grid md:grid-cols-3 gap-8">
            {palaiPackages.map((pkg, index) => (
              <div
                key={index}
                className="bg-white rounded-lg shadow-lg overflow-hidden hover:shadow-xl transition-shadow"
              >
                <div className="bg-primary text-white p-6 text-center">
                  <h3 className="text-2xl font-bold mb-2">{pkg.name}</h3>
                  <p className="text-gray-100">{pkg.duration}</p>
                </div>
                <div className="p-6">
                  <div className="text-center mb-6">
                    <span className="text-4xl font-bold text-primary">
                      Rs. {pkg.price.toLocaleString()}
                    </span>
                    <p className="text-gray-600 mt-1">per animal</p>
                  </div>
                  <ul className="space-y-3 mb-6">
                    {pkg.features.map((feature, i) => (
                      <li key={i} className="flex items-start">
                        <span className="text-primary mr-2">✓</span>
                        <span className="text-gray-700">{feature}</span>
                      </li>
                    ))}
                  </ul>
                  <Link
                    href="/contact"
                    className="block w-full bg-primary hover:bg-primary-dark text-white text-center py-3 rounded-lg font-semibold transition-colors"
                  >
                    Get Started
                  </Link>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="bg-gray-50 rounded-lg p-8 md:p-12">
          <h2 className="text-3xl font-bold text-gray-800 mb-6 text-center">
            Our Palai Process
          </h2>
          <div className="grid md:grid-cols-4 gap-6">
            <div className="text-center">
              <div className="bg-primary text-white w-12 h-12 rounded-full flex items-center justify-center text-xl font-bold mx-auto mb-4">
                1
              </div>
              <h4 className="font-bold mb-2">Intake Assessment</h4>
              <p className="text-gray-600 text-sm">
                We examine your animal&apos;s health and create a customized care plan.
              </p>
            </div>

            <div className="text-center">
              <div className="bg-primary text-white w-12 h-12 rounded-full flex items-center justify-center text-xl font-bold mx-auto mb-4">
                2
              </div>
              <h4 className="font-bold mb-2">Nutrition Plan</h4>
              <p className="text-gray-600 text-sm">
                Special diet designed for optimal growth and health.
              </p>
            </div>

            <div className="text-center">
              <div className="bg-primary text-white w-12 h-12 rounded-full flex items-center justify-center text-xl font-bold mx-auto mb-4">
                3
              </div>
              <h4 className="font-bold mb-2">Regular Care</h4>
              <p className="text-gray-600 text-sm">
                Daily monitoring, health checks, and professional care.
              </p>
            </div>

            <div className="text-center">
              <div className="bg-primary text-white w-12 h-12 rounded-full flex items-center justify-center text-xl font-bold mx-auto mb-4">
                4
              </div>
              <h4 className="font-bold mb-2">Return & Results</h4>
              <p className="text-gray-600 text-sm">
                Your animal returns healthy, strong, and ready.
              </p>
            </div>
          </div>
        </div>

        <div className="mt-12 text-center">
          <h3 className="text-2xl font-bold text-gray-800 mb-4">
            Ready to Get Started?
          </h3>
          <p className="text-gray-600 mb-6">
            Contact us today to discuss your requirements and choose the best package for your livestock.
          </p>
          <Link
            href="/contact"
            className="inline-block bg-primary hover:bg-primary-dark text-white px-8 py-3 rounded-lg font-semibold transition-colors"
          >
            Contact Us Now
          </Link>
        </div>
      </div>
    </div>
  );
}