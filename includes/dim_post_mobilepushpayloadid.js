function query(filter, tableName) {
  return `
    SELECT DISTINCT
      FARM_FINGERPRINT(LOWER(TRIM(post_mobilepushpayloadid))) AS id,
      post_mobilepushpayloadid AS value
    FROM ${tableName}
    WHERE post_mobilepushpayloadid IS NOT NULL
    ${filter}
  `;
}

module.exports = { query };
