import {
    SlashCommandBuilder,
    ChatInputCommandInteraction,
    Client,
    EmbedBuilder,
    MessageFlags,
} from 'discord.js';

export const commandBuilder = new SlashCommandBuilder();
commandBuilder.setName('ping');
commandBuilder.setDescription('Pong!');

export async function execute(interaction, client, emojis) {
    await interaction.reply({
        embeds: [
            new EmbedBuilder()
                .setTitle(`${emojis.pong} Pong!`)
                .setDescription(`Current: ${client.ws.ping} ms`)
                .setColor('Random')
                .setTimestamp(),
        ],
        flags: MessageFlags.Ephemeral,
    });
}