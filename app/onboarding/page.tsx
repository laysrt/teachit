'use client'

import { useState } from 'react'
import { createProfile } from '@/lib/actions/onboarding'

const SUBJECTS = [
  'Mathématiques', 'Français', 'Histoire-Géographie', 'Anglais', 'Espagnol',
  'Allemand', 'Physique-Chimie', 'SVT', 'Philosophie', 'Économie', 'Informatique',
  'Arts plastiques', 'Musique', 'EPS', 'Autre',
]

const LEVELS = [
  'CP', 'CE1', 'CE2', 'CM1', 'CM2',
  '6e', '5e', '4e', '3e',
  'Seconde', 'Première', 'Terminale',
  'BTS', 'Prépa',
]

const PEDAGOGIC_STYLES = [
  { value: 'lecture', label: 'Cours magistral' },
  { value: 'group_work', label: 'Travail de groupe' },
  { value: 'active_learning', label: 'Pédagogie active' },
  { value: 'flipped_classroom', label: 'Classe inversée' },
  { value: 'debate', label: 'Débat' },
  { value: 'project', label: 'Projet' },
  { value: 'intensive_exercises', label: 'Exercices intensifs' },
  { value: 'custom', label: 'Style personnalisé' },
]

export default function OnboardingPage() {
  const [step, setStep] = useState(1)
  const [loading, setLoading] = useState(false)

  const [offerType, setOfferType] = useState<'individual' | 'institution' | ''>('')
  const [firstName, setFirstName] = useState('')
  const [lastName, setLastName] = useState('')
  const [subjects, setSubjects] = useState<string[]>([])
  const [levels, setLevels] = useState<string[]>([])
  const [yearsExp, setYearsExp] = useState(0)
  const [pedagogicStyles, setPedagogicStyles] = useState<string[]>([])
  const [customStyle, setCustomStyle] = useState('')
  const [activityType, setActivityType] = useState<'school' | 'private' | 'both' | ''>('')

  const toggleArray = (arr: string[], val: string, set: (a: string[]) => void) => {
    set(arr.includes(val) ? arr.filter(v => v !== val) : [...arr, val])
  }

  const handleSubmit = async () => {
    if (!offerType || !activityType) return
    setLoading(true)
    try {
      await createProfile({
        offer_type: offerType,
        first_name: firstName,
        last_name: lastName,
        subjects,
        levels,
        years_exp: yearsExp,
        pedagogic_styles: pedagogicStyles,
        custom_style: customStyle,
        activity_type: activityType,
      })
    } catch (e) {
      console.error(e)
      setLoading(false)
    }
  }

  return (
    <div className="min-h-screen bg-gray-50 flex flex-col items-center justify-center px-4">
      <div className="w-full max-w-xl bg-white rounded-2xl shadow-sm p-8">

        {/* Header */}
        <div className="mb-8">
          <h1 className="text-2xl font-bold text-gray-900">Bienvenue sur Teach IT</h1>
          <p className="text-gray-500 mt-1">Configurez votre profil en 3 étapes</p>

          {/* Barre de progression */}
          <div className="flex gap-2 mt-4">
            {[1, 2, 3].map((s) => (
              <div
                key={s}
                className={`h-1.5 flex-1 rounded-full transition-all ${
                  s <= step ? 'bg-blue-600' : 'bg-gray-200'
                }`}
              />
            ))}
          </div>
          <p className="text-xs text-gray-400 mt-2">Étape {step} sur 3</p>
        </div>

        {/* ÉTAPE 1 — Offre */}
        {step === 1 && (
          <div>
            <h2 className="text-lg font-semibold text-gray-800 mb-4">Vous êtes...</h2>
            <div className="grid grid-cols-2 gap-4">
              {[
                { value: 'individual', label: 'Professeur individuel', desc: 'Classes ou cours particuliers' },
                { value: 'institution', label: 'Établissement', desc: 'Gestion multi-enseignants' },
              ].map((opt) => (
                <button
                  key={opt.value}
                  onClick={() => setOfferType(opt.value as 'individual' | 'institution')}
                  className={`p-4 rounded-xl border-2 text-left transition-all ${
                    offerType === opt.value
                      ? 'border-blue-600 bg-blue-50'
                      : 'border-gray-200 hover:border-gray-300'
                  }`}
                >
                  <p className="font-medium text-gray-900">{opt.label}</p>
                  <p className="text-sm text-gray-500 mt-1">{opt.desc}</p>
                </button>
              ))}
            </div>
            <button
              onClick={() => setStep(2)}
              disabled={!offerType}
              className="mt-6 w-full bg-blue-600 text-white py-2.5 rounded-xl font-medium disabled:opacity-40 hover:bg-blue-700 transition"
            >
              Suivant →
            </button>
          </div>
        )}

        {/* ÉTAPE 2 — Profil */}
        {step === 2 && (
          <div className="space-y-5">
            <h2 className="text-lg font-semibold text-gray-800">Votre profil</h2>

            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="text-sm text-gray-600 mb-1 block">Prénom</label>
                <input
                  value={firstName}
                  onChange={e => setFirstName(e.target.value)}
                  className="w-full border border-gray-200 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
                  placeholder="Marie"
                />
              </div>
              <div>
                <label className="text-sm text-gray-600 mb-1 block">Nom</label>
                <input
                  value={lastName}
                  onChange={e => setLastName(e.target.value)}
                  className="w-full border border-gray-200 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
                  placeholder="Dupont"
                />
              </div>
            </div>

            <div>
              <label className="text-sm text-gray-600 mb-2 block">Matières enseignées</label>
              <div className="flex flex-wrap gap-2">
                {SUBJECTS.map(s => (
                  <button
                    key={s}
                    onClick={() => toggleArray(subjects, s, setSubjects)}
                    className={`px-3 py-1 rounded-full text-sm border transition ${
                      subjects.includes(s)
                        ? 'bg-blue-600 text-white border-blue-600'
                        : 'border-gray-200 text-gray-600 hover:border-gray-300'
                    }`}
                  >
                    {s}
                  </button>
                ))}
              </div>
            </div>

            <div>
              <label className="text-sm text-gray-600 mb-2 block">Niveaux enseignés</label>
              <div className="flex flex-wrap gap-2">
                {LEVELS.map(l => (
                  <button
                    key={l}
                    onClick={() => toggleArray(levels, l, setLevels)}
                    className={`px-3 py-1 rounded-full text-sm border transition ${
                      levels.includes(l)
                        ? 'bg-blue-600 text-white border-blue-600'
                        : 'border-gray-200 text-gray-600 hover:border-gray-300'
                    }`}
                  >
                    {l}
                  </button>
                ))}
              </div>
            </div>

            <div>
              <label className="text-sm text-gray-600 mb-1 block">
                Années d'expérience : <span className="font-medium text-gray-900">{yearsExp} ans</span>
              </label>
              <input
                type="range"
                min={0}
                max={40}
                value={yearsExp}
                onChange={e => setYearsExp(Number(e.target.value))}
                className="w-full accent-blue-600"
              />
            </div>

            <div className="flex gap-3">
              <button
                onClick={() => setStep(1)}
                className="flex-1 border border-gray-200 text-gray-600 py-2.5 rounded-xl font-medium hover:bg-gray-50 transition"
              >
                ← Retour
              </button>
              <button
                onClick={() => setStep(3)}
                disabled={!firstName || !lastName || subjects.length === 0 || levels.length === 0}
                className="flex-1 bg-blue-600 text-white py-2.5 rounded-xl font-medium disabled:opacity-40 hover:bg-blue-700 transition"
              >
                Suivant →
              </button>
            </div>
          </div>
        )}

        {/* ÉTAPE 3 — Style pédagogique */}
        {step === 3 && (
          <div className="space-y-5">
            <h2 className="text-lg font-semibold text-gray-800">Votre style pédagogique</h2>

            <div>
              <label className="text-sm text-gray-600 mb-2 block">Style(s) d'enseignement</label>
              <div className="flex flex-wrap gap-2">
                {PEDAGOGIC_STYLES.map(s => (
                  <button
                    key={s.value}
                    onClick={() => toggleArray(pedagogicStyles, s.value, setPedagogicStyles)}
                    className={`px-3 py-1 rounded-full text-sm border transition ${
                      pedagogicStyles.includes(s.value)
                        ? 'bg-blue-600 text-white border-blue-600'
                        : 'border-gray-200 text-gray-600 hover:border-gray-300'
                    }`}
                  >
                    {s.label}
                  </button>
                ))}
              </div>
            </div>

            {pedagogicStyles.includes('custom') && (
              <div>
                <label className="text-sm text-gray-600 mb-1 block">Décrivez votre style</label>
                <input
                  value={customStyle}
                  onChange={e => setCustomStyle(e.target.value)}
                  className="w-full border border-gray-200 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
                  placeholder="Ex: apprentissage par l'erreur..."
                />
              </div>
            )}

            {offerType === 'individual' && (
              <div>
                <label className="text-sm text-gray-600 mb-2 block">Type d'activité</label>
                <div className="grid grid-cols-3 gap-3">
                  {[
                    { value: 'school', label: 'Établissement' },
                    { value: 'private', label: 'Cours particuliers' },
                    { value: 'both', label: 'Les deux' },
                  ].map(opt => (
                    <button
                      key={opt.value}
                      onClick={() => setActivityType(opt.value as 'school' | 'private' | 'both')}
                      className={`p-3 rounded-xl border-2 text-sm font-medium transition ${
                        activityType === opt.value
                          ? 'border-blue-600 bg-blue-50 text-blue-700'
                          : 'border-gray-200 text-gray-600 hover:border-gray-300'
                      }`}
                    >
                      {opt.label}
                    </button>
                  ))}
                </div>
              </div>
            )}

            <div className="flex gap-3">
              <button
                onClick={() => setStep(2)}
                className="flex-1 border border-gray-200 text-gray-600 py-2.5 rounded-xl font-medium hover:bg-gray-50 transition"
              >
                ← Retour
              </button>
              <button
                onClick={handleSubmit}
                disabled={loading || pedagogicStyles.length === 0 || (offerType === 'individual' && !activityType)}
                className="flex-1 bg-blue-600 text-white py-2.5 rounded-xl font-medium disabled:opacity-40 hover:bg-blue-700 transition"
              >
                {loading ? 'Création...' : 'Terminer →'}
              </button>
            </div>
          </div>
        )}

      </div>
    </div>
  )
}