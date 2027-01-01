import { _decorator, Button } from 'cc';
import { BasePopup } from 'db://assets/framework/base/BasePopup';

const { ccclass, property } = _decorator;

@ccclass('LevelSelectPopup')
export class LevelSelectPopup extends BasePopup {
    @property(Button)
    btnBack: Button | null = null;

    onOpen() {
        console.log('[LevelSelectPopup] opened');
        this.btnBack?.node.on(Button.EventType.CLICK, this.onClickBack, this);
    }

    onClose() {
        this.btnBack?.node?.off(Button.EventType.CLICK, this.onClickBack, this);
    }

    private onClickBack() {
        this.closeSelf();
    }
}