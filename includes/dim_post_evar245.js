function query(filter, tableName) {
  return `
    SELECT DISTINCT
      FARM_FINGERPRINT(LOWER(TRIM(post_evar245))) AS id,
      post_evar245 AS value
    FROM ${tableName}
    WHERE post_evar245 IS NOT NULL
    ${filter}
  `;
}

module.exports = { query };
