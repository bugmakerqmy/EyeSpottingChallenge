import { _decorator, Component, Label, Sprite } from 'cc';

const { ccclass, property } = _decorator;

@ccclass('LoadingView')
export class LoadingView extends Component{
    @property(Sprite)
    fillSprite: Sprite | null =null;

    @property(Label)
    tipLabel: Label | null =null;

    /**
     * 设置进度加载条
     */
    setProgress(progress: number) {
        //把进度值限制在 0-1
        const value = Math.max(0, Math.min(1, progress));
        // this.fillSprite.fillRange = value;
        // this.tipLabel.string =`加载中 ${Math.floor(value *100)}%`;
        //做个非空判断
        if (this.fillSprite) {
            this.fillSprite.fillRange = value;
        }

        if (this.tipLabel) {
            this.tipLabel.string =`加载中 ${Math.floor(value *100)}%`;
        }
    }

    /**
     * 设置进度提示文本
     */
    setTip(text: string) {
        if (this.tipLabel) {
            this.tipLabel.string = text;
        }
    }
}