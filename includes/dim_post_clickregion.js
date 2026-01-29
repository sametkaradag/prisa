function query(filter, tableName) {
  return `
    SELECT DISTINCT
      FARM_FINGERPRINT(LOWER(TRIM(post_clickregion))) AS id,
      post_clickregion AS value
    FROM ${tableName}
    WHERE post_clickregion IS NOT NULL
    ${filter}
  `;
}

module.exports = { query };
