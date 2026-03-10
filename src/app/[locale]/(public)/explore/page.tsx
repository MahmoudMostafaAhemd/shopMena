import { createClient } from '@/lib/supabase/server'
import { Navbar } from '@/components/layout/Navbar'
import { Badge } from '@/components/ui/badge'
import { Link } from '@/lib/i18n/navigation'
import { ShoppingBag, Users } from 'lucide-react'

export const metadata = {
  title: 'Explore Storefronts | ShopMena',
}

export default async function ExplorePage() {
  const supabase = await createClient()

  const { data: creators } = await supabase
    .from('creator_profiles')
    .select('*, profiles(full_name, full_name_ar, avatar_url)')
    .order('is_featured', { ascending: false })
    .limit(24)

  return (
    <div className="min-h-screen bg-[#FAF9F6]">
      <Navbar />
      <main className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-16">
        <div className="text-center mb-12 space-y-3">
          <h1 className="text-4xl font-bold text-[#0D0D0D]">استكشاف الواجهات</h1>
          <p className="text-[#0D0D0D]/55 text-lg max-w-xl mx-auto">
            اكتشف منتجات مختارة من مبدعي الشرق الأوسط
          </p>
        </div>

        {!creators?.length ? (
          <div className="text-center py-16 text-[#0D0D0D]/40">
            لا يوجد مبدعون حتى الآن
          </div>
        ) : (
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5">
            {creators.map((creator) => {
              const profile = creator.profiles as { full_name: string | null; full_name_ar: string | null; avatar_url: string | null } | null

              return (
                <Link
                  key={creator.id}
                  href={`/@${creator.handle}`}
                  className="group block bg-white rounded-2xl border border-[#0D0D0D]/8 overflow-hidden hover:shadow-xl hover:-translate-y-1 transition-all duration-300"
                >
                  {/* Cover */}
                  <div className="h-24 bg-gradient-to-br from-[#0D0D0D] to-[#333] relative">
                    {creator.is_featured && (
                      <div className="absolute top-2 end-2">
                        <Badge className="bg-[#C8A97E] text-[#0D0D0D] border-0 text-xs">مميز</Badge>
                      </div>
                    )}
                  </div>

                  <div className="px-4 pb-4">
                    {/* Avatar */}
                    <div className="w-14 h-14 rounded-2xl bg-[#C8A97E]/20 border-2 border-white -mt-7 flex items-center justify-center text-[#0D0D0D] font-bold text-xl shadow-sm mb-3">
                      {profile?.full_name_ar?.charAt(0) ?? profile?.full_name?.charAt(0) ?? creator.handle.charAt(0).toUpperCase()}
                    </div>

                    <h3 className="font-semibold text-[#0D0D0D] truncate">
                      {profile?.full_name_ar ?? profile?.full_name ?? creator.handle}
                    </h3>
                    <p className="text-sm text-[#0D0D0D]/45 mt-0.5">@{creator.handle}</p>

                    {creator.niche && creator.niche.length > 0 && (
                      <div className="flex flex-wrap gap-1 mt-2">
                        {creator.niche.slice(0, 2).map((tag: string) => (
                          <Badge key={tag} variant="secondary" className="text-xs bg-[#0D0D0D]/5 border-0 text-[#0D0D0D]/60">
                            {tag}
                          </Badge>
                        ))}
                      </div>
                    )}

                    <div className="flex items-center gap-1 mt-3 text-xs text-[#0D0D0D]/40">
                      <ShoppingBag className="h-3 w-3" />
                      <span>عرض الواجهة</span>
                    </div>
                  </div>
                </Link>
              )
            })}
          </div>
        )}
      </main>
    </div>
  )
}
