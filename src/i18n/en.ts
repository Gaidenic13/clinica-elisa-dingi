// All English interface and page copy. It mirrors it.ts exactly (same keys).
// Nothing here says that sessions are held in English: that is not confirmed.
import { typo } from '../lib/typo';
import type { Dict } from './it';

export const en: Dict = typo({
  role: 'Psychologist and psychotherapist',
  roleLong: 'psychologist and psychotherapist in Bologna',
  area: 'Saragozza area',

  nav: {
    home: 'Home',
    about: 'About',
    therapies: 'Therapies',
    blog: 'Articles',
    contact: 'Contact',
    cta: 'Start your path',
    menu: 'Menu',
    skip: 'Skip to content',
    main: 'Main',
    switchTo: 'Italiano',
    switchLabel: 'Leggi questa pagina in italiano',
  },

  footer: {
    studio: 'Practice',
    contacts: 'Contact',
    site: 'Site',
    map: 'Open the map',
    privacy: 'Privacy and cookies',
    rights: 'All rights reserved.',
    country: 'Italy',
  },

  portrait: {
    alt: 'Portrait of Dott.ssa Elisa Dingi',
    caption: 'Dott.ssa Elisa Dingi, psychologist and psychotherapist',
  },

  home: {
    title: 'Psychologist and psychotherapist in Bologna | Dott.ssa Elisa Dingi',
    description:
      'Dott.ssa Elisa Dingi, psychologist and psychotherapist in Bologna, Saragozza area. Individual, couples and adolescent psychotherapy, psychodynamic approach.',
    label: 'Psychologist and psychotherapist in Bologna',
    h1: 'A space where you are truly <em>heard</em>, in Bologna.',
    lead: 'I am Dott.ssa Elisa Dingi, a psychologist and psychotherapist. In my practice in Bologna, in the Saragozza area, I work with adults, couples, parents and adolescents, with a psychodynamic approach. Together we will explore your personal path with empathy and professionalism.',
    cta: 'Start your path',
    ctaSecondary: 'Where to begin',
    note: 'More than 25 years of experience',
    quoteLabel: 'Quotation',
    quote: 'Even in the last moment of our lives we have the chance to change our destiny.',
    quoteCredit: 'Photo: Jonny Gios / Unsplash',

    explorerTitle: 'Where would you like to begin?',

    approachTitle: 'Therapeutic approach',
    approachLead:
      'Alongside the treatment of symptoms, the psychodynamic approach involves a wider work aimed at developing personal resources.',
    approachText: [
      'The essence of psychodynamic psychotherapy is the exploration of those aspects of the Self that are not fully known to the patient, and of their consequences on behaviour, especially in close relationships and in any psychological symptoms.',
      'Through the therapeutic relationship the patient can recognise and understand their own unconscious patterns, integrate them into awareness, and develop a greater knowledge of themselves.',
    ],
    frequencyLabel: 'How often.',
    frequencyText: 'Sessions are usually weekly, or every two weeks for couples therapy.',
    approachLink: 'How psychodynamic psychotherapy works',

    pathsTitle: 'Therapies and support',
    pathsNote: 'Not sure which path is yours? We work that out together in the first session.',

    aboutTitle: 'About me',
    aboutText:
      'I graduated in Clinical and Community Psychology from the University of Bologna in 1995 and specialised in Psychotherapy in 2002 at the Istituto di Analisi Immaginativa in Cremona. I have been in private practice since 2001.',
    facts: [
      { k: '1995', v: 'Degree in Clinical and Community Psychology, University of Bologna' },
      { k: '2002', v: 'Specialisation in Psychotherapy' },
      { k: 'Since 2001', v: 'Private practice' },
    ],
    aboutLink: 'Read my background',

    stepsTitle: 'How to begin',
    steps: [
      { title: 'A first contact', text: 'You call me or write me a message. A few words are enough.' },
      {
        title: 'The first session',
        text: 'We meet in my practice in Bologna and work out together what you need.',
      },
      {
        title: 'The path',
        text: 'Sessions are usually weekly, or every two weeks for couples therapy.',
      },
    ],
    stepsLink: 'What happens in a first session',

    articlesTitle: 'Articles',
    articlesNote: 'Clear answers to common questions, with their sources.',
    articlesLink: 'All articles',

    faqTitle: 'Frequently asked questions',
    faq: [
      {
        q: 'Where is the practice of Dott.ssa Elisa Dingi in Bologna?',
        a: 'The practice is at Via Valdossola 20, 40134 Bologna, in the Saragozza area (Porto-Saragozza district).',
      },
      {
        q: 'How do I book a first session with Dott.ssa Dingi?',
        a: 'You can call +39 347 312 6647, write on WhatsApp to the same number, or send an email to elisa.dingi@gmail.com. We then agree on a first session at the practice.',
      },
      {
        q: 'Do I need a referral from a doctor for a first session?',
        a: 'No. For a session at my practice you do not need a doctor’s referral: you can contact me directly.',
      },
      {
        q: 'How often are psychotherapy sessions held?',
        a: 'Sessions are usually weekly. For couples therapy they are usually every two weeks.',
      },
      {
        q: 'What is Dott.ssa Dingi’s therapeutic approach?',
        a: 'The approach is psychodynamic: alongside the work on symptoms it involves a wider work aimed at developing personal resources and greater self-awareness.',
      },
      {
        q: 'Which difficulties does Dott.ssa Dingi work with?',
        a: 'Anxiety and panic attacks, mood and personality disorders, phobias and obsessive-compulsive disorder, eating disorders, difficulties with sexuality and sleep, addictions, and support for couples, parents and families.',
      },
      {
        q: 'Does Dott.ssa Dingi also work with couples, parents and adolescents?',
        a: 'Yes. Besides individual therapy she offers couples therapy, parenting consultation, therapy with adolescents and family mediation.',
      },
      {
        q: 'What is Dott.ssa Elisa Dingi’s training?',
        a: 'A degree in Clinical and Community Psychology from the University of Bologna (1995) and a specialisation in Psychotherapy from the Istituto di Analisi Immaginativa in Cremona (2002). She has been in private practice since 2001 and qualified as a family mediation expert in 2021.',
      },
    ],
  },

  explorer: {
    rootTitle: 'All areas',
    rootIntro: 'There is no right place to start.',
    rootText:
      'Enter the bubble that feels closest and move in one step at a time. You can go back whenever you like.',
    rootLabel: 'Areas of help',
    rootCount: 'starting points',
    rootSteps: 'steps in each area',
    rootEsc: 'to go back',
    rootPictures: 'Illustrative images',
    crumbsLabel: 'Where you are',
    stepsNav: 'The three steps',
    deeper: 'Go deeper',
    steps: ['How it can feel', 'How we work together', 'The first step'],
    signalsNote: 'Everyone is different: you do not need to recognise yourself in all of it, or to have a diagnosis.',
    pathsLink: 'See the therapy paths',
    next: 'Next:',
    call: 'Call now',
    message: 'Send a message',
    pause: 'Stop the movement',
    resume: 'Resume the movement',
  },

  tree: {
    hold: 'Press and hold: the leaves fall',
    pause: 'Stop the movement',
    resume: 'Resume the movement',
  },

  contact: {
    title: 'Contact',
    lead: 'You can call me, write on WhatsApp or send me an email. I will reply as soon as I can and we will agree on a first session.',
    phone: 'Phone',
    whatsapp: 'WhatsApp',
    whatsappText: 'Send a message',
    email: 'Email',
    studio: 'Practice',
    map: 'Open the map',
    formTitle: 'Write me a few lines',
    formHint: 'A few words are enough. You do not need to explain everything now.',
    name: 'Your name',
    message: 'Your message',
    error: 'Please write your name and a short message, then try again.',
    submit: 'Prepare the email',
    note: 'The message opens in your own email app, ready to send. This site does not store or transmit your data.',
    privacy: 'Privacy',
    noscript: 'This form needs JavaScript. You can write instead to',
    subject: 'Request for a first session',
  },

  about: {
    title: 'Dott.ssa Elisa Dingi, psychologist in Bologna: training',
    description:
      'Dott.ssa Elisa Dingi, psychologist and psychotherapist in Bologna: University of Bologna degree, specialisation in psychotherapy, in practice since 2001.',
    label: 'About',
    h1: 'A path of care and training',
    lead: 'I am Dott.ssa Elisa Dingi, a psychologist and psychotherapist. For more than 25 years I have worked with individuals, couples and families in Bologna.',
    educationTitle: 'Training',
    experienceTitle: 'Professional experience',
    experienceNote: 'Private practice, public services, courts and schools.',
  },

  therapies: {
    title: 'Therapies and support in Bologna | Dott.ssa Elisa Dingi',
    description:
      'Individual therapy, couples therapy, parenting consultation, therapy with adolescents and addictions: the paths offered by Dott.ssa Elisa Dingi in Bologna.',
    label: 'Therapies',
    h1: 'The paths I offer',
    lead: 'Every person, every couple and every family arrives with a different question. If you are not sure which path is yours, we work it out together in the first session.',
    jumpLabel: 'Paths on this page',
    talk: 'Let’s talk',
    photoAlt: 'Hills in the morning mist, with a bell tower rising among the trees.',
    photoCredit: 'Photo: Nikola Tomašić / Unsplash',
    readMore: 'Read more',
  },

  blog: {
    title: 'Psychology articles | Dott.ssa Elisa Dingi, Bologna',
    description:
      'Clear, sourced articles on anxiety, panic attacks, couples therapy, teenagers, family mediation and how to choose a psychologist in Bologna.',
    label: 'Articles',
    h1: 'Clear answers, one question at a time',
    lead: 'What is happening to me, when to ask for help, who to turn to. Each article answers one question, names its sources and gives the date they were checked.',
    breadcrumbHome: 'Home',
    verified: 'Sources checked on',
    minutes: 'min read',
    summaryTitle: 'In brief',
    tocTitle: 'In this article',
    faqTitle: 'Frequently asked questions',
    sourcesTitle: 'Sources',
    aboutTitle: 'About Dott.ssa Elisa Dingi',
    aboutText:
      'Psychologist and psychotherapist in Bologna, with a practice in the Saragozza area. She graduated from the University of Bologna in 1995, specialised in Psychotherapy in 2002 and has been in private practice since 2001, with a psychodynamic approach.',
    aboutLink: 'Training and experience',
    reviewedBy: 'Clinical review: Dott.ssa Elisa Dingi, psychologist and psychotherapist.',
    publisher: 'Published by the practice of Dott.ssa Elisa Dingi.',
    disclaimer:
      'This article is for information only and does not replace the advice of a professional. If you think you are in immediate danger, call the emergency number or go to the nearest emergency department.',
    ctaTitle: 'Would you like to talk about it?',
    ctaText: 'You can call or write to me and we will agree on a first session at my practice in Bologna.',
    ctaButton: 'Contact',
    relatedTitle: 'More articles',
    readArticle: 'Read',
    otherLang: 'Leggi questo articolo in italiano',
  },

  privacy: {
    title: 'Privacy | Dott.ssa Elisa Dingi',
    description: 'Privacy and cookie notice for the website of Dott.ssa Elisa Dingi.',
    label: 'Notice',
    h1: 'Privacy',
    lead: 'In short: this site sets no cookies, keeps no visitor statistics and does not store the messages you write.',
    sections: [
      {
        id: 'titolare',
        title: 'Data controller',
        html: [
          'Dott.ssa Elisa Dingi, psychologist and psychotherapist<br />Via Valdossola 20, 40134 Bologna, Italy<br />Email: <a href="mailto:elisa.dingi@gmail.com">elisa.dingi@gmail.com</a> · Phone: <a href="tel:+393473126647">+39 347 312 6647</a>',
        ],
      },
      {
        id: 'dati',
        title: 'Which data are processed',
        html: [
          '<strong>Browsing.</strong> No personal data are required to visit the site. As with any website, the hosting provider may briefly record some technical data (for example IP address, date and time of the request) for the sole purpose of keeping the service running and secure.',
          '<strong>Contact.</strong> The “Write me a few lines” form sends nothing to this site: it prepares the message and opens it in your own email application, where you decide whether to send it. If you choose to write, call or use WhatsApp, the data you share (name, contact details, content of the message) are used only to reply to you and to arrange an appointment.',
          '<strong>First-session request.</strong> It works the same way: the answers you choose stay in your browser, make up a message and open it in WhatsApp or in your email application. The site does not save or receive them: you decide whether to send the message.',
          'Please do not include very personal information or details about your health in a first message: we can talk about them, if you wish, directly and in confidence.',
        ],
      },
      {
        id: 'cookie',
        title: 'Cookies',
        html: [
          'This site sets no cookies of any kind and uses no visit analytics. The details are on the <a href="/en/cookies/">Cookies</a> page.',
        ],
      },
      {
        id: 'diritti',
        title: 'Your rights',
        html: [
          'Under Regulation (EU) 2016/679 (GDPR) you may ask at any time for access to your data, for their correction or erasure, for the restriction of processing, or object to processing, by writing to <a href="mailto:elisa.dingi@gmail.com">elisa.dingi@gmail.com</a>. You also have the right to lodge a complaint with the Italian data protection authority (<a href="https://www.garanteprivacy.it" rel="noopener">garanteprivacy.it</a>).',
        ],
      },
    ],
  },

  notFound: {
    title: 'Page not found',
    label: 'Error 404',
    h1: 'This page does not exist',
    lead: 'No problem: start again from here.',
    home: 'Back to the home page',
    contact: 'Contact',
  },
});
