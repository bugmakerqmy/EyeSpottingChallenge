import { _decorator, Component, Node, Tween, tween, UIOpacity, Vec3 } from 'cc';
import { UIManager } from '../managers/UIManager';

const { ccclass, property } = _decorator;

@ccclass('BasePopup')
export class BasePopup extends Component {

    //防重复点击
    private closing = false;

    @property(Node)
    panel: Node | null = null;

    onOpen(data?:unknown){}
    onClose(){}


    protected closeSelf(){
        UIManager.closePopup(this.node)
    }

    //打开弹窗动画效果
    playOpen() {
        //拿到弹窗面板
        const panel = this.getPanel();
        if (!panel) {
            return;
        }
        Tween.stopAllByTarget(panel);
        panel.setScale(0.8, 0.8, 1);
        tween(panel)
            .to(0.2, { scale: new Vec3(1, 1, 1) })
            .start();
    }

    //关闭弹窗
    playClose(): Promise<void> {
        //ruguo已关闭，立刻完成
        if (this.closing) {
            return Promise.resolve();
        }
        this.closing = true;

        const panel = this.getPanel();
        if (!panel) {
            return Promise.resolve();
        }
        let opacity = panel.getComponent(UIOpacity);
        if (!opacity) {
            opacity = panel.addComponent(UIOpacity);
        }
        Tween.stopAllByTarget(panel);
        Tween.stopAllByTarget(opacity);
        return new Promise((resolve) => {
            tween(panel)
                .to(0.15, { scale: new Vec3(0.8, 0.8, 1) })
                .call(() => resolve())
                .start();
        });
    }

    //这里我手动加一个getPanel方法防止新同事忘记拖panel引用
    private getPanel(): Node | null {
        if (this.panel?.isValid) {
            return this.panel;
        }

        this.panel = this.node.getChildByName('Panel');
        return this.panel;
    }
}


