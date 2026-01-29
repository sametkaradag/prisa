function query(filter, tableName) {
  return `
    SELECT DISTINCT
      FARM_FINGERPRINT(LOWER(TRIM(post_evar177))) AS id,
      post_evar177 AS value
    FROM ${tableName}
    WHERE post_evar177 IS NOT NULL
    ${filter}
  `;
}

module.exports = { query };
