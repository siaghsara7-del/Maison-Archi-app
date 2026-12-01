import React, { useMemo, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import {
  ArrowLeft,
  ArrowRight,
  Building2,
  Calendar,
  Check,
  CheckCircle2,
  ChevronDown,
  ChevronRight,
  Compass,
  Home,
  Images,
  Layers,
  Mail,
  MapPin,
  MessageCircle,
  Phone,
  Send,
  Share2,
} from 'lucide-react';
import {
  IMAGES,
  ProjectCategory,
  PROJECTS,
  ProjectWeb,
  SERVICES,
  STUDIO_INFO,
} from '../data/maisonData';

export type MobileTab = 'Accueil' | 'APropos' | 'Services' | 'Projets' | 'Contact';

interface MobileAppPreviewProps {
  activeTab: MobileTab;
  onChangeTab: (tab: MobileTab) => void;
  selectedProjectId: string | null;
  onSelectProject: (id: string | null) => void;
}

const CATEGORIES: ProjectCategory[] = [
  'Tous',
  'Aménagement',
  'Construction',
  'Décoration',
  'Design 3D',
];

function ResilientImage({
  src,
  alt,
  className,
}: {
  src: string;
  alt: string;
  className?: string;
}) {
  const [failed, setFailed] = useState(false);

  if (failed) {
    return (
      <div
        className={`flex flex-col items-center justify-center bg-[#111527] text-[#F5F0E6] p-4 text-center ${className ?? ''}`}
      >
        <Building2 className="w-7 h-7 text-[#CA9845] mb-2" />
        <span className="font-display text-sm">{alt}</span>
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      referrerPolicy="no-referrer"
      onError={() => setFailed(true)}
      className={className}
    />
  );
}

export const MobileAppPreview: React.FC<MobileAppPreviewProps> = ({
  activeTab,
  onChangeTab,
  selectedProjectId,
  onSelectProject,
}) => {
  const [expandedService, setExpandedService] = useState<string>(SERVICES[0].id);
  const [projectCategory, setProjectCategory] = useState<ProjectCategory>('Tous');
  const [detailPhotoIndex, setDetailPhotoIndex] = useState<number>(0);

  // Contact form state
  const [contactName, setContactName] = useState('');
  const [contactEmail, setContactEmail] = useState('');
  const [contactService, setContactService] = useState('Aménagement');
  const [contactMessage, setContactMessage] = useState('');
  const [formSubmitted, setFormSubmitted] = useState(false);
  const [formError, setFormError] = useState('');
  const [actionFeedback, setActionFeedback] = useState<string | null>(null);

  const selectedProject: ProjectWeb | undefined = useMemo(
    () => PROJECTS.find((p) => p.id === selectedProjectId),
    [selectedProjectId]
  );

  const filteredProjects = useMemo(() => {
    if (projectCategory === 'Tous') return PROJECTS;
    return PROJECTS.filter((p) => p.category === projectCategory);
  }, [projectCategory]);

  const handleOpenProject = (id: string) => {
    setDetailPhotoIndex(0);
    onSelectProject(id);
  };

  const triggerFeedback = (msg: string) => {
    setActionFeedback(msg);
    setTimeout(() => {
      setActionFeedback((curr) => (curr === msg ? null : curr));
    }, 2800);
  };

  const handleContactSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!contactName.trim() || !contactEmail.trim() || !contactMessage.trim()) {
      setFormError('Veuillez renseigner votre nom, e-mail et projet.');
      return;
    }
    setFormError('');
    setFormSubmitted(true);
    setContactName('');
    setContactEmail('');
    setContactMessage('');
  };

  const navItems: { id: MobileTab; label: string; icon: React.ReactNode }[] = [
    { id: 'Accueil', label: 'Accueil', icon: <Home className="w-[18px] h-[18px]" /> },
    { id: 'APropos', label: 'À Propos', icon: <Building2 className="w-[18px] h-[18px]" /> },
    { id: 'Services', label: 'Services', icon: <Layers className="w-[18px] h-[18px]" /> },
    { id: 'Projets', label: 'Projets', icon: <Images className="w-[18px] h-[18px]" /> },
    { id: 'Contact', label: 'Contact', icon: <Mail className="w-[18px] h-[18px]" /> },
  ];

  return (
    <div className="relative mx-auto w-full max-w-[390px] rounded-[42px] bg-[#111527] p-[11px] shadow-[0_28px_70px_-18px_rgba(17,21,39,0.45)] ring-1 ring-[#CA9845]/30">
      {/* Android speaker / front camera subtle top bezel */}
      <div className="relative flex flex-col h-[760px] w-full overflow-hidden rounded-[32px] bg-[#FAF7F2]">
        {/* Android Status Bar */}
        <div className="flex items-center justify-between px-6 pt-3 pb-2 bg-[#FAF7F2] text-[11px] font-medium text-[#111527] shrink-0 select-none">
          <span className="tabular-nums font-semibold">09:41</span>
          <div className="w-3.5 h-3.5 rounded-full bg-[#111527]/90 ring-2 ring-[#111527]/15" />
          <div className="flex items-center gap-1.5 text-[10px] text-[#111527]/75">
            <span>5G</span>
            <span className="inline-block w-4 h-2.5 rounded-[2px] border border-[#111527]/70 p-[1px]">
              <span className="block h-full w-3/4 bg-[#111527]" />
            </span>
          </div>
        </div>

        {/* Toast feedback for native actions */}
        <AnimatePresence>
          {actionFeedback && (
            <motion.div
              initial={{ opacity: 0, y: -12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -12 }}
              transition={{ duration: 0.18 }}
              className="absolute top-12 left-4 right-4 z-50 rounded-xl bg-[#111527] text-[#FAF7F2] px-3.5 py-2.5 text-xs shadow-lg border border-[#CA9845]/40 flex items-center gap-2"
            >
              <CheckCircle2 className="w-4 h-4 text-[#CA9845] shrink-0" />
              <span>{actionFeedback}</span>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Main Screen Viewport */}
        <div className="relative flex-1 overflow-y-auto no-scrollbar bg-[#FAF7F2]">
          <AnimatePresence mode="wait">
            {selectedProject ? (
              <motion.div
                key={`detail-${selectedProject.id}`}
                initial={{ opacity: 0, x: 24 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: 24 }}
                transition={{ duration: 0.22, ease: [0.16, 1, 0.3, 1] }}
                className="pb-8"
              >
                {/* Detail Top Bar */}
                <div className="sticky top-0 z-20 flex items-center justify-between px-4 py-3 bg-[#FAF7F2]/95 backdrop-blur-sm border-b border-[#111527]/10">
                  <button
                    type="button"
                    onClick={() => onSelectProject(null)}
                    className="flex items-center gap-1.5 min-h-[36px] px-2 text-xs font-semibold text-[#111527] hover:text-[#CA9845] transition-colors cursor-pointer"
                  >
                    <ArrowLeft className="w-4 h-4" />
                    <span>Retour</span>
                  </button>
                  <span className="text-xs font-medium text-[#CA9845]">
                    {selectedProject.category}
                  </span>
                </div>

                {/* Main Photo */}
                <div className="px-4 pt-3">
                  <div className="relative h-52 rounded-2xl overflow-hidden bg-[#111527]">
                    <ResilientImage
                      src={
                        selectedProject.gallery[detailPhotoIndex] ??
                        selectedProject.coverImage
                      }
                      alt={selectedProject.title}
                      className="w-full h-full object-cover"
                    />
                  </div>
                  <div className="flex gap-2 mt-2.5 overflow-x-auto no-scrollbar">
                    {selectedProject.gallery.map((img, i) => (
                      <button
                        key={img + i}
                        type="button"
                        onClick={() => setDetailPhotoIndex(i)}
                        className={`w-16 h-12 rounded-lg overflow-hidden border-2 transition-all shrink-0 cursor-pointer ${
                          detailPhotoIndex === i
                            ? 'border-[#CA9845] opacity-100'
                            : 'border-transparent opacity-65 hover:opacity-95'
                        }`}
                      >
                        <ResilientImage
                          src={img}
                          alt={`${selectedProject.title} vue ${i + 1}`}
                          className="w-full h-full object-cover"
                        />
                      </button>
                    ))}
                  </div>
                </div>

                {/* Detail Content */}
                <div className="px-5 pt-4">
                  <p className="text-[11px] font-semibold text-[#CA9845]">
                    {selectedProject.location} · Livré en {selectedProject.year}
                  </p>
                  <h2 className="font-display text-2xl font-bold text-[#111527] mt-0.5 leading-tight">
                    {selectedProject.title}
                  </h2>
                  <p className="text-xs leading-relaxed text-[#111527]/80 mt-2">
                    {selectedProject.summary}
                  </p>

                  <div className="grid grid-cols-3 gap-2 mt-4">
                    <div className="rounded-xl bg-white p-2.5 border border-[#111527]/8">
                      <span className="block text-[10px] text-[#5A6073]">Surface</span>
                      <span className="block text-xs font-semibold text-[#111527] mt-0.5 tabular-nums">
                        {selectedProject.surface}
                      </span>
                    </div>
                    <div className="rounded-xl bg-white p-2.5 border border-[#111527]/8">
                      <span className="block text-[10px] text-[#5A6073]">Durée</span>
                      <span className="block text-xs font-semibold text-[#111527] mt-0.5">
                        {selectedProject.duration}
                      </span>
                    </div>
                    <div className="rounded-xl bg-white p-2.5 border border-[#111527]/8">
                      <span className="block text-[10px] text-[#5A6073]">Pôle</span>
                      <span className="block text-xs font-semibold text-[#111527] mt-0.5 truncate">
                        {selectedProject.category}
                      </span>
                    </div>
                  </div>

                  <div className="h-px bg-[#111527]/10 my-4" />

                  <h3 className="font-display text-lg font-semibold text-[#111527]">
                    Parti pris architectural
                  </h3>
                  <p className="text-xs leading-relaxed text-[#5A6073] mt-1.5">
                    {selectedProject.story}
                  </p>

                  <h3 className="font-display text-lg font-semibold text-[#111527] mt-4">
                    Matériaux sélectionnés
                  </h3>
                  <div className="mt-2 rounded-xl bg-white p-3 border border-[#111527]/8 space-y-2">
                    {selectedProject.materials.map((mat) => (
                      <div key={mat} className="flex items-center gap-2.5 text-xs text-[#111527]">
                        <span className="w-1.5 h-1.5 rotate-45 bg-[#CA9845] shrink-0" />
                        <span className="font-medium">{mat}</span>
                      </div>
                    ))}
                  </div>

                  <button
                    type="button"
                    onClick={() => {
                      onSelectProject(null);
                      onChangeTab('Contact');
                    }}
                    className="w-full mt-5 min-h-[44px] rounded-xl bg-[#CA9845] text-[#111527] font-semibold text-xs flex items-center justify-center gap-2 hover:bg-[#DFB976] transition-colors cursor-pointer"
                  >
                    <MessageCircle className="w-4 h-4" />
                    <span>Discuter d’un projet similaire</span>
                  </button>
                </div>
              </motion.div>
            ) : (
              <motion.div
                key={activeTab}
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                transition={{ duration: 0.2, ease: [0.16, 1, 0.3, 1] }}
                className="pb-6"
              >
                {/* SCREEN 1: ACCUEIL */}
                {activeTab === 'Accueil' && (
                  <div>
                    <div className="px-5 pt-2 pb-3 flex items-center justify-between">
                      <div className="flex items-center gap-2.5">
                        <div className="rounded-xl bg-white px-2.5 py-1 border border-[#111527]/10">
                          <img
                            src={IMAGES.logo}
                            alt="MAISON ARCHI"
                            className="h-9 w-auto object-contain"
                          />
                        </div>
                        <div className="text-[10.5px] font-medium text-[#5A6073]">
                          Casablanca · 2 Mars
                        </div>
                      </div>
                      <button
                        type="button"
                        onClick={() => onChangeTab('Contact')}
                        aria-label="Contacter l'atelier"
                        className="w-9 h-9 rounded-full bg-white border border-[#111527]/10 flex items-center justify-center text-[#111527] hover:border-[#CA9845] transition-colors cursor-pointer"
                      >
                        <MessageCircle className="w-4 h-4" />
                      </button>
                    </div>

                    {/* Hero Card */}
                    <div className="px-5">
                      <div className="relative h-[310px] rounded-[24px] overflow-hidden bg-[#111527]">
                        <ResilientImage
                          src={IMAGES.heroVilla}
                          alt="Salon architectural MAISON ARCHI"
                          className="w-full h-full object-cover"
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-[#111527]/95 via-[#111527]/35 to-transparent" />
                        <div className="absolute inset-x-4 bottom-4">
                          <p className="text-[10px] font-medium text-[#DFB976] tracking-wide">
                            Architecture · Sur-mesure · Design 3D
                          </p>
                          <h1 className="font-display text-2xl font-bold text-white leading-tight mt-1">
                            Sculpter l’espace, révéler la lumière
                          </h1>
                          <p className="text-[11px] text-[#F5F0E6]/90 leading-relaxed mt-1.5">
                            De l’esquisse 3D à la maîtrise d’œuvre complète, nous façonnons des lieux intemporels.
                          </p>
                          <button
                            type="button"
                            onClick={() => onChangeTab('Projets')}
                            className="mt-3 min-h-[40px] px-4 rounded-xl bg-[#CA9845] text-[#111527] text-xs font-semibold inline-flex items-center gap-2 hover:bg-[#DFB976] transition-colors cursor-pointer"
                          >
                            <Compass className="w-3.5 h-3.5" />
                            <span>Découvrir nos projets</span>
                          </button>
                        </div>
                      </div>
                    </div>

                    {/* Metrics */}
                    <div className="mx-5 mt-4 rounded-2xl bg-white border border-[#111527]/8 grid grid-cols-3 py-3 divide-x divide-[#111527]/8">
                      {STUDIO_INFO.metrics.map((m) => (
                        <div key={m.label} className="text-center px-1">
                          <div className="font-display font-bold text-lg text-[#111527] tabular-nums">
                            {m.value}
                          </div>
                          <div className="text-[10px] text-[#5A6073]">{m.label}</div>
                        </div>
                      ))}
                    </div>

                    {/* 5 Services quick list */}
                    <div className="px-5 mt-6 flex items-end justify-between">
                      <div>
                        <h2 className="font-display text-xl font-semibold text-[#111527]">
                          Nos cinq expertises
                        </h2>
                        <p className="text-[11px] text-[#5A6073]">
                          Accompagnement architectural intégral
                        </p>
                      </div>
                      <button
                        type="button"
                        onClick={() => onChangeTab('Services')}
                        className="text-[11px] font-semibold text-[#CA9845] inline-flex items-center gap-0.5 cursor-pointer"
                      >
                        <span>Tout voir</span>
                        <ChevronRight className="w-3.5 h-3.5" />
                      </button>
                    </div>

                    <div className="mx-5 mt-2.5 rounded-2xl bg-white border border-[#111527]/8 divide-y divide-[#111527]/8 overflow-hidden">
                      {SERVICES.map((srv) => (
                        <button
                          key={srv.id}
                          type="button"
                          onClick={() => {
                            setExpandedService(srv.id);
                            onChangeTab('Services');
                          }}
                          className="w-full px-3.5 py-3 flex items-center text-left hover:bg-[#F5F0E6]/60 transition-colors cursor-pointer"
                        >
                          <span className="font-display font-bold text-base text-[#CA9845] w-7 shrink-0">
                            {srv.index}
                          </span>
                          <div className="flex-1 min-w-0 pr-2">
                            <div className="text-xs font-semibold text-[#111527]">
                              {srv.title}
                            </div>
                            <div className="text-[10.5px] text-[#5A6073] truncate">
                              {srv.subtitle}
                            </div>
                          </div>
                          <ArrowRight className="w-3.5 h-3.5 text-[#CA9845] shrink-0" />
                        </button>
                      ))}
                    </div>

                    {/* Featured Projects Horizontal Carousel */}
                    <div className="px-5 mt-6 flex items-end justify-between">
                      <div>
                        <h2 className="font-display text-xl font-semibold text-[#111527]">
                          Réalisations choisies
                        </h2>
                        <p className="text-[11px] text-[#5A6073]">
                          Résidences & appartements d’exception
                        </p>
                      </div>
                      <button
                        type="button"
                        onClick={() => onChangeTab('Projets')}
                        className="text-[11px] font-semibold text-[#CA9845] inline-flex items-center gap-0.5 cursor-pointer"
                      >
                        <span>Galerie</span>
                        <ChevronRight className="w-3.5 h-3.5" />
                      </button>
                    </div>

                    <div className="mt-2.5 px-5 flex gap-3 overflow-x-auto no-scrollbar">
                      {PROJECTS.slice(0, 4).map((project) => (
                        <button
                          key={project.id}
                          type="button"
                          onClick={() => handleOpenProject(project.id)}
                          className="relative w-[220px] h-[200px] shrink-0 rounded-2xl overflow-hidden bg-[#111527] text-left group cursor-pointer"
                        >
                          <ResilientImage
                            src={project.coverImage}
                            alt={project.title}
                            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                          />
                          <div className="absolute inset-0 bg-gradient-to-t from-[#111527]/90 via-transparent to-transparent" />
                          <div className="absolute inset-x-3 bottom-3">
                            <span className="block text-[10px] text-[#DFB976]">
                              {project.category} · {project.location}
                            </span>
                            <span className="font-display text-base font-semibold text-white">
                              {project.title}
                            </span>
                          </div>
                        </button>
                      ))}
                    </div>

                    {/* Navy Consultation Banner */}
                    <div className="mx-5 mt-6 rounded-[22px] bg-[#111527] p-4 border border-[#CA9845]/35">
                      <span className="text-[10px] font-medium text-[#DFB976]">
                        Consultation privée
                      </span>
                      <h3 className="font-display text-xl font-semibold text-white leading-snug mt-1">
                        Un projet d’aménagement ou de construction ?
                      </h3>
                      <p className="text-[11px] text-[#F5F0E6]/85 mt-1.5 leading-relaxed">
                        Rencontrez nos architectes au 10Av, 2Mars à Casablanca pour une première étude.
                      </p>
                      <button
                        type="button"
                        onClick={() => onChangeTab('Contact')}
                        className="mt-3.5 w-full min-h-[40px] rounded-xl bg-[#CA9845] text-[#111527] text-xs font-semibold flex items-center justify-center gap-2 hover:bg-[#DFB976] transition-colors cursor-pointer"
                      >
                        <Calendar className="w-3.5 h-3.5" />
                        <span>Prendre rendez-vous</span>
                      </button>
                    </div>
                  </div>
                )}

                {/* SCREEN 2: À PROPOS */}
                {activeTab === 'APropos' && (
                  <div className="px-5 pt-3">
                    <div className="inline-block rounded-xl bg-white px-3 py-1.5 border border-[#111527]/10 mb-3">
                      <img
                        src={IMAGES.logo}
                        alt="MAISON ARCHI"
                        className="h-11 w-auto object-contain"
                      />
                    </div>
                    <span className="block text-[11px] font-semibold text-[#CA9845]">
                      À propos de la maison
                    </span>
                    <h1 className="font-display text-2xl font-bold text-[#111527] leading-tight mt-1">
                      Une écriture architecturale sobre, lumineuse et pérenne
                    </h1>

                    <div className="mt-4 rounded-2xl overflow-hidden bg-white border border-[#111527]/8">
                      <div className="h-44 bg-[#111527]">
                        <ResilientImage
                          src={IMAGES.atelierStudio}
                          alt="Atelier MAISON ARCHI Casablanca"
                          className="w-full h-full object-cover"
                        />
                      </div>
                      <div className="px-3.5 py-2.5 text-[11px] font-medium text-[#5A6073]">
                        Atelier de Casablanca · {STUDIO_INFO.address}
                      </div>
                    </div>

                    <p className="text-xs leading-relaxed text-[#111527]/85 mt-4">
                      Implantée à Casablanca au cœur du quartier 2 Mars, MAISON ARCHI réunit architectes, ingénieurs structure et décorateurs d’intérieur autour d’une ambition commune : concevoir des espaces de vie d’une rare justesse.
                    </p>
                    <p className="text-xs leading-relaxed text-[#111527]/85 mt-3">
                      Chaque résidence est abordée comme une pièce unique. Nous dessinons l’ensemble des agencements sur mesure, sélectionnons les pierres en carrière et assurons une maîtrise d’œuvre intégrale.
                    </p>

                    <h2 className="font-display text-xl font-semibold text-[#111527] mt-5 mb-2.5">
                      Nos trois principes
                    </h2>
                    <div className="space-y-2.5">
                      {STUDIO_INFO.pillars.map((pillar) => (
                        <div
                          key={pillar.index}
                          className="rounded-xl bg-white p-3.5 border border-[#111527]/8 flex gap-3"
                        >
                          <span className="font-display font-bold text-lg text-[#CA9845] shrink-0">
                            {pillar.index}
                          </span>
                          <div>
                            <div className="text-xs font-semibold text-[#111527]">
                              {pillar.title}
                            </div>
                            <p className="text-[11px] text-[#5A6073] leading-relaxed mt-1">
                              {pillar.text}
                            </p>
                          </div>
                        </div>
                      ))}
                    </div>

                    <div className="mt-5 rounded-2xl bg-[#111527] p-4 border border-[#CA9845]/35">
                      <p className="font-display italic text-base leading-relaxed text-white">
                        « Le véritable luxe architectural réside dans le silence des proportions, la vérité des matières et la douceur de la lumière. »
                      </p>
                      <p className="text-[10.5px] text-[#DFB976] mt-2">
                        Claire Delacroix & Henri Beaumont · Fondateurs
                      </p>
                      <button
                        type="button"
                        onClick={() => onChangeTab('Contact')}
                        className="mt-3.5 w-full min-h-[40px] rounded-xl bg-[#CA9845] text-[#111527] text-xs font-semibold flex items-center justify-center gap-2 hover:bg-[#DFB976] transition-colors cursor-pointer"
                      >
                        <MapPin className="w-3.5 h-3.5" />
                        <span>Visiter l’atelier sur rendez-vous</span>
                      </button>
                    </div>
                  </div>
                )}

                {/* SCREEN 3: SERVICES */}
                {activeTab === 'Services' && (
                  <div className="px-5 pt-3">
                    <span className="text-[11px] font-semibold text-[#CA9845]">
                      Savoir-faire intégral
                    </span>
                    <h1 className="font-display text-2xl font-bold text-[#111527] mt-0.5">
                      Nos Services
                    </h1>
                    <p className="text-xs text-[#5A6073] leading-relaxed mt-1">
                      Cinq disciplines complémentaires réunies au sein d’un même bureau d’architecture et de design.
                    </p>

                    <div className="mt-4 space-y-2.5">
                      {SERVICES.map((srv) => {
                        const isOpen = expandedService === srv.id;
                        return (
                          <div
                            key={srv.id}
                            className="rounded-2xl bg-white border border-[#111527]/8 overflow-hidden"
                          >
                            <button
                              type="button"
                              onClick={() =>
                                setExpandedService(isOpen ? '' : srv.id)
                              }
                              className="w-full p-3.5 flex items-center text-left cursor-pointer"
                            >
                              <div className="w-8 h-8 rounded-lg bg-[#F5F0E6] flex items-center justify-center font-display font-bold text-sm text-[#111527] mr-3 shrink-0">
                                {srv.index}
                              </div>
                              <div className="flex-1 min-w-0 pr-2">
                                <div className="font-display text-lg font-semibold text-[#111527] leading-none">
                                  {srv.title}
                                </div>
                                <div className="text-[11px] text-[#5A6073] mt-1 truncate">
                                  {srv.subtitle}
                                </div>
                              </div>
                              <ChevronDown
                                className={`w-4 h-4 text-[#111527] transition-transform duration-200 ${
                                  isOpen ? 'rotate-180' : ''
                                }`}
                              />
                            </button>

                            {isOpen && (
                              <div className="px-3.5 pb-4 pt-2 border-t border-[#111527]/8">
                                <div className="h-36 rounded-xl overflow-hidden bg-[#111527] mb-3">
                                  <ResilientImage
                                    src={srv.image}
                                    alt={srv.title}
                                    className="w-full h-full object-cover"
                                  />
                                </div>
                                <p className="text-xs leading-relaxed text-[#111527]/85">
                                  {srv.description}
                                </p>
                                <p className="text-[11px] font-medium text-[#111527] mt-2.5">
                                  Durée indicative : {srv.duration}
                                </p>
                                <div className="mt-3 rounded-xl bg-[#FAF7F2] p-3">
                                  <div className="text-[11px] font-semibold text-[#111527] mb-1.5">
                                    Livrables & prestations
                                  </div>
                                  <ul className="space-y-1.5">
                                    {srv.deliverables.map((item) => (
                                      <li
                                        key={item}
                                        className="flex items-start gap-2 text-[11px] text-[#5A6073]"
                                      >
                                        <Check className="w-3.5 h-3.5 text-[#CA9845] shrink-0 mt-0.5" />
                                        <span>{item}</span>
                                      </li>
                                    ))}
                                  </ul>
                                </div>
                                <button
                                  type="button"
                                  onClick={() => {
                                    setContactService(srv.title);
                                    onChangeTab('Contact');
                                  }}
                                  className="mt-3 w-full min-h-[40px] rounded-xl bg-[#111527] text-white text-xs font-semibold flex items-center justify-center gap-2 hover:bg-[#1C223D] transition-colors cursor-pointer"
                                >
                                  <span>Demander une étude {srv.title}</span>
                                  <ArrowRight className="w-3.5 h-3.5 text-[#CA9845]" />
                                </button>
                              </div>
                            )}
                          </div>
                        );
                      })}
                    </div>
                  </div>
                )}

                {/* SCREEN 4: PROJETS */}
                {activeTab === 'Projets' && (
                  <div className="pt-3">
                    <div className="px-5">
                      <span className="text-[11px] font-semibold text-[#CA9845]">
                        Portfolio architectural
                      </span>
                      <h1 className="font-display text-2xl font-bold text-[#111527] mt-0.5">
                        Nos Réalisations
                      </h1>
                      <p className="text-xs text-[#5A6073] leading-relaxed mt-1">
                        Appartements haussmanniens, villas méditerranéennes et études 3D immersives.
                      </p>
                    </div>

                    <div className="px-5 py-3 flex gap-1.5 overflow-x-auto no-scrollbar">
                      {CATEGORIES.map((cat) => {
                        const active = projectCategory === cat;
                        return (
                          <button
                            key={cat}
                            type="button"
                            onClick={() => setProjectCategory(cat)}
                            className={`px-3 py-1.5 rounded-lg text-[11px] font-medium whitespace-nowrap shrink-0 transition-colors cursor-pointer ${
                              active
                                ? 'bg-[#111527] text-[#DFB976]'
                                : 'bg-white text-[#5A6073] border border-[#111527]/10 hover:text-[#111527]'
                            }`}
                          >
                            {cat}
                          </button>
                        );
                      })}
                    </div>

                    <div className="px-5 space-y-3.5">
                      {filteredProjects.map((project) => (
                        <button
                          key={project.id}
                          type="button"
                          onClick={() => handleOpenProject(project.id)}
                          className="w-full rounded-2xl bg-white border border-[#111527]/8 overflow-hidden text-left group cursor-pointer"
                        >
                          <div className="relative h-44 bg-[#111527]">
                            <ResilientImage
                              src={project.coverImage}
                              alt={project.title}
                              className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                            />
                            <div className="absolute inset-0 bg-gradient-to-t from-[#111527]/85 via-transparent to-transparent" />
                            <div className="absolute inset-x-3.5 bottom-3">
                              <span className="block text-[10px] font-medium text-[#DFB976]">
                                {project.category} · {project.location} · {project.surface}
                              </span>
                              <span className="font-display text-lg font-semibold text-white">
                                {project.title}
                              </span>
                            </div>
                          </div>
                          <div className="p-3.5">
                            <p className="text-[11.5px] text-[#5A6073] line-clamp-2 leading-relaxed">
                              {project.summary}
                            </p>
                            <div className="mt-2.5 pt-2.5 border-t border-[#111527]/8 flex items-center justify-between text-[11px]">
                              <span className="text-[#5A6073]">
                                Livraison {project.year}
                              </span>
                              <span className="font-semibold text-[#111527] inline-flex items-center gap-1">
                                <span>Découvrir</span>
                                <ArrowRight className="w-3 h-3 text-[#CA9845]" />
                              </span>
                            </div>
                          </div>
                        </button>
                      ))}
                    </div>
                  </div>
                )}

                {/* SCREEN 5: CONTACT */}
                {activeTab === 'Contact' && (
                  <div className="px-5 pt-3">
                    <div className="flex items-center justify-between gap-3">
                      <div>
                        <span className="text-[11px] font-semibold text-[#CA9845]">
                          Atelier & Rendez-vous
                        </span>
                        <h1 className="font-display text-2xl font-bold text-[#111527] mt-0.5">
                          Nous Contacter
                        </h1>
                      </div>
                      <div className="rounded-xl bg-white px-2.5 py-1 border border-[#111527]/10 shrink-0">
                        <img
                          src={IMAGES.logo}
                          alt="MAISON ARCHI"
                          className="h-9 w-auto object-contain"
                        />
                      </div>
                    </div>
                    <p className="text-xs text-[#5A6073] leading-relaxed mt-1">
                      Échangez directement avec nos architectes par téléphone, WhatsApp, e-mail ou à notre agence à Casablanca.
                    </p>

                    <div className="mt-4 rounded-2xl bg-white border border-[#111527]/8 divide-y divide-[#111527]/8 overflow-hidden">
                      <a
                        href={STUDIO_INFO.phoneHref}
                        onClick={() =>
                          triggerFeedback(
                            `Appel direct prêt : ${STUDIO_INFO.phoneDisplay}`
                          )
                        }
                        className="p-3.5 flex items-center gap-3 hover:bg-[#FAF7F2] transition-colors"
                      >
                        <div className="w-9 h-9 rounded-full bg-[#111527] flex items-center justify-center shrink-0">
                          <Phone className="w-4 h-4 text-[#CA9845]" />
                        </div>
                        <div className="flex-1 min-w-0">
                          <div className="text-[10.5px] text-[#5A6073]">
                            Téléphone direct
                          </div>
                          <div className="text-xs font-semibold text-[#111527]">
                            {STUDIO_INFO.phoneDisplay}
                          </div>
                        </div>
                        <ChevronRight className="w-4 h-4 text-[#5A6073]" />
                      </a>

                      <a
                        href={`https://wa.me/${STUDIO_INFO.whatsappNumber}?text=${encodeURIComponent(
                          'Bonjour MAISON ARCHI, je souhaite échanger sur un projet.'
                        )}`}
                        target="_blank"
                        rel="noreferrer"
                        onClick={() =>
                          triggerFeedback(
                            `WhatsApp conciergerie : ${STUDIO_INFO.whatsappDisplay}`
                          )
                        }
                        className="p-3.5 flex items-center gap-3 hover:bg-[#FAF7F2] transition-colors"
                      >
                        <div className="w-9 h-9 rounded-full bg-[#111527] flex items-center justify-center shrink-0">
                          <MessageCircle className="w-4 h-4 text-[#CA9845]" />
                        </div>
                        <div className="flex-1 min-w-0">
                          <div className="text-[10.5px] text-[#5A6073]">
                            WhatsApp Conciergerie
                          </div>
                          <div className="text-xs font-semibold text-[#111527]">
                            {STUDIO_INFO.whatsappDisplay}
                          </div>
                        </div>
                        <ChevronRight className="w-4 h-4 text-[#5A6073]" />
                      </a>

                      <a
                        href={STUDIO_INFO.emailHref}
                        onClick={() =>
                          triggerFeedback(`E-mail officiel : ${STUDIO_INFO.email}`)
                        }
                        className="p-3.5 flex items-center gap-3 hover:bg-[#FAF7F2] transition-colors"
                      >
                        <div className="w-9 h-9 rounded-full bg-[#111527] flex items-center justify-center shrink-0">
                          <Mail className="w-4 h-4 text-[#CA9845]" />
                        </div>
                        <div className="flex-1 min-w-0">
                          <div className="text-[10.5px] text-[#5A6073]">
                            E-mail officiel
                          </div>
                          <div className="text-xs font-semibold text-[#111527] truncate">
                            {STUDIO_INFO.email}
                          </div>
                        </div>
                        <ChevronRight className="w-4 h-4 text-[#5A6073]" />
                      </a>

                      <a
                        href="https://maps.google.com/?q=10+Avenue+2+Mars+Casablanca+20490"
                        target="_blank"
                        rel="noreferrer"
                        onClick={() =>
                          triggerFeedback(
                            'Itinéraire vers 10Av, 2Mars, Casablanca 20490'
                          )
                        }
                        className="p-3.5 flex items-center gap-3 hover:bg-[#FAF7F2] transition-colors"
                      >
                        <div className="w-9 h-9 rounded-full bg-[#111527] flex items-center justify-center shrink-0">
                          <MapPin className="w-4 h-4 text-[#CA9845]" />
                        </div>
                        <div className="flex-1 min-w-0">
                          <div className="text-[10.5px] text-[#5A6073]">
                            Localisation
                          </div>
                          <div className="text-xs font-semibold text-[#111527] truncate">
                            {STUDIO_INFO.address}
                          </div>
                        </div>
                        <ChevronRight className="w-4 h-4 text-[#5A6073]" />
                      </a>
                    </div>

                    {/* Social Media */}
                    <div className="mt-4 rounded-2xl bg-white border border-[#111527]/8 p-3.5">
                      <div className="font-display text-base font-semibold text-[#111527] mb-2">
                        Réseaux sociaux
                      </div>
                      <div className="grid grid-cols-3 gap-2">
                        {[
                          { label: 'Instagram', handle: '@maisonarchi.casablanca' },
                          { label: 'LinkedIn', handle: 'MAISON ARCHI' },
                          { label: 'Pinterest', handle: 'Archives 3D' },
                        ].map((soc) => (
                          <button
                            key={soc.label}
                            type="button"
                            onClick={() =>
                              triggerFeedback(`${soc.label} · ${soc.handle}`)
                            }
                            className="min-h-[38px] rounded-lg bg-[#F5F0E6] text-[#111527] text-[11px] font-semibold flex items-center justify-center gap-1 hover:bg-[#CA9845]/25 transition-colors cursor-pointer"
                          >
                            <Share2 className="w-3 h-3 text-[#CA9845]" />
                            <span>{soc.label}</span>
                          </button>
                        ))}
                      </div>
                    </div>

                    {/* Inquiry Form */}
                    <div className="mt-4 rounded-2xl bg-white border border-[#111527]/8 p-4">
                      <h2 className="font-display text-lg font-semibold text-[#111527]">
                        Demander une étude
                      </h2>
                      <p className="text-[10.5px] text-[#5A6073] mt-0.5">
                        {STUDIO_INFO.hours}
                      </p>

                      {formSubmitted ? (
                        <div className="mt-3 rounded-xl bg-[#FAF7F2] p-4 text-center">
                          <CheckCircle2 className="w-6 h-6 text-[#CA9845] mx-auto" />
                          <div className="font-display text-lg font-bold text-[#111527] mt-1.5">
                            Demande enregistrée
                          </div>
                          <p className="text-[11px] text-[#5A6073] mt-1">
                            Un architecte chef de projet vous recontactera sous 24 heures ouvrées.
                          </p>
                          <button
                            type="button"
                            onClick={() => setFormSubmitted(false)}
                            className="mt-3 px-4 py-2 rounded-lg border border-[#CA9845]/50 text-[11px] font-semibold text-[#111527] cursor-pointer"
                          >
                            Nouveau message
                          </button>
                        </div>
                      ) : (
                        <form onSubmit={handleContactSubmit} className="mt-3 space-y-2.5">
                          <div>
                            <label className="block text-[11px] font-semibold text-[#111527] mb-1">
                              Nom complet
                            </label>
                            <input
                              type="text"
                              value={contactName}
                              onChange={(e) => setContactName(e.target.value)}
                              placeholder="Ex. Camille Laurent"
                              className="w-full h-9 px-3 rounded-lg bg-[#FAF7F2] border border-[#111527]/10 text-xs text-[#111527] focus:outline-none focus:border-[#CA9845]"
                            />
                          </div>
                          <div>
                            <label className="block text-[11px] font-semibold text-[#111527] mb-1">
                              E-mail
                            </label>
                            <input
                              type="email"
                              value={contactEmail}
                              onChange={(e) => setContactEmail(e.target.value)}
                              placeholder="camille@exemple.fr"
                              className="w-full h-9 px-3 rounded-lg bg-[#FAF7F2] border border-[#111527]/10 text-xs text-[#111527] focus:outline-none focus:border-[#CA9845]"
                            />
                          </div>
                          <div>
                            <label className="block text-[11px] font-semibold text-[#111527] mb-1">
                              Discipline
                            </label>
                            <div className="grid grid-cols-3 gap-1.5">
                              {['Aménagement', 'Construction', 'Design 3D'].map(
                                (type) => (
                                  <button
                                    key={type}
                                    type="button"
                                    onClick={() => setContactService(type)}
                                    className={`h-8 rounded-lg text-[10.5px] font-medium transition-colors cursor-pointer ${
                                      contactService === type
                                        ? 'bg-[#111527] text-[#DFB976]'
                                        : 'bg-[#FAF7F2] text-[#5A6073] border border-[#111527]/10'
                                    }`}
                                  >
                                    {type}
                                  </button>
                                )
                              )}
                            </div>
                          </div>
                          <div>
                            <label className="block text-[11px] font-semibold text-[#111527] mb-1">
                              Votre projet
                            </label>
                            <textarea
                              rows={3}
                              value={contactMessage}
                              onChange={(e) => setContactMessage(e.target.value)}
                              placeholder="Surface, ville et calendrier souhaité..."
                              className="w-full p-2.5 rounded-lg bg-[#FAF7F2] border border-[#111527]/10 text-xs text-[#111527] focus:outline-none focus:border-[#CA9845] resize-none"
                            />
                          </div>
                          {formError && (
                            <p className="text-[11px] text-red-700 font-medium">
                              {formError}
                            </p>
                          )}
                          <button
                            type="submit"
                            className="w-full min-h-[42px] rounded-xl bg-[#111527] text-white text-xs font-semibold flex items-center justify-center gap-2 hover:bg-[#1C223D] transition-colors cursor-pointer"
                          >
                            <Send className="w-3.5 h-3.5 text-[#CA9845]" />
                            <span>Transmettre ma demande</span>
                          </button>
                        </form>
                      )}
                    </div>
                  </div>
                )}
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        {/* Bottom Tab Bar (matching React Native AppNavigator) */}
        <nav
          aria-label="Navigation mobile MAISON ARCHI"
          className="shrink-0 bg-[#111527] border-t border-[#CA9845]/25 px-1 py-2 grid grid-cols-5"
        >
          {navItems.map((item) => {
            const active = !selectedProject && activeTab === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => {
                  onSelectProject(null);
                  onChangeTab(item.id);
                }}
                className={`flex flex-col items-center justify-center py-1 transition-colors cursor-pointer ${
                  active
                    ? 'text-[#CA9845]'
                    : 'text-[#F5F0E6]/65 hover:text-[#F5F0E6]'
                }`}
              >
                {item.icon}
                <span className="text-[10px] font-medium mt-1 whitespace-nowrap">
                  {item.label}
                </span>
              </button>
            );
          })}
        </nav>
      </div>
    </div>
  );
};
