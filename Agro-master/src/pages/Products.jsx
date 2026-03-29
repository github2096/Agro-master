import { Link } from 'react-router-dom'

const Products = () => {
  const products = [
    {
      name: 'Toor Dal',
      description: 'Premium quality toor dal, rich in protein and essential nutrients. Perfect for daily cooking, known for its excellent taste and quick cooking time.',
      image: '🌱',
    },
    {
      name: 'Chana Dal',
      description: 'High-grade chana dal with a nutty flavor and firm texture. Ideal for making delicious dal preparations, snacks, and traditional recipes.',
      image: '🌾',
    },
    {
      name: 'Moong Dal',
      description: 'Light and easy-to-digest moong dal, packed with protein and fiber. A versatile pulse perfect for soups, curries, and healthy meals.',
      image: '🫘',
    },
    {
      name: 'Urad Dal',
      description: 'Premium urad dal with a creamy texture and rich flavor. Essential for making idlis, dosas, and various South Indian delicacies.',
      image: '🥜',
    },
    {
      name: 'Other Pulses',
      description: 'We also process a variety of other pulses including masoor dal, rajma, and more. Contact us to know about our complete product range.',
      image: '🌿',
    },
  ]

  return (
    <div>
      {/* Hero Section */}
      <section className="bg-gradient-to-r from-primary-600 to-primary-800 text-white section-padding">
        <div className="container-custom">
          <h1 className="text-4xl md:text-5xl font-bold text-center mb-4">
            Our Products
          </h1>
          <p className="text-xl text-center text-primary-100 max-w-3xl mx-auto">
            Premium quality dals and pulses, processed with care and hygiene
          </p>
        </div>
      </section>

      {/* Products Grid */}
      <section className="section-padding bg-white">
        <div className="container-custom">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {products.map((product, index) => (
              <div
                key={index}
                className="bg-white border-2 border-gray-200 rounded-lg overflow-hidden hover:border-primary-500 hover:shadow-xl transition-all duration-300"
              >
                <div className="bg-gradient-to-br from-primary-50 to-primary-100 p-8 text-center">
                  <div className="text-6xl mb-4">{product.image}</div>
                </div>
                <div className="p-6">
                  <h3 className="text-2xl font-bold text-gray-900 mb-3">
                    {product.name}
                  </h3>
                  <p className="text-gray-700 leading-relaxed mb-4">
                    {product.description}
                  </p>
                  <div className="flex items-center text-primary-600 font-semibold">
                    <svg className="w-5 h-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                    </svg>
                    <span>Premium Quality</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Product Features Section */}
      <section className="section-padding bg-gray-50">
        <div className="container-custom">
          <h2 className="text-3xl md:text-4xl font-bold text-center text-gray-900 mb-12">
            Why Our Products Stand Out
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-5xl mx-auto">
            <div className="bg-white p-6 rounded-lg shadow-md text-center">
              <div className="text-primary-600 mb-4 flex justify-center">
                <svg className="w-12 h-12" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
                </svg>
              </div>
              <h3 className="text-xl font-semibold text-gray-900 mb-3">100% Pure</h3>
              <p className="text-gray-600">
                No additives, no preservatives. Just pure, natural pulses.
              </p>
            </div>
            <div className="bg-white p-6 rounded-lg shadow-md text-center">
              <div className="text-primary-600 mb-4 flex justify-center">
                <svg className="w-12 h-12" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
              </div>
              <h3 className="text-xl font-semibold text-gray-900 mb-3">Fresh Daily</h3>
              <p className="text-gray-600">
                Processed fresh to ensure maximum nutritional value.
              </p>
            </div>
            <div className="bg-white p-6 rounded-lg shadow-md text-center">
              <div className="text-primary-600 mb-4 flex justify-center">
                <svg className="w-12 h-12" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
              </div>
              <h3 className="text-xl font-semibold text-gray-900 mb-3">Quality Assured</h3>
              <p className="text-gray-600">
                Every batch tested and verified for quality and purity.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="section-padding bg-primary-600 text-white">
        <div className="container-custom text-center">
          <h2 className="text-3xl md:text-4xl font-bold mb-6">
            Interested in Our Products?
          </h2>
          <p className="text-xl mb-8 text-primary-100">
            Contact us for pricing, bulk orders, and more information about our product range.
          </p>
          <Link to="/contact" className="btn-secondary inline-block">
            Contact Us
          </Link>
        </div>
      </section>
    </div>
  )
}

export default Products

