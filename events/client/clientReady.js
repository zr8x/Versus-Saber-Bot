import { Client } from 'discord.js';

export const name = 'clientReady';
export const once = true;

export function execute(client) {
    const botName = client.user.tag;
    console.log(`Logged in as ${botName}`);
}