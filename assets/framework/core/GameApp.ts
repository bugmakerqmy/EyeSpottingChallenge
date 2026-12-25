import { _decorator, instantiate, Node, Prefab, ResolutionPolicy, view } from 'cc';
import { LoadingView } from '../loading/LoadingView';

export interface GameAppOptions{
    uiRoot: Node;
    pageLayer: Node;
    popupLayer: Node;
    toastLayer: Node;
    loadingPrefab: Prefab;
}



export class GameApp{
    //加一个启动开关，防止重复启动
    private static started = false

    static start(options:GameAppOptions) {
        //看看是否已经启动
        if(this.started){
            return
        }
        this.started = true
        view.setDesignResolutionSize(750,1334,ResolutionPolicy.FIXED_WIDTH)

        const loadingNode = instantiate(options.loadingPrefab)
        loadingNode.setSiblingIndex(9999)//置于顶层
        options.uiRoot.addChild(loadingNode)

        const loadingView = loadingNode.getComponent(LoadingView)
        loadingView?.setProgress(0)
        loadingView?.setTip("正在加载资源...")
    }


}


