import { Header } from '@/components/layout/header'
import { Footer } from '@/components/layout/footer'
import { SearchBox } from '@/components/search/search-box'
import { FeaturedHotels } from '@/components/home/featured-hotels'
import { PopularDestinations } from '@/components/home/popular-destinations'
import { SpecialOffers } from '@/components/home/special-offers'

export default function HomePage() {
  return (
    <div className="flex min-h-screen flex-col">
      <Header />
      
      <main className="flex-1">
        {/* Hero Section */}
        <section className="relative bg-primary py-16 md:py-24">
          <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1566073771259-6a8506099945?w=1920&h=800&fit=crop')] bg-cover bg-center opacity-20" />
          <div className="relative mx-auto max-w-7xl px-4">
            <div className="mb-8 text-center text-primary-foreground">
              <h1 className="mb-4 text-3xl font-bold md:text-5xl text-balance">
                Find Your Perfect Stay
              </h1>
              <p className="mx-auto max-w-2xl text-lg text-primary-foreground/90 text-pretty">
                Discover amazing hotels, apartments, and vacation rentals at the best prices. 
                Book your dream accommodation today.
              </p>
            </div>
            <SearchBox variant="hero" />
          </div>
        </section>

        {/* Popular Destinations */}
        <PopularDestinations />

        {/* Featured Hotels */}
        <FeaturedHotels />

        {/* Special Offers */}
        <SpecialOffers />

        {/* Trust Badges */}
        <section className="border-t border-border bg-card py-12">
          <div className="mx-auto max-w-7xl px-4">
            <div className="grid gap-8 text-center md:grid-cols-4">
              <div>
                <div className="mb-2 text-3xl font-bold text-primary">10M+</div>
                <p className="text-muted-foreground">Happy Guests</p>
              </div>
              <div>
                <div className="mb-2 text-3xl font-bold text-primary">50K+</div>
                <p className="text-muted-foreground">Hotels Worldwide</p>
              </div>
              <div>
                <div className="mb-2 text-3xl font-bold text-primary">150+</div>
                <p className="text-muted-foreground">Countries</p>
              </div>
              <div>
                <div className="mb-2 text-3xl font-bold text-primary">4.8</div>
                <p className="text-muted-foreground">Average Rating</p>
              </div>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  )
}
