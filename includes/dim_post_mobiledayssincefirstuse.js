function query(filter, tableName) {
  return `
    SELECT DISTINCT
      FARM_FINGERPRINT(LOWER(TRIM(post_mobiledayssincefirstuse))) AS id,
      post_mobiledayssincefirstuse AS value
    FROM ${tableName}
    WHERE post_mobiledayssincefirstuse IS NOT NULL
    ${filter}
  `;
}

module.exports = { query };
