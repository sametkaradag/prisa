function query(filter, tableName) {
  return `
    SELECT DISTINCT
      FARM_FINGERPRINT(LOWER(TRIM(post_mobilecampaigncontent))) AS id,
      post_mobilecampaigncontent AS value
    FROM ${tableName}
    WHERE post_mobilecampaigncontent IS NOT NULL
    ${filter}
  `;
}

module.exports = { query };
