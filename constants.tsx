import { CourseData, LanguageConfig, Lesson, Motivation, LanguageId, TravelTip } from './types';

// Language Configurations
export const LANGUAGES: LanguageConfig[] = [
  {
    id: 'japanese',
    name: 'Japanese',
    flag: '🇯🇵',
    color: 'bg-rose-500',
    accentColor: 'text-rose-600',
    greeting: 'Konnichiwa',
    countryName: 'Japan',
    bgGradient: 'from-rose-50 to-white',
  },
  {
    id: 'korean',
    name: 'Korean',
    flag: '🇰🇷',
    color: 'bg-blue-600',
    accentColor: 'text-blue-600',
    greeting: 'Annyeonghaseyo',
    countryName: 'South Korea',
    bgGradient: 'from-blue-50 to-white',
  },
  {
    id: 'chinese',
    name: 'Chinese',
    flag: '🇨🇳',
    color: 'bg-red-600',
    accentColor: 'text-red-600',
    greeting: 'Nǐ hǎo',
    countryName: 'China',
    bgGradient: 'from-red-50 to-white',
  },
  {
    id: 'german',
    name: 'German',
    flag: '🇩🇪',
    color: 'bg-amber-500',
    accentColor: 'text-amber-600',
    greeting: 'Hallo',
    countryName: 'Germany',
    bgGradient: 'from-amber-50 to-white',
  },
];

// --- Helper for Content Generation ---

// 1. Travel & Culture Track (Survival, Food, Directions)
const getTravelLessons = (langId: LanguageId): Lesson[] => {
  switch (langId) {
    case 'japanese':
      return [
        {
          id: 'jap-travel-1',
          title: 'Arrival in Tokyo',
          description: 'Essential survival phrases for the airport and train.',
          xpReward: 50,
          vocab: [
            { id: 'v1', word: 'すみません', translation: 'Excuse me', pronunciation: 'Sumimasen' },
            { id: 'v2', word: '駅', translation: 'Station', pronunciation: 'Eki' },
            { id: 'v3', word: 'どこ', translation: 'Where?', pronunciation: 'Doko' },
            { id: 'v4', word: 'タクシー', translation: 'Taxi', pronunciation: 'Takushii' },
          ],
          questions: [
            { id: 'q1', type: 'multiple-choice', prompt: 'How do you ask "Where?"', options: ['Sumimasen', 'Doko', 'Eki'], correctAnswer: 'Doko' },
            { id: 'q2', type: 'matching', prompt: 'Match terms', pairs: [{ id: 'p1', term: 'Station', match: '駅' }, { id: 'p2', term: 'Excuse me', match: 'すみません' }] }
          ]
        },
        {
          id: 'jap-travel-2',
          title: 'Ordering Sushi',
          description: 'Order food like a local at a restaurant.',
          xpReward: 60,
          vocab: [
            { id: 'v1', word: 'これ', translation: 'This', pronunciation: 'Kore' },
            { id: 'v2', word: 'ください', translation: 'Please (give me)', pronunciation: 'Kudasai' },
            { id: 'v3', word: '水', translation: 'Water', pronunciation: 'Mizu' },
            { id: 'v4', word: 'おいしい', translation: 'Delicious', pronunciation: 'Oishii' },
          ],
          questions: [
            { id: 'q1', type: 'fill-blank', prompt: 'Translate "Water" (Romanized)', correctAnswer: 'Mizu' },
            { id: 'q2', type: 'multiple-choice', prompt: 'How do you say "Please give me this"?', options: ['Kore kudasai', 'Mizu oishii', 'Eki doko'], correctAnswer: 'Kore kudasai' }
          ]
        }
      ];
    case 'korean':
      return [
        {
          id: 'kor-travel-1',
          title: 'Street Food',
          description: 'Buying snacks at Myeongdong market.',
          xpReward: 50,
          vocab: [
            { id: 'v1', word: '얼마예요', translation: 'How much is it?', pronunciation: 'Eolmayeyo' },
            { id: 'v2', word: '주세요', translation: 'Please give me', pronunciation: 'Juseyo' },
            { id: 'v3', word: '김밥', translation: 'Kimbap', pronunciation: 'Gimbap' },
          ],
          questions: [
            { id: 'q1', type: 'multiple-choice', prompt: 'How do you ask the price?', options: ['Juseyo', 'Eolmayeyo', 'Gimbap'], correctAnswer: 'Eolmayeyo' }
          ]
        },
        {
          id: 'kor-travel-2',
          title: 'Finding the Way',
          description: 'Navigating the subway and streets.',
          xpReward: 60,
          vocab: [
            { id: 'v1', word: '화장실', translation: 'Restroom', pronunciation: 'Hwajangsil' },
            { id: 'v2', word: '어디', translation: 'Where', pronunciation: 'Eodi' },
            { id: 'v3', word: '여기', translation: 'Here', pronunciation: 'Yeogi' },
          ],
          questions: [
            { id: 'q1', type: 'matching', prompt: 'Match the locations', pairs: [{ id: 'p1', term: 'Restroom', match: '화장실' }, { id: 'p2', term: 'Where', match: '어디' }] }
          ]
        }
      ];
    case 'chinese':
      return [
        {
          id: 'chi-travel-1',
          title: 'The Airport',
          description: 'Getting through customs and finding transport.',
          xpReward: 50,
          vocab: [
            { id: 'v1', word: '护照', translation: 'Passport', pronunciation: 'Hùzhào' },
            { id: 'v2', word: '行李', translation: 'Luggage', pronunciation: 'Xínglǐ' },
            { id: 'v3', word: '出租车', translation: 'Taxi', pronunciation: 'Chūzū chē' },
          ],
          questions: [
            { id: 'q1', type: 'matching', prompt: 'Match meanings', pairs: [{ id: 'p1', term: 'Passport', match: '护照' }, { id: 'p2', term: 'Taxi', match: '出租车' }] }
          ]
        },
        {
          id: 'chi-travel-2',
          title: 'Hotel Check-in',
          description: 'Getting your room key.',
          xpReward: 60,
          vocab: [
            { id: 'v1', word: '房间', translation: 'Room', pronunciation: 'Fángjiān' },
            { id: 'v2', word: '钥匙', translation: 'Key', pronunciation: 'Yàoshi' },
            { id: 'v3', word: '多少钱', translation: 'How much money?', pronunciation: 'Duōshǎo qián' },
          ],
          questions: [
            { id: 'q1', type: 'multiple-choice', prompt: 'Translate "Room"', options: ['Fángjiān', 'Yàoshi', 'Hùzhào'], correctAnswer: 'Fángjiān' }
          ]
        }
      ];
    case 'german':
      return [
        {
          id: 'ger-travel-1',
          title: 'Train Travel',
          description: 'Navigating the Deutsche Bahn.',
          xpReward: 50,
          vocab: [
            { id: 'v1', word: 'Bahnhof', translation: 'Train Station', pronunciation: 'Bahn-hof' },
            { id: 'v2', word: 'Fahrkarte', translation: 'Ticket', pronunciation: 'Fahr-kar-te' },
            { id: 'v3', word: 'Gleis', translation: 'Platform/Track', pronunciation: 'Glais' },
          ],
          questions: [
            { id: 'q1', type: 'fill-blank', prompt: 'German for "Ticket"', correctAnswer: 'Fahrkarte' }
          ]
        },
        {
          id: 'ger-travel-2',
          title: 'At the Bakery',
          description: 'Ordering pretzels and bread.',
          xpReward: 60,
          vocab: [
            { id: 'v1', word: 'Brötchen', translation: 'Bread roll', pronunciation: 'Bruh-chen' },
            { id: 'v2', word: 'Ich möchte', translation: 'I would like', pronunciation: 'Ish mursch-te' },
            { id: 'v3', word: 'Lecker', translation: 'Delicious', pronunciation: 'Le-cker' },
          ],
          questions: [
             { id: 'q1', type: 'matching', prompt: 'Match items', pairs: [{ id: 'p1', term: 'Delicious', match: 'Lecker' }, { id: 'p2', term: 'I would like', match: 'Ich möchte' }] }
          ]
        }
      ];
    default: return [];
  }
};

// 2. Career & School Track (Formal, Numbers, Office)
const getCareerLessons = (langId: LanguageId): Lesson[] => {
  switch (langId) {
    case 'japanese':
      return [
        {
          id: 'jap-work-1',
          title: 'Self Introduction',
          description: 'Polite greetings for business contexts.',
          xpReward: 50,
          vocab: [
            { id: 'v1', word: 'はじめまして', translation: 'Nice to meet you (first time)', pronunciation: 'Hajimemashite' },
            { id: 'v2', word: '私は...です', translation: 'I am...', pronunciation: 'Watashi wa ... desu' },
            { id: 'v3', word: 'よろしくお願いします', translation: 'Please treat me well', pronunciation: 'Yoroshiku onegaishimasu' },
          ],
          questions: [
            { id: 'q1', type: 'multiple-choice', prompt: 'Which is the formal opening greeting?', options: ['Hajimemashite', 'Arigato', 'Sayonara'], correctAnswer: 'Hajimemashite' }
          ]
        },
        {
          id: 'jap-work-2',
          title: 'Office Basics',
          description: 'Common items found in the workplace.',
          xpReward: 60,
          vocab: [
            { id: 'v1', word: '会社', translation: 'Company', pronunciation: 'Kaisha' },
            { id: 'v2', word: '電話', translation: 'Telephone', pronunciation: 'Denwa' },
            { id: 'v3', word: '会議', translation: 'Meeting', pronunciation: 'Kaigi' },
          ],
          questions: [
            { id: 'q1', type: 'matching', prompt: 'Match Work Terms', pairs: [{ id: 'p1', term: 'Company', match: '会社' }, { id: 'p2', term: 'Meeting', match: '会議' }] }
          ]
        }
      ];
    case 'korean':
      return [
        {
          id: 'kor-work-1',
          title: 'Formal Respect',
          description: 'Using honorifics correctly.',
          xpReward: 50,
          vocab: [
            { id: 'v1', word: '반갑습니다', translation: 'Nice to meet you (Formal)', pronunciation: 'Bangapseumnida' },
            { id: 'v2', word: '선생님', translation: 'Teacher/Sir', pronunciation: 'Seonsaengnim' },
            { id: 'v3', word: '학생', translation: 'Student', pronunciation: 'Haksaeng' },
          ],
          questions: [
            { id: 'q1', type: 'multiple-choice', prompt: 'Formal "Nice to meet you"', options: ['Bangapseumnida', 'Annyeong', 'Gimbap'], correctAnswer: 'Bangapseumnida' }
          ]
        },
        {
          id: 'kor-work-2',
          title: 'Numbers 1-10',
          description: 'Sino-Korean numbers for dates and money.',
          xpReward: 60,
          vocab: [
            { id: 'v1', word: '일', translation: 'One', pronunciation: 'Il' },
            { id: 'v2', word: '이', translation: 'Two', pronunciation: 'I' },
            { id: 'v3', word: '삼', translation: 'Three', pronunciation: 'Sam' },
            { id: 'v4', word: '사', translation: 'Four', pronunciation: 'Sa' },
          ],
          questions: [
             { id: 'q1', type: 'matching', prompt: 'Match Numbers', pairs: [{ id: 'p1', term: 'One', match: '일' }, { id: 'p2', term: 'Three', match: '삼' }] }
          ]
        }
      ];
    case 'chinese':
      return [
        {
          id: 'chi-work-1',
          title: 'Business Greetings',
          description: 'Exchanging names politely.',
          xpReward: 50,
          vocab: [
            { id: 'v1', word: '您好', translation: 'Hello (Respectful)', pronunciation: 'Nín hǎo' },
            { id: 'v2', word: '请问', translation: 'May I ask...', pronunciation: 'Qǐngwèn' },
            { id: 'v3', word: '名字', translation: 'Name', pronunciation: 'Míngzì' },
          ],
          questions: [
             { id: 'q1', type: 'multiple-choice', prompt: 'Respectful "Hello"', options: ['Nín hǎo', 'Nǐ hǎo', 'Xièxiè'], correctAnswer: 'Nín hǎo' }
          ]
        },
        {
          id: 'chi-work-2',
          title: 'Jobs',
          description: 'Talking about professions.',
          xpReward: 60,
          vocab: [
            { id: 'v1', word: '老师', translation: 'Teacher', pronunciation: 'Lǎoshī' },
            { id: 'v2', word: '医生', translation: 'Doctor', pronunciation: 'Yīshēng' },
            { id: 'v3', word: '学生', translation: 'Student', pronunciation: 'Xuésheng' },
          ],
          questions: [
             { id: 'q1', type: 'matching', prompt: 'Match Jobs', pairs: [{ id: 'p1', term: 'Teacher', match: '老师' }, { id: 'p2', term: 'Doctor', match: '医生' }] }
          ]
        }
      ];
    case 'german':
      return [
        {
          id: 'ger-work-1',
          title: 'Formal Address',
          description: 'Using "Sie" vs "Du".',
          xpReward: 50,
          vocab: [
            { id: 'v1', word: 'Guten Morgen', translation: 'Good Morning', pronunciation: 'Goo-ten Mor-gen' },
            { id: 'v2', word: 'Herr', translation: 'Mr.', pronunciation: 'Herr' },
            { id: 'v3', word: 'Frau', translation: 'Ms./Mrs.', pronunciation: 'Frow' },
            { id: 'v4', word: 'Sie', translation: 'You (Formal)', pronunciation: 'Zee' },
          ],
          questions: [
            { id: 'q1', type: 'fill-blank', prompt: 'Formal word for "You"', correctAnswer: 'Sie' }
          ]
        },
        {
          id: 'ger-work-2',
          title: 'Professions',
          description: 'What do you do for work?',
          xpReward: 60,
          vocab: [
            { id: 'v1', word: 'Arbeit', translation: 'Work', pronunciation: 'Ar-bite' },
            { id: 'v2', word: 'Lehrer', translation: 'Teacher (Male)', pronunciation: 'Leh-rer' },
            { id: 'v3', word: 'Ingenieur', translation: 'Engineer', pronunciation: 'In-gen-yoor' },
          ],
          questions: [
             { id: 'q1', type: 'matching', prompt: 'Match words', pairs: [{ id: 'p1', term: 'Work', match: 'Arbeit' }, { id: 'p2', term: 'Engineer', match: 'Ingenieur' }] }
          ]
        }
      ];
    default: return [];
  }
};

// 3. Family, Brain, Casual Track (Family, Colors, Hobbies)
const getCasualLessons = (langId: LanguageId): Lesson[] => {
  switch (langId) {
    case 'japanese':
      return [
        {
          id: 'jap-cas-1',
          title: 'My Family',
          description: 'Talking about family members.',
          xpReward: 50,
          vocab: [
            { id: 'v1', word: '母', translation: 'Mother (my)', pronunciation: 'Haha' },
            { id: 'v2', word: '父', translation: 'Father (my)', pronunciation: 'Chichi' },
            { id: 'v3', word: '私', translation: 'I / Me', pronunciation: 'Watashi' },
            { id: 'v4', word: '猫', translation: 'Cat', pronunciation: 'Neko' },
          ],
          questions: [
             { id: 'q1', type: 'matching', prompt: 'Match Family', pairs: [{ id: 'p1', term: 'Mother', match: '母' }, { id: 'p2', term: 'Cat', match: '猫' }] }
          ]
        },
        {
          id: 'jap-cas-2',
          title: 'Colors',
          description: 'Describing things you see.',
          xpReward: 60,
          vocab: [
            { id: 'v1', word: '赤', translation: 'Red', pronunciation: 'Aka' },
            { id: 'v2', word: '青', translation: 'Blue', pronunciation: 'Ao' },
            { id: 'v3', word: '白', translation: 'White', pronunciation: 'Shiro' },
          ],
          questions: [
             { id: 'q1', type: 'fill-blank', prompt: 'Japanese for "Red"', correctAnswer: 'Aka' }
          ]
        }
      ];
    case 'korean':
      return [
        {
          id: 'kor-cas-1',
          title: 'Casual Chat',
          description: 'Speaking with friends (Banmal).',
          xpReward: 50,
          vocab: [
            { id: 'v1', word: '안녕', translation: 'Hi / Bye', pronunciation: 'Annyeong' },
            { id: 'v2', word: '고마워', translation: 'Thanks', pronunciation: 'Gomawo' },
            { id: 'v3', word: '친구', translation: 'Friend', pronunciation: 'Chingu' },
          ],
          questions: [
             { id: 'q1', type: 'multiple-choice', prompt: 'Casual "Thanks"', options: ['Gomawo', 'Kamsahamnida', 'Annyeong'], correctAnswer: 'Gomawo' }
          ]
        },
        {
          id: 'kor-cas-2',
          title: 'Hobbies',
          description: 'What do you like to do?',
          xpReward: 60,
          vocab: [
            { id: 'v1', word: '음악', translation: 'Music', pronunciation: 'Eumak' },
            { id: 'v2', word: '운동', translation: 'Exercise', pronunciation: 'Undong' },
            { id: 'v3', word: '영화', translation: 'Movie', pronunciation: 'Yeonghwa' },
          ],
          questions: [
             { id: 'q1', type: 'matching', prompt: 'Match Hobbies', pairs: [{ id: 'p1', term: 'Music', match: '음악' }, { id: 'p2', term: 'Movie', match: '영화' }] }
          ]
        }
      ];
    case 'chinese':
      return [
        {
          id: 'chi-cas-1',
          title: 'Family Members',
          description: 'Who is in your family?',
          xpReward: 50,
          vocab: [
            { id: 'v1', word: '妈妈', translation: 'Mom', pronunciation: 'Māma' },
            { id: 'v2', word: '爸爸', translation: 'Dad', pronunciation: 'Bàba' },
            { id: 'v3', word: '哥哥', translation: 'Older Brother', pronunciation: 'Gēge' },
          ],
          questions: [
             { id: 'q1', type: 'matching', prompt: 'Match Family', pairs: [{ id: 'p1', term: 'Mom', match: '妈妈' }, { id: 'p2', term: 'Dad', match: '爸爸' }] }
          ]
        },
        {
          id: 'chi-cas-2',
          title: 'Likes & Dislikes',
          description: 'Expressing preferences.',
          xpReward: 60,
          vocab: [
            { id: 'v1', word: '喜欢', translation: 'To like', pronunciation: 'Xǐhuān' },
            { id: 'v2', word: '茶', translation: 'Tea', pronunciation: 'Chá' },
            { id: 'v3', word: '猫', translation: 'Cat', pronunciation: 'Māo' },
          ],
          questions: [
             { id: 'q1', type: 'fill-blank', prompt: 'Pinyin for "To like"', correctAnswer: 'Xihuan' }
          ]
        }
      ];
    case 'german':
      return [
        {
          id: 'ger-cas-1',
          title: 'Family & Pets',
          description: 'Talking about home.',
          xpReward: 50,
          vocab: [
            { id: 'v1', word: 'Mutter', translation: 'Mother', pronunciation: 'Moot-ter' },
            { id: 'v2', word: 'Vater', translation: 'Father', pronunciation: 'Fah-ter' },
            { id: 'v3', word: 'Hund', translation: 'Dog', pronunciation: 'Hoond' },
          ],
          questions: [
             { id: 'q1', type: 'matching', prompt: 'Match words', pairs: [{ id: 'p1', term: 'Dog', match: 'Hund' }, { id: 'p2', term: 'Father', match: 'Vater' }] }
          ]
        },
        {
          id: 'ger-cas-2',
          title: 'Colors',
          description: 'Describing the world.',
          xpReward: 60,
          vocab: [
            { id: 'v1', word: 'Rot', translation: 'Red', pronunciation: 'Roht' },
            { id: 'v2', word: 'Blau', translation: 'Blue', pronunciation: 'Blau' },
            { id: 'v3', word: 'Grün', translation: 'Green', pronunciation: 'Groon' },
            { id: 'v4', word: 'Gelb', translation: 'Yellow', pronunciation: 'Gelb' },
          ],
          questions: [
             { id: 'q1', type: 'multiple-choice', prompt: 'German for "Green"?', options: ['Grün', 'Gelb', 'Rot'], correctAnswer: 'Grün' }
          ]
        }
      ];
    default: return [];
  }
};

// Main Helper Function to route content
export const GET_LESSON_CONTENT = (langId: LanguageId, motivation?: Motivation): Lesson[] => {
  // 1. School or Career -> Professional Track
  if (motivation === 'school' || motivation === 'career') {
    return getCareerLessons(langId);
  }
  
  // 2. Brain, Family, or generic -> Casual Track
  if (motivation === 'brain' || motivation === 'family' || motivation === 'culture') {
    return getCasualLessons(langId);
  }

  // 3. Travel or Default -> Travel Track
  return getTravelLessons(langId);
};

// Tips Database (Static per language)
export const TRAVEL_TIPS: Record<LanguageId, TravelTip[]> = {
  japanese: [
    { id: 't1', title: 'Bowing Etiquette', icon: 'users', content: 'A slight bow is the standard greeting. Handshakes are becoming common but a bow is always polite.' },
    { id: 't2', title: 'On the Train', icon: 'train', content: 'Trains in Japan are extremely quiet. Avoid talking on your phone or speaking loudly.' },
    { id: 't3', title: 'No Tipping', icon: 'utensils', content: 'Tipping is not practiced in Japan and can even be considered rude. Good service is standard.' },
  ],
  korean: [
    { id: 't1', title: 'Respecting Elders', icon: 'users', content: 'Always use two hands when giving or receiving something from someone older than you.' },
    { id: 't2', title: 'Subway Etiquette', icon: 'train', content: 'Don\'t sit in the priority seats (usually at the ends of the car) unless you need them.' },
    { id: 't3', title: 'Dining Out', icon: 'utensils', content: 'Side dishes (banchan) are free and refillable in most restaurants.' },
  ],
  chinese: [
    { id: 't1', title: 'Table Manners', icon: 'utensils', content: 'Leaving a little food on your plate shows the host gave you enough to eat.' },
    { id: 't2', title: 'Payment Apps', icon: 'info', content: 'Cash is rarely used. WeChat Pay and Alipay are the standard everywhere.' },
  ],
  german: [
    { id: 't1', title: 'Sundays are Quiet', icon: 'info', content: 'Most shops and supermarkets are closed on Sundays. Plan ahead!' },
    { id: 't2', title: 'Punctuality', icon: 'users', content: 'Being on time is considered a sign of respect. 5 minutes early is on time.' },
    { id: 't3', title: 'Sparkling Water', icon: 'utensils', content: 'If you ask for water in a restaurant, you will usually get sparkling. Ask for "Stilles Wasser" for still.' },
  ]
};

// Legacy Wrapper for Types (to keep older code not crashing if it references strictly)
export const COURSE_CONTENT: Record<string, CourseData> = {
  japanese: { languageId: 'japanese', lessons: getTravelLessons('japanese'), tips: TRAVEL_TIPS.japanese },
  korean: { languageId: 'korean', lessons: getTravelLessons('korean'), tips: TRAVEL_TIPS.korean },
  chinese: { languageId: 'chinese', lessons: getTravelLessons('chinese'), tips: TRAVEL_TIPS.chinese },
  german: { languageId: 'german', lessons: getTravelLessons('german'), tips: TRAVEL_TIPS.german },
};