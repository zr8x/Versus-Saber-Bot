import fs from 'fs';
import path from 'path';
import { pathToFileURL } from 'url';

export async function loadCommands(client, dir) {
    const files = fs.readdirSync(dir, { withFileTypes: true });

    for (const file of files) {
        const fullPath = path.join(dir, file.name);

        if (file.isDirectory()) {
            await loadCommands(client, fullPath);
        } else if (file.name.endsWith(".js")) {
            const command = await import(pathToFileURL(fullPath).href);

            client.commands.set(command.commandBuilder.name, command);
        }
    }
}