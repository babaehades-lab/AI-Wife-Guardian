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
    const activities = LocalStorage.load(DAILY_KEY, null);

    return Array.isArray(activities)
      ? activities
      : [...DEFAULT_ACTIVITIES];
  },

  addActivity(activity = {}) {
    if (
      !activity ||
      typeof activity.title !== 'string' ||
      !activity.title.trim()
    ) {
      return null;
    }

    const activities = this.getActivities();

    const newActivity = {
      id: Date.now() + Math.random(),
      title: activity.title.trim(),
      room: activity.room || 'living-room',
      completed: false,
      createdAt: new Date().toISOString()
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

  deleteActivity(id) {
    const activities = this.getActivities().filter(
      activity => activity.id !== id
    );

    LocalStorage.save(DAILY_KEY, activities);

    return activities;
  },

  getCompletedActivities() {
    return this.getActivities().filter(
      activity => activity.completed
    );
  },

  getPendingActivities() {
    return this.getActivities().filter(
      activity => !activity.completed
    );
  },

  resetActivities() {
    const activities = DEFAULT_ACTIVITIES.map(activity => ({
      ...activity
    }));

    LocalStorage.save(DAILY_KEY, activities);

    return activities;
  }

};
