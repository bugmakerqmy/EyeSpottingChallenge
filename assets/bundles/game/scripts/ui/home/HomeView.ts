import { _decorator } from 'cc';
import { BaseView } from 'db://assets/framework/base/BaseView';

const { ccclass } = _decorator;

@ccclass('HomeView')
export class HomeView extends BaseView {
    onOpen() {
        console.log('[HomeView] opened');
    }
}