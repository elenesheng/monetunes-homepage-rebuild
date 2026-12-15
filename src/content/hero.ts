import ascap from '@/assets/societies/ascap.png'
import gema from '@/assets/societies/gema.png'
import jasrac from '@/assets/societies/jasrac.png'
import prs from '@/assets/societies/prs.png'
import sacem from '@/assets/societies/sacem.png'
import aacimh from '@/assets/marquee/aacimh.webp'
import abramus from '@/assets/marquee/abramus.webp'
import acam from '@/assets/marquee/acam.webp'
import acdam from '@/assets/marquee/acdam.webp'
import acum from '@/assets/marquee/acum.webp'
import addaf from '@/assets/marquee/addaf.webp'
import aeiGuatemala from '@/assets/marquee/aei-guatemala.webp'
import agadu from '@/assets/marquee/agadu.webp'
import akkaLaa from '@/assets/marquee/akka-laa.webp'
import akm from '@/assets/marquee/akm.webp'
import albautor from '@/assets/marquee/albautor.webp'
import amar from '@/assets/marquee/amar.webp'
import { bookDemoLink, type LinkEntry } from './navigation'

export type PulseVariant = 40 | 42 | 45 | 55 | 58 | 60

export interface SocietyNodeEntry {
  name: string
  x: number
  y: number
  railStart: [number, number]
  railEnd: [number, number]
  mark: { kind: 'image'; src: string; size: number } | { kind: 'text'; text: string }
  pulse: PulseVariant
}

export interface LogoEntry {
  name: string
  src: string
  width: number
  height: number
}

export interface HeroContent {
  heading: { before: string; highlight: string; after: string }
  subtitle: string
  search: {
    label: string
    placeholder: string
    submit: string
    minLength: number
    tooShort: string
    searching: string
  }
  demo: { prompt: string; link: LinkEntry }
  motion: { pause: string; play: string }
  network: { label: string; societies: SocietyNodeEntry[] }
  strip: { eyebrow: string; logos: LogoEntry[] }
}

const left = 410
const right = 842

export const hero: HeroContent = {
  heading: { before: 'Find royalties you’re ', highlight: 'owed', after: '.' },
  subtitle:
    'Monetunes scans 200+ collection societies to find black box royalties that belong to you. Keep 100% ownership.',
  search: {
    label: 'Artist name or Spotify link',
    placeholder: 'Artist name or Spotify link',
    submit: 'Find my royalties',
    minLength: 2,
    tooShort: 'Type at least 2 characters: an artist name or a Spotify link.',
    searching: 'Searching for “{query}”…',
  },
  demo: { prompt: 'Label, publisher or manager?', link: bookDemoLink },
  motion: { pause: 'Pause animations', play: 'Play animations' },
  network: {
    label:
      'Monetunes collecting royalties from PRS for Music, GEMA, SACEM, ASCAP, JASRAC, and 200+ collection societies worldwide',
    societies: [
      {
        name: 'PRS for Music',
        x: left,
        y: 200,
        railStart: [550, 276.5],
        railEnd: [459.1, 226.8],
        mark: { kind: 'image', src: prs, size: 38 },
        pulse: 55,
      },
      {
        name: 'GEMA',
        x: left,
        y: 318,
        railStart: [550, 318],
        railEnd: [466, 318],
        mark: { kind: 'image', src: gema, size: 37 },
        pulse: 42,
      },
      {
        name: 'SACEM',
        x: left,
        y: 436,
        railStart: [550, 359.5],
        railEnd: [459.1, 409.2],
        mark: { kind: 'image', src: sacem, size: 50 },
        pulse: 60,
      },
      {
        name: 'ASCAP',
        x: right,
        y: 200,
        railStart: [702, 276.5],
        railEnd: [792.9, 226.8],
        mark: { kind: 'image', src: ascap, size: 56 },
        pulse: 45,
      },
      {
        name: 'JASRAC',
        x: right,
        y: 318,
        railStart: [702, 318],
        railEnd: [786, 318],
        mark: { kind: 'image', src: jasrac, size: 56 },
        pulse: 58,
      },
      {
        name: '200+ societies',
        x: right,
        y: 436,
        railStart: [702, 359.5],
        railEnd: [792.9, 409.2],
        mark: { kind: 'text', text: '200+' },
        pulse: 40,
      },
    ],
  },
  strip: {
    eyebrow: 'We reconcile across 200+ societies',
    logos: [
      { name: 'AACIMH', src: aacimh, width: 160, height: 160 },
      { name: 'ABRAMUS', src: abramus, width: 160, height: 160 },
      { name: 'ACAM', src: acam, width: 160, height: 160 },
      { name: 'ACDAM', src: acdam, width: 160, height: 160 },
      { name: 'ACUM', src: acum, width: 160, height: 160 },
      { name: 'ADDAF', src: addaf, width: 160, height: 160 },
      { name: 'AEI-GUATEMALA', src: aeiGuatemala, width: 160, height: 160 },
      { name: 'AGADU', src: agadu, width: 160, height: 160 },
      { name: 'AKKA-LAA', src: akkaLaa, width: 155, height: 111 },
      { name: 'AKM', src: akm, width: 155, height: 151 },
      { name: 'ALBAUTOR', src: albautor, width: 160, height: 160 },
      { name: 'AMAR', src: amar, width: 160, height: 160 },
    ],
  },
}
