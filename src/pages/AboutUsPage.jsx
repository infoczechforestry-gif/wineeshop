import React, { useState } from 'react';
import { Helmet } from 'react-helmet';
import { motion } from 'framer-motion';
import { Button } from '@/components/ui/button';
import { Link } from 'react-router-dom';
import { Wine, Check, Heart, MapPin, Mail, Phone, Rocket, X, Package, Clock, Leaf } from 'lucide-react';
import { toast } from '@/components/ui/use-toast';
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogFooter,
  DialogClose,
} from "@/components/ui/dialog";

const ValueCard = ({ icon, title, text }) => {
  const Icon = icon;
  return (
    <motion.div
      className="bg-white p-12 rounded-2xl shadow-sm text-center flex flex-col items-center gap-6 border border-transparent hover:border-gold hover:shadow-xl hover:-translate-y-2 transition-all duration-300"
      whileHover={{ scale: 1.05 }}
    >
      <div className="bg-gold/10 p-5 rounded-full">
        <Icon className="w-16 h-16 text-gold" strokeWidth={1.5} aria-hidden="true" />
      </div>
      <h3 className="text-2xl font-bold text-burgundy">{title}</h3>
      <p className="text-gray-600 leading-relaxed">{text}</p>
    </motion.div>
  );
};

const TimelineMilestone = ({ year, title, description, align, isLast = false }) => (
    <div className={`flex flex-col md:relative md:w-1/3 ${align === 'center' ? 'items-center' : ''} ${align === 'right' ? 'items-end' : 'items-start'}`}>
        <div className="md:absolute md:top-[-80px] text-3xl font-bold text-burgundy">{year}</div>
        <div className="hidden md:flex absolute top-[-21px] justify-center w-full">
            <motion.div 
                className="w-10 h-10 bg-gold rounded-full border-4 border-white z-10"
                initial={{ scale: 0 }}
                whileInView={{ scale: 1 }}
                viewport={{ once: true, amount: 0.8 }}
                transition={{ duration: 0.5, delay: 0.2 }}
                aria-hidden="true"
            />
        </div>
        <div className="flex md:hidden items-center gap-4 mb-4">
             <motion.div 
                className="w-8 h-8 bg-gold rounded-full border-2 border-white z-10 flex-shrink-0"
                initial={{ scale: 0 }}
                whileInView={{ scale: 1 }}
                viewport={{ once: true, amount: 0.8 }}
                transition={{ duration: 0.5, delay: 0.2 }}
                 aria-hidden="true"
            />
            <span className="text-2xl font-bold text-burgundy">{year}</span>
        </div>
        <div className="md:mt-8 pl-12 md:pl-0 md:text-center">
            <h4 className="font-bold text-xl">{title}</h4>
            <p className="text-gray-500 mt-1">{description}</p>
        </div>
    </div>
);

const handleWineryClick = (name) => {
    toast({
        title: `🚧 Stránka vinařství ${name} zatím není dostupná.`,
        description: 'Tuto funkci můžete požadovat v příštím promptu!',
    });
};

const wineries = [
  "ANNO Lednice", "BMC Brno", "Bunža Bzenec", "Radocha Čejkovice",
  "Víno vín Strážnice", "Vinařství Mutěnice", "Víno Blatel", "Vinařství Šabata Zaječí",
  "Réva Rakvice", "Neoklas Šardice", "Skoma Lux Olomouc", "Royal Wine Moravská Nová Ves",
  "Vinospol Hodonín", "Vinařství Veselý Moravský Žižkov"
];

const foreignCountries = [
    { name: "Moldávie", flag: "🇲🇩", text: "Kvalitní vína za skvělou cenu" },
    { name: "Bulharsko", flag: "🇧🇬", text: "Starobylá tradice, moderní chuť" },
    { name: "Maďarsko", flag: "🇭🇺", text: "Od Tokajského po Egri Bikavér" },
    { name: "Španělsko", flag: "🇪🇸", text: "Temperamentní vína plná slunce" },
    { name: "Itálie", flag: "🇮🇹", text: "Nekonečná rozmanitost chutí" },
];

const AboutUsPage = () => {
  const [isBibModalOpen, setIsBibModalOpen] = useState(false);

  const handleContactScroll = () => {
    const contactSection = document.getElementById('contact-section');
    if (contactSection) {
      contactSection.scrollIntoView({ behavior: 'smooth' });
    }
    // Close modal if open
    if (isBibModalOpen) {
        setIsBibModalOpen(false);
    }
  };

  return (
    <>
      <Helmet>
        <title>O nás - Náš Příběh | Veselý Koštýř</title>
        <meta name="description" content="Poznejte příběh Veselého koštýře. Více než 20 let vášně pro víno a spokojenosti našich zákazníků." />
      </Helmet>
      <div className="bg-white text-app-text font-sans">
        {/* Section 1: Hero */}
        <header className="bg-gradient-to-br from-burgundy to-burgundy-dark text-white rounded-b-3xl h-[400px] flex items-center justify-center text-center px-4">
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.7 }}>
            <h1 className="text-5xl md:text-6xl font-serif">Náš Příběh</h1>
            <p className="mt-4 text-xl md:text-2xl text-white/90">Více než 20 let vášně pro víno</p>
            <div className="w-20 h-1 bg-gold mx-auto mt-6" />
          </motion.div>
        </header>

        {/* Section 2: Intro Text */}
        <section className="py-24 sm:py-32">
          <div className="container max-w-4xl mx-auto px-4">
            <motion.p 
              className="text-xl md:text-2xl text-center text-gray-600 leading-relaxed italic"
              initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} viewport={{ once: true, amount: 0.5 }} transition={{ duration: 0.8 }}
            >
              „Od roku 2001 spojujeme milovníky vína s těmi nejlepšími moravskými a zahraničními vinařstvími. Naší filosofií je poskytovat ucelený sortiment vín všech cenových kategorií při zachování té nejvyšší kvality.“
            </motion.p>
          </div>
        </section>

        {/* Section 3: Timeline */}
        <section className="bg-gray-50 py-24 sm:py-32">
          <div className="container mx-auto px-4">
            <h2 className="text-4xl md:text-5xl font-serif text-center mb-24">Naše Cesta</h2>
            <div className="relative">
                {/* Desktop timeline */}
                <div className="hidden md:block absolute top-[-20px] left-0 w-full h-1 bg-burgundy/20"></div>
                <div className="hidden md:flex justify-between">
                    <TimelineMilestone year={2001} title="Založení firmy" description="Vášeň se mění v podnikání." align="left" />
                    <TimelineMilestone year={2003} title="S.R.O. a výčepní zařízení" description="Rozšiřujeme služby." align="center" />
                    <TimelineMilestone year="Dnes" title="200+ vín, 14 vinařství" description="Rosteme s vámi." align="right" />
                </div>
                {/* Mobile timeline */}
                <div className="md:hidden flex flex-col gap-12 relative">
                    <div className="absolute left-4 top-0 bottom-0 w-0.5 bg-burgundy/20"></div>
                    <TimelineMilestone year={2001} title="Založení firmy" description="Vášeň se mění v podnikání." />
                    <TimelineMilestone year={2003} title="S.R.O. a výčepní zařízení" description="Rozšiřujeme služby." />
                    <TimelineMilestone year="Dnes" title="200+ vín, 14 vinařství" description="Rosteme s vámi." />
                </div>
            </div>
          </div>
        </section>

        {/* Section 4: Values */}
        <section className="py-24 sm:py-32">
          <div className="container mx-auto px-4">
            <h2 className="text-4xl md:text-5xl font-serif text-center mb-16">Co Nás Řídí</h2>
            <div className="grid md:grid-cols-3 gap-8">
              <ValueCard icon={Wine} title="KVALITA" text="Garantujeme nejvyšší kvalitu všech dodávaných vín, pečlivě vybraných od prověřených vinařů." />
              <ValueCard icon={Check} title="SPOLEHLIVOST" text="Více než 20 let zkušeností v oboru a stabilní vztahy s dodavateli jsou zárukou vaší důvěry." />
              <ValueCard icon={Heart} title="SPOKOJENOST" text="Naším největším cílem je spokojený zákazník, který se k nám rád vrací pro další zážitky." />
            </div>
          </div>
        </section>

        {/* Section 5: Portfolio */}
        <section className="bg-gray-50 py-24 sm:py-32">
          <div className="container max-w-7xl mx-auto px-4 grid md:grid-cols-2 gap-16 items-center">
            <div className="flex flex-col gap-6">
              <h2 className="text-4xl md:text-5xl font-serif text-burgundy">Naše Portfolio</h2>
              <p className="text-lg text-gray-600 leading-relaxed">Nabízíme kompletní sortiment vín z jižní Moravy a šesti zahraničních zemí. V naší nabídce naleznete vína stolní, jakostní, přívlastková, archivní, ledová, slámová i šumivá.</p>
              <ul className="space-y-4 mt-4">
                {['200+ druhů vín', '14 moravských vinařství', 'Vína z Moldávie, Bulharska, Maďarska, Španělska, Itálie', 'Dárkové kazety a sety', 'Víno v BIB (bag-in-box) ke stáčení', 'Prodej a montáž výčepního zařízení'].map(item => (
                  <li key={item} className="flex items-center gap-3 text-lg">
                    <Check className="w-6 h-6 text-gold flex-shrink-0" aria-hidden="true" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
            <div className="grid grid-cols-2 grid-rows-2 gap-4">
              <motion.div whileHover={{ scale: 1.05 }} className="rounded-2xl shadow-lg overflow-hidden col-span-1 row-span-1"><img loading="lazy" alt="Detail sklenice s červeným vínem" src="https://images.unsplash.com/photo-1696189271555-2bfde6ce676f" /></motion.div>
              <motion.div whileHover={{ scale: 1.05 }} className="rounded-2xl shadow-lg overflow-hidden col-span-1 row-span-2"><img loading="lazy" alt="Letecký pohled na vinice" src="https://images.unsplash.com/photo-1663326225480-ac7f95a3bfc9" /></motion.div>
              <motion.div whileHover={{ scale: 1.05 }} className="rounded-2xl shadow-lg overflow-hidden col-span-1 row-span-1"><img loading="lazy" alt="Vinný sklep s dubovými sudy" src="https://images.unsplash.com/photo-1618808541938-6a06e0576b51" /></motion.div>
            </div>
          </div>
        </section>

        {/* Section 6: Wineries */}
        <section className="py-24 sm:py-32">
          <div className="container mx-auto px-4">
            <h2 className="text-4xl md:text-5xl font-serif text-center mb-16">Moravská Vinařství, Která Zastupujeme</h2>
            <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-4">
              {wineries.map(name => (
                <motion.div key={name} onClick={() => handleWineryClick(name)}
                  className="bg-white p-6 rounded-xl border border-gray-200 flex items-center justify-center text-center cursor-pointer hover:border-burgundy hover:shadow-lg hover:-translate-y-1 transition-all duration-300"
                  whileHover={{ scale: 1.05 }}
                >
                  <span className="font-semibold text-gray-700">{name}</span>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* Section 7: Foreign Wines */}
        <section className="bg-gray-50 py-24 sm:py-32">
            <div className="container mx-auto px-4">
                <h2 className="text-4xl md:text-5xl font-serif text-center mb-16">Vína Ze Světa</h2>
                <div className="flex flex-wrap justify-center gap-12">
                    {foreignCountries.map(country => (
                        <motion.div key={country.name} className="flex flex-col items-center gap-4 text-center" whileHover={{ scale: 1.1 }}>
                            <span className="text-7xl md:text-8xl">{country.flag}</span>
                            <h3 className="text-xl font-bold">{country.name}</h3>
                            <p className="text-gray-500">{country.text}</p>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>

        {/* Section 8: Services */}
        <Dialog open={isBibModalOpen} onOpenChange={setIsBibModalOpen}>
            <section className="py-24 sm:py-32">
              <div className="container mx-auto px-4">
                <h2 className="text-4xl md:text-5xl font-serif text-center mb-16">Další Služby</h2>
                <div className="max-w-6xl mx-auto grid md:grid-cols-2 gap-8">
                    <div className="p-10 rounded-2xl border-2 border-burgundy flex flex-col items-center text-center">
                        <div className="bg-gold/10 p-5 rounded-full mb-6">
                            <Wine className="w-20 h-20 text-gold" strokeWidth={1.5} aria-hidden="true"/>
                        </div>
                        <h3 className="text-3xl font-bold mb-4">VÍNO V BIB (BAG-IN-BOX)</h3>
                        <p className="text-gray-600 mb-8 flex-grow">Nabízíme kvalitní víno v BIB baleních určených ke stáčení. Ideální pro restaurace a velké akce.</p>
                        <Button variant="outline" className="border-burgundy text-burgundy" onClick={() => setIsBibModalOpen(true)}>Zjistit více</Button>
                    </div>
                    <div className="p-10 rounded-2xl border-2 border-burgundy flex flex-col items-center text-center">
                        <div className="bg-gold/10 p-5 rounded-full mb-6">
                            <Rocket className="w-20 h-20 text-gold" strokeWidth={1.5} aria-hidden="true"/>
                        </div>
                        <h3 className="text-3xl font-bold mb-4">VÝČEPNÍ ZAŘÍZENÍ</h3>
                        <p className="text-gray-600 mb-8 flex-grow">Od roku 2003 prodáváme a montujeme profesionální výčepní zařízení na vína.</p>
                        <Button variant="outline" className="border-burgundy text-burgundy" onClick={handleContactScroll}>Kontaktovat nás</Button>
                    </div>
                </div>
              </div>
            </section>
             <DialogContent className="max-w-3xl w-full p-10 sm:p-12 bg-white rounded-2xl shadow-2xl">
              <DialogHeader>
                <DialogTitle className="text-3xl font-serif text-burgundy mb-4">VÍNO V BIB (BAG-IN-BOX)</DialogTitle>
                <DialogClose asChild>
                   <Button variant="ghost" size="icon" className="absolute right-6 top-6 rounded-full p-2 hover:bg-gray-100 transition-colors">
                      <X className="h-6 w-6 text-gray-500" />
                      <span className="sr-only">Zavřít</span>
                    </Button>
                </DialogClose>
              </DialogHeader>
              <div className="grid md:grid-cols-2 gap-8 items-start max-h-[70vh] overflow-y-auto pr-4 -mr-4">
                  <div>
                      <div className="rounded-lg overflow-hidden aspect-square mb-6">
                         <img loading="lazy" alt="Bag-in-Box packaging for wine" src="https://images.unsplash.com/photo-1635674686932-e1a0bf95e039" />
                      </div>
                      <h3 className="font-bold text-lg mb-2">Co je BIB balení?</h3>
                      <p className="text-gray-600">Bag-in-Box je praktické balení vína v kartonu s plastovým vakem a výpustným kohoutkem, který zabraňuje přístupu vzduchu k vínu.</p>
                  </div>
                  <div>
                      <ul className="space-y-4 text-gray-700">
                          <li className="flex items-start gap-3"><Package className="w-6 h-6 text-gold flex-shrink-0 mt-1" aria-hidden="true" /><span><span className="font-bold">Objem:</span> 3L, 5L, 10L, 20L</span></li>
                          <li className="flex items-start gap-3"><Clock className="w-6 h-6 text-gold flex-shrink-0 mt-1" aria-hidden="true" /><span><span className="font-bold">Čerstvost:</span> Víno vydrží čerstvé až 6 týdnů po otevření.</span></li>
                          <li className="flex items-start gap-3"><Check className="w-6 h-6 text-gold flex-shrink-0 mt-1" aria-hidden="true" /><span><span className="font-bold">Ideální pro:</span> Restaurace, catering, oslavy a domácí vinotéky.</span></li>
                          <li className="flex items-start gap-3"><Wine className="w-6 h-6 text-gold flex-shrink-0 mt-1" aria-hidden="true" /><span><span className="font-bold">Flexibilita:</span> Možnost stáčení do vlastních lahví.</span></li>
                          <li className="flex items-start gap-3"><Leaf className="w-6 h-6 text-gold flex-shrink-0 mt-1" aria-hidden="true" /><span><span className="font-bold">Ekologie:</span> Výrazně méně odpadu oproti skleněným lahvím.</span></li>
                      </ul>
                      <div className="mt-6 pt-6 border-t">
                          <h4 className="font-bold mb-2">Nabízíme BIB od vinařství:</h4>
                          <ul className="list-disc list-inside text-gray-600">
                            <li>Vinospol Hodonín</li>
                            <li>Vinařství Veselý Moravský Žižkov</li>
                            <li>Royal Wine Moravská Nová Ves</li>
                          </ul>
                          <p className="mt-4 font-bold text-lg text-burgundy">Ceny od 249 Kč (3L) do 1890 Kč (20L)</p>
                      </div>
                  </div>
              </div>
              <DialogFooter className="mt-8 gap-4 sm:gap-2">
                  <Button onClick={handleContactScroll}>Kontaktovat nás</Button>
              </DialogFooter>
            </DialogContent>
        </Dialog>

        {/* Section 9: CTA */}
        <section className="bg-gradient-to-br from-burgundy to-burgundy-dark text-white">
          <div className="h-[400px] flex flex-col items-center justify-center text-center px-4">
            <h2 className="text-4xl md:text-5xl font-serif mb-4">Začněte S Námi Dnes</h2>
            <p className="text-lg md:text-xl text-white/90 max-w-2xl mb-10">Objevte náš sortiment 200+ vín z Moravy a celého světa.</p>
            <div className="flex flex-col sm:flex-row gap-4">
              <Link to="/obchod">
                <Button size="lg" className="bg-white text-burgundy hover:bg-gray-100 w-56 h-16 text-lg">Prohlédnout Vína</Button>
              </Link>
              <Button size="lg" variant="outline" className="text-white border-white hover:bg-white hover:text-burgundy w-56 h-16 text-lg" onClick={handleContactScroll}>Kontaktovat Nás</Button>
            </div>
          </div>
        </section>
        
        {/* Section 10: Contact */}
        <section id="contact-section" className="py-24 sm:py-32">
          <div className="container mx-auto px-4">
            <h2 className="text-4xl md:text-5xl font-serif text-center mb-16">Kde Nás Najdete</h2>
            <div className="grid md:grid-cols-3 gap-12 text-center">
              <div className="flex flex-col items-center gap-4">
                <MapPin className="w-14 h-14 text-burgundy" strokeWidth={1.5} aria-hidden="true"/>
                <h3 className="text-xl font-bold">VINOTÉKA A SKLAD</h3>
                <p className="text-gray-600">Babice 295<br/>687 03</p>
              </div>
              <div className="flex flex-col items-center gap-4">
                <Mail className="w-14 h-14 text-burgundy" strokeWidth={1.5} aria-hidden="true"/>
                <h3 className="text-xl font-bold">EMAIL</h3>
                <a href="mailto:vino-skks@seznam.cz" className="text-gray-600 hover:text-burgundy">vino-skks@seznam.cz</a>
              </div>
              <div className="flex flex-col items-center gap-4">
                <Phone className="w-14 h-14 text-burgundy" strokeWidth={1.5} aria-hidden="true"/>
                <h3 className="text-xl font-bold">TELEFON</h3>
                <a href="tel:+420572540141" className="text-gray-600 hover:text-burgundy">+420 572 540 141</a>
              </div>
            </div>
            {/* Opening hours */}
            <div className="max-w-2xl mx-auto mt-16 text-center">
              <h3 className="text-2xl font-bold text-burgundy mb-6">Otevírací doba</h3>
              <div className="grid md:grid-cols-2 gap-8 text-left">
                <div>
                  <h4 className="font-bold text-xl mb-2">Sklad</h4>
                  <p className="text-gray-600">Pondělí - Pátek: 7:00 - 16:00</p>
                </div>
                <div>
                  <h4 className="font-bold text-xl mb-2">Vinotéka</h4>
                  <p className="text-gray-600">Pondělí - Čtvrtek: 9:00 - 16:00</p>
                  <p className="text-gray-600">Pátek: 9:00 - 17:00</p>
                </div>
              </div>
            </div>
          </div>
        </section>

      </div>
    </>
  );
};

export default AboutUsPage;