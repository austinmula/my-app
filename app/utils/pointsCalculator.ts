/**
 * Calculate daily points based on the current day of the season.
 * 
 * Rules:
 * - Day 1: 2 points
 * - Day 2: 3 points
 * - Day 3+: 100% of points from (day - 2) + 60% of points from (day - 1)
 * 
 * @param currentDate - The date to calculate points for
 * @returns The total points for that day (rounded)
 */

type Season = 'spring' | 'summer' | 'autumn' | 'winter';

interface SeasonInfo {
  season: Season;
  dayOfSeason: number; // 1-indexed
}

/**
 * Determine which season a date falls in and what day of that season it is.
 * 
 * Season start dates:
 * - Spring: March 1
 * - Summer: June 1
 * - Autumn: September 1
 * - Winter: December 1
 */
export function getSeasonInfo(date: Date): SeasonInfo {
  const year = date.getFullYear();
  const month = date.getMonth(); // 0-indexed (0 = January)
  const day = date.getDate();

  // Define season start dates for the current year
  const springStart = new Date(year, 2, 1); // March 1
  const summerStart = new Date(year, 5, 1); // June 1
  const autumnStart = new Date(year, 8, 1); // September 1
  const winterStart = new Date(year, 11, 1); // December 1

  let season: Season;
  let seasonStart: Date;

  if (date >= winterStart) {
    season = 'winter';
    seasonStart = winterStart;
  } else if (date >= autumnStart) {
    season = 'autumn';
    seasonStart = autumnStart;
  } else if (date >= summerStart) {
    season = 'summer';
    seasonStart = summerStart;
  } else if (date >= springStart) {
    season = 'spring';
    seasonStart = springStart;
  } else {
    // January-February is winter from previous year
    season = 'winter';
    seasonStart = new Date(year - 1, 11, 1);
  }

  // Calculate day of season (1-indexed)
  const diffMs = date.getTime() - seasonStart.getTime();
  const dayOfSeason = Math.floor(diffMs / (1000 * 60 * 60 * 24)) + 1;

  return { season, dayOfSeason };
}

/**
 * Calculate points for a specific day of the season using memoization.
 */
const pointsCache = new Map<number, number>();

function calculatePointsForDay(dayNumber: number): number {
  if (dayNumber === 1) return 2;
  if (dayNumber === 2) return 3;

  // Check cache
  if (pointsCache.has(dayNumber)) {
    return pointsCache.get(dayNumber)!;
  }

  // Recursive formula: 100% of (day-2) + 60% of (day-1)
  const points = calculatePointsForDay(dayNumber - 2) + 0.6 * calculatePointsForDay(dayNumber - 1);
  const rounded = Math.round(points);
  
  pointsCache.set(dayNumber, rounded);
  return rounded;
}

/**
 * Calculate daily points for the current date.
 */
export function calculateDailyPoints(date: Date = new Date()): number {
  const { dayOfSeason } = getSeasonInfo(date);
  return calculatePointsForDay(dayOfSeason);
}

/**
 * Format points with K suffix if > 1000.
 * Examples: 456 → "456", 28745 → "29K"
 */
export function formatPoints(points: number): string {
  if (points > 1000) {
    return `${Math.round(points / 1000)}K`;
  }
  return points.toString();
}
