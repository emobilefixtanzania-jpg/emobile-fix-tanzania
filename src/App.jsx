import React, { useState } from 'react';

const PACKAGES = [
  {
    id: 'starter',
    image: '/packages/starter-pack.png',
    priceTsh: 'TZS 45,000',
    sw: {
      name: 'Kifurushi cha Mwanzo',
      desc: 'Misingi ya ufundi wa simu, utambuzi wa hitilafu na zana za kuanzia.',
    },
    en: {
      name: 'Starter Pack',
      desc: 'Mobile repair fundamentals, fault diagnostics, and beginner toolkit guide.',
    },
  },
  {
    id: 'professional',
    image: '/packages/professional-pack.png',
    priceTsh: 'TZS 85,000',
    sw: {
      name: 'Kifurushi cha Kitaalamu',
      desc: 'Michoro ya saketi (schematics), ubadilishaji IC na mbinu za haraka.',
    },
    en: {
      name: 'Professional Pack',
      desc: 'Schematic libraries, IC replacement workflows, and board-level fixes.',
    },
  },
  {
    id: 'master',
    image: '/packages/master-pack.png',
    priceTsh: 'TZS 140,000',
    sw: {
      name: 'Kifurushi cha Bingwa',
      desc: 'Mwongozo kamili wa micro-soldering, power rails na utatuzi wa kina.',
    },
    en: {
      name: 'Master Pack',
      desc: 'Complete micro-soldering manual, power rail tracing, and deep repairs.',
    },
  },
  {
    id: 'laptop',
    image: '/packages/computer-laptop-guide.png',
    priceTsh: 'TZS 95,000',
    sw: {
      name: 'Mwongozo wa Kompyuta & Laptop',
      desc: 'Ukarabati wa motherboard za laptop, BIOS na mfumo wa umeme.',
    },
    en: {
      name: 'Computer & Laptop Guide',
      desc: 'Laptop motherboard repair, BIOS recovery, and power circuit notes.',
    },
  },
  {
    id: 'bundle',
    image: '/packages/complete-bundle.png',
    priceTsh: 'TZS 250,000',
    sw: {
      name: 'Kifurushi Kamili (Bundle)',
      desc: 'Vifurushi vyote pamoja na masasisho ya mara kwa mara ya maktaba.',
    },
    en: {
      name: 'Complete Bundle',
      desc: 'All repair packs combined with ongoing schematic and guide updates.',
    },
  },
];

const COPY = {
  sw: {
    brand: 'EMOBILE FIX TANZANIA',
    tagline: 'Maktaba ya ufundi, michoro ya saketi na vifurushi vya mafunzo.',
    packagesTitle: 'Vifurushi vya Mafunzo & Ufundi',
    orderBtn: 'Agiza Kupitia WhatsApp',
    adminBtn: 'Eneo la Admin',
    adminTitle: 'Muhtasari wa Usimamizi (CMS)',
    adminNote: 'Unaweza kuhariri bei na majina ya vifurushi ndani ya src/App.jsx na kusukuma GitHub.',
    close: 'Funga',
  },
  en: {
    brand: 'EMOBILE FIX TANZANIA',
    tagline: 'Technical repair knowledge base, schematics, and training packs.',
    packagesTitle: 'Training & Repair Packages',
    orderBtn: 'Order via WhatsApp',
    adminBtn: 'Admin Portal',
    adminTitle: 'Admin CMS Overview',
    adminNote: 'Edit package pricing and copy inside src/App.jsx and push to GitHub.',
    close: 'Close',
  },
};

export default function App() {
  const [lang, setLang] = useState('sw');
  const [showAdmin, setShowAdmin] = useState(false);

  const t = COPY[lang];

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100">
      <header className="sticky top-0 z-20 border-b border-slate-800 bg-slate-950/90 backdrop-blur">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-4">
          <div>
            <h1 className="text-lg font-bold tracking-wide text-emerald-400">
              {t.brand}
            </h1>
            <p className="text-xs text-slate-400">{t.tagline}</p>
          </div>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => setLang(lang === 'sw' ? 'en' : 'sw')}
              className="rounded-lg border border-emerald-500/50 bg-emerald-500/10 px-3 py-1.5 text-xs font-semibold text-emerald-300 hover:bg-emerald-500/20"
            >
              {lang === 'sw' ? 'SW | EN' : 'EN | SW'}
            </button>
            <button
              type="button"
              onClick={() => setShowAdmin(true)}
              className="rounded-lg bg-slate-800 px-3 py-1.5 text-xs font-medium text-slate-200 hover:bg-slate-700"
            >
              {t.adminBtn}
            </button>
          </div>
        </div>
      </header>

      <main className="mx-auto max-w-6xl px-4 py-8">
        <h2 className="mb-6 text-xl font-semibold text-white">
          {t.packagesTitle}
        </h2>

        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {PACKAGES.map((pkg) => {
            const info = pkg[lang];
            const message = encodeURIComponent(
              `${t.orderBtn}: ${info.name} (${pkg.priceTsh})`
            );
            return (
              <article
                key={pkg.id}
                className="flex flex-col overflow-hidden rounded-2xl border border-slate-800 bg-slate-900"
              >
                <img
                  src={pkg.image}
                  alt={info.name}
                  className="h-48 w-full object-cover bg-slate-800"
                />
                <div className="flex flex-1 flex-col justify-between p-4">
                  <div>
                    <div className="flex items-start justify-between gap-2">
                      <h3 className="text-base font-bold text-white">
                        {info.name}
                      </h3>
                      <span className="shrink-0 rounded-md bg-emerald-500/15 px-2 py-0.5 text-xs font-semibold text-emerald-300">
                        {pkg.priceTsh}
                      </span>
                    </div>
                    <p className="mt-2 text-sm text-slate-300">{info.desc}</p>
                  </div>

                  <a
                    href={`https://wa.me/?text=${message}`}
                    target="_blank"
                    rel="noreferrer"
                    className="mt-4 inline-flex w-full items-center justify-center rounded-xl bg-emerald-500 px-4 py-2.5 text-sm font-semibold text-slate-950 hover:bg-emerald-400"
                  >
                    {t.orderBtn}
                  </a>
                </div>
              </article>
            );
          })}
        </div>
      </main>

      {showAdmin && (
        <div className="fixed inset-0 z-30 flex items-center justify-center bg-black/70 p-4">
          <div className="w-full max-w-md rounded-2xl border border-slate-700 bg-slate-900 p-6">
            <h3 className="text-lg font-bold text-white">{t.adminTitle}</h3>
            <p className="mt-2 text-sm text-slate-300">{t.adminNote}</p>
            <button
              type="button"
              onClick={() => setShowAdmin(false)}
              className="mt-5 w-full rounded-xl bg-emerald-500 py-2 text-sm font-semibold text-slate-950"
            >
              {t.close}
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
