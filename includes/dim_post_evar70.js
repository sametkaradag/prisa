function query(filter, tableName) {
  return `
    SELECT DISTINCT
      FARM_FINGERPRINT(LOWER(TRIM(post_evar70))) AS id,
      post_evar70 AS value
    FROM ${tableName}
    WHERE post_evar70 IS NOT NULL
    ${filter}
  `;
}

module.exports = { query };
