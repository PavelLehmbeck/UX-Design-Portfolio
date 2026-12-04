import {
  PersonalSection,
  ProjectsSection,
  HobbyProjectsSection,
  ExperienceSection,
  AwardsSection,
  EducationSection,
  HobbiesSection,
  ContactSection,
} from '../components/builder/sections'

// Every category the portfolio builder can print. Order here = order of the picker chips.
export const builderCategories = [
  { id: 'personal', label: 'About me', heading: 'About me', Component: PersonalSection },
  { id: 'projects', label: 'Professional projects', heading: 'Professional projects', Component: ProjectsSection },
  { id: 'hobby', label: 'Hobby projects', heading: 'Hobby projects', Component: HobbyProjectsSection },
  { id: 'experience', label: 'Experience', heading: 'Experience', Component: ExperienceSection },
  { id: 'awards', label: 'Awards', heading: 'Awards', Component: AwardsSection },
  { id: 'education', label: 'Education', heading: 'Education', Component: EducationSection },
  { id: 'hobbies', label: 'Hobbies', heading: 'Outside of design', Component: HobbiesSection },
  { id: 'contact', label: 'Contact', heading: 'Contact', Component: ContactSection },
]

export const categoryById = Object.fromEntries(builderCategories.map(c => [c.id, c]))

export const builderPresets = [
  { label: 'Recruiter', ids: ['personal', 'experience', 'projects', 'education', 'awards', 'contact'] },
  { label: 'Quick look', ids: ['personal', 'projects', 'contact'] },
  { label: 'Get to know me', ids: ['personal', 'hobbies', 'hobby', 'contact'] },
  { label: 'Everything', ids: builderCategories.map(c => c.id) },
]
