function query(filter, tableName) {
  return `
    SELECT DISTINCT
      FARM_FINGERPRINT(LOWER(TRIM(videoaudiostation))) AS id,
      videoaudiostation AS value
    FROM ${tableName}
    WHERE videoaudiostation IS NOT NULL
    ${filter}
  `;
}

module.exports = { query };
