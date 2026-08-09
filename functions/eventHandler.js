import fs from 'fs';
import path from 'path';
import { pathToFileURL } from 'url';

export async function loadEvents(client, dir) {
    const files = fs.readdirSync(dir, { withFileTypes: true });

    for (const file of files) {
        const fullPath = path.join(dir, file.name);

        if (file.isDirectory()) {
            await loadEvents(client, fullPath);
            continue;
        }

        if (!file.name.endsWith('.js')) continue;

        const event = await import(pathToFileURL(fullPath).href);

        if (event.once) {
            client.once(event.name, (...args) => event.execute(...args, client));
        } else {
            client.on(event.name, (...args) => event.execute(...args, client));
        }
    }
}