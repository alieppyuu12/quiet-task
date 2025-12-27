import './home.css'
import { HomeEmpty } from './HomeEmpty'
import { HomeRecent } from './HomeRecent'

export function HomeView() {
  const hasRecent = false

  return (
    <section className="home">
      {hasRecent ? <HomeRecent /> : <HomeEmpty />}
    </section>
  )
}
