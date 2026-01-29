function query(filter, tableName) {
  return `
    SELECT DISTINCT
      FARM_FINGERPRINT(LOWER(TRIM(mobilerelaunchcampaignmedium))) AS id,
      mobilerelaunchcampaignmedium AS value
    FROM ${tableName}
    WHERE mobilerelaunchcampaignmedium IS NOT NULL
    ${filter}
  `;
}

module.exports = { query };
