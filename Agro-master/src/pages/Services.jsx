const Services = () => {
  const services = [
    {
      title: 'Raw Pulse Selection',
      description: 'We carefully source the finest quality raw pulses from trusted farmers and suppliers. Our selection process ensures only the best grains make it to our processing facility.',
      icon: (
        <svg className="w-12 h-12" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2" />
        </svg>
      ),
    },
    {
      title: 'Multi-stage Cleaning & Grading',
      description: 'Our advanced cleaning process removes impurities, dust, and foreign particles through multiple stages. Each batch is graded to ensure uniform quality and size.',
      icon: (
        <svg className="w-12 h-12" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 11H5m14 0a2 2 0 012 2v6a2 2 0 01-2 2H5a2 2 0 01-2-2v-6a2 2 0 012-2m14 0V9a2 2 0 00-2-2M5 11V9a2 2 0 012-2m0 0V5a2 2 0 012-2h6a2 2 0 012 2v2M7 7h10" />
        </svg>
      ),
    },
    {
      title: 'Hygienic Dal Processing',
      description: 'State-of-the-art processing equipment ensures hygienic handling of pulses. Our facility maintains strict cleanliness standards throughout the entire processing cycle.',
      icon: (
        <svg className="w-12 h-12" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
        </svg>
      ),
    },
    {
      title: 'Quality Checking & Packaging',
      description: 'Every batch undergoes rigorous quality testing before packaging. We use food-grade packaging materials to preserve freshness and ensure product integrity.',
      icon: (
        <svg className="w-12 h-12" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
        </svg>
      ),
    },
    {
      title: 'Bulk Supply for Homes, Hotels & Food Businesses',
      description: 'We cater to diverse needs - from individual households to large-scale commercial operations. Our flexible packaging and bulk supply options meet every requirement.',
      icon: (
        <svg className="w-12 h-12" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M20 7l-8-4-8 4m16 0l-8 4m8-4v10l-8 4m0-10L4 7m8 4v10M4 7v10l8 4" />
        </svg>
      ),
    },
  ]

  return (
    <div>
      {/* Hero Section */}
      <section className="bg-gradient-to-r from-primary-600 to-primary-800 text-white section-padding">
        <div className="container-custom">
          <h1 className="text-4xl md:text-5xl font-bold text-center mb-4">
            Our Services
          </h1>
          <p className="text-xl text-center text-primary-100 max-w-3xl mx-auto">
            Comprehensive pulse processing solutions from selection to packaging
          </p>
        </div>
      </section>

      {/* Services Grid */}
      <section className="section-padding bg-white">
        <div className="container-custom">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {services.map((service, index) => (
              <div
                key={index}
                className="bg-white border-2 border-gray-200 rounded-lg p-6 hover:border-primary-500 hover:shadow-xl transition-all duration-300"
              >
                <div className="text-primary-600 mb-4">
                  {service.icon}
                </div>
                <h3 className="text-2xl font-bold text-gray-900 mb-4">
                  {service.title}
                </h3>
                <p className="text-gray-700 leading-relaxed">
                  {service.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Process Flow Section */}
      <section className="section-padding bg-gray-50">
        <div className="container-custom">
          <h2 className="text-3xl md:text-4xl font-bold text-center text-gray-900 mb-12">
            Our Process Flow
          </h2>
          <div className="max-w-5xl mx-auto">
            <div className="flex flex-col md:flex-row items-center justify-between space-y-8 md:space-y-0">
              {services.slice(0, 4).map((service, index) => (
                <div key={index} className="flex flex-col items-center flex-1 relative">
                  <div className="bg-primary-600 text-white rounded-full w-14 h-14 flex items-center justify-center font-bold text-lg mb-4 z-10">
                    {index + 1}
                  </div>
                  <h4 className="text-lg font-semibold text-gray-900 text-center mb-2">
                    {service.title}
                  </h4>
                  {index < 3 && (
                    <div className="hidden md:block absolute top-7 left-full w-full">
                      <svg className="w-full h-1 text-primary-300" fill="currentColor" viewBox="0 0 100 2" preserveAspectRatio="none">
                        <line x1="0" y1="1" x2="100" y2="1" stroke="currentColor" strokeWidth="2" />
                      </svg>
                    </div>
                  )}
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="section-padding bg-primary-600 text-white">
        <div className="container-custom text-center">
          <h2 className="text-3xl md:text-4xl font-bold mb-6">
            Need Custom Processing Solutions?
          </h2>
          <p className="text-xl mb-8 text-primary-100">
            Contact us to discuss your specific requirements and get a customized quote.
          </p>
          <a href="/contact" className="btn-secondary inline-block">
            Get in Touch
          </a>
        </div>
      </section>
    </div>
  )
}

export default Services

