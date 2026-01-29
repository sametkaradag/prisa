function query(filter, tableName) {
  return `
    SELECT DISTINCT
      FARM_FINGERPRINT(LOWER(TRIM(post_evar222))) AS id,
      post_evar222 AS value
    FROM ${tableName}
    WHERE post_evar222 IS NOT NULL
    ${filter}
  `;
}

module.exports = { query };
