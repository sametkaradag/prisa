function query(filter, tableName) {
  return `
    SELECT DISTINCT
      FARM_FINGERPRINT(LOWER(TRIM(post_evar116))) AS id,
      post_evar116 AS value
    FROM ${tableName}
    WHERE post_evar116 IS NOT NULL
    ${filter}
  `;
}

module.exports = { query };
