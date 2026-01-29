function query(filter, tableName) {
  return `
    SELECT DISTINCT
      FARM_FINGERPRINT(LOWER(TRIM(post_event_list))) AS id,
      post_event_list AS value
    FROM ${tableName}
    WHERE post_event_list IS NOT NULL
    ${filter}
  `;
}

module.exports = { query };
