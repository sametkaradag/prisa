function query(filter, tableName) {
  return `
    SELECT DISTINCT
      FARM_FINGERPRINT(LOWER(TRIM(post_evar15))) AS id,
      post_evar15 AS value
    FROM ${tableName}
    WHERE post_evar15 IS NOT NULL
    ${filter}
  `;
}

module.exports = { query };
