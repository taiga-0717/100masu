'use client'

import { useState, useCallback } from 'react'
import Grid from '@/components/Grid'
import Controls from '@/components/Controls'
import styles from './page.module.css'

type Operation = 'add' | 'mul'

function shuffle(arr: number[]): number[] {
  const a = [...arr]
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1))
    ;[a[i], a[j]] = [a[j], a[i]]
  }
  return a
}

function makeGrid() {
  const nums = [0, 1, 2, 3, 4, 5, 6, 7, 8, 9]
  return { rows: shuffle(nums), cols: shuffle(nums) }
}

export default function Home() {
  const [operation, setOperation] = useState<Operation>('add')
  const [grid, setGrid] = useState(makeGrid)
  const [showAnswers, setShowAnswers] = useState(false)
  const [timestamp, setTimestamp] = useState<string>(() => {
    const now = new Date()
    return `${now.getFullYear()}/${now.getMonth() + 1}/${now.getDate()}`
  })

  const generate = useCallback(() => {
    setGrid(makeGrid())
    setShowAnswers(false)
    const now = new Date()
    setTimestamp(`${now.getFullYear()}/${now.getMonth() + 1}/${now.getDate()}`)
  }, [])

  const handleOperationChange = useCallback((op: Operation) => {
    setOperation(op)
    setGrid(makeGrid())
    setShowAnswers(false)
  }, [])

  const handlePrint = useCallback(() => {
    window.print()
  }, [])

  return (
    <main className={styles.main}>
      <div className={styles.container}>
        <header className={styles.header}>
          <div>
            <h1 className={styles.title}>100マス計算</h1>
            <p className={styles.date}>{timestamp}</p>
          </div>
          <div className={styles.badge}>
            {operation === 'add' ? '足し算' : 'かけ算'}
          </div>
        </header>

        <div className={styles.controlsWrap + ' no-print'}>
          <Controls
            operation={operation}
            showAnswers={showAnswers}
            onOperationChange={handleOperationChange}
            onGenerate={generate}
            onToggleAnswers={() => setShowAnswers(v => !v)}
            onPrint={handlePrint}
          />
        </div>

        <div className={styles.gridWrap + ' print-area'}>
          <Grid
            rows={grid.rows}
            cols={grid.cols}
            operation={operation}
            showAnswers={showAnswers}
          />
        </div>

        <footer className={styles.footer + ' no-print'}>
          <p>ボタンで問題を何度でも生成できます。印刷は答えを隠してから行うことをおすすめします。</p>
        </footer>
      </div>
    </main>
  )
}
