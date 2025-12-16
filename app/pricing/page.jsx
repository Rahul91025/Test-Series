export default function Pricing() {
  return (
    <div className="min-h-screen bg-white">
      {/* Premium Header */}
      <header className="relative bg-gradient-to-br from-purple-600 via-purple-700 to-purple-900 border-b-4 border-black overflow-hidden">
        <div className="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNjAiIGhlaWdodD0iNjAiIHhtbG5zPSJodHRwOi8vd3d3LnczLm9yZy8yMDAwL3N2ZyI+PGRlZnM+PHBhdHRlcm4gaWQ9ImdyaWQiIHdpZHRoPSI2MCIgaGVpZ2h0PSI2MCIgcGF0dGVyblVuaXRzPSJ1c2VyU3BhY2VPblVzZSI+PHBhdGggZD0iTSAxMCAwIEwgMCAwIDAgMTAiIGZpbGw9Im5vbmUiIHN0cm9rZT0id2hpdGUiIHN0cm9rZS13aWR0aD0iMC41IiBvcGFjaXR5PSIwLjEiLz48L3BhdHRlcm4+PC9kZWZzPjxyZWN0IHdpZHRoPSIxMDAlIiBoZWlnaHQ9IjEwMCUiIGZpbGw9InVybCgjZ3JpZCkiLz48L3N2Zz4=')] opacity-30"></div>
        <div className="max-w-[1600px] mx-auto py-16 px-10 relative">
          <div className="text-center">
            <div className="inline-block bg-white/20 backdrop-blur-sm text-white px-4 py-2 text-xs font-bold tracking-widest border border-white/30 mb-4">
              PRICING PLANS
            </div>
            <h1 className="text-6xl font-black text-white tracking-tighter mb-4 leading-tight">
              CHOOSE THE PLAN THAT<br />FITS YOUR NEEDS
            </h1>
            <p className="text-xl text-purple-100 font-medium mb-6">
              Start free and upgrade as you grow. All plans include our core features.
            </p>
          </div>
        </div>
      </header>

      <main className="max-w-[1600px] mx-auto py-12 px-10">
        <div className="grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-3">
          {/* Basic Plan */}
          <div className="bg-gradient-to-br from-purple-50 to-purple-100/50 border-4 border-black p-8 group hover:shadow-[8px_8px_0px_0px_rgba(0,0,0,1)] transition-all">
            <div className="flex items-center mb-6">
              <div className="bg-purple-600 p-4 border-3 border-black inline-block mr-4">
                <span className="text-white font-black text-xl">B</span>
              </div>
              <div>
                <h3 className="text-2xl font-black text-purple-700 tracking-widest">BASIC PLAN</h3>
                <div className="text-3xl font-black text-purple-700">$9.99/month</div>
              </div>
            </div>
            <ul className="text-purple-700 text-lg leading-relaxed font-medium mb-8 space-y-2">
              <li>• Access to basic test series</li>
              <li>• Limited analytics</li>
              <li>• Email support</li>
            </ul>
            <button className="w-full bg-purple-600 text-white py-4 px-6 text-sm font-bold tracking-wider border-2 border-black hover:bg-purple-700 transition-all">
              CHOOSE BASIC
            </button>
          </div>

          {/* Pro Plan */}
          <div className="bg-gradient-to-br from-purple-50 to-purple-100/50 border-4 border-black p-8 group hover:shadow-[8px_8px_0px_0px_rgba(0,0,0,1)] transition-all relative">
            <div className="absolute -top-4 left-1/2 transform -translate-x-1/2 bg-purple-600 text-white px-4 py-2 text-xs font-bold tracking-widest border-2 border-black">
              MOST POPULAR
            </div>
            <div className="flex items-center mb-6">
              <div className="bg-purple-600 p-4 border-3 border-black inline-block mr-4">
                <span className="text-white font-black text-xl">P</span>
              </div>
              <div>
                <h3 className="text-2xl font-black text-purple-700 tracking-widest">PRO PLAN</h3>
                <div className="text-3xl font-black text-purple-700">$19.99/month</div>
              </div>
            </div>
            <ul className="text-purple-700 text-lg leading-relaxed font-medium mb-8 space-y-2">
              <li>• Access to all test series</li>
              <li>• Advanced analytics</li>
              <li>• Priority support</li>
              <li>• Custom tests</li>
            </ul>
            <button className="w-full bg-purple-600 text-white py-4 px-6 text-sm font-bold tracking-wider border-2 border-black hover:bg-purple-700 transition-all">
              CHOOSE PRO
            </button>
          </div>

          {/* Enterprise Plan */}
          <div className="bg-gradient-to-br from-purple-50 to-purple-100/50 border-4 border-black p-8 group hover:shadow-[8px_8px_0px_0px_rgba(0,0,0,1)] transition-all">
            <div className="flex items-center mb-6">
              <div className="bg-purple-600 p-4 border-3 border-black inline-block mr-4">
                <span className="text-white font-black text-xl">E</span>
              </div>
              <div>
                <h3 className="text-2xl font-black text-purple-700 tracking-widest">ENTERPRISE PLAN</h3>
                <div className="text-3xl font-black text-purple-700">$49.99/month</div>
              </div>
            </div>
            <ul className="text-purple-700 text-lg leading-relaxed font-medium mb-8 space-y-2">
              <li>• All Pro features</li>
              <li>• Team management</li>
              <li>• Dedicated support</li>
              <li>• Custom integrations</li>
            </ul>
            <button className="w-full bg-purple-600 text-white py-4 px-6 text-sm font-bold tracking-wider border-2 border-black hover:bg-purple-700 transition-all">
              CHOOSE ENTERPRISE
            </button>
          </div>
        </div>
      </main>
    </div>
  );
}
