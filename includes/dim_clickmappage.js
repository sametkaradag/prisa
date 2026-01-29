function query(filter, tableName) {
  return `
    SELECT DISTINCT
      FARM_FINGERPRINT(LOWER(TRIM(clickmappage))) AS id,
      clickmappage AS value
    FROM ${tableName}
    WHERE clickmappage IS NOT NULL
    ${filter}
  `;
}

module.exports = { query };
