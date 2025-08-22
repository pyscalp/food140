import React from 'react';
import { useForm } from 'react-hook-form';
import { motion } from 'framer-motion';
import { Phone, Mail, MapPin, Clock, Send } from 'lucide-react';
import FormInput from '../components/FormInput';
import Button from '../components/Button';

function Contact() {
  const { register, handleSubmit, formState: { errors } } = useForm();

  const onSubmit = (data) => {
    // In a real app, you would send this data to a server
    // For this example, we'll just log it.
    if (typeof window !== 'undefined') {
      alert(`Terima kasih, ${data.name}! Pesan Anda telah kami terima.`);
      console.log(data);
    }
  };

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
            Hubungi Kami
          </motion.h1>
          <motion.p 
            className="text-lg text-brand-text-light max-w-3xl mx-auto"
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.2 }}
          >
            Punya pertanyaan, kritik, atau saran? Jangan ragu untuk menghubungi kami.
          </motion.p>
        </div>

        <div className="grid lg:grid-cols-5 gap-12">
          {/* Contact Form */}
          <motion.div 
            className="lg:col-span-3"
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
          >
            <div className="bg-brand-background p-8 rounded-lg shadow-md">
              <h2 className="text-2xl font-bold text-brand-text mb-6">Kirim Pesan</h2>
              <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
                <FormInput
                  id="name"
                  label="Nama Lengkap"
                  type="text"
                  placeholder="John Doe"
                  register={register('name', { required: 'Nama tidak boleh kosong' })}
                  error={errors.name}
                />
                <FormInput
                  id="email"
                  label="Alamat Email"
                  type="email"
                  placeholder="anda@email.com"
                  register={register('email', { 
                    required: 'Email tidak boleh kosong',
                    pattern: {
                      value: /^\S+@\S+$/i,
                      message: 'Format email tidak valid'
                    }
                  })}
                  error={errors.email}
                />
                <FormInput
                  id="message"
                  label="Pesan Anda"
                  type="textarea"
                  placeholder="Tuliskan pesan Anda di sini..."
                  register={register('message', { required: 'Pesan tidak boleh kosong' })}
                  error={errors.message}
                />
                <Button type="submit" variant="primary" className="w-full">
                  Kirim Pesan <Send className="ml-2 w-5 h-5" />
                </Button>
              </form>
            </div>
          </motion.div>

          {/* Contact Info */}
          <motion.div 
            className="lg:col-span-2"
            initial={{ opacity: 0, x: 50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
          >
            <div className="space-y-8">
              <h2 className="text-2xl font-bold text-brand-text">Informasi Kontak</h2>
              <div className="space-y-4">
                <InfoItem icon={MapPin} title="Alamat" content="Jl. Kenangan No. 123, Bandung, Jawa Barat" />
                <InfoItem icon={Phone} title="Telepon" content="+62 812-3456-7890" href="tel:+6281234567890" />
                <InfoItem icon={Mail} title="Email" content="info@seblakvera.com" href="mailto:info@seblakvera.com" />
                <InfoItem icon={Clock} title="Jam Buka" content="Setiap Hari: 11:00 - 22:00 WIB" />
              </div>
              <div className="mt-8">
                <img src="/images/map-placeholder.svg" alt="Peta lokasi Warung Seblak Vera" className="rounded-lg shadow-md w-full h-auto" loading="lazy" />
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </div>
  );
}

/**
 * @param {object} props
 * @param {React.ElementType} props.icon
 * @param {string} props.title
 * @param {string} props.content
 * @param {string} [props.href]
 */
function InfoItem({ icon: Icon, title, content, href }) {
  const contentElement = href ? (
    <a href={href} className="hover:text-brand-primary transition-colors">{content}</a>
  ) : (
    <span>{content}</span>
  );

  return (
    <div className="flex items-start gap-4">
      <div className="flex-shrink-0 w-12 h-12 bg-brand-primary/10 rounded-full flex items-center justify-center">
        <Icon className="w-6 h-6 text-brand-primary" />
      </div>
      <div>
        <h3 className="text-lg font-bold text-brand-text">{title}</h3>
        <p className="text-brand-text-light">{contentElement}</p>
      </div>
    </div>
  );
}

export default Contact;