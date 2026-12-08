export default function Header({ theme, onToggleTheme }) {
  return (
    <header className="header">
      <div className="container header__inner">
        <a className="logo" href="#top">МХ</a>
        <nav className="nav">
          <a href="#about">Про мене</a>
          <a href="#skills">Навички</a>
          <a href="#reviews">Відгуки</a>
          <a href="#contact">Контакти</a>
        </nav>
        <button className="theme-toggle" type="button" onClick={onToggleTheme}
          aria-label="Перемкнути тему">
          {theme === 'dark' ? '☀️' : '🌙'}
        </button>
      </div>
    </header>
  )
}
