import { _decorator, Button, Component, Label, Node } from 'cc';
const { ccclass, property } = _decorator;

@ccclass('LevelItem')
export class LevelItem extends Component {
    @property(Label)
    label: Label | null = null;

    @property(Node)
    lockIcon: Node | null = null;

    @property(Button)
    button: Button | null = null;

    private _levelId = 1;
    private _onClick: ((levelId: number) => void) | null = null;
    
    setup(levelId: number, unlocked: boolean, onClick: (levelId: number) => void) {
        this._levelId = levelId
        this._onClick = onClick

        if(this.label){
            this.label.string = String(levelId);
        }

        if(this.lockIcon){
            this.lockIcon.active = !unlocked
        }

        this.button?.node.off(Button.EventType.CLICK, this.onClick, this);
        this.button?.node.on(Button.EventType.CLICK, this.onClick, this);
    }

    private onClick() {
        this._onClick?.(this._levelId);
    }
}


