import { links } from './links'

// Used by the "Beyond my portfolio" section, the CV and the portfolio builder.
// An optional `description` makes the item expandable in the portfolio builder.
// DRAFT descriptions: written from facts elsewhere on the site, so add your own details.
export const beyondCategories = [
  {
    title: 'Diplomas',
    items: [
      {
        name: 'BSc in Interaction Design',
        meta: 'Mälardalens University · 2026',
        // Paragraphs can also be lists of pieces (text and { link, href }).
        description: [
          [
            'Three years of research, prototyping and systems thinking at Mälardalen University. My thesis became the Cookie Thesis, a look at how we could give people real control over their personal data instead of yet another cookie pop-up. ',
            { link: 'Read it on DiVA', href: links.thesis },
            '.',
          ],
        ],
      },
      {
        name: 'Associates degree in UX Design',
        meta: 'Hyper Island · 2021',
        description:
          'Where my UX journey started. Hyper Island’s hands-on, team-based way of learning got me into user research, wireframing and prototyping, and was followed by a six-month design internship at Brick Technologies.',
      },
      {
        name: 'AXprogrammet',
        meta: 'Idélab · 2025',
        description:
          "AXprogrammet is Idélab's six-month accelerator at Mälardalen University, where participants turn a business idea into a real company through one-to-one business coaching and expert sessions on sales, marketing, law and economics. During my time, I developed a service called LeafSense. Feel free to ask me more about it!",
      },
    ],
  },
  {
    title: 'Awards',
    items: [
      {
        name: 'Interaction Design Student of the Year',
        meta: 'Mälardalens University · 2026',
        description:
          'Awarded in my final year of the Interaction Design programme at Mälardalen University.',
      },
      {
        name: 'Best Pitch of the Year',
        meta: 'Idélab · 2024',
        description:
          'Awarded by Idélab, Mälardalen University’s innovation office, for the strongest pitch of the year. Pitching is one of my favourite things, and a good-looking deck never hurts.',
      },
      {
        name: 'Best Idea of the Year (Nominee)',
        meta: 'Idélab · 2024',
        description:
          'Nominated by Idélab for Best Idea of the Year, the same year I won Best Pitch.',
      },
    ],
  },
  {
    title: 'Side projects',
    items: [
      {
        name: 'Workshop Facilitator',
        meta: 'Mälardalens University',
        // A description can be a list of paragraphs.
        description: [
          "Facilitating workshops is something I've steadily improved at during my studies. I chose facilitation as my area of specialisation, and held multiple workshops during projects such as creating a website for Seniorpunkten.",
          'Every year I also facilitate a workshop about Figma for first-year university students as part of their curriculum. It has been very well received, by both the students and the other teachers.',
        ],
      },
      {
        name: 'Designflows Design Competition',
        meta: '2025 · Contestant',
        description:
          'Four days of designing against some of the biggest design hotshots around. I didn’t win, but I’m proud of the process and the result. The full case study is under Professional projects.',
      },
    ],
  },
]
