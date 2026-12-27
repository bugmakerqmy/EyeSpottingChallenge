import { instantiate, Node, Prefab } from 'cc';
import { BaseView } from '../base/BaseView';
import { BundleName, UIPath } from '../constants/UIPath';
import { ResourceManager } from './ResourceManager';

/**
 * 控制页面，弹窗，提示的展示
 */
export class UIManager {
    private static pageLayer: Node | null = null;
    private static popupLayer: Node | null = null;
    private static toastLayer: Node | null = null;
    private static currentPage: Node | null = null;
    private static blockMask: Node | null = null;

    static init(pageLayer: Node, popupLayer: Node, toastLayer: Node) {
        this.pageLayer = pageLayer;
        this.popupLayer = popupLayer;
        this.toastLayer = toastLayer;
    }

    static async openPage(path: string, data?: unknown): Promise<Node> {
        if (!this.pageLayer) {
            throw new Error('UIManager not init');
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

    //打开弹窗
    static async openPopup(path: string):Promise<Node>{
        if (!this.popupLayer) {
            throw new Error('UIManager not init');
        }
        //先打开遮罩
        await this.ensureBlockMask()
        this.blockMask!.active = true
        this.blockMask!.setSiblingIndex(this.popupLayer.children.length - 1)
        //再打开弹窗
        const prefab = await ResourceManager.load(BundleName.Game,path,Prefab)
        const node = instantiate(prefab)
        this.popupLayer.addChild(node)
        console.log('[UIManager] popup opened', path);
        return node
    }

    //关闭弹窗
    static closePopup(node: Node) {
        if (!node?.isValid) {
            return;
        }
        if (this.blockMask?.isValid) {
            this.blockMask.active = false;
        }
        node.destroy();
        console.log('[UIManager] popup closed');
    }

    //打开遮罩层
    private static async ensureBlockMask(){
        if (this.blockMask?.isValid) {
            return;
        }
        const prefab = await ResourceManager.load(BundleName.Game,UIPath.BlockMask,Prefab)
        this.blockMask = instantiate(prefab)
        this.popupLayer!.addChild(this.blockMask)
    }


}