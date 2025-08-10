import { useState } from 'react'
import StartPage from './components/StartPage'
import QuestionPage from './components/QuestionPage'
import ResultsPage from './components/ResultsPage'
import { quizQuestions } from './data/questions'
import './App.css'

function App() {
  const [currentPage, setCurrentPage] = useState('start') // 'start', 'question', 'results'
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0)
  const [answers, setAnswers] = useState([])
  const [selectedAnswer, setSelectedAnswer] = useState(null)

  const handleStartQuiz = () => {
    setCurrentPage('question')
    setCurrentQuestionIndex(0)
    setAnswers([])
    setSelectedAnswer(null)
  }

  const handleAnswer = (answerIndex) => {
    setSelectedAnswer(answerIndex)
  }

  const handleNext = () => {
    // Save the current answer
    const newAnswers = [...answers]
    newAnswers[currentQuestionIndex] = selectedAnswer
    setAnswers(newAnswers)

    // Move to next question or results
    if (currentQuestionIndex < quizQuestions.length - 1) {
      setCurrentQuestionIndex(currentQuestionIndex + 1)
      setSelectedAnswer(null)
    } else {
      setCurrentPage('results')
    }
  }

  const handleRestart = () => {
    setCurrentPage('start')
    setCurrentQuestionIndex(0)
    setAnswers([])
    setSelectedAnswer(null)
  }

  const calculateScore = () => {
    return answers.reduce((score, answer, index) => {
      return answer === quizQuestions[index].correctAnswer ? score + 1 : score
    }, 0)
  }

  if (currentPage === 'start') {
    return <StartPage onStart={handleStartQuiz} />
  }

  if (currentPage === 'question') {
    return (
      <QuestionPage
        question={quizQuestions[currentQuestionIndex]}
        currentQuestionIndex={currentQuestionIndex}
        totalQuestions={quizQuestions.length}
        onAnswer={handleAnswer}
        selectedAnswer={selectedAnswer}
        onNext={handleNext}
      />
    )
  }

  if (currentPage === 'results') {
    return (
      <ResultsPage
        score={calculateScore()}
        totalQuestions={quizQuestions.length}
        answers={answers}
        questions={quizQuestions}
        onRestart={handleRestart}
      />
    )
  }

  return null
}

export default App
