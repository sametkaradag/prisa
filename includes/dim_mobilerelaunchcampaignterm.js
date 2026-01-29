function query(filter, tableName) {
  return `
    SELECT DISTINCT
      FARM_FINGERPRINT(LOWER(TRIM(mobilerelaunchcampaignterm))) AS id,
      mobilerelaunchcampaignterm AS value
    FROM ${tableName}
    WHERE mobilerelaunchcampaignterm IS NOT NULL
    ${filter}
  `;
}

module.exports = { query };
