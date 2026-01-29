function query(filter, tableName) {
  return `
    SELECT DISTINCT
      FARM_FINGERPRINT(LOWER(TRIM(first_hit_ref_domain))) AS id,
      first_hit_ref_domain AS value
    FROM ${tableName}
    WHERE first_hit_ref_domain IS NOT NULL
    ${filter}
  `;
}

module.exports = { query };
