import { __private, _decorator, Button } from 'cc';
import { BasePopup } from 'db://assets/framework/base/BasePopup';

const { ccclass, property } = _decorator;

@ccclass('SettingsPopup')
export class SettingsPopup extends BasePopup {
    @property(Button)
    btnBack: Button | null = null;

    @property(Button)
    btnSfx: Button | null = null;

    @property(Button)
    btnBgm: Button | null = null;

    onOpen() {
        this.btnBack?.node.on(Button.EventType.CLICK, this.onClickBack, this);
        this.btnSfx?.node.on(Button.EventType.CLICK,this.onClickSfx,this)
        this.btnBgm?.node.on(Button.EventType.CLICK,this.onClickBgm,this)
    }


    onClose() {
        this.btnBack?.node?.off(Button.EventType.CLICK, this.onClickBack, this);
        this.btnSfx?.node?.off(Button.EventType.CLICK,this.onClickSfx,this)
        this.btnBgm?.node?.off(Button.EventType.CLICK,this.onClickBgm,this)
    }

    private onClickBack() {
        this.closeSelf()
    }

    private onClickSfx(){
        console.log('[SettingsPopup] sfx clicked');
    }

    private onClickBgm(){
        console.log('[SettingsPopup] bgm clicked');
    }
}