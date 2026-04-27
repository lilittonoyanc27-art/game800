export interface BowlingQuestion {
  id: string;
  prompt: string;
  choices: string[];
  target: string;
  translation: string;
}

export const BOWLING_QUESTIONS: BowlingQuestion[] = [
  { id: '1', prompt: 'Gayane ___ con madre.', choices: ['dice', 'habla'], target: 'habla', translation: 'Գայանեն խոսում է մոր հետ:' },
  { id: '2', prompt: 'Gor ___ español muy bien.', choices: ['dice', 'habla'], target: 'habla', translation: 'Գոռը շատ լավ է խոսում իսպաներեն:' },
  { id: '3', prompt: '¿Qué ___ tú?', choices: ['dices', 'hablas'], target: 'dices', translation: 'Ի՞նչ ես ասում դու:' },
  { id: '4', prompt: 'Yo ___ la verdad.', choices: ['digo', 'hablo'], target: 'digo', translation: 'Ես ճշմարտությունն եմ ասում:' },
  { id: '5', prompt: 'Nosotros ___ tres idiomas.', choices: ['decimos', 'hablamos'], target: 'hablamos', translation: 'Մենք երեք լեզվով ենք խոսում:' },
  { id: '6', prompt: 'Ellos ___ algo importante.', choices: ['dicen', 'hablan'], target: 'dicen', translation: 'Նրանք ինչ-որ կարևոր բան են ասում:' },
  { id: '7', prompt: '¿Quieres ___ conmigo?', choices: ['decir', 'hablar'], target: 'hablar', translation: 'Ուզո՞ւմ ես խոսել ինձ հետ:' },
  { id: '9', prompt: 'Ustedes ___ muy rápido.', choices: ['dicen', 'hablan'], target: 'hablan', translation: 'Դուք շատ արագ եք խոսում:' },
  { id: '10', prompt: 'Gor me ___ que sí.', choices: ['dice', 'habla'], target: 'dice', translation: 'Գոռն ինձ ասում է, որ այո:' },
  { id: '11', prompt: 'No me ___ más.', choices: ['digas', 'hables'], target: 'digas', translation: 'Ինձ այլևս մի՛ ասա:' },
  { id: '12', prompt: 'Gayane ___ por teléfono.', choices: ['dice', 'habla'], target: 'habla', translation: 'Գայանեն խոսում է հեռախոսով:' },
  { id: '13', prompt: '¿Quién ___ esto?', choices: ['dice', 'habla'], target: 'dice', translation: 'Ո՞վ է սա ասում:' },
  { id: '14', prompt: 'Nosotros ___ que no.', choices: ['decimos', 'hablamos'], target: 'decimos', translation: 'Մենք ասում ենք, որ ոչ:' },
  { id: '15', prompt: 'Tú ___ demasiado.', choices: ['dices', 'hablas'], target: 'hablas', translation: 'Դու չափազանց շատ ես խոսում:' },
  { id: '16', prompt: 'Ellos ___ en voz baja.', choices: ['dicen', 'hablan'], target: 'hablan', translation: 'Նրանք ցածրաձայն են խոսում:' },
  { id: '18', prompt: 'Ella no ___ nada.', choices: ['dice', 'habla'], target: 'dice', translation: 'Նա ոչինչ չի ասում:' },
  { id: '19', prompt: 'Vamos a ___ de fútbol.', choices: ['decir', 'hablar'], target: 'hablar', translation: 'Եկեք խոսենք ֆուտբոլից:' },
  { id: '20', prompt: 'Dime, ¿qué ___?', choices: ['dices', 'hablas'], target: 'dices', translation: 'Ասա՛ ինձ, ի՞նչ ես ասում:' }
];
