const skills = ['HTML5', 'CSS3', 'JavaScript (ES6+)', 'React', 'Node.js', 'C# / .NET', 'Git / GitHub', 'Основи кібербезпеки']

export default function Hero() {
  return (
    <>
      <section className="hero">
        <div className="container hero__inner">
          <img className="avatar" src="/avatar.svg" alt="Аватар Максима Хрептика" />
          <div>
            <p className="hero__hello">Привіт, я</p>
            <h1>Максим Хрептик</h1>
            <p className="hero__role">Студент групи КБ-102 · Junior Web Developer</p>
            <p className="hero__text">
              Національний університет «Львівська політехніка», кафедра «Захист інформації».
              Цікавлюся веброзробкою, безпекою вебзастосунків і програмуванням на JavaScript та C#.
            </p>
          </div>
        </div>
      </section>

      <section id="about" className="section">
        <div className="container">
          <h2>Про мене</h2>
          <p>
            Я навчаюся за спеціальністю «Кібербезпека». Люблю розбиратися, як усе працює «під капотом»:
            від HTTP-запитів до серверної логіки.
          </p>
        </div>
      </section>

      <section id="skills" className="section section--alt">
        <div className="container">
          <h2>Навички</h2>
          <ul className="skills">
            {skills.map(s => <li key={s}>{s}</li>)}
          </ul>
        </div>
      </section>
    </>
  )
}
