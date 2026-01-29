function query(filter, tableName) {
  return `
    SELECT DISTINCT
      FARM_FINGERPRINT(LOWER(TRIM(post_evar14))) AS id,
      post_evar14 AS value
    FROM ${tableName}
    WHERE post_evar14 IS NOT NULL
    ${filter}
  `;
}

module.exports = { query };
