function query(filter, tableName) {
  return `
    SELECT DISTINCT
      FARM_FINGERPRINT(LOWER(TRIM(mobilerelaunchcampaigntrackingcode.name))) AS id,
      mobilerelaunchcampaigntrackingcode.name AS value
    FROM ${tableName}
    WHERE mobilerelaunchcampaigntrackingcode.name IS NOT NULL
    ${filter}
  `;
}

module.exports = { query };
