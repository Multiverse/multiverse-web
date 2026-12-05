---
title: "FAQs"
---

## Is Multiverse compatible with datapacks?

Short answer - you can install just like vanilla, but here is a deeper explanation. Datapacks is a vanilla feature that can only be added to the default world’s datapack folder. If datapacks loads additional worlds, Multiverse 5 should auto import it on startup and most should work fine. However, there are many caveats:

1. There is no per-world datapack support. You cannot install datapacks outside of the default world.
2. It’s up to the datapack itself to determine what it does to your worlds. If you are making your own datapack or willing to modify the datapack, you can manually edit the datapack actions to target the dimension your desire. Multiverse created worlds should be targeted using the namespace key `minecraft:<worldname>`.
3. Removing a worldgen datapack after installing may cause **worlds to break and crash on load**, and there is nothing Multiverse can do to fix it. So please make backups before installing such datapacks.
4. Worlds created with multiverse may or may not be affected by the datapack. This is completely dependent on the how the datapack itself is made.

We suggest trying to find a plugin with similar features of the datapack you want to use. If you really need to use datapack, please make backups and test it functionality before installing to your production server.

## I want a certain command/plugin to apply to only some worlds, how do I do that?

This is completely up to each plugin. Multiverse commands itself all have support for targeting each world. However, Multiverse has no control over how other plugin works. If those commands/plugins does not work as expected, please report the issue to the plugin's author and not us. Vanilla commands also likely does not have a way to target specific worlds, and there is no way to add support for it, other than to find a plugin that implements an alternate command to its vanilla counterpart.

## Support for Slime worlds?

In 5.2, some changes to improve compatibility with other world format such as Slime world manager with some limitations. These changes has been specifically tested with [AdvancedSlimePaper](https://infernalsuite.com) and their Slime World Plugin. However, it should work with other similar slime server and plugins as long as they implement the Bukkit API properly. 

Support operations:
- Use `/mv import` to add existing loaded slime worlds to multiverse.
- Use `/mv remove` remove slime worlds from multiverse's world list. Use `--no-unload-bukkit-world` to keep the slime world loaded on the server. You can use the relevant SlimeWorldManager commands to handle the world after that.
- Use `/mv unload` to unload the slime world. Using equivalent command in SlimeWorldManager works too.
- All world properties should work just like a normal vanilla based world.

Since Slime worlds uses a completely different format and API, the following is unsupported:
- Do not use `/mv create` to make a Slime world. Use the equivalent command in SlimeWorldManager instead. Add to multiverse with `/mv import` afterwards.
- Do not use `/mv load` to load a Slime world. Use the equivalent command in SlimeWorldManager instead. Multiverse will automatically detect that the world is being loaded by the server.
- Do not use `/mv delete` to delete a Slime world from disk. Use the equivalent command in SlimeWorldManager instead. You can use `/mv remove` afterwards to remove the world from multiverse's world list.
- Do not use `/mv clone` and `/mv regen` on slime worlds as well.

## Does Multiverse work on hybrid servers such as Mohist?

It may work, but its not tested nor supported. Expect bugs and random issues depending on what mods you have installed on your server. Some mods may completely break Multiverse. We will not look into issues that is caused by these hybrid servers. If you think the issue you face is unrelated to the use of hybrid servers, please reproduce the issue with Paper or Spigot before reporting it to us.

## Player respawning in the wrong world/location!

If you want Multiverse to handle player respawning, make sure to set the respawn world to the correct world using `/mv modify <death-world> set respawn-world <world>`. Also check the three configuration options `default-respawn-in-overworld`, `default-respawn-within-same-world` and `enforce-respawn-at-world-spawn` in config.yml file which should have already been set to `true` by default. See [Configure Respawn](/core/how-to/configure-respawn) for how these options work together.

Note that respawn also **affects exiting the end**. Minecraft consider exiting the end as a respawn and not a normal portal teleport, so if you want to change the exit location of the end, you can set the respawn world to the overworld that is linked to your end world. 

If you configured respawn world in Multiverse, but it's still not working, it is likely caused by **other plugins** that modify player respawn behavior. Multiverse does not have any control over how other plugins work, and there is no way for us to fix it. You can try to find the plugin that is causing the issue by removing plugins and testing the respawn behavior. Once you find the plugin, please report the issue to the plugin's author and not us.

Most common plugins that interfere with Multiverse is **CMI** and **EssentialsX**. If you are using either of these plugins, please check their configuration and make sure to disable any respawn related features.

### Disabling CMI respawn handling
Disable the respawn module within CMI. To do this, go into your CMI main config and scroll down until you see the `ReSpawn` section. As of 3/2/2026 this is located at around line 612. Change the `Enabled` option to `false` and restart your server.

![CMI respawn handling](/core/faq/cmi_respawn.png)
