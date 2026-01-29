function query(filter, tableName) {
  return `
    SELECT DISTINCT
      FARM_FINGERPRINT(LOWER(TRIM(post_evar173))) AS id,
      post_evar173 AS value
    FROM ${tableName}
    WHERE post_evar173 IS NOT NULL
    ${filter}
  `;
}

module.exports = { query };
