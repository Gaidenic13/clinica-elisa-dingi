// English version of the bubble explorer content. Same ids, tints and order
// as aree.ts, so links and anchors are identical in both languages.
// "short" translates the practice's own text; the rest are DRAFTS to be
// reviewed by Dott.ssa Dingi, like their Italian originals.
import { typo } from '../lib/typo';
import type { Area } from './aree';

export const aree: Area[] = typo([
  {
    id: 'ansia-e-panico',
    title: 'Anxiety and panic',
    short: 'Support in managing the symptoms of anxiety and periods of panic, through relaxation techniques and a welcoming approach.',
    tint: 'mist',
    icon: 'onda',
    intro:
      'Anxiety is a signal, not a flaw. But when it becomes constant, or bursts into moments of panic, it can narrow everyday life.',
    segnali: [
      'A constant worry that is hard to switch off',
      'A racing heart, short breath, a feeling of tightness',
      'A sudden, intense fear with no apparent reason',
      'Avoiding places or situations for fear of feeling unwell',
    ],
    insieme:
      'We start from what you feel, with a welcoming approach and relaxation techniques to find a little calm again. Alongside the work on symptoms, we try to understand together what the anxiety is trying to say, to develop personal resources that are steadier over time.',
  },
  {
    id: 'umore-e-personalita',
    title: 'Mood and personality',
    short: 'Targeted work on emotional balance and support for more complex and vulnerable personalities.',
    tint: 'blush',
    icon: 'luna-sole',
    intro: 'There are times when everything weighs more, and ways of feeling and reacting that repeat themselves and cause pain.',
    segnali: [
      'Sadness, emptiness or loss of interest that do not pass',
      'Mood swings that are hard to predict',
      'Very intense emotions that are tiring to regulate',
      'Relationships that feel unstable or too painful',
    ],
    insieme:
      'We build a steady space, without judgement, in which to give a name to what you feel. Over time the therapeutic relationship helps to recognise the patterns that repeat and to find a firmer emotional balance.',
  },
  {
    id: 'fobie-e-doc',
    title: 'Phobias and OCD',
    short: 'An integrated treatment for phobias and obsessive-compulsive disorder, with a gradual approach.',
    tint: 'sand',
    icon: 'spirale',
    intro: 'Very specific fears, thoughts that keep coming back, gestures that have to be repeated: they can take up a great deal of space and energy.',
    segnali: [
      'An intense fear of specific objects, places or situations',
      'Intrusive thoughts that return against your will',
      'Rituals or checks repeated to calm the anxiety',
      'Giving up more and more to avoid the discomfort',
    ],
    insieme:
      'We proceed by degrees, at your pace. An integrated treatment combines the work on symptoms with an understanding of what feeds them, to reduce little by little the space they occupy.',
  },
  {
    id: 'disturbi-alimentari',
    title: 'Eating disorders',
    short: 'Support in recovering health and a more harmonious relationship with one’s own body.',
    tint: 'lichen',
    icon: 'foglia',
    intro: 'The relationship with food and with the body can become a place of strain, control and loneliness.',
    segnali: [
      'Constant thoughts about food, weight and body shape',
      'Restriction, binge eating or compensating behaviours',
      'Guilt or shame connected with eating',
      'A sense of self that depends heavily on the body',
    ],
    insieme:
      'I accompany you towards a calmer relationship with food and with your body, making room for the emotions that often hide behind the symptom.',
  },
  {
    id: 'sessualita-e-sonno',
    title: 'Sexuality and sleep',
    short: 'Support for sexual health and restful sleep, for an overall sense of wellbeing.',
    tint: 'sky',
    icon: 'luna',
    intro: 'Desire, intimacy and rest are delicate parts of wellbeing, and often the hardest to talk about.',
    segnali: [
      'Difficulties with desire or with intimacy',
      'Discomfort or worry connected with sexuality',
      'Trouble falling asleep or frequent waking',
      'A tiredness that does not pass despite rest',
    ],
    insieme:
      'We talk about it in confidence and without embarrassment. We explore together what disturbs rest or intimacy, to gradually find a fuller sense of wellbeing.',
  },
  {
    id: 'supporto-familiare',
    title: 'Family support',
    short: 'Mediation and consultation for couples and parents, focused on communication and on building healthy relationships.',
    tint: 'sage',
    icon: 'casa',
    intro: 'The most important relationships are also the ones in which it is easiest to hurt each other and not be understood.',
    segnali: [
      'Arguments that repeat without getting anywhere',
      'Distance, silences or mistrust in the couple',
      'Doubts and strain in the role of parent',
      'Separations or changes to face together',
    ],
    insieme:
      'We work on communication, so that each person can feel heard. Through consultation and family mediation we look for healthier ways of being in relationship, as a couple and as parents.',
  },
]);

export const inizio = typo({
  id: 'non-so-da-dove-cominciare',
  title: 'I don’t know where to begin',
  intro: 'That is fine. You do not need to have the right words already, or to know what it is.',
  body: 'Many people arrive with a confused feeling: something is not right, but it is hard to say what. The first session is for exactly this: understanding together, calmly, what you need.',
});

export const primoPasso = typo({
  title: 'The first step',
  body: 'You can call me or write me a message: we agree on a first session at my practice in Bologna. You do not need to prepare anything.',
  note: 'Sessions are usually weekly, or every two weeks for couples therapy.',
});
