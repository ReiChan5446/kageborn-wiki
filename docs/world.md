# World and travel

![Wilderness landscape](assets/landscapes/wilderness.webp){ .kb-banner }

The main world is **250 × 250 tiles**. Coordinates run from 0 to 249. Moving east increases X. Moving south increases Y. Each village has its own **20 × 20** interior with separate coordinates.

## Find a village

Select a village below to check its entrance coordinates. The four entrance areas each cover two tiles across and two down. The locator shows the world coordinates from the development map. It doesn't track players or reveal undiscovered terrain.

<div class="kb-locator" data-locator>
<div class="kb-compass" aria-label="World quadrants and village entrances">
<span>NW</span><span>NE</span><span>SW</span><span>SE</span>
<div class="kb-crosshair" hidden></div>
</div>
<div class="kb-controls">
<strong>World coordinates</strong>
<div class="kb-fields"><label>X <input type="number" min="0" max="249" value="103"></label><label>Y <input type="number" min="0" max="249" value="102"></label></div>
<output aria-live="polite"></output>
<div class="kb-village-buttons"></div>
<small>Choose a village or enter two whole numbers from 0 to 249.</small>
</div>
</div>

| Village | Region | X | Y | Quadrant |
| --- | --- | --- | --- | --- |
| Kazan | Enkai | 103–104 | 102–103 | Northwest |
| Mizumi | Suiren | 144–145 | 111–112 | Northeast |
| Kazehara | Kazen | 106–107 | 135–136 | Southwest |
| Iwayama | Iwagane | 137–138 | 144–145 | Southeast |

Approach the entrance and use the interaction offered for your affiliation. Citizens can enter their own and allied villages. A rogue may see **Join** instead. Inside a village, **Exit** walks you to the nearest gate. Choose **N**, **E**, **S** or **W** for a particular gate. Press **F** at an exit or select the exit action. You can cancel the walk.

!!! warning "Village access and combat"
    Being allowed inside a village doesn't prevent an eligible player on your tile from attacking or robbing you. Check the [Rank D protection rules](pvp.md).

## Read the map

| Control | When to use it |
| --- | --- |
| Current view | Match the minimap to the area on screen and find your avatar. |
| Nearby | Inspect the surrounding 50 × 50 tiles on the world map. |
| All map | Find distant destinations. Zoom in or out with **+** and **−**. |
| Center | Resume following your character after panning. |
| Pin location | Select a tile to display a direction and distance. **Move pin** changes the target. |
| Zones & landmarks | Show discovered areas and landmark markers. Enable **Subzones** to see smaller districts. |
| Grid | Check tile boundaries when lining up a route. |

Drag the map to look around. The pin measures direct grid distance, so a river or a wall can make the walk longer. A pin won't move your character or complete a checkpoint.

Use **W A S D**, the arrow keys or the numeric keypad to walk. For diagonals, use **Q** northwest, **E** northeast, **Z** southwest and **C** southeast. Click outside a text field before moving.

## Check in during a mission

Use the main world and stand outside a safe zone. A checkpoint asks for a **quadrant**, which can contain several named regions. The dividing lines are X = 125 and Y = 125.

| Quadrant | X | Y |
| --- | --- | --- |
| Northwest | 0–124 | 0–124 |
| Northeast | 125–249 | 0–124 |
| Southwest | 0–124 | 125–249 |
| Southeast | 125–249 | 125–249 |

For example, **124, 125** is southwest. One step east to **125, 125** puts you in the southeast if the tile is walkable. Open **Missions** and press **Check in** for each stop in order. **Wilderness** accepts any accessible outdoor tile outside a safe zone.

## Exploration

As you discover areas, their names and boundaries become available on your map. If a district is missing, visit it and turn on both zone layers. You can change the minimap diamond, avatar halo and player display limit for closed maps in the map settings.

[Village guide](villages.md) · [Mission routes](missions.md) · [Rank exams](exams.md)

<!-- region list -->

## Region directory

Expand the directory if you want to see the region names before discovering them in game. This index uses the default map.

<details class="kb-regions"><summary>15 regions and 27 subzones</summary>
<p><strong>Aoba</strong> · Old growth and shaded crossroads.<br><small>Boughcross, Cedar Foothills, Greenheart Grove</small></p>
<p><strong>Asagiri</strong> · Eastern woods beyond the reed marshes.<br><small>Dawnmist Hollow, Mistfall Bluff</small></p>
<p><strong>Enkai</strong> · Caldera slopes and red maples.<br><small>Ashfall Hollow, Cinderwood, Ember Caldera, Kazan Approach, Obsidian Rise</small></p>
<p><strong>Hinoki</strong> · Cedar groves along the southern bank</p>
<p><strong>Iwagane</strong> · Wooded crags and stone terraces.<br><small>Iwayama Heights, Ochre Crags, Scree Valley, Slate Pass, Splitstone Ridge</small></p>
<p><strong>Kazen</strong> · Wind-carved grasslands.<br><small>Kazehara Downs, Petal Fields, Whispergrass Steppe</small></p>
<p><strong>Kiriha</strong> · Windward foothills between the southern dunes and eastern forests</p>
<p><strong>Kohaku</strong> · Amber dunes on the far side of the southern pass</p>
<p><strong>Komorebi</strong> · Wooded valleys north and west of the volcanic chain</p>
<p><strong>Nagare</strong> · Southern river, floodplain and braided channels</p>
<p><strong>Shiranui</strong> · Tidal flats and sheltered inlets.<br><small>Glasswater Reach, Mirror Inlet</small></p>
<p><strong>Shiro</strong> · Snowfields at the river source</p>
<p><strong>Sugimine</strong> · Cedar passes and rocky ridges below the northern snowline.<br><small>Frostpine Spur, Pinecrest Saddle</small></p>
<p><strong>Suiren</strong> · Rain-fed delta and reed beds.<br><small>Lotus Narrows, Mizumi Banks, Reedwater Fen</small></p>
<p><strong>Suna</strong> · Dunes in the mountain rain shadow.<br><small>Amber Flats, Sunveil Dunes</small></p>
</details>
