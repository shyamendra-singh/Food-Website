'use client';

import Image from 'next/image';
import { useMemo, useState, type FormEvent } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import {
  ArrowRight,
  CheckCircle2,
  Heart,
  MapPin,
  MessageCircle,
  Moon,
  Phone,
  Search,
  ShoppingCart,
  Sun,
  Truck,
  Users,
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { useTheme } from '@/components/theme-provider';
import { categories, menuItems, type MenuItem } from '@/data/menu';
import { formatRupee } from '@/lib/utils';

const WA_NUMBER = '9319345670';

const trustLabels = ['शुद्ध भोजन', 'ताज़ा तैयार', 'साफ-सुथरी रसोई', 'घर तक डिलीवरी'];
const deliveryAreas = ['आगरा', 'फतेहपुर सीकरी', 'बेरिया', 'कृष्णापुरी', 'जसवंत नगर', 'गांधी नगर'];

function buildWhatsAppMessage(values: Record<string, string>, cartItems: CartItem[], totalAmount: number) {
  const orderLines = cartItems
    .map((cartItem) => `${cartItem.qty} × ${cartItem.item.name}`)
    .join('\n');

  return `नमस्ते 🙏\n\nमुझे यह ऑर्डर देना है।\n\nनाम: ${values.name}\nमोबाइल: ${values.phone}\nपता: ${values.address}\nगाँव: ${values.village}\n\nऑर्डर:\n${orderLines || '-----'}\n\nकुल राशि: ₹${totalAmount}\n\nविशेष निर्देश: ${values.notes || '-----'}\n\nधन्यवाद।`;
}

type CartItem = {
  item: MenuItem;
  qty: number;
};

export default function HomePage() {
  const [query, setQuery] = useState('');
  const [category, setCategory] = useState('all');
  const [cartOpen, setCartOpen] = useState(false);
  const [toast, setToast] = useState<string | null>(null);
  const [form, setForm] = useState({
    name: '',
    phone: '',
    address: '',
    village: '',
    landmark: '',
    notes: '',
  });
  const [cart, setCart] = useState<Record<string, CartItem>>({});
  const { theme, toggleTheme } = useTheme();

  const filteredItems = useMemo(() => {
    const normalized = query.trim().toLowerCase();
    return menuItems.filter((item) => {
      const searchText = `${item.name} ${item.description}`.toLowerCase();
      const matchesQuery = normalized ? searchText.includes(normalized) : true;
      const matchesCategory = category === 'all' ? true : item.category === category;
      return matchesQuery && matchesCategory;
    });
  }, [category, query]);

  const cartItems = Object.values(cart);
  const totalItems = cartItems.reduce((sum, product) => sum + product.qty, 0);
  const totalAmount = cartItems.reduce((sum, product) => sum + product.qty * product.item.price, 0);

  const showToast = (message: string) => {
    setToast(message);
    window.setTimeout(() => setToast(null), 2600);
  };

  const addToCart = (item: MenuItem) => {
    setCart((prev) => {
      const existing = prev[item.id];
      return {
        ...prev,
        [item.id]: {
          item,
          qty: existing ? existing.qty + 1 : 1,
        },
      };
    });
    showToast(`${item.name} कार्ट में जोड़ा गया`);
  };

  const updateQty = (id: string, nextQty: number) => {
    setCart((prev) => {
      const existing = prev[id];
      if (!existing) return prev;
      if (nextQty <= 0) {
        const copy = { ...prev };
        delete copy[id];
        return copy;
      }
      return {
        ...prev,
        [id]: { ...existing, qty: nextQty },
      };
    });
  };

  const handleOrderSend = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    if (!form.name || !form.phone || !form.address || !form.village) {
      showToast('कृपया सभी आवश्यक फील्ड भरें');
      return;
    }

    if (!cartItems.length) {
      showToast('कृपया पहले कोई आइटम चुनें');
      return;
    }

    const message = buildWhatsAppMessage(form, cartItems, totalAmount);
    const url = `https://wa.me/91${WA_NUMBER}?text=${encodeURIComponent(message)}`;
    window.open(url, '_blank');
  };

  return (
    <main className="min-h-screen bg-brand-surface text-slate-900">
      <header className="sticky top-0 z-40 border-b border-white/80 bg-white/90 backdrop-blur-xl dark:bg-slate-950/90">
        <div className="main-container flex flex-wrap items-center justify-between gap-4 py-4">
          <div className="flex items-center gap-3">
            <div className="grid h-12 w-12 place-items-center rounded-3xl bg-brand text-white shadow-soft">
              <Heart className="h-6 w-6" />
            </div>
            <div>
              <p className="text-sm font-medium text-brand">घर जैसा स्वाद</p>
              <p className="text-sm text-slate-600 dark:text-slate-300">आगरा और आसपास के गांवों के लिए</p>
            </div>
          </div>

          <nav className="hidden items-center gap-5 md:flex">
            <a href="#menu" className="text-sm font-medium text-slate-700 hover:text-brand">मेनू</a>
            <a href="#reviews" className="text-sm font-medium text-slate-700 hover:text-brand">रिव्यू</a>
            <a href="#delivery" className="text-sm font-medium text-slate-700 hover:text-brand">क्षेत्र</a>
            <a href="#checkout" className="text-sm font-medium text-slate-700 hover:text-brand">चेकआउट</a>
          </nav>

          <div className="flex items-center gap-3">
            <Button variant="ghost" size="sm" onClick={toggleTheme} aria-label="थीम बदलें">
              {theme === 'dark' ? <Sun className="h-4 w-4" /> : <Moon className="h-4 w-4" />}
              {theme === 'dark' ? 'लाइट' : 'डार्क'}
            </Button>
            <Button variant="secondary" size="sm" onClick={() => setCartOpen(true)}>
              <ShoppingCart className="h-4 w-4" />
              {totalItems ? `${totalItems} आइटम` : 'कार्ट'}
            </Button>
          </div>
        </div>
      </header>

      <section className="main-container grid gap-12 py-12 lg:grid-cols-[1.15fr_0.85fr] lg:items-center">
        <motion.div initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }}>
          <p className="inline-flex items-center gap-2 rounded-full bg-brand/10 px-4 py-2 text-sm font-semibold text-brand">
            <CheckCircle2 className="h-4 w-4" />
            आगरा का असली घर जैसा स्वाद
          </p>
          <h1 className="mt-6 max-w-2xl text-4xl font-bold tracking-tight text-slate-950 dark:text-white sm:text-5xl">
            घर जैसा स्वाद, अब आपके घर तक
          </h1>
          <p className="mt-5 max-w-xl text-lg leading-8 text-slate-700 dark:text-slate-300">
            ताज़ा और शुद्ध भोजन • ऑर्डर पर तैयार • तेज़ डिलीवरी
          </p>

          <div className="mt-8 flex flex-col gap-4 sm:flex-row">
            <Button size="lg" onClick={() => setCartOpen(true)}>
              अभी ऑर्डर करें
              <ArrowRight className="h-4 w-4" />
            </Button>
            <Button variant="secondary" size="lg" onClick={() => window.open(`https://wa.me/91${WA_NUMBER}`, '_blank')}>
              <MessageCircle className="h-4 w-4" />
              WhatsApp पर संपर्क करें
            </Button>
          </div>

          <div className="mt-10 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
            {trustLabels.map((label) => (
              <div key={label} className="rounded-3xl border border-slate-200 bg-white/90 px-4 py-3 text-sm font-medium text-slate-800 shadow-sm dark:border-slate-700 dark:bg-slate-900/80 dark:text-slate-100">
                ✅ {label}
              </div>
            ))}
          </div>
        </motion.div>

        <motion.div initial={{ opacity: 0, scale: 0.97 }} animate={{ opacity: 1, scale: 1 }} transition={{ duration: 0.6 }} className="relative overflow-hidden rounded-[36px] bg-white p-4 shadow-soft dark:bg-slate-950">
          <div className="absolute -right-16 -top-16 h-52 w-52 rounded-full bg-brand/10 blur-3xl"></div>
          <Image
            src="https://images.unsplash.com/photo-1604908177522-a5fea85a6f17?auto=format&fit=crop&w=1200&q=80"
            alt="ताज़ा भारतीय खाना"
            width={1200}
            height={1000}
            className="h-full w-full rounded-[28px] object-cover"
          />
        </motion.div>
      </section>

      <section className="main-container space-y-8 pb-10">
        <div className="grid gap-4 rounded-[32px] bg-white/90 p-6 shadow-soft dark:bg-slate-950">
          <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
            <div>
              <h2 className="text-2xl font-semibold text-slate-950 dark:text-white">खोजें, चुनें और आसानी से ऑर्डर करें</h2>
              <p className="mt-2 max-w-2xl text-slate-600 dark:text-slate-300">
                सरल खोज और श्रेणी फिल्टर के साथ आपकी पसंद की रसोई अभी सामने।
              </p>
            </div>
            <div className="flex flex-col gap-3 sm:flex-row">
              <Input
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="खाने का नाम या सामग्री खोजें"
                icon={<Search className="h-4 w-4 text-slate-400" />}
              />
            </div>
          </div>

          <div className="grid gap-3 sm:grid-cols-3 xl:grid-cols-5">
            <button
              type="button"
              onClick={() => setCategory('all')}
              className={`rounded-3xl border px-4 py-3 text-left text-sm font-semibold transition ${category === 'all' ? 'border-brand bg-brand text-white shadow-soft' : 'border-slate-200 bg-white text-slate-700 hover:border-brand/70'}`}
            >
              सभी श्रेणियाँ
            </button>
            {categories.map((cat) => (
              <button
                key={cat.id}
                type="button"
                onClick={() => setCategory(cat.id)}
                className={`rounded-3xl border px-4 py-3 text-left text-sm font-semibold transition ${category === cat.id ? 'border-brand bg-brand text-white shadow-soft' : 'border-slate-200 bg-white text-slate-700 hover:border-brand/70'}`}
              >
                <span className="block text-lg">{cat.icon}</span>
                {cat.title}
              </button>
            ))}
          </div>
        </div>

        <div id="menu" className="grid gap-6 md:grid-cols-2 xl:grid-cols-3">
          {filteredItems.map((item) => (
            <motion.article
              key={item.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.35 }}
              className="overflow-hidden rounded-[32px] border border-slate-200 bg-white shadow-soft dark:border-slate-700 dark:bg-slate-950"
            >
              <div className="relative h-64 w-full">
                <Image src={item.image} alt={item.name} fill className="object-cover" />
              </div>
              <div className="space-y-4 p-5">
                <div className="flex items-center justify-between gap-3">
                  <div>
                    <p className="text-xl font-semibold text-slate-950 dark:text-white">{item.name}</p>
                    <p className="mt-2 text-sm text-slate-600 dark:text-slate-300">{item.description}</p>
                  </div>
                  <span className="rounded-full bg-emerald-100 px-3 py-1 text-sm font-medium text-emerald-800 dark:bg-emerald-800/20 dark:text-emerald-200">
                    {item.veg ? 'शाकाहारी' : 'नॉनवेज'}
                  </span>
                </div>
                <div className="flex items-center justify-between gap-4">
                  <div className="text-2xl font-bold text-brand">{formatRupee(item.price)}</div>
                  <Button size="sm" onClick={() => addToCart(item)}>
                    जोड़ें
                  </Button>
                </div>
              </div>
            </motion.article>
          ))}
        </div>
      </section>

      <section className="main-container space-y-10 pb-10">
        <div className="grid gap-6 xl:grid-cols-3">
          <Card className="bg-gradient-to-br from-brand/10 via-white to-brand-surface">
            <span className="text-sm font-semibold uppercase tracking-[0.3em] text-brand">लोकप्रिय डिश</span>
            <h3 className="mt-4 text-3xl font-bold text-slate-950 dark:text-white">आज का पसंदीदा</h3>
            <p className="mt-3 text-slate-600 dark:text-slate-300">आपके गांव के स्वाद को ध्यान में रखकर चुना गया।</p>
          </Card>
          {menuItems.slice(0, 2).map((item) => (
            <Card key={item.id} className="bg-white/95 dark:bg-slate-900/90">
              <div className="flex items-start gap-4">
                <div className="grid h-14 w-14 place-items-center rounded-3xl bg-brand/10 text-brand text-xl">{item.category === 'sabzi' ? '🍛' : item.category === 'daal' ? '🍲' : item.category === 'starters' ? '🍢' : item.category === 'roti' ? '🫓' : '🥗'}</div>
                <div>
                  <p className="text-lg font-semibold text-slate-950 dark:text-white">{item.name}</p>
                  <p className="mt-2 text-sm text-slate-600 dark:text-slate-300">{item.description}</p>
                </div>
              </div>
            </Card>
          ))}
        </div>

        <div className="grid gap-8 lg:grid-cols-3">
          <Card>
            <div className="flex items-center gap-4">
              <Truck className="h-6 w-6 text-brand" />
              <div>
                <h4 className="text-lg font-semibold text-slate-950 dark:text-white">तेज़ और भरोसेमंद डिलीवरी</h4>
                <p className="mt-2 text-sm text-slate-600 dark:text-slate-300">आपके गांव तक सुरक्षित और समय पर।</p>
              </div>
            </div>
          </Card>
          <Card>
            <div className="flex items-center gap-4">
              <CheckCircle2 className="h-6 w-6 text-brand" />
              <div>
                <h4 className="text-lg font-semibold text-slate-950 dark:text-white">प्योर सामग्री</h4>
                <p className="mt-2 text-sm text-slate-600 dark:text-slate-300">हर भोजन ताज़गी और स्वच्छता के साथ।</p>
              </div>
            </div>
          </Card>
          <Card>
            <div className="flex items-center gap-4">
              <Users className="h-6 w-6 text-brand" />
              <div>
                <h4 className="text-lg font-semibold text-slate-950 dark:text-white">परिवार की पसंद</h4>
                <p className="mt-2 text-sm text-slate-600 dark:text-slate-300">हर पेमेंट साफ, सरल और भरोसेमंद।</p>
              </div>
            </div>
          </Card>
        </div>
      </section>

      <section id="reviews" className="main-container space-y-8 pb-10">
        <div className="space-y-3">
          <p className="text-sm font-semibold uppercase tracking-[0.3em] text-brand">ग्राहक रिव्यू</p>
          <h2 className="text-3xl font-bold text-slate-950 dark:text-white">लोग कह रहे हैं</h2>
        </div>
        <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-3">
          {[
            {
              quote: 'यह खाना मेरे परिवार का नया पसंदीदा बन गया है। ताज़गी और स्वाद दोनों अद्भुत।',
              name: 'सीमा दीदी',
              role: 'आगरा',
            },
            {
              quote: 'डिज़ाइन और साइट बहुत सरल है, ऑर्डर भी बस एक क्लिक में हुआ।',
              name: 'राकेश भैया',
              role: 'फतेहपुर सीकरी',
            },
            {
              quote: 'हर डिश में घर जैसा स्वाद मिला और व्हाट्सएप से ऑर्डर आसान था।',
              name: 'गीता मैडम',
              role: 'बेरिया',
            },
          ].map((review) => (
            <Card key={review.name} className="space-y-4 bg-white/95 dark:bg-slate-900/90">
              <p className="text-base leading-7 text-slate-700 dark:text-slate-300">“{review.quote}”</p>
              <div>
                <p className="font-semibold text-slate-950 dark:text-white">{review.name}</p>
                <p className="text-sm text-slate-500 dark:text-slate-400">{review.role}</p>
              </div>
            </Card>
          ))}
        </div>
      </section>

      <section id="delivery" className="main-container pb-14">
        <div className="rounded-[32px] border border-slate-200 bg-white/95 p-8 shadow-soft dark:border-slate-700 dark:bg-slate-950/90">
          <div className="grid gap-6 lg:grid-cols-[1.2fr_0.8fr] xl:grid-cols-[1.4fr_0.6fr]">
            <div>
              <p className="text-sm font-semibold uppercase tracking-[0.3em] text-brand">डिलीवरी क्षेत्र</p>
              <h2 className="mt-3 text-3xl font-bold text-slate-950 dark:text-white">आपके करीब</h2>
              <p className="mt-4 max-w-2xl text-slate-600 dark:text-slate-300">
                आगरा और आसपास के गांवों में हम ताज़ा भोजन पहुंचाते हैं। अगर आपका क्षेत्र लिस्ट में नहीं है तो व्हाट्सएप से पूछें।
              </p>
              <div className="mt-6 grid gap-3 sm:grid-cols-2">
                {deliveryAreas.map((area) => (
                  <div key={area} className="rounded-3xl border border-slate-200 bg-brand/5 px-4 py-3 text-sm font-medium text-slate-900 dark:border-slate-700 dark:bg-slate-800/70 dark:text-slate-100">
                    {area}
                  </div>
                ))}
              </div>
            </div>
            <div className="flex items-center justify-center rounded-[28px] bg-brand/5 p-8 text-brand dark:bg-brand/10">
              <div className="text-center">
                <MapPin className="mx-auto h-10 w-10" />
                <p className="mt-4 text-lg font-semibold">हम आपका क्षेत्र कवर करते हैं</p>
                <p className="mt-2 text-sm text-slate-700 dark:text-slate-200">एक कॉल या व्हाट्सएप पर पते की पुष्टि करें।</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section id="checkout" className="main-container pb-24">
        <div className="grid gap-10 xl:grid-cols-[1.2fr_0.8fr]">
          <div className="rounded-[32px] border border-slate-200 bg-white/95 p-8 shadow-soft dark:border-slate-700 dark:bg-slate-950/90">
            <div className="flex items-center gap-3">
              <div className="rounded-3xl bg-brand/10 p-3 text-brand">
                <Phone className="h-6 w-6" />
              </div>
              <div>
                <p className="text-sm font-semibold uppercase tracking-[0.3em] text-brand">चेकआउट</p>
                <h2 className="mt-2 text-3xl font-bold text-slate-950 dark:text-white">ऑर्डर भेजने के लिए फॉर्म भरें</h2>
              </div>
            </div>

            <form onSubmit={handleOrderSend} className="mt-8 space-y-6">
              <div className="grid gap-4 sm:grid-cols-2">
                <label className="space-y-2 text-sm font-medium text-slate-800 dark:text-slate-200">
                  नाम*
                  <Input value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} placeholder="आपका नाम" required />
                </label>
                <label className="space-y-2 text-sm font-medium text-slate-800 dark:text-slate-200">
                  मोबाइल नंबर*
                  <Input value={form.phone} onChange={(e) => setForm({ ...form, phone: e.target.value })} placeholder="10 डिजिट मोबाइल" required />
                </label>
              </div>
              <label className="space-y-2 text-sm font-medium text-slate-800 dark:text-slate-200">
                पूरा पता*
                <Textarea value={form.address} onChange={(e) => setForm({ ...form, address: e.target.value })} placeholder="घर/गली/नंबर" required />
              </label>
              <div className="grid gap-4 sm:grid-cols-2">
                <label className="space-y-2 text-sm font-medium text-slate-800 dark:text-slate-200">
                  गांव / मोहल्ला*
                  <Input value={form.village} onChange={(e) => setForm({ ...form, village: e.target.value })} placeholder="गांव या मोहल्ला" required />
                </label>
                <label className="space-y-2 text-sm font-medium text-slate-800 dark:text-slate-200">
                  लैंडमार्क (वैकल्पिक)
                  <Input value={form.landmark} onChange={(e) => setForm({ ...form, landmark: e.target.value })} placeholder="निकटतम पहचान" />
                </label>
              </div>
              <label className="space-y-2 text-sm font-medium text-slate-800 dark:text-slate-200">
                कोई विशेष निर्देश
                <Textarea value={form.notes} onChange={(e) => setForm({ ...form, notes: e.target.value })} placeholder="अगर कोई खाश अनुरोध हो तो लिखें" />
              </label>
              <div className="rounded-[28px] border border-slate-200 bg-brand-surface p-6 dark:border-slate-700 dark:bg-slate-900/80">
                <p className="text-sm font-semibold text-slate-800 dark:text-slate-100">कुल सामान: {totalItems} आइटम</p>
                <p className="mt-2 text-3xl font-bold text-brand">कुल राशि: {formatRupee(totalAmount)}</p>
              </div>
              <Button type="submit" size="lg" className="w-full">
                ऑर्डर भेजें
              </Button>
            </form>
          </div>

          <div className="space-y-6">
            <Card className="bg-white/95 dark:bg-slate-950/90">
              <h3 className="text-xl font-semibold text-slate-950 dark:text-white">कार्ट सारांश</h3>
              <div className="mt-5 space-y-4">
                {cartItems.length ? (
                  cartItems.map((cartItem) => (
                    <div key={cartItem.item.id} className="rounded-3xl border border-slate-200 p-4 dark:border-slate-700">
                      <div className="flex items-start gap-4">
                        <div className="space-y-2">
                          <p className="font-semibold text-slate-950 dark:text-white">{cartItem.item.name}</p>
                          <p className="text-sm text-slate-600 dark:text-slate-300">{formatRupee(cartItem.item.price)} × {cartItem.qty}</p>
                        </div>
                        <div className="ml-auto flex items-center gap-2 rounded-full bg-slate-100 px-3 py-2 text-sm dark:bg-slate-800">
                          <button type="button" onClick={() => updateQty(cartItem.item.id, cartItem.qty - 1)} className="w-8 rounded-full bg-slate-200 text-slate-700 dark:bg-slate-700 dark:text-slate-200">-</button>
                          <span>{cartItem.qty}</span>
                          <button type="button" onClick={() => updateQty(cartItem.item.id, cartItem.qty + 1)} className="w-8 rounded-full bg-slate-200 text-slate-700 dark:bg-slate-700 dark:text-slate-200">+</button>
                        </div>
                      </div>
                    </div>
                  ))
                ) : (
                  <p className="text-sm text-slate-600 dark:text-slate-300">आपका कार्ट अभी खाली है। मेनू से आइटम जोड़ें।</p>
                )}
              </div>
            </Card>

            <Card className="space-y-4 bg-white/95 dark:bg-slate-950/90">
              <p className="text-sm font-semibold uppercase tracking-[0.3em] text-brand">हमारे बारे में</p>
              <p className="text-slate-600 dark:text-slate-300">
                हमारे यहाँ शुद्धता और स्वच्छता का विशेष ध्यान रखा जाता है। भोजन ऑर्डर मिलने के बाद ताज़ा तैयार किया जाता है।
              </p>
              <div className="rounded-3xl bg-brand/5 p-4 text-sm text-slate-700 dark:bg-brand/10 dark:text-slate-100">
                बिना लॉगिन, बिना पेमेंट गेटवे, सिर्फ़ व्हाट्सएप से सुरक्षित ऑर्डर।
              </div>
            </Card>
          </div>
        </div>
      </section>

      <footer className="border-t border-slate-200 bg-white/90 py-10 dark:border-slate-700 dark:bg-slate-950/90">
        <div className="main-container grid gap-10 lg:grid-cols-3">
          <div>
            <p className="text-sm font-semibold uppercase tracking-[0.3em] text-brand">संपर्क</p>
            <p className="mt-4 text-lg font-semibold text-slate-950 dark:text-white">व्हाट्सएप: 9319345670</p>
            <p className="mt-2 text-lg font-semibold text-slate-950 dark:text-white">कॉल: 9319345670</p>
            <p className="mt-2 text-sm text-slate-600 dark:text-slate-300">लोकेशन: आगरा, उत्तर प्रदेश</p>
          </div>
          <div>
            <p className="text-sm font-semibold uppercase tracking-[0.3em] text-brand">घंटे</p>
            <p className="mt-4 text-sm text-slate-600 dark:text-slate-300">सोमवार से रविवार</p>
            <p className="mt-2 text-lg font-semibold text-slate-950 dark:text-white">सुबह 10:00 - रात 9:00</p>
          </div>
          <div>
            <p className="text-sm font-semibold uppercase tracking-[0.3em] text-brand">विश्वास</p>
            <p className="mt-4 text-slate-600 dark:text-slate-300">ताज़ा होममेड खाना, साफ प्रैक्टिस, और परिवार की जरूरत समझना।</p>
          </div>
        </div>
      </footer>

      <button
        type="button"
        onClick={() => window.open(`https://wa.me/91${WA_NUMBER}`, '_blank')}
        className="fixed right-5 bottom-5 z-50 inline-flex items-center gap-2 rounded-full bg-brand px-5 py-4 text-sm font-semibold text-white shadow-soft transition hover:bg-brand-light"
      >
        <MessageCircle className="h-5 w-5" />
        ऑर्डर करें
      </button>

      <AnimatePresence>
        {toast ? (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 20 }}
            className="fixed right-5 top-5 z-50 rounded-3xl bg-slate-950 px-5 py-3 text-sm text-white shadow-soft"
          >
            {toast}
          </motion.div>
        ) : null}
      </AnimatePresence>

      <AnimatePresence>
        {cartOpen ? (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-40 bg-slate-950/30 backdrop-blur-sm"
            onClick={() => setCartOpen(false)}
          >
            <motion.div
              initial={{ y: '100%' }}
              animate={{ y: 0 }}
              exit={{ y: '100%' }}
              transition={{ type: 'spring', stiffness: 140, damping: 24 }}
              className="absolute bottom-0 left-0 right-0 mx-auto w-full max-w-3xl rounded-t-[36px] bg-white p-6 shadow-soft dark:bg-slate-950"
              onClick={(event) => event.stopPropagation()}
            >
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-semibold uppercase tracking-[0.3em] text-brand">कार्ट</p>
                  <p className="mt-2 text-2xl font-bold text-slate-950 dark:text-white">{totalItems} आइटम</p>
                </div>
                <button type="button" onClick={() => setCartOpen(false)} className="text-slate-500 hover:text-slate-900 dark:text-slate-300 dark:hover:text-white">
                  बंद करें
                </button>
              </div>
              <div className="mt-6 space-y-4">
                {cartItems.length ? (
                  cartItems.map((cartItem) => (
                    <div key={cartItem.item.id} className="rounded-3xl border border-slate-200 p-4 dark:border-slate-700">
                      <div className="flex items-center gap-4">
                        <div>
                          <p className="font-semibold text-slate-950 dark:text-white">{cartItem.item.name}</p>
                          <p className="mt-1 text-sm text-slate-600 dark:text-slate-400">{formatRupee(cartItem.item.price)} × {cartItem.qty}</p>
                        </div>
                        <div className="ml-auto flex items-center gap-2 rounded-full bg-slate-100 px-3 py-2 text-sm dark:bg-slate-800">
                          <button type="button" onClick={() => updateQty(cartItem.item.id, cartItem.qty - 1)} className="w-8 rounded-full bg-slate-200 text-slate-700 dark:bg-slate-700 dark:text-slate-200">-</button>
                          <span>{cartItem.qty}</span>
                          <button type="button" onClick={() => updateQty(cartItem.item.id, cartItem.qty + 1)} className="w-8 rounded-full bg-slate-200 text-slate-700 dark:bg-slate-700 dark:text-slate-200">+</button>
                        </div>
                      </div>
                    </div>
                  ))
                ) : (
                  <p className="text-sm text-slate-600 dark:text-slate-300">कार्ट अभी खाली है। मेनू से जोड़ें।</p>
                )}
              </div>
              <div className="mt-6 rounded-[28px] bg-brand/5 p-5 text-slate-900 dark:bg-brand/10 dark:text-white">
                <div className="flex items-center justify-between text-sm font-medium">
                  <span>कुल सामान</span>
                  <span>{totalItems} आइटम</span>
                </div>
                <div className="mt-3 flex items-center justify-between text-2xl font-bold text-brand">
                  <span>कुल राशि</span>
                  <span>{formatRupee(totalAmount)}</span>
                </div>
              </div>
              <Button type="button" size="lg" className="w-full" onClick={() => { setCartOpen(false); document.getElementById('checkout')?.scrollIntoView({ behavior: 'smooth' }); }}>
                ऑर्डर भेजें
              </Button>
            </motion.div>
          </motion.div>
        ) : null}
      </AnimatePresence>
    </main>
  );
}
