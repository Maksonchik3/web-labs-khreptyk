import { useEffect, useState } from 'react'

// Замініть YOUR_FORM_ID на ендпоінт, отриманий на formspree.io
const FORMSPREE_URL = 'https://formspree.io/f/YOUR_FORM_ID'

export default function ContactForm() {
  const [isOpen, setIsOpen] = useState(false)

  // Відкрити модальне вікно через 1 хвилину (60000 мс)
  useEffect(() => {
    // Не показуємо повторно, якщо користувач уже закрив вікно в цій сесії
    if (sessionStorage.getItem('contactModalClosed')) return
    const timer = setTimeout(() => setIsOpen(true), 60000)
    return () => clearTimeout(timer)
  }, [])

  const close = () => {
    setIsOpen(false)
    sessionStorage.setItem('contactModalClosed', '1')
  }

  return (
    <section id="contact" className="section">
      <div className="container">
        <h2>Контакти</h2>
        <p>Маєте пропозицію чи питання? Напишіть мені.</p>
        <button className="btn" type="button" onClick={() => setIsOpen(true)}>Написати повідомлення</button>
      </div>

      {isOpen && (
        <div className="modal" onClick={e => e.target === e.currentTarget && close()}>
          <div className="modal__box" role="dialog" aria-modal="true">
            <button className="modal__close" type="button" onClick={close} aria-label="Закрити">×</button>
            <h2>Зворотний зв'язок</h2>
            <form className="form" action={FORMSPREE_URL} method="POST">
              <label>Ім'я
                <input type="text" name="name" required maxLength={100} />
              </label>
              <label>Email
                <input type="email" name="email" required maxLength={254} />
              </label>
              <label>Телефон
                <input type="tel" name="phone" placeholder="+380 (67) 123-45-67" maxLength={30} />
              </label>
              <label>Повідомлення
                <textarea name="message" rows={5} required maxLength={2000} />
              </label>
              <button className="btn" type="submit">Надіслати</button>
              <button className="btn btn--secondary" type="button" onClick={close}>Закрити</button>
            </form>
          </div>
        </div>
      )}
    </section>
  )
}
