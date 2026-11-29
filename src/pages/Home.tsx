import { useEffect } from 'react'
import Collections from '../components/home/Collections'
import EyeChart from '../components/home/EyeChart'
import FocusStatement from '../components/home/FocusStatement'
import Hero from '../components/home/Hero'
import InStore from '../components/home/InStore'
import Visit from '../components/home/Visit'

export default function Home() {
  useEffect(() => {
    document.title = 'Illusione Ottica · Ottico in Via Piave, Avellino'
  }, [])
  return (
    <>
      <Hero />
      <FocusStatement />
      <EyeChart />
      <Collections />
      <InStore />
      <Visit />
    </>
  )
}
