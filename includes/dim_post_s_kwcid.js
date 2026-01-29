function query(filter, tableName) {
  return `
    SELECT DISTINCT
      FARM_FINGERPRINT(LOWER(TRIM(post_s_kwcid))) AS id,
      post_s_kwcid AS value
    FROM ${tableName}
    WHERE post_s_kwcid IS NOT NULL
    ${filter}
  `;
}

module.exports = { query };
