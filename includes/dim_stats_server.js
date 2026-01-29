function query(filter, tableName) {
  return `
    SELECT DISTINCT
      FARM_FINGERPRINT(LOWER(TRIM(stats_server))) AS id,
      stats_server AS value
    FROM ${tableName}
    WHERE stats_server IS NOT NULL
    ${filter}
  `;
}

module.exports = { query };
