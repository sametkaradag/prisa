function query(filter, tableName) {
  return `
    SELECT DISTINCT
      FARM_FINGERPRINT(LOWER(TRIM(post_videocampaign))) AS id,
      post_videocampaign AS value
    FROM ${tableName}
    WHERE post_videocampaign IS NOT NULL
    ${filter}
  `;
}

module.exports = { query };
