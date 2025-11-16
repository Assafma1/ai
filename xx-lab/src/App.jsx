import { useState } from 'react';
import Header from './components/Header';
import Hero from './components/Hero';
import Scene3D from './components/Scene3D';
import ProductCard from './components/ProductCard';
import ProductModal from './components/ProductModal';
import { products } from './data/products';

function App() {
  const [selectedProduct, setSelectedProduct] = useState(null);
  const [cartCount, setCartCount] = useState(0);

  const handleProductClick = (product) => {
    setSelectedProduct(product);
  };

  const closeModal = () => {
    setSelectedProduct(null);
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-space-darker via-space-dark to-space-light">
      <Scene3D products={products} onProductClick={handleProductClick} />
      
      <Header cartCount={cartCount} />
      
      <Hero />

      <section id="products" className="relative py-20 px-4">
        <div className="container mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-5xl font-bold text-white mb-4 text-glow">
              Featured Products
            </h2>
            <p className="text-xl text-gray-400 max-w-2xl mx-auto">
              Discover our collection of cutting-edge technology designed for the future
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {products.map((product, index) => (
              <ProductCard
                key={product.id}
                product={product}
                onClick={handleProductClick}
                index={index}
              />
            ))}
          </div>
        </div>
      </section>

      <section id="technology" className="relative py-20 px-4">
        <div className="container mx-auto">
          <div className="glass-effect rounded-2xl p-12 text-center">
            <h2 className="text-4xl font-bold text-white mb-6 text-glow">
              Powered by Innovation
            </h2>
            <p className="text-xl text-gray-300 max-w-3xl mx-auto mb-8">
              Our products leverage the latest advancements in AI, quantum computing, 
              and neural interfaces to deliver experiences that were once science fiction.
            </p>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mt-12">
              {[
                { title: "AI-Powered", desc: "Machine learning algorithms that adapt to you", color: "#3b82f6" },
                { title: "Quantum Ready", desc: "Next-gen processing for instant results", color: "#8b5cf6" },
                { title: "Neural Interface", desc: "Direct brain-computer interaction", color: "#06b6d4" }
              ].map((tech, i) => (
                <div key={i} className="text-center">
                  <div 
                    className="w-20 h-20 mx-auto mb-4 rounded-full flex items-center justify-center"
                    style={{ 
                      background: `radial-gradient(circle, ${tech.color}40 0%, transparent 70%)`,
                      border: `2px solid ${tech.color}`
                    }}
                  >
                    <div 
                      className="w-10 h-10 rounded-full"
                      style={{ background: tech.color }}
                    />
                  </div>
                  <h3 className="text-xl font-bold text-white mb-2">{tech.title}</h3>
                  <p className="text-gray-400">{tech.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <footer className="relative py-12 px-4 border-t border-neon-blue/20">
        <div className="container mx-auto text-center">
          <div className="flex items-center justify-center space-x-2 mb-4">
            <div className="w-10 h-10 bg-gradient-to-br from-neon-blue to-neon-purple rounded-lg flex items-center justify-center">
              <span className="text-white font-bold text-xl">XX</span>
            </div>
            <h3 className="text-2xl font-bold text-white">XX Lab</h3>
          </div>
          <p className="text-gray-400 mb-6">
            Pioneering the future of technology, one innovation at a time.
          </p>
          <div className="flex justify-center space-x-6 mb-6">
            {['Twitter', 'GitHub', 'LinkedIn', 'Discord'].map((social) => (
              <a
                key={social}
                href="#"
                className="text-gray-400 hover:text-neon-blue transition-colors"
              >
                {social}
              </a>
            ))}
          </div>
          <p className="text-gray-500 text-sm">
            © 2025 XX Lab. All rights reserved.
          </p>
        </div>
      </footer>

      {selectedProduct && (
        <ProductModal product={selectedProduct} onClose={closeModal} />
      )}
    </div>
  );
}

export default App;
