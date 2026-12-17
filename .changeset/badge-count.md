---
'@jamesjholee/calibrated-react': minor
---

Add a `count` prop to Badge. It shows a bare number, shortens large values (1.2K, 12K, 1.2M)
rounding down, caps at an optional `max` ("99+"), and gives screen readers the full number
followed by the badge's children. Export the `formatCount` helper it uses.
