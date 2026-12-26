import { _decorator, Component } from 'cc';

const { ccclass } = _decorator;

@ccclass('BaseView')
export class BaseView extends Component {
    onOpen(data?: unknown) {}
    onClose() {}
}