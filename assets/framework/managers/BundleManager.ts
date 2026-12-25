import { AssetManager, assetManager } from 'cc';

export class BundleManager {
    //双层缓存
    private static cache = new Map<string, AssetManager.Bundle>();
    private static loading = new Map<string, Promise<AssetManager.Bundle>>();

    static loadBundle(
        name: string,
        onProgress?: (progress: number) => void,
    ): Promise<AssetManager.Bundle> {
        const cached = this.cache.get(name) ?? assetManager.getBundle(name);
        if (cached) {
            this.cache.set(name, cached);
            onProgress?.(1);
            return Promise.resolve(cached);
        }

        const pending = this.loading.get(name);
        if (pending) {
            return pending;
        }

        const task = new Promise<AssetManager.Bundle>((resolve, reject) => {
            assetManager.loadBundle(
                name,
                (finished: number, total: number) => {
                    if (total > 0) {
                        onProgress?.(finished / total);
                    }
                },
                (err: Error | null, bundle: AssetManager.Bundle | null) => {
                    this.loading.delete(name);

                    if (err || !bundle) {
                        reject(err ?? new Error(`loadBundle failed: ${name}`));
                        return;
                    }

                    this.cache.set(name, bundle);
                    onProgress?.(1);
                    resolve(bundle);
                },
            );
        });

        this.loading.set(name, task);
        return task;
    }

    static getBundle(name: string): AssetManager.Bundle | null {
        return this.cache.get(name) ?? assetManager.getBundle(name);
    }
}