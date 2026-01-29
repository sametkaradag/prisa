function query(filter, tableName) {
  return `
    SELECT DISTINCT
      FARM_FINGERPRINT(LOWER(TRIM(mobilerelaunchcampaignsource))) AS id,
      mobilerelaunchcampaignsource AS value
    FROM ${tableName}
    WHERE mobilerelaunchcampaignsource IS NOT NULL
    ${filter}
  `;
}

module.exports = { query };
