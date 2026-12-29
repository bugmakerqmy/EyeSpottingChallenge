import {_decorator, Button, Label, Sprite, SpriteFrame } from 'cc';
import { BasePopup } from 'db://assets/framework/base/BasePopup';
import { DataManager } from 'db://assets/framework/managers/DataManager';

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
        DataManager.setSfx(!DataManager.sfxOn)
        this.refreshLabels();
    }

    private onClickBgm() {
        DataManager.setBgm(!DataManager.bgmOn)
        this.refreshLabels();
    }

    private refreshLabels() {
        if (this.sfxLabel) {
            this.sfxLabel.string = DataManager.sfxOn ? '音效 开' : '音效 关';
        }
        if (this.bgmLabel) {
            this.bgmLabel.string =DataManager.bgmOn ? '音乐 开' : '音乐 关';
        }

        if(this.sfxIcon){
            this.sfxIcon.spriteFrame = DataManager.sfxOn?this.sfxOnFrame:this.sfxOffFrame
        }

        if(this.bgmIcon){
            this.bgmIcon.spriteFrame = DataManager.bgmOn?this.bgmOnFrame:this.bgmOffFrame
        }
    }
}