import { useLayoutEffect, useState, type ReactNode } from 'react'

const SCREEN_W = 390
const SCREEN_H = 844
const BEZEL = 12
const FRAME_W = SCREEN_W + BEZEL * 2
const FRAME_H = SCREEN_H + BEZEL * 2

/** Marco de teléfono (~390×844) que se escala para caber en la altura de la ventana. */
export function PhoneFrame({ children }: { children: ReactNode }) {
  const [scale, setScale] = useState(1)

  useLayoutEffect(() => {
    const update = () => setScale(Math.min(1, (window.innerHeight - 32) / FRAME_H))
    update()
    window.addEventListener('resize', update)
    return () => window.removeEventListener('resize', update)
  }, [])

  return (
    <div style={{ width: FRAME_W * scale, height: FRAME_H * scale }} className="relative shrink-0">
      <div
        className="absolute top-0 left-0 origin-top-left rounded-[58px] bg-[#0d1513] shadow-[0_30px_80px_-20px_rgba(6,40,32,0.45),0_0_0_1px_rgba(255,255,255,0.06)_inset]"
        style={{ width: FRAME_W, height: FRAME_H, padding: BEZEL, transform: `scale(${scale})` }}
      >
        <div className="relative h-full w-full overflow-hidden rounded-[46px] bg-canvas" data-testid="phone-screen">
          {children}
        </div>
      </div>
    </div>
  )
}
