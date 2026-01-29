function query(filter, tableName) {
  return `
    SELECT DISTINCT
      FARM_FINGERPRINT(LOWER(TRIM(post_mobilemessageid.dest))) AS id,
      post_mobilemessageid.dest AS value
    FROM ${tableName}
    WHERE post_mobilemessageid.dest IS NOT NULL
    ${filter}
  `;
}

module.exports = { query };
