function query(filter, tableName) {
  return `
    SELECT DISTINCT
      FARM_FINGERPRINT(LOWER(TRIM(post_mobilecampaignname))) AS id,
      post_mobilecampaignname AS value
    FROM ${tableName}
    WHERE post_mobilecampaignname IS NOT NULL
    ${filter}
  `;
}

module.exports = { query };
