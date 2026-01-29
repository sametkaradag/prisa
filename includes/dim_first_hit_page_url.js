function query(filter, tableName) {
  return `
    SELECT DISTINCT
      FARM_FINGERPRINT(LOWER(TRIM(first_hit_page_url))) AS id,
      first_hit_page_url AS value
    FROM ${tableName}
    WHERE first_hit_page_url IS NOT NULL
    ${filter}
  `;
}

module.exports = { query };
