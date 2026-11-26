'use client'

import { useState, useEffect, useRef, useCallback } from 'react'
import Image from 'next/image'
import confetti from 'canvas-confetti'
import type { GiftData } from '@/lib/giftData'
import { defaultLoveLetterParagraphs } from '@/lib/giftData'

interface Props {
  data: GiftData
}

export type ScreenType =
  | 'intro'
  | 'birthdayMessage'
  | 'bucketList'
  | 'loveLetter'

export default function GiftClient({ data }: Props) {
  const [isMounted, setIsMounted] = useState(false)
  const [screen, setScreen] = useState<ScreenType>('intro')
  const [introExiting, setIntroExiting] = useState(false)
  const audioRef = useRef<HTMLAudioElement | null>(null)

  useEffect(() => {
    setIsMounted(true)
  }, [])

  // Audio setup
  useEffect(() => {
    if (data.musicUrl) {
      const audio = new Audio(data.musicUrl)
      audio.loop = true
      audio.volume = 0.5
      audioRef.current = audio

    }
    return () => {
      if (audioRef.current) {
        audioRef.current.pause()
        audioRef.current.src = ''
      }
    }
  }, [data.musicUrl])

  const navigateTo = useCallback((newScreen: ScreenType) => {
    try {
      if (typeof window !== 'undefined' && window.history?.pushState) {
        window.history.pushState({ screen: newScreen }, '')
      }
    } catch {
      // Safe fallback for restricted webviews
    }
    setScreen(newScreen)
  }, [])

  // Reset scroll on screen transition
  useEffect(() => {
    if (typeof window !== 'undefined') {
      window.scrollTo(0, 0)
      const activeScreens = document.querySelectorAll('.screen')
      activeScreens.forEach((el) => {
        el.scrollTop = 0
      })
    }
  }, [screen])

  // History Popstate Handling
  useEffect(() => {
    if (!isMounted) return
    try {
      window.history.replaceState({ screen: 'intro' }, '')
    } catch {
      // ignore
    }
    const handlePopState = (event: PopStateEvent) => {
      if (event.state && event.state.screen) {
        setScreen(event.state.screen)
      } else {
        setScreen('intro')
      }
    }
    window.addEventListener('popstate', handlePopState)
    return () => window.removeEventListener('popstate', handlePopState)
  }, [isMounted])

  // Confetti trigger when reaching birthday message screen
  useEffect(() => {
    if (screen === 'birthdayMessage') {
      try {
        confetti({
          particleCount: 80,
          spread: 85,
          origin: { y: 0.55 },
          colors: ['#0e2044', '#1e3870', '#8b1538', '#dfc08f', '#ffffff'],
        })
        const timer = setTimeout(() => {
          confetti({
            particleCount: 60,
            angle: 60,
            spread: 60,
            origin: { x: 0 },
            colors: ['#dfc08f', '#0e2044', '#8b1538'],
          })
          confetti({
            particleCount: 60,
            angle: 120,
            spread: 60,
            origin: { x: 1 },
            colors: ['#0e2044', '#dfc08f', '#ffffff'],
          })
        }, 350)
        return () => clearTimeout(timer)
      } catch (e) {
        // Safe fallback
      }
    }
  }, [screen])

  const handleEnvelopeClick = useCallback(() => {
    if (screen !== 'intro' || introExiting) return
    if (audioRef.current) {
      void audioRef.current.play().catch((error: unknown) => {
        console.error('Unable to start gift music:', error)
      })
    }
    setIntroExiting(true)
    setTimeout(() => {
      navigateTo('birthdayMessage')
      setIntroExiting(false)
    }, 550)
  }, [screen, introExiting, navigateTo])

  if (!isMounted) {
    return null
  }

  return (
    <div className="gift-page">
      {/* Ambient background particles / glow */}
      <div className="ambient-glow glow-top-left" />
      <div className="ambient-glow glow-bottom-right" />

      {/* ── SCREEN 1: ANNIVERSARY ENVELOPE ── */}
      <section
        className={`screen intro-screen ${
          screen === 'intro' ? (introExiting ? 'exit' : 'visible') : 'hidden'
        }`}
        dir="rtl"
        onClick={handleEnvelopeClick}
        role="button"
        tabIndex={0}
        onKeyDown={(e) => {
          if (e.key === 'Enter' || e.key === ' ') {
            handleEnvelopeClick()
          }
        }}
      >
        <div className="intro-content">
          <p className="handwritten intro-heading">حمساء وناصر</p>
          <div className="envelope-wrapper">
            <Image
              src={data.envelopeImage}
              alt="Wax Sealed Envelope"
              width={290}
              height={205}
              className="envelope-image"
              priority
            />
          </div>
          <p className="handwritten intro-subtitle">لديكما رسالة بمناسبة ذكرى زواجكما</p>
          <button
            type="button"
            className="open-envelope-btn"
            onClick={(e) => {
              e.stopPropagation()
              handleEnvelopeClick()
            }}
          >
            اضغطا لفتح الظرف ✨
          </button>
        </div>
      </section>

      {/* ── SCREEN 2: ANNIVERSARY MESSAGE ── */}
      <section
        className={`screen birthday-message-screen ${
          screen === 'birthdayMessage' ? 'visible' : 'hidden'
        }`}
        dir="rtl"
      >
        <div className="screen-scroll-container">
          <div className="stationery-card birthday-wishes-card">
            <div className="birthday-hero-duo" aria-hidden="true">
              <div className="duo-balloon-wrap">
                <Image
                  src="/images/ballon.png"
                  alt=""
                  width={210}
                  height={270}
                  className="hero-balloon-img"
                  priority
                />
              </div>
              <div className="duo-cat-wrap">
                <Image
                  src="/images/cat.png"
                  alt=""
                  width={180}
                  height={280}
                  className="hero-cat-img"
                  priority
                />
              </div>
            </div>

            <div className="birthday-message-content">
              <h2 className="handwritten birthday-wishes-title">
                {data.birthdayWishesTitle}
              </h2>
              <p className="handwritten birthday-wishes-body">
                {data.birthdayWishesMessage}
              </p>
            </div>

            <div className="card-footer mt-4">
              <button
                type="button"
                className="navy-action-btn"
                onClick={(e) => {
                  e.preventDefault()
                  navigateTo('bucketList')
                }}
              >
                <span>حاجات نفسي تحصل</span>
                <span className="pulse-arrow">←</span>
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* ── SCREEN 3: THINGS WE WANNA DO TOGETHER ── */}
      <section
        className={`screen bucket-screen ${screen === 'bucketList' ? 'visible' : 'hidden'}`}
        dir="rtl"
      >
        <div className="screen-scroll-container">
          <div className="stationery-card bucket-list-card">
            <h2 className="handwritten bucket-title">حاجات نفسي تحصل</h2>

            <ul className="things-bullet-list">
              {data.thingsWeWannaDo &&
                data.thingsWeWannaDo.map((item, idx) => (
                  <li key={idx} className="things-bullet-item" dir="rtl">
                    <span className="bullet-dot">•</span>
                    <span className="bullet-text">{item}</span>
                  </li>
                ))}
            </ul>

            <div className="card-footer mt-6">
              <button
                type="button"
                className="navy-action-btn"
                onClick={(e) => {
                  e.preventDefault()
                  navigateTo('loveLetter')
                }}
              >
                <span>حاجات أحبها فيكم 💌</span>
                <span className="pulse-arrow">←</span>
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* ── SCREEN 4: THE LITTLE THINGS I LOVE ABOUT YOU ── */}
      <section
        className={`screen love-letter-screen ${
          screen === 'loveLetter' ? 'visible' : 'hidden'
        }`}
        dir="rtl"
      >
        <div className="screen-scroll-container">
          <div className="stationery-card love-letter-card">
            <h2 className="handwritten letter-header-title">
              {data.loveLetterTitle || 'The little things I love about you'}
            </h2>

            <div className="letter-body-paragraphs handwritten">
              {(data.loveLetterParagraphs || defaultLoveLetterParagraphs).map(
                (para, idx) => {
                  const isAccent =
                    para.startsWith('Happy 20th birthday') ||
                    para.startsWith('Always and forever') ||
                    para.startsWith('To my Ahmed') ||
                    para.startsWith('Forever your favorite')

                  return (
                    <p
                      key={idx}
                      className={`letter-para ${
                        isAccent ? 'letter-para-accent' : ''
                      }`}
                    >
                      {para}
                    </p>
                  )
                }
              )}
            </div>

            <div className="letter-decor-footer">
              <span className="letter-heart-divider">✦ ❦ ✦</span>
            </div>

          </div>
        </div>
      </section>
    </div>
  )
}