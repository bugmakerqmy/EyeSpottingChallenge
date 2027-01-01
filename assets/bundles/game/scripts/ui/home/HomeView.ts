import { _decorator, Button } from 'cc';
import { BaseView } from 'db://assets/framework/base/BaseView';
import { UIPath } from 'db://assets/framework/constants/UIPath';
import { UIManager } from 'db://assets/framework/managers/UIManager';

const { ccclass,property } = _decorator;

@ccclass('HomeView')
export class HomeView extends BaseView {

    @property(Button)
    btnSettings: Button | null = null;

    @property(Button)
    btnLevelSelect: Button | null = null;

    onOpen() {
        console.log('[HomeView] opened');
        this.btnSettings?.node.on(Button.EventType.CLICK,this.onClickSettings,this)
        this.btnLevelSelect?.node.on(Button.EventType.CLICK,this.onClickLevelSelect,this)
    }

    onClose() {
        this.btnSettings?.node.off(Button.EventType.CLICK, this.onClickSettings, this);
        this.btnLevelSelect?.node.off(Button.EventType.CLICK, this.onClickLevelSelect, this);
    }

    private onClickSettings(){
        console.log('[HomeView] settings clicked');
        UIManager.openPopup(UIPath.SettingsPopup)
    }

    private onClickLevelSelect(){
        console.log('[HomeView] settings clicked');
        UIManager.openPopup(UIPath.LevelSelectPopup)
    }
}