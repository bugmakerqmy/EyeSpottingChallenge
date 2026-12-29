import { sys } from 'cc';

const SAVE_KEY = 'esc_save_v1';

interface SaveData {
    sfxOn: boolean;
    bgmOn: boolean;
}

const DEFAULT_DATA: SaveData = {
    sfxOn: true,
    bgmOn: true,
};

export class DataManager {
    private static data: SaveData = { ...DEFAULT_DATA };

    static get sfxOn() {
        return this.data.sfxOn;
    }

    static get bgmOn() {
        return this.data.bgmOn;
    }

    static init() {
        try {
            const raw = sys.localStorage.getItem(SAVE_KEY);
            if (raw) {
                this.data = { ...DEFAULT_DATA, ...JSON.parse(raw) };
            }
        } catch {
            this.data = { ...DEFAULT_DATA };
        }
    }

    static setSfx(on: boolean) {
        this.data.sfxOn = on;
        this.save();
    }

    static setBgm(on: boolean) {
        this.data.bgmOn = on;
        this.save();
    }

    private static save() {
        sys.localStorage.setItem(SAVE_KEY, JSON.stringify(this.data));
    }
}