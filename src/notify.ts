import * as N from 'expo-notifications';
import { goals } from './db';
import { endDate, key } from './logic';
N.setNotificationHandler({ handleNotification: async () => ({ shouldShowBanner: true, shouldShowList: true, shouldPlaySound: true, shouldSetBadge: false }) });
export async function reschedule() {
  await N.setNotificationChannelAsync('goals', { name: 'MyLife', importance: N.AndroidImportance.DEFAULT });
  if (!(await N.requestPermissionsAsync()).granted) return;
  await N.cancelAllScheduledNotificationsAsync();
  for (const g of goals().filter(g => endDate(g) >= key(new Date()))) {
    const [hour, minute] = g.time.split(':').map(Number);
    for (const d of g.days)
      await N.scheduleNotificationAsync({ content: { title: 'MyLife', body: g.title },
        trigger: { type: N.SchedulableTriggerInputTypes.WEEKLY, weekday: Number(d) + 1, hour, minute, channelId: 'goals' } });
  }
}
