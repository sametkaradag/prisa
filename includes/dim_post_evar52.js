function query(filter, tableName) {
  return `
    SELECT DISTINCT
      FARM_FINGERPRINT(LOWER(TRIM(post_evar52))) AS id,
      post_evar52 AS value
    FROM ${tableName}
    WHERE post_evar52 IS NOT NULL
    ${filter}
  `;
}

module.exports = { query };
