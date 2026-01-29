function query(filter, tableName) {
  return `
    SELECT DISTINCT
      FARM_FINGERPRINT(LOWER(TRIM(post_pagename_no_url))) AS id,
      post_pagename_no_url AS value
    FROM ${tableName}
    WHERE post_pagename_no_url IS NOT NULL
    ${filter}
  `;
}

module.exports = { query };
