import { _decorator, Component, instantiate, Node, Prefab } from 'cc';
import { LoadingView } from '../loading/LoadingView';
import { GameApp } from './GameApp';

const { ccclass, property } = _decorator;

@ccclass('GameBootstrap')
export class GameBootstrap extends Component {
    @property(Node)
    uiRoot: Node | null = null;

    @property(Node)
    pageLayer: Node | null =null;

    @property(Node)
    popupLayer: Node | null =null;

    @property(Node)
    toastLayer: Node | null =null;

    @property(Prefab)
    loadingPrefab: Prefab | null =null;

    start() {
        //先做个非空判断
        if (!this.uiRoot || !this.pageLayer || !this.popupLayer || !this.toastLayer || !this.loadingPrefab) {
            console.error('[GameBootstrap] 在编辑器中绑定全部引用');
            return;
        }

        GameApp.start({
            uiRoot: this.uiRoot,
            pageLayer: this.pageLayer,
            popupLayer: this.popupLayer,
            toastLayer: this.toastLayer,
            loadingPrefab: this.loadingPrefab,
        });
    }
}