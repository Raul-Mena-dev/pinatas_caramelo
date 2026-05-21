import { useMemo, useState } from 'react';
import { motion } from 'framer-motion';
import {
  CakeSlice,
  Candy,
  ChevronRight,
  Gift,
  HeartHandshake,
  Menu,
  MessageCircle,
  PackageCheck,
  PartyPopper,
  Search,
  Sparkles,
  Star,
  WandSparkles,
  X,
} from 'lucide-react';
import { business, whatsappMessage } from './config/business';
import { categories, galleryItems, heroImages } from './data/gallery';

const navItems = [
  { href: '#catalogo', label: 'Catalogo' },
  { href: '#servicios', label: 'Servicios' },
  { href: '#paquetes', label: 'Paquetes' },
  { href: '#contacto', label: 'Contacto' },
];

const services = [
  {
    icon: WandSparkles,
    title: 'Piñatas personalizadas',
    copy: 'Personajes, numeros, tematicas y detalles hechos a pedido.',
  },
  {
    icon: Candy,
    title: 'Dulces para fiestas',
    copy: 'Surtido para bolsitas, mesas de dulces y celebraciones infantiles.',
  },
  {
    icon: PackageCheck,
    title: 'Paquetes completos',
    copy: 'Opciones listas para combinar piñata, relleno y accesorios.',
  },
];

const steps = [
  'Elige una idea o comparte una referencia.',
  'Definimos tamano, colores y fecha.',
  'Confirmas tu pedido por WhatsApp.',
  'Recibes una pieza lista para celebrar.',
];

function getWhatsAppUrl(message = whatsappMessage) {
  return `https://wa.me/${business.whatsapp}?text=${encodeURIComponent(message)}`;
}

function DecorativeConfetti() {
  return (
    <div className="pointer-events-none absolute inset-0 overflow-hidden" aria-hidden="true">
      {Array.from({ length: 28 }).map((_, index) => (
        <span
          key={index}
          className="confetti"
          style={{
            left: `${(index * 37) % 100}%`,
            top: `${(index * 23) % 90}%`,
            animationDelay: `${index * 0.18}s`,
            backgroundColor: ['#ef3d8f', '#ffd34e', '#35b9f6', '#5ee6b2', '#8d5cf6'][
              index % 5
            ],
          }}
        />
      ))}
    </div>
  );
}

function MediaCard({ item, className = '' }) {
  return (
    <article className={`group overflow-hidden rounded-[1.75rem] bg-white shadow-soft ${className}`}>
      <div className="relative aspect-[4/5] overflow-hidden bg-pink-50">
        {item.type === 'video' ? (
          <video
            className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
            src={item.src}
            muted
            loop
            playsInline
            preload="metadata"
            controls
          />
        ) : (
          <img
            className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
            src={item.src}
            alt={item.title}
            loading="lazy"
          />
        )}
        <div className="absolute left-3 top-3 rounded-full bg-white/90 px-3 py-1 text-xs font-extrabold text-candy-ink shadow">
          {item.categoryLabel}
        </div>
      </div>
      <div className="flex items-center justify-between gap-3 p-4">
        <div>
          <h3 className="font-display text-lg font-black text-candy-ink">{item.title}</h3>
          <p className="text-sm font-semibold text-candy-ink/60">
            {item.type === 'video' ? 'Video disponible' : 'Diseno personalizado'}
          </p>
        </div>
        <a
          className="grid h-11 w-11 shrink-0 place-items-center rounded-full bg-candy-pink text-white shadow-pop transition hover:-translate-y-0.5 hover:bg-candy-purple"
          href={getWhatsAppUrl(`Hola, quiero informacion sobre una piñata tipo ${item.categoryLabel}.`)}
          aria-label={`Pedir informacion sobre ${item.title}`}
        >
          <MessageCircle size={20} />
        </a>
      </div>
    </article>
  );
}

function Header() {
  const [open, setOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 border-b border-white/70 bg-white/85 backdrop-blur-xl">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-3 sm:px-6 lg:px-8">
        <a href="#" className="flex items-center gap-3">
          <span className="grid h-11 w-11 place-items-center rounded-2xl bg-candy-yellow text-candy-ink shadow">
            <PartyPopper size={24} />
          </span>
          <span>
            <span className="block font-display text-lg font-black leading-tight text-candy-ink">
              {business.name}
            </span>
            <span className="hidden text-xs font-bold uppercase tracking-wide text-candy-pink sm:block">
              Fiestas con color
            </span>
          </span>
        </a>

        <nav className="hidden items-center gap-2 md:flex">
          {navItems.map((item) => (
            <a
              key={item.href}
              className="rounded-full px-4 py-2 text-sm font-extrabold text-candy-ink/75 transition hover:bg-candy-yellow hover:text-candy-ink"
              href={item.href}
            >
              {item.label}
            </a>
          ))}
        </nav>

        <div className="hidden items-center gap-3 md:flex">
          <a className="btn-primary" href={getWhatsAppUrl()}>
            <MessageCircle size={19} />
            WhatsApp
          </a>
        </div>

        <button
          className="grid h-11 w-11 place-items-center rounded-2xl bg-candy-pink text-white md:hidden"
          type="button"
          onClick={() => setOpen((value) => !value)}
          aria-label={open ? 'Cerrar menu' : 'Abrir menu'}
        >
          {open ? <X size={22} /> : <Menu size={22} />}
        </button>
      </div>

      {open ? (
        <div className="border-t border-pink-100 bg-white px-4 py-4 md:hidden">
          <nav className="grid gap-2">
            {navItems.map((item) => (
              <a
                key={item.href}
                className="rounded-2xl bg-pink-50 px-4 py-3 font-extrabold text-candy-ink"
                href={item.href}
                onClick={() => setOpen(false)}
              >
                {item.label}
              </a>
            ))}
          </nav>
        </div>
      ) : null}
    </header>
  );
}

function Hero() {
  const [selectedHero, setSelectedHero] = useState(heroImages[0]);
  const thumbnailImages = heroImages.slice(0, 5);

  return (
    <section className="relative isolate overflow-hidden bg-white">
      <DecorativeConfetti />
      <div className="absolute inset-x-0 top-0 -z-10 h-[72%] bg-[linear-gradient(135deg,#fff7ad_0%,#ffd6e9_38%,#c8f7ff_72%,#ddfff0_100%)]" />
      <div className="mx-auto grid min-h-[calc(100vh-76px)] max-w-7xl items-center gap-10 px-4 py-10 sm:px-6 lg:grid-cols-[0.92fr_1.08fr] lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="relative z-10"
        >
          <div className="mb-5 inline-flex items-center gap-2 rounded-full bg-white px-4 py-2 text-sm font-black text-candy-purple shadow">
            <Sparkles size={18} className="text-candy-pink" />
            Piñatas hechas a mano para fiestas inolvidables
          </div>
          <h1 className="font-display text-5xl font-black leading-[0.98] text-candy-ink sm:text-6xl lg:text-7xl">
            {business.name}
          </h1>
          <p className="mt-6 max-w-2xl text-lg font-semibold leading-8 text-candy-ink/75 sm:text-xl">
            {business.tagline} Elige tu personaje, numero o tema favorito y arma una
            celebracion con mucho color.
          </p>
          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <a className="btn-primary justify-center" href={getWhatsAppUrl()}>
              <MessageCircle size={21} />
              Pedir cotizacion
            </a>
            <a className="btn-secondary justify-center" href="#catalogo">
              Ver catalogo
              <ChevronRight size={20} />
            </a>
          </div>
          <div className="mt-8 grid max-w-xl grid-cols-3 gap-3">
            {[
              ['100+', 'fotos reales'],
              [categories.length, 'categorias'],
              ['24h', 'respuesta agil'],
            ].map(([value, label]) => (
              <div key={label} className="rounded-[1.5rem] bg-white/80 p-4 text-center shadow">
                <strong className="block font-display text-2xl font-black text-candy-pink">
                  {value}
                </strong>
                <span className="text-xs font-extrabold uppercase text-candy-ink/60">
                  {label}
                </span>
              </div>
            ))}
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, scale: 0.96 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.7, delay: 0.1 }}
          className="relative"
        >
          {selectedHero ? (
            <div className="relative mx-auto max-w-[640px]">
              <div className="absolute -left-5 top-10 z-10 rounded-[1.5rem] bg-white px-4 py-3 shadow-soft">
                <div className="flex items-center gap-2 text-sm font-black text-candy-ink">
                  <Star className="fill-candy-yellow text-candy-yellow" size={18} />
                  Personalizadas
                </div>
              </div>
              <motion.img
                key={selectedHero.id}
                initial={{ opacity: 0.75, scale: 0.985 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.25 }}
                className="aspect-[4/5] w-full rounded-[2.5rem] object-cover shadow-soft"
                src={selectedHero.src}
                alt={selectedHero.title}
              />
              <div className="absolute -bottom-6 right-2 grid w-[78%] grid-cols-4 gap-2 rounded-[1.75rem] bg-white p-3 shadow-soft sm:right-8">
                {thumbnailImages.map((item) => (
                  <button
                    key={item.id}
                    className={`aspect-square overflow-hidden rounded-2xl border-[3px] transition focus:outline-none focus:ring-4 focus:ring-candy-yellow ${
                      selectedHero.id === item.id
                        ? 'border-candy-pink shadow-pop'
                        : 'border-transparent hover:border-candy-yellow'
                    }`}
                    type="button"
                    onClick={() => setSelectedHero(item)}
                    aria-label={`Mostrar ${item.title}`}
                    aria-pressed={selectedHero.id === item.id}
                  >
                    <img
                      className="h-full w-full object-cover"
                      src={item.src}
                      alt=""
                    />
                  </button>
                ))}
              </div>
            </div>
          ) : null}
        </motion.div>
      </div>
    </section>
  );
}

function CategoryStrip({ activeCategory, onChange }) {
  return (
    <div className="no-scrollbar flex gap-3 overflow-x-auto pb-3">
      <button
        className={`category-pill ${activeCategory === 'TODAS' ? 'category-pill-active' : ''}`}
        type="button"
        onClick={() => onChange('TODAS')}
      >
        Todas
      </button>
      {categories.map((category) => (
        <button
          key={category.id}
          className={`category-pill ${activeCategory === category.id ? 'category-pill-active' : ''}`}
          type="button"
          onClick={() => onChange(category.id)}
        >
          {category.label}
          <span>{category.count}</span>
        </button>
      ))}
    </div>
  );
}

function Catalog() {
  const [activeCategory, setActiveCategory] = useState('TODAS');
  const [query, setQuery] = useState('');
  const [limit, setLimit] = useState(18);

  const filteredItems = useMemo(() => {
    const normalizedQuery = query.trim().toLowerCase();

    return galleryItems.filter((item) => {
      const categoryMatches = activeCategory === 'TODAS' || item.category === activeCategory;
      const queryMatches =
        !normalizedQuery ||
        item.categoryLabel.toLowerCase().includes(normalizedQuery) ||
        item.title.toLowerCase().includes(normalizedQuery);

      return categoryMatches && queryMatches;
    });
  }, [activeCategory, query]);

  const visibleItems = filteredItems.slice(0, limit);

  return (
    <section id="catalogo" className="bg-white py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mb-8 flex flex-col gap-5 lg:flex-row lg:items-end lg:justify-between">
          <div>
            <span className="section-kicker">Catalogo real</span>
            <h2 className="section-title">Explora piñatas por tema</h2>
            <p className="mt-4 max-w-2xl text-base font-semibold leading-7 text-candy-ink/65">
              Encuentra ideas por personaje, numero, tendencia o paquete, y pide una
              version adaptada a tu celebracion.
            </p>
          </div>
          <label className="relative block w-full max-w-md">
            <Search
              className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-candy-purple"
              size={20}
            />
            <input
              className="w-full rounded-full border-2 border-pink-100 bg-white py-4 pl-12 pr-5 font-bold text-candy-ink outline-none transition placeholder:text-candy-ink/35 focus:border-candy-pink"
              type="search"
              placeholder="Buscar por tema..."
              value={query}
              onChange={(event) => {
                setQuery(event.target.value);
                setLimit(18);
              }}
            />
          </label>
        </div>

        <CategoryStrip
          activeCategory={activeCategory}
          onChange={(category) => {
            setActiveCategory(category);
            setLimit(18);
          }}
        />

        <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {visibleItems.map((item) => (
            <MediaCard key={item.id} item={item} />
          ))}
        </div>

        {visibleItems.length < filteredItems.length ? (
          <div className="mt-10 text-center">
            <button
              className="btn-secondary"
              type="button"
              onClick={() => setLimit((value) => value + 18)}
            >
              Cargar mas
              <ChevronRight size={20} />
            </button>
          </div>
        ) : null}
      </div>
    </section>
  );
}

function Services() {
  return (
    <section id="servicios" className="bg-[#fff8fb] py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid gap-10 lg:grid-cols-[0.85fr_1.15fr] lg:items-center">
          <div>
            <span className="section-kicker">Servicios</span>
            <h2 className="section-title">Todo para una fiesta con personalidad</h2>
            <p className="mt-5 text-lg font-semibold leading-8 text-candy-ink/70">
              Desde una piñata de personaje hasta un paquete completo, la idea es
              ayudarte a resolver rapido y con un resultado bonito.
            </p>
          </div>
          <div className="grid gap-5 sm:grid-cols-3">
            {services.map((service) => (
              <article key={service.title} className="rounded-[1.75rem] bg-white p-6 shadow-soft">
                <div className="mb-5 grid h-14 w-14 place-items-center rounded-2xl bg-candy-yellow text-candy-ink">
                  <service.icon size={28} />
                </div>
                <h3 className="font-display text-xl font-black text-candy-ink">{service.title}</h3>
                <p className="mt-3 text-sm font-semibold leading-6 text-candy-ink/65">
                  {service.copy}
                </p>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

function Packages() {
  const packageCategory = categories.find((category) => category.id === 'PAQUETES');
  const packageItems = galleryItems
    .filter((item) => item.category === 'PAQUETES' && item.type === 'image')
    .slice(0, 3);

  return (
    <section id="paquetes" className="bg-white py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid gap-10 lg:grid-cols-[1fr_1fr] lg:items-center">
          <div>
            <span className="section-kicker">Paquetes</span>
            <h2 className="section-title">Arma la fiesta sin complicarte</h2>
            <p className="mt-5 text-lg font-semibold leading-8 text-candy-ink/70">
              Combina piñata, dulces y accesorios segun el numero de invitados. Se puede
              ajustar al presupuesto y al tema de la celebracion.
            </p>
            <div className="mt-7 grid gap-3">
              {['Piñata personalizada', 'Dulces surtidos', 'Decoracion y extras'].map((item) => (
                <div key={item} className="flex items-center gap-3 font-extrabold text-candy-ink">
                  <span className="grid h-9 w-9 place-items-center rounded-full bg-candy-mint">
                    <Gift size={18} />
                  </span>
                  {item}
                </div>
              ))}
            </div>
            <a
              className="btn-primary mt-8"
              href={getWhatsAppUrl('Hola, quiero informacion sobre paquetes para fiesta.')}
            >
              <MessageCircle size={21} />
              Cotizar paquete
            </a>
          </div>
          <div className="grid gap-4 sm:grid-cols-3">
            {packageItems.map((item, index) => (
              <img
                key={item.id}
                className={`h-full min-h-[260px] rounded-[2rem] object-cover shadow-soft ${
                  index === 1 ? 'sm:mt-12' : ''
                }`}
                src={item.src}
                alt={item.title}
              />
            ))}
            {!packageItems.length && packageCategory?.cover ? (
              <img
                className="rounded-[2rem] object-cover shadow-soft"
                src={packageCategory.cover}
                alt="Paquete de fiesta"
              />
            ) : null}
          </div>
        </div>
      </div>
    </section>
  );
}

function Process() {
  return (
    <section className="bg-[linear-gradient(135deg,#35b9f6_0%,#8d5cf6_100%)] py-20 text-white">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mb-10 max-w-3xl">
          <span className="inline-flex rounded-full bg-white/18 px-4 py-2 text-sm font-black">
            Proceso
          </span>
          <h2 className="mt-5 font-display text-4xl font-black sm:text-5xl">
            Pedir tu piñata es directo y claro
          </h2>
        </div>
        <div className="grid gap-4 md:grid-cols-4">
          {steps.map((step, index) => (
            <article key={step} className="rounded-[1.75rem] bg-white/14 p-6 backdrop-blur">
              <strong className="grid h-12 w-12 place-items-center rounded-2xl bg-candy-yellow font-display text-xl font-black text-candy-ink">
                {index + 1}
              </strong>
              <p className="mt-5 text-lg font-extrabold leading-7">{step}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

function Contact() {
  return (
    <section id="contacto" className="relative overflow-hidden bg-[#fff8df] py-20">
      <DecorativeConfetti />
      <div className="relative mx-auto max-w-5xl px-4 text-center sm:px-6 lg:px-8">
        <div className="mx-auto mb-6 grid h-16 w-16 place-items-center rounded-3xl bg-candy-pink text-white shadow-pop">
          <HeartHandshake size={31} />
        </div>
        <span className="section-kicker">Contacto</span>
        <h2 className="section-title mx-auto max-w-3xl">Listos para planear tu proxima fiesta</h2>
        <p className="mx-auto mt-5 max-w-2xl text-lg font-semibold leading-8 text-candy-ink/70">
          Manda un mensaje con tu fecha, tema, tamano aproximado y una imagen de referencia
          si ya tienes una idea.
        </p>
        <div className="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row">
          <a className="btn-primary justify-center" href={getWhatsAppUrl()}>
            <MessageCircle size={22} />
            Escribir por WhatsApp
          </a>
          <a className="btn-secondary justify-center" href="#catalogo">
            <CakeSlice size={20} />
            Volver al catalogo
          </a>
        </div>
      </div>
    </section>
  );
}

function Footer() {
  return (
    <footer className="bg-candy-ink px-4 py-8 text-white sm:px-6 lg:px-8">
      <div className="mx-auto flex max-w-7xl flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <strong className="font-display text-xl font-black">{business.name}</strong>
          <p className="mt-1 text-sm font-semibold text-white/65">{business.location}</p>
        </div>
        <div className="text-sm font-semibold text-white/65 sm:text-right">
          <p>{business.hours}</p>
          <p>Tel. {business.phone}</p>
        </div>
      </div>
    </footer>
  );
}

export default function App() {
  return (
    <>
      <Header />
      <main>
        <Hero />
        <Services />
        <Catalog />
        <Packages />
        <Process />
        <Contact />
      </main>
      <Footer />
    </>
  );
}
