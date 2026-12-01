# Granny Theft Auto: Episode One, Cowes

A third-person open-town action game set in Cowes, Isle of Wight. It runs in the browser as a single HTML file using Three.js (r128, loaded from cdnjs).

Open `index.html` in a browser (or serve the folder), then press play. It works with keyboard and mouse, and with touch controls on phones and tablets.

## Missions
1. **Wheels of Fortune**: steal the mobility scooter on the Parade.
2. **Battered**: drive up the High Street to The Codfather chippy for Stanley's pistol.
3. **Squadron Boys**: take out the yacht gang on Fountain Quay.
4. **Heat on the High Street**: lose the police.
5. **Over the Water**: reach the Floating Bridge to East Cowes.

## Landmarks
Cowes Castle with its starting cannons, the Parade with Cowes Week bunting, Fountain Quay and the fast ferry, the High Street, Northwood Park and House, the church, the Hammerhead crane, marina pontoons on the Medina, the Floating Bridge, and the Union Flag shed doors in East Cowes. The town layout is simplified so it plays well.

## ASCII mode
Press **T** in game (or the **ASC** button on touch screens), or choose **Play in ASCII** on the title screen. A shader turns every character cell of the screen into a coloured text glyph: rippling `~≈` water, `,'";` grass, drifting specks in the sky, and a brightness ramp ` .,:-=+*oO#@` for everything else.

`ascii.html` is the same game with ASCII mode on by default. It is generated from `index.html`, so edit `index.html` and regenerate it:

```
sed 's/const ASCII_DEFAULT = false;/const ASCII_DEFAULT = true;/; s/<title>Granny Theft Auto<\/title>/<title>Granny Theft Auto ASCII<\/title>/' index.html > ascii.html
```
