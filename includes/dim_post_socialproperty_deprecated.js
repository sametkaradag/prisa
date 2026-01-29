function query(filter, tableName) {
  return `
    SELECT DISTINCT
      FARM_FINGERPRINT(LOWER(TRIM(post_socialproperty_deprecated))) AS id,
      post_socialproperty_deprecated AS value
    FROM ${tableName}
    WHERE post_socialproperty_deprecated IS NOT NULL
    ${filter}
  `;
}

module.exports = { query };
