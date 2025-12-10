import { useState } from 'react';

const portfolioItems = [
  {
    id: 1,
    title: 'Network Security Audit',
    category: 'Cybersecurity',
    image: 'https://images.pexels.com/photos/60504/security-protection-anti-virus-software-60504.jpeg',
    description: 'Comprehensive security assessment and vulnerability analysis'
  },
  {
    id: 2,
    title: 'Urban Landscape',
    category: 'Photography',
    image: 'https://images.pexels.com/photos/466685/pexels-photo-466685.jpeg',
    description: 'City skyline captured during golden hour'
  },
  {
    id: 3,
    title: 'Penetration Testing Framework',
    category: 'Cybersecurity',
    image: 'https://images.pexels.com/photos/1181675/pexels-photo-1181675.jpeg',
    description: 'Custom automated testing tool for web applications'
  },
  {
    id: 4,
    title: 'Portrait Series',
    category: 'Photography',
    image: 'https://images.pexels.com/photos/1520760/pexels-photo-1520760.jpeg',
    description: 'Professional portrait photography with natural lighting'
  },
  {
    id: 5,
    title: 'Cloud Security Architecture',
    category: 'Cybersecurity',
    image: 'https://images.pexels.com/photos/1181354/pexels-photo-1181354.jpeg',
    description: 'Secure cloud infrastructure design and implementation'
  },
  {
    id: 6,
    title: 'Nature Photography',
    category: 'Photography',
    image: 'https://images.pexels.com/photos/326055/pexels-photo-326055.jpeg',
    description: 'Capturing the beauty of natural landscapes'
  },
  {
    id: 7,
    title: 'Incident Response Plan',
    category: 'Cybersecurity',
    image: 'https://images.pexels.com/photos/5380642/pexels-photo-5380642.jpeg',
    description: 'Strategic approach to handling security breaches'
  },
  {
    id: 8,
    title: 'Architectural Details',
    category: 'Photography',
    image: 'https://images.pexels.com/photos/323780/pexels-photo-323780.jpeg',
    description: 'Modern architecture and geometric compositions'
  },
  {
    id: 9,
    title: 'Cryptography Implementation',
    category: 'Cybersecurity',
    image: 'https://images.pexels.com/photos/8728380/pexels-photo-8728380.jpeg',
    description: 'Secure encryption systems for data protection'
  },
];

export function Portfolio() {
  const [selectedCategory, setSelectedCategory] = useState<string>('All');

  const categories = ['All', 'Cybersecurity', 'Photography'];

  const filteredItems = selectedCategory === 'All'
    ? portfolioItems
    : portfolioItems.filter(item => item.category === selectedCategory);

  return (
    <div className="min-h-screen bg-gray-950 pt-24 pb-16 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-12">
          <h1 className="text-5xl font-bold text-white mb-6">Portfolio</h1>
          <p className="text-xl text-gray-400 mb-8">A showcase of my work in cybersecurity and photography</p>
          <div className="w-24 h-1 bg-blue-600 mx-auto"></div>
        </div>

        <div className="flex justify-center space-x-4 mb-12">
          {categories.map((category) => (
            <button
              key={category}
              onClick={() => setSelectedCategory(category)}
              className={`px-6 py-2 rounded-lg font-medium transition-all ${
                selectedCategory === category
                  ? 'bg-blue-600 text-white'
                  : 'bg-gray-900 text-gray-400 hover:bg-gray-800 border border-gray-800'
              }`}
            >
              {category}
            </button>
          ))}
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredItems.map((item) => (
            <div
              key={item.id}
              className="group relative bg-gray-900 rounded-xl overflow-hidden border border-gray-800 hover:border-blue-600 transition-all duration-300"
            >
              <div className="aspect-[4/3] overflow-hidden">
                <img
                  src={item.image}
                  alt={item.title}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                />
              </div>
              <div className="absolute inset-0 bg-gradient-to-t from-gray-900 via-gray-900/60 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col justify-end p-6">
                <span className="text-blue-400 text-sm font-medium mb-2">{item.category}</span>
                <h3 className="text-xl font-bold text-white mb-2">{item.title}</h3>
                <p className="text-gray-300 text-sm">{item.description}</p>
              </div>
              <div className="p-4 bg-gray-900/95">
                <span className="text-blue-400 text-sm font-medium">{item.category}</span>
                <h3 className="text-lg font-bold text-white mt-1">{item.title}</h3>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
