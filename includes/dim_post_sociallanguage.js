function query(filter, tableName) {
  return `
    SELECT DISTINCT
      FARM_FINGERPRINT(LOWER(TRIM(post_sociallanguage))) AS id,
      post_sociallanguage AS value
    FROM ${tableName}
    WHERE post_sociallanguage IS NOT NULL
    ${filter}
  `;
}

module.exports = { query };
