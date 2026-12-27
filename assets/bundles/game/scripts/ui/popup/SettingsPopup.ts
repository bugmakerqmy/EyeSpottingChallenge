import { _decorator, Button, Component } from 'cc';
import { UIManager } from 'db://assets/framework/managers/UIManager';

const { ccclass, property } = _decorator;

@ccclass('SettingsPopup')
export class SettingsPopup extends Component {
    @property(Button)
    btnBack: Button | null = null;

    onLoad() {
        this.btnBack?.node.on(Button.EventType.CLICK, this.onClickBack, this);
    }

    onDestroy() {
        this.btnBack?.node?.off(Button.EventType.CLICK, this.onClickBack, this);
    }

    private onClickBack() {
        UIManager.closePopup(this.node);
    }
}