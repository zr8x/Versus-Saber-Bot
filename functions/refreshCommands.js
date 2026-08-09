import { REST, Routes } from 'discord.js';

export async function refreshCommands(client) {
    const rest = new REST({ version: '10' }).setToken(process.env.TOKEN);

    try {
        console.log('Started refreshing application (/) commands.');
        const commands = client.commands.map((cmd) => cmd.commandBuilder);

        const application_id = process.env.CLIENT_ID;
        const guild_id = process.env.SERVER_ID;

        if (!guild_id || guild_id == 'none') {
            await rest.put(Routes.applicationCommands(application_id), {
                body: commands,
            });
        } else {
            await rest.put(
                Routes.applicationGuildCommands(application_id, guild_id),
                { body: commands },
            );
        }

        console.log('Sucessfully reloaded application (/) commands.');
    } catch (error) {
        console.error(error);
    }
}