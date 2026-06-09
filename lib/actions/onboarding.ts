'use server'

import { auth } from '@clerk/nextjs'
import { supabaseAdmin } from '@/lib/supabase/admin'
import { redirect } from 'next/navigation'

export async function createProfile(formData: {
  offer_type: 'individual' | 'institution'
  first_name: string
  last_name: string
  subjects: string[]
  levels: string[]
  years_exp: number
  pedagogic_styles: string[]
  custom_style?: string
  activity_type: 'school' | 'private' | 'both'
}) {
  const { userId } = auth()
  if (!userId) redirect('/sign-in')

  // On utilise supabaseAdmin pour bypasser RLS
  // et on supprime la contrainte FK vers auth.users
  const { error } = await supabaseAdmin.from('profiles').insert({
    id: userId,
    offer_type: formData.offer_type,
    first_name: formData.first_name,
    last_name: formData.last_name,
    subjects: formData.subjects,
    levels: formData.levels,
    years_exp: formData.years_exp,
    activity_type: formData.activity_type,
  })

  if (error) {
    console.error('Supabase error:', error)
    throw new Error(error.message)
  }

  if (formData.pedagogic_styles.length > 0) {
    const styles = formData.pedagogic_styles.map((style) => ({
      profile_id: userId,
      style: style === 'custom' ? 'custom' : style,
      label: style === 'custom' ? formData.custom_style : null,
    }))
    await supabaseAdmin.from('profile_pedagogic_styles').insert(styles)
  }

  redirect('/dashboard')
}