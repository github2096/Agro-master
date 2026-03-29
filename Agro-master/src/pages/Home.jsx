import { Link } from 'react-router-dom'

const Home = () => {
  const highlights = [
    {
      icon: (
        <svg className="w-12 h-12" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
        </svg>
      ),
      title: 'Clean & Hygienic Processing',
      description: 'State-of-the-art facilities ensuring the highest standards of cleanliness and hygiene in every batch.',
    },
    {
      icon: (
        <svg className="w-12 h-12" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 3v1m0 16v1m9-9h-1M4 12H3m15.364 6.364l-.707-.707M6.343 6.343l-.707-.707m12.728 0l-.707.707M6.343 17.657l-.707.707M16 12a4 4 0 11-8 0 4 4 0 018 0z" />
        </svg>
      ),
      title: 'Natural & Safe Process',
      description: 'Using traditional methods combined with modern technology to preserve natural goodness.',
    },
    {
      icon: (
        <svg className="w-12 h-12" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
        </svg>
      ),
      title: 'Consistent Quality',
      description: 'Rigorous quality control measures ensure every product meets our high standards consistently.',
    },
    {
      icon: (
        <svg className="w-12 h-12" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
        </svg>
      ),
      title: 'Wholesome & Nutritious',
      description: 'Preserving the natural nutritional value of pulses for your family\'s health and well-being.',
    },
  ]

  return (
    <div>
      {/* Hero Section */}
      <section className="bg-gradient-to-r from-primary-600 to-primary-800 text-white">
        <div className="container-custom section-padding">
          <div className="text-center max-w-4xl mx-auto">
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold mb-6 animate-fade-in">
              Quality You Can Trust
            </h1>
            <p className="text-xl md:text-2xl mb-8 text-primary-100">
              Krushirantna Agro Processing
            </p>
            <p className="text-lg md:text-xl mb-10 text-primary-50">
              Your trusted partner for premium quality dal and pulse processing. 
              We bring you the finest, hygienically processed pulses that nourish your family.
            </p>
            <Link to="/contact" className="btn-primary inline-block text-lg">
              Contact Us
            </Link>
          </div>
        </div>
      </section>

      {/* Introduction Section */}
      <section className="section-padding bg-white">
        <div className="container-custom">
          <div className="max-w-3xl mx-auto text-center">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-6">
              Welcome to Krushirantna Agro Processing
            </h2>
            <p className="text-lg text-gray-700 leading-relaxed mb-4">
              At Krushirantna Agro Processing, we specialize in the art of pulse processing, 
              transforming raw pulses into premium quality dals that grace your dining table. 
              With years of expertise in the dal mill industry, we understand the importance 
              of quality, hygiene, and consistency.
            </p>
            <p className="text-lg text-gray-700 leading-relaxed">
              Our state-of-the-art processing facility ensures that every grain is handled 
              with care, maintaining the natural nutritional value while delivering products 
              that meet the highest standards of purity and quality.
            </p>
          </div>
        </div>
      </section>

      {/* Highlights Section */}
      <section className="section-padding bg-gray-50">
        <div className="container-custom">
          <h2 className="text-3xl md:text-4xl font-bold text-center text-gray-900 mb-12">
            Why Choose Us
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {highlights.map((highlight, index) => (
              <div
                key={index}
                className="bg-white p-6 rounded-lg shadow-md hover:shadow-xl transition-shadow duration-300 text-center"
              >
                <div className="text-primary-600 mb-4 flex justify-center">
                  {highlight.icon}
                </div>
                <h3 className="text-xl font-semibold text-gray-900 mb-3">
                  {highlight.title}
                </h3>
                <p className="text-gray-600">
                  {highlight.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Call to Action Section */}
      <section className="section-padding bg-primary-600 text-white">
        <div className="container-custom text-center">
          <h2 className="text-3xl md:text-4xl font-bold mb-6">
            Ready to Experience Quality?
          </h2>
          <p className="text-xl mb-8 text-primary-100">
            Get in touch with us today to learn more about our products and services.
          </p>
          <Link to="/contact" className="btn-secondary inline-block">
            Contact Us Now
          </Link>
        </div>
      </section>
    </div>
  )
}

export default Home

