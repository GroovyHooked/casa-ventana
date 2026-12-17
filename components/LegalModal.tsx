'use client';

import { useEffect } from 'react';
import { X } from 'lucide-react';

export type LegalDocType = 'privacy' | 'terms' | null;

interface LegalModalProps {
  docType: LegalDocType;
  onClose: () => void;
}

export default function LegalModal({ docType, onClose }: LegalModalProps) {
  useEffect(() => {
    if (!docType) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [docType, onClose]);

  if (!docType) return null;

  const isPrivacy = docType === 'privacy';

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/55 backdrop-blur-sm"
      role="dialog"
      aria-modal="true"
      aria-labelledby="legal-modal-title"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div className="w-full max-w-lg rounded-[28px] bg-white p-6 sm:p-8 shadow-xl">
        <div className="flex items-start justify-between gap-4 mb-5">
          <div>
            <span className="text-[11px] font-semibold uppercase tracking-[1.5px] text-[#555553]">
              Casa Ventana · Matapalo
            </span>
            <h2
              id="legal-modal-title"
              className="font-display text-3xl text-[#141414] mt-1"
            >
              {isPrivacy ? 'Politique de confidentialité' : 'Conditions générales'}
            </h2>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="Fermer"
            className="inline-flex items-center justify-center w-10 h-10 rounded-full border border-[#D9D7D0] text-[#141414] hover:bg-[#F2F1ED] transition-colors"
          >
            <X className="w-4 h-4" aria-hidden="true" />
          </button>
        </div>

        <div className="space-y-4 text-sm leading-relaxed text-[#555553]">
          {isPrivacy ? (
            <>
              <p>
                Les informations saisies dans le formulaire de disponibilité (nom, adresse email, dates souhaitées et préférences de séjour) sont utilisées exclusivement par la conciergerie de Casa Ventana pour préparer votre séjour à Matapalo.
              </p>
              <p>
                Aucune donnée personnelle n’est cédée à des tiers. Vous pouvez demander la suppression de vos échanges à tout moment en écrivant à{' '}
                <span className="text-[#141414] font-medium">
                  bonjour@casaventana.cr
                </span>
                .
              </p>
            </>
          ) : (
            <>
              <p>
                Casa Ventana est louée exclusivement dans son intégralité pour un maximum de 6 voyageurs (3 chambres privatives). Le séjour minimum est de 3 nuits en Saison Verte et de 5 nuits en Haute Saison.
              </p>
              <p>
                Les tarifs incluent le ménage quotidien, le linge de maison en lin biologique, l’entretien de la piscine à débordement et l’accompagnement de notre conciergerie locale à Puntarenas.
              </p>
            </>
          )}
        </div>

        <div className="mt-6 pt-4 border-t border-[#EFEEEA] flex justify-end">
          <button
            type="button"
            onClick={onClose}
            className="rounded-full bg-[#141414] text-white px-5 py-2.5 text-sm font-medium hover:opacity-90 transition-opacity"
          >
            Compris
          </button>
        </div>
      </div>
    </div>
  );
}
