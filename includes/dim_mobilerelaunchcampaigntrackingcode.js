function query(filter, tableName) {
  return `
    SELECT DISTINCT
      FARM_FINGERPRINT(LOWER(TRIM(mobilerelaunchcampaigntrackingcode))) AS id,
      mobilerelaunchcampaigntrackingcode AS value
    FROM ${tableName}
    WHERE mobilerelaunchcampaigntrackingcode IS NOT NULL
    ${filter}
  `;
}

module.exports = { query };
