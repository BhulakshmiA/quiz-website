import { Button } from '@/components/ui/button.jsx'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card.jsx'
import quizIcon from '../assets/quiz-icon.jpg'

const StartPage = ({ onStart }) => {
  return (
    <div className="min-h-screen quiz-bg flex items-center justify-center p-4">
      <Card className="w-full max-w-md text-center shadow-xl quiz-card">
        <CardHeader className="space-y-4">
          <div className="flex justify-center">
            <img 
              src={quizIcon} 
              alt="Quiz Icon" 
              className="w-20 h-20 rounded-full object-cover border-4 border-blue-200 quiz-icon"
            />
          </div>
          <CardTitle className="text-3xl font-bold text-gray-800">
            Online Quiz Challenge
          </CardTitle>
          <CardDescription className="text-lg text-gray-600">
            Test your knowledge with 10 exciting questions!
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-6">
          <div className="text-sm text-gray-500 space-y-2">
            <p>• 10 multiple choice questions</p>
            <p>• Choose the best answer for each question</p>
            <p>• See your results at the end</p>
          </div>
          <Button 
            onClick={onStart}
            className="w-full py-3 text-lg font-semibold bg-blue-600 hover:bg-blue-700 transition-all duration-300 transform hover:scale-105"
            size="lg"
          >
            Start Quiz
          </Button>
        </CardContent>
      </Card>
    </div>
  )
}

export default StartPage

