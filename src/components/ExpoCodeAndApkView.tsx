import React, { useState } from 'react';
import { Check, Copy, FileCode2, FolderOpen, Smartphone, Terminal } from 'lucide-react';
import { EXPO_SOURCE_FILES, ExpoSourceFile } from '../data/expoFiles';

export const ExpoCodeAndApkView: React.FC<{ initialTab?: 'code' | 'apk' }> = ({
  initialTab = 'code',
}) => {
  const [section, setSection] = useState<'code' | 'apk'>(initialTab);
  const [selectedFile, setSelectedFile] = useState<ExpoSourceFile>(
    EXPO_SOURCE_FILES[0]
  );
  const [copiedId, setCopiedId] = useState<string | null>(null);

  const copyText = async (id: string, text: string) => {
    try {
      await navigator.clipboard.writeText(text);
      setCopiedId(id);
      setTimeout(() => setCopiedId((prev) => (prev === id ? null : prev)), 2000);
    } catch {
      // Clipboard fallback ignored if blocked in iframe
    }
  };

  const groups: ExpoSourceFile['group'][] = [
    'Configuration',
    'Navigation & Thème',
    'Écrans',
    'Composants',
  ];

  const easSteps = [
    {
      step: '01',
      title: 'Installer les dépendances du projet mobile',
      description:
        'Placez-vous dans le dossier mobile-expo généré dans cet espace de travail et installez tous les paquets React Native et Expo SDK 52.',
      command: 'cd mobile-expo && npm install',
    },
    {
      step: '02',
      title: 'Tester immédiatement sur Android avec Expo Go',
      description:
        'Démarrez Metro Bundler puis scannez le QR code depuis l’application Expo Go sur Android ou lancez l’émulateur Android Studio.',
      command: 'npx expo start --android',
    },
    {
      step: '03',
      title: 'Installer Expo EAS CLI et se connecter',
      description:
        'EAS Build compile votre application Android dans le cloud sans nécessiter de configuration locale complexe du SDK Android.',
      command: 'npm install -g eas-cli && eas login',
    },
    {
      step: '04',
      title: 'Configurer le projet et générer l’APK installable',
      description:
        'Le profil "preview" dans mobile-expo/eas.json est déjà configuré avec buildType: "apk" pour produire un fichier .apk directement téléchargeable.',
      command: 'eas build:configure && eas build -p android --profile preview',
    },
  ];

  return (
    <section className="mx-auto max-w-[1200px] px-6 py-10">
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 border-b border-[#111527]/10 pb-6">
        <div>
          <p className="text-xs font-semibold text-[#CA9845]">
            React Native · Expo SDK 52 · Android
          </p>
          <h2 className="font-display text-4xl font-semibold text-[#111527] mt-1">
            Code Source & Compilation APK
          </h2>
          <p className="text-sm text-[#5A6073] mt-2 max-w-2xl">
            L’ensemble du code source React Native TypeScript est disponible dans le dossier{' '}
            <code className="font-mono text-xs bg-[#F5F0E6] px-1.5 py-0.5 rounded text-[#111527]">
              mobile-expo/
            </code>{' '}
            avec configuration Android et profil EAS Build prêt pour générer un APK.
          </p>
        </div>

        <div className="flex items-center gap-1 bg-[#F5F0E6] p-1 rounded-xl shrink-0">
          <button
            type="button"
            onClick={() => setSection('code')}
            className={`px-4 py-2 rounded-lg text-xs font-semibold inline-flex items-center gap-2 transition-colors cursor-pointer ${
              section === 'code'
                ? 'bg-[#111527] text-[#DFB976]'
                : 'text-[#5A6073] hover:text-[#111527]'
            }`}
          >
            <FileCode2 className="w-3.5 h-3.5" />
            <span>Explorateur de code</span>
          </button>
          <button
            type="button"
            onClick={() => setSection('apk')}
            className={`px-4 py-2 rounded-lg text-xs font-semibold inline-flex items-center gap-2 transition-colors cursor-pointer ${
              section === 'apk'
                ? 'bg-[#111527] text-[#DFB976]'
                : 'text-[#5A6073] hover:text-[#111527]'
            }`}
          >
            <Smartphone className="w-3.5 h-3.5" />
            <span>Installation & Build APK</span>
          </button>
        </div>
      </div>

      {section === 'code' ? (
        <div className="mt-8 grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
          {/* File Tree Sidebar */}
          <aside className="lg:col-span-4 rounded-2xl bg-white border border-[#111527]/10 p-4 overflow-y-auto max-h-[680px]">
            <div className="flex items-center gap-2 text-xs font-semibold text-[#111527] pb-3 border-b border-[#111527]/8">
              <FolderOpen className="w-4 h-4 text-[#CA9845]" />
              <span>mobile-expo/</span>
            </div>

            <div className="mt-4 space-y-5">
              {groups.map((group) => (
                <div key={group}>
                  <div className="text-[11px] font-semibold text-[#5A6073] mb-1.5 px-2">
                    {group}
                  </div>
                  <div className="space-y-1">
                    {EXPO_SOURCE_FILES.filter((f) => f.group === group).map(
                      (file) => {
                        const active = selectedFile.path === file.path;
                        return (
                          <button
                            key={file.path}
                            type="button"
                            onClick={() => setSelectedFile(file)}
                            className={`w-full text-left px-3 py-2 rounded-lg font-mono text-xs transition-colors truncate cursor-pointer ${
                              active
                                ? 'bg-[#111527] text-[#DFB976]'
                                : 'text-[#111527]/80 hover:bg-[#FAF7F2]'
                            }`}
                          >
                            {file.path.replace('mobile-expo/', '')}
                          </button>
                        );
                      }
                    )}
                  </div>
                </div>
              ))}
            </div>
          </aside>

          {/* Code Viewer */}
          <div className="lg:col-span-8 rounded-2xl bg-[#111527] text-[#FAF7F2] border border-[#CA9845]/25 overflow-hidden flex flex-col max-h-[680px]">
            <div className="px-5 py-3.5 border-b border-white/10 flex items-center justify-between gap-4">
              <span className="font-mono text-xs text-[#DFB976] truncate">
                {selectedFile.path}
              </span>
              <button
                type="button"
                onClick={() => copyText(selectedFile.path, selectedFile.content)}
                className="px-3 py-1.5 rounded-lg bg-white/10 hover:bg-white/15 text-xs font-medium text-white inline-flex items-center gap-1.5 whitespace-nowrap shrink-0 transition-colors cursor-pointer"
              >
                {copiedId === selectedFile.path ? (
                  <>
                    <Check className="w-3.5 h-3.5 text-[#CA9845]" />
                    <span>Copié</span>
                  </>
                ) : (
                  <>
                    <Copy className="w-3.5 h-3.5" />
                    <span>Copier le fichier</span>
                  </>
                )}
              </button>
            </div>
            <pre className="p-5 overflow-auto text-xs leading-relaxed font-mono text-[#F5F0E6]/90 flex-1">
              <code>{selectedFile.content}</code>
            </pre>
          </div>
        </div>
      ) : (
        <div className="mt-8 grid grid-cols-1 lg:grid-cols-12 gap-8">
          <div className="lg:col-span-7 space-y-4">
            {easSteps.map((item) => (
              <div
                key={item.step}
                className="rounded-2xl bg-white border border-[#111527]/10 p-6"
              >
                <div className="flex items-start gap-4">
                  <span className="font-display font-bold text-2xl text-[#CA9845] leading-none mt-0.5">
                    {item.step}
                  </span>
                  <div className="flex-1 min-w-0">
                    <h3 className="text-base font-semibold text-[#111527]">
                      {item.title}
                    </h3>
                    <p className="text-sm text-[#5A6073] mt-1.5 leading-relaxed">
                      {item.description}
                    </p>
                    <div className="mt-3.5 flex items-center justify-between gap-3 rounded-xl bg-[#111527] px-4 py-3 text-[#FAF7F2]">
                      <div className="flex items-center gap-2.5 min-w-0">
                        <Terminal className="w-4 h-4 text-[#CA9845] shrink-0" />
                        <code className="font-mono text-xs text-[#DFB976] truncate">
                          {item.command}
                        </code>
                      </div>
                      <button
                        type="button"
                        onClick={() => copyText(item.step, item.command)}
                        className="text-xs text-[#F5F0E6]/80 hover:text-white inline-flex items-center gap-1 shrink-0 cursor-pointer"
                      >
                        {copiedId === item.step ? (
                          <Check className="w-3.5 h-3.5 text-[#CA9845]" />
                        ) : (
                          <Copy className="w-3.5 h-3.5" />
                        )}
                        <span>{copiedId === item.step ? 'Copié' : 'Copier'}</span>
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>

          <div className="lg:col-span-5 space-y-5">
            <div className="rounded-2xl bg-[#111527] text-white p-6 border border-[#CA9845]/30">
              <p className="text-xs font-semibold text-[#DFB976]">
                Configuration Android incluse
              </p>
              <h3 className="font-display text-2xl font-semibold mt-1">
                Détails du package Android
              </h3>
              <dl className="mt-5 space-y-3 text-xs border-t border-white/10 pt-4">
                <div className="flex justify-between gap-4">
                  <dt className="text-[#F5F0E6]/70">Identifiant Android</dt>
                  <dd className="font-mono text-[#DFB976]">com.maisonarchi.app</dd>
                </div>
                <div className="flex justify-between gap-4">
                  <dt className="text-[#F5F0E6]/70">Framework</dt>
                  <dd className="font-medium">React Native 0.76 · Expo SDK 52</dd>
                </div>
                <div className="flex justify-between gap-4">
                  <dt className="text-[#F5F0E6]/70">Format de sortie preview</dt>
                  <dd className="font-mono text-[#DFB976]">.APK (installation directe)</dd>
                </div>
                <div className="flex justify-between gap-4">
                  <dt className="text-[#F5F0E6]/70">Format Play Store</dt>
                  <dd className="font-mono text-[#DFB976]">.AAB (profil production)</dd>
                </div>
              </dl>
            </div>

            <div className="rounded-2xl bg-white border border-[#111527]/10 p-6">
              <h3 className="font-display text-xl font-semibold text-[#111527]">
                Installer l’APK sur votre téléphone
              </h3>
              <ol className="mt-3 space-y-2.5 text-sm text-[#5A6073] list-decimal list-inside leading-relaxed">
                <li>
                  À la fin de <code className="font-mono text-xs">eas build</code>, scannez le QR code affiché dans votre terminal avec votre smartphone Android.
                </li>
                <li>
                  Téléchargez le fichier <code className="font-mono text-xs">maison-archi.apk</code> depuis votre page Expo.
                </li>
                <li>
                  Autorisez l’installation depuis votre navigateur si Android le demande, puis ouvrez MAISON ARCHI.
                </li>
              </ol>
            </div>
          </div>
        </div>
      )}
    </section>
  );
};
