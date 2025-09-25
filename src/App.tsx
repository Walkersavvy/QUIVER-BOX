import About from "./components/About"
import Background from "./components/Background"
import Hero from "./components/Hero"
import Skills from "./components/Skills"
import Projects from "./components/Projects"
import Contact from "./components/Contact"

function App() {
  return (
    <div className="min-h-screen min-w-screen overflow-x-hidden relative background">
      <div className="fixed inset-0 z-0">
        <Background />
      </div>
      <div className="relative z-10">
        <Hero />
        <About/>
        <Skills/>
        <Projects/>
        <Contact/>
      </div>
    </div>
  )
}

export default App
