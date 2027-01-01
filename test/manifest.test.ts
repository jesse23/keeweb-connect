import * as fs from 'fs';
import { describe, expect, it } from 'vitest';

describe('manifest.json', () => {
    const manifest = JSON.parse(fs.readFileSync('manifest.json', 'utf8')) as {
        manifest_version: number;
        background: unknown;
        key?: string;
        commands: Record<string, { suggested_key?: Record<string, string> }>;
    };

    it('is a Manifest V3 service-worker extension', () => {
        expect(manifest.manifest_version).toBe(3);
        expect(manifest.background).toEqual({ service_worker: 'js/background.js' });
    });

    it('does not hard-code a store key', () => {
        expect(manifest.key).toBeUndefined();
    });

    it('suggests exactly these shortcuts', () => {
        const keys = Object.entries(manifest.commands)
            .filter(([, command]) => command.suggested_key)
            .map(([name, command]) => [name, command.suggested_key]);
        expect(Object.fromEntries(keys)).toEqual({
            'insert-username': { default: 'Ctrl+Shift+7', mac: 'Command+Shift+7' },
            'insert-password': { default: 'Ctrl+Shift+8', mac: 'Command+Shift+8' },
            'insert-otp': { default: 'Ctrl+Shift+L', mac: 'Command+Shift+9' }
        });
    });
});
