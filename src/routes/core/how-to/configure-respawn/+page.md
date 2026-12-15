---
title: "Configure Respawn"
---

Multiverse can control where players respawn after dying, using a mix of per-world properties (in `worlds.yml`) and global options (in `config.yml`).

## How respawn works

When a player dies in a world managed by Multiverse, the respawn location is decided in three steps. Players who die in a world Multiverse does not manage are not affected.

### Step 1: Bed or respawn anchor

If the player has a valid bed and the world they died in has [`bed-respawn`](/core/fundamentals/world-properties#Bed-Respawn) enabled, they respawn at their bed. **Steps 2 and 3 are skipped.**

The same applies to respawn anchors with [`anchor-respawn`](/core/fundamentals/world-properties#Anchor-Respawn).

:::note[Note]
Multiverse does not check which world the bed or anchor is in. A player only has one respawn point across the whole server, so with `bed-respawn` enabled, dying in `creative` can send them back to a bed in `survival`. To keep separate respawn points per world or group, use [Multiverse-Inventories](/inventories/) with the [`bed_spawn`](/inventories/reference/shares-list) share.
:::

### Step 2: Pick the respawn world

Multiverse uses the **first** row that matches the world the player died in:

| Condition | Respawn world |
|---|---|
| Valid [`respawn-world`](/core/fundamentals/world-properties#Respawn-World) is set | That configured world |
| It is a nether or end world, and `default-respawn-in-overworld` is `true` | The [linked overworld](#Linked-overworld) |
| `default-respawn-within-same-world` is `true` | The same world as death |
| None of the above | Multiverse stops here, and the server (or another plugin) decides |

If the matched row's world does not exist or is not loaded, Multiverse logs a warning and stops. It does **not** fall through to the next row.

### Step 3: Pick the location in that world

| `enforce-respawn-at-world-spawn` | Location |
|---|---|
| `true` (default) | Always the respawn world's spawn, as set with [`/mv setspawn`](/core/fundamentals/commands-usage#Set-Spawn-Command) |
| `false` | The server's respawn location (e.g. from `/spawnpoint`) if it is in the respawn world, otherwise the respawn world's spawn |

When respawning at the world's spawn, players are spread around it by the [respawn radius](#Respawn-radius).

### Example

With the default config, a player without a bed dies in `survival_nether`:

1. No bed or anchor, so continue.
2. No `respawn-world` is set and it is a nether world, so the respawn world is `survival`.
3. `enforce-respawn-at-world-spawn` is `true`, so they respawn around `survival`'s spawn.


:::warning[Warning]
Other plugins can still change the respawn location after Multiverse. If respawn is not behaving as configured, see [Player respawning in the wrong world/location](/core/reference/faq#Player-respawning-in-the-wrong-world-location!).
:::

## Setting a respawn world

Set where players respawn after dying in a world:

```
/mv modify <death-world> set respawn-world <respawn-world>
```

For example, to respawn in `hub` after dying in `survival`:

```
/mv modify survival set respawn-world hub
```

To remove it and go back to the `config.yml` defaults:

```
/mv modify survival reset respawn-world
```

Use the world name (e.g. `world_nether`), as shown with [`/mv list --raw`](/core/fundamentals/commands-usage#List-Command). Since v5.7, the namespaced key (e.g. `minecraft:the_nether`) is also accepted. World aliases are not accepted. Matching is not case-sensitive.

An empty value (`''`), `null`, or a missing `respawn-world` all mean the same thing: no respawn world is set, so the `config.yml` defaults below are used. If the value names a world that does not exist or is not loaded, Multiverse logs a warning and leaves the respawn location to the server.

## Config options

These options live under the `spawn` section of [`config.yml`](/core/reference/configuration-file). Change them in-game with `/mv config <option> <value>`.

| Option | Default | Description |
|---|---|---|
| `default-respawn-in-overworld` | `true` | When no `respawn-world` is set, players dying in a nether or end world respawn in the [linked overworld](#Linked-overworld). Takes priority over `default-respawn-within-same-world`. |
| `default-respawn-within-same-world` | `true` | When no `respawn-world` is set, players respawn in the world they died in. |
| `enforce-respawn-at-world-spawn` | `true` | Always respawn at the respawn world's spawn. When `false`, a respawn location already in that world (e.g. from `/spawnpoint`) is kept. |
| `apply-respawn-radius` | `true` | Spread players around the world's spawn using the `respawn_radius` game rule. See [Respawn radius](#Respawn-radius). |

The world properties `bed-respawn` and `anchor-respawn` (both `true` by default) are set per world with `/mv modify`.

### Vanilla-like respawn (default)

No changes needed. Players respawn at their bed or anchor if they have one, nether and end deaths go to the linked overworld, and all other deaths respawn around the spawn of the same world.

### Respawn everyone at a hub

Set `respawn-world` on each world players can die in:

```
/mv modify survival set respawn-world hub
/mv modify survival_nether set respawn-world hub
/mv modify survival_the_end set respawn-world hub
```

To also ignore beds and anchors, disable them on each of those worlds:

```
/mv modify survival set bed-respawn false
/mv modify survival set anchor-respawn false
```

### Keep `/spawnpoint` or plugin-set spawns

Let players keep a custom respawn point as long as it is in the respawn world:

```
/mv config enforce-respawn-at-world-spawn false
```

For example, with `default-respawn-within-same-world` enabled, a player who dies in `survival` (with no `respawn-world` set) respawns at:

| Player's respawn point | Respawns at |
|---|---|
| `/spawnpoint` in `survival` | That `/spawnpoint` |
| Bed or anchor in `survival`, even with `bed-respawn` or `anchor-respawn` set to `false` | That bed or anchor |
| Any respawn point in another world | `survival`'s spawn |
| None, and `survival` is the main world in `server.properties` | The server's default spawn in `survival` |
| None, and `survival` is any other world | `survival`'s spawn |

The server's respawn point is used only if it is already in the respawn world. Otherwise, the respawn world's spawn is used.

### Let another plugin handle respawn

Turn off both defaults and leave `respawn-world` unset on all worlds:

```
/mv config default-respawn-in-overworld false
/mv config default-respawn-within-same-world false
```

Multiverse will still apply any `respawn-world` you do set. On worlds without one, `bed-respawn` and `anchor-respawn` have no effect, since Multiverse leaves the respawn location untouched.

## Respawn radius

Players respawning at a world's spawn are spread to a random safe spot around it, like in vanilla. The distance is set per world by the `respawn_radius` game rule (`spawnRadius` before 1.21.11):

```
/mv gamerule set respawn_radius 20 survival
```

Players respawn exactly at the spawn if the radius is `0`, the world's game mode is adventure, or the world has no sky light (e.g. the nether and the end).

To always respawn exactly at the world's spawn, turn it off:

```
/mv config apply-respawn-radius false
```

## Linked overworld

`default-respawn-in-overworld` finds the overworld from the nether or end world's name, using the `world-name-format` options in `config.yml`:

```yaml
world:
  world-name-format:
    nether: '%overworld%_nether'
    end: '%overworld%_the_end'
```

With the defaults, `survival_nether` and `survival_the_end` both link to `survival`. If your worlds use a different naming scheme, such as `nether_survival`, update the format to match:

```
/mv config nether-world-name-format nether_%overworld%
```

If no matching overworld exists or it is not loaded, Multiverse logs a warning and leaves the respawn location to the server.

### Setting the overworld manually

If a nether or end world doesn't follow a naming pattern, or you want it linked to a different overworld, set its `respawn-world` manually. This always takes priority over the automatic link:

```
/mv modify <nether-or-end-world> set respawn-world <overworld>
```

For example, to link `skyblock_end` to `skyblock_lobby`:

```
/mv modify skyblock_end set respawn-world skyblock_lobby
```

## Leaving the End

Minecraft treats leaving the End through the exit portal as a **respawn**, not a portal teleport. The same rules above apply, so with the default config:

- If the player has a bed (or respawn anchor) and `bed-respawn` (or `anchor-respawn`) is enabled on the end world, they go there.
- Otherwise they go to the spawn of the linked overworld, e.g. `survival_the_end` → `survival`.

To change where players go after leaving the End, set `respawn-world` on the end world:

```
/mv modify survival_the_end set respawn-world hub
```

This also changes where players respawn after dying in the End.

:::tip[Multiverse-NetherPortals]
If [Multiverse-NetherPortals](/netherportals/) is installed with [`handle-end-exit-respawn`](/netherportals/reference/configuration-file#handle-end-exit-respawn) enabled (Paper only), End exits follow NetherPortals' end links instead of `respawn-world`. A bed or respawn anchor is only kept if it is in the linked world (or its nether). If the end world has no link, Multiverse-Core's respawn settings apply. Deaths in the End always use Multiverse-Core's respawn settings.
:::
