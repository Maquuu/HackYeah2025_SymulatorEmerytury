import React, { useState, useMemo } from 'react'
import InputForm from './components/InputForm'
import ResultCard from './components/ResultCard'
import SalaryChart from './components/SalaryChart'
import { projectSalaryPath, estimatePension } from './utils/calculations'
import { ZUS_COLORS } from './utils/constants'

export default function App() {
  const [params, setParams] = useState({
    age: 30,
    sex: 'M',
    gross: 8000,
    startYear: new Date().getFullYear() - 10,
    retireYear: new Date().getFullYear() + 35,
    includeSick: true,
    savedAccount: 0,
    expectedMonthly: 4000
  })

  // Liczba lat pracy: jeśli start i koniec włącznie -> +1 (zgodnie z uprzednią logiką)
  const yearsToWork = Math.max(0, params.retireYear - params.startYear + 1)

  const salaryPath = useMemo(
    () => projectSalaryPath(params.gross, params.startYear, yearsToWork),
    [params.gross, params.startYear, yearsToWork]
  )

  const estimate = useMemo(
    () => estimatePension({ params, salaryPath }),
    [params, salaryPath]
  )

  return (
    <div className="app-root">
      <header className="header">
        <h1>ZUS — Symulator emerytalny (prototyp)</h1>
        <p className="subtitle">
          Edukacyjna wersja prototypu — uproszczone założenia. Źródło danych: publikacja ZUS FUS20.
        </p>
      </header>

      <main className="grid-layout">
        <aside className="sidebar card-left">
          <InputForm params={params} setParams={setParams} colors={ZUS_COLORS} />
        </aside>

        <section className="center column card-center">
          <ResultCard estimate={estimate} params={params} colors={ZUS_COLORS} />
        </section>

        <aside className="right card-right">
          <div className="card chart-card">
            <h2>Projekcja wynagrodzenia (miesięcznie)</h2>
            <SalaryChart data={salaryPath} colors={ZUS_COLORS} />
          </div>
        </aside>
      </main>

      <footer className="footer">
        <small>Uwaga: prototyp edukacyjny — obliczenia uproszczone.</small>
      </footer>
    </div>
  )
}
