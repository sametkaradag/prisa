function query(filter, tableName) {
  return `
    SELECT DISTINCT
      FARM_FINGERPRINT(LOWER(TRIM(post_mobilemessagepushpayloadid))) AS id,
      post_mobilemessagepushpayloadid AS value
    FROM ${tableName}
    WHERE post_mobilemessagepushpayloadid IS NOT NULL
    ${filter}
  `;
}

module.exports = { query };
