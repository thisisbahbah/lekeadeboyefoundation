export type Photo = { src: string; thumb: string; alt: string; group: string }

const conf = (group: string, name: string, alt: string): Photo => ({
  src: `/assets/conference-2026/${name}.webp`,
  thumb: `/assets/conference-2026/${name}-sm.webp`,
  alt,
  group,
})
const field = (name: string, alt: string): Photo => ({ src: `/assets/${name}.webp`, thumb: `/assets/${name}.webp`, alt, group: 'Outreach' })

/** Kingsmen and Kingsladies Conference, 9 to 11 July 2026, in event order. */
export const conferencePhotos: Photo[] = [
  conf('Day one', 'opening-session', 'Delegates fill the hall for a session on the first day'),
  conf('Day one', 'panel-day-one', 'Four panellists in conversation on stage'),
  conf('Day one', 'praise', 'A delegate lifts her hand during worship'),
  conf('Day one', 'delegate-question', 'A delegate takes the microphone from the floor'),
  conf('Day one', 'hall', 'Delegates seated at round tables across the hall'),
  conf('Day one', 'worship', 'Three delegates singing together in worship'),
  conf('Day one', 'hands-raised', 'A delegate with both arms raised in worship'),
  conf('Day one', 'delegate-smile', 'A smiling delegate wearing a conference lanyard'),
  conf('Day one', 'speakers-day-one', 'First day speakers and hosts together on stage'),
  conf('Day two', 'panel-day-two', 'Five panellists on stage beneath the conference title'),
  conf('Day two', 'host', 'A host in red speaks into a microphone'),
  conf('Day two', 'table-discussion', 'Delegates taking notes around a table'),
  conf('Day two', 'session-day-two', 'A speaker at the podium beside a laid dining table'),
  conf('Day two', 'note-taking', 'Two delegates smile while writing notes'),
  conf('Day two', 'panel-audience', 'The panel seen from the audience'),
  conf('Day two', 'delegates-table', 'A full table of delegates listening to a session'),
  conf('Day three', 'delegates-group', 'All the delegates together in conference jackets'),
  conf('Day three', 'speaker-day-three', 'A speaker in white lace at the podium'),
  conf('Day three', 'born-to-reign', 'Two delegates in front of a wall reading Born to Reign'),
  conf('Day three', 'delegates-listening', 'Delegates in maroon conference jackets listening closely'),
  conf('Day three', 'speaker-podium', 'A speaker addresses the conference on the final day'),
  conf('Day three', 'delegates-jackets', 'Three delegates in maroon jackets at their table'),
  conf('Day three', 'address-day-three', 'A speaker in a navy suit gives an address'),
  conf('Day three', 'delegates-portrait', 'Two delegates at the green Kings Men Conference wall'),
  conf('Dinner', 'dinner-table-group', 'Delegates in evening wear gathered around a table'),
  conf('Dinner', 'dinner-stage', 'A team in evening wear presents on stage'),
  conf('Dinner', 'dinner-guests', 'Two guests smiling at the dinner'),
  conf('Dinner', 'dinner-dancing', 'Guests dancing between the tables'),
  conf('Dinner', 'dinner-hall', 'The dinner hall with guests seated at every table'),
  conf('Dinner', 'team-presentation', 'A team lined up for its presentation'),
  conf('Dinner', 'dinner-celebration', 'A table celebrating together'),
  conf('Dinner', 'dinner-moments', 'Guests filming the evening on their phones'),
]

export const outreachPhotos: Photo[] = [
  field('lightup-04', 'The crowd at Jesus in the Park'),
  field('sogunle-02', 'Pupils using computers at the renovated Sogunle school'),
  field('maternity-01', 'The plaque is unveiled at the renovated maternity centre'),
  field('lightup-02', 'Two men laughing together, one holding a saxophone, at Jesus in the Park'),
  field('maternity-04', 'The renovated RCCG Maternity Centre in Ebutemetta'),
  field('sogunle-01', 'Guests at the ribbon cutting for the Sogunle school'),
  field('lightup-01', 'Guests and organisers at Jesus in the Park'),
  field('maternity-03', 'Guests on the balcony of the RCCG Maternity Centre'),
]
