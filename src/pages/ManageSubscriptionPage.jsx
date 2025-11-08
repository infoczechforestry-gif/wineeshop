import React from 'react';
import { Helmet } from 'react-helmet';
import { useParams, Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Button } from '@/components/ui/button';
import { toast } from '@/components/ui/use-toast';
import { ArrowLeft, Edit, PauseCircle, XCircle, Calendar, Truck, Package, CreditCard, MapPin } from 'lucide-react';

const mockSubscription = {
  id: 'sub_123',
  product: 'Pálava 2023',
  image: 'https://images.unsplash.com/photo-1584916201218-62c4d43782',
  status: 'Aktivní',
  frequency: 'Každý měsíc',
  price: '359 Kč',
  nextDelivery: '1. listopadu 2025',
  createdAt: '1. ledna 2025',
  deliveryHistory: [
    { date: '1. října 2025', status: 'Doručeno' },
    { date: '1. září 2025', status: 'Doručeno' },
    { date: '1. srpna 2025', status: 'Doručeno' },
  ],
  address: 'Jan Novák, Vinná 123, 110 00 Praha 1',
  paymentMethod: 'Visa **** 4242',
};

const ManageSubscriptionPage = () => {
  const { id } = useParams();

  const handleAction = (actionName) => {
    toast({
      title: `🚧 ${actionName} zatím není implementováno`,
      description: "Tuto funkci můžeš požadovat v dalším promptu! 🚀",
    });
  };

  return (
    <>
      <Helmet>
        <title>Správa předplatného - {mockSubscription.product} | Veselý Koštýř</title>
        <meta name="description" content={`Spravujte své předplatné pro ${mockSubscription.product}.`} />
      </Helmet>
      <div className="bg-gray-50 min-h-screen">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-12">
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
            <Link to="/ucet" className="inline-flex items-center gap-2 text-burgundy hover:underline font-semibold mb-8">
              <ArrowLeft size={16} /> Zpět na přehled účtu
            </Link>

            <div className="bg-white p-6 sm:p-8 rounded-2xl shadow-lg mb-8">
              <div className="flex flex-col sm:flex-row items-center gap-6">
                <img src={mockSubscription.image} alt={mockSubscription.product} className="w-32 h-32 object-cover rounded-xl flex-shrink-0" />
                <div className="flex-grow text-center sm:text-left">
                  <h1 className="text-3xl font-bold font-serif text-burgundy">{mockSubscription.product}</h1>
                  <p className="text-lg text-gray-600">Předplatné</p>
                  <span className={`mt-2 inline-block px-3 py-1 text-sm font-bold rounded-full ${mockSubscription.status === 'Aktivní' ? 'bg-green-100 text-green-800' : 'bg-yellow-100 text-yellow-800'}`}>{mockSubscription.status}</span>
                </div>
                <div className="flex flex-col sm:items-end text-center sm:text-right">
                  <p className="text-3xl font-bold text-gray-800">{mockSubscription.price}</p>
                  <p className="text-gray-500">{mockSubscription.frequency}</p>
                </div>
              </div>
            </div>

            <div className="grid lg:grid-cols-3 gap-8">
              {/* Main Content */}
              <div className="lg:col-span-2 space-y-8">
                <div className="bg-white p-6 sm:p-8 rounded-2xl shadow-lg">
                  <h3 className="text-xl font-bold text-burgundy mb-4">Další dodávka</h3>
                  <div className="flex items-center gap-4 p-4 bg-blue-50 border-l-4 border-blue-500 rounded-r-lg">
                    <Calendar className="w-8 h-8 text-blue-600" />
                    <div>
                      <p className="font-bold text-lg text-blue-800">{mockSubscription.nextDelivery}</p>
                      <p className="text-sm text-blue-700">Doručení můžete přeskočit nebo změnit datum.</p>
                    </div>
                  </div>
                   <div className="flex gap-4 mt-4">
                      <Button onClick={() => handleAction('Přeskočení dodávky')}>Přeskočit dodávku</Button>
                      <Button variant="outline" onClick={() => handleAction('Změna data')}>Změnit datum</Button>
                   </div>
                </div>

                <div className="bg-white p-6 sm:p-8 rounded-2xl shadow-lg">
                  <h3 className="text-xl font-bold text-burgundy mb-4">Historie dodávek</h3>
                  <div className="relative pl-6">
                    <div className="absolute left-0 top-0 bottom-0 w-0.5 bg-gray-200"></div>
                    {mockSubscription.deliveryHistory.map((item, index) => (
                      <div key={index} className="relative mb-6">
                        <div className="absolute -left-[35px] top-1.5 w-6 h-6 bg-white border-4 border-green-500 rounded-full z-10"></div>
                        <p className="font-semibold text-gray-700">{item.date}</p>
                        <p className="text-sm text-green-600">{item.status}</p>
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              {/* Right Sidebar */}
              <div className="lg:col-span-1 space-y-8">
                <div className="bg-white p-6 rounded-2xl shadow-lg sticky top-24">
                  <h3 className="text-xl font-bold text-burgundy mb-6">Možnosti správy</h3>
                  <div className="space-y-4">
                    <div className="flex items-start gap-4">
                      <Package className="w-6 h-6 text-gray-500 mt-1 flex-shrink-0" />
                      <div>
                        <p className="font-semibold">Frekvence</p>
                        <p className="text-sm text-gray-600">{mockSubscription.frequency}</p>
                        <Button variant="link" size="sm" className="h-auto p-0" onClick={() => handleAction('Změna frekvence')}>Změnit</Button>
                      </div>
                    </div>
                     <div className="flex items-start gap-4">
                      <MapPin className="w-6 h-6 text-gray-500 mt-1 flex-shrink-0" />
                      <div>
                        <p className="font-semibold">Doručovací adresa</p>
                        <p className="text-sm text-gray-600">{mockSubscription.address}</p>
                        <Button variant="link" size="sm" className="h-auto p-0" onClick={() => handleAction('Změna adresy')}>Změnit</Button>
                      </div>
                    </div>
                     <div className="flex items-start gap-4">
                      <CreditCard className="w-6 h-6 text-gray-500 mt-1 flex-shrink-0" />
                      <div>
                        <p className="font-semibold">Platební metoda</p>
                        <p className="text-sm text-gray-600">{mockSubscription.paymentMethod}</p>
                        <Button variant="link" size="sm" className="h-auto p-0" onClick={() => handleAction('Změna platby')}>Změnit</Button>
                      </div>
                    </div>
                  </div>
                  <div className="mt-8 pt-6 border-t space-y-3">
                    <Button variant="secondary" className="w-full" onClick={() => handleAction('Pozastavení')}>
                      <PauseCircle className="w-5 h-5 mr-2" /> Pozastavit předplatné
                    </Button>
                    <Button variant="destructive" className="w-full bg-transparent text-red-600 border border-red-200 hover:bg-red-50 hover:text-red-700" onClick={() => handleAction('Zrušení')}>
                      <XCircle className="w-5 h-5 mr-2" /> Zrušit předplatné
                    </Button>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </>
  );
};

export default ManageSubscriptionPage;