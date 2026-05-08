'use client'

import { useEffect, useRef } from 'react'

export default function Loader({ visible }: { visible: boolean }) {
  const barRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    if (visible && barRef.current) {
      barRef.current.style.animation = 'none'
      void barRef.current.offsetWidth
      barRef.current.style.animation = ''
    }
  }, [visible])

  return (
    <div id="loader" className={visible ? '' : 'hidden'}>
      <div className="loader-crest">PN</div>
      <div className="loader-text">Loading Portfolio</div>
      <div className="loader-bar">
        <div className="loader-bar-inner" ref={barRef} />
      </div>
    </div>
  )
}
