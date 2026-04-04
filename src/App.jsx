import { useEffect, useMemo, useRef, useState } from 'react'
import swastika1 from './assets/swastika_1.png'
import swastika2 from './assets/swastika_2.png'
import swastika3 from './assets/swastika_3.png'
import swastika4 from './assets/swastika_4.png'
import birthdayMusic from './assets/birthday_music.mp3'
import './App.css'

const gallery = [swastika1, swastika2, swastika3, swastika4]

const starMessages = [
  {
    id: 1,
    name: 'North Light',
    top: '18%',
    left: '14%',
    message: 'You make ordinary days feel soft and beautiful.',
  },
  {
    id: 2,
    name: 'Silver Wish',
    top: '24%',
    left: '68%',
    message: 'May your smile keep finding reasons to stay.',
  },
  {
    id: 3,
    name: 'Dream Keeper',
    top: '33%',
    left: '42%',
    message: 'Every dream in your heart deserves its own sky.',
  },
  {
    id: 4,
    name: 'Moon Star',
    top: '42%',
    left: '82%',
    message: 'May peace wrap around you like moonlight.',
  },
  {
    id: 5,
    name: 'Glow Point',
    top: '55%',
    left: '20%',
    message: 'You shine without trying, and that is your magic.',
  },
  {
    id: 6,
    name: 'Comet Heart',
    top: '61%',
    left: '58%',
    message: 'Let this year bring brave joy and gentle surprises.',
  },
  {
    id: 7,
    name: 'Quiet Star',
    top: '74%',
    left: '34%',
    message: 'Even the calmest moments become lovely around you.',
  },
  {
    id: 8,
    name: 'Final Wish',
    top: '78%',
    left: '76%',
    message: 'No matter where life takes you, keep glowing like this.',
  },
]

function App() {
  const flowSteps = ['welcome', 'message1', 'message2', 'funny', 'surprise', 'gallery', 'nightSky']

  const funnyLines = [
    'Breaking news: Swastika just became one year more iconic.',
    'Cake is nervous today because Swastika is sweeter.',
    'Warning: Too much smiling may happen near birthday girl.',
    'Today even the stars are clapping for Swastika.',
  ]

  const [step, setStep] = useState('welcome')
  const [typedText, setTypedText] = useState('')
  const [funnyIndex, setFunnyIndex] = useState(0)
  const [balloonsLeft, setBalloonsLeft] = useState([0, 1, 2, 3, 4, 5])
  const [partyBurst, setPartyBurst] = useState(false)
  const [winningBox, setWinningBox] = useState(Math.floor(Math.random() * 3))
  const [selectedBox, setSelectedBox] = useState(null)
  const [gameWon, setGameWon] = useState(false)
  const [giftMessage, setGiftMessage] = useState('Tap "Spin Gift" to reveal your fun gift.')
  const [activeStarId, setActiveStarId] = useState(null)

  const audioRef = useRef(null)
  const currentStepIndex = flowSteps.indexOf(step)

  const backgroundStars = useMemo(
    () => {
      let seed = 18753
      const random = () => {
        seed = (seed * 1664525 + 1013904223) % 4294967296
        return seed / 4294967296
      }

      return Array.from({ length: 1100 }, (_, index) => {
        const clusterBias = random()
        let topBase = random() * 100
        let leftBase = random() * 100

        if (clusterBias > 0.68) {
          topBase = 6 + random() * 42
          leftBase = 58 + random() * 34
        } else if (clusterBias > 0.52) {
          topBase = 18 + random() * 58
          leftBase = 62 + random() * 26
        }

        const sizeRoll = random()

        return {
          id: index,
          top: `${Math.min(99, Math.max(1, topBase)).toFixed(2)}%`,
          left: `${Math.min(99, Math.max(1, leftBase)).toFixed(2)}%`,
          size: sizeRoll > 0.992 ? 3 : sizeRoll > 0.9 ? 2 : 1,
          opacity: 0.06 + random() * 0.42,
          delay: `${(random() * 20).toFixed(2)}s`,
          duration: `${(6 + random() * 14).toFixed(2)}s`,
          tint:
            sizeRoll > 0.96
              ? 'rgba(216, 233, 255, 0.98)'
              : sizeRoll > 0.8
                ? 'rgba(196, 225, 255, 0.96)'
                : 'rgba(188, 220, 255, 0.94)',
        }
      })
    },
    [],
  )

  const activeStar = starMessages.find((star) => star.id === activeStarId)

  useEffect(() => {
    const audio = audioRef.current
    if (!audio) return

    audio.volume = 1.0
    audio.loop = true

    const tryPlay = () => {
      audio.play().catch(() => {
        const unlock = () => {
          audio.play().catch(() => {})
          window.removeEventListener('click', unlock)
        }
        window.addEventListener('click', unlock)
      })
    }

    tryPlay()
  }, [])

  useEffect(() => {
    const audio = audioRef.current
    if (!audio) return

    if (step === 'nightSky') {
      audio.pause()
      audio.currentTime = 0
      return
    }

    audio.play().catch(() => {})
  }, [step])

  useEffect(() => {
    const full = 'Knock knock... It is party o clock for Swastika.'
    let idx = 0

    const typing = setInterval(() => {
      idx++
      setTypedText(full.slice(0, idx))
      if (idx >= full.length) clearInterval(typing)
    }, 45)

    return () => clearInterval(typing)
  }, [])

  useEffect(() => {
    if (step === 'welcome' || step === 'nightSky') return
    setPartyBurst(true)
    const t = setTimeout(() => setPartyBurst(false), 900)
    return () => clearTimeout(t)
  }, [step])

  return (
    <main className={`page ${step === 'nightSky' ? 'page-night' : ''}`}>
      <audio ref={audioRef} src={birthdayMusic} loop preload="auto"></audio>

      {step !== 'nightSky' && (
        <div className="sparkles" aria-hidden="true">
          <span></span>
          <span></span>
          <span></span>
        </div>
      )}

      {step !== 'nightSky' && (
        <div className="emoji-rain" aria-hidden="true">
          <span>🎈</span>
          <span>🎉</span>
          <span>🧁</span>
          <span>💖</span>
          <span>✨</span>
        </div>
      )}

      {partyBurst && step !== 'nightSky' && (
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
            Someone made this birthday website only for you. Tap the button and open your surprise.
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
          {step !== 'nightSky' && (
            <section className="hero-section text-only">
              <div className="hero-content">
                <p className="tag">Step {currentStepIndex} of {flowSteps.length - 1}</p>
                <h1>Birthday Flow For Swastika</h1>
                <p className="subtitle">Click one by one and enjoy each surprise screen.</p>
              </div>
            </section>
          )}

          {step === 'message1' && (
            <section className="message-card">
              <h2>Message 1</h2>
              <p>
                Happy Birthday, Swastika. On 5th April, the world got brighter. You bring warmth,
                smile, and magic everywhere you go.
              </p>
            </section>
          )}

          {step === 'message2' && (
            <section className="message-card">
              <h2>Message 2</h2>
              <p>Wishing you endless joy, big success, and a heart full of beautiful moments.</p>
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
                  onClick={() => setFunnyIndex((p) => (p + 1) % funnyLines.length)}
                  type="button"
                >
                  New Funny Line
                </button>
              </div>

              <div className="balloon-game">
                <h3>Mini Game: Pop The Balloons</h3>
                <p>Pop all balloons for a secret wish.</p>

                <div className="balloon-row">
                  {balloonsLeft.map((b) => (
                    <button
                      key={b}
                      type="button"
                      className="balloon-btn"
                      onClick={() => setBalloonsLeft((prev) => prev.filter((id) => id !== b))}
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
                  className="primary-btn spin-btn"
                  onClick={() => {
                    const gifts = [
                      'Gift: unlimited hugs for Swastika.',
                      'Gift: one giant chocolate cake slice.',
                      'Gift: dance floor queen badge.',
                      'Gift: extra lucky birthday wish.',
                    ]
                    const pick = gifts[Math.floor(Math.random() * gifts.length)]
                    setGiftMessage(pick)
                  }}
                  type="button"
                >
                  Spin Gift
                </button>
              </div>

              <div className="magic-game">
                <h3>Game: Find the Magic Gift Box</h3>
                <p>Choose one box to unlock a hidden surprise page.</p>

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

                {selectedBox !== null && !gameWon && <p className="try-line">Oops, wrong box. Try again!</p>}

                {gameWon && (
                  <div className="cta-row top-gap">
                    <p className="win-line">You won! Secret page unlocked.</p>
                    <button className="primary-btn" onClick={() => setStep('surprise')} type="button">
                      Open Secret Page
                    </button>
                  </div>
                )}

                <button
                  className="ghost-btn top-gap-btn"
                  onClick={() => {
                    setWinningBox(Math.floor(Math.random() * 3))
                    setSelectedBox(null)
                    setGameWon(false)
                  }}
                  type="button"
                >
                  Reset Boxes
                </button>
              </div>
            </section>
          )}

          {step === 'surprise' && (
            <section className="surprise-section">
              <h2>Secret Surprise For Swastika</h2>
              <p>You unlocked this hidden page because you are the star of this day.</p>

              <button className="primary-btn pulse-btn" onClick={() => setStep('gallery')} type="button">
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
                  <figure className={`photo-card card-${index + 1}`} key={index}>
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

          {step === 'nightSky' && (
            <section className="night-sky-section">
              <div className="night-sky-shell">
                <div className="night-sky-backdrop" aria-hidden="true">
                  <div className="night-glow night-glow-left" />
                  <div className="night-glow night-glow-right" />
                  <div className="night-moon" />
                  <div className="comet comet-one" />
                  <div className="comet comet-two" />
                  <div className="comet comet-three" />
                  <div className="comet comet-four" />
                  <div className="comet comet-big" />
                  <div className="comet comet-five" />
                  <div className="comet comet-six" />
                  <div className="comet comet-seven" />
                  <div className="comet comet-eight" />
                  <div className="comet comet-nine" />
                  <div className="comet comet-ten" />
                  <div className="comet comet-eleven" />
                  <div className="comet comet-twelve" />
                  <div className="comet comet-thirteen" />
                  <div className="comet comet-fourteen" />
                  <div className="comet comet-fifteen" />
                  <div className="comet comet-sixteen" />
                  <div className="comet comet-seventeen" />
                  <div className="comet comet-eighteen" />
                  <div className="comet comet-nineteen" />
                  <div className="comet comet-twenty" />
                  <div className="comet comet-bright" />
                  {backgroundStars.map((star) => (
                    <span
                      key={star.id}
                      className="background-star"
                      style={{
                        top: star.top,
                        left: star.left,
                        width: `${star.size}px`,
                        height: `${star.size}px`,
                        opacity: star.opacity,
                        animationDelay: star.delay,
                        animationDuration: star.duration,
                        background: `radial-gradient(circle, ${star.tint} 0%, rgba(255, 255, 255, 0) 72%)`,
                      }}
                    />
                  ))}
                </div>

                <div className="wish-stars-layer" aria-label="Interactive night sky">
                  {starMessages.map((star) => (
                    <button
                      key={star.id}
                      type="button"
                      className={`wish-star ${activeStarId === star.id ? 'active' : ''}`}
                      style={{ top: star.top, left: star.left }}
                      onClick={() => setActiveStarId(star.id)}
                      aria-label={`Open message from ${star.name}`}
                    >
                      <span className="wish-star-core" />
                    </button>
                  ))}
                </div>

                {activeStar && (
                  <div
                    className="star-message-card"
                    style={{
                      top: `calc(${activeStar.top} + 1.8rem)`,
                      left: `calc(${activeStar.left} + 1rem)`,
                    }}
                  >
                    <p className="star-message-name">{activeStar.name}</p>
                    <p className="star-message-text">{activeStar.message}</p>
                  </div>
                )}
              </div>
            </section>
          )}

          <section className={`flow-nav ${step === 'nightSky' ? 'flow-nav-night' : ''}`}>
            <div className="cta-row center">
              <button
                className="ghost-btn"
                onClick={() => setStep(flowSteps[Math.max(currentStepIndex - 1, 1)])}
                type="button"
                disabled={currentStepIndex <= 1}
              >
                Previous
              </button>

              <button
                className="primary-btn"
                onClick={() => {
                  const next = Math.min(currentStepIndex + 1, flowSteps.length - 1)
                  setStep(flowSteps[next])
                  if (flowSteps[next] !== 'funny') setBalloonsLeft([0, 1, 2, 3, 4, 5])
                }}
                type="button"
                disabled={currentStepIndex >= flowSteps.length - 1 || (step === 'funny' && !gameWon)}
              >
                {step === 'gallery' ? 'Open Night Sky' : 'Next Surprise'}
              </button>
            </div>
          </section>
        </>
      )}
    </main>
  )
}

export default App
