import { useState } from "react"
import { languages } from "../languages"
import clsx from "clsx"
import { getFarewellText, getRandomWorld } from "../utils"
import ReactConfetti from "react-confetti";


export default function AssemblyEndgame() {
  //state values
  const [currentWord, setCurrentWord] = useState(() => getRandomWorld())
  const [guessedLetters, setGuessedLetters] = useState([])

  // Derived values
  const numGuessesLeft = languages.length - 1
  const wrongGuessCount = guessedLetters.filter(letter => !currentWord.includes(letter)).length
  const isGameWon = currentWord.split("").every(letter => guessedLetters.includes(letter))
  const isGameLost = wrongGuessCount >= numGuessesLeft;
  const isGameOver = isGameWon || isGameLost
  const lastGuessedLetter = guessedLetters[guessedLetters.length - 1];
  const lastGuessWasWrong = lastGuessedLetter && !currentWord.includes(lastGuessedLetter)

  //Static values
  const alphabet = "abcdefghijklmnopqrstuvwxyz"

  const letterElements = currentWord.split("").map((letter, index) => {
    const isGuessed = guessedLetters.includes(letter)
    return renderLetters(letter, index, isGuessed)
  })

  const languageElements = languages.map((lang, index) => {
    const isLost = index < wrongGuessCount
    const styles = {
      backgroundColor: lang.backgroundColor,
      color: lang.color
    }
    const className = clsx("chip", isLost && "lost")
    return (
      <span
        className={className}
        style={styles}
        key={lang.name}
      >
        {lang.name}
      </span>
    )
  })

  function addGuessLetter(letter) {
    setGuessedLetters(prevLetters =>
      prevLetters.includes(letter) ? prevLetters : [...prevLetters, letter])
  }


  const keyboardElements = alphabet.split("").map(letter => (
    <button
      disabled={isGameOver}
      aria-disabled={guessedLetters.includes(letter)}
      aria-label={`Letter ${letter}`}
      className={clsx({
        "correct": guessedLetters.includes(letter) && currentWord.includes(letter),
        "wrong": guessedLetters.includes(letter) && !currentWord.includes(letter)
      })}
      key={letter}
      onClick={() => addGuessLetter(letter)}>
      {letter.toUpperCase()}
    </button>
  ))

  const gameStatusClass = clsx("game-status", {
    won: isGameWon,
    lost: isGameLost,
    farewell: !isGameOver && lastGuessWasWrong
  })

  function renderGameStatus() {
    let status = null
    if (!isGameOver && wrongGuessCount > 0 && lastGuessWasWrong) {
      status = getFarewellText(languages[wrongGuessCount - 1].name)
    }

    if (isGameWon) {
      status = <><h2>You win!</h2><p>Well done! 🎉</p></>
    } else if (isGameLost) {
      status = <><h2>Game over!</h2><p>You lose! Better start learning Assembly 😭</p></>
    }
    return status;
  }

  function resetGame() {
    setCurrentWord(getRandomWorld())
    setGuessedLetters([])
  }

  function renderLetters(letter, index, isGuessed) {
    if (!isGameOver) {
      return (
        <span key={index}>
          {isGuessed ? letter.toUpperCase() : ""}
        </span>)
    } else {
      return (
        <span key={index} style={{backgroundColor: !isGuessed ? "#EC5D49" : null}}>
          {letter.toUpperCase()}
        </span>)
    }
  }

  return (
    <>
      <main>
        {isGameWon && <ReactConfetti recycle={false} numberOfPieces={1000}/>}
        <header>
          <h1>Assembly: Endgame</h1>
          <p>Guess the word in under 8 attempts to keep the programming world safe from Assembly!</p>
        </header>
        <section aria-live="polite" role="status" className={gameStatusClass}>
          {renderGameStatus()}
        </section>
        <section className="language-chips">
          {languageElements}
        </section>
        <section className="word">
          {letterElements}
        </section>

        {/* Combined visually-hidden aria-live region for status updates */}
        <section className="sr-only" aria-live="polite" role="status">
          <p>
            {currentWord.includes(lastGuessedLetter) ?
              `Correct! The letter ${lastGuessedLetter} is not in the word.` :
              `Sorry, the letter ${lastGuessedLetter} is not in the word`
            }
            You have {numGuessesLeft} attempts left.
          </p>
          <p>Current word: {currentWord.split("").map(letter =>
            guessedLetters.includes(letter) ? letter + "." : "blank")
            .join(" ")}</p>
        </section>
        <section className="keyboard">
          {keyboardElements}
        </section>
        {isGameOver && <button className="new-game" onClick={resetGame}>New Game</button>}
      </main>
    </>
  )
}
