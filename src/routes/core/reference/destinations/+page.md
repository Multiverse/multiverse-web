---
title: "Destinations"
---

## Index
- [World Destinations](#World-Destinations)
- [Anchor Destinations](#Anchor-Destinations)
- [Exact Destinations](#Exact-Destinations)
- [Player Destinations](#Player-Destinations)
- [Cannon Destinations](#Cannon-Destinations)
- [Respawn Destinations](#Respawn-Destinations)
- [Bed Destinations](#Bed-Destinations) (deprecated)
- [Portal Destinations](#Portal-Destinations)

## Destination Permissions

Destinations require permissions to be teleported to using [`/mvtp`](/core/fundamentals/commands-usage/#Teleport-Command). By default you require `multiverse.teleport.self.<destination>` and `multiverse.teleport.self.<destination>.<world>`. This can be changed with the `use-finer-teleport-permissions` config option in [config.yml](/core/reference/configuration-file/) to only require the `multiverse.teleport.self.<destination>` permission. When migrating from MV4 to MV5 this option is set to `false` but for new installs of the plugin this is set to `true`.

## World Destinations

World destinations can be prefixed with a `w:` but it is not required unless you are including a direction. If no prefix is found for a destination, it is assumed to be a world. You can also add a direction to spawn a player in a world just like with portals.

### Examples

- `/mvtp world`
- `/mvtp w:world`
- `/mvtp w:world:se`

### Permissions

`multiverse.teleport.self.w`
`multiverse.teleport.other.w`

If finer permissions is enabled: `multiverse.teleport.self.w.<worldname>`

## Anchor Destinations

[Anchors](/core/how-to/manage-anchors/) should be used if you have a place you want to go frequently. Using the `/mv anchor set <name>` command to first create an [anchor](/core/how-to/manage-anchors/), then you can then use it in any command that takes a destination.

### Examples

`/mvtp a:myplace`

### Permissions

`multiverse.teleport.self.a`
`multiverse.teleport.other.a`

If finer permissions is enabled: `multiverse.teleport.self.a.<anchorname>`

## Exact Destinations

Exact destinations are useful if you know exactly where someone should spawn, but they're difficult to set, as that's a lot to type! Luckily, an easy way of setting an exact destination is by using: `/mvp modify destination e:@here` this will set the destination to an exact dest of your current location, **including where you are looking**. This is great if you want people to spawn looking at your awesome creations! Relative positions are also supported, so you can use `~,~1,~` to spawn a player one block above the current player's coordinates.

### Examples

`/mvtp e:world:0,0,0`  
`/mvtp e:world:0,0,0:0:0`
`/mvtp e:world:~,~,~`  
`/mvtp e:world:~,~1,~:0:0`

### Permissions

`multiverse.teleport.self.e`
`multiverse.teleport.other.e`

If finer permissions is enabled: `multiverse.teleport.self.e.<worldname>`

## Player Destinations

Player destinations are exactly what they sound like, they will always teleport you to a _specific_ player! If that player is not online, you will not teleport, or if you're using a portal, it will act as if it's inactive. If a player tries to teleport to themselves, nothing will happen.

### Examples

`/mvtp pl:fernferret`

### Permissions

`multiverse.teleport.self.pl`
`multiverse.teleport.other.pl`

If finer permissions is enabled: `multiverse.teleport.self.pl.<playername>`

## Cannon Destinations

The thing you have to remember with Cannon Destinations is that **you will never see a cannon**. This effectively defines a destination with a velocity. It may resemble a push from a TNT explosion. It also kinda looks like you are catapulting in some way, hence the name **Cannon**!

:::note
Too-high speeds (>40~) for cannon destinations can cause failures. The `moved-wrongly-threshold` and `moved-too-quickly-multiplier` in `spigot.yml` can be increased, e.g. `.inf` sets them to infinity, effectively disabling them. However, even with these high thresholds, very high speeds can trigger other failures, such as slow chunk loading or network desyncing.
:::

### Examples

`/mvtp ca:world:x,y,z:pitch:yaw:speed`
`/mvtp ca:world:-22.48,63.00,-34.43:-7.15:44.40:10`

### Permissions

`multiverse.teleport.self.ca`
`multiverse.teleport.other.ca`

If finer permissions is enabled: `multiverse.teleport.self.ca.<worldname>`

## Respawn Destinations

Takes a player to the respawn point (bed, respawn anchor or `/spawnpoint`) of the specified player. For your own respawn point, use `@self`.

### Examples

`/mvtp r:playername`
`/mvtp r:@self` - teleports the player to their own respawn point.

### Permissions

`multiverse.teleport.self.r`
`multiverse.teleport.other.r`

If finer permissions is enabled: `multiverse.teleport.self.r.<playername>` or `multiverse.teleport.self.r.@self`

## Bed Destinations

:::warning[Deprecated]
Deprecated and will be removed in the future. Use [Respawn Destinations](#Respawn-Destinations) instead: `b:playerbed` becomes `r:@self`, and `b:playername` becomes `r:playername`.
:::

Takes a player to the bed that the specified player will spawn at if they die. For own's player bed location, use `playerbed`.

### Examples

`/mvtp b:playername`
`/mvtp b:playerbed` - teleports the player to their own bed.

### Permissions

`multiverse.teleport.self.b`
`multiverse.teleport.other.b`

If finer permissions is enabled: `multiverse.teleport.self.pl.<playername>`

## Portal Destinations

:::note[Note]
Requires [Multiverse-Portals](/portals/)
:::

Portal destination types teleport the player to the specified portal. They are ONLY available if you have [Multiverse-Portals](/portals/) installed. If you want players to face a different direction when being placed at the destination, you can add any of the following with a colon (as shown twice below) `n,e,s,w,ne,nw,se,sw` (or with full names: `north,east,south,west,northeast,northwest,southeast,southwest`)

### Examples

`/mvtp p:portal`  
`/mvtp p:portal:n`  
`/mvtp p:portal:sw`

### Special case

When you're _standing_ inside a portal (let's say `PortalB`), if you want to set the destination of another (`PortalA`) to **the center of that portal facing the rounded direction**, you can simply use `/mvp modify destination e:@here`. This will set the destination of the selected _source_ portal (`PortalA`) to the portal you're standing in _plus_ the cardinal direction (`p:portal:se`). This makes it a snap to set the directions of portals without any lookups!

### Permissions

`multiverse.teleport.self.p`
`multiverse.teleport.other.p`

If finer permissions is enabled: `multiverse.teleport.self.p.<portalname>`
