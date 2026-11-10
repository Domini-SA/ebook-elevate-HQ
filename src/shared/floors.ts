/*
 * Os 12 andares do ebook (09, "Lista dos 12 andares"): do térreo (sono) à cobertura (revisão do ano).
 * FICTÍCIO: lista, notas e passos aguardam confirmação do cliente (09, em aberto).
 */
export type Floor = {
  /** Rótulo do botão: G, 2…11, PH. */
  label: string;
  name: string;
  note: string;
  /** O passo de 15 minutos de hoje, como aparece no The Daily Pass. */
  today: string[];
};

export const FLOORS: Floor[] = [
  {
    label: 'G',
    name: 'Sleep',
    note: 'One bedtime, kept for a week',
    today: ['Pick a bedtime you can keep', 'Set one alarm to start winding down', 'Phone charges outside the bedroom'],
  },
  {
    label: '2',
    name: 'Mornings',
    note: 'The first 15 minutes, before the phone',
    today: ['Water before coffee', 'Write the one thing for today', 'Phone stays off until it is done'],
  },
  {
    label: '3',
    name: 'Energy',
    note: 'Food, water and a walk, in that order',
    today: ['Eat a real breakfast', 'Fill one bottle and finish it', 'Walk ten minutes after lunch'],
  },
  {
    label: '4',
    name: 'One Habit',
    note: 'Pick one habit and give it a door',
    today: ['Pick the habit', 'Give it a door: when and where', 'Do it once, two minutes'],
  },
  {
    label: '5',
    name: 'Calendar',
    note: 'Put the day on paper before it starts',
    today: ['List what is fixed today', 'Block the one thing first', 'Leave a free hour'],
  },
  {
    label: '6',
    name: 'Email',
    note: 'Two windows a day, the rest closed',
    today: ['Pick two times to open email', 'Close the tab between them', 'Reply or file, never re-read'],
  },
  {
    label: '7',
    name: 'Deep Work Suite',
    note: 'One block of 90 minutes, door shut',
    today: ['Pick the task before you sit', 'Notifications off for 90 minutes', 'Stop on time and note where'],
  },
  {
    label: '8',
    name: 'Meetings',
    note: 'Fewer, shorter, with a written ask',
    today: ['Cancel one meeting this week', 'Cut one from 60 to 30', 'Send the ask before you meet'],
  },
  {
    label: '9',
    name: 'Breaks',
    note: 'Stop before you are empty',
    today: ['Stand up every hour', 'Lunch away from the screen', 'One break with no input'],
  },
  {
    label: '10',
    name: 'Weekly Review',
    note: 'Friday, 15 minutes, three questions',
    today: ['What worked this week', 'What got in the way', 'Which floor next week'],
  },
  {
    label: '11',
    name: 'Quarter Plan',
    note: 'Three things for the next 12 weeks',
    today: ['Write three outcomes', 'Cross one out', 'Put the first step in the planner'],
  },
  {
    label: 'PH',
    name: 'Year Review',
    note: 'What to keep, what to drop',
    today: ['List what you kept doing', 'List what you dropped', 'Pick the floor to start next year'],
  },
];

export const floorId = (label: string) => `floor-${label.toLowerCase()}`;
export const floorIndex = (label: string) => FLOORS.findIndex((f) => f.label === label);

/**
 * Andares do painel que são seções da home (07, Nav): G Lobby, 2 Directory, 4 Sample page, 7 Who it's for, 10 Fare,
 * PH FAQ. Os outros botões levam à linha do andar no diretório.
 */
export const SECTION_FLOORS: Record<string, { id: string; name: string }> = {
  G: { id: 'lobby', name: 'Lobby' },
  '2': { id: 'directory', name: 'Directory' },
  '4': { id: 'sample', name: 'Sample page' },
  '7': { id: 'who', name: 'Who it’s for' },
  '10': { id: 'fare', name: 'Fare' },
  PH: { id: 'faq', name: 'FAQ' },
};

/** Âncora de um botão do painel: a seção, se o andar for uma; senão a linha do diretório. */
export const floorTarget = (label: string) => SECTION_FLOORS[label]?.id ?? floorId(label);

/** Ângulo da seta do indicador (07): G à esquerda (−80°), PH à direita (+80°). */
export const needleAngle = (label: string) => {
  const i = Math.max(0, floorIndex(label));
  return -80 + (i * 160) / (FLOORS.length - 1);
};
