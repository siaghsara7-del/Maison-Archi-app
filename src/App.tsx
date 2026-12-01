import React, { useState } from 'react';
import { ArrowRight, Code2, Layers, Mail, MapPin, Phone, Smartphone } from 'lucide-react';
import { ExpoCodeAndApkView } from './components/ExpoCodeAndApkView';
import { GalleryShowcase } from './components/GalleryShowcase';
import { MobileAppPreview, MobileTab } from './components/MobileAppPreview';
import { IMAGES, PROJECTS, SERVICES, STUDIO_INFO } from './data/maisonData';

type WorkspaceView = 'app' | 'gallery' | 'code' | 'apk';

export default function App() {
  const [view, setView] = useState<WorkspaceView>('app');
  const [mobileTab, setMobileTab] = useState<MobileTab>('Accueil');
  const [selectedProjectId, setSelectedProjectId] = useState<string | null>(null);

  const jumpToMobileScreen = (tab: MobileTab, projectId: string | null = null) => {
    setView('app');
    setMobileTab(tab);
    setSelectedProjectId(projectId);
  };

  const screenList: {
    label: string;
    detail: string;
    tab: MobileTab;
    projectId?: string;
  }[] = [
    { label: '01. Accueil', detail: 'Identité MAISON ARCHI & réalisations phares', tab: 'Accueil' },
    { label: '02. À Propos', detail: 'Histoire de l’agence à Casablanca & 3 piliers', tab: 'APropos' },
    { label: '03. Services', detail: 'Aménagement, Construction, Ameublement, Décoration, Design 3D', tab: 'Services' },
    { label: '04. Projets', detail: 'Galerie filtrable par discipline architecturale', tab: 'Projets' },
    {
      label: '05. Détail Projet',
      detail: 'Fiche complète, matériaux & galerie photo interactive',
      tab: 'Projets',
      projectId: PROJECTS[0].id,
    },
    { label: '06. Contact', detail: 'Téléphone, WhatsApp, carte GPS, réseaux & étude', tab: 'Contact' },
  ];

  const paletteSwatches = [
    { name: 'Bleu Nuit', hex: '#111527', textLight: true },
    { name: 'Or Brossé', hex: '#CA9845', textLight: false },
    { name: 'Beige Pierre', hex: '#F5F0E6', textLight: false },
    { name: 'Blanc Galerie', hex: '#FFFFFF', textLight: false },
  ];

  return (
    <div className="min-h-screen flex flex-col bg-[#FAF7F2] text-[#111527]">
      {/* 3-Zone Top Bar Contract */}
      <header className="sticky top-0 z-40 bg-[#FAF7F2]/92 backdrop-blur-md border-b border-[#111527]/10">
        <div className="mx-auto max-w-[1200px] px-6 h-16 flex items-center justify-between gap-8">
          {/* Zone 1: Official MAISON ARCHI Logo */}
          <button
            type="button"
            onClick={() => jumpToMobileScreen('Accueil')}
            aria-label="MAISON ARCHI Accueil"
            className="flex items-center whitespace-nowrap shrink-0 cursor-pointer"
          >
            <img
              src={IMAGES.logo}
              alt="MAISON ARCHI"
              className="h-11 w-auto object-contain"
            />
          </button>

          {/* Zone 2: 4 Clean Single-Line Nav Links */}
          <nav
            aria-label="Navigation principale"
            className="hidden md:flex items-center gap-7 text-sm font-medium text-[#5A6073]"
          >
            <button
              type="button"
              onClick={() => setView('app')}
              className={`whitespace-nowrap shrink-0 py-1 border-b-2 transition-colors cursor-pointer ${
                view === 'app'
                  ? 'border-[#CA9845] text-[#111527] font-semibold'
                  : 'border-transparent hover:text-[#111527]'
              }`}
            >
              Application
            </button>
            <button
              type="button"
              onClick={() => setView('gallery')}
              className={`whitespace-nowrap shrink-0 py-1 border-b-2 transition-colors cursor-pointer ${
                view === 'gallery'
                  ? 'border-[#CA9845] text-[#111527] font-semibold'
                  : 'border-transparent hover:text-[#111527]'
              }`}
            >
              Réalisations
            </button>
            <button
              type="button"
              onClick={() => setView('code')}
              className={`whitespace-nowrap shrink-0 py-1 border-b-2 transition-colors cursor-pointer ${
                view === 'code'
                  ? 'border-[#CA9845] text-[#111527] font-semibold'
                  : 'border-transparent hover:text-[#111527]'
              }`}
            >
              Code Expo
            </button>
            <button
              type="button"
              onClick={() => setView('apk')}
              className={`whitespace-nowrap shrink-0 py-1 border-b-2 transition-colors cursor-pointer ${
                view === 'apk'
                  ? 'border-[#CA9845] text-[#111527] font-semibold'
                  : 'border-transparent hover:text-[#111527]'
              }`}
            >
              Guide APK
            </button>
          </nav>

          {/* Zone 3: Single Primary Action */}
          <div className="shrink-0">
            <button
              type="button"
              onClick={() => jumpToMobileScreen('Contact')}
              className="px-4 py-2 rounded-xl bg-[#111527] text-white text-xs font-semibold hover:bg-[#1C223D] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              Prendre rendez-vous
            </button>
          </div>
        </div>

        {/* Mobile sub-navigation strip for small screens */}
        <div className="flex md:hidden items-center justify-around border-t border-[#111527]/8 px-3 py-2 text-xs">
          {(
            [
              { id: 'app', label: 'Application' },
              { id: 'gallery', label: 'Réalisations' },
              { id: 'code', label: 'Code Expo' },
              { id: 'apk', label: 'Guide APK' },
            ] as const
          ).map((item) => (
            <button
              key={item.id}
              type="button"
              onClick={() => setView(item.id)}
              className={`px-2.5 py-1 rounded-md font-medium whitespace-nowrap ${
                view === item.id
                  ? 'bg-[#111527] text-[#DFB976]'
                  : 'text-[#5A6073]'
              }`}
            >
              {item.label}
            </button>
          ))}
        </div>
      </header>

      <main className="flex-1">
        {view === 'app' && (
          <>
            {/* Hero & Interactive Android Simulator */}
            <section className="mx-auto max-w-[1200px] px-6 py-10 lg:py-14">
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
                {/* Left Column: Editorial Presentation & Interactive Screen Navigator */}
                <div className="lg:col-span-6 space-y-8">
                  <div>
                    <p className="text-xs font-semibold text-[#CA9845]">
                      Application mobile Android · React Native & Expo
                    </p>
                    <h1 className="font-display text-4xl sm:text-5xl font-semibold text-[#111527] leading-[1.08] mt-2 text-balance">
                      L’architecture d’intérieur au creux de la main
                    </h1>
                    <p className="text-base text-[#5A6073] mt-4 leading-relaxed max-w-xl">
                      Découvrez l’application officielle de MAISON ARCHI : cinq pôles d’expertise, une galerie de réalisations haute définition et un lien direct avec nos architectes à Casablanca.
                    </p>

                    <div className="mt-5 grid grid-cols-1 sm:grid-cols-3 gap-2.5 text-xs">
                      <a
                        href={STUDIO_INFO.phoneHref}
                        className="flex items-center gap-2.5 rounded-xl bg-white border border-[#111527]/10 px-3.5 py-2.5 hover:border-[#CA9845] transition-colors"
                      >
                        <Phone className="w-3.5 h-3.5 text-[#CA9845] shrink-0" />
                        <span className="font-semibold text-[#111527] truncate">
                          {STUDIO_INFO.phoneDisplay}
                        </span>
                      </a>
                      <a
                        href={STUDIO_INFO.emailHref}
                        className="flex items-center gap-2.5 rounded-xl bg-white border border-[#111527]/10 px-3.5 py-2.5 hover:border-[#CA9845] transition-colors"
                      >
                        <Mail className="w-3.5 h-3.5 text-[#CA9845] shrink-0" />
                        <span className="font-semibold text-[#111527] truncate">
                          {STUDIO_INFO.email}
                        </span>
                      </a>
                      <a
                        href="https://maps.google.com/?q=10+Avenue+2+Mars+Casablanca+20490"
                        target="_blank"
                        rel="noreferrer"
                        className="flex items-center gap-2.5 rounded-xl bg-white border border-[#111527]/10 px-3.5 py-2.5 hover:border-[#CA9845] transition-colors"
                      >
                        <MapPin className="w-3.5 h-3.5 text-[#CA9845] shrink-0" />
                        <span className="font-semibold text-[#111527] truncate">
                          {STUDIO_INFO.address}
                        </span>
                      </a>
                    </div>

                    <div className="flex flex-wrap items-center gap-3 mt-6">
                      <button
                        type="button"
                        onClick={() => setView('code')}
                        className="px-5 py-2.5 rounded-xl bg-[#CA9845] text-[#111527] text-xs font-semibold inline-flex items-center gap-2 hover:bg-[#DFB976] transition-colors cursor-pointer"
                      >
                        <Code2 className="w-4 h-4" />
                        <span>Explorer le code React Native</span>
                      </button>
                      <button
                        type="button"
                        onClick={() => setView('apk')}
                        className="px-5 py-2.5 rounded-xl bg-white border border-[#111527]/15 text-[#111527] text-xs font-semibold inline-flex items-center gap-2 hover:border-[#CA9845] transition-colors cursor-pointer"
                      >
                        <Smartphone className="w-4 h-4 text-[#CA9845]" />
                        <span>Générer l’APK (EAS Build)</span>
                      </button>
                    </div>
                  </div>

                  {/* Interactive Screen Switcher */}
                  <div>
                    <div className="flex items-center justify-between mb-3">
                      <h2 className="font-display text-2xl font-semibold text-[#111527]">
                        Parcourir les six écrans
                      </h2>
                      <span className="text-xs text-[#5A6073]">
                        Navigation en direct
                      </span>
                    </div>
                    <div className="rounded-2xl bg-white border border-[#111527]/10 divide-y divide-[#111527]/8 overflow-hidden">
                      {screenList.map((item) => {
                        const isActive = item.projectId
                          ? selectedProjectId === item.projectId
                          : !selectedProjectId && mobileTab === item.tab;
                        return (
                          <button
                            key={item.label}
                            type="button"
                            onClick={() =>
                              jumpToMobileScreen(item.tab, item.projectId ?? null)
                            }
                            className={`w-full px-4 py-3.5 flex items-center justify-between gap-4 text-left transition-colors cursor-pointer ${
                              isActive
                                ? 'bg-[#111527] text-white'
                                : 'hover:bg-[#FAF7F2]'
                            }`}
                          >
                            <div className="min-w-0">
                              <div
                                className={`text-sm font-semibold ${
                                  isActive ? 'text-[#DFB976]' : 'text-[#111527]'
                                }`}
                              >
                                {item.label}
                              </div>
                              <div
                                className={`text-xs truncate mt-0.5 ${
                                  isActive ? 'text-[#F5F0E6]/80' : 'text-[#5A6073]'
                                }`}
                              >
                                {item.detail}
                              </div>
                            </div>
                            <ArrowRight
                              className={`w-4 h-4 shrink-0 ${
                                isActive ? 'text-[#CA9845]' : 'text-[#5A6073]'
                              }`}
                            />
                          </button>
                        );
                      })}
                    </div>
                  </div>

                  {/* Palette Swatches */}
                  <div className="pt-2">
                    <div className="text-xs font-semibold text-[#5A6073] mb-2.5">
                      Direction chromatique de l’application
                    </div>
                    <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5">
                      {paletteSwatches.map((swatch) => (
                        <div
                          key={swatch.hex}
                          className="rounded-xl border border-[#111527]/10 overflow-hidden bg-white"
                        >
                          <div
                            className="h-10 w-full"
                            style={{ backgroundColor: swatch.hex }}
                          />
                          <div className="px-2.5 py-2">
                            <div className="text-xs font-semibold text-[#111527]">
                              {swatch.name}
                            </div>
                            <div className="font-mono text-[11px] text-[#5A6073]">
                              {swatch.hex}
                            </div>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>

                {/* Right Column: Live Interactive Android Simulator */}
                <div className="lg:col-span-6 flex flex-col items-center">
                  <MobileAppPreview
                    activeTab={mobileTab}
                    onChangeTab={setMobileTab}
                    selectedProjectId={selectedProjectId}
                    onSelectProject={setSelectedProjectId}
                  />
                </div>
              </div>
            </section>

            {/* Full-Width 5 Services Editorial Band */}
            <section className="border-t border-[#111527]/10 bg-white">
              <div className="mx-auto max-w-[1200px] px-6 py-14">
                <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-10">
                  <div>
                    <p className="text-xs font-semibold text-[#CA9845]">
                      Disciplines intégrées
                    </p>
                    <h2 className="font-display text-3xl font-semibold text-[#111527] mt-1">
                      Cinq métiers, une signature unique
                    </h2>
                  </div>
                  <button
                    type="button"
                    onClick={() => jumpToMobileScreen('Services')}
                    className="text-xs font-semibold text-[#111527] hover:text-[#CA9845] inline-flex items-center gap-1.5 cursor-pointer"
                  >
                    <Layers className="w-4 h-4 text-[#CA9845]" />
                    <span>Ouvrir l’onglet Services dans l’app</span>
                  </button>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-5">
                  {SERVICES.map((srv) => (
                    <button
                      key={srv.id}
                      type="button"
                      onClick={() => jumpToMobileScreen('Services')}
                      className="rounded-2xl bg-[#FAF7F2] border border-[#111527]/8 p-5 text-left hover:border-[#CA9845] transition-colors flex flex-col justify-between cursor-pointer"
                    >
                      <div>
                        <span className="font-display font-bold text-2xl text-[#CA9845]">
                          {srv.index}
                        </span>
                        <h3 className="font-display text-xl font-semibold text-[#111527] mt-2">
                          {srv.title}
                        </h3>
                        <p className="text-xs text-[#5A6073] mt-1.5 leading-relaxed">
                          {srv.subtitle}
                        </p>
                      </div>
                      <span className="mt-4 pt-3 border-t border-[#111527]/8 text-[11px] font-medium text-[#111527] block">
                        {srv.duration}
                      </span>
                    </button>
                  ))}
                </div>
              </div>
            </section>
          </>
        )}

        {view === 'gallery' && (
          <GalleryShowcase
            onInspectInMobile={(projectId) =>
              jumpToMobileScreen('Projets', projectId)
            }
          />
        )}

        {view === 'code' && <ExpoCodeAndApkView initialTab="code" />}
        {view === 'apk' && <ExpoCodeAndApkView initialTab="apk" />}
      </main>

      <footer className="border-t border-[#111527]/10 bg-[#111527] text-[#F5F0E6]">
        <div className="mx-auto max-w-[1200px] px-6 py-8 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6 text-xs">
          <div className="flex items-center gap-4">
            <div className="rounded-xl bg-[#FAF7F2] px-3 py-1.5 shrink-0">
              <img
                src={IMAGES.logo}
                alt="MAISON ARCHI"
                className="h-10 w-auto object-contain"
              />
            </div>
            <div>
              <p className="text-[#FAF7F2] font-medium">
                {STUDIO_INFO.address}
              </p>
              <p className="text-[#F5F0E6]/75 mt-1">
                {STUDIO_INFO.phoneDisplay} · {STUDIO_INFO.email}
              </p>
            </div>
          </div>
          <div className="flex items-center gap-6 text-[#F5F0E6]/75">
            <button
              type="button"
              onClick={() => setView('code')}
              className="hover:text-[#CA9845] transition-colors cursor-pointer"
            >
              Code React Native Expo
            </button>
            <button
              type="button"
              onClick={() => setView('apk')}
              className="hover:text-[#CA9845] transition-colors cursor-pointer"
            >
              Documentation EAS APK
            </button>
            <span>© {new Date().getFullYear()} MAISON ARCHI</span>
          </div>
        </div>
      </footer>
    </div>
  );
}
