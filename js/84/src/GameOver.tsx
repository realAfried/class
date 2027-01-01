import Button from "./Button"
export default function GameOver(prop: {score: number, total: number, onGameOver: () => void}) {
  const {score, total, onGameOver} = prop
  return (
    <>
    <h2>Quiz Completed!</h2>
    <div>You answered {score} out of {total} questions correctly.</div>
    <div>Your Score: {(score / total) * 100}%</div>
    <Button name="New Game" onClick={onGameOver} />
    </>
  )
}


/*Quiz Completed!
 
You answered 4 out of 5 questions correctly.

Your Score: 80% */