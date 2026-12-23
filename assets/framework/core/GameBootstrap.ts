import { _decorator, Component, instantiate, Node, Prefab } from 'cc';
import { LoadingView } from '../loading/LoadingView';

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
        //实例化加载页预制体并挂载到UIRoot节点上
        const loadingNode = instantiate(this.loadingPrefab);
        this.uiRoot.addChild(loadingNode);
        

        const loadingView = loadingNode.getComponent(LoadingView);
        loadingView?.setProgress(0);
        loadingView?.setTip('正在加载资源...');
    }
}