function query(filter, tableName) {
  return `
    SELECT DISTINCT
      FARM_FINGERPRINT(LOWER(TRIM(post_mobilemessagepushpayloadid.name))) AS id,
      post_mobilemessagepushpayloadid.name AS value
    FROM ${tableName}
    WHERE post_mobilemessagepushpayloadid.name IS NOT NULL
    ${filter}
  `;
}

module.exports = { query };
