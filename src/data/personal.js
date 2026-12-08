import profileImg from '../assets/profileimg.jpg'
import { links } from './links'

export const personal = {
  name: 'Pavel Lehmbeck',
  title: 'Digital Product Designer',
  location: 'Sweden · Open everywhere',
  email: 'lehmbeck.pavel@icloud.com',
  phone: '+46 72 508 88 18',
  phoneHref: 'tel:+46725088818',
  linkedin: links.linkedin,
  photo: profileImg,
}

/*
 * The "About me" text in the portfolio builder.
 *
 * Each paragraph is a list of pieces:
 *   - a string is plain text
 *   - { label, more } is an underlined phrase; clicking it inserts `more` right after it.
 *     `more` is itself a list of pieces, so expansions can nest as deep as you like.
 *   - { link, href } is a link
 */
export const aboutMe = [
  [
    'Most people refer to me as a UX Designer. I have two degrees in ',
    {
      label: 'UX Design',
      more: [' (an associate degree from Hyper Island, 2021, where my UX journey started)'],
    },
    ' / ',
    {
      label: 'Interaction Design',
      more: [
        ' (a BSc from Mälardalen University, 2026, where my thesis became the ',
        {
          label: 'Cookie Thesis',
          more: [
            ', a look at how to give people real control over their personal data instead of yet another cookie pop-up. You can ',
            { link: 'read the full thesis on DiVA', href: links.thesis },
          ],
        },
        ' and I was named Interaction Design Student of the Year)',
      ],
    },
    ", but mostly, I'm a problem solver. I thrive most in the early stages of the design process, where ideas turn into tangible solutions, like in ",
    {
      label: 'startups',
      more: [
        ' (designing the subscription flow and venue interface for BRICK’s powerbank rental app, used by over a million people in 25 countries, freelancing as a UX designer at Teamworx Nordic, and building my own service, LeafSense, during Idélab’s ',
        {
          label: 'AXprogrammet',
          more: [
            ', a six-month accelerator at Mälardalen University where participants turn a business idea into a real company through one-to-one business coaching and expert sessions on sales, marketing, law and economics',
          ],
        },
        ')',
      ],
    },
    ' and ',
    {
      label: 'fast-paced environments',
      more: [
        ' (leading design for MDU Solar Team from 2025 to 2026, a student team building a solar-powered racing car, and pitching ideas at Idélab, where I won Best Pitch of the Year in 2024)',
      ],
    },
    '.',
  ],
  [
    'I also love facilitating ',
    {
      label: 'workshops',
      more: [
        '. Every year I hold a workshop about Figma for first-year university students as part of their curriculum, and facilitating workshops was my specialisation area in my final year of studies',
      ],
    },
    '. Long term, I’d love to build a design studio of my own.',
  ],
]
