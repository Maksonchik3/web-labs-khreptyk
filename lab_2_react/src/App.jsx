import { useEffect, useState } from 'react'
import Header from './components/Header.jsx'
import Hero from './components/Hero.jsx'
import Reviews from './components/Reviews.jsx'
import ContactForm from './components/ContactForm.jsx'
import Footer from './components/Footer.jsx'

// Тема за часом доби: день 07:00–21:00, решта — ніч
function themeByTime() {
  const hours = new Date().getHours()
  return hours >= 7 && hours < 21 ? 'light' : 'dark'
}

export default function App() {
  const [theme, setTheme] = useState('light')

  // Автоматичне перемикання під час першого завантаження
  useEffect(() => {
    setTheme(themeByTime())
  }, [])

  // Застосовуємо клас до <body>
  useEffect(() => {
    document.body.classList.toggle('dark', theme === 'dark')
  }, [theme])

  const toggleTheme = () => setTheme(t => (t === 'dark' ? 'light' : 'dark'))

  return (
    <>
      <Header theme={theme} onToggleTheme={toggleTheme} />
      <main id="top">
        <Hero />
        <Reviews />
        <ContactForm />
      </main>
      <Footer />
    </>
  )
}
