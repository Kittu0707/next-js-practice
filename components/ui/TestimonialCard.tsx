import { Star } from 'lucide-react'

interface TestimonialCardProps {
  name: string
  role: string
  company: string
  content: string
  rating: number
  initials: string
  avatarColor: string
}

export default function TestimonialCard({
  name,
  role,
  company,
  content,
  rating,
  initials,
  avatarColor,
}: TestimonialCardProps) {
  return (
    <div className="bg-white rounded-2xl p-6 border border-slate-200 hover:shadow-lg hover:border-blue-100 transition-all duration-300 flex flex-col">
      <div className="flex gap-1 mb-4">
        {Array.from({ length: 5 }).map((_, i) => (
          <Star
            key={i}
            className={`w-4 h-4 ${i < rating ? 'text-amber-400 fill-amber-400' : 'text-slate-200 fill-slate-200'}`}
          />
        ))}
      </div>
      <p className="text-slate-700 text-sm leading-relaxed flex-1 mb-5">&ldquo;{content}&rdquo;</p>
      <div className="flex items-center gap-3">
        <div
          className={`w-10 h-10 rounded-full flex items-center justify-center text-white text-sm font-bold shrink-0 ${avatarColor}`}
        >
          {initials}
        </div>
        <div>
          <p className="text-sm font-semibold text-slate-900">{name}</p>
          <p className="text-xs text-slate-500">
            {role} · {company}
          </p>
        </div>
      </div>
    </div>
  )
}
