function query(filter, tableName) {
  return `
    SELECT DISTINCT
      FARM_FINGERPRINT(LOWER(TRIM(post_partner_plugins))) AS id,
      post_partner_plugins AS value
    FROM ${tableName}
    WHERE post_partner_plugins IS NOT NULL
    ${filter}
  `;
}

module.exports = { query };
