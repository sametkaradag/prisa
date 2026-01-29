function query(filter, tableName) {
  return `
    SELECT DISTINCT
      FARM_FINGERPRINT(LOWER(TRIM(post_tnt_action))) AS id,
      post_tnt_action AS value
    FROM ${tableName}
    WHERE post_tnt_action IS NOT NULL
    ${filter}
  `;
}

module.exports = { query };
