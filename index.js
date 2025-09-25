import { useState } from 'react'
import { motion } from 'framer-motion'
import { Phone } from 'lucide-react'

export default function Home() {
  const [images] = useState([
    '/gallery1.jpg',
    '/gallery2.jpg',
    '/gallery3.jpg'
  ])

  return (
    <div className="font-sans bg-gray-50 text-gray-900">
      <header className="bg-yellow-700 text-white p-6 shadow-md">
        <div className="max-w-6xl mx-auto flex justify-between items-center">
          <h1 className="text-2xl font-bold">G&M Groundworks</h1>
          <nav className="space-x-6">
            <a href="#gallery" className="hover:underline">Gallery</a>
            <a href="#about" className="hover:underline">About Us</a>
            <a href="#contact" className="hover:underline">Contact</a>
          </nav>
        </div>
      </header>

      <section className="bg-gray-900 text-white py-20 text-center">
        <motion.h2
          className="text-4xl md:text-5xl font-bold"
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
        >
          Demolition • Excavation • Dirt Work
        </motion.h2>
        <p className="mt-4 text-lg">Reliable service from the ground up.</p>
      </section>

      <section id="gallery" className="max-w-6xl mx-auto py-16 px-6">
        <h3 className="text-3xl font-bold mb-8 text-center">Our Work</h3>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {images.map((src, i) => (
            <motion.img
              key={i}
              src={src}
              alt="Project"
              className="w-full h-64 object-cover rounded-2xl shadow-md"
              whileHover={{ scale: 1.05 }}
            />
          ))}
        </div>
        <p className="text-center mt-4 text-sm text-gray-500">
          (Auto-upload gallery: just drop new images into the public folder)
        </p>
      </section>

      <section id="about" className="bg-white py-16 px-6 shadow-inner">
        <div className="max-w-4xl mx-auto text-center">
          <h3 className="text-3xl font-bold mb-6">About Us</h3>
          <p className="text-lg mb-6">
            G&M Groundworks was founded by <strong>Gavin Voris</strong> and <strong>Mason Millhorn</strong>, two lifelong friends dedicated to providing top-notch demolition, excavation, and general dirt work services. We pride ourselves on quality, efficiency, and building lasting relationships with our clients.
          </p>
        </div>
      </section>

      <section id="contact" className="bg-yellow-700 text-white py-16 px-6 text-center">
        <h3 className="text-3xl font-bold mb-6">Get in Touch</h3>
        <p className="mb-6">Have a project? We’d love to hear from you.</p>
        <a
          href="tel:9767620123"
          className="inline-flex items-center bg-white text-yellow-700 px-6 py-3 rounded-2xl shadow-lg hover:bg-gray-100 transition"
        >
          <Phone className="mr-2" /> Call or Text Us
        </a>
      </section>

      <footer className="bg-gray-900 text-gray-400 py-6 text-center">
        <p>© {new Date().getFullYear()} G&M Groundworks. All rights reserved.</p>
      </footer>
    </div>
  )
}