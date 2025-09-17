"use client";
import dynamic from 'next/dynamic';

import { useState } from 'react'

const Webchat = dynamic(() => import('@botpress/webchat').then((m) => m.Webchat), { ssr: false });
const Fab = dynamic(() => import('@botpress/webchat').then((m) => m.Fab), { ssr: false });

export default function MyWebchat() {
    const [isWebchatOpen, setIsWebchatOpen] = useState(false)
    const toggleWebchat = () => {
      setIsWebchatOpen((prevState) => !prevState)
    }

    return (
      <div id="my-element">
        <Webchat
          clientId="821a4041-f39c-4287-8768-60466a4b36c8" // Your client ID here
          style={{
            width: '400px',
            height: '450px',
            display: isWebchatOpen ? 'flex' : 'none',
            position: 'fixed',
            top: 'calc(45% + 50px)', // 32px (half of 64px FAB) + 10px gap
            left: '50%',
            transform: 'translateX(-50%)',
            zIndex: 1000,
          }}
        />
        <Fab
          onClick={() => toggleWebchat()}
          style={{
            position: 'fixed',
            top: '45%',
            left: '50%',
            transform: 'translate(-50%, -50%)',
            width: '64px',
            height: '64px',
            zIndex: 1001,
          }}
        />
      </div>
    )
  }