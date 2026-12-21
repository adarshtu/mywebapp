import { useState } from 'react'
import Logo from '../components/ui/Logo'
import KeralaScene from '../components/landing/KeralaScene'

const navLinks = [
  { label: 'About', href: '#about' },
  { label: 'Games', href: '#games' },
  { label: 'How to Play', href: '#how-to-play' },
]

const gameHighlights = [
  { icon: '🧠', title: 'Kerala General Knowledge Quiz', text: 'Test what you know about Kerala’s history, people and places.' },
  { icon: '🃏', title: 'Memory Matching Game', text: 'Flip cards and match Kerala’s icons before time runs out.' },
  { icon: '🗺️', title: 'Kerala Geography Challenge', text: 'Rivers, hills, backwaters and coastlines: how well do you know them?' },
  { icon: '🎭', title: 'Kerala Culture Quiz', text: 'Kathakali, Onam, Theyyam and more. Show off your culture skills.' },
  { icon: '🍛', title: 'Traditional Food Matching', text: 'Match sadya dishes and Kerala snacks to their names.' },
  { icon: '📍', title: 'District Identification', text: 'Find all 14 districts on the map of Kerala.' },
]

const steps = [
  { number: '1', title: 'Create your player', text: 'Sign up and pick your avatar to start your adventure.' },
  { number: '2', title: 'Explore the map', text: 'Travel across seven regions of Kerala and unlock new areas.' },
  { number: '3', title: 'Play and learn', text: 'Complete mini-games and quizzes to earn XP and coins.' },
  { number: '4', title: 'Climb the leaderboard', text: 'Level up, collect rewards and compete with players everywhere.' },
]

export default function LandingPage() {
  const [menuOpen, setMenuOpen] = useState(false)

  return (
    <div id="top" className="min-h-screen">
      {/* Header */}
      <header className="fixed inset-x-0 top-0 z-50 border-b border-white/40 bg-white/70 backdrop-blur-md">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-3">
          <Logo />

          <nav className="hidden items-center gap-8 md:flex" aria-label="Main navigation">
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="font-bold text-backwater-900 transition hover:text-clay-500"
              >
                {link.label}
              </a>
            ))}
            <a
              href="#how-to-play"
              className="rounded-full bg-clay-500 px-6 py-2 font-extrabold text-white shadow-md transition hover:-translate-y-0.5 hover:bg-clay-400"
            >
              Play Now
            </a>
          </nav>

          <button
            type="button"
            className="flex h-11 w-11 items-center justify-center rounded-xl bg-backwater-900 text-2xl text-white md:hidden"
            onClick={() => setMenuOpen((open) => !open)}
            aria-label={menuOpen ? 'Close menu' : 'Open menu'}
            aria-expanded={menuOpen}
          >
            {menuOpen ? '✕' : '☰'}
          </button>
        </div>

        {menuOpen && (
          <nav className="flex flex-col gap-1 border-t border-white/50 bg-white/95 px-4 pb-4 pt-2 md:hidden" aria-label="Mobile navigation">
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setMenuOpen(false)}
                className="rounded-xl px-3 py-3 text-lg font-bold text-backwater-900 hover:bg-backwater-50"
              >
                {link.label}
              </a>
            ))}
            <a
              href="#how-to-play"
              onClick={() => setMenuOpen(false)}
              className="mt-2 rounded-full bg-clay-500 px-6 py-3 text-center text-lg font-extrabold text-white"
            >
              Play Now
            </a>
          </nav>
        )}
      </header>

      <main>
        {/* Hero */}
        <section className="relative flex min-h-[100svh] items-start justify-center overflow-hidden pt-28 sm:pt-32">
          <KeralaScene />
          <div className="relative z-10 mx-auto max-w-3xl px-5 text-center">
            <p className="mb-4 inline-block rounded-full bg-white/80 px-4 py-1 text-sm font-extrabold uppercase tracking-wider text-backwater-700 shadow">
              God’s Own Country, as a game
            </p>
            <h1 className="text-5xl font-extrabold text-backwater-900 drop-shadow-sm sm:text-7xl">
              Explore Kerala.
              <br />
              <span className="text-clay-500">Play. Learn. Win.</span>
            </h1>
            <p className="mx-auto mt-5 max-w-xl text-lg font-semibold text-backwater-900/80 sm:text-xl">
              Sail the backwaters, discover the districts and earn rewards in a colourful
              adventure through Kerala’s geography and culture.
            </p>
            <div className="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row">
              <a
                href="#how-to-play"
                className="w-full rounded-full bg-clay-500 px-10 py-4 text-xl font-extrabold text-white shadow-xl transition hover:-translate-y-1 hover:bg-clay-400 sm:w-auto"
              >
                ▶ Play Now
              </a>
              <a
                href="#about"
                className="w-full rounded-full bg-white/90 px-10 py-4 text-xl font-extrabold text-backwater-900 shadow-lg transition hover:-translate-y-1 sm:w-auto"
              >
                Learn more
              </a>
            </div>
          </div>
        </section>

        {/* About */}
        <section id="about" className="scroll-mt-16 bg-cream px-5 py-20">
          <div className="mx-auto max-w-4xl text-center">
            <h2 className="text-4xl font-extrabold text-backwater-900 sm:text-5xl">About Kerala Quest</h2>
            <p className="mx-auto mt-5 max-w-2xl text-lg font-semibold text-ink/80">
              Kerala Quest is an educational adventure for curious players. Travel through a
              cartoon Kerala full of coconut palms, houseboats and green hills. Every region
              holds missions, quizzes and mini-games that teach you something new about the
              land, its food and its traditions.
            </p>
          </div>
        </section>

        {/* Game highlights */}
        <section id="games" className="scroll-mt-16 bg-backwater-50 px-5 py-20">
          <div className="mx-auto max-w-6xl">
            <h2 className="text-center text-4xl font-extrabold text-backwater-900 sm:text-5xl">Game highlights</h2>
            <p className="mt-3 text-center text-lg font-semibold text-ink/70">Six games to start your journey.</p>
            <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {gameHighlights.map((game) => (
                <article
                  key={game.title}
                  className="rounded-3xl border-b-4 border-kasavu-500 bg-white p-6 shadow-lg transition hover:-translate-y-1 hover:shadow-xl"
                >
                  <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-kasavu-300 text-3xl">
                    {game.icon}
                  </div>
                  <h3 className="mt-4 text-2xl font-extrabold text-backwater-900">{game.title}</h3>
                  <p className="mt-2 font-semibold text-ink/70">{game.text}</p>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* How to play */}
        <section id="how-to-play" className="scroll-mt-16 bg-cream px-5 py-20">
          <div className="mx-auto max-w-6xl">
            <h2 className="text-center text-4xl font-extrabold text-backwater-900 sm:text-5xl">How to play</h2>
            <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
              {steps.map((step) => (
                <div key={step.number} className="rounded-3xl bg-white p-6 text-center shadow-lg">
                  <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-palm-500 font-display text-3xl font-extrabold text-white">
                    {step.number}
                  </div>
                  <h3 className="mt-4 text-xl font-extrabold text-backwater-900">{step.title}</h3>
                  <p className="mt-2 font-semibold text-ink/70">{step.text}</p>
                </div>
              ))}
            </div>
          </div>
        </section>
      </main>

      {/* Footer */}
      <footer className="bg-backwater-900 px-5 py-10 text-white">
        <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-4 sm:flex-row">
          <Logo light />
          <p className="text-center font-semibold text-white/70">
            © {new Date().getFullYear()} Kerala Quest. Made with 💚 for Kerala.
          </p>
        </div>
      </footer>
    </div>
  )
}