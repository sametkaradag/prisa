function query(filter, tableName) {
  return `
    SELECT DISTINCT
      FARM_FINGERPRINT(LOWER(TRIM(tnt_post_vista))) AS id,
      tnt_post_vista AS value
    FROM ${tableName}
    WHERE tnt_post_vista IS NOT NULL
    ${filter}
  `;
}

module.exports = { query };
