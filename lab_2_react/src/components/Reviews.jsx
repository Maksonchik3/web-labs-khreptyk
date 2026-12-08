import { useEffect, useState } from 'react'

const VARIANT = 25

export default function Reviews() {
  const [comments, setComments] = useState([])
  const [status, setStatus] = useState('loading') // loading | done | error

  useEffect(() => {
    fetch(`https://jsonplaceholder.typicode.com/posts/${VARIANT}/comments`)
      .then(response => {
        if (!response.ok) throw new Error(`HTTP ${response.status}`)
        return response.json()
      })
      .then(data => {
        setComments(data)
        setStatus('done')
      })
      .catch(error => {
        console.error('Error:', error)
        setStatus('error')
      })
  }, [])

  return (
    <section id="reviews" className="section section--alt">
      <div className="container">
        <h2>Відгуки попередніх роботодавців</h2>
        {status === 'loading' && <p className="muted">Завантаження відгуків…</p>}
        {status === 'error' && <p className="muted">Не вдалося завантажити відгуки.</p>}
        <div className="cards">
          {comments.map(comment => (
            <article className="card" key={comment.id}>
              <h3>{comment.name}</h3>
              <p className="card__meta">{comment.email}</p>
              <p>{comment.body}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
