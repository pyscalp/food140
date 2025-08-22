// src/pages/About.jsx
import React from 'react';
import { motion } from 'framer-motion';
import { Users, Heart, Star, Check } from 'lucide-react';
import Card from '../components/Card';

const values = [
  { icon: Star, title: 'Kualitas Terbaik', description: 'Kami hanya menggunakan bahan-bahan segar dan bumbu pilihan untuk menghasilkan rasa seblak yang konsisten dan berkualitas tinggi.' },
  { icon: Heart, title: 'Rasa Otentik', description: 'Resep kami adalah warisan keluarga yang dijaga keasliannya, menghadirkan cita rasa seblak Bandung yang sebenarnya.' },
  { icon: Check, title: 'Kebersihan Terjamin', description: 'Proses memasak dan penyajian kami selalu mengutamakan kebersihan dan standar higienis yang ketat.' },
];

function About() {
  return (
    <div className="py-16 md:py-24">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-16">
          <motion.h1 
            className="text-4xl md:text-5xl font-extrabold text-brand-text mb-4"
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
          >
            Tentang Warung Seblak Vera
          </motion.h1>
          <motion.p 
            className="text-lg text-brand-text-light max-w-3xl mx-auto"
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.2 }}
          >
            Lebih dari sekadar warung, kami adalah rumah bagi para pecinta pedas.
          </motion.p>
        </div>

        {/* Our Story Section */}
        <div className="grid md:grid-cols-2 gap-12 items-center mb-24">
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            <img src="/images/about-story.svg" alt="Ilustrasi Warung Seblak" className="rounded-lg shadow-xl w-full h-auto" loading="lazy" />
          </motion.div>
          <div>
            <h2 className="text-3xl font-bold text-brand-text mb-4">Cerita Kami</h2>
            <p className="text-brand-text-light mb-4">
              Warung Seblak Vera berawal dari kecintaan Vera, sang pendiri, terhadap masakan khas Sunda. Dengan resep rahasia yang diwariskan turun-temurun, Vera memulai usaha kecil di garasi rumahnya.
            </p>
            <p className="text-brand-text-light">
              Berkat rasa yang otentik dan pedas yang "nampol", warung sederhana ini berkembang pesat. Kini, kami hadir untuk menyajikan kebahagiaan dalam setiap mangkuk seblak bagi lebih banyak orang.
            </p>
          </div>
        </div>

        {/* Our Team Section */}
        <div className="text-center mb-24">
          <h2 className="text-3xl font-bold text-brand-text mb-4">Tim Kami</h2>
          <p className="text-lg text-brand-text-light max-w-2xl mx-auto mb-8">
            Di balik setiap mangkuk seblak yang lezat, ada tim yang berdedikasi.
          </p>
          <div className="flex flex-col md:flex-row justify-center items-center gap-8">
            <Card className="p-6 text-center max-w-xs">
              <img src="/images/team-vera.svg" alt="Vera, Founder" className="w-32 h-32 rounded-full mx-auto mb-4 border-4 border-brand-primary" loading="lazy" />
              <h3 className="text-xl font-bold">Vera</h3>
              <p className="text-brand-primary font-semibold">Owner & Head Chef</p>
              <p className="text-brand-text-light mt-2 text-sm">"Saya percaya makanan enak bisa menyatukan semua orang."</p>
            </Card>
            <Card className="p-6 text-center max-w-xs">
              <img src="/images/team-adi.svg" alt="Adi, Operations" className="w-32 h-32 rounded-full mx-auto mb-4 border-4 border-brand-secondary" loading="lazy" />
              <h3 className="text-xl font-bold">Adi</h3>
              <p className="text-brand-secondary font-semibold">Operations Manager</p>
              <p className="text-brand-text-light mt-2 text-sm">"Memastikan pengalaman terbaik untuk setiap pelanggan."</p>
            </Card>
          </div>
        </div>

        {/* Our Values Section */}
        <div>
          <h2 className="text-3xl font-bold text-brand-text text-center mb-12">Nilai-Nilai Kami</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {values.map((value, index) => (
              <Card key={index} className="p-8 text-center">
                <div className="inline-block p-4 bg-brand-primary/10 rounded-full mb-4">
                  <value.icon className="w-10 h-10 text-brand-primary" />
                </div>
                <h3 className="text-xl font-bold mb-2">{value.title}</h3>
                <p className="text-brand-text-light">{value.description}</p>
              </Card>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

export default About;