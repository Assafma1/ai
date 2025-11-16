import { motion } from 'framer-motion';

export default function ProductCard({ product, onClick, index }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 50 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: index * 0.1 }}
      whileHover={{ y: -10 }}
      className="glass-effect rounded-xl p-6 cursor-pointer group"
      onClick={() => onClick(product)}
    >
      <div className="relative mb-4 h-48 flex items-center justify-center overflow-hidden rounded-lg bg-gradient-to-br from-space-light to-space-dark">
        <motion.div
          className="w-32 h-32 rounded-full"
          style={{
            background: `radial-gradient(circle, ${product.color} 0%, transparent 70%)`,
          }}
          animate={{
            scale: [1, 1.2, 1],
            rotate: [0, 180, 360],
          }}
          transition={{
            duration: 4,
            repeat: Infinity,
            ease: "linear",
          }}
        />
        <div
          className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-300"
          style={{
            background: `radial-gradient(circle at center, ${product.color}40 0%, transparent 70%)`,
          }}
        />
      </div>

      <h3 className="text-xl font-bold text-white mb-2 group-hover:text-glow transition-all">
        {product.name}
      </h3>
      
      <p className="text-gray-400 text-sm mb-4 line-clamp-2">
        {product.description}
      </p>

      <div className="flex items-center justify-between">
        <span className="text-2xl font-bold text-neon-blue">
          ${product.price}
        </span>
        <motion.button
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          className="px-4 py-2 bg-gradient-to-r from-neon-blue to-neon-purple rounded-lg text-white font-semibold hover:shadow-lg hover:shadow-neon-purple/50 transition-all"
        >
          View
        </motion.button>
      </div>

      <div className="mt-4 flex flex-wrap gap-2">
        {product.tags?.map((tag, i) => (
          <span
            key={i}
            className="px-2 py-1 text-xs rounded-full bg-neon-blue/20 text-neon-blue-light border border-neon-blue/30"
          >
            {tag}
          </span>
        ))}
      </div>
    </motion.div>
  );
}
