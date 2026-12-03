# Granny Theft Auto: progress update

3 December 2026. **Episode One (Cowes) is finished, merged and live at https://granny-theft-auto.vercel.app.**

## Done

| Date | What | Where |
| --- | --- | --- |
| 3 Dec 2026 | README links to the live game | PR #2, merged |
| 3 Dec 2026 | Deployed to Vercel as a static site (production) | Project `granny-theft-auto` |
| 3 Dec 2026 | Repository renamed from `test1` to `GTA` | https://github.com/dhedwards/GTA |
| 3 Dec 2026 | ASCII render mode removed; game back to 3D only | PR #1 |
| 3 Dec 2026 | Episode One merged to `master` | PR #1 |
| 2 Dec 2026 | Ten alternate game styles added to the design doc | Design doc |
| 1 Dec 2026 | ASCII render mode added (later removed) | PR #1 |
| 1 Dec 2026 | Episode One built: five missions, traffic, police, touch controls | PR #1 |
| 1 Dec 2026 | Design doc started: map, mission flow, future episodes | Design doc |

## Episode One at a glance

- Third-person 3D game in one HTML file, using Three.js.
- Five missions: steal the scooter, collect the pistol from The Codfather, beat the Squadron Boys on Fountain Quay, lose the police, escape on the Floating Bridge.
- Traffic drives on the left; pedestrians flee; wanted level of 0 to 5 stars.
- Works with keyboard and mouse, or touch controls on phones.
- Tested in a headless browser: all five missions complete with no errors, on desktop and phone layouts. Not yet tested for frame rate on a real phone.

## Outstanding

- Vercel isn't set to redeploy automatically when `master` changes: merging PR #2 didn't trigger a deployment.
- The separate "Granny Theft Auto ASCII" artifact page is still published.
- Next build not chosen yet. See [plan.md](plan.md).
