function query(filter, tableName) {
  return `
    SELECT DISTINCT
      FARM_FINGERPRINT(LOWER(TRIM(post_mobiledevice))) AS id,
      post_mobiledevice AS value
    FROM ${tableName}
    WHERE post_mobiledevice IS NOT NULL
    ${filter}
  `;
}

module.exports = { query };
