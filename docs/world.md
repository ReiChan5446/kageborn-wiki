# World and travel

Press **M** to open or close the minimap. Choose **Pin location**, select your destination and follow the arrow above the map. Press **F** when the entrance prompt appears.

## World atlas

Pick a village to see its gate by day or night. Select a tile or enter coordinates to see the region, weather and mission quadrant below the X and Y fields. This guide reveals the default map, including places you may still have under fog in game.

<div class="travel-atlas" data-atlas>
<div class="travel-tabs">
<button type="button" id="kazan" data-town="kazan" data-x="103" data-y="102" data-area="Enkai" data-weather="Ash"><img src="../assets/maps/kazan-color.png" alt="">Kazan</button>
<button type="button" id="mizumi" data-town="mizumi" data-x="144" data-y="111" data-area="Suiren" data-weather="Rain"><img src="../assets/maps/mizumi-color.png" alt="">Mizumi</button>
<button type="button" id="kazehara" data-town="kazehara" data-x="106" data-y="135" data-area="Kazen" data-weather="Wind"><img src="../assets/maps/kazehara-color.png" alt="">Kazehara</button>
<button type="button" id="iwayama" data-town="iwayama" data-x="137" data-y="144" data-area="Iwagane" data-weather="Mist"><img src="../assets/maps/iwayama-color.png" alt="">Iwayama</button>
</div>
<div class="travel-layout">
<div class="travel-board">
<img src="../assets/maps/atlas.webp" width="1250" height="1250" alt="World terrain with snowy peaks in the north and the river winding along the south">
<canvas width="1250" height="1250" aria-hidden="true"></canvas>
<i hidden></i>
</div>
<div class="travel-panel">
<div class="travel-title"><strong data-name>Kazan</strong><button type="button" data-light aria-pressed="false">Night view</button></div>
<img data-scene src="../assets/maps/kazan-day.webp" alt="Kazan gate by day" width="720" height="432">
<div data-info>Enkai · Ash</div>
<div class="travel-xy"><label>X <input type="number" min="0" max="249" value="103"></label><label>Y <input type="number" min="0" max="249" value="102"></label></div>
<output aria-live="polite"></output>
</div>
</div>
<div class="travel-options"><label><input type="checkbox" checked data-zones> Region borders</label><label><input type="checkbox" data-quarters> Mission quadrants</label></div>
</div>

The world spans **250 × 250 tiles**. East increases X and south increases Y. Each village interior has its own **20 × 20** grid. Coordinates inside the walls start over at zero.

## Find a village

Each entrance covers four tiles. Aim for any X and Y in the same row of this table.

| Village | Region | X | Y | Quadrant |
| --- | --- | --- | --- | --- |
| Kazan | Enkai | 103–104 | 102–103 | Northwest |
| Mizumi | Suiren | 144–145 | 111–112 | Northeast |
| Kazehara | Kazen | 106–107 | 135–136 | Southwest |
| Iwayama | Iwagane | 137–138 | 144–145 | Southeast |

**Walking to Kazan?** Pin **X 103, Y 102**. Approach from the road below the gate. If you reach the wall from the north, walk around it. The village artwork covers five tiles across and five down, with a blocked 3 × 3 centre. The roofs are visible well before you can enter.

Wait for **Enter Kazan** before pressing **F**. The village name under Landmark alone doesn't mean you're standing on an entrance. Citizens can enter their own and allied villages. A rogue may see **Join** instead. Inside a village, **Exit** walks you to the nearest gate. Choose **N**, **E**, **S** or **W** for a particular gate. Press **F** at an exit or select the exit action. You can cancel the walk.

!!! warning "Village access and combat"
    Being allowed inside a village doesn't prevent an eligible player on your tile from attacking or robbing you. Check the [Rank D protection rules](pvp.md).

## Read the map

**Landmark**, **Area** and **Subzone** answer different questions. At the Kazan gate, the landmark is **Kazan**, the region is **Enkai** and the smaller district is **Kazan Approach**. The ash icon describes Enkai’s weather. The sun or moon beside Game time shows the world’s day or night cycle.

Drag the main map to look ahead. Press **Center** to return to your avatar, or start walking to resume following it. Use **Travel view** when you need the numbered edges.

### Minimap controls

| Control | When to use it |
| --- | --- |
| Current view | Match the minimap to the area on screen and find your avatar. |
| Nearby | Inspect the surrounding 50 × 50 tiles on the world map. |
| All map | Find distant destinations. Zoom in or out with **+** and **−**. |
| Center | Resume following your character after panning. |
| Pin location | Select a tile to display a direction and distance. **Move pin** changes the target. |
| Zones & landmarks | Show discovered areas and landmark markers. Enable **Subzones** to see smaller districts. |
| Grid | Check tile boundaries when lining up a route. |

The pin measures direct grid distance, so a river or a wall can make the walk longer. A pin won't move your character or complete a checkpoint.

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

## Scout and exploration

**Village** appears in the menu only while you are inside a village. Open **World → Combat** for sparring. Scout keeps Attack and Rob beside the character’s name, SF and location. A green portrait border marks an ally. The symbol identifies the village.

Read locations from **world → region → zone → district → landmark**. A village is a landmark. Check the weather icon for local conditions. In a dungeon, explored tiles can stay visible or fade back into fog when you move away, depending on the map.


Check **Scout** before stepping onto an occupied tile. Outside a village, the vision label tells you how far you can see. Inside, **Entire village** covers that interior. Select a portrait to inspect a profile. Distance and Strength Factor (SF) help you compare nearby characters. Seeing someone in Scout doesn’t guarantee that you can attack them.


As you discover areas, their names and boundaries become available on your map. If a district is missing, visit it and turn on both zone layers. You can change the minimap diamond, avatar halo and player display limit for closed maps in the map settings.

[Village guide](villages.md) · [Mission routes](missions.md) · [Rank exams](exams.md)



## Region directory

The weather shown here is the default for each region. Select a region to see the names of its smaller districts.

<div class="travel-directory">
<details><summary><i style="background:#57a778"></i>Aoba<small>Clear</small></summary><p>Old growth and shaded crossroads.<br><small>Boughcross, Cedar Foothills, Greenheart Grove</small></p></details>
<details><summary><i style="background:#43968a"></i>Asagiri<small>Mist</small></summary><p>Eastern woods beyond the reed marshes.<br><small>Dawnmist Hollow, Mistfall Bluff</small></p></details>
<details><summary><i style="background:#ee8867"></i>Enkai<small>Ash</small></summary><p>Caldera slopes and red maples.<br><small>Ashfall Hollow, Cinderwood, Ember Caldera, Kazan Approach, Obsidian Rise</small></p></details>
<details><summary><i style="background:#76ab56"></i>Hinoki<small>Clear</small></summary><p>Cedar groves along the southern bank</p></details>
<details><summary><i style="background:#c59770"></i>Iwagane<small>Mist</small></summary><p>Wooded crags and stone terraces.<br><small>Iwayama Heights, Ochre Crags, Scree Valley, Slate Pass, Splitstone Ridge</small></p></details>
<details><summary><i style="background:#c2da88"></i>Kazen<small>Wind</small></summary><p>Wind-carved grasslands.<br><small>Kazehara Downs, Petal Fields, Whispergrass Steppe</small></p></details>
<details><summary><i style="background:#c4b887"></i>Kiriha<small>Wind</small></summary><p>Windward foothills between the southern dunes and eastern forests</p></details>
<details><summary><i style="background:#df965a"></i>Kohaku<small>Heat</small></summary><p>Amber dunes on the far side of the southern pass</p></details>
<details><summary><i style="background:#71b67c"></i>Komorebi<small>Clear</small></summary><p>Wooded valleys north and west of the volcanic chain</p></details>
<details><summary><i style="background:#549ae6"></i>Nagare<small>Rain</small></summary><p>Southern river, floodplain and braided channels</p></details>
<details><summary><i style="background:#6ed2c7"></i>Shiranui<small>Fog</small></summary><p>Tidal flats and sheltered inlets.<br><small>Glasswater Reach, Mirror Inlet</small></p></details>
<details><summary><i style="background:#cadbef"></i>Shiro<small>Snow</small></summary><p>Snowfields at the river source</p></details>
<details><summary><i style="background:#93a5b2"></i>Sugimine<small>Mist</small></summary><p>Cedar passes and rocky ridges below the northern snowline.<br><small>Frostpine Spur, Pinecrest Saddle</small></p></details>
<details><summary><i style="background:#65b8dc"></i>Suiren<small>Rain</small></summary><p>Rain-fed delta and reed beds.<br><small>Lotus Narrows, Mizumi Banks, Reedwater Fen</small></p></details>
<details><summary><i style="background:#ebc372"></i>Suna<small>Heat</small></summary><p>Dunes in the mountain rain shadow.<br><small>Amber Flats, Sunveil Dunes</small></p></details>
</div>
