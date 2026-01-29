function query(filter, tableName) {
  return `
    SELECT DISTINCT
      FARM_FINGERPRINT(LOWER(TRIM(post_videodaypart))) AS id,
      post_videodaypart AS value
    FROM ${tableName}
    WHERE post_videodaypart IS NOT NULL
    ${filter}
  `;
}

module.exports = { query };
