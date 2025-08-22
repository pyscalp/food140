// src/pages/Services.jsx
import React from 'react';
import { motion } from 'framer-motion';
import { Utensils, Star, Package } from 'lucide-react';
import Card from '../components/Card';

const menuItems = {
  seblak: [
    { name: 'Seblak Original', description: 'Kerupuk, makaroni, sayuran, telur. Klasik dan nikmat.', price: '15.000' },
    { name: 'Seblak Ceker', description: 'Seblak original dengan tambahan ceker ayam empuk.', price: '18.000' },
    { name: 'Seblak Tulang', description: 'Dilengkapi dengan tulang rangu sapi yang gurih.', price: '20.000' },
    { name: 'Seblak Seafood', description: 'Isian udang, cumi, dan bakso ikan yang segar.', price: '22.000' },
    { name: 'Seblak Komplit', description: 'Semua ada! Ceker, tulang, sosis, dan bakso.', price: '25.000' },
    { name: 'Seblak Mie', description: 'Seblak original dengan tambahan mie instan favoritmu.', price: '17.000' },
  ],
  toppings: [
    { name: 'Sosis Sapi', price: '3.000' },
    { name: 'Bakso Sapi', price: '3.000' },
    { name: 'Kwetiau', price: '3.000' },
    { name: 'Jamur Enoki', price: '4.000' },
    { name: 'Keju Mozzarella', price: '5.000' },
  ],
  minuman: [
    { name: 'Es Teh Manis', price: '5.000' },
    { name: 'Es Jeruk', price: '7.000' },
    { name: 'Air Mineral', price: '4.000' },
  ]
};

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.1,
    },
  },
};

const itemVariants = {
  hidden: { y: 20, opacity: 0 },
  visible: { y: 0, opacity: 1 },
};

function MenuSection({ title, items }) {
  return (
    <div className="mb-16">
      <h2 className="text-3xl font-bold text-brand-text mb-8 text-center">{title}</h2>
      <motion.div 
        className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
        variants={containerVariants}
        initial="hidden"
        animate="visible"
      >
        {items.map((item, index) => (
          <motion.div key={index} variants={itemVariants}>
            <Card className="h-full flex flex-col">
              <div className="p-6 flex-grow">
                <h3 className="text-xl font-bold text-brand-text">{item.name}</h3>
                {item.description && <p className="text-brand-text-light mt-2">{item.description}</p>}
              </div>
              <div className="bg-slate-50 p-6 border-t border-slate-200">
                <p className="text-lg font-bold text-brand-primary">Rp {item.price}</p>
              </div>
            </Card>
          </motion.div>
        ))}
      </motion.div>
    </div>
  );
}

function Services() {
  return (
    <div className="py-16 md:py-24 bg-white">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-16">
          <motion.h1 
            className="text-4xl md:text-5xl font-extrabold text-brand-text mb-4"
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
          >
            Menu & Harga
          </motion.h1>
          <motion.p 
            className="text-lg text-brand-text-light max-w-3xl mx-auto"
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.2 }}
          >
            Pilih menu favoritmu, tentukan level pedas, dan nikmati sensasinya!
          </motion.p>
        </div>

        <MenuSection title="Varian Seblak" items={menuItems.seblak} />
        <MenuSection title="Topping Tambahan" items={menuItems.toppings} />
        <MenuSection title="Minuman Segar" items={menuItems.minuman} />
      </div>
    </div>
  );
}

export default Services;