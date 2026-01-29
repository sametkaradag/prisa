function query(filter, tableName) {
  return `
    SELECT DISTINCT
      FARM_FINGERPRINT(LOWER(TRIM(post_videochannel))) AS id,
      post_videochannel AS value
    FROM ${tableName}
    WHERE post_videochannel IS NOT NULL
    ${filter}
  `;
}

module.exports = { query };
