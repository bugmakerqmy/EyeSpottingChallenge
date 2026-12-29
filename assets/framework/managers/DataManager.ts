import { sys } from 'cc';

const SAVE_KEY = 'esc_save_v1';

interface SaveData {
    sfxOn: boolean;
    bgmOn: boolean;
    currentLevel: number;
    unlockedMax: number; //已经解锁到第几关
    hasPlayed: boolean;
}

const DEFAULT_DATA: SaveData = {
    sfxOn: true,
    bgmOn: true,
    currentLevel: 1,
    unlockedMax: 1,
    hasPlayed: false,
};

export class DataManager {
    private static data: SaveData = { ...DEFAULT_DATA };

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

    //保存状态到 localstorage
    private static save() {
        sys.localStorage.setItem(SAVE_KEY, JSON.stringify(this.data));
    }

    static get sfxOn() {
        return this.data.sfxOn;
    }

    static get bgmOn() {
        return this.data.bgmOn;
    }

    static get currentLevel(){
        return this.data.currentLevel
    }

    static get unlockedMax() {
        return this.data.unlockedMax;
    }

    static get hasPlayed() {
        return this.data.hasPlayed;
    }

    static setSfx(on: boolean) {
        this.data.sfxOn = on;
        this.save()
    }

    static setBgm(on: boolean) {
        this.data.bgmOn = on;
        this.save()
    }

    static setCurrentLevel(level: number) {
        this.data.currentLevel = level;
        this.save();
    }

    static setUnlockedMax(level: number) {
        this.data.unlockedMax = level;
        this.save()
    }

    static setHasPlayed(played: boolean) {
        this.data.hasPlayed = played;
        this.save();
    }
    
}