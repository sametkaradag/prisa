function query(filter, tableName) {
  return `
    SELECT DISTINCT
      FARM_FINGERPRINT(LOWER(TRIM(post_mobilecampaignmedium))) AS id,
      post_mobilecampaignmedium AS value
    FROM ${tableName}
    WHERE post_mobilecampaignmedium IS NOT NULL
    ${filter}
  `;
}

module.exports = { query };
