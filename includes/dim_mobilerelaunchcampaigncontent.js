function query(filter, tableName) {
  return `
    SELECT DISTINCT
      FARM_FINGERPRINT(LOWER(TRIM(mobilerelaunchcampaigncontent))) AS id,
      mobilerelaunchcampaigncontent AS value
    FROM ${tableName}
    WHERE mobilerelaunchcampaigncontent IS NOT NULL
    ${filter}
  `;
}

module.exports = { query };
