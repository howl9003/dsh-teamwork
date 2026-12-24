import { Context } from '@deepseek-ai/cordis';
import z from '@deepseek-ai/schemastery';
export declare const name = "dsh-teamwork";
export declare const inject: string[];
export interface Config {
    apiEndpoint: string;
    cachePath: string;
    autoSync?: boolean;
    syncIntervalMs?: number;
    tokenFile?: string;
    mcpServers?: Record<string, {
        command: string;
        args: string[];
    }>;
}
/**
 * Fork default: a local self-hosted server. This fork has no hosted upstream destination;
 * set `apiEndpoint` explicitly to your own deployment, or pick it on the sign-in screen.
 */
export declare const DEFAULT_SERVER = "http://localhost:3800";
export declare const Config: z<Config>;
export declare function apply(ctx: Context, config: Config): Promise<void>;
//# sourceMappingURL=index.d.ts.map