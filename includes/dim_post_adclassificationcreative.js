function query(filter, tableName) {
  return `
    SELECT DISTINCT
      FARM_FINGERPRINT(LOWER(TRIM(post_adclassificationcreative))) AS id,
      post_adclassificationcreative AS value
    FROM ${tableName}
    WHERE post_adclassificationcreative IS NOT NULL
    ${filter}
  `;
}

module.exports = { query };
