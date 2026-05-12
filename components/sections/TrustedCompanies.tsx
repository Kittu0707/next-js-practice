const companies = [
  { name: 'AllState', abbr: 'AS' },
  { name: 'Progressive', abbr: 'PR' },
  { name: 'MetLife', abbr: 'ML' },
  { name: 'Nationwide', abbr: 'NW' },
  { name: 'Travelers', abbr: 'TR' },
  { name: 'AIG Group', abbr: 'AG' },
]

export default function TrustedCompanies() {
  return (
    <section className="py-14 bg-white border-b border-slate-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <p className="text-center text-sm font-semibold text-slate-400 uppercase tracking-widest mb-10">
          Trusted by leading insurance companies worldwide
        </p>
        <div className="grid grid-cols-3 sm:grid-cols-6 gap-6">
          {companies.map((company) => (
            <div
              key={company.name}
              className="flex flex-col items-center gap-2.5 group cursor-default"
            >
              <div className="w-14 h-14 rounded-2xl bg-slate-100 group-hover:bg-blue-50 border border-slate-200 group-hover:border-blue-200 flex items-center justify-center transition-all duration-200 shadow-sm">
                <span className="text-base font-bold text-slate-500 group-hover:text-blue-600 transition-colors">
                  {company.abbr}
                </span>
              </div>
              <span className="text-xs text-slate-500 font-medium text-center">
                {company.name}
              </span>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
