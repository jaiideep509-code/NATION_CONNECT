const ALLOWED_LANGUAGES = ['EN', 'HI', 'BN', 'TE', 'MR', 'TA'];

function hasCompleteSectorData(sectors) {
  return sectors.every((sector) => sector.updatedAt && sector.status === 'verified');
}

function buildModeSnapshot({ mode, sectors, verifiedNews, warning }) {
  const complete = hasCompleteSectorData(sectors);
  if (!complete) {
    return {
      mode,
      state: 'Information Loading',
      sectors: sectors.map((sector) => ({
        ...sector,
        payload: 'Information Loading',
      })),
      verifiedNews,
      warning,
    };
  }

  return {
    mode,
    state: 'Synchronized',
    sectors,
    verifiedNews,
    warning,
  };
}

function validateNewsCard(card) {
  const allowedCategories = ['National', 'Economy', 'Health', 'Safety'];
  const allowedSources = [
    'PIB India',
    'Official Ministries',
    'Government Authorities',
    'IMD',
    'NDMA',
    'Election Commission',
  ];

  return Boolean(
    card &&
      allowedCategories.includes(card.category) &&
      card.timestamp &&
      allowedSources.includes(card.source),
  );
}

module.exports = {
  ALLOWED_LANGUAGES,
  buildModeSnapshot,
  validateNewsCard,
};
