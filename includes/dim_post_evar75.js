function query(filter, tableName) {
  return `
    SELECT DISTINCT
      FARM_FINGERPRINT(LOWER(TRIM(post_evar75))) AS id,
      post_evar75 AS value
    FROM ${tableName}
    WHERE post_evar75 IS NOT NULL
    ${filter}
  `;
}

module.exports = { query };
