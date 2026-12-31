export interface PhotoItem {
  id: string;
  src: string;
  alt: string;
  caption: string;
  note?: string;
  category: '2026' | 'Trips' | 'Dates' | 'Playful';
  size?: 'tall' | 'wide' | 'square';
}

export interface GratitudeItem {
  id: string;
  tag: string;
  title: string;
  message: string;
  photoSrc?: string;
  photoAlt?: string;
  photoPosition?: string;
}

export interface LittleNote {
  id: string;
  tone: 'tender' | 'playful';
  label: string;
  message: string;
}

export const siteContent = {
  people: {
    romanticName: 'Papuuu',
    gentleName: 'Pattu',
    playfulName: 'Motta Manda',
    signature: 'motta thalachii ♡',
    signatureShort: 'motta thalachii',
  },

  audio: {
    // Place your own licensed/personal MP3 at: public/audio/ambient.mp3
    // If no file is placed there, the toggle gently synthesizes a soft ambient pad on click.
    src: './audio/ambient.mp3',
    label: 'Ambient Music',
  },

  opening: {
    preline: 'Before the year ends, there is something I need you to know.',
    title: 'To my favorite person',
    subtitle: 'For Papuuu — as 2026 turns into 2027',
    ctaLabel: 'Begin our little journey',
    skipLabel: 'Skip intro',
  },

  timeline: {
    eyebrow: 'The Year We Lived',
    heading: 'Moments I never want to let fade',
    intro:
      'Every photograph here holds a piece of time I am grateful we got to share. You can edit any caption in src/content/siteContent.ts.',
    items: [
      {
        id: 'tl-1',
        src: './images/kodaikanal/WhatsApp Image 2026-09-06 at 10.59.41 PM.jpeg',
        alt: 'Standing together by the lake with misty green hills behind us',
        caption: 'Quiet hills, cool air, and you smiling beside me.',
        note: '2026 • Edit this note with your memory',
        category: 'Trips',
        size: 'tall',
      },
      {
        id: 'tl-2',
        src: './images/kodaikanal/WhatsApp Image 2026-09-06 at 10.59.48 PM.jpeg',
        alt: 'You holding a camera by the lakeside',
        caption: 'The way you look for little things worth remembering.',
        note: '2026 • Candid frame',
        category: '2026',
        size: 'tall',
      },
      {
        id: 'tl-3',
        src: './images/kodaikanal/WhatsApp Image 2026-09-06 at 10.59.41 PM (2).jpeg',
        alt: 'Our silhouettes reflected against the evening hills',
        caption: 'Even in a quiet reflection, you are my favorite view.',
        note: '2026 • Golden hour',
        category: 'Trips',
        size: 'wide',
      },
      {
        id: 'tl-4',
        src: './images/recent/IMG20260614150405.jpg',
        alt: 'Warm mirror selfie looking at each other and smiling',
        caption: 'An ordinary moment that felt like home.',
        note: '2026 • Together',
        category: '2026',
        size: 'tall',
      },
      {
        id: 'tl-5',
        src: './images/cute/IMG-20260531-WA0118.jpg',
        alt: 'Standing together dressed up on the steps',
        caption: 'Still my favorite person to stand next to, anywhere.',
        note: '2026 • Dressed up',
        category: 'Dates',
        size: 'tall',
      },
      {
        id: 'tl-6',
        src: './images/kodaikanal/WhatsApp Image 2026-09-06 at 10.59.50 PM (1).jpeg',
        alt: 'Playful selfie together wearing helmets',
        caption: 'Motta Manda energy—never taking life too seriously for too long.',
        note: 'Scrapbook • Playful',
        category: 'Playful',
        size: 'square',
      },
      {
        id: 'tl-7',
        src: './images/travel/IMG-20260205-WA0012.jpg',
        alt: 'Close selfie together while travelling',
        caption: 'Miles feel shorter when you are right next to me.',
        note: '2026 • On the road',
        category: 'Trips',
        size: 'square',
      },
      {
        id: 'tl-8',
        src: './images/dates/IMG20230214135351.jpg',
        alt: 'Smiling together in an earlier photo',
        caption: 'Every chapter before this year led us right here.',
        note: 'Earlier chapter • Edit if you like',
        category: 'Dates',
        size: 'square',
      },
    ] as PhotoItem[],
  },

  gratitude: {
    eyebrow: 'Things I Want To Thank You For',
    heading: 'For all the ways you make life warmer, Pattu',
    subheading:
      'Tap any card to reveal a quiet thank-you—for the big things, and for the small ones you might not even realize I notice.',
    cards: [
      {
        id: 'g-1',
        tag: 'Your Love',
        title: 'For loving me gently and sincerely',
        message:
          'Thank you for the warmth you bring into my life simply by being yourself. Being loved by you feels steady, real, and deeply comforting.',
        photoSrc: './images/cute/IMG-20260317-WA0011.jpg',
        photoAlt: 'Forehead kiss in front of the mirror',
        photoPosition: 'center 28%',
      },
      {
        id: 'g-2',
        tag: 'Your Patience',
        title: 'For the grace you show on imperfect days',
        message:
          'Thank you for your patience—with me, with us, and with the days when life feels heavy or rushed. You never make me feel like I have to be anything other than honest.',
      },
      {
        id: 'g-3',
        tag: 'Your Care',
        title: 'For the quiet ways you look out for me',
        message:
          'I notice the little check-ins, the small worries, and the way you remember things that matter. Those quiet gestures mean more to me than I probably say out loud.',
        photoSrc: './images/recent/IMG-20260621-WA0025.jpg',
        photoAlt: 'Standing close together in a mirror photo',
        photoPosition: 'center 22%',
      },
      {
        id: 'g-4',
        tag: 'Your Effort',
        title: 'For always showing up and trying',
        message:
          'Even when your own days were full and tiring, you still made room for us. I never take your time, your energy, or your effort for granted.',
      },
      {
        id: 'g-5',
        tag: 'Your Support',
        title: 'For being someone I can lean on',
        message:
          'Thank you for listening, for encouraging me, and for reminding me that I do not have to carry everything alone.',
      },
      {
        id: 'g-6',
        tag: 'Your Kindness',
        title: 'For the softness of your heart',
        message:
          'The way you care about people, the way you feel things deeply, and the kindness you carry—it is one of the rarest things about you, Papuuu.',
        photoSrc: './images/kodaikanal/WhatsApp Image 2026-09-06 at 10.59.41 PM.jpeg',
        photoAlt: 'Standing together by the lake with green hills behind us',
        photoPosition: 'center 28%',
      },
      {
        id: 'g-7',
        tag: 'Ordinary Days',
        title: 'For making simple moments feel special',
        message:
          'A regular conversation, a shared meal, a quiet walk—somehow everything feels lighter and brighter when you are there.',
      },
      {
        id: 'g-8',
        tag: 'The Little Things',
        title: 'For the details you think go unnoticed',
        message:
          'Your laugh when you are half-asleep, the expressions you make when you are focused, the tiny things you do without thinking—I notice them, and I adore them.',
        photoSrc: './images/recent/IMG20260614150407.jpg',
        photoAlt: 'Smiling at each other in a warm candid mirror frame',
        photoPosition: 'center 28%',
      },
    ] as GratitudeItem[],
  },

  proud: {
    eyebrow: 'Your 2026 Journey',
    title: 'Papuuu, I hope you know how proud I am of you.',
    subtitle: 'I hope you see yourself the way I see you.',
    paragraphs: [
      'This year asked a lot of you—your studies, your internship, and all the quiet responsibilities you carried while trying to figure things out one step at a time.',
      'I know I cannot pretend to know the full weight of every difficult day you went through. There were moments when things may not have gone according to plan, and days when you were probably much harder on yourself than anyone else would ever be.',
      'I am proud of the work you put into your future, the courage it took to step into your internship and keep learning along the way, and the resilience you showed on the days nobody else saw.',
      'Please remember this, Pattu: you do not need to achieve something extraordinary every single day to deserve appreciation. Your worth is not measured by your grades, your productivity, a checklist of achievements, or how strong you appear to other people.',
      'I hope you give yourself the same patience, gentleness, and kindness that you so effortlessly give to the people around you. I admire not only what you accomplish, but the person you are—and the person you are becoming.',
    ],
  },

  gallery: {
    eyebrow: 'Our Photograph Gallery',
    heading: 'Frames I love coming back to',
    subheading:
      'Click any photograph to open it in full screen. Every image comes directly from our folder—nothing staged, nothing borrowed.',
    photos: [
      {
        id: 'gal-1',
        src: './images/kodaikanal/WhatsApp Image 2026-09-06 at 10.59.50 PM.jpeg',
        alt: 'Standing together by the lake in matching white Crocs',
        caption: 'By the water, right where I like to be.',
        category: 'Trips',
      },
      {
        id: 'gal-2',
        src: './images/kodaikanal/WhatsApp Image 2026-09-06 at 10.59.41 PM.jpeg',
        alt: 'Smiling together with hills behind us',
        caption: 'Your smile always makes the whole frame warmer.',
        category: '2026',
      },
      {
        id: 'gal-3',
        src: './images/cute/IMG-20260317-WA0011.jpg',
        alt: 'Forehead kiss in front of the mirror',
        caption: 'One of my favorite quiet moments.',
        category: '2026',
      },
      {
        id: 'gal-4',
        src: './images/recent/IMG20260614150405.jpg',
        alt: 'Looking at each other and smiling in the mirror',
        caption: 'No filter needed for how happy you make me.',
        category: '2026',
      },
      {
        id: 'gal-5',
        src: './images/cute/IMG-20260531-WA0118.jpg',
        alt: 'Dressed up together on the steps',
        caption: 'A favorite evening together.',
        category: 'Dates',
      },
      {
        id: 'gal-6',
        src: './images/kodaikanal/WhatsApp Image 2026-09-06 at 10.59.48 PM.jpeg',
        alt: 'Holding her camera by the lake',
        caption: 'Catching the person who usually catches the memories.',
        category: 'Trips',
      },
      {
        id: 'gal-7',
        src: './images/kodaikanal/WhatsApp Image 2026-09-06 at 10.59.41 PM (2).jpeg',
        alt: 'Silhouettes reflected in glass against blue hills',
        caption: 'Blue evening, quiet hills.',
        category: 'Trips',
      },
      {
        id: 'gal-8',
        src: './images/kodaikanal/WhatsApp Image 2026-09-06 at 10.59.50 PM (1).jpeg',
        alt: 'Playful selfie wearing helmets',
        caption: 'Certified Motta Manda moment.',
        category: 'Playful',
      },
      {
        id: 'gal-9',
        src: './images/recent/IMG-20260621-WA0025.jpg',
        alt: 'Mirror selfie together in formal wear',
        caption: 'Always cheering for each other.',
        category: '2026',
      },
      {
        id: 'gal-10',
        src: './images/travel/IMG-20260205-WA0012.jpg',
        alt: 'Close travel selfie together',
        caption: 'On the move together.',
        category: 'Trips',
      },
      {
        id: 'gal-11',
        src: './images/cute/IMG20230211002901.jpg',
        alt: 'Smiling together at a cafe table',
        caption: 'Simple coffee-table conversations.',
        category: 'Dates',
      },
      {
        id: 'gal-12',
        src: './images/dates/IMG20230420191501.jpg',
        alt: 'Sitting side by side smiling',
        caption: 'Easy company, always.',
        category: 'Dates',
      },
      {
        id: 'gal-13',
        src: './images/early/IMG-20221002-WA0018.jpg',
        alt: 'Earlier selfie outdoors',
        caption: 'Where so much of this began.',
        category: 'Playful',
      },
      {
        id: 'gal-14',
        src: './images/recent/IMG20260614150333_01.jpg',
        alt: 'Relaxed mirror photo together',
        caption: 'Just us, comfortable as ever.',
        category: '2026',
      },
    ] as PhotoItem[],
  },

  letter: {
    eyebrow: 'A Letter For You',
    heading: 'Sealed for the turn of the year',
    prompt: 'Tap the wax seal to open your letter',
    openButtonLabel: 'Open the letter',
    closeButtonLabel: 'Fold back into envelope',
    salutation: 'My dearest Papuuu,',
    paragraphs: [
      'As 2026 slowly comes to an end, I wanted to pause and write you something real—something you can come back to whenever a day feels a little too loud or a little too heavy. Looking back at this year, one of the things I am most grateful for is simply that you are in my life.',
      'Thank you for every way you showed up this year. Thank you for your presence, your patience, your care, and the steady warmth you bring into my days. Thank you for the big moments we got to share, and just as much for the quiet, ordinary ones—the conversations that made a long day feel lighter, the small check-ins, and all the little things you do naturally without realizing how much they mean to me.',
      'More than anything, Pattu, I want you to know how deeply proud I am of you. This year asked a lot from you—between your studies, your internship, and everything you had to navigate along the way. I know I cannot always know the full weight of every hard day you pushed through, especially the days when things did not go the way you hoped. Still, I saw how hard you kept trying. I saw you show up, learn, adapt, and keep going even when you were tired.',
      'I hope you never forget that not every achievement is loud or visible on paper. Making it through difficult days, taking care of your responsibilities, and continuing to try when things feel uncertain—that matters so much. You do not have to be extraordinary every single day to be worthy of love and appreciation, and your worth is never defined by grades, productivity, or how strong you manage to look for everyone else.',
      'I admire who you are right now—your kindness, your heart, your quiet strength—and I admire the person you are becoming. Loving you is not something that asks you to carry my happiness on your shoulders; I just feel lucky to walk beside you, to cheer for you, and to be someone you can always be completely yourself with.',
      'As we step into 2027, my wish is simple: I want us to keep making honest, warm memories together, at our own pace, without pressure—and I want this new year to be gentler, brighter, and kinder to you.',
    ],
    closing: 'With all my love,',
    signature: 'motta thalachii ♡',
    accompanyingPhoto: {
      src: './images/cute/IMG-20260317-WA0011.jpg',
      alt: 'A quiet, affectionate moment together',
      caption: 'Always in your corner.',
    },
  },

  littleNotesSection: {
    eyebrow: 'A Few Things About My Favourite Human',
    heading: 'Little notes tucked into the night sky',
    subheading:
      'Tap any star or folded note below to open a small reminder—some soft, some a little silly.',
    notes: [
      {
        id: 'n-1',
        tone: 'tender',
        label: 'A gentle reminder',
        message: 'Pattu, you deserve so many good things.',
      },
      {
        id: 'n-2',
        tone: 'playful',
        label: 'Official notice',
        message: 'Papuuu appreciation department: permanently open.',
      },
      {
        id: 'n-3',
        tone: 'tender',
        label: 'Just in case',
        message: 'In case nobody reminded you today, I am so proud of you.',
      },
      {
        id: 'n-4',
        tone: 'playful',
        label: 'Important memo',
        message: 'Motta Manda, your official reminder to take care of yourself.',
      },
      {
        id: 'n-5',
        tone: 'tender',
        label: 'Always true',
        message: 'You never have to be perfect to be loved.',
      },
      {
        id: 'n-6',
        tone: 'playful',
        label: 'Breaking news',
        message: 'Breaking news: motta thalachii is still your biggest fan.',
      },
      {
        id: 'n-7',
        tone: 'tender',
        label: 'For 2027',
        message:
          'I hope 2027 is gentler with you and gives you so many reasons to smile.',
      },
      {
        id: 'n-8',
        tone: 'playful',
        label: 'Annual review',
        message: 'One more year of you being you. Honestly, what a privilege.',
      },
      {
        id: 'n-9',
        tone: 'tender',
        label: 'On hard days',
        message:
          'Even on the days you feel behind, you are doing so much better than you think.',
      },
      {
        id: 'n-10',
        tone: 'tender',
        label: 'My favorite sound',
        message:
          'Your laugh—especially the one that sneaks out when you are trying to stay serious.',
      },
      {
        id: 'n-11',
        tone: 'playful',
        label: 'Small confession',
        message:
          'I still look forward to your texts like it is the best part of my day. Because it is.',
      },
      {
        id: 'n-12',
        tone: 'tender',
        label: 'Quiet truth',
        message:
          'You make ordinary places feel softer just by standing there with me, Papuuu.',
      },
      {
        id: 'n-13',
        tone: 'tender',
        label: 'For your heart',
        message:
          'Rest when you need to, Pattu. You do not have to earn your right to breathe.',
      },
      {
        id: 'n-14',
        tone: 'playful',
        label: 'Lifetime policy',
        message:
          'No matter how busy life gets, you are stuck with me cheering for you.',
      },
    ] as LittleNote[],
  },

  wish2027: {
    eyebrow: 'A Wish For Your 2027',
    fromYear: '2026',
    toYear: '2027',
    heading: 'May this next year meet you with warmth',
    paragraphs: [
      'I wish you quiet mornings where your mind feels at peace, and days where you walk into rooms feeling confident in who you are.',
      'I wish you happiness that lingers, growth that feels exciting rather than exhausting, new opportunities that open doors you have worked hard for, and so many moments where you look at yourself and feel genuinely proud.',
      'You deserve all of these things for yourself—for your own joy, your own peace, and your own life—not just for me.',
    ],
  },

  finalSurprise: {
    eyebrow: 'The Final Surprise',
    heading: 'Ready to step into 2027 together?',
    subheading:
      'When you are ready, start the countdown and let us welcome the new year.',
    startButton: 'Start the 2027 Countdown',
    replayButton: 'Replay Celebration',
    celebrationTitle: 'Happy New Year, Papuuu',
    celebrationSubtitle: 'Happy New Year, my love. Thank you for being you.',
    celebrationLine:
      'If I could carry one thing from this year into every year ahead, it would be you.',
  },

  quietEnding: {
    message:
      'Whatever 2027 brings, I hope you never forget how loved you are, how proud I am of you, and how much I believe in you.',
    reassurance:
      'No matter what this new year brings, I hope you never forget how loved, appreciated, and deeply believed in you are.',
    wishLine: 'Happy New Year, my Pattu.',
    closing: 'Forever cheering for you,',
    signature: 'motta thalachii ♡',
    readLetterAgain: 'Read the letter again',
    revisitPhotos: 'Revisit our photos',
  },
};
