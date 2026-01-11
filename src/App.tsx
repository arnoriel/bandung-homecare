import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import Chatbot from './components/Chatbot';
import { 
  Phone, 
  MapPin, 
  Clock, 
  CheckCircle2, 
  HeartHandshake, 
  Baby, 
  Stethoscope, 
  UserPlus,
  ArrowRight,
  Menu,
  X,
  Instagram
} from 'lucide-react';

// --- Components ---

const Navbar = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <nav className={`fixed w-full z-50 transition-all duration-300 ${isScrolled ? 'bg-white/90 backdrop-blur-md shadow-sm py-4' : 'bg-transparent py-6'}`}>
      <div className="container flex justify-between items-center">
        <div className="flex items-center gap-2">
           {/* Logo Placeholder */}
           <div className="w-10 h-10 bg-primary rounded-full flex items-center justify-center text-white font-serif font-bold text-xl">B</div>
           <span className={`text-2xl font-serif font-bold tracking-tight ${isScrolled ? 'text-primary' : 'text-primary'}`}>
             Bandung Homecare
           </span>
        </div>

        {/* Desktop Menu */}
        <div className="hidden md:flex items-center gap-8 font-medium text-sm tracking-wide text-textMain">
          <a href="#home" className="hover:text-primary transition-colors">Beranda</a>
          <a href="#services" className="hover:text-primary transition-colors">Layanan</a>
          <a href="#about" className="hover:text-primary transition-colors">Tentang</a>
          <a href="#contact" className="px-6 py-2.5 bg-primary text-white rounded-full hover:bg-primary/90 transition-all shadow-lg shadow-primary/20 flex items-center gap-2">
            Reservasi <ArrowRight size={16} />
          </a>
        </div>

        {/* Mobile Menu Toggle */}
        <button className="md:hidden text-textMain" onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}>
          {isMobileMenuOpen ? <X size={28} /> : <Menu size={28} />}
        </button>
      </div>

      {/* Mobile Menu Dropdown */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div 
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="absolute top-full left-0 w-full bg-white shadow-lg md:hidden p-6 flex flex-col gap-4 text-center"
          >
             <a href="#home" onClick={() => setIsMobileMenuOpen(false)}>Beranda</a>
             <a href="#services" onClick={() => setIsMobileMenuOpen(false)}>Layanan</a>
             <a href="#about" onClick={() => setIsMobileMenuOpen(false)}>Tentang</a>
             <a href="#contact" onClick={() => setIsMobileMenuOpen(false)} className="text-primary font-bold">Hubungi Kami</a>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
};

const Hero = () => {
  return (
    <section id="home" className="relative min-h-screen flex items-center pt-20 overflow-hidden">
      {/* Background with Overlay */}
      <div className="absolute inset-0 z-0">
        <img 
          src="https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?ixlib=rb-4.0.3&auto=format&fit=crop&w=2070&q=80" 
          alt="Medical Care" 
          className="w-full h-full object-cover object-center"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-accent/95 via-accent/80 to-transparent"></div>
      </div>

      <div className="container relative z-10 grid md:grid-cols-2 gap-12 items-center">
        <motion.div 
          initial={{ opacity: 0, x: -50 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
        >
          <span className="inline-block px-4 py-1.5 rounded-full bg-secondary/20 text-primary text-sm font-semibold tracking-wider mb-6">
            PREMIUM HEALTHCARE SERVICES
          </span>
          <h1 className="font-serif text-5xl md:text-6xl lg:text-7xl font-bold leading-tight text-textMain mb-6">
            Kenyamanan RS, <br/> 
            <span className="text-primary italic">Di Rumah Anda.</span>
          </h1>
          <p className="text-lg text-textLight leading-relaxed mb-8 max-w-lg">
            Kami menghadirkan layanan medis profesional dan perawatan penuh kasih sayang langsung ke pintu rumah Anda di Bandung. Dari perawatan bayi hingga lansia.
          </p>
          
          <div className="flex flex-col sm:flex-row gap-4">
            <a 
              href="https://wa.me/6282130587778?text=Halo%20ka%2C%20saya%20mau%20bertanya%20mengenai%20layanan" 
              target="_blank" 
              rel="noopener noreferrer"
              className="px-8 py-4 bg-primary text-white rounded-full font-medium hover:bg-primary/90 transition-all shadow-xl shadow-primary/30 text-center flex items-center justify-center gap-2"
            >
              <Phone size={20} /> Konsultasi Gratis
            </a>
            <a href="#services" className="px-8 py-4 bg-white text-textMain border border-gray-200 rounded-full font-medium hover:bg-gray-50 transition-all text-center">
              Lihat Layanan
            </a>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

const ServiceCard = ({ icon: Icon, title, description, items }: { icon: any, title: string, description: string, items: string[] }) => (
  <motion.div 
    whileHover={{ y: -10 }}
    className="bg-white p-8 rounded-2xl shadow-sm hover:shadow-xl transition-all border border-gray-100 group"
  >
    <div className="w-14 h-14 bg-secondary/20 rounded-xl flex items-center justify-center text-primary mb-6 group-hover:bg-primary group-hover:text-white transition-colors">
      <Icon size={28} />
    </div>
    <h3 className="font-serif text-2xl font-bold mb-3 text-textMain">{title}</h3>
    <p className="text-textLight mb-6 text-sm leading-relaxed">{description}</p>
    <ul className="space-y-2">
      {items.map((item, idx) => (
        <li key={idx} className="flex items-start gap-2 text-sm text-textMain">
          <CheckCircle2 size={16} className="text-secondary mt-0.5 shrink-0" />
          <span>{item}</span>
        </li>
      ))}
    </ul>
  </motion.div>
);

const Services = () => {
  const services = [
    {
      icon: HeartHandshake,
      title: "Elderly Care",
      description: "Pendampingan penuh kasih untuk orang tua, memastikan kenyamanan dan keamanan di masa senja.",
      items: ["Pendampingan Lansia Harian", "Perawatan Stroke & Demensia", "Pemulihan Pasca-Operasi", "Monitoring Tanda Vital"]
    },
    {
      icon: Baby,
      title: "Mom & Baby Care",
      description: "Perawatan profesional untuk si kecil dan ibu, mulai dari newborn hingga balita.",
      items: ["Baby Spa & Aquatic", "Perawatan Newborn", "Pijat Bayi", "Pendampingan Anak Berkebutuhan Khusus"]
    },
    {
      icon: Stethoscope,
      title: "Tindakan Medis",
      description: "Layanan medis klinis yang dilakukan steril dan aman oleh tenaga berlisensi.",
      items: ["Infus & Injeksi Vitamin", "Perawatan Luka (Diabetes/Bakar)", "Pemasangan NGT & Kateter", "Fisioterapi & Rehabilitasi"]
    },
    {
      icon: UserPlus,
      title: "Kunjungan Dokter",
      description: "Dokter dan perawat profesional yang siap datang memeriksa kondisi kesehatan Anda.",
      items: ["Kunjungan Dokter Umum", "Kunjungan Perawat/Bidan", "Cek Lab Sederhana", "Konsultasi Kesehatan Keluarga"]
    }
  ];

  return (
    <section id="services" className="py-24 bg-white">
      <div className="container">
        <div className="text-center max-w-2xl mx-auto mb-16">
          <span className="text-secondary font-bold tracking-widest text-xs uppercase mb-2 block">Layanan Kami</span>
          <h2 className="font-serif text-4xl font-bold text-textMain mb-4">Solusi Kesehatan Menyeluruh</h2>
          <p className="text-textLight">Kami menyediakan tenaga medis profesional berlatar belakang pendidikan resmi untuk ketenangan pikiran Anda.</p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {services.map((service, idx) => (
            <ServiceCard key={idx} {...service} />
          ))}
        </div>
      </div>
    </section>
  );
};

const Features = () => {
  return (
    <section className="py-24 bg-accent relative overflow-hidden">
      <div className="container">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          <div className="relative">
             <div className="absolute -top-4 -left-4 w-24 h-24 bg-secondary/30 rounded-full -z-10"></div>
             <img 
              src="https://res.cloudinary.com/dk0z4ums3/image/upload/v1751944522/attached_image/homecare-solusi-perawatan-kesehatan-di-rumah.jpg" 
              alt="Nurse Caring" 
              className="rounded-2xl shadow-2xl w-full object-cover h-[500px]"
             />
             <div className="absolute bottom-8 right-8 bg-white p-6 rounded-xl shadow-lg max-w-xs">
               <p className="font-serif text-xl font-bold text-primary mb-1">24 Jam</p>
               <p className="text-sm text-textLight">Ketersediaan layanan perawat stay di rumah sesuai kebutuhan Anda.</p>
             </div>
          </div>
          
          <div>
            <h2 className="font-serif text-4xl font-bold text-textMain mb-6">Mengapa Memilih Bandung Homecare?</h2>
            <p className="text-textLight mb-8 leading-relaxed">
              Kami mengerti bahwa rumah adalah tempat terbaik untuk penyembuhan. Misi kami adalah menghadirkan standar rumah sakit ke dalam kenyamanan rumah Anda dengan sentuhan personal.
            </p>

            <div className="space-y-6">
              {[
                { title: "Fleksibilitas Tinggi", desc: "Tidak perlu antre di RS. Atur jadwal kunjungan sesuai waktu luang Anda." },
                { title: "Tenaga Profesional", desc: "Seluruh bidan dan perawat kami memiliki STR dan latar belakang pendidikan medis resmi." },
                { title: "Biaya Transparan", desc: "Mulai dari Rp250.000 untuk kunjungan, hingga paket mingguan yang lebih hemat." }
              ].map((item, idx) => (
                <div key={idx} className="flex gap-4">
                  <div className="w-10 h-10 rounded-full bg-white border border-secondary flex items-center justify-center shrink-0 text-primary font-bold shadow-sm">
                    {idx + 1}
                  </div>
                  <div>
                    <h4 className="font-bold text-textMain text-lg">{item.title}</h4>
                    <p className="text-sm text-textLight">{item.desc}</p>
                  </div>
                </div>
              ))}
            </div>

            <div className="mt-10">
              <a href="#contact" className="text-primary font-semibold border-b-2 border-primary pb-1 hover:text-primary/80 transition-colors">
                Pelajari Paket Harga &rarr;
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

const InfoSection = () => {
  return (
    <section id="contact" className="py-20 bg-primary text-white">
      <div className="container">
        <div className="bg-white/10 backdrop-blur-sm rounded-3xl p-8 md:p-12 border border-white/20 shadow-2xl">
          <div className="grid md:grid-cols-3 gap-8 text-center md:text-left">
            
            <div className="flex flex-col items-center md:items-start">
              <div className="w-12 h-12 bg-white/20 rounded-full flex items-center justify-center mb-4">
                <MapPin className="text-secondary" />
              </div>
              <h4 className="font-serif text-xl font-bold mb-2">Lokasi Kami</h4>
              <p className="text-white/80 text-sm leading-relaxed">
                Jl. Sanggar Kencana Utama No. 22,<br/> 
                Jatisari, Kec. Buahbatu,<br/>
                Kota Bandung.
              </p>
            </div>

            <div className="flex flex-col items-center md:items-start">
              <div className="w-12 h-12 bg-white/20 rounded-full flex items-center justify-center mb-4">
                <Clock className="text-secondary" />
              </div>
              <h4 className="font-serif text-xl font-bold mb-2">Jam Operasional</h4>
              <p className="text-white/80 text-sm mb-1">Admin: 08.00 - 16.00 WIB</p>
              <p className="text-white/80 text-sm">Layanan Medis: 24 Jam (Perjanjian)</p>
              <p className="text-xs text-secondary mt-2 italic">*Reservasi H-1 sangat disarankan</p>
            </div>

            <div className="flex flex-col items-center md:items-start">
              <div className="w-12 h-12 bg-white/20 rounded-full flex items-center justify-center mb-4">
                <Phone className="text-secondary" />
              </div>
              <h4 className="font-serif text-xl font-bold mb-2">Hubungi Kami</h4>
              <p className="text-white/80 text-sm mb-6">
                Konsultasikan kebutuhan orang terkasih Anda sekarang.
              </p>
               <a 
              href="https://wa.me/6282130587778?text=Halo%20ka%2C%20saya%20mau%20bertanya%20mengenai%20layanan" 
              target="_blank" 
              rel="noopener noreferrer"
               className="px-6 py-3 bg-white text-primary rounded-full font-bold hover:bg-secondary hover:text-white transition-all w-full md:w-auto text-center"
            >
              Chat Whatsapp
            </a>
            </div>

          </div>
        </div>
      </div>
    </section>
  );
};

const Footer = () => {
  return (
    <footer className="bg-textMain text-white py-12 border-t border-white/10">
      <div className="container flex flex-col md:flex-row justify-between items-center gap-6">
        <div className="text-center md:text-left">
          <h3 className="font-serif text-2xl font-bold mb-1">Bandung Homecare</h3>
          <p className="text-white/50 text-sm">Professional Healthcare in Your Comfort Zone.</p>
        </div>
        
        <div className="flex gap-6">
           <a href="https://www.instagram.com/bandunghomecare/?hl=en" className="text-white/60 hover:text-white transition-colors"><Instagram size={20} /></a>
           <a href="https://wa.me/6282130587778" className="text-white/60 hover:text-white transition-colors"><Phone size={20} /></a>
        </div>
        
        <p className="text-white/40 text-xs">
          © {new Date().getFullYear()} Bandung Homecare. All rights reserved.
        </p>
      </div>
    </footer>
  );
};

// --- Main App ---

function App() {
  return (
    <div className="min-h-screen">
      <Navbar />
      <Hero />
      <Services />
      <Features />
      <InfoSection />
      <Footer />
      <Chatbot />
    </div>
  );
}

export default App;