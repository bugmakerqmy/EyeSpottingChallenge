import {_decorator, Button, Label, Sprite, SpriteFrame } from 'cc';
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

    @property(Label)
    sfxLabel: Label | null = null;

    @property(Label)
    bgmLabel: Label | null = null;


    @property(Sprite)
    sfxIcon:Sprite | null =null

    @property(Sprite)
    bgmIcon:Sprite | null = null

    @property(SpriteFrame)
    sfxOnFrame:SpriteFrame | null=null
    
    @property(SpriteFrame)
    sfxOffFrame:SpriteFrame | null=null

    @property(SpriteFrame)
    bgmOnFrame:SpriteFrame | null=null

    @property(SpriteFrame)
    bgmOffFrame:SpriteFrame | null=null

    sfxOn = true
    bgmOn = true

    onOpen() {
        this.btnBack?.node.on(Button.EventType.CLICK, this.onClickBack, this);
        this.btnSfx?.node.on(Button.EventType.CLICK,this.onClickSfx,this)
        this.btnBgm?.node.on(Button.EventType.CLICK,this.onClickBgm,this)
        this.refreshLabels()
    }


    onClose() {
        this.btnBack?.node?.off(Button.EventType.CLICK, this.onClickBack, this);
        this.btnSfx?.node?.off(Button.EventType.CLICK,this.onClickSfx,this)
        this.btnBgm?.node?.off(Button.EventType.CLICK,this.onClickBgm,this)
    }

    private onClickBack() {
        this.closeSelf()
    }

    private onClickSfx() {
        this.sfxOn = !this.sfxOn;
        this.refreshLabels();
    }

    private onClickBgm() {
        this.bgmOn = !this.bgmOn;
        this.refreshLabels();
    }

    private refreshLabels() {
        if (this.sfxLabel) {
            this.sfxLabel.string = this.sfxOn ? '音效 开' : '音效 关';
        }
        if (this.bgmLabel) {
            this.bgmLabel.string = this.bgmOn ? '音乐 开' : '音乐 关';
        }

        if(this.sfxIcon){
            this.sfxIcon.spriteFrame = this.sfxOn?this.sfxOnFrame:this.sfxOffFrame
        }

        if(this.bgmIcon){
            this.bgmIcon.spriteFrame = this.bgmOn?this.bgmOnFrame:this.bgmOffFrame
        }
    }
}