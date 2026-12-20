'use client';



import { useEffect, useState, useMemo, Suspense } from 'react';

import { useRouter, useSearchParams } from 'next/navigation';

import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';

import { getMe, clearToken, type User, type App } from '@/lib/api';

import { UI, iconForApp } from '@/lib/icons';

import { WeatherWidget } from '@/components/WeatherWidget';
import PushBanner from '@/components/push/PushBanner';
import { listConversations } from '@/lib/messagerie-api';
import { setAppBadge } from '@/lib/app-badge';
import Avatar from '@/components/Avatar';

// Maquette du nouveau site du Centre dentaire Blanchette (2026-12-17, rangée en dossiers le 2026-12-20).
// Travail ne montre plus qu'une tuile-dossier ; elle ouvre ?realm=work&dossier=site-cdb : la V3 en vedette et
// des sous-dossiers par style. Chaque version ouvre la page « Comparer », dont le bouton Retour revient ici.
// Le site lui-même reste public (sans connexion) pour pouvoir l'envoyer; seule la tuile est réservée à Martin.
type CdbVersion = [number, string, string];
const CDB_BASE: CdbVersion = [3, 'V3 Équilibrée', 'La version de base, celle que tu as aimée'];
const CDB_GROUPS: { key: string; name: string; description: string; versions: CdbVersion[] }[] = [
  { key: 'sobres', name: 'Sobres et rassurantes', description: 'Claires, posées, faciles à lire', versions: [
    [4, 'V4 Sobre et professionnelle', 'Structurée, blocs sarcelle, effets minimes'],
    [7, 'V7 Guidée', 'On choisit son besoin (« J’ai mal »), le site montre le chemin'],
    [8, 'V8 En douceur', 'Pour les patients nerveux : calme, lent, beaucoup d’air'],
  ] },
  { key: 'spectacle', name: 'Prestige et spectacle', description: 'Grandes photos, mouvement, effets', versions: [
    [5, 'V5 Prestige', 'Grande photo pleine page, style éditorial'],
    [6, 'V6 Grand spectacle (full effets)', 'Mouvement partout : photo animée, phrase cinétique'],
    [9, 'V9 Techno 3D', 'Une dent 3D montre CEREC, Solea, EMS et la radio'],
    [10, 'V10 Zéro garde-fou', 'La stagiaire folle : on brosse le site, cartes, laser'],
  ] },
  { key: 'cinema', name: 'Série cinéma', description: 'Les photos bougent comme une caméra quand on défile', versions: [
    [11, 'V11 Bande-annonce', 'Noir, bandes de film, cartons de titre'],
    [12, 'V12 Plan-séquence', 'Une seule prise qui traverse la clinique'],
    [13, 'V13 Documentaire', 'Entrevue de Dre Blanchette, sous-titres'],
    [14, 'V14 Clair-obscur', 'Noir et blanc, projecteur, la couleur revient'],
    [15, 'V15 Pellicule', 'Film argentique qui défile de côté'],
  ] },
  { key: 'gabarits', name: 'Inspirées des gabarits', description: 'Idées tirées de la page de gabarits animés', versions: [
    [16, 'V16 Grand titre', 'Un mot géant sur la photo, cartes en verre givré'],
    [17, 'V17 Vitrine', 'Fond sombre, petites cartes d’info qui flottent'],
    [18, 'V18 Galerie', 'Photos qui glissent en deux rangées, FAQ'],
    [19, 'V19 Diagonale', 'Coupe en biais, index des soins en grosses lettres'],
    [20, 'V20 Monochrome', 'Tout en tons de sarcelle, cadres décalés'],
  ] },
];
const CDB_COUNT = 1 + CDB_GROUPS.reduce((n, g) => n + g.versions.length, 0);
const cdbApp = ([n, label, description]: CdbVersion): App => ({
  id: -1000 - n,
  slug: `nouveau-site-cdb-v${n}`,
  name: `Site CDB · ${label}`,
  description,
  url: `/nouveau-site-cdb/comparer/?v=${n}&mc=1`,
  icon: 'tooth',
  color: '#0F4C44',
  isMockup: false,
  isActive: true,
  realm: 'WORK',
});
const NOUVEAU_SITE_CDB: App[] = [{
  id: -1000,
  slug: 'nouveau-site-cdb',
  name: 'Nouveau site · Centre dentaire Blanchette',
  description: `${CDB_COUNT} versions à comparer, rangées par style`,
  url: '/dashboard/?realm=work&dossier=site-cdb',
  icon: 'tooth',
  color: '#0F4C44',
  isMockup: false,
  isActive: true,
  realm: 'WORK',
}];

// Ordre de priorité des tuiles dans le dashboard — messagerie d'abord.
const APP_PRIORITY: Record<string, number> = {
  // Plus petite valeur = première tuile. « martin » doit rester devant Carrière et devant QScale/Logifox (Travail).
  // La tuile n'apparaît que si le backend la renvoie dans /users/me — même mécanisme que Carrière (Martin seul).
  martin: -40, // 2026-10-27 : Martin, en haut de la section Travail
  carriere: -30, // 2026-10-07 : Carrière (privée Martin) tout en haut de son tableau de bord
  'formation-c2': -28, // 2026-12-02 : Formation C2 (privée Martin), juste après Carrière
  wargame: -27, // 2026-12-02 : atelier Wargame (privé Martin)
  'pop-quiz': -26, // 2026-12-08 : pop quiz à répétition espacée (privé Martin)
  'nouveau-site-cdb': -25, // 2026-12-17 : maquette du nouveau site du Centre dentaire Blanchette (Travail, Martin seul)
  'projet-chalet': -20, // 2026-10-01 : app unifiée (remplace Notre Chalet + Chantier Chalet) tout en haut
  pieces: -20, // demande Martin 2026-08-14 : Notre Chalet (pièce par pièce) tout en haut
  budget: -10, // demande Martin 2026-07-14 : Budget en premier (seuls les parents l'ont)
  messagerie: 0,
  educatif: 10,
  maison: 20,
  chalet: 30,
  chantier: 35,
  assistant: 40,
  qscale: 50,
  logifox: 60,
};



type Realm = 'FAMILY' | 'WORK';



function DashboardInner() {

  const router = useRouter();

  const params = useSearchParams();

  const realmParam = (params.get('realm') || 'family').toUpperCase() as Realm;

  const realm: Realm = realmParam === 'WORK' ? 'WORK' : 'FAMILY';

  // Dossier du nouveau site de la clinique (Travail) : ?dossier=site-cdb[&groupe=…]
  const dossier = params.get('dossier');
  const groupe = params.get('groupe');



  const [user, setUser] = useState<User | null>(null);

  const [apps, setApps] = useState<App[]>([]);

  const [loading, setLoading] = useState(true);

  const [unreadTotal, setUnreadTotal] = useState<number>(0);
  const [hasMessagerie, setHasMessagerie] = useState<boolean>(false);
  const [profileMenuOpen, setProfileMenuOpen] = useState<boolean>(false);



  useEffect(() => {

    (async () => {

      try {

        const data = await getMe();
        // Invité externe (entrepreneur, designer…) : il n'a que le Projet chalet → on l'y envoie.
        if (data.user.profile === 'GUEST') { window.location.href = '/apps/projet-chalet/'; return; }

        setUser(data.user);

        // Tuile « Nouveau site Centre dentaire Blanchette » : ajoutée ici (pas en BD) et seulement
        // pour le compte qui a déjà la tuile privée « martin ». Le site est statique, dans /public/nouveau-site-cdb/.
        const hasMartin = data.apps.some((a) => a.slug === 'martin');
        const cdb = NOUVEAU_SITE_CDB.filter((t) => !data.apps.some((a) => a.slug === t.slug));
        setApps(hasMartin ? [...data.apps, ...cdb] : data.apps);

        if (data.user.mustChangePassword) router.push('/change-password');

      } catch {

        clearToken();

        router.push('/');

      } finally {

        setLoading(false);

      }

    })();

  }, [router]);



  function handleLogout() { clearToken(); router.push('/'); }



  const filteredApps = useMemo(

    () => apps

      .filter((a) => (a.realm || 'FAMILY') === realm)

      .slice()

      .sort((a, b) => {

        const pa = APP_PRIORITY[a.slug] ?? 999;

        const pb = APP_PRIORITY[b.slug] ?? 999;

        return pa - pb;

      }),

    [apps, realm]

  );



  useEffect(() => {

    setHasMessagerie(apps.some((a) => a.slug === 'messagerie'));

  }, [apps]);



  // Compteur non-lus dans le header (poll 30s, sans bruit si échec)

  useEffect(() => {

    if (!hasMessagerie) { setUnreadTotal(0); return; }

    let cancelled = false;

    const pull = async () => {

      try {

        const convos = await listConversations();

        if (cancelled) return;

        const total = convos.reduce((acc, c) => acc + (c.unreadCount || 0), 0);

        setUnreadTotal(total);

        setAppBadge(total); // pastille iPhone home screen / dock macOS

      } catch {

        /* silencieux */

      }

    };

    pull();

    const t = window.setInterval(() => {

      if (document.visibilityState === 'visible') pull();

    }, 30000);

    const onVis = () => { if (document.visibilityState === 'visible') pull(); };

    document.addEventListener('visibilitychange', onVis);

    return () => {

      cancelled = true;

      window.clearInterval(t);

      document.removeEventListener('visibilitychange', onVis);

    };

  }, [hasMessagerie]);



  const hasMultipleRealms = useMemo(() => {

    const set = new Set(apps.map((a) => a.realm || 'FAMILY'));

    return set.size > 1;

  }, [apps]);



  // Garde-fou : si on est sur ?realm=family mais l utilisateur n a aucune app

  // Famille (acces retire), bascule automatiquement vers le realm ou il a des

  // apps. Evite l etat fantome "badge Famille mais zero tuile".

  useEffect(() => {

    if (loading || apps.length === 0) return;

    if (filteredApps.length > 0) return;

    const otherRealm: Realm = realm === 'FAMILY' ? 'WORK' : 'FAMILY';

    const otherCount = apps.filter((a) => (a.realm || 'FAMILY') === otherRealm).length;

    if (otherCount > 0) {

      router.replace(`/dashboard?realm=${otherRealm.toLowerCase()}`);

    }

  }, [loading, apps, filteredApps.length, realm, router]);



  // Vibe tokens per realm. Keep class strings literal so Tailwind JIT picks them up.

  const isWork = realm === 'WORK';

  const vibe = isWork

    ? {

        label: 'Travail',

        greeting: 'Focus',

        sub: 'Espace de travail — zen, sérieux, concentré.',

        gradient: 'from-slate-300 to-sky-400',

        blob1: 'bg-slate-500',

        blob2: 'bg-sky-500',

        adminBtn: 'border-sky-400/30 text-sky-300/90 hover:bg-sky-400/10',

        backBtn: 'border-slate-400/30 text-slate-300/90 hover:bg-slate-400/10',

      }

    : {

        label: 'Famille',

        greeting: 'Bonjour',

        sub: 'Voici tes applications disponibles.',

        gradient: 'from-neon-violet to-neon-cyan',

        blob1: 'bg-neon-violet',

        blob2: 'bg-neon-cyan',

        adminBtn: 'border-neon-violet/30 text-neon-violet/90 hover:bg-neon-violet/10',

        backBtn: 'border-white/15 text-white/70 hover:bg-white/5',

      };



  if (loading) {

    return (

      <main className="relative min-h-screen flex items-center justify-center">

        <div className="absolute inset-0 cosmic-grid" />

        <div className="spinner" style={{ width: 32, height: 32, borderWidth: 3 }} />

      </main>

    );

  }



  if (!user) return null;



  return (

    <main className="relative min-h-screen">

      <div className={`absolute inset-0 cosmic-grid ${isWork ? 'opacity-50' : ''}`} />

      {!isWork && (

        <>

          <div className="blob bg-neon-violet w-[480px] h-[480px] -top-32 -left-24 animate-pulse-slow" />

          <div className="blob bg-neon-cyan w-[400px] h-[400px] -bottom-32 -right-24 animate-pulse-slow" style={{ animationDelay: '2s' }} />

        </>

      )}

      {isWork && (

        <div className="blob bg-sky-600 w-[320px] h-[320px] -top-20 right-10 opacity-30 animate-pulse-slow" />

      )}



      <div

        className="relative z-10 max-w-6xl mx-auto px-4 sm:px-6 pb-6 sm:pb-10"

        style={{ paddingTop: 'max(1.75rem, env(safe-area-inset-top))' }}

      >

        {/* Header */}

        <header className="flex items-center justify-between gap-2 mb-6 sm:mb-12 animate-fade-up">

          <div className="flex items-center gap-2 sm:gap-3 min-w-0">

            <div className="w-10 h-10 rounded-xl overflow-hidden flex items-center justify-center flex-shrink-0 bg-cosmos-950">

              {/* eslint-disable-next-line @next/next/no-img-element */}

              <img

                src="/logo/mc-logo-80.png"

                alt="Mission Control"

                draggable={false}

                className="w-10 h-10 object-contain"

              />

            </div>

            <span className="font-display font-semibold text-lg hidden sm:inline">Mission Control</span>

            <span className="hidden sm:inline-flex text-[10px] uppercase tracking-[0.25em] px-2.5 py-1 rounded-full bg-white/5 border border-white/10 text-white/60 flex-shrink-0">

              {vibe.label}

            </span>

          </div>

          <div className="flex items-center gap-1 sm:gap-3 flex-shrink-0">

            {hasMultipleRealms && (

              <button

                onClick={() => router.push('/realms')}

                className={`text-sm w-11 h-11 sm:w-auto sm:h-auto sm:px-4 sm:py-2 rounded-xl border transition flex items-center justify-center sm:gap-2 ${vibe.backBtn}`}

                title="Changer d'espace"

                aria-label="Espaces"

              >

                <FontAwesomeIcon icon={UI.compass} className="text-sm sm:text-xs" />

                <span className="hidden sm:inline">Espaces</span>

              </button>

            )}

            {user.role === 'ADMIN' && (

              <button

                onClick={() => router.push('/admin')}

                className={`text-sm w-11 h-11 sm:w-auto sm:h-auto sm:px-4 sm:py-2 rounded-xl border transition flex items-center justify-center sm:gap-2 ${vibe.adminBtn}`}

                aria-label="Administration"

              >

                <FontAwesomeIcon icon={UI.admin} className="text-sm sm:text-xs" />

                <span className="hidden sm:inline">Administration</span>

              </button>

            )}

            {hasMessagerie && (

              <button

                onClick={() => router.push('/apps/messagerie/')}

                className="relative text-sm w-11 h-11 sm:w-auto sm:h-auto sm:px-4 sm:py-2 rounded-xl border border-sky-400/30 text-sky-200 hover:bg-sky-400/10 transition flex items-center justify-center sm:gap-2"

                aria-label={`Messagerie${unreadTotal > 0 ? ` (${unreadTotal} non lus)` : ''}`}

                title="Messagerie"

              >

                <FontAwesomeIcon icon={UI.comments} className="text-sm sm:text-xs" />

                <span className="hidden sm:inline">Messagerie</span>

                {unreadTotal > 0 && (

                  <span className="absolute -top-1 -right-1 min-w-[18px] h-[18px] px-1 rounded-full bg-sky-500 text-[10px] font-bold text-white flex items-center justify-center ring-2 ring-slate-950">

                    {unreadTotal > 99 ? '99+' : unreadTotal}

                  </span>

                )}

              </button>

            )}

            {/* Avatar rond qui ouvre le dropdown profil/déconnexion */}

            <div className="relative flex-shrink-0">

              <button

                onClick={() => setProfileMenuOpen((v) => !v)}

                className="relative h-11 w-11 rounded-full overflow-hidden ring-2 ring-white/15 hover:ring-white/30 transition flex items-center justify-center bg-slate-800"

                aria-label="Profil et déconnexion"

                aria-haspopup="menu"

                aria-expanded={profileMenuOpen}

              >

                {user.avatarData ? (

                  <Avatar userId={user.id} firstName={user.firstName} src={user.avatarData} size={44} />

                ) : (

                  <Avatar userId={user.id} firstName={user.firstName} size={44} />

                )}

              </button>

              {profileMenuOpen && (

                <>

                  <div className="fixed inset-0 z-30" onClick={() => setProfileMenuOpen(false)} aria-hidden="true" />

                  <div className="absolute right-0 top-full z-40 mt-2 w-56 overflow-hidden rounded-xl border border-white/10 bg-slate-900 shadow-2xl">

                    <div className="flex items-center gap-3 border-b border-white/5 px-3 py-3">

                      <Avatar userId={user.id} firstName={user.firstName} src={user.avatarData || null} size={36} />

                      <div className="min-w-0">

                        <p className="truncate font-semibold text-white">{user.firstName}</p>

                        <p className="truncate text-xs text-slate-400">{user.role === 'ADMIN' ? 'Administrateur' : 'Membre'}</p>

                      </div>

                    </div>

                    <button

                      type="button"

                      onClick={() => { setProfileMenuOpen(false); router.push('/profil'); }}

                      className="flex w-full items-center gap-2 px-3 py-2.5 text-left text-sm text-slate-200 hover:bg-white/5"

                    >

                      <FontAwesomeIcon icon={UI.user} className="text-xs w-4" />

                      Mon profil

                    </button>

                    <button

                      type="button"

                      onClick={() => { setProfileMenuOpen(false); handleLogout(); }}

                      className="flex w-full items-center gap-2 border-t border-white/5 px-3 py-2.5 text-left text-sm text-rose-300 hover:bg-rose-500/10"

                    >

                      <FontAwesomeIcon icon={UI.logout} className="text-xs w-4" />

                      Se déconnecter

                    </button>

                  </div>

                </>

              )}

            </div>

          </div>

        </header>



        {/* Salutation + météo */}

        <section className="mb-6 sm:mb-10 animate-fade-up">

          <div className="flex items-start justify-between gap-4 flex-wrap">

            <div className="min-w-0">

              <p className="text-white/40 text-sm tracking-wider uppercase mb-2">{vibe.label}</p>

              <h1 className="text-3xl sm:text-4xl md:text-5xl font-bold font-display">

                {vibe.greeting}, <span className={`bg-gradient-to-r ${vibe.gradient} bg-clip-text text-transparent`}>{user.firstName}</span>

              </h1>

              <p className="text-white/50 mt-3">{vibe.sub}</p>

            </div>

            {!isWork && (

              <div className="flex-shrink-0 mt-2">

                <WeatherWidget variant="compact" accentColor="#38BDF8" />

              </div>

            )}

          </div>

        </section>



        {/* Bannière d'activation des notifs — visible sur le dashboard FAMILY seulement */}

        {!isWork && <PushBanner />}



        {/* Grille d'apps (ou dossier du nouveau site de la clinique) */}

        {isWork && dossier === 'site-cdb' && filteredApps.some((a) => a.slug === 'nouveau-site-cdb') ? (

          <CdbFolder groupe={groupe} onNavigate={(url) => router.push(url)} />

        ) : filteredApps.length === 0 ? (

          <div className="glass rounded-2xl p-8 text-center text-white/60">

            Aucune application disponible dans cet espace.

          </div>

        ) : (

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3 sm:gap-5">

            {filteredApps.map((app, idx) => (

              <AppCard key={app.id} app={app} delay={idx * 80} realm={realm} />

            ))}

          </div>

        )}

      </div>

    </main>

  );

}



export default function DashboardPage() {

  return (

    <Suspense fallback={

      <main className="relative min-h-screen flex items-center justify-center">

        <div className="absolute inset-0 cosmic-grid" />

        <div className="spinner" style={{ width: 32, height: 32, borderWidth: 3 }} />

      </main>

    }>

      <DashboardInner />

    </Suspense>

  );

}



function AppCard({ app, delay, realm }: { app: App; delay: number; realm: Realm }) {
  // Classes partagees pour le look de la tuile (button ET anchor)
  const cardClass = "group relative text-left rounded-2xl overflow-hidden glass p-4 sm:p-6 transition-all hover:scale-[1.02] hover:shadow-2xl animate-fade-up block";
  const cardStyle = { animationDelay: `${delay}ms` } as React.CSSProperties;

  // Contenu visuel reutilise dans toutes les variantes
  const inner = (
    <>
      <div
        className="absolute inset-0 opacity-20 transition-opacity group-hover:opacity-35"
        style={{ background: `radial-gradient(circle at 30% 20%, ${app.color}, transparent 70%)` }}
      />
      <div className="relative">
        <div
          className="inline-flex items-center justify-center w-11 h-11 sm:w-14 sm:h-14 rounded-xl sm:rounded-2xl mb-3 sm:mb-5 transition-transform group-hover:scale-110"
          style={{ background: `${app.color}20`, border: `1px solid ${app.color}40` }}
        >
          <FontAwesomeIcon icon={iconForApp(app.icon)} className="text-lg sm:text-2xl" style={{ color: app.color }} />
        </div>
        <h3 className="font-display text-base sm:text-xl font-semibold mb-0.5 sm:mb-1">{app.name}</h3>
        {app.description && <p className="text-white/50 text-xs sm:text-sm mb-2 sm:mb-4 line-clamp-2">{app.description}</p>}
        {app.isMockup && (
          <span className="inline-block text-[10px] uppercase tracking-wider px-2.5 py-1 rounded-full bg-white/5 border border-white/10 text-white/50">
            Bientôt disponible
          </span>
        )}
      </div>
    </>
  );

  // Launcher externe : vrai <a target="_blank"> — plus fiable que window.open sur mobile.
  // Seulement pour les adresses d'un autre site (http…) ; une adresse interne (/apps/...) s'ouvre ici.
  if (!app.isMockup && app.url && /^https?:\/\//.test(app.url)) {
    return (
      <a
        href={app.url}
        target="_blank"
        rel="noopener noreferrer"
        className={cardClass}
        style={cardStyle}
      >
        {inner}
      </a>
    );
  }

  // Mockup ou app interne : button + logique onClick
  return (
    <button
      onClick={() => {
        if (app.isMockup) {
          alert(`${app.name}

Bientôt disponible.`);
          return;
        }
        if (app.slug === 'educatif') window.location.href = '/apps/educatif/';
        else if (app.slug === 'maison') window.location.href = '/apps/maison/';
        else if (app.slug === 'chalet') window.location.href = '/apps/chalet/';
        else if (app.slug === 'chantier') window.location.href = '/apps/chantier/';
        else if (app.slug === 'budget') window.location.href = '/budget-app.html';
        else if (app.slug === 'pieces') window.location.href = '/chalet-pieces.html';
        else if (app.slug === 'messagerie') window.location.href = '/apps/messagerie/';
        else if (app.slug === 'assistant') window.location.href = '/apps/heimdall/';
        else if (app.slug === 'projet-chalet') window.location.href = '/apps/projet-chalet/';
        else if (app.slug === 'martin') window.location.href = '/apps/martin/';
        else if (app.slug.startsWith('nouveau-site-cdb')) window.location.href = app.url || '/dashboard/?realm=work&dossier=site-cdb';
        else if (app.url) window.location.href = app.url; // toute autre app interne déclarée en BD
      }}
      className={cardClass}
      style={cardStyle}
    >
      {inner}
    </button>
  );
}


// Dossier « Nouveau site · Centre dentaire Blanchette » : la V3 en vedette, puis un sous-dossier par style.
function CdbFolder({ groupe, onNavigate }: { groupe: string | null; onNavigate: (url: string) => void }) {
  const g = CDB_GROUPS.find((x) => x.key === groupe);
  const root = '/dashboard?realm=work&dossier=site-cdb';
  const crumb = "inline-flex items-center gap-2 min-h-[44px] px-4 rounded-full glass text-sm text-white/80 hover:text-white transition-colors";
  return (
    <section>
      <div className="flex flex-wrap items-center gap-2 mb-6">
        <button type="button" className={crumb} onClick={() => onNavigate('/dashboard?realm=work')}>
          <FontAwesomeIcon icon={UI.back} className="text-xs" /> Travail
        </button>
        {g && (
          <button type="button" className={crumb} onClick={() => onNavigate(root)}>
            <FontAwesomeIcon icon={UI.back} className="text-xs" /> Nouveau site
          </button>
        )}
      </div>
      {!g ? (
        <>
          <h2 className="font-display text-2xl sm:text-3xl font-semibold mb-1">Nouveau site · Centre dentaire Blanchette</h2>
          <p className="text-white/50 mb-6">{CDB_COUNT} versions. Dans chaque version, le bouton Retour te ramène ici.</p>
          <p className="text-white/40 text-xs uppercase tracking-wider mb-3">La version de base</p>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3 sm:gap-5 mb-8">
            <AppCard app={cdbApp(CDB_BASE)} delay={0} realm="WORK" />
          </div>
          <p className="text-white/40 text-xs uppercase tracking-wider mb-3">Les autres versions, par style</p>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 sm:gap-5">
            {CDB_GROUPS.map((x, i) => (
              <button
                key={x.key}
                type="button"
                onClick={() => onNavigate(`${root}&groupe=${x.key}`)}
                className="group relative text-left rounded-2xl overflow-hidden glass p-4 sm:p-6 transition-all hover:scale-[1.02] hover:shadow-2xl animate-fade-up block"
                style={{ animationDelay: `${(i + 1) * 80}ms` }}
              >
                <div className="absolute inset-0 opacity-20 transition-opacity group-hover:opacity-35" style={{ background: 'radial-gradient(circle at 30% 20%, #0F4C44, transparent 70%)' }} />
                <div className="relative">
                  <div className="flex items-center justify-between mb-3">
                    <span className="text-3xl" aria-hidden="true">📁</span>
                    <span className="text-xs text-white/50">{x.versions.length} versions</span>
                  </div>
                  <h3 className="font-display text-base sm:text-xl font-semibold mb-1">{x.name}</h3>
                  <p className="text-white/50 text-xs sm:text-sm mb-3">{x.description}</p>
                  <div className="flex flex-wrap gap-1.5">
                    {x.versions.map(([n]) => (
                      <span key={n} className="text-[11px] px-2 py-0.5 rounded-full bg-white/5 border border-white/10 text-white/60">V{n}</span>
                    ))}
                  </div>
                </div>
              </button>
            ))}
          </div>
          <p className="mt-6">
            <a className="text-sm text-sky-300 hover:text-sky-200 underline-offset-4 hover:underline" href="/nouveau-site-cdb/comparer/?v=3&mc=1">Comparer toutes les versions côte à côte →</a>
          </p>
        </>
      ) : (
        <>
          <h2 className="font-display text-2xl sm:text-3xl font-semibold mb-1">{g.name}</h2>
          <p className="text-white/50 mb-6">{g.description}</p>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3 sm:gap-5">
            {g.versions.map((v, idx) => (
              <AppCard key={v[0]} app={cdbApp(v)} delay={idx * 80} realm="WORK" />
            ))}
          </div>
        </>
      )}
    </section>
  );
}
