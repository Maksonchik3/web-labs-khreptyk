import { useEffect, useState } from 'react'

export default function Footer() {
  const [info, setInfo] = useState({ userAgent: '', platform: '' })

  useEffect(() => {
    // Зчитуємо дані браузера та зберігаємо в localStorage
    localStorage.setItem('userAgent', navigator.userAgent)
    localStorage.setItem('platform', navigator.platform)

    // Отримуємо їх із localStorage для відображення
    setInfo({
      userAgent: localStorage.getItem('userAgent'),
      platform: localStorage.getItem('platform'),
    })
  }, [])

  return (
    <footer className="footer">
      <div className="container">
        <p>© 2026 Максим Хрептик, КБ-102</p>
        <h3>Інформація про систему (з localStorage)</h3>
        <ul className="system-info">
          <li><b>Platform:</b> {info.platform}</li>
          <li><b>User Agent:</b> {info.userAgent}</li>
        </ul>
      </div>
    </footer>
  )
}
