import { useEffect, useRef, useState } from 'react'
import swastika1 from './assets/swastika_1.png'
import swastika2 from './assets/swastika_2.png'
import swastika3 from './assets/swastika_3.png'
import swastika4 from './assets/swastika_4.png'
import './App.css'

const gallery = [swastika1, swastika2, swastika3, swastika4]

function App() {
  const flowSteps = ['welcome', 'message1', 'message2', 'funny', 'surprise', 'gallery']
  const funnyLines = [
    'Breaking news: Swastika just became one year more iconic.',
    'Cake is nervous today because Swastika is sweeter.',
    'Warning: Too much smiling may happen near birthday girl.',
    'Today even the stars are clapping for Swastika.',
  ]

  const [step, setStep] = useState('welcome')
  const [isMusicOn, setIsMusicOn] = useState(false)
  const [typedText, setTypedText] = useState('')
  const [funnyIndex, setFunnyIndex] = useState(0)
  const [balloonsLeft, setBalloonsLeft] = useState([0, 1, 2, 3, 4, 5])
  const [partyBurst, setPartyBurst] = useState(false)
  const [winningBox, setWinningBox] = useState(Math.floor(Math.random() * 3))
  const [selectedBox, setSelectedBox] = useState(null)
  const [gameWon, setGameWon] = useState(false)
  const [giftMessage, setGiftMessage] = useState('Tap "Spin Gift" to reveal your fun gift.')
  const audioCtxRef = useRef(null)
  const oscRef = useRef(null)
  const gainRef = useRef(null)
  const currentStepIndex = flowSteps.indexOf(step)

  useEffect(() => {
    if (!isMusicOn) {
      if (gainRef.current && audioCtxRef.current) {
        gainRef.current.gain.setTargetAtTime(0, audioCtxRef.current.currentTime, 0.15)
      }
      return
    }

    if (!audioCtxRef.current) {
      const audioCtx = new window.AudioContext()
      const oscillator = audioCtx.createOscillator()
      const gainNode = audioCtx.createGain()

      oscillator.type = 'sine'
      oscillator.frequency.value = 261.63
      gainNode.gain.value = 0

      oscillator.connect(gainNode)
      gainNode.connect(audioCtx.destination)
      oscillator.start()

      audioCtxRef.current = audioCtx
      oscRef.current = oscillator
      gainRef.current = gainNode
    }

    const notes = [261.63, 329.63, 392.0, 523.25, 392.0, 329.63]
    let index = 0
    const playLoop = setInterval(() => {
      if (!oscRef.current || !audioCtxRef.current || !gainRef.current) return
      const now = audioCtxRef.current.currentTime
      oscRef.current.frequency.setTargetAtTime(notes[index], now, 0.08)
      gainRef.current.gain.setTargetAtTime(0.05, now, 0.1)
      index = (index + 1) % notes.length
    }, 550)

    return () => clearInterval(playLoop)
  }, [isMusicOn])

  useEffect(() => {
    const full = 'Knock knock... It is party o clock for Swastika.'
    let idx = 0
    const typing = setInterval(() => {
      idx += 1
      setTypedText(full.slice(0, idx))
      if (idx >= full.length) clearInterval(typing)
    }, 45)

    return () => clearInterval(typing)
  }, [])

  useEffect(() => {
    if (step === 'welcome') return
    setPartyBurst(true)
    const timer = setTimeout(() => setPartyBurst(false), 900)
    return () => clearTimeout(timer)
  }, [step])

  useEffect(() => {
    return () => {
      if (audioCtxRef.current) {
        audioCtxRef.current.close()
      }
    }
  }, [])

  return (
    <main className="page">
      <div className="sparkles" aria-hidden="true">
        <span></span>
        <span></span>
        <span></span>
      </div>
      <div className="emoji-rain" aria-hidden="true">
        <span>🎈</span>
        <span>🎉</span>
        <span>🧁</span>
        <span>💖</span>
        <span>✨</span>
      </div>
      {partyBurst && (
        <div className="party-burst" aria-hidden="true">
          <span>🎊</span>
          <span>✨</span>
          <span>🎉</span>
          <span>💫</span>
          <span>🎊</span>
        </div>
      )}

      {step === 'welcome' && (
        <section className="welcome-screen">
          <p className="tag">A Special Surprise</p>
          <h1>Welcome, Swastika</h1>
          <p className="subtitle">
            Someone made this birthday website only for you. Tap the button and
            open your surprise.
          </p>
          <div className="cta-row center">
            <button className="primary-btn pulse-btn" onClick={() => setStep('message1')} type="button">
              Open Surprise
            </button>
          </div>
          <p className="typewriter">{typedText}</p>
        </section>
      )}

      {step !== 'welcome' && (
        <>
          <section className="hero-section text-only">
            <div className="hero-content">
              <p className="tag">Step {currentStepIndex} of {flowSteps.length - 1}</p>
              <h1>Birthday Flow For Swastika</h1>
              <p className="subtitle">
                Click one by one and enjoy each surprise screen.
              </p>
              <div className="cta-row">
                <button
                  className={`music-btn ${isMusicOn ? 'active' : ''}`}
                  onClick={() => setIsMusicOn((current) => !current)}
                  type="button"
                >
                  {isMusicOn ? 'Music On' : 'Music Off'}
                </button>
              </div>
            </div>
          </section>

          {step === 'message1' && (
            <section className="message-card">
              <h2>Message 1</h2>
              <p>
                Happy Birthday, Swastika. On 5th April, the world got brighter.
                You bring warmth, smile, and magic everywhere you go.
              </p>
            </section>
          )}

          {step === 'message2' && (
            <section className="message-card">
              <h2>Message 2</h2>
              <p>
                Wishing you endless joy, big success, and a heart full of
                beautiful moments. You deserve every lovely thing in life.
              </p>
              <p className="sign">- Made with love, just for you.</p>
            </section>
          )}

          {step === 'funny' && (
            <section className="message-card">
              <h2>Funny Birthday Zone</h2>
              <p className="joke-line">{funnyLines[funnyIndex]}</p>
              <div className="cta-row top-gap">
                <button
                  className="ghost-btn"
                  type="button"
                  onClick={() => setFunnyIndex((prev) => (prev + 1) % funnyLines.length)}
                >
                  New Funny Line
                </button>
              </div>
              <div className="funny-cards">
                <article>
                  <h3>Why are you special?</h3>
                  <p>Because even cake gets jealous of your sweetness.</p>
                </article>
                <article>
                  <h3>Birthday Rule</h3>
                  <p>Today calories are scared of you, so they do not count.</p>
                </article>
              </div>
              <div className="balloon-game">
                <h3>Mini Game: Pop The Balloons</h3>
                <p>Pop all balloons for a secret wish.</p>
                <div className="balloon-row">
                  {balloonsLeft.map((balloon) => (
                    <button
                      key={balloon}
                      type="button"
                      className="balloon-btn"
                      onClick={() => setBalloonsLeft((prev) => prev.filter((id) => id !== balloon))}
                    >
                      🎈
                    </button>
                  ))}
                </div>
                {balloonsLeft.length === 0 && (
                  <p className="win-line">Yay! Secret wish unlocked: stay happy forever, Swastika.</p>
                )}
              </div>

              <div className="gift-game">
                <h3>Mystery Birthday Gift Spinner</h3>
                <p>{giftMessage}</p>
                <button
                  type="button"
                  className="primary-btn spin-btn"
                  onClick={() => {
                    const gifts = [
                      'Gift: unlimited hugs for Swastika.',
                      'Gift: one giant chocolate cake slice.',
                      'Gift: dance floor queen badge.',
                      'Gift: extra lucky birthday wish.',
                    ]
                    const randomGift = gifts[Math.floor(Math.random() * gifts.length)]
                    setGiftMessage(randomGift)
                  }}
                >
                  Spin Gift
                </button>
              </div>

              <div className="magic-game">
                <h3>Game: Find the Magic Gift Box</h3>
                <p>Choose one box. If you find the magic box, a hidden surprise page unlocks.</p>
                <div className="box-row">
                  {[0, 1, 2].map((box) => (
                    <button
                      key={box}
                      type="button"
                      className={`gift-box ${selectedBox === box ? 'picked' : ''}`}
                      onClick={() => {
                        setSelectedBox(box)
                        setGameWon(box === winningBox)
                      }}
                    >
                      🎁
                    </button>
                  ))}
                </div>
                {selectedBox !== null && !gameWon && (
                  <p className="try-line">Oops, wrong box. Try again for the secret page.</p>
                )}
                {gameWon && (
                  <div className="cta-row top-gap">
                    <p className="win-line">You won! Secret page unlocked.</p>
                    <button className="primary-btn" type="button" onClick={() => setStep('surprise')}>
                      Open Secret Page
                    </button>
                  </div>
                )}
                <button
                  className="ghost-btn top-gap-btn"
                  type="button"
                  onClick={() => {
                    setWinningBox(Math.floor(Math.random() * 3))
                    setSelectedBox(null)
                    setGameWon(false)
                  }}
                >
                  Reset Boxes
                </button>
              </div>
            </section>
          )}

          {step === 'surprise' && (
            <section className="surprise-section">
              <h2>Secret Surprise For Swastika</h2>
              <p>
                You unlocked this hidden page because you are the star of this day.
                May every dream in your heart come true. Keep shining always.
              </p>
              <button className="primary-btn pulse-btn" type="button" onClick={() => setStep('gallery')}>
                Reveal Final Photos
              </button>
            </section>
          )}

          {step === 'gallery' && (
            <section className="gallery-section">
              <h2>Swastika's Beautiful Moments</h2>
              <p>Four memories, one beautiful birthday girl.</p>
              <div className="gallery-grid premium">
                {gallery.map((image, index) => (
                  <figure className={`photo-card card-${index + 1}`} key={`${image}-${index}`}>
                    <div className="photo-card-inner">
                      <img src={image} alt={`Swastika memory ${index + 1}`} loading="lazy" />
                    </div>
                    <figcaption>
                      <span className="photo-card-caption-num">0{index + 1}</span>
                      <span className="photo-card-caption-text">Memory</span>
                    </figcaption>
                  </figure>
                ))}
              </div>
            </section>
          )}

          <section className="flow-nav">
            <div className="cta-row center">
              <button
                className="ghost-btn"
                type="button"
                onClick={() => setStep(flowSteps[Math.max(currentStepIndex - 1, 1)])}
                disabled={currentStepIndex <= 1}
              >
                Previous
              </button>
              <button
                className="primary-btn"
                type="button"
                onClick={() => {
                  const nextIndex = Math.min(currentStepIndex + 1, flowSteps.length - 1)
                  setStep(flowSteps[nextIndex])
                  if (flowSteps[nextIndex] !== 'funny') setBalloonsLeft([0, 1, 2, 3, 4, 5])
                }}
                disabled={currentStepIndex >= flowSteps.length - 1 || (step === 'funny' && !gameWon)}
              >
                Next Surprise
              </button>
            </div>
          </section>
        </>
      )}
    </main>
  )
}

export default App
