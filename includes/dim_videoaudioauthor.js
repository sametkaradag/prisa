function query(filter, tableName) {
  return `
    SELECT DISTINCT
      FARM_FINGERPRINT(LOWER(TRIM(videoaudioauthor))) AS id,
      videoaudioauthor AS value
    FROM ${tableName}
    WHERE videoaudioauthor IS NOT NULL
    ${filter}
  `;
}

module.exports = { query };
