import { useState } from 'react'
import DecryptedText from './DecryptedText'

// Wraps DecryptedText so the word can swap on hover. DecryptedText only
// re-scrambles the same text, so we bump `key` to remount it and replay the
// "view" reveal with the new word.
export default function ToggleDecrypt({
  className = 'text-white',
  encryptedClassName = 'text-white/40',
  parentClassName = 'text-white',
}) {
  const WORDS = ['AI Solution', 'Product']
  const [index, setIndex] = useState(0)
  const [animKey, setAnimKey] = useState(0) // bump to remount & replay reveal

  const handleEnter = () => {
    setIndex((i) => (i + 1) % WORDS.length)
    setAnimKey((k) => k + 1)
  }

  return (
    // pointer-events:auto so hover fires even though the hero content layer
    // is pointer-events:none.
    <span
      onMouseEnter={handleEnter}
      style={{ display: 'inline-block', cursor: 'pointer', pointerEvents: 'auto' }}
    >
      <DecryptedText
        key={animKey} // remount → re-triggers the "view" reveal
        text={WORDS[index]}
        animateOn="view" // runs on load and on each remount while in view
        sequential
        speed={60}
        revealDirection="start"
        className={className}
        encryptedClassName={encryptedClassName}
        parentClassName={parentClassName}
      />
    </span>
  )
}
