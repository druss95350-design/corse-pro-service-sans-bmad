import { auth } from '@/lib/auth'
import Navbar from '@/components/sections/Navbar'
import HeroSection from '@/components/sections/HeroSection'
import SpecialtySection from '@/components/sections/SpecialtySection'
import CordistSection from '@/components/sections/CordistSection'
import GallerySection from '@/components/sections/GallerySection'
import CertificationSection from '@/components/sections/CertificationSection'
import TestimonialSection from '@/components/sections/TestimonialSection'
import AboutSection from '@/components/sections/AboutSection'
import ContactSection from '@/components/sections/ContactSection'
import Footer from '@/components/sections/Footer'
import DevisDialog from '@/components/DevisDialog'
import FloatingAddButton from '@/components/admin/FloatingAddButton'

/**
 * HomePage — RSC async
 * Page unique (one-page SPA) assemblant toutes les sections du site.
 * auth() est request-scoped et mis en cache par NextAuth — pas de double requête.
 */
export default async function HomePage() {
  const session = await auth()
  const isAdmin = session?.user?.isAdmin ?? false

  return (
    <>
      <Navbar />
      <main id="main-content">
        <section id="accueil">
          <HeroSection />
        </section>
        <section id="specialites">
          <SpecialtySection />
        </section>
        <section id="travaux-corde">
          <CordistSection />
        </section>
        <section id="realisations">
          <GallerySection isAdmin={isAdmin} />
        </section>
        <section id="certifications">
          <CertificationSection />
        </section>
        <section id="avis">
          <TestimonialSection />
        </section>
        <section id="a-propos">
          <AboutSection />
        </section>
        <section id="contact">
          <ContactSection />
        </section>
      </main>
      <Footer />

      {/* Dialog devis — rendu une seule fois, piloté par le store global */}
      <DevisDialog />

      {/* Bouton flottant admin — visible uniquement en admin-mode (CSS .admin-only) */}
      <FloatingAddButton />
    </>
  )
}
