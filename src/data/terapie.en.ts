// English version of the therapy paths. Same ids and order as terapie.ts.
// Texts with bozza: false translate the practice's own texts; bozza: true are
// drafts to be reviewed by Dott.ssa Dingi, like their Italian originals.
import { typo } from '../lib/typo';
import type { Terapia } from './terapie';

export const terapie: Terapia[] = typo([
  {
    id: 'terapia-individuale',
    title: 'Individual therapy',
    summary: 'A space of your own, to understand the emotions, thoughts and behaviours that cause pain.',
    tint: 'mist',
    bozza: false,
    paragraphs: [
      'Individual psychotherapy is a psychological treatment centred on the single patient, helping them to understand and manage the emotions, thoughts and behaviours that cause discomfort or psychological suffering. The path aims to restore an inner balance by fostering self-awareness and the development of workable strategies for facing conflicts and everyday difficulties.',
      'It is suitable for anyone living through emotional or psychological distress, even without a specific diagnosis. Among the main reasons people seek it are anxiety, depression, panic attacks, stress, eating disorders, addictions, insomnia, phobias, trauma and relationship difficulties. It can also help in facing life changes, bereavement, work problems or conflicts.',
    ],
  },
  {
    id: 'terapia-di-coppia',
    title: 'Couples therapy',
    summary: 'To find dialogue again, understand the dynamics that hurt and strengthen the bond.',
    tint: 'blush',
    bozza: false,
    paragraphs: [
      'Couples psychotherapy is a psychological intervention for partners who wish to understand and improve dysfunctional relational dynamics and dialogue, and to strengthen their emotional bond. It is useful not only in deep crises, but also to prevent problems from escalating and to foster a more conscious relationship.',
    ],
    detail: {
      title: 'When a couple is in crisis',
      paragraphs: [
        'Many of the main relational difficulties often come from poor communication within the relationship. The quality of communication can influence emotions, experiences and moods for better or worse. It can also affect our behaviour and the way we interact with the other person and, in the long run, create unpleasant situations, hurt the other’s feelings, undermine the balance of the relationship and lead to a possible break.',
        'A crisis can arise when something is missing in the area of intimacy, when the sense of belonging or of security on which a relationship rests is lacking, or when the relationship no longer allows the partners to feel understood and to meet their needs within the couple. This is how people stop developing and growing within the relationship, and remain stuck in it.',
        'When the sense of belonging and security at the base of the couple is missing, after a while people lose each other and drift apart.',
      ],
    },
  },
  {
    id: 'consulenza-sulla-genitorialita',
    title: 'Parenting consultation',
    summary: 'Support for mothers and fathers in moments of doubt, strain or change.',
    tint: 'lichen',
    bozza: true,
    paragraphs: [
      'Parenting consultation offers mothers and fathers a space to pause and reflect on their role. It can help in moments of doubt or strain: a child’s first years, adolescence, a separation, a change in the family.',
      'The aim is not to hand out recipes, but to support the resources every parent already has and to improve communication within the family.',
    ],
  },
  {
    id: 'terapia-con-adolescenti',
    title: 'Therapy with adolescents',
    summary: 'A confidential space in which teenagers can say what they feel.',
    tint: 'sky',
    bozza: true,
    paragraphs: [
      'Adolescence is a time of great change, in which it can be hard to understand and to be understood. Therapy offers teenagers a confidential space to express what they feel: anxiety, difficulties at school or with peers, isolation, conflict in the family.',
      'When it is useful, the path also includes moments with the parents.',
    ],
  },
  {
    id: 'dipendenze',
    title: 'Addictions',
    summary: 'Work without judgement, to understand what lies behind a substance or a behaviour.',
    tint: 'sand',
    bozza: false,
    paragraphs: [
      'Psychotherapy requires a solid therapeutic alliance and a deep understanding of the situation on the part of the professional, without any kind of judgement, together with the acceptance of whatever emerges in the sessions.',
      'At the start it is important to help patients recognise why they use a particular drug or engage in a problematic behaviour (gaming, pathological gambling and so on), and to establish what could be done to learn to manage the situations that lead to using the substance.',
      'All of this can be explored through the analysis of the patient’s personal history, which led them to develop one or more addictions, and of the therapeutic goals they set for themselves.',
    ],
  },
]);
