import { FOUNDERS, LEGAL_NAME } from './organization';

export const aboutFaq = [
  {
    question: 'Where is KCG located?',
    answer: 'KCG is a Montana limited liability company operated from Utah. It serves clients nationwide.',
  },
  {
    question: 'Who owns KCG?',
    answer: `${FOUNDERS[0].name} and ${FOUNDERS[1].name} founded and own KCG.`,
  },
  {
    question: 'Is KCG affiliated with the business at keystonecg.com?',
    answer: `${LEGAL_NAME} has no affiliation with the business at keystonecg.com.`,
  },
];
