function query(filter, tableName) {
  return `
    SELECT DISTINCT
      FARM_FINGERPRINT(LOWER(TRIM(post_mobilecampaignterm))) AS id,
      post_mobilecampaignterm AS value
    FROM ${tableName}
    WHERE post_mobilecampaignterm IS NOT NULL
    ${filter}
  `;
}

module.exports = { query };
