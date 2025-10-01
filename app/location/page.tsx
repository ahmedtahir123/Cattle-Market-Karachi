export default function Location() {
  return (
    <div className="py-16">
      <div className="container mx-auto px-4">
        <div className="max-w-5xl mx-auto">
          <div className="text-center mb-12">
            <h1 className="text-4xl md:text-5xl font-bold text-gray-800 mb-6">
              Our Location
            </h1>
            <p className="text-xl text-gray-600">
              Visit our farm to see our quality livestock in person
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-8 mb-12">
            <div className="bg-white rounded-lg shadow-lg p-8">
              <h2 className="text-2xl font-bold text-gray-800 mb-6">Farm Address</h2>
              <div className="space-y-4">
                <div className="flex items-start">
                  <svg className="w-6 h-6 text-primary mr-3 mt-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                  </svg>
                  <div>
                    <p className="font-semibold text-gray-800">Complete Address</p>
                    <p className="text-gray-600">Main Farm Road</p>
                    <p className="text-gray-600">Livestock District</p>
                    <p className="text-gray-600">Punjab, Pakistan</p>
                  </div>
                </div>

                <div className="flex items-start">
                  <svg className="w-6 h-6 text-primary mr-3 mt-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
                  </svg>
                  <div>
                    <p className="font-semibold text-gray-800">Contact Numbers</p>
                    <p className="text-gray-600">+92 300 1234567</p>
                    <p className="text-gray-600">+92 301 7654321</p>
                  </div>
                </div>

                <div className="flex items-start">
                  <svg className="w-6 h-6 text-primary mr-3 mt-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                  </svg>
                  <div>
                    <p className="font-semibold text-gray-800">Visiting Hours</p>
                    <p className="text-gray-600">Monday - Friday: 8:00 AM - 6:00 PM</p>
                    <p className="text-gray-600">Saturday: 9:00 AM - 4:00 PM</p>
                    <p className="text-gray-600">Sunday: Closed</p>
                  </div>
                </div>
              </div>

              <div className="mt-8 p-4 bg-primary-light bg-opacity-10 rounded-lg">
                <p className="text-gray-700">
                  <strong>Note:</strong> We recommend calling ahead to schedule your visit
                  so we can provide you with the best service and attention.
                </p>
              </div>
            </div>

            <div className="bg-white rounded-lg shadow-lg p-8">
              <h2 className="text-2xl font-bold text-gray-800 mb-6">How to Reach Us</h2>
              <div className="space-y-4">
                <div>
                  <h3 className="font-semibold text-gray-800 mb-2">By Car</h3>
                  <p className="text-gray-600">
                    Take the main highway towards Livestock District. Turn right at the Farm
                    Road junction. Our farm is 2km down the road on the left side. Look for
                    the large green sign.
                  </p>
                </div>

                <div>
                  <h3 className="font-semibold text-gray-800 mb-2">By Public Transport</h3>
                  <p className="text-gray-600">
                    Take the local bus to Livestock District. From the main bus stop, you
                    can take a rickshaw or taxi directly to our farm. It is approximately
                    15 minutes from the bus stop.
                  </p>
                </div>

                <div>
                  <h3 className="font-semibold text-gray-800 mb-2">Landmarks</h3>
                  <ul className="text-gray-600 list-disc list-inside space-y-1">
                    <li>Near City Hospital</li>
                    <li>Opposite Green Valley School</li>
                    <li>5 minutes from Main Market</li>
                  </ul>
                </div>
              </div>

              <div className="mt-6">
                <a
                  href="https://maps.google.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="block w-full bg-primary hover:bg-primary-dark text-white text-center py-3 rounded-lg font-semibold transition-colors"
                >
                  Open in Google Maps
                </a>
              </div>
            </div>
          </div>

          <div className="bg-white rounded-lg shadow-lg overflow-hidden">
            <div className="aspect-video w-full">
              <iframe
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3404.8251698204756!2d74.35462631512233!3d31.465418881388506!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x391906d013a7583b%3A0xa4f33403c7d16c78!2sLahore%2C%20Punjab%2C%20Pakistan!5e0!3m2!1sen!2s!4v1234567890123!5m2!1sen!2s"
                width="100%"
                height="100%"
                style={{ border: 0 }}
                allowFullScreen
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                title="Farm Location Map"
              ></iframe>
            </div>
          </div>

          <div className="mt-12 bg-gradient-to-r from-primary to-primary-light text-white rounded-lg p-8 text-center">
            <h2 className="text-3xl font-bold mb-4">Plan Your Visit</h2>
            <p className="text-lg mb-6">
              Come see our farm and livestock. We welcome visitors and look forward to showing
              you our quality animals and facilities.
            </p>
            <a
              href="/contact"
              className="inline-block bg-white text-primary px-8 py-3 rounded-lg font-semibold hover:bg-gray-100 transition-colors"
            >
              Schedule a Visit
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}