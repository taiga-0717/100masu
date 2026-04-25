'use client'

import styles from './Controls.module.css'

type Operation = 'add' | 'mul'

interface ControlsProps {
  operation: Operation
  showAnswers: boolean
  onOperationChange: (op: Operation) => void
  onGenerate: () => void
  onToggleAnswers: () => void
  onPrint: () => void
}

export default function Controls({
  operation,
  showAnswers,
  onOperationChange,
  onGenerate,
  onToggleAnswers,
  onPrint,
}: ControlsProps) {
  return (
    <div className={styles.controls}>
      <div className={styles.opGroup}>
        <button
          className={`${styles.opBtn} ${operation === 'add' ? styles.active : ''}`}
          onClick={() => onOperationChange('add')}
        >
          足し算
        </button>
        <button
          className={`${styles.opBtn} ${operation === 'mul' ? styles.active : ''}`}
          onClick={() => onOperationChange('mul')}
        >
          かけ算
        </button>
      </div>

      <div className={styles.actionGroup}>
        <button className={styles.actionBtn} onClick={onGenerate}>
          <svg width="15" height="15" viewBox="0 0 15 15" fill="none">
            <path d="M1.5 7.5C1.5 4.18629 4.18629 1.5 7.5 1.5C9.81384 1.5 11.8347 2.76066 12.9221 4.64582M13.5 7.5C13.5 10.8137 10.8137 13.5 7.5 13.5C5.18616 13.5 3.16534 12.2393 2.07791 10.3542M13.5 3V5.5H11M4 9.5H1.5V12" stroke="currentColor" strokeWidth="1.3" strokeLinecap="round" strokeLinejoin="round"/>
          </svg>
          新しい問題
        </button>

        <button
          className={`${styles.actionBtn} ${showAnswers ? styles.answersVisible : ''}`}
          onClick={onToggleAnswers}
        >
          <svg width="15" height="15" viewBox="0 0 15 15" fill="none">
            <path d="M7.5 2C10.8137 2 13.5 4.5 13.5 7.5C13.5 10.5 10.8137 13 7.5 13C4.18629 13 1.5 10.5 1.5 7.5C1.5 4.5 4.18629 2 7.5 2Z" stroke="currentColor" strokeWidth="1.3"/>
            <circle cx="7.5" cy="7.5" r="2" fill="currentColor"/>
          </svg>
          {showAnswers ? '答えを隠す' : '答えを見る'}
        </button>

        <button className={`${styles.actionBtn} ${styles.printBtn}`} onClick={onPrint}>
          <svg width="15" height="15" viewBox="0 0 15 15" fill="none">
            <path d="M3 5V2H12V5M3 10H1V6H14V10H12M3 8H12V13H3V8Z" stroke="currentColor" strokeWidth="1.3" strokeLinejoin="round"/>
          </svg>
          印刷する
        </button>
      </div>
    </div>
  )
}
