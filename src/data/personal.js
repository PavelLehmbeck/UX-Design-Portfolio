import profileImg from '../assets/profileimg.jpg'

export const personal = {
  name: 'Pavel Lehmbeck',
  title: 'Experience Designer / UX Designer / Creative',
  location: 'Sweden · Open everywhere',
  email: 'lehmbeck.pavel@icloud.com',
  phone: '+46 72 508 88 18',
  phoneHref: 'tel:+46725088818',
  shortBio: 'Most people call me a UX Designer.',
  photo: profileImg,
}

/*
 * The expandable "About me" story used by the portfolio builder.
 *
 * Each paragraph is a list of pieces:
 *   - a string is plain text
 *   - { label, more } is a clickable phrase; clicking it inserts `more` right after it.
 *     `more` is itself a list of pieces, so expansions can nest as deep as you like.
 *
 * DRAFT: written from facts already on the site. Rewrite freely in your own voice.
 */
export const aboutStory = [
  [
    "To keep it short, I'm a creative problem-solver with a user-centric focus. I'm ",
    {
      label: 'based in Sweden',
      more: [', but open to work from anywhere, whether that means relocating, going remote or something in between.'],
    },
    '.',
  ],
  [
    'I hold a ',
    {
      label: 'BSc in Interaction Design',
      more: [
        ' from Mälardalen University (2026). My thesis became the ',
        {
          label: 'Cookie Thesis',
          more: [
            ', a deep dive into the consent pop-ups everyone clicks away, and how we could give people real control over their personal data instead. The full case study is under Professional projects',
          ],
        },
        ', and in my final year I was named ',
        {
          label: 'Interaction Design Student of the Year',
          more: [' at Mälardalen University'],
        },
      ],
    },
    ', and before that I studied ',
    {
      label: 'UX design at Hyper Island',
      more: [', where I took an associate’s degree in 2021'],
    },
    '.',
  ],
  [
    "I've worked as a ",
    {
      label: 'freelance UX designer',
      more: [' at Teamworx Nordic AB (2022–2023), across research, wireframing and prototyping'],
    },
    ', interned at ',
    {
      label: 'Brick Technologies and Savant Media',
      more: [
        '. At BRICK I designed the app’s onboarding, the subscription page and station designs for their powerbank rentals; at Savant Media I supported client and product work for ten weeks',
      ],
    },
    ', and spent years as a ',
    {
      label: 'shift manager at Max Burgers',
      more: [', leading shifts and coordinating teams in a fast-paced service environment'],
    },
    '.',
  ],
  [
    'These days I also ',
    {
      label: 'lead design for MDU Solar Team',
      more: [
        ', a student team building a racing car powered by solar energy. I’m responsible for the website and branding together with Adrian Borges',
      ],
    },
    ', ',
    {
      label: 'facilitate workshops',
      more: [' at Mälardalen University'],
    },
    ' and ',
    {
      label: 'pitch ideas',
      more: [
        '. At Idélab I won ',
        { label: 'Best Pitch of the Year', more: [' (2024)'] },
        ', was nominated for Best Idea of the Year, and in 2025 went through ',
        {
          label: 'AXprogrammet',
          more: [
            ', Idélab’s six-month accelerator at Mälardalen University, where participants turn a business idea into a real company through one-to-one business coaching and expert sessions on sales, marketing, law and economics. During my time, I developed a service called LeafSense (feel free to ask me more about it)',
          ],
        },
      ],
    },
    '.',
  ],
]
