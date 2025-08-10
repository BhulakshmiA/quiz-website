import { Button } from '@/components/ui/button.jsx'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card.jsx'
import { Badge } from '@/components/ui/badge.jsx'
import { CheckCircle, XCircle, RotateCcw } from 'lucide-react'

const ResultsPage = ({ score, totalQuestions, answers, questions, onRestart }) => {
  const percentage = Math.round((score / totalQuestions) * 100)
  
  const getScoreColor = () => {
    if (percentage >= 80) return 'text-green-600'
    if (percentage >= 60) return 'text-yellow-600'
    return 'text-red-600'
  }

  const getScoreMessage = () => {
    if (percentage >= 80) return 'Excellent! 🎉'
    if (percentage >= 60) return 'Good job! 👍'
    return 'Keep practicing! 💪'
  }

  return (
    <div className="min-h-screen quiz-bg p-4">
      <div className="max-w-4xl mx-auto space-y-6">
        {/* Score Summary */}
        <Card className="text-center shadow-xl quiz-card score-animation">
          <CardHeader className="space-y-4">
            <CardTitle className="text-3xl font-bold text-gray-800">
              Quiz Complete!
            </CardTitle>
            <div className="space-y-2">
              <div className={`text-6xl font-bold ${getScoreColor()} transition-all duration-500`}>
                {percentage}%
              </div>
              <div className="text-xl text-gray-600">
                {score} out of {totalQuestions} correct
              </div>
              <div className="text-lg font-semibold text-gray-700">
                {getScoreMessage()}
              </div>
            </div>
          </CardHeader>
          <CardContent>
            <Button 
              onClick={onRestart}
              className="px-8 py-3 text-lg bg-blue-600 hover:bg-blue-700 transition-all duration-300 transform hover:scale-105"
              size="lg"
            >
              <RotateCcw className="w-5 h-5 mr-2" />
              Take Quiz Again
            </Button>
          </CardContent>
        </Card>

        {/* Detailed Results */}
        <Card className="shadow-xl quiz-card">
          <CardHeader>
            <CardTitle className="text-xl font-semibold text-gray-800">
              Detailed Results
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            {questions.map((question, index) => {
              const userAnswer = answers[index]
              const isCorrect = userAnswer === question.correctAnswer
              
              return (
                <div key={question.id} className="border rounded-lg p-4 space-y-3 transition-all duration-300 hover:shadow-md">
                  <div className="flex items-start justify-between">
                    <div className="flex-1">
                      <h3 className="font-medium text-gray-800 mb-2">
                        {index + 1}. {question.question}
                      </h3>
                      <div className="space-y-2">
                        <div className="flex items-center space-x-2">
                          {isCorrect ? (
                            <CheckCircle className="w-5 h-5 text-green-600" />
                          ) : (
                            <XCircle className="w-5 h-5 text-red-600" />
                          )}
                          <span className="text-sm font-medium">
                            Your answer: {question.options[userAnswer]}
                          </span>
                        </div>
                        {!isCorrect && (
                          <div className="flex items-center space-x-2">
                            <CheckCircle className="w-5 h-5 text-green-600" />
                            <span className="text-sm text-green-700">
                              Correct answer: {question.options[question.correctAnswer]}
                            </span>
                          </div>
                        )}
                      </div>
                    </div>
                    <Badge variant={isCorrect ? "default" : "destructive"} className="transition-all duration-300">
                      {isCorrect ? "Correct" : "Incorrect"}
                    </Badge>
                  </div>
                </div>
              )
            })}
          </CardContent>
        </Card>
      </div>
    </div>
  )
}

export default ResultsPage

