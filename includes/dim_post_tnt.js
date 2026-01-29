function query(filter, tableName) {
  return `
    SELECT DISTINCT
      FARM_FINGERPRINT(LOWER(TRIM(post_tnt))) AS id,
      post_tnt AS value
    FROM ${tableName}
    WHERE post_tnt IS NOT NULL
    ${filter}
  `;
}

module.exports = { query };
