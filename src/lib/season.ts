/**
 * Christmas season: all of December. Drives the snowfall, the Santa-hat hero
 * photo and the snowflake cursor.
 */
export const isChristmasSeason = (date = new Date()) => date.getMonth() === 11;
