import { motion } from 'motion/react'
import Dither from './Dither'
import DecryptedText from './DecryptedText'
import ToggleDecrypt from './ToggleDecrypt'

export default function Hero() {
  return (
    <section
      id="home"
      className="relative min-h-screen w-full overflow-hidden bg-white"
    >
      {/* Dither Background - full-bleed, interactive.
          filter: invert(1) flips the canvas pixels so the dark-on-near-black
          dither becomes light-on-near-white — same wave motion, light theme. */}
      <div
        style={{
          position: 'absolute',
          inset: 0,
          width: '100%',
          height: '100%',
          zIndex: 0,
          filter: 'invert(1)',
        }}
      >
        <Dither
          waveColor={[0.5294117647058824, 0.5254901960784314, 0.5490196078431373]}
          disableAnimation={false}
          enableMouseInteraction={true}
          mouseRadius={0.2}
          colorNum={11}
          pixelSize={1}
          waveAmplitude={0.25}
          waveFrequency={3.0}
          waveSpeed={0.02}
        />
      </div>

      {/* Content layer - pointer-events:none so mouse passes through to Dither canvas */}
      <div className="pointer-events-none relative z-10 flex min-h-screen flex-col justify-center">
        {/* Line 1: Lan Wy - LEFT aligned (DecryptedText, decrypts in on load) */}
        <div className="flex w-full justify-start border-b border-black/20">
          <h1 className="font-display font-light text-[clamp(3.5rem,12vw,14rem)] leading-[0.85] tracking-[-0.01em] px-6 md:px-12 lg:px-20 py-2">
            <DecryptedText
              text="Lan Wy"
              animateOn="view"
              speed={60}
              sequential={true}
              revealDirection="start"
              className="text-black"
              encryptedClassName="text-black/40"
              parentClassName="text-black"
            />
          </h1>
        </div>

        {/* Line 2: Bui - RIGHT aligned (DecryptedText, decrypts in on load) */}
        <div className="flex w-full justify-end border-b border-black/20">
          <h1 className="font-display font-light text-[clamp(3.5rem,12vw,14rem)] leading-[0.85] tracking-[-0.01em] px-6 md:px-12 lg:px-20 py-2">
            <DecryptedText
              text="Bui"
              animateOn="view"
              speed={60}
              sequential={true}
              revealDirection="start"
              className="text-black"
              encryptedClassName="text-black/40"
              parentClassName="text-black"
            />
          </h1>
        </div>

        {/* Line 3: AI Solution - LEFT aligned (hover-toggle, unchanged) */}
        <div className="flex w-full justify-start border-b border-black/20">
          <div className="font-display font-light text-[clamp(3.5rem,12vw,14rem)] leading-[0.85] tracking-[-0.01em] px-6 md:px-12 lg:px-20 py-2">
            <ToggleDecrypt
              className="text-black"
              encryptedClassName="text-black/40"
              parentClassName="text-black"
            />
          </div>
        </div>

        {/* Line 4: Engineer - RIGHT aligned (simple fade-in, no decrypt) */}
        <div className="flex w-full justify-end">
          <div className="font-display font-light text-[clamp(3.5rem,12vw,14rem)] leading-[0.85] tracking-[-0.01em] text-black px-6 md:px-12 lg:px-20 py-2">
            <motion.span
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.8, ease: 'easeOut' }}
            >
              Engineer
            </motion.span>
          </div>
        </div>
      </div>
    </section>
  )
}
