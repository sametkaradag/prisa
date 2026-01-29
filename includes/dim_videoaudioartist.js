function query(filter, tableName) {
  return `
    SELECT DISTINCT
      FARM_FINGERPRINT(LOWER(TRIM(videoaudioartist))) AS id,
      videoaudioartist AS value
    FROM ${tableName}
    WHERE videoaudioartist IS NOT NULL
    ${filter}
  `;
}

module.exports = { query };
