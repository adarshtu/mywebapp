import { useState } from 'react'
import { Link } from 'react-router-dom'
import type { Game } from '../../types/game'
import type { QuizQuestion } from '../../types/quiz'
import AppLayout from '../../layouts/AppLayout'
import ProgressBar from '../ui/ProgressBar'
import QuestionView from './QuestionView'
import QuizResults from './QuizResults'
import { calculateXp, prepareQuiz } from '../../utils/quiz'

type QuizRunnerProps = {
  game: Game
  questionBank: QuizQuestion[]
}

export default function QuizRunner({ game, questionBank }: QuizRunnerProps) {
  const [questions, setQuestions] = useState(() => prepareQuiz(questionBank))
  const [index, setIndex] = useState(0)
  const [correctCount, setCorrectCount] = useState(0)
  const [finished, setFinished] = useState(false)

  function handleAnswered(correct: boolean) {
    if (correct) setCorrectCount((count) => count + 1)
  }

  function handleNext() {
    if (index + 1 >= questions.length) {
      setFinished(true)
    } else {
      setIndex((current) => current + 1)
    }
  }

  function handleRestart() {
    setQuestions(prepareQuiz(questionBank))
    setIndex(0)
    setCorrectCount(0)
    setFinished(false)
  }

  return (
    <AppLayout>
      <div className="mx-auto max-w-2xl space-y-5">
        <div className="flex items-center justify-between gap-3">
          <Link to={`/games/${game.id}`} className="font-extrabold text-backwater-700 underline">
            ← Quit quiz
          </Link>
          <p className="font-extrabold text-backwater-900">
            {game.icon} {correctCount} correct
          </p>
        </div>

        <h1 className="text-2xl font-extrabold text-backwater-900 sm:text-3xl">{game.title}</h1>

        {!finished && (
          <ProgressBar value={index} max={questions.length} label="Quiz progress" colorClass="bg-palm-500" />
        )}

        {finished ? (
          <QuizResults
            gameTitle={game.title}
            correct={correctCount}
            total={questions.length}
            xpEarned={calculateXp(correctCount)}
            maxXp={game.maxXp}
            onRestart={handleRestart}
          />
        ) : (
          <QuestionView
            key={`${index}-${questions[index].id}`}
            question={questions[index]}
            number={index + 1}
            total={questions.length}
            onAnswered={handleAnswered}
            onNext={handleNext}
          />
        )}
      </div>
    </AppLayout>
  )
}
