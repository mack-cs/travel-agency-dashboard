import { InfoPillProps } from '@/types'
import React from 'react'

export default function InfoPill({text, image}: InfoPillProps) {
  return (
    <figure className="info-pill">
        <img src={image} alt={text} />
        <figcaption>{text}</figcaption>
    </figure>
  )
}
