import { Asset, AssetManager, Constructor } from 'cc';
import { BundleManager } from './BundleManager';

/**
 * 加载包内资源
 */
export class ResourceManager {
    static async load<T extends Asset>(
        bundleName: string,
        path: string,
        type: Constructor<T>,
    ): Promise<T> {
        const bundle = await this.ensureBundle(bundleName);

        return new Promise<T>((resolve, reject) => {
            bundle.load(path, type, (err, asset) => {
                if (err || !asset) {
                    reject(err ?? new Error(`load failed: ${bundleName}/${path}`));
                    return;
                }
                resolve(asset);
            });
        });
    }
    
    //从缓存中获取，缓存没有命中的话，load加载这个包
    private static async ensureBundle(name: string): Promise<AssetManager.Bundle> {
        const exist = BundleManager.getBundle(name);
        if (exist) {
            return exist;
        }
        return BundleManager.loadBundle(name);
    }
}