import emojis from '../../emojis.json' with { type: 'json' };
import { ChatInputCommandInteraction, Client } from 'discord.js';

export const name = 'interactionCreate';
export const once = false;

export async function execute(interaction, client) {
    if (!interaction.isChatInputCommand()) return;

    const command = client.commands.get(interaction.commandName);
    if (!command) {
        await interaction.reply({
            content: `${emojis.x}, This command is not available anymore!`,
            ephemeral: true,
        });;
        return;
    }

    try {
        await command.execute(interaction, client, emojis);
    } catch(error) {
        console.error(error);
    }
}