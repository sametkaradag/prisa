function query(filter, tableName) {
  return `
    SELECT DISTINCT
      FARM_FINGERPRINT(LOWER(TRIM(first_hit_pagename))) AS id,
      first_hit_pagename AS value
    FROM ${tableName}
    WHERE first_hit_pagename IS NOT NULL
    ${filter}
  `;
}

module.exports = { query };
