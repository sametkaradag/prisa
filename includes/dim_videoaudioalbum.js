function query(filter, tableName) {
  return `
    SELECT DISTINCT
      FARM_FINGERPRINT(LOWER(TRIM(videoaudioalbum))) AS id,
      videoaudioalbum AS value
    FROM ${tableName}
    WHERE videoaudioalbum IS NOT NULL
    ${filter}
  `;
}

module.exports = { query };
