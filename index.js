import { Client, GatewayIntentBits, Collection } from 'discord.js';

import { loadCommands } from './functions/commandHandler.js';
import { loadEvents } from './functions/eventHandler.js';
import { refreshCommands } from './functions/refreshCommands.js';

import dotenv from 'dotenv';
dotenv.config();

const client = new Client({ intents: [GatewayIntentBits.Guilds] });
client.commands = new Collection();

await loadCommands(client, './commands');
await loadEvents(client, './events');
await refreshCommands(client);

client.login(process.env.TOKEN);
