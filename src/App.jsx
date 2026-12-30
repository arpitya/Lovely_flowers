import { useCallback, useEffect, useState } from 'react'
import { Canvas } from '@react-three/fiber'
import languages from './utils/languageData.json'
import { loadFonts } from './utils/fonts'
import { buildAtlas } from './utils/textAtlas'
import { buildFlower } from './utils/petalCoordinates'
import Experience from './components/Experience'

// No titles, captions, counts or controls on screen: the sentences are the only text.
// (Press R to replay the growth.)
export default function App() {
  const [data, setData] = useState(null)
  const [playId, setPlayId] = useState(0)
  const [showMessage, setShowMessage] = useState(false)

  const handleFlowerComplete = useCallback(() => {
    setShowMessage(true)
  }, [])

  useEffect(() => {
    loadFonts().then((stacks) => {
      const atlas = buildAtlas(languages, stacks)
      const small = Math.min(window.innerWidth, window.innerHeight) < 700
      const t0 = performance.now()
      const flower = buildFlower(atlas.entries, { density: small ? 0.6 : 1 })
      console.info(`[flower] ${flower.count} sentences · ${flower.languages} languages · ${(performance.now() - t0) | 0} ms`)
      setData({ atlas, flower })
    })

    const onKey = (e) => {
      if (e.key === 'r' || e.key === 'R') {
        setShowMessage(false)
        setPlayId((n) => n + 1)
      }
    }
    window.addEventListener('keydown', onKey)

    return () => window.removeEventListener('keydown', onKey)
  }, [])

  return (
    <>
      <Canvas
        dpr={[1, 2]}
        gl={{ antialias: false, powerPreference: 'high-performance' }}
        camera={{ fov: 38, near: 0.05, far: 250, position: [3, 2, 4] }}
      >
        {data && (
          <Experience
            key={playId}
            atlas={data.atlas}
            flower={data.flower}
            playId={playId}
            onComplete={handleFlowerComplete}
          />
        )}
      </Canvas>

      {showMessage && (
        <div className="birthday-message" role="status" aria-live="polite">
          <p className="lovely-message">
            Poulomi, may your birthday bloom with laughter, love, and beautiful surprises.
            <br />
            May every day ahead carry the warmth of this moment and the courage to chase every dream.
          </p>

          <p className="poetic-line">
            Like a rose opening to dawn, may your joy unfold endlessly.
          </p>

          <h1 className="birthday-heading">
            Happy Birthday Poulomi <span aria-label="red heart">❤️</span>
          </h1>
        </div>
      )}
    </>
  )
}