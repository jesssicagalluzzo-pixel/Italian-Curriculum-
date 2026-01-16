export const curriculumData = {
  italiano: {
    id: 'italiano',
    name: 'Italian Language',
    nameItalian: 'Italiano',
    icon: '📚',
    color: '#FF6B6B',
    weeklyHours: '8-10',
    areas: [
      {
        id: 'ascolto-parlato',
        name: 'Listening and Speaking',
        nameItalian: 'Ascolto e Parlato',
        objectives: [
          'Listen to and understand simple spoken messages',
          'Understand and follow simple instructions',
          'Participate in conversations by taking turns',
          'Share personal experiences in an understandable way',
          'Answer questions about stories they\'ve heard',
          'Speak clearly using simple complete sentences'
        ],
        activities: [
          'Daily conversations about their day',
          'Listening to short stories and answering questions',
          'Following 2-3 step instructions',
          'Describing pictures or events',
          'Playing listening games'
        ]
      },
      {
        id: 'lettura',
        name: 'Reading',
        nameItalian: 'Lettura',
        objectives: [
          'Recognize and read letters (both uppercase and lowercase)',
          'Read simple words aloud',
          'Read short sentences written in BLOCK CAPITALS',
          'Understand the meaning of simple texts with pictures',
          'Match words to images'
        ],
        progression: [
          { term: 'First Term', goal: 'Individual letters and syllables' },
          { term: 'Second Term', goal: 'Simple words (2-3 syllables)' },
          { term: 'End of Year', goal: 'Short sentences and very simple stories' }
        ],
        activities: [
          'Daily reading practice (5-10 minutes)',
          'Picture books with simple text',
          'Reading games and flashcards',
          'Matching words to pictures'
        ]
      },
      {
        id: 'scrittura',
        name: 'Writing',
        nameItalian: 'Scrittura',
        objectives: [
          'Copy words in BLOCK CAPITALS (stampatello maiuscolo)',
          'Write under dictation: simple words and short sentences',
          'Write simple words independently',
          'Begin learning cursive (corsivo) - usually second half of year',
          'Write about personal experiences with help'
        ],
        progression: [
          { step: 1, goal: 'Copying in block capitals' },
          { step: 2, goal: 'Writing from dictation' },
          { step: 3, goal: 'Independent writing of simple sentences' }
        ],
        activities: [
          'Daily handwriting practice',
          'Copying favorite words',
          'Writing simple sentences about drawings',
          'Letter formation exercises'
        ]
      },
      {
        id: 'grammatica',
        name: 'Grammar Basics',
        nameItalian: 'Riflessione Linguistica',
        objectives: [
          'Distinguish between vowels (a, e, i, o, u) and consonants',
          'Match sounds to letters (phoneme-grapheme correspondence)',
          'Recognize basic spelling patterns',
          'Understand word order in simple sentences'
        ],
        spellingRules: [
          'Double consonants (mamma, palla)',
          'Hard/soft C and G sounds',
          'Basic punctuation (capital letters, periods)'
        ]
      }
    ]
  },
  matematica: {
    id: 'matematica',
    name: 'Mathematics',
    nameItalian: 'Matematica',
    icon: '🔢',
    color: '#4ECDC4',
    weeklyHours: '6-7',
    areas: [
      {
        id: 'numeri',
        name: 'Numbers',
        nameItalian: 'Numeri',
        objectives: [
          'Count from 0 to 20 (forward and backward)',
          'Read and write numbers 0-20',
          'Understand quantity and number symbols',
          'Compare quantities (more, less, equal)',
          'Understand place value (units and tens)',
          'Basic concept of addition and subtraction'
        ],
        skills: [
          'Count objects accurately',
          'Order numbers from smallest to largest',
          'Recognize number patterns',
          'Understand "before" and "after" with numbers'
        ],
        activities: [
          'Counting everyday objects',
          'Number games and songs',
          'Using fingers and manipulatives',
          'Simple word problems with objects'
        ]
      },
      {
        id: 'calcolo',
        name: 'Calculations',
        nameItalian: 'Calcolo',
        objectives: [
          'Addition within 10, then within 20',
          'Subtraction within 10, then within 20',
          'Understand the meaning of + and - symbols',
          'Simple mental math',
          'Use fingers, number lines, or objects to calculate'
        ],
        progression: [
          { step: 1, method: 'Adding/subtracting using objects' },
          { step: 2, method: 'Using number lines or fingers' },
          { step: 3, method: 'Simple mental calculations' }
        ]
      },
      {
        id: 'geometria',
        name: 'Geometry',
        nameItalian: 'Spazio e Figure',
        objectives: [
          'Positional words: above/below, in front/behind, left/right, inside/outside',
          'Follow and describe simple paths',
          'Recognize basic shapes: circle, square, triangle, rectangle',
          'Sort objects by shape and size'
        ],
        activities: [
          'Movement games with directions',
          'Shape hunts around the house',
          'Drawing and coloring shapes',
          'Building with blocks'
        ]
      },
      {
        id: 'misure',
        name: 'Measurement',
        nameItalian: 'Misure',
        objectives: [
          'Compare sizes: longer/shorter, heavier/lighter, more/less',
          'Measure using non-standard units (hands, steps, blocks)',
          'Basic understanding of time (morning, afternoon, evening)',
          'Recognize coins and simple money concepts'
        ]
      },
      {
        id: 'dati',
        name: 'Data and Patterns',
        nameItalian: 'Dati e Previsioni',
        objectives: [
          'Sort and classify objects by characteristics',
          'Create simple graphs using pictures',
          'Recognize and continue simple patterns',
          'Collect and organize simple data'
        ]
      }
    ]
  },
  scienze: {
    id: 'scienze',
    name: 'Science',
    nameItalian: 'Scienze',
    icon: '🔬',
    color: '#95E1D3',
    weeklyHours: '2',
    objectives: [
      'Observe natural phenomena using the five senses',
      'Recognize living vs. non-living things',
      'Understand basic life cycles (plants, animals)',
      'Observe weather and seasons',
      'Ask questions about nature'
    ],
    topics: [
      'The five senses',
      'Plants and their parts',
      'Animals and their characteristics',
      'Water, air, soil',
      'Day and night, seasons'
    ]
  },
  storia: {
    id: 'storia',
    name: 'History',
    nameItalian: 'Storia',
    icon: '📜',
    color: '#F38181',
    weeklyHours: '2-3',
    objectives: [
      'Understand time concepts: before/after, first/then/finally',
      'Sequence events in order',
      'Understand the daily routine',
      'Personal timeline (baby to now)',
      'Days of the week, months of the year'
    ]
  },
  geografia: {
    id: 'geografia',
    name: 'Geography',
    nameItalian: 'Geografia',
    icon: '🗺️',
    color: '#AA96DA',
    weeklyHours: '2-3',
    objectives: [
      'Know their address and hometown',
      'Understand familiar spaces (home, school, neighborhood)',
      'Read simple maps and floor plans',
      'Understand positional concepts'
    ]
  },
  inglese: {
    id: 'inglese',
    name: 'English',
    nameItalian: 'Lingua Inglese',
    icon: '🇬🇧',
    color: '#FCBAD3',
    weeklyHours: '1-2',
    objectives: [
      'Greetings: hello, goodbye, good morning',
      'Introduce themselves: "My name is…"',
      'Numbers 1-10',
      'Colors',
      'Common objects and animals',
      'Simple classroom instructions',
      'Songs and rhymes'
    ]
  },
  arte: {
    id: 'arte',
    name: 'Art',
    nameItalian: 'Arte e Immagine',
    icon: '🎨',
    color: '#FFFAAA',
    weeklyHours: '1-2',
    objectives: [
      'Use different materials: crayons, watercolors, clay',
      'Express themselves through drawing',
      'Recognize and use colors',
      'Create simple crafts'
    ]
  },
  musica: {
    id: 'musica',
    name: 'Music',
    nameItalian: 'Musica',
    icon: '🎵',
    color: '#A8D8EA',
    weeklyHours: '1-2',
    objectives: [
      'Recognize sounds and silence',
      'Follow simple rhythms',
      'Sing simple songs',
      'Use basic percussion instruments'
    ]
  },
  educazioneFisica: {
    id: 'educazioneFisica',
    name: 'Physical Education',
    nameItalian: 'Educazione Fisica/Motoria',
    icon: '⚽',
    color: '#FFD93D',
    weeklyHours: '2',
    objectives: [
      'Body awareness and control',
      'Basic movements: running, jumping, throwing, catching',
      'Balance and coordination',
      'Follow rules in games',
      'Work cooperatively with others'
    ]
  },
  educazioneCivica: {
    id: 'educazioneCivica',
    name: 'Civic Education',
    nameItalian: 'Educazione Civica',
    icon: '🏛️',
    color: '#6BCB77',
    weeklyHours: 'integrated',
    objectives: [
      'Respect for others and rules',
      'Basic rights and responsibilities',
      'Care for the environment',
      'Digital citizenship basics',
      'Understanding the Italian flag and national symbols'
    ]
  }
};

export const endOfYearExpectations = [
  'Read simple texts in block capitals',
  'Write simple sentences independently',
  'Count, read, and write numbers to 20',
  'Add and subtract within 20',
  'Follow multi-step instructions',
  'Share experiences in complete sentences',
  'Recognize basic shapes and patterns',
  'Understand time sequences',
  'Know basic English greetings and numbers',
  'Participate respectfully in group activities'
];

export const homeschoolTips = [
  'Keep sessions short: 15-30 minutes for 6-year-olds',
  'Make it hands-on: Use real objects, toys, and games',
  'Be patient: Learning to read and write takes time',
  'Daily practice: Little and often is better than long sessions',
  'Celebrate progress: Every small step counts',
  'Mix subjects: Don\'t just focus on reading and math',
  'Use Italian children\'s books and songs',
  'Connect to real life: Count stairs, read signs, etc.'
];
