import { useState, useRef, useEffect } from "react";
import Die from "./components/Die";
import { nanoid } from "nanoid"
import ReactConfetti from "react-confetti";


export default function App() {
  const [dice, setDice] = useState(() => generateAllNewDice())
  const buttonRef = useRef(null)


  const everyIsHeld = dice.every(die => die.isHeld);
  const everyValueIsSame = dice.every(die => die.value === dice[0].value)

  const gameWon = everyIsHeld && everyValueIsSame;

  useEffect(() => {
      buttonRef.current.focus()
  }, [gameWon])

  function generateAllNewDice() {
    //generate number 1-6
    return new Array(10)
      .fill(0)
      .map(() => ({
        value: Math.ceil(Math.random() * 6),
        isHeld: false,
        id: nanoid()
      }))
  }

  const diceElements = dice.map(dieObject =>
    <Die
      key={dieObject.id}
      value={dieObject.value}
      isHeld={dieObject.isHeld}
      hold={hold}
      id={dieObject.id}
    />);

  function rollDice() {
    gameWon ? 
    setDice(generateAllNewDice) :
    setDice(oldDice => oldDice.map(die =>
      die.isHeld === true ?
        die :
        {
          ...die,
          value: Math.ceil(Math.random() * 6)
        }
    ))
  }

  function hold(id) {
    setDice(oldDice => oldDice.map(die =>
      die.id === id ?
        { ...die, isHeld: !die.isHeld } :
        die
    ))
  }

  return (
    <main>
      {gameWon && <ReactConfetti />}
      <div aria-live="polite" className="sr-only">
        {gameWon && <p>Congratulations! You won! Press "New Game" to start again.</p>}
      </div>
      <h1 className="title">Tenzies</h1>
            <p className="instructions">Roll until all dice are the same. Click each die to freeze it at its current value between rolls.</p>
      <div className="dice-container">
        {diceElements}
      </div>

      <button
        ref={buttonRef}
        className="roll-dice" 
        onClick={rollDice}
        
      >
          {gameWon ? "New Game" : "Roll"}
      </button>
    </main>
  )
}
