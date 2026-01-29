function query(filter, tableName) {
  return `
    SELECT DISTINCT
      FARM_FINGERPRINT(LOWER(TRIM(post_evar80))) AS id,
      post_evar80 AS value
    FROM ${tableName}
    WHERE post_evar80 IS NOT NULL
    ${filter}
  `;
}

module.exports = { query };
