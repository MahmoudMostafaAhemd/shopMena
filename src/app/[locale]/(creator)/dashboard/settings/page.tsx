'use client'

import { useState, useEffect } from 'react'
import { createClient } from '@/lib/supabase/client'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Textarea } from '@/components/ui/textarea'
import { toast } from 'sonner'
import { Loader2 } from 'lucide-react'

export default function SettingsPage() {
  const supabase = createClient()

  const [loading, setLoading] = useState(true)
  const [saving, setSaving] = useState(false)
  const [profile, setProfile] = useState({
    handle: '',
    bio: '',
    bioAr: '',
    fullName: '',
    fullNameAr: '',
  })
  const [creatorId, setCreatorId] = useState<string | null>(null)

  useEffect(() => {
    async function load() {
      const { data: { user } } = await supabase.auth.getUser()
      if (!user) return

      const { data: cp } = await supabase
        .from('creator_profiles')
        .select('*')
        .eq('user_id', user.id)
        .single()

      const { data: p } = await supabase
        .from('profiles')
        .select('full_name, full_name_ar')
        .eq('id', user.id)
        .single()

      if (cp) {
        setCreatorId(cp.id)
        setProfile({
          handle: cp.handle,
          bio: cp.bio ?? '',
          bioAr: cp.bio_ar ?? '',
          fullName: p?.full_name ?? '',
          fullNameAr: p?.full_name_ar ?? '',
        })
      }
      setLoading(false)
    }
    load()
  }, [])

  async function handleSave(e: React.FormEvent) {
    e.preventDefault()
    setSaving(true)

    const { data: { user } } = await supabase.auth.getUser()
    if (!user) { setSaving(false); return }

    const handle = profile.handle.replace('@', '').toLowerCase().trim()
    if (!handle) {
      toast.error('اسم المستخدم مطلوب')
      setSaving(false)
      return
    }

    let creatorRes
    if (creatorId) {
      // Update existing profile
      creatorRes = await supabase.from('creator_profiles').update({
        handle,
        bio: profile.bio || null,
        bio_ar: profile.bioAr || null,
      }).eq('id', creatorId)
    } else {
      // Create profile for the first time
      const { data: newProfile, error } = await supabase.from('creator_profiles').insert({
        user_id: user.id,
        handle,
        bio: profile.bio || null,
        bio_ar: profile.bioAr || null,
      }).select('id').single()
      creatorRes = { error }
      if (newProfile) setCreatorId(newProfile.id)
    }

    const profileRes = await supabase.from('profiles').update({
      full_name: profile.fullName,
      full_name_ar: profile.fullNameAr,
    }).eq('id', user.id)

    if (creatorRes.error || profileRes.error) {
      toast.error('فشل حفظ التغييرات: ' + (creatorRes.error?.message ?? profileRes.error?.message))
    } else {
      toast.success('تم حفظ التغييرات!')
    }
    setSaving(false)
  }

  if (loading) return <div className="py-8 text-center text-[#0D0D0D]/40">جارٍ التحميل...</div>

  return (
    <div className="max-w-xl space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-[#0D0D0D]">الإعدادات</h1>
        <p className="text-[#0D0D0D]/50 text-sm mt-1">إدارة ملفك الشخصي</p>
      </div>

      {/* First-time setup banner */}
      {!creatorId && (
        <div className="bg-[#C8A97E]/10 border border-[#C8A97E]/30 rounded-xl px-4 py-3">
          <p className="text-sm text-[#0D0D0D]/70">
            أكمل ملفك الشخصي لتفعيل لوحة التحكم. اختر اسم مستخدم فريداً واضغط حفظ.
          </p>
        </div>
      )}

      <div className="bg-white rounded-2xl border border-[#0D0D0D]/8 p-6">
        <form onSubmit={handleSave} className="space-y-5">
          <div className="grid grid-cols-2 gap-3">
            <div className="space-y-2">
              <Label>الاسم</Label>
              <Input value={profile.fullName} onChange={(e) => setProfile(p => ({ ...p, fullName: e.target.value }))} placeholder="Your Name" className="h-10" />
            </div>
            <div className="space-y-2">
              <Label>الاسم بالعربية</Label>
              <Input value={profile.fullNameAr} onChange={(e) => setProfile(p => ({ ...p, fullNameAr: e.target.value }))} placeholder="اسمك" dir="rtl" className="h-10" />
            </div>
          </div>

          <div className="space-y-2">
            <Label>اسم المستخدم</Label>
            <div className="relative">
              <span className="absolute start-3 top-1/2 -translate-y-1/2 text-[#0D0D0D]/40 text-sm">@</span>
              <Input value={profile.handle} onChange={(e) => setProfile(p => ({ ...p, handle: e.target.value }))} className="h-10 ps-7" />
            </div>
          </div>

          <div className="space-y-2">
            <Label>نبذة (إنجليزي)</Label>
            <Textarea value={profile.bio} onChange={(e) => setProfile(p => ({ ...p, bio: e.target.value }))} placeholder="Tell your audience about yourself..." rows={3} />
          </div>

          <div className="space-y-2">
            <Label>نبذة (عربي)</Label>
            <Textarea value={profile.bioAr} onChange={(e) => setProfile(p => ({ ...p, bioAr: e.target.value }))} placeholder="عرّف متابعيك بنفسك..." dir="rtl" rows={3} />
          </div>

          <Button
            type="submit"
            disabled={saving}
            className="w-full h-10 bg-[#0D0D0D] text-white hover:bg-[#C8A97E] hover:text-[#0D0D0D] transition-all"
          >
            {saving ? <Loader2 className="h-4 w-4 animate-spin" /> : 'حفظ التغييرات'}
          </Button>
        </form>
      </div>
    </div>
  )
}
