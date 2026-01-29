function query(filter, tableName) {
  return `
    SELECT DISTINCT
      FARM_FINGERPRINT(LOWER(TRIM(mobilelaunches))) AS id,
      mobilelaunches AS value
    FROM ${tableName}
    WHERE mobilelaunches IS NOT NULL
    ${filter}
  `;
}

module.exports = { query };
