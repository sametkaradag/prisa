function query(filter, tableName) {
  return `
    SELECT DISTINCT
      FARM_FINGERPRINT(LOWER(TRIM(post_mobileresolution))) AS id,
      post_mobileresolution AS value
    FROM ${tableName}
    WHERE post_mobileresolution IS NOT NULL
    ${filter}
  `;
}

module.exports = { query };
