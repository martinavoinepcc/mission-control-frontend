'use client';

// MESURES DES PIÈCES (#mesures) — toutes les dimensions relevées, par étage, avec recherche.
// Données : GET /projet-chalet/pieces → Piece.mesures (table Piece, en POUCES). Rien en dur ici.
// Accès : tuile « pieces » (même garde que la route). On y arrive depuis Plans & devis et Pièces.
// Les plans annotés et l'outil de mesure sont des fichiers statiques de public/.

import { useEffect, useState } from 'react';
import { ProjetChaletAPI, type Piece, type Mesure } from '@/lib/projet-chalet-api';
import { Icone, Entete, Vide, Erreur, Chargement, useChalet, type EcranProps } from '../_kit/ui';

const PLANS: Record<'RDC' | 'RDJ', Array<{ titre: string; src: string }>> = {
  RDC: [
    { titre: 'Plan annoté', src: '/mockups/pieces-img/mesures-rdc.png' },
    { titre: 'Annoté : terrasse', src: '/mockups/pieces-img/mesures-terrasse.png' },
  ],
  RDJ: [{ titre: 'Plan annoté', src: '/mockups/pieces-img/mesures-rdj.png' }],
};

// 330.86 po → 27′-7″ (arrondi au demi-pouce, même écriture que les cotes du plan)
function pieds(po: number): string {
  const demi = Math.round(po * 2) / 2;
  const pi = Math.floor(demi / 12);
  const r = demi - pi * 12;
  const pouces = `${Math.floor(r)}${r % 1 ? '½' : ''}″`;
  return pi ? `${pi}′-${pouces}` : pouces;
}
const metres = (po: number) => (po * 0.0254).toLocaleString('fr-CA', { minimumFractionDigits: 2, maximumFractionDigits: 2 });
const sansAccent = (s: string) => s.normalize('NFD').replace(/[̀-ͯ]/g, '').toLowerCase();

export function LignesMesures({ mesures }: { mesures: Mesure[] }) {
  return (
    <div className="pc-liste">
      {mesures.map((m, i) => (
        <div key={i} className="pc-ligne leger">
          <span className="pc-txt">
            <b>{m.nom}</b>
            <small>
              {m.p ? `${metres(m.l)} × ${metres(m.p)} m · ≈ ${Math.round((m.l * m.p) / 144)} pi²` : `${metres(m.l)} m`}
            </small>
          </span>
          {/* police de texte, pas pc-cote : le ½ y reste lisible sur téléphone */}
          <span style={{ textAlign: 'right', fontWeight: 700, fontSize: 15.5, fontVariantNumeric: 'tabular-nums', whiteSpace: 'nowrap' }}>
            {pieds(m.l)}
            {m.p ? <><br />× {pieds(m.p)}</> : null}
          </span>
        </div>
      ))}
    </div>
  );
}

export default function Mesures(_: EcranProps) {
  const { aller } = useChalet();
  const [pieces, setPieces] = useState<Piece[] | null>(null);
  const [erreur, setErreur] = useState<string | null>(null);
  const [etage, setEtage] = useState<'RDC' | 'RDJ'>('RDC');
  const [q, setQ] = useState('');

  useEffect(() => {
    ProjetChaletAPI.pieces()
      .then((r) => setPieces([...r.pieces].sort((a, b) => a.ordre - b.ordre)))
      .catch((e) => setErreur(e instanceof Error ? e.message : 'Erreur de chargement.'));
  }, []);

  // La recherche couvre les deux étages (nom de la pièce ou d'une de ses mesures).
  const cherche = sansAccent(q.trim());
  const visibles = (pieces || []).filter((p) =>
    p.mesures?.length &&
    (cherche
      ? sansAccent([p.nom, p.numero || '', ...p.mesures.map((m) => m.nom)].join(' ')).includes(cherche)
      : p.etage === etage));

  return (
    <>
      <Entete titre="Mesures des pièces" />
      <Erreur message={erreur} />
      <a className="pc-btn" href="/outil-mesure.html" target="_blank" rel="noopener">
        <Icone nom="ruler-combined" /> Mesurer sur un plan
      </a>
      <p className="pc-alerte" style={{ margin: '10px 0' }}>
        <Icone nom="triangle-exclamation" /> Relevées à l’écran sur les plans. À vérifier sur place avant de commander ou de couper.
      </p>

      <div className="pc-segment" role="tablist" aria-label="Étage">
        {([['RDC', 'Rez-de-chaussée'], ['RDJ', 'Rez-de-jardin']] as const).map(([cle, nom]) => (
          <button key={cle} role="tab" aria-selected={!cherche && etage === cle} className={!cherche && etage === cle ? 'on' : ''} onClick={() => { setEtage(cle); setQ(''); }}>
            {nom}
          </button>
        ))}
      </div>
      <div className="pc-champ">
        <input type="search" value={q} onChange={(e) => setQ(e.target.value)} placeholder="Chercher une pièce" aria-label="Chercher une pièce" />
      </div>

      {!cherche && (
        <div className="pc-rangee">
          {PLANS[etage].map((p) => (
            <a key={p.src} className="pc-btn second petit" style={{ flex: 1 }} href={p.src} target="_blank" rel="noopener">
              <Icone nom="map" /> {p.titre}
            </a>
          ))}
        </div>
      )}

      {!erreur && !pieces ? <Chargement /> : pieces && visibles.length === 0 && <Vide>Aucune mesure trouvée.</Vide>}
      {visibles.map((p) => (
        <section key={p.slug}>
          <div className="pc-section-titre">
            <h3>{p.nom}</h3>
            <button className="pc-lien" onClick={() => aller('piece', p.slug)}>Fiche</button>
          </div>
          <LignesMesures mesures={p.mesures || []} />
        </section>
      ))}
    </>
  );
}
