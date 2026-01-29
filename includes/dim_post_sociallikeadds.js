function query(filter, tableName) {
  return `
    SELECT DISTINCT
      FARM_FINGERPRINT(LOWER(TRIM(post_sociallikeadds))) AS id,
      post_sociallikeadds AS value
    FROM ${tableName}
    WHERE post_sociallikeadds IS NOT NULL
    ${filter}
  `;
}

module.exports = { query };
