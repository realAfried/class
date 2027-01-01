import { useState } from "react";
import Question from "./Question";
import GameOver from "./GameOver";
import Button from "./Button";

export interface QuizQuestion {
  question: string;
  answers: string[] | number[];
  index: number;
}
export interface QuestionProps {
  question: QuizQuestion;
  onAnswer: (answerIndex: number) => void;
}

function createQustion(question: string, answers: string[] | number[], index: number): QuizQuestion {
  return {
    question: question,
    answers: answers,
    index: index
  }
}
const question1 = createQustion("Whats 1 + 1", [5, 6, 3, 2], 3)
const question2 = createQustion("Whats 4 + 1", [5, 6, 3, 1], 0)
const question3 = createQustion("Whats 3 + 3", [5, 6, 3, 1], 1)
const question4 = createQustion("Whats 1 + 2", [5, 6, 3, 1], 2)
const question5 = createQustion("Whats 1 + 1", [5, 6, 3, 2], 3)

const quiz: QuizQuestion[] = [question1, question2, question3, question4, question5]

const questionAmounts = quiz.length;


function App() {
  const [theQuestion, setTheQuestion] = useState<number>(0);
  const [gameOver, setGameOver] = useState<boolean>();
  const [score, setScore] = useState<number>(0);

  function handleNext() {
    const num = theQuestion + 1;
    setTheQuestion(num)
    if (num >= questionAmounts) {
      setGameOver(true)
    }
  }
  function handleAnswer(answer: number) {
    const currentQuestion = quiz[theQuestion]
    const answerIndex = currentQuestion.index;
    if (answer === currentQuestion.answers[answerIndex]) {
      const newScore = score + 1;
      setScore(newScore)
      console.log(newScore)
    }
  }
  function handleGameOver() {
    setGameOver(false)
    setTheQuestion(0)
    setScore(0)
  }


  return <>
    {!gameOver && <>
      <div>Question {theQuestion + 1} of {questionAmounts}</div>
      <div><Question key={theQuestion} question={quiz[theQuestion]} onAnswer={handleAnswer} />
        <Button name="Next" onClick={handleNext} /></div>
    </>}
    {gameOver && <>
      <GameOver score={score} total={questionAmounts} onGameOver={handleGameOver} />
    </>}
  </>
}

export default App
