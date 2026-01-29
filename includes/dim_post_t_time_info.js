function query(filter, tableName) {
  return `
    SELECT DISTINCT
      FARM_FINGERPRINT(LOWER(TRIM(post_t_time_info))) AS id,
      post_t_time_info AS value
    FROM ${tableName}
    WHERE post_t_time_info IS NOT NULL
    ${filter}
  `;
}

module.exports = { query };
