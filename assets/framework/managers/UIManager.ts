import { instantiate, Node, Prefab } from 'cc';
import { BaseView } from '../base/BaseView';
import { BundleName } from '../constants/UIPath';
import { ResourceManager } from './ResourceManager';

export class UIManager {
    private static pageLayer: Node | null = null;
    private static currentPage: Node | null = null;

    static init(pageLayer: Node) {
        this.pageLayer = pageLayer;
    }

    static async openPage(path: string, data?: unknown): Promise<Node> {
        if (!this.pageLayer) {
            throw new Error('UIManager 还没 init');
        }

        const prefab = await ResourceManager.load(BundleName.Game, path, Prefab);
        const node = instantiate(prefab);

        if (this.currentPage?.isValid) {
            this.currentPage.destroy();
        }

        this.pageLayer.addChild(node);
        this.currentPage = node;

        const view = node.getComponent(BaseView);
        view?.onOpen(data);
        return node;
    }
}