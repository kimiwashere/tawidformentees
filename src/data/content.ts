import type { AvatarTone, CoverTone, IconName } from '../components'

export type Person = { id: string; name: string; first: string; initials: string; tone: AvatarTone }

export const people = {
  kimmy: { id: 'kimmy', name: 'Kimmy C.', first: 'Kimmy', initials: 'KC', tone: 'mango' },
  ana: { id: 'ana', name: 'Ana D.', first: 'Ana', initials: 'AD', tone: 'sea' },
  jun: { id: 'jun', name: 'Jun M.', first: 'Jun', initials: 'JM', tone: 'neutral' },
} satisfies Record<string, Person>

export const crowd = [people.kimmy, people.ana, people.jun]

export type Mentor = {
  person: Person
  role: string
  verified: boolean
  canTalkAbout: string
  facts: { icon: IconName; text: string }[]
}

export const mentors: Mentor[] = [
  {
    person: people.kimmy,
    role: 'Product Manager · Tokyo',
    verified: true,
    canTalkAbout: 'Student → employee visa switch',
    facts: [
      { icon: 'book', text: 'Student in Kanto · 4 years' },
      { icon: 'pin', text: 'Employee in Kanto · under 1 year' },
      { icon: 'calendar', text: 'Arrived April 2022' },
    ],
  },
  {
    person: { ...people.ana, tone: 'sea' },
    role: 'Hotel front desk · Yokohama',
    verified: true,
    canTalkAbout: 'Senmon life, part-time work rules',
    facts: [
      { icon: 'book', text: 'Student in Kanto · 2 years' },
      { icon: 'pin', text: 'Employee in Kanto · 3 years' },
      { icon: 'calendar', text: 'Arrived October 2019' },
    ],
  },
]

export type Article = { id: string; title: string; topic: string; author: Person; minutes: number; cover: CoverTone }

export const articles: Article[] = [
  { id: 'before-ofw', title: 'What to know before you become an OFW', topic: 'Visa', author: people.kimmy, minutes: 10, cover: 'sea' },
  { id: 'student-to-work', title: 'Student to work visa: the full timeline', topic: 'Visa', author: people.kimmy, minutes: 8, cover: 'mango' },
  { id: 'residence-card', title: 'Renewing your residence card, step by step', topic: 'Visa', author: people.kimmy, minutes: 6, cover: 'sea-soft' },
  { id: 'changing-jobs', title: 'Changing jobs on a work visa: what to report', topic: 'Visa', author: people.kimmy, minutes: 7, cover: 'ink' },
]

export type EventItem = {
  id: string
  title: string
  organizer: string
  weekday: string
  day: number
  when: string
  category: 'Faith' | 'Career'
  cover: CoverTone
  attendees: Person[]
  going: string
}

export const events: EventItem[] = [
  {
    id: 'sunday-hang',
    title: 'Weekly Sunday Hang',
    organizer: 'Kanto Church',
    weekday: 'SUN',
    day: 13,
    when: 'Sun · 9:00 AM · Shinagawa',
    category: 'Faith',
    cover: 'mango',
    attendees: [people.kimmy, people.ana, people.jun],
    going: 'Kimmy and 5 others are going',
  },
  {
    id: 'senmon-meetup',
    title: 'Job hunting meetup for senmon grads',
    organizer: 'Pinoy Students Tokyo',
    weekday: 'SAT',
    day: 19,
    when: 'Sat · 2:00 PM · Shinjuku',
    category: 'Career',
    cover: 'sea-soft',
    attendees: [people.jun, people.ana, people.kimmy],
    going: 'Ana and 12 others are going',
  },
]

export type Community = {
  id: string
  name: string
  initials: string
  tone: AvatarTone
  category: 'General' | 'Hobby' | 'Religion'
  place: string
  blurb: string
  members: string
  lastEvent: string
}

export const communities: Community[] = [
  {
    id: 'kanto-church',
    name: 'Kanto Church',
    initials: 'KC',
    tone: 'sea',
    category: 'Religion',
    place: 'Shinagawa',
    blurb: 'A Catholic church in Kanto with English and Japanese masses every Sunday. Non-residents welcome.',
    members: 'Kimmy and 5 others',
    lastEvent: 'Event 1 week ago',
  },
  {
    id: 'pinoy-students',
    name: 'Pinoy Students Tokyo',
    initials: 'PS',
    tone: 'mango',
    category: 'General',
    place: 'Shinjuku',
    blurb: 'Senmon and university students helping each other with school, baito and visas.',
    members: 'Ana and 48 others',
    lastEvent: 'Event 3 days ago',
  },
  {
    id: 'ballers-kawasaki',
    name: 'Ballers sa Kawasaki',
    initials: 'BK',
    tone: 'neutral',
    category: 'Hobby',
    place: 'Kawasaki',
    blurb: 'Pickup basketball every Saturday night. All levels, bring indoor shoes.',
    members: 'Jun and 21 others',
    lastEvent: 'Event 2 weeks ago',
  },
]

export type ChatMessage =
  | { kind: 'text'; from: 'mentor' | 'me'; text: string; time: string; read?: boolean }
  | { kind: 'call-invite'; minutes: number }

export const initialChat: ChatMessage[] = [
  { kind: 'text', from: 'mentor', text: 'Hi! Thanks for choosing me as your mentor. What topic do you think I can help with?', time: '11:52' },
  { kind: 'text', from: 'me', text: 'Hi Kimmy! I wanted to ask how you found your job after graduating.', time: '11:58', read: true },
  { kind: 'text', from: 'me', text: 'And how did you prepare for shūkatsu (就活)?', time: '11:58', read: true },
  {
    kind: 'text',
    from: 'mentor',
    text: 'Thanks for asking! I get that one a lot. I have general tips, but a call would let me give you advice for your situation.',
    time: '12:03',
  },
  { kind: 'call-invite', minutes: 30 },
]

/** Days in December 2026 when Kimmy has open slots, with their times (Japan time). */
export const openSlots: Record<number, string[]> = {
  13: ['10:00', '15:00'],
  14: ['19:00', '20:30'],
  19: ['10:00', '13:30', '16:00', '19:00'],
  20: ['11:00', '14:00'],
  21: ['19:30'],
  27: ['10:00', '13:00', '16:30'],
}
