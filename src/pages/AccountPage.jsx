import React from 'react';
import { Helmet } from 'react-helmet';
import { motion } from 'framer-motion';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { toast } from '@/components/ui/use-toast';
import { Wine, LogIn, UserPlus, Repeat, Gift, MapPin, FileText, User } from 'lucide-react';
import { Link } from 'react-router-dom';

const mockSubscriptions = [
  { id: 'sub_123', product: 'Pálava 2023', image: 'https://images.unsplash.com/photo-1584916201218-62c4d43782', status: 'Aktivní', frequency: 'Každý měsíc', nextDelivery: '1. listopadu 2025' },
  { id: 'sub_456', product: 'Ryzlink vlašský 2022', image: 'https://images.unsplash.com/photo-1568213816243-A861371463a3', status: 'Pozastaveno', frequency: 'Každé 2 měsíce', nextDelivery: '15. prosince 2025' },
];

const AccountPage = () => {

  const handleAction = (e, actionName) => {
    e.preventDefault();
    toast({
      title: `🚧 ${actionName} zatím není implementováno`,
      description: "Tuto funkci můžeš požadovat v dalším promptu! 🚀",
    });
  };

  // Placeholder for logged-in state
  const isLoggedIn = true;

  if (isLoggedIn) {
    return (
      <>
        <Helmet>
          <title>Můj účet - Veselý Koštýř</title>
          <meta name="description" content="Spravujte své osobní údaje, objednávky a předplatná." />
        </Helmet>
        <div className="bg-gray-50">
          <header className="bg-gradient-to-br from-burgundy to-burgundy-dark text-white pt-10 pb-16 rounded-b-3xl">
            <div className="container mx-auto px-4 sm:px-6 lg:px-8">
              <motion.h1 initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5 }} className="text-4xl md:text-5xl font-serif">Můj účet</motion.h1>
              <motion.p initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5, delay: 0.1 }} className="mt-2 text-lg text-white/80">Vítejte, Vinný nadšenče!</motion.p>
            </div>
          </header>

          <main className="container mx-auto px-4 sm:px-6 lg:px-8 py-12 -mt-16">
            <div className="grid lg:grid-cols-3 gap-8">
              {/* Left Sidebar */}
              <motion.div initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }} className="lg:col-span-1">
                <div className="bg-white p-6 rounded-2xl shadow-lg sticky top-24">
                  <div className="flex items-center gap-4 mb-6">
                    <div className="w-16 h-16 rounded-full bg-gray-200 flex items-center justify-center">
                      <User className="w-8 h-8 text-gray-500" />
                    </div>
                    <div>
                      <h2 className="text-xl font-bold text-gray-800">Jan Novák</h2>
                      <p className="text-sm text-gray-500">jan.novak@email.cz</p>
                    </div>
                  </div>
                  <nav className="space-y-2">
                    <a href="#subscriptions" className="flex items-center gap-3 px-4 py-3 rounded-lg text-gray-700 font-semibold bg-burgundy/10 text-burgundy">
                      <Repeat className="w-5 h-5" /> Moje předplatná
                    </a>
                     <a href="#orders" onClick={(e) => handleAction(e, 'Historie objednávek')} className="flex items-center gap-3 px-4 py-3 rounded-lg text-gray-600 font-semibold hover:bg-gray-100">
                      <FileText className="w-5 h-5" /> Historie objednávek
                    </a>
                     <a href="#addresses" onClick={(e) => handleAction(e, 'Adresy')} className="flex items-center gap-3 px-4 py-3 rounded-lg text-gray-600 font-semibold hover:bg-gray-100">
                      <MapPin className="w-5 h-5" /> Moje adresy
                    </a>
                     <a href="#loyalty" onClick={(e) => handleAction(e, 'Věrnostní program')} className="flex items-center gap-3 px-4 py-3 rounded-lg text-gray-600 font-semibold hover:bg-gray-100">
                      <Gift className="w-5 h-5" /> Věrnostní program
                    </a>
                  </nav>
                  <Button variant="outline" className="w-full mt-6" onClick={(e) => handleAction(e, 'Odhlášení')}>Odhlásit se</Button>
                </div>
              </motion.div>

              {/* Main Content */}
              <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 }} className="lg:col-span-2 space-y-8">
                <div id="subscriptions" className="bg-white p-6 sm:p-8 rounded-2xl shadow-lg">
                  <h3 className="text-2xl font-bold font-serif text-burgundy mb-6">Moje předplatná</h3>
                  {mockSubscriptions.length > 0 ? (
                    <div className="space-y-6">
                      {mockSubscriptions.map(sub => (
                        <div key={sub.id} className="flex flex-col sm:flex-row items-center gap-6 p-4 border rounded-xl hover:shadow-md transition-shadow">
                          <img src={sub.image} alt={sub.product} className="w-24 h-24 object-cover rounded-lg flex-shrink-0" />
                          <div className="flex-grow text-center sm:text-left">
                            <p className="font-bold text-lg text-gray-800">{sub.product}</p>
                            <p className="text-sm text-gray-500">{sub.frequency}</p>
                            <p className="text-sm text-gray-500">Další dodávka: {sub.nextDelivery}</p>
                          </div>
                          <div className="flex flex-col items-center gap-2">
                             <span className={`px-3 py-1 text-xs font-bold rounded-full ${sub.status === 'Aktivní' ? 'bg-green-100 text-green-800' : 'bg-yellow-100 text-yellow-800'}`}>{sub.status}</span>
                             <Button asChild variant="link" size="sm" className="h-auto p-0">
                               <Link to={`/ucet/predplatne/${sub.id}`}>Spravovat</Link>
                             </Button>
                          </div>
                        </div>
                      ))}
                    </div>
                  ) : (
                    <p className="text-gray-500">Zatím nemáte žádné aktivní předplatné.</p>
                  )}
                </div>
                
                {/* Other sections would go here */}

              </motion.div>
            </div>
          </main>
        </div>
      </>
    );
  }

  // Fallback to login/register page if not logged in
  return (
    <>
      <Helmet>
        <title>Můj účet - Veselý Koštýř</title>
        <meta name="description" content="Přihlaste se ke svému účtu nebo si vytvořte nový a získejte přístup k exkluzivním výhodám." />
      </Helmet>
      <div className="min-h-[calc(100vh-160px)] bg-gray-50 flex items-center justify-center p-4 sm:p-6 lg:p-8">
        <div className="container max-w-6xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="grid md:grid-cols-2 gap-0 bg-white shadow-2xl rounded-3xl overflow-hidden"
          >
            {/* Left Side - Login */}
            <div className="p-8 sm:p-12 lg:p-16 flex flex-col justify-center">
              <div className="w-full max-w-md mx-auto">
                <div className="text-center mb-10">
                  <LogIn className="mx-auto h-12 w-12 text-burgundy mb-4" />
                  <h2 className="text-3xl sm:text-4xl font-serif font-bold text-burgundy">Vítejte zpět!</h2>
                  <p className="mt-2 text-gray-600">Přihlaste se a pokračujte v objevování.</p>
                </div>
                <form className="space-y-6" onSubmit={(e) => handleAction(e, 'Přihlášení')}>
                  <div>
                    <Label htmlFor="email-login" className="text-gray-700 font-semibold">Email</Label>
                    <Input id="email-login" type="email" placeholder="vas@email.cz" className="mt-2 h-12" required />
                  </div>
                  <div>
                    <Label htmlFor="password-login" className="text-gray-700 font-semibold">Heslo</Label>
                    <Input id="password-login" type="password" placeholder="••••••••" className="mt-2 h-12" required />
                  </div>
                  <div className="flex items-center justify-between">
                    <a href="#" onClick={(e) => handleAction(e, 'Obnova hesla')} className="text-sm font-medium text-burgundy hover:underline">
                      Zapomněli jste heslo?
                    </a>
                  </div>
                  <Button type="submit" className="w-full h-14 text-lg font-bold">Přihlásit se</Button>
                </form>
              </div>
            </div>

            {/* Right Side - Register */}
            <div className="bg-gradient-to-br from-burgundy to-burgundy-dark text-white p-8 sm:p-12 lg:p-16 flex flex-col justify-center items-center text-center">
              <div className="w-full max-w-md mx-auto">
                <UserPlus className="mx-auto h-12 w-12 mb-4" />
                <h2 className="text-3xl sm:text-4xl font-serif font-bold">Nový zákazník?</h2>
                <p className="mt-3 text-lg text-white/90">
                  Vytvořte si účet a získejte přístup k historii objednávek, rychlejšímu placení a exkluzivním nabídkám.
                </p>
                <Button
                  variant="outline"
                  className="mt-10 w-full h-14 text-lg font-bold bg-transparent border-2 border-white text-white hover:bg-white hover:text-burgundy"
                  onClick={(e) => handleAction(e, 'Registrace')}
                >
                  Vytvořit účet
                </Button>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </>
  );
};

export default AccountPage;