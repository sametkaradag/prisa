function query(filter, tableName) {
  return `
    SELECT DISTINCT
      FARM_FINGERPRINT(LOWER(TRIM(post_mc_audiences))) AS id,
      post_mc_audiences AS value
    FROM ${tableName}
    WHERE post_mc_audiences IS NOT NULL
    ${filter}
  `;
}

module.exports = { query };
