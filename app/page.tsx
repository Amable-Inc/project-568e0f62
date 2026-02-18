export default function Home() {
  const featuredShoes = [
    {
      id: 1,
      name: "Velocity Pro",
      price: 189.99,
      category: "Professional",
      image: "https://images.unsplash.com/photo-1511556532299-8f662fc26c06?w=500&auto=format&fit=crop&q=80",
      color: "Black/White"
    },
    {
      id: 2,
      name: "Strike Force",
      price: 159.99,
      category: "Performance",
      image: "https://images.unsplash.com/photo-1579952363873-27f3bade9f55?w=500&auto=format&fit=crop&q=80",
      color: "Red/Black"
    },
    {
      id: 3,
      name: "Speed Master",
      price: 129.99,
      category: "Training",
      image: "https://images.unsplash.com/photo-1628253747716-c5252d8f66e5?w=500&auto=format&fit=crop&q=80",
      color: "White/Blue"
    }
  ];

  return (
    <div className="min-h-screen bg-white">
      {/* Header/Navigation */}
      <header className="border-b border-zinc-200 bg-white">
        <nav className="mx-auto flex max-w-7xl items-center justify-between px-6 py-4 lg:px-8">
          <div className="flex items-center gap-2">
            <div className="h-8 w-8 rounded-full bg-gradient-to-br from-green-500 to-blue-600"></div>
            <span className="text-xl font-bold text-zinc-900">StrikeZone</span>
          </div>
          <div className="hidden gap-8 md:flex">
            <a href="#" className="text-sm font-medium text-zinc-600 hover:text-zinc-900">Shop</a>
            <a href="#" className="text-sm font-medium text-zinc-600 hover:text-zinc-900">Collections</a>
            <a href="#" className="text-sm font-medium text-zinc-600 hover:text-zinc-900">About</a>
            <a href="#" className="text-sm font-medium text-zinc-600 hover:text-zinc-900">Contact</a>
          </div>
          <button className="rounded-full bg-zinc-900 px-6 py-2 text-sm font-medium text-white hover:bg-zinc-800">
            Cart (0)
          </button>
        </nav>
      </header>

      {/* Hero Section */}
      <section className="relative overflow-hidden bg-gradient-to-br from-blue-50 via-white to-green-50">
        <div className="mx-auto max-w-7xl px-6 py-24 lg:px-8 lg:py-32">
          <div className="grid gap-12 lg:grid-cols-2 lg:gap-8">
            <div className="flex flex-col justify-center">
              <div className="mb-4 inline-flex w-fit items-center rounded-full bg-green-100 px-4 py-1.5">
                <span className="text-sm font-medium text-green-700">New Season Collection</span>
              </div>
              <h1 className="mb-6 text-5xl font-bold leading-tight tracking-tight text-zinc-900 lg:text-6xl">
                Elevate Your Game
              </h1>
              <p className="mb-8 text-lg leading-relaxed text-zinc-600 lg:text-xl">
                Premium soccer shoes engineered for champions. Experience unmatched performance, 
                comfort, and style on the pitch.
              </p>
              <div className="flex flex-wrap gap-4">
                <button className="rounded-full bg-zinc-900 px-8 py-3 text-base font-medium text-white hover:bg-zinc-800">
                  Shop Now
                </button>
                <button className="rounded-full border-2 border-zinc-900 px-8 py-3 text-base font-medium text-zinc-900 hover:bg-zinc-50">
                  View Collections
                </button>
              </div>
            </div>
            <div className="relative">
              <div className="absolute -right-4 -top-4 h-72 w-72 rounded-full bg-blue-200 opacity-20 blur-3xl"></div>
              <div className="absolute -bottom-4 -left-4 h-72 w-72 rounded-full bg-green-200 opacity-20 blur-3xl"></div>
              <img 
                src="https://images.unsplash.com/photo-1511556532299-8f662fc26c06?w=800&auto=format&fit=crop&q=80" 
                alt="Soccer shoe" 
                className="relative z-10 h-full w-full rounded-2xl object-cover shadow-2xl"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Featured Products */}
      <section className="bg-white py-20">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <div className="mb-12 text-center">
            <h2 className="mb-4 text-3xl font-bold text-zinc-900 lg:text-4xl">Featured Collection</h2>
            <p className="text-lg text-zinc-600">Discover our most popular soccer shoes</p>
          </div>
          <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
            {featuredShoes.map((shoe) => (
              <div key={shoe.id} className="group cursor-pointer overflow-hidden rounded-2xl border border-zinc-200 bg-white transition-all hover:shadow-xl">
                <div className="aspect-square overflow-hidden bg-zinc-100">
                  <img 
                    src={shoe.image} 
                    alt={shoe.name}
                    className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-110"
                  />
                </div>
                <div className="p-6">
                  <div className="mb-2 flex items-center justify-between">
                    <span className="text-sm font-medium text-green-600">{shoe.category}</span>
                    <span className="text-xs text-zinc-500">{shoe.color}</span>
                  </div>
                  <h3 className="mb-2 text-xl font-semibold text-zinc-900">{shoe.name}</h3>
                  <div className="flex items-center justify-between">
                    <span className="text-2xl font-bold text-zinc-900">${shoe.price}</span>
                    <button className="rounded-full bg-zinc-900 px-6 py-2 text-sm font-medium text-white transition-colors hover:bg-zinc-800">
                      Add to Cart
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Features/Benefits */}
      <section className="bg-zinc-50 py-20">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <div className="mb-12 text-center">
            <h2 className="mb-4 text-3xl font-bold text-zinc-900 lg:text-4xl">Why Choose StrikeZone</h2>
          </div>
          <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-4">
            <div className="text-center">
              <div className="mb-4 inline-flex h-16 w-16 items-center justify-center rounded-full bg-blue-100">
                <svg className="h-8 w-8 text-blue-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
                </svg>
              </div>
              <h3 className="mb-2 text-xl font-semibold text-zinc-900">Speed Enhanced</h3>
              <p className="text-zinc-600">Engineered for maximum acceleration and agility</p>
            </div>
            <div className="text-center">
              <div className="mb-4 inline-flex h-16 w-16 items-center justify-center rounded-full bg-green-100">
                <svg className="h-8 w-8 text-green-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
              </div>
              <h3 className="mb-2 text-xl font-semibold text-zinc-900">Premium Quality</h3>
              <p className="text-zinc-600">Crafted with the finest materials for durability</p>
            </div>
            <div className="text-center">
              <div className="mb-4 inline-flex h-16 w-16 items-center justify-center rounded-full bg-purple-100">
                <svg className="h-8 w-8 text-purple-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14 10h4.764a2 2 0 011.789 2.894l-3.5 7A2 2 0 0115.263 21h-4.017c-.163 0-.326-.02-.485-.06L7 20m7-10V5a2 2 0 00-2-2h-.095c-.5 0-.905.405-.905.905 0 .714-.211 1.412-.608 2.006L7 11v9m7-10h-2M7 20H5a2 2 0 01-2-2v-6a2 2 0 012-2h2.5" />
                </svg>
              </div>
              <h3 className="mb-2 text-xl font-semibold text-zinc-900">Comfort First</h3>
              <p className="text-zinc-600">Advanced cushioning for all-day comfort</p>
            </div>
            <div className="text-center">
              <div className="mb-4 inline-flex h-16 w-16 items-center justify-center rounded-full bg-orange-100">
                <svg className="h-8 w-8 text-orange-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
              </div>
              <h3 className="mb-2 text-xl font-semibold text-zinc-900">Best Value</h3>
              <p className="text-zinc-600">Professional quality at competitive prices</p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="bg-gradient-to-r from-blue-600 to-green-600 py-20">
        <div className="mx-auto max-w-4xl px-6 text-center lg:px-8">
          <h2 className="mb-4 text-3xl font-bold text-white lg:text-4xl">
            Ready to Dominate the Field?
          </h2>
          <p className="mb-8 text-lg text-blue-50">
            Join thousands of players who trust StrikeZone for their game
          </p>
          <button className="rounded-full bg-white px-8 py-3 text-base font-medium text-zinc-900 hover:bg-zinc-100">
            Browse Collection
          </button>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-zinc-200 bg-white py-12">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <div className="grid gap-8 md:grid-cols-4">
            <div>
              <div className="mb-4 flex items-center gap-2">
                <div className="h-8 w-8 rounded-full bg-gradient-to-br from-green-500 to-blue-600"></div>
                <span className="text-xl font-bold text-zinc-900">StrikeZone</span>
              </div>
              <p className="text-sm text-zinc-600">
                Premium soccer shoes for champions
              </p>
            </div>
            <div>
              <h4 className="mb-4 font-semibold text-zinc-900">Shop</h4>
              <ul className="space-y-2 text-sm text-zinc-600">
                <li><a href="#" className="hover:text-zinc-900">New Arrivals</a></li>
                <li><a href="#" className="hover:text-zinc-900">Best Sellers</a></li>
                <li><a href="#" className="hover:text-zinc-900">Sale</a></li>
              </ul>
            </div>
            <div>
              <h4 className="mb-4 font-semibold text-zinc-900">Support</h4>
              <ul className="space-y-2 text-sm text-zinc-600">
                <li><a href="#" className="hover:text-zinc-900">Contact Us</a></li>
                <li><a href="#" className="hover:text-zinc-900">Size Guide</a></li>
                <li><a href="#" className="hover:text-zinc-900">Shipping</a></li>
              </ul>
            </div>
            <div>
              <h4 className="mb-4 font-semibold text-zinc-900">Company</h4>
              <ul className="space-y-2 text-sm text-zinc-600">
                <li><a href="#" className="hover:text-zinc-900">About</a></li>
                <li><a href="#" className="hover:text-zinc-900">Careers</a></li>
                <li><a href="#" className="hover:text-zinc-900">Privacy</a></li>
              </ul>
            </div>
          </div>
          <div className="mt-8 border-t border-zinc-200 pt-8 text-center text-sm text-zinc-600">
            © 2024 StrikeZone. All rights reserved.
          </div>
        </div>
      </footer>
    </div>
  );
}
