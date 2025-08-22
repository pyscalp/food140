// src/pages/Home.jsx
import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowRight, Star, Utensils, Users } from 'lucide-react';
import Button from '../components/Button';
import Card from '../components/Card';

const testimonials = [
  {
    name: 'Budi Santoso',
    quote: 'Seblaknya juara! Pedasnya pas, toppingnya melimpah. Bumbu kencurnya berasa banget, otentik!',
    avatar: 'B',
  },
  {
    name: 'Citra Lestari',
    quote: 'Tempat favorit baru buat nongkrong sambil makan seblak. Pelayanannya ramah dan cepat. Highly recommended!',
    avatar: 'C',
  },
];

const services = [
    { icon: Utensils, title: "Menu Beragam", description: "Dari seblak original hingga seafood, semua ada." },
    { icon: Star, title: "Kualitas Premium", description: "Bahan baku segar dan bumbu racikan terbaik." },
    { icon: Users, title: "Pelayanan Ramah", description: "Kami siap melayani Anda dengan senyuman." },
]

function Home() {
  const headline = "Pedasnya Nampol, Rasanya Juara.";
  const animatedHeadline = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.05,
      },
    },
  };
  const letter = {
    hidden: { opacity: 0, y: 50 },
    visible: { opacity: 1, y: 0 },
  };

  return (
    <div className="space-y-24 md:space-y-32 pb-24">
      {/* Hero Section */}
      <section className="relative h-[80vh] min-h-[500px] flex items-center justify-center text-center text-white overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-red-500 via-orange-400 to-amber-300 opacity-90"></div>
        <div className="absolute inset-0 bg-cover bg-center" style={{backgroundImage: 'url(/images/hero-bg-pattern.svg)', opacity: 0.1}}></div>
        <div className="relative z-10 p-4">
          <motion.h1
            className="text-4xl md:text-6xl lg:text-7xl font-extrabold tracking-tight mb-4 drop-shadow-lg"
            variants={animatedHeadline}
            initial="hidden"
            animate="visible"
          >
            {headline.split("").map((char, index) => (
              <motion.span key={char + "-" + index} variants={letter}>
                {char}
              </motion.span>
            ))}
          </motion.h1>
          <motion.p 
            className="max-w-2xl mx-auto text-lg md:text-xl mb-8 drop-shadow-md"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 1, duration: 0.8 }}
          >
            Selamat datang di Warung Seblak Vera, surga bagi para pecinta seblak otentik dengan topping melimpah dan level pedas yang bisa disesuaikan.
          </motion.p>
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 1.2, duration: 0.8 }}
          >
            <Button as={Link} to="/menu" variant="secondary" className="text-white border-white hover:bg-white hover:text-brand-primary">
              Lihat Menu Kami <ArrowRight className="ml-2 w-5 h-5" />
            </Button>
          </motion.div>
        </div>
      </section>

      {/* Services Preview Section */}
      <section className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-brand-text">Kenapa Harus Seblak Vera?</h2>
          <p className="mt-4 text-lg text-brand-text-light max-w-2xl mx-auto">Kami tidak hanya menyajikan makanan, tapi juga pengalaman rasa yang tak terlupakan.</p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {services.map((service, index) => (
            <Card key={index} className="text-center p-8">
              <div className="inline-block p-4 bg-brand-primary/10 rounded-full mb-4">
                <service.icon className="w-10 h-10 text-brand-primary" />
              </div>
              <h3 className="text-xl font-bold mb-2">{service.title}</h3>
              <p className="text-brand-text-light">{service.description}</p>
            </Card>
          ))}
        </div>
      </section>

      {/* Testimonials Section */}
      <section className="bg-white py-20">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-brand-text">Kata Pelanggan Kami</h2>
            <p className="mt-4 text-lg text-brand-text-light">Lihat apa yang mereka katakan tentang kami.</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-4xl mx-auto">
            {testimonials.map((testimonial, index) => (
              <Card key={index} className="p-8 flex flex-col items-center text-center">
                <div className="w-16 h-16 rounded-full bg-brand-secondary text-white flex items-center justify-center text-2xl font-bold mb-4">
                  {testimonial.avatar}
                </div>
                <div className="flex mb-4">
                    {[...Array(5)].map((_, i) => <Star key={i} className="w-5 h-5 text-amber-400 fill-current" />)}
                </div>
                <blockquote className="text-brand-text-light italic mb-4">"{testimonial.quote}"</blockquote>
                <p className="font-bold text-brand-text">{testimonial.name}</p>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="container mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <div className="bg-gradient-to-r from-brand-primary to-brand-secondary rounded-xl p-12 text-white">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">Siap Merasakan Pedasnya?</h2>
          <p className="text-lg mb-8 max-w-2xl mx-auto">Jangan tunda lagi, kunjungi kami atau pesan sekarang untuk menikmati semangkuk kebahagiaan pedas dari Seblak Vera!</p>
          <Button as={Link} to="/kontak" variant="secondary" className="text-white border-white hover:bg-white hover:text-brand-primary">
            Pesan Sekarang
          </Button>
        </div>
      </section>
    </div>
  );
}

export default Home;