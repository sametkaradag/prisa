function query(filter, tableName) {
  return `
    SELECT DISTINCT
      FARM_FINGERPRINT(LOWER(TRIM(videoaudiopublisher))) AS id,
      videoaudiopublisher AS value
    FROM ${tableName}
    WHERE videoaudiopublisher IS NOT NULL
    ${filter}
  `;
}

module.exports = { query };
