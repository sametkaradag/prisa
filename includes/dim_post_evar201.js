function query(filter, tableName) {
  return `
    SELECT DISTINCT
      FARM_FINGERPRINT(LOWER(TRIM(post_evar201))) AS id,
      post_evar201 AS value
    FROM ${tableName}
    WHERE post_evar201 IS NOT NULL
    ${filter}
  `;
}

module.exports = { query };
