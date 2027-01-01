import { _decorator, Button, instantiate, Layout, Prefab } from 'cc';
import { BasePopup } from 'db://assets/framework/base/BasePopup';
import { LevelItem } from '../level_select/LevelItem';

const { ccclass, property } = _decorator;

@ccclass('LevelSelectPopup')
export class LevelSelectPopup extends BasePopup {
    @property(Button)
    btnBack: Button | null = null;

    @property(Layout)
    levelGrid: Layout | null = null;

    @property(Prefab)
    levelItemPrefab: Prefab | null = null;


    onOpen() {
        console.log('[LevelSelectPopup] opened');
        this.btnBack?.node.on(Button.EventType.CLICK, this.onClickBack, this);
        //挂载关卡 LevelItem.Prefab
        this.showFirstLevel();
    }

    onClose() {
        this.btnBack?.node?.off(Button.EventType.CLICK, this.onClickBack, this);
    }

    private onClickBack() {
        this.closeSelf();
    }

    private showFirstLevel() {
        if (!this.levelGrid || !this.levelItemPrefab) {
            console.warn('[LevelSelectPopup] levelGrid or levelItemPrefab missing');
            return;
        }

        this.levelGrid.node.removeAllChildren();

        const node = instantiate(this.levelItemPrefab);
        this.levelGrid.node.addChild(node);

        const item = node.getComponent(LevelItem);
        item?.setup(1, true, (levelId) => {
            console.log('[LevelSelectPopup] select', levelId);
        });
    }

    
}