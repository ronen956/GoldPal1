import { useMemo, useState } from 'react'
import WelcomeScreen from './components/WelcomeScreen'
import QuestionScreen from './components/QuestionScreen'
import ResultScreen from './components/ResultScreen'
import { questions } from './data/questions'
import { getRecommendation } from './lib/recommend'
import type { Answers } from './types'

type Step = 'welcome' | number | 'result'

function App() {
  const [step, setStep] = useState<Step>('welcome')
  const [answers, setAnswers] = useState<Answers>({})

  const recommendation = useMemo(() => getRecommendation(answers), [answers])

  const restart = () => {
    setAnswers({})
    setStep('welcome')
  }

  if (step === 'welcome') {
    return <WelcomeScreen onStart={() => setStep(0)} />
  }

  if (step === 'result' && recommendation) {
    return <ResultScreen recommendation={recommendation} onRestart={restart} />
  }

  if (typeof step === 'number') {
    const question = questions[step]
    return (
      <QuestionScreen
        key={question.id}
        question={question}
        step={step + 1}
        total={questions.length}
        value={answers[question.id]}
        onAnswer={(value) => {
          const nextAnswers = { ...answers, [question.id]: value } as Answers
          setAnswers(nextAnswers)
          if (step + 1 < questions.length) {
            setStep(step + 1)
          } else {
            setStep('result')
          }
        }}
        onBack={step > 0 ? () => setStep(step - 1) : undefined}
      />
    )
  }

  return null
}

export default App
