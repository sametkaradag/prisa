function query(filter, tableName) {
  return `
    SELECT DISTINCT
      FARM_FINGERPRINT(LOWER(TRIM(post_clickmaplinkbyregion))) AS id,
      post_clickmaplinkbyregion AS value
    FROM ${tableName}
    WHERE post_clickmaplinkbyregion IS NOT NULL
    ${filter}
  `;
}

module.exports = { query };
