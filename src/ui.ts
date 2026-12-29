import { useColorScheme } from 'react-native';
export const useTheme = () => useColorScheme() === 'dark'
  ? { bg: '#0B1030', card: '#151C45', text: '#F4F5FF', sub: '#AEB6E0', primary: '#6A55F0' }
  : { bg: '#F4F5FA', card: '#FFFFFF', text: '#12162E', sub: '#555B7A', primary: '#4B38D3' };
export const strings = {
  tg: { today: 'Имрӯз', add: 'Ҳадафи нав', title: 'Номи ҳадаф', time: 'Вақт (СС:ДД)', duration: 'Давомнокӣ (рӯз)', save: 'Нигоҳ доштан', done: 'Иҷро шуд', mark: 'Иҷро кардан', empty: 'Барои имрӯз ҳадаф нест. Ҳадафи нав илова кунед.', streak: 'Силсила', del: 'Нест кардан', cancel: 'Бекор кардан', invalid: 'Ном, рӯзҳо, вақт ва давомнокиро дуруст ворид кунед.', week: 'Як Ду Се Чо Па Ҷу Ша' },
  ru: { today: 'Сегодня', add: 'Новая цель', title: 'Название цели', time: 'Время (ЧЧ:ММ)', duration: 'Длительность (дней)', save: 'Сохранить', done: 'Выполнено', mark: 'Отметить', empty: 'На сегодня целей нет. Добавьте новую цель.', streak: 'Серия', del: 'Удалить', cancel: 'Отмена', invalid: 'Проверьте название, дни, время и длительность.', week: 'Вс Пн Вт Ср Чт Пт Сб' },
  en: { today: 'Today', add: 'New goal', title: 'Goal title', time: 'Time (HH:MM)', duration: 'Duration (days)', save: 'Save goal', done: 'Done', mark: 'Mark done', empty: 'No goals for today. Add a new goal.', streak: 'Streak', del: 'Delete', cancel: 'Cancel', invalid: 'Check the title, days, time and duration.', week: 'Su Mo Tu We Th Fr Sa' },
};
export type Lang = keyof typeof strings;
