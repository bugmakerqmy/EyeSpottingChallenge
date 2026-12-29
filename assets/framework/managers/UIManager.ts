import { instantiate, Node, Prefab, Tween, tween, UIOpacity } from 'cc';
import { BaseView } from '../base/BaseView';
import { BundleName, UIPath } from '../constants/UIPath';
import { ResourceManager } from './ResourceManager';
import { BasePopup } from '../base/BasePopup';

/**
 * 控制页面，弹窗，提示的展示
 */
export class UIManager {
    private static pageLayer: Node | null = null;
    private static popupLayer: Node | null = null;
    private static toastLayer: Node | null = null;
    private static currentPage: Node | null = null;
    private static blockMask: Node | null = null;

    //弹窗栈
    private static popupStack:Node[] = []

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

        await this.closeAllPopups();

        if (this.currentPage?.isValid) {
            const oldView = this.currentPage.getComponent(BaseView);
            oldView?.onClose();
            this.currentPage.destroy();
            this.currentPage = null;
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
        this.blockMask!.setSiblingIndex(this.popupLayer.children.length - 1);
        void this.fadeBlockMask(true);
        //再打开弹窗
        const prefab = await ResourceManager.load(BundleName.Game,path,Prefab)
        const node = instantiate(prefab)
        this.popupLayer.addChild(node)
        //将弹窗压入弹窗栈
        this.popupStack.push(node);
        //执行弹窗打开时通用操作 onOpen
        const popup = node.getComponent(BasePopup);
        popup?.onOpen();
        popup?.playOpen();
        console.log('[UIManager] popup opened', path);
        return node
    }

    //关闭弹窗
    static async closePopup(node?: Node) {
        const target = node ?? this.popupStack[this.popupStack.length - 1];
        if (!target?.isValid) {
            return;
        }

        const index = this.popupStack.indexOf(target);
        if (index >= 0) {
            this.popupStack.splice(index, 1);
        }

        const popup = target.getComponent(BasePopup);
        popup?.onClose();

        if (popup) {
            await popup.playClose();
        }

        //销毁节点
        if (target.isValid) {
            target.destroy();
        }

        //弹窗栈为空关闭遮罩
        if (this.popupStack.length === 0) {
            await this.fadeBlockMask(false);
        }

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

    //遮罩淡入淡出
    private static fadeBlockMask(show: boolean): Promise<void> {
        if (!this.blockMask?.isValid) {
            return Promise.resolve();
        }

        let opacity = this.blockMask.getComponent(UIOpacity);
        if (!opacity) {
            opacity = this.blockMask.addComponent(UIOpacity);
        }

        Tween.stopAllByTarget(opacity);

        if (show) {
            this.blockMask.active = true;
            opacity.opacity = 0;
            return new Promise((resolve) => {
                tween(opacity)
                    .to(0.15, { opacity: 255 })
                    .call(() => resolve())
                    .start();
            });
        }

        return new Promise((resolve) => {
            tween(opacity)
                .to(0.15, { opacity: 0 })
                .call(() => {
                    if (this.blockMask?.isValid) {
                        this.blockMask.active = false;
                    }
                    resolve();
                })
                .start();
        });
    }

    //关掉栈里面的所有弹窗
    static async closeAllPopups() {
        while (this.popupStack.length > 0) {
            await this.closePopup(this.popupStack[this.popupStack.length - 1]);
    }
}

}