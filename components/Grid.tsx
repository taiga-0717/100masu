'use client'

import styles from './Grid.module.css'

type Operation = 'add' | 'mul'

interface GridProps {
  rows: number[]
  cols: number[]
  operation: Operation
  showAnswers: boolean
}

export default function Grid({ rows, cols, operation, showAnswers }: GridProps) {
  const compute = (r: number, c: number) => {
    return operation === 'add' ? r + c : r * c
  }

  const symbol = operation === 'add' ? '+' : '×'

  return (
    <div className={styles.wrapper}>
      <table className={styles.table}>
        <thead>
          <tr>
            <th className={styles.corner}>
              <span className={styles.symbol}>{symbol}</span>
            </th>
            {cols.map((c, i) => (
              <th key={i} className={styles.colHeader}>
                {c}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {rows.map((r, ri) => (
            <tr key={ri}>
              <td className={styles.rowHeader}>{r}</td>
              {cols.map((c, ci) => {
                const ans = compute(r, c)
                return (
                  <td key={ci} className={styles.cell}>
                    {showAnswers ? (
                      <span className={styles.answer}>{ans}</span>
                    ) : (
                      <span className={styles.blank} />
                    )}
                  </td>
                )
              })}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}
