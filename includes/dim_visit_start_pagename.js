function query(filter, tableName) {
  return `
    SELECT DISTINCT
      FARM_FINGERPRINT(LOWER(TRIM(visit_start_pagename))) AS id,
      visit_start_pagename AS value
    FROM ${tableName}
    WHERE visit_start_pagename IS NOT NULL
    ${filter}
  `;
}

module.exports = { query };
