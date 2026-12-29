---
order: 0
title: Basic
---

`activeHref` is the current path. `#/projects/42` makes **Projects** active because its
`href` is a prefix of the path; **Dashboard** (`#/`) matches only exactly. **Reports** has no
`href`, so it is plain text. Click a link: `interceptNavigation` stops the page load and
`(navigate)` updates the path, the way a router would.
