const STORAGE_KEY = 'walk_tracker_history';

export const saveWalk = (walk) => {
  try {
    const history = getWalkHistory();
    const walkWithId = {
      ...walk,
      id: Date.now(),
      timestamp: new Date().toISOString()
    };
    history.unshift(walkWithId);
    localStorage.setItem(STORAGE_KEY, JSON.stringify(history));
    return walkWithId;
  } catch (error) {
    console.error('Error saving walk:', error);
    return null;
  }
};

export const getWalkHistory = () => {
  try {
    const data = localStorage.getItem(STORAGE_KEY);
    return data ? JSON.parse(data) : [];
  } catch (error) {
    console.error('Error loading walk history:', error);
    return [];
  }
};

export const deleteWalk = (id) => {
  try {
    const history = getWalkHistory();
    const filtered = history.filter(walk => walk.id !== id);
    localStorage.setItem(STORAGE_KEY, JSON.stringify(filtered));
    return true;
  } catch (error) {
    console.error('Error deleting walk:', error);
    return false;
  }
};

export const clearHistory = () => {
  try {
    localStorage.removeItem(STORAGE_KEY);
    return true;
  } catch (error) {
    console.error('Error clearing history:', error);
    return false;
  }
};
