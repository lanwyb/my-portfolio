import Nav from './components/Nav'
import Hero from './components/Hero'
import Manifesto from './components/Manifesto'
import Work from './components/Work'
import About from './components/About'
import Footer from './components/Footer'

function App() {
  return (
    <main className="bg-background text-foreground min-h-screen">
      <Nav />
      <Hero />
      <Manifesto />
      <Work />
      <About />
      <Footer />
    </main>
  )
}

export default App
