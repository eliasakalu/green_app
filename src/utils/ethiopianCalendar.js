// Ethiopian calendar helpers: today's date and the upcoming feast on Home.

const UNIX_EPOCH_JDN = 2440588;
const ETHIOPIAN_EPOCH_JDN = 1723856;
const DAY_MS = 86400000;

const MONTHS = {
  am: ['መስከረም', 'ጥቅምት', 'ኅዳር', 'ታኅሣሥ', 'ጥር', 'የካቲት', 'መጋቢት', 'ሚያዝያ', 'ግንቦት', 'ሰኔ', 'ሐምሌ', 'ነሐሴ', 'ጳጉሜን'],
  en: ['Meskerem', 'Tikimt', 'Hidar', 'Tahsas', 'Tir', 'Yekatit', 'Megabit', 'Miyazya', 'Ginbot', 'Sene', 'Hamle', 'Nehase', 'Pagume'],
};

/** Whole days since 1970 for the phone's own calendar date. */
export function dayNumber(date) {
  return Date.UTC(date.getFullYear(), date.getMonth(), date.getDate()) / DAY_MS;
}

export function toEthiopian(date) {
  const days = dayNumber(date) + UNIX_EPOCH_JDN - ETHIOPIAN_EPOCH_JDN;
  const inCycle = days % 1461; // position inside the 4-year leap cycle
  const isLeapDay = inCycle === 1460;
  const dayOfYear = isLeapDay ? 365 : inCycle % 365;
  return {
    year: 4 * Math.floor(days / 1461) + (isLeapDay ? 3 : Math.floor(inCycle / 365)),
    month: Math.floor(dayOfYear / 30) + 1,
    day: (dayOfYear % 30) + 1,
  };
}

export function formatEthiopian({ year, month, day }, language) {
  return `${(MONTHS[language] ?? MONTHS.en)[month - 1]} ${day}, ${year}`;
}

// Yearly feasts with a fixed date → the hymn category that belongs to each.
const FEASTS = [
  { month: 1, day: 1, categoryId: 'yewede_amet' },
  { month: 1, day: 17, categoryId: 'yemeskel_beal' },
  { month: 1, day: 29, categoryId: 'yearsema_mezmurat' },
  { month: 3, day: 6, categoryId: 'yekuskuam_mezmur' },
  { month: 3, day: 12, categoryId: 'yemikael_mezmur' },
  { month: 4, day: 3, categoryId: 'yebata_mezmur' },
  { month: 4, day: 29, categoryId: 'yelidet_mezmurat' },
  { month: 5, day: 7, categoryId: 'holy_trinity' },
  { month: 5, day: 10, categoryId: 'yeketera_mezmurat' },
  { month: 5, day: 11, categoryId: 'yetimket_mezmur' },
  { month: 5, day: 12, categoryId: 'yekana_mezmur' },
  { month: 10, day: 12, categoryId: 'yemikael_mezmur' },
  { month: 11, day: 7, categoryId: 'holy_trinity' },
  { month: 12, day: 13, categoryId: 'yedebretabor_mezmur' },
];

// In the year after a leap year Christmas falls on Tahsas 28 instead of 29.
const feastDay = (feast, year) =>
  feast.categoryId === 'yelidet_mezmurat' && year % 4 === 0 ? 28 : feast.day;

/** The next feast within `withinDays` days (today counts as 0), or null. */
export function upcomingFeast(date, withinDays = 14) {
  for (let daysLeft = 0; daysLeft <= withinDays; daysLeft += 1) {
    const ethiopian = toEthiopian(
      new Date(date.getFullYear(), date.getMonth(), date.getDate() + daysLeft)
    );
    const feast = FEASTS.find(
      (f) => f.month === ethiopian.month && feastDay(f, ethiopian.year) === ethiopian.day
    );
    if (feast) return { categoryId: feast.categoryId, daysLeft, date: ethiopian };
  }
  return null;
}
