function query(filter, tableName) {
  return `
    SELECT DISTINCT
      FARM_FINGERPRINT(LOWER(TRIM(clickmapregion))) AS id,
      clickmapregion AS value
    FROM ${tableName}
    WHERE clickmapregion IS NOT NULL
    ${filter}
  `;
}

module.exports = { query };
