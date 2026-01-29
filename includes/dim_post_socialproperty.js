function query(filter, tableName) {
  return `
    SELECT DISTINCT
      FARM_FINGERPRINT(LOWER(TRIM(post_socialproperty))) AS id,
      post_socialproperty AS value
    FROM ${tableName}
    WHERE post_socialproperty IS NOT NULL
    ${filter}
  `;
}

module.exports = { query };
