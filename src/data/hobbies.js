/*
 * Hobbies shown under "Outside of design" in the portfolio builder.
 *
 * `description` uses the same piece format as aboutMe in personal.js:
 *   - a string is plain text
 *   - { label, more } is a phrase that expands to show `more`
 *   - { link, href } is a link; leave href empty ('') for a placeholder
 */

import { links } from './links'

export const hobbies = [
  {
    name: 'Video Editing',
    description: [
      "Video editing is something I've enjoyed for a long time, but never fully pursued. I've edited videos for friends and family, and for ",
      {
        label: 'MDU Solar Team',
        more: [
          ', where I have made several videos: some ',
          { link: 'telling the story of the team', href: links.mdustVideo },
          ', others as sponsor material for companies like ',
          { link: 'Scan Global Logistics', href: links.scanGlobalVideo },
          ' and ',
          { link: 'Batterilagret', href: links.batterilagretVideo },
        ],
      },
      '.',
    ],
  },
  {
    name: 'Competitive Gaming',
    description: [
      "Yes, it's nerdy, but it has also taught me a lot of transferable skills, such as managing teams, facilitating, giving clear feedback and developing a growth mindset.",
    ],
  },
  {
    name: 'Cooking',
    description: [
      'For me, cooking is about taking the time to make something genuinely great, and then sharing it with the people around me.',
    ],
  },
  {
    name: 'Books',
    description: [
      "I love books about understanding people and how we operate. Right now I'm reading Atomic Habits, Sprint and Thinking, Fast and Slow.",
    ],
  },
  {
    name: 'Pitch Decks',
    description: [
      "Few things beat impressing people with a pitch deck that looks ten times better than PowerPoint. I've created pitch decks for teaching, for MDU Solar Team and for personal projects.",
    ],
  },
  {
    name: 'Longboarding',
    description: [
      "If you haven't tried riding one, you should. It's amazing! For anyone interested, I can recommend a Loaded with a drop-through mount.",
    ],
  },
  {
    name: 'Lofi Music',
    description: [
      'Take a listen to ',
      { link: 'Yoann Garel', href: links.yoannGarel },
      ', an amazing artist from France. His album Tell Me a Story is fantastic.',
    ],
  },
  {
    name: 'Bowling',
    description: [
      'Another fairly nerdy one. I play on a team, and the dream is to bowl a perfect game (300 points). And yes, I do have my own bowling balls. Quite a lot of them.',
    ],
  },
]
