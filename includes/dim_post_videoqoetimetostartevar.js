function query(filter, tableName) {
  return `
    SELECT DISTINCT
      FARM_FINGERPRINT(LOWER(TRIM(post_videoqoetimetostartevar))) AS id,
      post_videoqoetimetostartevar AS value
    FROM ${tableName}
    WHERE post_videoqoetimetostartevar IS NOT NULL
    ${filter}
  `;
}

module.exports = { query };
