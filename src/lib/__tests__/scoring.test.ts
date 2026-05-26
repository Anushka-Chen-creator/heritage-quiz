import { getResult, getWinningCraftId } from '../scoring';

describe('getWinningCraftId', () => {
  it('returns the craft with the highest vote count', () => {
    const answers = [1, 1, 1, 7, 7, 2];
    expect(getWinningCraftId(answers)).toBe(1);
  });

  it('breaks ties by latest selection (most recent question wins)', () => {
    // Craft 7 and 11 each appear twice; last answer is 11
    const answers = [7, 11, 3, 7, 11];
    expect(getWinningCraftId(answers)).toBe(11);
  });

  it('when latest tie candidate is earlier, walks back until a tied craft is found', () => {
    const answers = [5, 12, 5, 12, 5];
    expect(getWinningCraftId(answers)).toBe(5);
  });
});

describe('getResult', () => {
  it('returns bilingual craft metadata for the winning id', () => {
    const result = getResult([17, 17, 10, 17]);
    expect(result.craftId).toBe(17);
    expect(result.craftNameEN).toBe('Tea Ceremony');
    expect(result.craftNameCN).toBe('茶艺');
    expect(result.descriptionEN).toContain('Water');
    expect(result.whyEN.length).toBeGreaterThan(0);
    expect(result.whyCN.length).toBeGreaterThan(0);
  });
});
