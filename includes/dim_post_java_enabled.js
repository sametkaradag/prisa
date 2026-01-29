function query(filter, tableName) {
  return `
    SELECT DISTINCT
      FARM_FINGERPRINT(LOWER(TRIM(post_java_enabled))) AS id,
      post_java_enabled AS value
    FROM ${tableName}
    WHERE post_java_enabled IS NOT NULL
    ${filter}
  `;
}

module.exports = { query };
