import React, { useMemo, useState } from 'react';
import { motion } from 'motion/react';
import { ArrowRight, X } from 'lucide-react';
import { ProjectCategory, PROJECTS, ProjectWeb } from '../data/maisonData';

const CATEGORIES: ProjectCategory[] = [
  'Tous',
  'Aménagement',
  'Construction',
  'Décoration',
  'Design 3D',
];

export const GalleryShowcase: React.FC<{
  onInspectInMobile: (projectId: string) => void;
}> = ({ onInspectInMobile }) => {
  const [filter, setFilter] = useState<ProjectCategory>('Tous');
  const [lightboxProject, setLightboxProject] = useState<ProjectWeb | null>(null);
  const [activeImageIdx, setActiveImageIdx] = useState(0);

  const items = useMemo(() => {
    if (filter === 'Tous') return PROJECTS;
    return PROJECTS.filter((p) => p.category === filter);
  }, [filter]);

  return (
    <section className="mx-auto max-w-[1200px] px-6 py-12">
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 border-b border-[#111527]/10 pb-8">
        <div>
          <p className="text-xs font-semibold text-[#CA9845]">
            Monographie & Portfolio
          </p>
          <h2 className="font-display text-4xl font-semibold text-[#111527] mt-1 tracking-tight">
            Réalisations architecturales
          </h2>
          <p className="text-sm text-[#5A6073] mt-2 max-w-xl leading-relaxed">
            Sélection de résidences privées, penthouses parisiens et études 3D réalisés par l’atelier MAISON ARCHI.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-1.5 bg-[#F5F0E6] p-1 rounded-xl">
          {CATEGORIES.map((cat) => {
            const active = filter === cat;
            return (
              <button
                key={cat}
                type="button"
                onClick={() => setFilter(cat)}
                className={`px-3.5 py-2 rounded-lg text-xs font-medium whitespace-nowrap shrink-0 transition-colors cursor-pointer ${
                  active
                    ? 'bg-[#111527] text-[#DFB976]'
                    : 'text-[#5A6073] hover:text-[#111527]'
                }`}
              >
                {cat}
              </button>
            );
          })}
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7 mt-10">
        {items.map((project, idx) => (
          <motion.article
            key={project.id}
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.28, delay: idx * 0.04 }}
            className={`group rounded-2xl bg-white border border-[#111527]/8 overflow-hidden flex flex-col ${
              idx === 0 && filter === 'Tous' ? 'lg:col-span-2' : ''
            }`}
          >
            <button
              type="button"
              onClick={() => {
                setActiveImageIdx(0);
                setLightboxProject(project);
              }}
              className={`relative w-full overflow-hidden bg-[#111527] text-left cursor-pointer ${
                idx === 0 && filter === 'Tous' ? 'h-80' : 'h-64'
              }`}
            >
              <img
                src={project.coverImage}
                alt={project.title}
                referrerPolicy="no-referrer"
                className="w-full h-full object-cover group-hover:scale-[1.03] transition-transform duration-500"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#111527]/75 via-transparent to-transparent" />
              <div className="absolute bottom-4 left-5 right-5">
                <div className="text-xs text-[#DFB976]">
                  {project.category} · {project.location} · {project.surface}
                </div>
                <h3 className="font-display text-2xl font-semibold text-white mt-0.5">
                  {project.title}
                </h3>
              </div>
            </button>

            <div className="p-5 flex-1 flex flex-col justify-between">
              <p className="text-sm text-[#5A6073] leading-relaxed">
                {project.summary}
              </p>
              <div className="mt-4 pt-4 border-t border-[#111527]/8 flex items-center justify-between gap-4">
                <span className="text-xs text-[#5A6073] tabular-nums">
                  Livraison {project.year} · {project.duration}
                </span>
                <button
                  type="button"
                  onClick={() => onInspectInMobile(project.id)}
                  className="text-xs font-semibold text-[#111527] hover:text-[#CA9845] inline-flex items-center gap-1.5 whitespace-nowrap shrink-0 transition-colors cursor-pointer"
                >
                  <span>Ouvrir dans l’app</span>
                  <ArrowRight className="w-3.5 h-3.5 text-[#CA9845]" />
                </button>
              </div>
            </div>
          </motion.article>
        ))}
      </div>

      {/* Lightbox Modal */}
      {lightboxProject && (
        <div
          className="fixed inset-0 z-50 bg-[#111527]/85 backdrop-blur-sm flex items-center justify-center p-4 md:p-8"
          onClick={() => setLightboxProject(null)}
        >
          <div
            className="relative w-full max-w-4xl rounded-3xl bg-[#FAF7F2] overflow-hidden shadow-2xl border border-[#CA9845]/30"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              onClick={() => setLightboxProject(null)}
              aria-label="Fermer la fiche projet"
              className="absolute top-4 right-4 z-10 w-10 h-10 rounded-full bg-[#111527] text-white flex items-center justify-center hover:bg-[#CA9845] hover:text-[#111527] transition-colors cursor-pointer"
            >
              <X className="w-5 h-5" />
            </button>

            <div className="grid grid-cols-1 md:grid-cols-2 items-stretch">
              <div className="bg-[#111527] flex flex-col">
                <div className="h-72 md:h-96 flex-1">
                  <img
                    src={
                      lightboxProject.gallery[activeImageIdx] ??
                      lightboxProject.coverImage
                    }
                    alt={lightboxProject.title}
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-cover"
                  />
                </div>
                <div className="p-3 flex gap-2 bg-[#111527]">
                  {lightboxProject.gallery.map((img, i) => (
                    <button
                      key={img + i}
                      type="button"
                      onClick={() => setActiveImageIdx(i)}
                      className={`w-16 h-12 rounded-lg overflow-hidden border-2 transition-all cursor-pointer ${
                        activeImageIdx === i
                          ? 'border-[#CA9845] opacity-100'
                          : 'border-transparent opacity-60 hover:opacity-100'
                      }`}
                    >
                      <img
                        src={img}
                        alt=""
                        referrerPolicy="no-referrer"
                        className="w-full h-full object-cover"
                      />
                    </button>
                  ))}
                </div>
              </div>

              <div className="p-6 md:p-8 flex flex-col justify-between">
                <div>
                  <p className="text-xs font-semibold text-[#CA9845]">
                    {lightboxProject.category} · {lightboxProject.location} ·{' '}
                    {lightboxProject.year}
                  </p>
                  <h3 className="font-display text-3xl font-bold text-[#111527] mt-1">
                    {lightboxProject.title}
                  </h3>
                  <p className="text-sm text-[#111527]/85 mt-3 leading-relaxed">
                    {lightboxProject.story}
                  </p>

                  <div className="mt-5 pt-5 border-t border-[#111527]/10">
                    <div className="text-xs font-semibold text-[#111527] mb-2">
                      Matériaux & finitions
                    </div>
                    <div className="flex flex-wrap gap-x-4 gap-y-1.5 text-xs text-[#5A6073]">
                      {lightboxProject.materials.map((m, i) => (
                        <span key={m}>
                          {m}
                          {i < lightboxProject.materials.length - 1 ? ' ·' : ''}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>

                <div className="mt-6 flex items-center justify-between gap-4 pt-4 border-t border-[#111527]/10">
                  <span className="text-xs text-[#5A6073] tabular-nums">
                    {lightboxProject.surface} · {lightboxProject.duration}
                  </span>
                  <button
                    type="button"
                    onClick={() => {
                      const id = lightboxProject.id;
                      setLightboxProject(null);
                      onInspectInMobile(id);
                    }}
                    className="px-4 py-2.5 rounded-xl bg-[#111527] text-white text-xs font-semibold hover:bg-[#1C223D] transition-colors cursor-pointer"
                  >
                    Voir dans l’app Android
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
};
