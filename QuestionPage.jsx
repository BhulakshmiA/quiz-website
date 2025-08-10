import { useState } from 'react'
import { Button } from '@/components/ui/button.jsx'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card.jsx'
import { Progress } from '@/components/ui/progress.jsx'
import { RadioGroup, RadioGroupItem } from '@/components/ui/radio-group.jsx'
import { Label } from '@/components/ui/label.jsx'

const QuestionPage = ({ 
  question, 
  currentQuestionIndex, 
  totalQuestions, 
  onAnswer, 
  selectedAnswer, 
  onNext 
}) => {
  const progress = ((currentQuestionIndex + 1) / totalQuestions) * 100

  return (
    <div className="min-h-screen quiz-bg flex items-center justify-center p-4">
      <Card className="w-full max-w-2xl shadow-xl quiz-card">
        <CardHeader className="space-y-4">
          <div className="flex justify-between items-center text-sm text-gray-600">
            <span>Question {currentQuestionIndex + 1} of {totalQuestions}</span>
            <span>{Math.round(progress)}% Complete</span>
          </div>
          <Progress value={progress} className="w-full progress-bar" />
          <CardTitle className="text-xl font-semibold text-gray-800">
            {question.question}
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-6">
          <RadioGroup 
            value={selectedAnswer?.toString()} 
            onValueChange={(value) => onAnswer(parseInt(value))}
            className="space-y-3"
          >
            {question.options.map((option, index) => (
              <div key={index} className="flex items-center space-x-3 p-3 rounded-lg border hover:bg-gray-50 transition-all duration-300 option-card">
                <RadioGroupItem value={index.toString()} id={`option-${index}`} />
                <Label 
                  htmlFor={`option-${index}`} 
                  className="flex-1 cursor-pointer text-base"
                >
                  {option}
                </Label>
              </div>
            ))}
          </RadioGroup>
          
          <div className="flex justify-end pt-4">
            <Button 
              onClick={onNext}
              disabled={selectedAnswer === null}
              className="px-8 py-2 bg-blue-600 hover:bg-blue-700 disabled:bg-gray-300 transition-all duration-300 transform hover:scale-105"
            >
              {currentQuestionIndex === totalQuestions - 1 ? 'Finish Quiz' : 'Next Question'}
            </Button>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}

export default QuestionPage

