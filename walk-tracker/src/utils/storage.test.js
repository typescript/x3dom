import { saveWalk, getWalkHistory, deleteWalk, clearHistory } from './storage';

describe('Storage utilities', () => {
  beforeEach(() => {
    localStorage.clear();
  });

  test('saves a walk to localStorage', () => {
    const walk = {
      distance: 1000,
      duration: 600,
      path: [{ latitude: 51.5074, longitude: -0.1278 }]
    };
    const saved = saveWalk(walk);
    expect(saved).toHaveProperty('id');
    expect(saved).toHaveProperty('timestamp');
    expect(saved.distance).toBe(1000);
  });

  test('retrieves walk history', () => {
    const walk = {
      distance: 1000,
      duration: 600,
      path: []
    };
    saveWalk(walk);
    const history = getWalkHistory();
    expect(history).toHaveLength(1);
    expect(history[0].distance).toBe(1000);
  });

  test('deletes a walk', () => {
    const walk = saveWalk({ distance: 1000, duration: 600, path: [] });
    deleteWalk(walk.id);
    const history = getWalkHistory();
    expect(history).toHaveLength(0);
  });

  test('clears all history', () => {
    saveWalk({ distance: 1000, duration: 600, path: [] });
    saveWalk({ distance: 2000, duration: 1200, path: [] });
    clearHistory();
    const history = getWalkHistory();
    expect(history).toHaveLength(0);
  });
});
