function query(filter, tableName) {
  return `
    SELECT DISTINCT
      FARM_FINGERPRINT(LOWER(TRIM(post_mobilecampaignsource))) AS id,
      post_mobilecampaignsource AS value
    FROM ${tableName}
    WHERE post_mobilecampaignsource IS NOT NULL
    ${filter}
  `;
}

module.exports = { query };
