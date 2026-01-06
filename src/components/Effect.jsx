import { Autofocus, EffectComposer } from '@react-three/postprocessing'
import React from 'react'

const Effect = () => {
  return (
    <EffectComposer disableNormalPass multisampling={0}>
    <Autofocus
      smoothTime={0.1}
      debug={0.04}
      focusRange={0.002}
      bokehScale={8}
      target={focus}
    />
  </EffectComposer>
  )
}

export default Effect