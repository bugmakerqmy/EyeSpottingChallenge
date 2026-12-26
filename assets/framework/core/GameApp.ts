import { instantiate, Node, Prefab, ResolutionPolicy, view } from 'cc';
import { LoadingView } from '../loading/LoadingView';
import { BundleManager } from '../managers/BundleManager';
import { BundleName, UIPath } from '../constants/UIPath';
import { ResourceManager } from '../managers/ResourceManager';
import { UIManager } from '../managers/UIManager';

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

    static async start(options:GameAppOptions) {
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

        try {
            const bundle = await BundleManager.loadBundle(BundleName.Game, (progress) => {
                loadingView?.setProgress(progress * 0.8);
            });
            console.log('[GameApp] game bundle loaded', bundle.name);
            const homePrefab = await ResourceManager.load(
                BundleName.Game,
                UIPath.HomeView,
                Prefab,
            );
            console.log('[GameApp] HomeView prefab loaded', homePrefab.name);
            loadingView?.setTip('资源加载完成');
            
            UIManager.init(options.pageLayer)
            loadingView?.setTip('正在进入游戏');
            
            await UIManager.openPage(UIPath.HomeView)
            loadingView?.setProgress(1);
            loadingNode.destroy()
        } catch (error) {
            console.error('[GameApp] load game bundle failed', error);
            loadingView?.setTip('加载失败，请重试');
        }


    }


}


