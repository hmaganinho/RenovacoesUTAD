import { useState, useEffect } from "react";
import {
  Home,
  Zap,
  Droplets,
  Hammer,
  Paintbrush,
  Wrench,
  LayoutGrid,
  ChefHat,
  ChevronLeft,
  ChevronRight,
  Star,
  MapPin,
  Phone,
  Mail,
  Clock,
  Menu,
  X,
  Instagram,
  Linkedin,
  ArrowDown,
  ExternalLink,
  Plus,
} from "lucide-react";
import { motion, AnimatePresence } from "motion/react";

// ─── Data ─────────────────────────────────────────────────────────────────────

const NAV_LINKS = [
  { label: "Início", href: "#inicio" },
  { label: "Portfolio", href: "#portfolio" },
  { label: "Serviços", href: "#servicos" },
  { label: "Testemunhos", href: "#testemunhos" },
  { label: "Contactos", href: "#contactos" },
  { label: "FAQs", href: "#faqs" },
];

const SERVICES = [
  {
    icon: <Home size={26} />,
    title: "Remodelação Integral",
    description:
      "Transformamos completamente a sua habitação, do projeto à entrega de chaves com rigor e pontualidade.",
  },
  {
    icon: <Zap size={26} />,
    title: "Eletricidade",
    description:
      "Instalações elétricas certificadas — quadros elétricos, automatismos e domótica de última geração.",
  },
  {
    icon: <Droplets size={26} />,
    title: "Canalização",
    description:
      "Redes de água e saneamento com materiais de primeira qualidade e garantia de estanqueidade.",
  },
  {
    icon: <Hammer size={26} />,
    title: "Carpintaria",
    description:
      "Móveis, portas e revestimentos em madeira executados por artesãos com décadas de experiência.",
  },
  {
    icon: <Paintbrush size={26} />,
    title: "Pintura",
    description:
      "Acabamentos interiores e exteriores com tintas premium de longa duração e técnicas de excelência.",
  },
  {
    icon: <Wrench size={26} />,
    title: "Pichelaria",
    description:
      "Sistemas de aquecimento, energia solar e instalações a gás com rigor técnico e certificação.",
  },
  {
    icon: <LayoutGrid size={26} />,
    title: "Aplicação de Cerâmica",
    description:
      "Revestimentos em cerâmica, porcelânica e mosaico aplicados com perfeição milimétrica.",
  },
  {
    icon: <ChefHat size={26} />,
    title: "Cozinhas",
    description:
      "Cozinhas de design personalizadas, do projeto de arquitetura à instalação e acabamento final.",
  },
];

const PORTFOLIO = [
  {
    image:
      "https://images.unsplash.com/photo-1682888813913-e13f18692019?w=800&h=700&fit=crop&auto=format",
    title: "Cozinha em Mármore",
    category: "Cozinhas",
    tall: true,
  },
  {
    image:
      "https://images.unsplash.com/photo-1704040686510-b747ff423ebb?w=800&h=560&fit=crop&auto=format",
    title: "Sala Contemporânea",
    category: "Remodelação Integral",
    tall: false,
  },
  {
    image:
      "https://images.unsplash.com/photo-1521783593447-5702b9bfd267?w=800&h=560&fit=crop&auto=format",
    title: "Casa de Banho Spa",
    category: "Aplicação de Cerâmica",
    tall: false,
  },
  {
    image:
      "https://images.unsplash.com/photo-1628745277862-bc0b2d68c50c?w=800&h=560&fit=crop&auto=format",
    title: "Bancada Nórdica",
    category: "Cozinhas",
    tall: false,
  },
  {
    image:
      "https://images.unsplash.com/photo-1749703977772-4008c36ba7c9?w=800&h=700&fit=crop&auto=format",
    title: "Sala Eclética",
    category: "Pintura & Acabamentos",
    tall: true,
  },
  {
    image:
      "https://images.unsplash.com/photo-1564540579594-0930edb6de43?w=800&h=560&fit=crop&auto=format",
    title: "Banho Duplo Premium",
    category: "Remodelação Integral",
    tall: false,
  },
];

const TESTIMONIALS = [
  {
    text: "A Obras & Memórias superou todas as expectativas. A remodelação da nossa cozinha ficou absolutamente perfeita, dentro do prazo e do orçamento acordado. Recomendamos sem hesitar.",
    name: "Ana Rita Ferreira",
    role: "Cliente — Lisboa",
    type: "Cliente" as const,
  },
  {
    text: "Trabalhamos em parceria com esta empresa há três anos. O profissionalismo, a pontualidade e a qualidade dos acabamentos são consistentemente excelentes. Uma referência no mercado.",
    name: "João Paulo Mendes",
    role: "Diretor — ArchiPortugal Lda",
    type: "Parceiro" as const,
  },
  {
    text: "A minha vivenda no Algarve foi remodelada integralmente em apenas 4 meses. A equipa foi incrivelmente organizada e o resultado final é digno de revista de arquitetura.",
    name: "Margarida Santos",
    role: "Cliente — Faro",
    type: "Cliente" as const,
  },
  {
    text: "Fornecemos materiais cerâmicos para vários projetos desta empresa. O rigor técnico e o respeito pelas especificações são exemplares. Uma parceria que nos orgulha.",
    name: "Carlos Rodrigues",
    role: "Gestor Comercial — CerâmicasPT",
    type: "Parceiro" as const,
  },
  {
    text: "Desde o primeiro contacto até à entrega final, senti que estava em boas mãos. A comunicação foi clara e o trabalho impecável. A casa dos meus sonhos tornou-se realidade.",
    name: "Sofia Almeida",
    role: "Cliente — Porto",
    type: "Cliente" as const,
  },
];

const FAQS = [
  {
    q: "Quanto tempo demora uma remodelação integral?",
    a: "O prazo varia consoante a dimenso e complexidade do projeto. Uma remodelação integral de um apartamento T3 demora tipicamente entre 2 a 4 meses. Antes do início da obra, elaboramos um planeamento detalhado com cronograma de execução e marcos de entrega.",
  },
  {
    q: "Como é feito o orçamento?",
    a: "O orçamento é elaborado gratuitamente após visita técnica ao local. Apresentamos um documento detalhado com todas as fases da obra, materiais a utilizar, mão-de-obra e condições de pagamento. Não existem surpresas no final — o que está no orçamento é o que se paga.",
  },
  {
    q: "A empresa trata das licenças e permissos?",
    a: "Sim. Apoiamos os nossos clientes em todos os processos administrativos, incluindo o pedido de licenças de obras junto das Câmaras Municipais, sempre que necessário. Trabalhamos com arquitetos e engenheiros parceiros devidamente certificados.",
  },
  {
    q: "Que garantias são dadas após a obra?",
    a: "Oferecemos garantia de 5 anos sobre todos os trabalhos realizados, de acordo com o Decreto-Lei n.º 84/2021. Em caso de anomalia detetada, deslocamo-nos ao local no prazo máximo de 48 horas úteis sem qualquer custo adicional.",
  },
  {
    q: "Trabalham em todo o país?",
    a: "Sim, prestamos serviços em todo o território nacional, incluindo ilhas. Para projetos fora da região de Lisboa e Vale do Tejo, aplicamos um valor de deslocaão que é sempre comunicado antecipadamente no orçamento.",
  },
  {
    q: "Como posso acompanhar o progresso da obra?",
    a: "Disponibilizamos a cada cliente um gestor de obra dedicado e acesso a uma plataforma digital onde pode acompanhar o progresso em tempo real, ver fotografias das fases e comunicar diretamente com a equipa.",
  },
  {
    q: "Quais são as condições de pagamento?",
    a: "Trabalhamos habitualmente com pagamentos faseados: 30% na assinatura do contrato, 40% a meio da obra conforme milestones acordados, e 30% na entrega final após inspeção. Aceitamos transferência bancária e cheque.",
  },
  {
    q: "Posso continuar a viver em casa durante as obras?",
    a: "Depende da dimensão da intervenção. Para remodelações parciais é geralmente possível. Para remodelações integrais, recomendamos a saída temporária por razões de segurança e conforto. Esta questão é sempre discutida e planeada antecipadamente.",
  },
];

// ─── Shared Utilities ─────────────────────────────────────────────────────────

function scrollTo(href: string) {
  const el = document.querySelector(href);
  if (el) el.scrollIntoView({ behavior: "smooth" });
}

function FadeUp({
  children,
  delay = 0,
  className = "",
}: {
  children: React.ReactNode;
  delay?: number;
  className?: string;
}) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 28 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-50px" }}
      transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1], delay }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

function SectionLabel({ children, light = false }: { children: React.ReactNode; light?: boolean }) {
  return (
    <p
      className={`text-[11px] font-semibold tracking-[0.22em] uppercase mb-4 ${
        light ? "text-[#C8956C]" : "text-[#C8956C]"
      }`}
    >
      {children}
    </p>
  );
}

function PinterestIcon({ size = 18 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M12 0C5.373 0 0 5.373 0 12c0 5.084 3.163 9.426 7.627 11.174-.105-.949-.2-2.405.042-3.441.218-.937 1.407-5.965 1.407-5.965s-.359-.719-.359-1.782c0-1.668.967-2.914 2.171-2.914 1.023 0 1.518.769 1.518 1.69 0 1.029-.655 2.568-.994 3.995-.283 1.194.599 2.169 1.777 2.169 2.133 0 3.772-2.249 3.772-5.495 0-2.873-2.064-4.882-5.012-4.882-3.414 0-5.418 2.561-5.418 5.207 0 1.031.397 2.138.893 2.738a.36.36 0 0 1 .083.345l-.333 1.36c-.053.22-.174.267-.402.161-1.499-.698-2.436-2.889-2.436-4.649 0-3.785 2.75-7.262 7.929-7.262 4.163 0 7.398 2.967 7.398 6.931 0 4.136-2.607 7.464-6.227 7.464-1.216 0-2.359-.632-2.75-1.378l-.748 2.853c-.271 1.043-1.002 2.35-1.492 3.146C9.57 23.812 10.763 24 12 24c6.627 0 12-5.373 12-12S18.627 0 12 0z" />
    </svg>
  );
}

// ─── Navbar ───────────────────────────────────────────────────────────────────

function Navbar() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handle = () => setScrolled(window.scrollY > 64);
    window.addEventListener("scroll", handle, { passive: true });
    return () => window.removeEventListener("scroll", handle);
  }, []);

  const handleLink = (href: string) => {
    setOpen(false);
    scrollTo(href);
  };

  return (
    <header
      className={`fixed top-0 inset-x-0 z-50 transition-all duration-300 ${
        scrolled || open
          ? "bg-[#F5F2EE]/96 backdrop-blur-sm border-b border-[rgba(28,28,28,0.08)]"
          : "bg-transparent"
      }`}
    >
      <div className="max-w-7xl mx-auto px-6 lg:px-10 h-20 flex items-center justify-between">
        {/* Logo */}
        <button
          onClick={() => scrollTo("#inicio")}
          className={`font-display text-xl font-bold tracking-tight transition-colors ${
            scrolled || open ? "text-[#1C1C1C]" : "text-white"
          }`}
        >
          Obras<span className="text-[#C8956C]">&</span>Memórias
        </button>

        {/* Desktop nav */}
        <nav className="hidden md:flex items-center gap-7">
          {NAV_LINKS.map((l) => (
            <button
              key={l.href}
              onClick={() => handleLink(l.href)}
              className={`text-[13px] font-medium tracking-wide transition-colors hover:text-[#C8956C] ${
                scrolled ? "text-[#1C1C1C]" : "text-white/85"
              }`}
            >
              {l.label}
            </button>
          ))}
          <button
            onClick={() => handleLink("#contactos")}
            className="ml-2 text-[13px] font-semibold px-5 py-2.5 bg-[#C8956C] text-white rounded-sm hover:bg-[#b8825a] transition-colors"
          >
            Contacte-nos
          </button>
        </nav>

        {/* Mobile hamburger */}
        <button
          onClick={() => setOpen(!open)}
          aria-label="Abrir menu"
          className={`md:hidden p-2 transition-colors ${
            scrolled || open ? "text-[#1C1C1C]" : "text-white"
          }`}
        >
          {open ? <X size={22} /> : <Menu size={22} />}
        </button>
      </div>

      {/* Mobile drawer */}
      <AnimatePresence>
        {open && (
          <motion.nav
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.28, ease: "easeInOut" }}
            className="md:hidden overflow-hidden bg-[#F5F2EE] border-t border-[rgba(28,28,28,0.08)]"
          >
            <div className="flex flex-col px-6 py-5 gap-1">
              {NAV_LINKS.map((l) => (
                <button
                  key={l.href}
                  onClick={() => handleLink(l.href)}
                  className="text-left py-3 text-[15px] font-medium text-[#1C1C1C] hover:text-[#C8956C] border-b border-[rgba(28,28,28,0.07)] transition-colors last:border-0"
                >
                  {l.label}
                </button>
              ))}
              <button
                onClick={() => handleLink("#contactos")}
                className="mt-4 py-3 text-sm font-semibold bg-[#C8956C] text-white rounded-sm hover:bg-[#b8825a] transition-colors"
              >
                Contacte-nos
              </button>
            </div>
          </motion.nav>
        )}
      </AnimatePresence>
    </header>
  );
}

// ─── Hero ────────────────────────────────────────────────────────────────────

function Hero() {
  return (
    <section id="inicio" className="relative h-screen min-h-[640px] flex items-center overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0 bg-[#2A2318]">
        <img
          src="https://images.unsplash.com/photo-1752119491943-69bbabe34436?w=1920&h=1080&fit=crop&auto=format"
          alt="Sala de estar renovada com acabamentos modernos e luz natural"
          className="w-full h-full object-cover opacity-70"
        />
      </div>

      {/* Gradient: strong on left, fading right */}
      <div className="absolute inset-0 bg-gradient-to-r from-[#1C1C1C]/92 via-[#1C1C1C]/55 to-[#1C1C1C]/10" />
      <div className="absolute inset-0 bg-gradient-to-t from-[#1C1C1C]/40 via-transparent to-transparent" />

      {/* Content - lowered with pt-24 to avoid menu overlap */}
      <div className="relative z-10 max-w-7xl mx-auto px-6 lg:px-10 w-full pt-24">
        <div className="max-w-[620px]">
          <motion.p
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.25 }}
            className="text-[11px] font-semibold tracking-[0.28em] uppercase text-[#C8956C] mb-6"
          >
            Construção &amp; Remodelação de Excelência · Norte
          </motion.p>

          <motion.h1
            initial={{ opacity: 0, y: 32 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.4, ease: [0.22, 1, 0.36, 1] }}
            className="font-display text-5xl md:text-6xl lg:text-[72px] font-bold text-white leading-[1.08] mb-6 tracking-tight"
          >
            Transformamos{" "}
            <span className="italic font-normal text-[#DEBA9E]">Casas.</span>
            <br />
            Construímos
            <br />
            Memórias.
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65, delay: 0.6 }}
            className="text-[17px] font-light text-white/70 leading-relaxed mb-10 max-w-[480px]"
          >
            Especialistas em remodelação integral e construção com mais de 15 anos de
            experiência. Qualidade artesanal, prazos cumpridos, resultados que duram.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.75 }}
            className="flex flex-wrap gap-4"
          >
            <button
              onClick={() => scrollTo("#portfolio")}
              className="px-10 py-4 bg-[#C8956C] text-white font-bold text-[14px] tracking-widest uppercase rounded-sm hover:bg-[#b8825a] transition-all duration-200 hover:shadow-xl hover:shadow-[#C8956C]/30 hover:scale-[1.02]"
            >
              Ver Portfolio
            </button>
          </motion.div>

          {/* Stats row */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.7, delay: 1 }}
            className="flex gap-10 mt-16 pt-10 border-t border-white/12"
          >
            {[
              { num: "15+", label: "Anos de experiência" },
              { num: "620+", label: "Obras concluídas" },
              { num: "98%", label: "Clientes satisfeitos" },
            ].map((s) => (
              <div key={s.label}>
                <p className="font-display text-3xl font-bold text-white">{s.num}</p>
                <p className="text-[11px] text-white/50 mt-1 tracking-wide">{s.label}</p>
              </div>
            ))}
          </motion.div>
        </div>
      </div>

      {/* Scroll indicator */}
      <div className="absolute bottom-9 left-1/2 -translate-x-1/2 z-10 flex flex-col items-center gap-2">
        <span className="text-[10px] tracking-[0.2em] uppercase text-white/45 font-light">
          Explorar
        </span>
        <motion.button
          onClick={() => scrollTo("#portfolio")}
          animate={{ y: [0, 7, 0] }}
          transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
          className="text-white/45 hover:text-white/80 transition-colors"
          aria-label="Scroll para baixo"
        >
          <ArrowDown size={17} />
        </motion.button>
      </div>
    </section>
  );
}

// ─── Portfolio & Services ─────────────────────────────────────────────────────

function PortfolioServices() {
  return (
    <section className="py-28 bg-[#F5F2EE]">
      {/* Portfolio */}
      <div id="portfolio" className="max-w-7xl mx-auto px-6 lg:px-10 mb-28">
        <FadeUp className="mb-14">
          <SectionLabel>Portfolio</SectionLabel>
          <h2 className="font-display text-4xl md:text-[52px] font-bold text-[#1C1C1C] leading-[1.1] tracking-tight">
            Projetos que falam
            <br />
            <span className="italic font-normal">por si mesmos</span>
          </h2>
        </FadeUp>

        {/* Masonry-style grid */}
        <FadeUp delay={0.1}>
          <div
            className="grid grid-cols-1 md:grid-cols-3 gap-4"
            style={{ gridAutoRows: "276px" }}
          >
            {PORTFOLIO.map((item, i) => (
              <div
                key={i}
                className={`group relative overflow-hidden rounded-sm bg-[#E8E4DE] ${
                  item.tall ? "md:row-span-2" : ""
                }`}
              >
                <img
                  src={item.image}
                  alt={item.title}
                  className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.06]"
                />
                {/* Persistent subtle vignette */}
                <div className="absolute inset-0 bg-gradient-to-t from-[#1C1C1C]/50 via-transparent to-transparent" />
                {/* Hover overlay */}
                <div className="absolute inset-0 bg-[#1C1C1C]/60 opacity-0 group-hover:opacity-100 transition-opacity duration-500 flex items-end p-6">
                  <div>
                    <p className="text-[10px] font-semibold tracking-[0.2em] uppercase text-[#C8956C] mb-2">
                      {item.category}
                    </p>
                    <h3 className="font-display text-xl font-bold text-white">
                      {item.title}
                    </h3>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </FadeUp>
      </div>

      {/* Services */}
      <div id="servicos" className="max-w-7xl mx-auto px-6 lg:px-10">
        <FadeUp className="mb-14">
          <SectionLabel>Serviços</SectionLabel>
          <h2 className="font-display text-4xl md:text-[52px] font-bold text-[#1C1C1C] leading-[1.1] tracking-tight">
            O que fazemos
            <br />
            <span className="italic font-normal">com maestria</span>
          </h2>
        </FadeUp>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {SERVICES.map((s, i) => (
            <FadeUp key={i} delay={i * 0.055}>
              <div className="group border border-[rgba(28,28,28,0.11)] bg-white p-7 rounded-sm hover:-translate-y-1.5 hover:shadow-lg hover:shadow-[rgba(28,28,28,0.07)] transition-all duration-300 h-full flex flex-col">
                <div className="text-[#C8956C] mb-5 transition-transform duration-300 group-hover:scale-110 origin-left">
                  {s.icon}
                </div>
                <h3 className="font-display text-[17px] font-semibold text-[#1C1C1C] mb-3 leading-snug">
                  {s.title}
                </h3>
                <p className="text-[13px] text-[#6B6560] leading-relaxed flex-1">{s.description}</p>
              </div>
            </FadeUp>
          ))}
        </div>
      </div>
    </section>
  );
}

// ─── Testimonials ────────────────────────────────────────────────────────────

function Testimonials() {
  const [idx, setIdx] = useState(0);
  const [visible, setVisible] = useState(3);

  useEffect(() => {
    const update = () => {
      const w = window.innerWidth;
      setVisible(w < 768 ? 1 : w < 1100 ? 2 : 3);
    };
    update();
    window.addEventListener("resize", update, { passive: true });
    return () => window.removeEventListener("resize", update);
  }, []);

  useEffect(() => {
    setIdx(0);
  }, [visible]);

  const maxIdx = TESTIMONIALS.length - visible;

  return (
    <section id="testemunhos" className="py-28 bg-[#1C1C1C] overflow-hidden">
      <div className="max-w-7xl mx-auto px-6 lg:px-10">
        <FadeUp>
          <div className="flex flex-wrap items-end justify-between gap-8 mb-14">
            <div>
              <SectionLabel>Testemunhos</SectionLabel>
              <h2 className="font-display text-4xl md:text-[52px] font-bold text-white leading-[1.1] tracking-tight">
                O que dizem
                <br />
                <span className="italic font-normal text-[#C8956C]">de nós</span>
              </h2>
            </div>
            <div className="flex gap-3">
              <button
                onClick={() => setIdx((i) => Math.max(i - 1, 0))}
                disabled={idx === 0}
                aria-label="Anterior"
                className="w-12 h-12 border border-white/18 flex items-center justify-center text-white/55 hover:border-[#C8956C] hover:text-[#C8956C] transition-all duration-200 rounded-sm disabled:opacity-25 disabled:pointer-events-none"
              >
                <ChevronLeft size={19} />
              </button>
              <button
                onClick={() => setIdx((i) => Math.min(i + 1, maxIdx))}
                disabled={idx >= maxIdx}
                aria-label="Próximo"
                className="w-12 h-12 border border-white/18 flex items-center justify-center text-white/55 hover:border-[#C8956C] hover:text-[#C8956C] transition-all duration-200 rounded-sm disabled:opacity-25 disabled:pointer-events-none"
              >
                <ChevronRight size={19} />
              </button>
            </div>
          </div>
        </FadeUp>

        {/* Carousel track */}
        <div className="overflow-hidden">
          <motion.div
            animate={{ x: `-${idx * (100 / TESTIMONIALS.length)}%` }}
            transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
            className="flex"
            style={{ width: `${(TESTIMONIALS.length / visible) * 100}%` }}
          >
            {TESTIMONIALS.map((t, i) => (
              <div
                key={i}
                style={{ width: `${100 / TESTIMONIALS.length}%` }}
                className="px-2.5"
              >
                <div className="bg-[#242220] border border-white/[0.07] p-8 h-full rounded-sm flex flex-col">
                  {/* Stars */}
                  <div className="flex gap-1 mb-6">
                    {Array.from({ length: 5 }).map((_, j) => (
                      <Star key={j} size={13} className="fill-[#C8956C] text-[#C8956C]" />
                    ))}
                  </div>
                  {/* Quote */}
                  <span className="font-display text-[56px] text-[#C8956C] leading-none select-none mb-2">
                    "
                  </span>
                  <p className="text-[13.5px] text-white/72 leading-[1.75] flex-1 mb-7">
                    {t.text}
                  </p>
                  <div className="border-t border-white/[0.09] pt-5 flex items-start justify-between gap-4">
                    <div>
                      <p className="font-semibold text-white text-[13px]">{t.name}</p>
                      <p className="text-white/45 text-[11px] mt-0.5">{t.role}</p>
                    </div>
                    <span
                      className={`shrink-0 text-[10px] font-semibold tracking-widest uppercase px-3 py-1 rounded-full mt-0.5 ${
                        t.type === "Cliente"
                          ? "bg-[#C8956C]/14 text-[#C8956C]"
                          : "bg-white/8 text-white/50"
                      }`}
                    >
                      {t.type}
                    </span>
                  </div>
                </div>
              </div>
            ))}
          </motion.div>
        </div>

        {/* Dot indicators */}
        <div className="flex justify-center gap-2 mt-8">
          {Array.from({ length: maxIdx + 1 }).map((_, i) => (
            <button
              key={i}
              onClick={() => setIdx(i)}
              aria-label={`Ir para testemunho ${i + 1}`}
              className={`h-[3px] rounded-full transition-all duration-300 ${
                i === idx ? "w-8 bg-[#C8956C]" : "w-2 bg-white/20"
              }`}
            />
          ))}
        </div>
      </div>
    </section>
  );
}

// ─── Contact ──────────────────────────────────────────────────────────────────

function Contact() {
  const [form, setForm] = useState({
    nome: "",
    email: "",
    assunto: "",
    mensagem: "",
    localizacao: "",
    horario: "",
  });

  const handle = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>
  ) => setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));

  const submit = (e: React.FormEvent) => e.preventDefault();

  const fieldCls =
    "w-full border border-[rgba(28,28,28,0.15)] bg-[#FAF8F5] px-4 py-3 text-[13.5px] text-[#1C1C1C] placeholder:text-[#B0A89E] rounded-sm outline-none focus:border-[#C8956C] focus:ring-2 focus:ring-[#C8956C]/15 transition-all duration-200";

  const INFO = [
    {
      icon: <MapPin size={17} />,
      label: "Morada",
      value: "Rua das Flores, 42 — 2.º Dto\n1200-195 Lisboa, Portugal",
    },
    {
      icon: <Phone size={17} />,
      label: "Telefone",
      value: "+351 213 456 789\n+351 910 234 567",
    },
    { icon: <Mail size={17} />, label: "Email", value: "geral@obrasmemorias.pt" },
    {
      icon: <Clock size={17} />,
      label: "Horário",
      value: "Seg – Sex: 08h00 – 18h00\nSábado: 09h00 – 13h00",
    },
  ];

  return (
    <section id="contactos" className="py-28 bg-[#F5F2EE]">
      <div className="max-w-7xl mx-auto px-6 lg:px-10">
        <FadeUp className="mb-14">
          <SectionLabel>Contactos</SectionLabel>
          <h2 className="font-display text-4xl md:text-[52px] font-bold text-[#1C1C1C] leading-[1.1] tracking-tight">
            Fale connosco!
          </h2>
        </FadeUp>

        <div className="grid grid-cols-1 lg:grid-cols-[30%_1fr] gap-10 xl:gap-14">
          {/* Info column - LEFT SIDE (30%) */}
          <FadeUp>
            <div className="flex flex-col h-full">
              <div className="space-y-6 mb-8">
                {INFO.map((item) => (
                  <div key={item.label} className="flex gap-3.5 items-start">
                    <div className="w-9 h-9 rounded-sm bg-[#C8956C]/10 flex items-center justify-center text-[#C8956C] shrink-0">
                      {item.icon}
                    </div>
                    <div>
                      <p className="text-[10px] font-semibold tracking-[0.18em] uppercase text-[#A09890] mb-1">
                        {item.label}
                      </p>
                      <p className="text-[13px] text-[#1C1C1C] leading-relaxed whitespace-pre-line">
                        {item.value}
                      </p>
                    </div>
                  </div>
                ))}
              </div>

              {/* Map placeholder */}
              <div className="relative h-56 bg-[#E8E4DE] rounded-sm overflow-hidden border border-[rgba(28,28,28,0.1)] flex-1 min-h-[224px]">
                {/* Grid lines decoration */}
                <svg
                  className="absolute inset-0 w-full h-full opacity-25"
                  xmlns="http://www.w3.org/2000/svg"
                >
                  <defs>
                    <pattern id="mapgrid" width="36" height="36" patternUnits="userSpaceOnUse">
                      <path d="M 36 0 L 0 0 0 36" fill="none" stroke="#6B6560" strokeWidth="0.5" />
                    </pattern>
                  </defs>
                  <rect width="100%" height="100%" fill="url(#mapgrid)" />
                </svg>
                {/* Faux street lines */}
                <svg className="absolute inset-0 w-full h-full opacity-20" xmlns="http://www.w3.org/2000/svg">
                  <line x1="30%" y1="0" x2="45%" y2="100%" stroke="#6B6560" strokeWidth="6" />
                  <line x1="0" y1="55%" x2="100%" y2="42%" stroke="#6B6560" strokeWidth="6" />
                  <line x1="60%" y1="0" x2="75%" y2="100%" stroke="#6B6560" strokeWidth="4" />
                </svg>
                <div className="absolute inset-0 flex flex-col items-center justify-center gap-2">
                  <MapPin size={28} className="text-[#C8956C]" />
                  <p className="text-[13px] font-medium text-[#1C1C1C]">Lisboa, Portugal</p>
                  <p className="text-[11px] text-[#A09890]">Rua das Flores, 42</p>
                </div>
              </div>
            </div>
          </FadeUp>

          {/* Form column - RIGHT SIDE (70%) */}
          <FadeUp delay={0.15}>
            <form
              onSubmit={submit}
              className="bg-white border border-[rgba(28,28,28,0.09)] rounded-sm p-8 space-y-5 h-full flex flex-col"
            >
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                <div>
                  <label className="block text-[10px] font-semibold tracking-[0.17em] uppercase text-[#1C1C1C] mb-2">
                    Nome Completo
                  </label>
                  <input
                    type="text"
                    name="nome"
                    value={form.nome}
                    onChange={handle}
                    placeholder="João Silva"
                    required
                    className={fieldCls}
                  />
                </div>
                <div>
                  <label className="block text-[10px] font-semibold tracking-[0.17em] uppercase text-[#1C1C1C] mb-2">
                    Email
                  </label>
                  <input
                    type="email"
                    name="email"
                    value={form.email}
                    onChange={handle}
                    placeholder="joao@email.com"
                    required
                    className={fieldCls}
                  />
                </div>
              </div>

              <div>
                <label className="block text-[10px] font-semibold tracking-[0.17em] uppercase text-[#1C1C1C] mb-2">
                  Assunto
                </label>
                <input
                  type="text"
                  name="assunto"
                  value={form.assunto}
                  onChange={handle}
                  placeholder="Remodelação de apartamento T3"
                  required
                  className={fieldCls}
                />
              </div>

              <div className="flex-1">
                <label className="block text-[10px] font-semibold tracking-[0.17em] uppercase text-[#1C1C1C] mb-2">
                  Mensagem
                </label>
                <textarea
                  name="mensagem"
                  value={form.mensagem}
                  onChange={handle}
                  placeholder="Descreva o seu projeto, dimensão, prazo pretendido..."
                  rows={5}
                  required
                  className={`${fieldCls} resize-none h-full min-h-[120px]`}
                />
              </div>

              <div>
                <label className="block text-[10px] font-semibold tracking-[0.17em] uppercase text-[#1C1C1C] mb-2">
                  Localização da Obra
                </label>
                <input
                  type="text"
                  name="localizacao"
                  value={form.localizacao}
                  onChange={handle}
                  placeholder="Cidade / Morada aproximada"
                  className={fieldCls}
                />
              </div>

              <div>
                <label className="block text-[10px] font-semibold tracking-[0.17em] uppercase text-[#1C1C1C] mb-2">
                  Melhor Hora para Contacto
                </label>
                <select
                  name="horario"
                  value={form.horario}
                  onChange={handle}
                  className={`${fieldCls} cursor-pointer`}
                >
                  <option value="">Selecione um horário</option>
                  <option value="manha">Manhã (08h00 – 12h00)</option>
                  <option value="tarde">Tarde (12h00 – 17h00)</option>
                  <option value="fim-tarde">Fim de tarde (17h00 – 19h00)</option>
                  <option value="qualquer">Qualquer hora</option>
                </select>
              </div>

              <button
                type="submit"
                className="w-full py-4 bg-[#C8956C] text-white font-semibold text-[13px] tracking-widest uppercase rounded-sm hover:bg-[#b8825a] transition-all duration-200 hover:shadow-md mt-1"
              >
                Enviar Mensagem
              </button>
            </form>
          </FadeUp>
        </div>
      </div>
    </section>
  );
}

// ─── FAQ ─────────────────────────────────────────────────────────────────────

function FAQ() {
  const [open, setOpen] = useState<number | null>(null);

  return (
    <section id="faqs" className="py-28 bg-[#EAE6E0]">
      <div className="max-w-3xl mx-auto px-6 lg:px-10">
        <FadeUp className="text-center mb-14">
          <SectionLabel>FAQs</SectionLabel>
          <h2 className="font-display text-4xl md:text-[52px] font-bold text-[#1C1C1C] leading-[1.1] tracking-tight">
            Perguntas{" "}
            <span className="italic font-normal">Frequentes</span>
          </h2>
          <p className="text-[#6B6560] text-[14.5px] leading-relaxed mt-5 max-w-lg mx-auto">
            Respondemos às dúvidas mais comuns. Não encontra o que procura?{" "}
            <button
              onClick={() => scrollTo("#contactos")}
              className="text-[#C8956C] underline underline-offset-2 hover:text-[#b8825a] transition-colors"
            >
              Contacte-nos
            </button>
            .
          </p>
        </FadeUp>

        <div className="space-y-2.5">
          {FAQS.map((item, i) => {
            const isOpen = open === i;
            return (
              <FadeUp key={i} delay={i * 0.04}>
                <div
                  className={`rounded-sm border overflow-hidden transition-all duration-200 ${
                    isOpen
                      ? "border-[#C8956C]/35 bg-white shadow-sm"
                      : "border-[rgba(28,28,28,0.11)] bg-white/75"
                  }`}
                >
                  <button
                    onClick={() => setOpen(isOpen ? null : i)}
                    className="w-full flex items-center justify-between px-6 py-5 text-left gap-6"
                  >
                    <span className="font-medium text-[13.5px] text-[#1C1C1C] leading-snug">
                      {item.q}
                    </span>
                    <span
                      className={`shrink-0 w-7 h-7 flex items-center justify-center rounded-full border transition-all duration-300 ${
                        isOpen
                          ? "border-[#C8956C] text-[#C8956C] bg-[#C8956C]/10 rotate-45"
                          : "border-[rgba(28,28,28,0.2)] text-[#4A4540]"
                      }`}
                    >
                      <Plus size={13} />
                    </span>
                  </button>

                  <AnimatePresence initial={false}>
                    {isOpen && (
                      <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: "auto", opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
                        className="overflow-hidden"
                      >
                        <div className="px-6 pb-6">
                          <div className="h-px bg-[rgba(28,28,28,0.07)] mb-4" />
                          <p className="text-[13px] text-[#6B6560] leading-[1.75]">{item.a}</p>
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              </FadeUp>
            );
          })}
        </div>
      </div>
    </section>
  );
}

// ─── Footer ───────────────────────────────────────────────────────────────────

function Footer() {
  return (
    <footer className="bg-[#151210] text-white">
      <div className="max-w-7xl mx-auto px-6 lg:px-10 pt-16 pb-8">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12 mb-14">
          {/* Brand */}
          <div>
            <p className="font-display text-[22px] font-bold tracking-tight mb-3">
              Obras<span className="text-[#C8956C]">&</span>Memórias
            </p>
            <p className="text-white/48 text-[13px] leading-relaxed max-w-[260px] mb-7">
              Transformamos espaços com rigor, dedicação e um olhar atento às tendências.
              A sua casa merece o melhor.
            </p>
            <div className="flex gap-3">
              {[
                { icon: <Instagram size={17} />, label: "Instagram" },
                { icon: <Linkedin size={17} />, label: "LinkedIn" },
                { icon: <PinterestIcon size={17} />, label: "Pinterest" },
              ].map((s) => (
                <a
                  key={s.label}
                  href="#"
                  aria-label={s.label}
                  className="w-9 h-9 border border-white/12 flex items-center justify-center text-white/45 hover:border-[#C8956C] hover:text-[#C8956C] transition-all duration-200 rounded-sm"
                >
                  {s.icon}
                </a>
              ))}
            </div>
          </div>

          {/* Quick links */}
          <div>
            <p className="text-[10px] font-semibold tracking-[0.22em] uppercase text-[#C8956C] mb-5">
              Navegação
            </p>
            <ul className="space-y-3">
              {NAV_LINKS.map((l) => (
                <li key={l.href}>
                  <button
                    onClick={() => scrollTo(l.href)}
                    className="text-[13px] text-white/48 hover:text-white transition-colors"
                  >
                    {l.label}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Legal */}
          <div>
            <p className="text-[10px] font-semibold tracking-[0.22em] uppercase text-[#C8956C] mb-5">
              Informação Legal
            </p>
            <ul className="space-y-3 mb-8">
              {["Política de Privacidade", "Termos e Condições", "Política de Cookies"].map(
                (item) => (
                  <li key={item}>
                    <a
                      href="#"
                      className="text-[13px] text-white/48 hover:text-white transition-colors"
                    >
                      {item}
                    </a>
                  </li>
                )
              )}
            </ul>

            {/* Livro de Reclamações */}
            <a
              href="https://www.livroreclamacoes.pt"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-3 border border-red-600/40 bg-red-950/25 hover:bg-red-900/30 px-4 py-3 rounded-sm transition-colors group"
            >
              <div className="w-8 h-10 bg-red-600 rounded-[2px] flex items-center justify-center shrink-0">
                <span className="text-white font-bold text-[11px] leading-tight text-center">
                  L<br />R
                </span>
              </div>
              <div>
                <p className="text-[12px] font-semibold text-white leading-tight">
                  Livro de Reclamações
                </p>
                <p className="text-[10px] text-white/45 flex items-center gap-1 mt-0.5">
                  Eletrónico <ExternalLink size={9} />
                </p>
              </div>
            </a>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="border-t border-white/[0.07] pt-7 flex flex-col sm:flex-row justify-between items-start sm:items-center gap-3">
          <p className="text-[11px] text-white/30">
            © {new Date().getFullYear()} Obras &amp; Memórias, Lda. Todos os direitos
            reservados.
          </p>
          <p className="text-[11px] text-white/30">
            NIF: 509 876 543 · NIPC: 509 876 543 · Mat. CRC Lisboa n.º 509876543
          </p>
        </div>
      </div>
    </footer>
  );
}

// ─── App ──────────────────────────────────────────────────────────────────────

export default function App() {
  return (
    <div className="min-h-screen bg-[#F5F2EE]">
      <Navbar />
      <Hero />
      <PortfolioServices />
      <Testimonials />
      <Contact />
      <FAQ />
      <Footer />
    </div>
  );
}