

import { useState } from 'react'

function Quiz() {
  const questions = [
    { question: 'Which is the largest planet?', options: ['Earth', 'Jupiter', 'Mars', 'Venus'], answer: 'Jupiter' },
    { question: 'Which planet is called the Red Planet?', options: ['Venus', 'Mars', 'Saturn', 'Mercury'], answer: 'Mars' },
    { question: 'Which planet is closest to the Sun?', options: ['Earth', 'Venus', 'Mercury', 'Mars'], answer: 'Mercury' },
    { question: 'Which planet is famous for its rings?', options: ['Jupiter', 'Saturn', 'Neptune', 'Earth'], answer: 'Saturn' },
    { question: 'What is the name of our galaxy?', options: ['Andromeda', 'Milky Way', 'Whirlpool', 'Sombrero'], answer: 'Milky Way' },
    { question: 'Which is the hottest planet?', options: ['Mercury', 'Venus', 'Mars', 'Jupiter'], answer: 'Venus' },
    { question: 'What keeps planets in orbit around the Sun?', options: ['Magnetism', 'Gravity', 'Friction', 'Electricity'], answer: 'Gravity' },
    { question: 'Which planet rotates on its side?', options: ['Earth', 'Uranus', 'Mars', 'Jupiter'], answer: 'Uranus' },
    { question: 'What is a nebula?', options: ['A planet', 'A cloud of gas and dust', 'A moon', 'A star'], answer: 'A cloud of gas and dust' },
    { question: 'What is Earth’s natural satellite?', options: ['The Sun', 'Mars', 'The Moon', 'Venus'], answer: 'The Moon' }
  ]

  const [current, setCurrent] = useState(0)
  const [score, setScore] = useState(0)
  const [selected, setSelected] = useState(null)
  const [finished, setFinished] = useState(false)

  const question = questions[current]
  const progress = ((current + 1) / questions.length) * 100

  function chooseAnswer(option) {
    if (selected !== null) return

    setSelected(option)

    if (option === question.answer) {
      setScore(prev => prev + 1)
    }
  }

  function nextQuestion() {
    if (current === questions.length - 1) {
      setFinished(true)
    } else {
      setCurrent(prev => prev + 1)
      setSelected(null)
    }
  }

  function restartQuiz() {
    setCurrent(0)
    setScore(0)
    setSelected(null)
    setFinished(false)
  }

  return (
    <main className="quiz-section">
      <div className="quiz-heading">
        <p className="quiz-label">CHALLENGE YOURSELF</p>
        <h1>Cosmic Quiz <span>✦</span></h1>
        <p className="quiz-subtitle">
          How much do you know about the universe?
        </p>
      </div>

      <div className="quiz-container">

        {finished ? (
          <div className="quiz-result">
            <div className="result-icon">🏆</div>
            <p className="quiz-label">MISSION COMPLETE</p>
            <h2>You've explored the universe!</h2>

            <div className="result-score">
              <h1>{score}<span> / {questions.length}</span></h1>
              <p>Your final score</p>
            </div>

            <p className="result-message">
              {score >= 8
                ? 'Amazing work, space explorer!'
                : score >= 5
                  ? 'Great effort! Keep discovering.'
                  : 'Every explorer starts somewhere. Try again!'}
            </p>

            <button className="quiz-next" onClick={restartQuiz}>
              Try Again ↻
            </button>
          </div>
        ) : (
          <>
            <div className="quiz-top">
              <span>QUESTION {current + 1} OF {questions.length}</span>
              <span>⭐ {score} POINTS</span>
            </div>

            <div className="quiz-progress">
              <div
                className="quiz-progress-fill"
                style={{ width: `${progress}%` }}
              ></div>
            </div>

            <h2 className="quiz-question">
              {question.question}
            </h2>

            <div className="quiz-options">
              {question.options.map((option, index) => (
                <button
                  key={option}
                  className={`quiz-option ${
                    selected !== null && option === question.answer
                      ? 'correct'
                      : selected === option
                        ? 'incorrect'
                        : ''
                  }`}
                  onClick={() => chooseAnswer(option)}
                  disabled={selected !== null}
                >
                  <span className="option-letter">
                    {String.fromCharCode(65 + index)}
                  </span>
                  <span>{option}</span>
                  {selected !== null && option === question.answer && (
                    <span className="option-status">✓</span>
                  )}
                  {selected === option && option !== question.answer && (
                    <span className="option-status">✕</span>
                  )}
                </button>
              ))}
            </div>

            {selected !== null && (
              <div className="quiz-feedback">
                <p>
                  {selected === question.answer
                    ? '✓ Correct answer! Well done!'
                    : `Not quite! The correct answer is ${question.answer}.`}
                </p>
              </div>
            )}

            <button
              className="quiz-next"
              onClick={nextQuestion}
              disabled={selected === null}
            >
              {current === questions.length - 1
                ? 'See My Score →'
                : 'Next Question →'}
            </button>
          </>
        )}
      </div>

      <p className="quiz-footer">EXPLORE BEYOND. DISCOVER EVERYTHING.</p>
    </main>
  )
}

export default Quiz
