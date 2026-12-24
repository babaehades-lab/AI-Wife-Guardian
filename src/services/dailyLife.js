import { LocalStorage } from './storage.js';

const DAILY_KEY = 'daily-life-activities';

const DEFAULT_ACTIVITIES = [
{
id: 1,
title: 'استراحت',
room: 'bedroom',
completed: false
},
{
id: 2,
title: 'مطالعه',
room: 'library',
completed: false
},
{
id: 3,
title: 'فعالیت روزانه',
room: 'living-room',
completed: false
}
];

export const DailyLifeService = {
getActivities() {
return LocalStorage.load(DAILY_KEY, DEFAULT_ACTIVITIES);
},

addActivity(activity) {
const activities = this.getActivities();

const newActivity = {
  id: Date.now(),
  title: activity.title,
  room: activity.room || 'living-room',
  completed: false
};

activities.push(newActivity);
LocalStorage.save(DAILY_KEY, activities);

return newActivity;

},

completeActivity(id) {
const activities = this.getActivities().map(activity =>
activity.id === id
? { ...activity, completed: true }
: activity
);

LocalStorage.save(DAILY_KEY, activities);
return activities;

},

resetActivities() {
LocalStorage.save(DAILY_KEY, DEFAULT_ACTIVITIES);
return DEFAULT_ACTIVITIES;
}
};