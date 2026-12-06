import { State, Action, setAlarm, cancelAlarm, reachedToAlarmTime, snooze, elapseSnoozeTime } from "./index.js";

// 5つのイベント関数に対して4つの状態をそれぞれ渡して、5x4=20通りのテストを行う。
describe("setAlarm", () => {
    it("通常を渡す", () => {
        expect(setAlarm(State.NORMAL)).toEqual({state: State.ALARM_SET, action: Action.NONE});
    });
    it("アラームセット中を渡す", () => {
        expect(setAlarm(State.ALARM_SET)).toEqual({state: State.ALARM_SET, action: Action.NONE});
    });
    it("アラーム鳴動中を渡す", () => {
        expect(setAlarm(State.ALARM_SOUNDING)).toEqual({state: State.ALARM_SOUNDING, action: Action.NONE});
    });
    it("スヌーズ中を渡す", () => {
        expect(setAlarm(State.SNOOZING)).toEqual({state: State.SNOOZING, action: Action.NONE});
    });
});

describe("cancelAlarm", () => {
    it("通常を渡す", () => {
        expect(cancelAlarm(State.NORMAL)).toEqual({state: State.NORMAL, action: Action.NONE});
    });
    it("アラームセット中を渡す", () => {
        expect(cancelAlarm(State.ALARM_SET)).toEqual({state: State.NORMAL, action: Action.NONE});
    });
    it("アラーム鳴動中を渡す", () => {
        expect(cancelAlarm(State.ALARM_SOUNDING)).toEqual({state: State.NORMAL, action: Action.STOP_ALARM});
    });
    it("スヌーズ中を渡す", () => {
        expect(cancelAlarm(State.SNOOZING)).toEqual({state: State.NORMAL, action: Action.NONE});
    });
});

describe("reachedToAlarmTime", () => {
    it("通常を渡す", () => {
        expect(reachedToAlarmTime(State.NORMAL)).toEqual({state: State.NORMAL, action: Action.NONE});
    });
    it("アラームセット中を渡す", () => {
        expect(reachedToAlarmTime(State.ALARM_SET)).toEqual({state: State.ALARM_SOUNDING, action: Action.SOUND_ALARM});
    });
    it("アラーム鳴動中を渡す", () => {
        expect(reachedToAlarmTime(State.ALARM_SOUNDING)).toEqual({state: State.ALARM_SOUNDING, action: Action.NONE});
    });
    it("スヌーズ中を渡す", () => {
        expect(reachedToAlarmTime(State.SNOOZING)).toEqual({state: State.SNOOZING, action: Action.NONE});
    });
});

describe("snooze", () => {
    it("通常を渡す", () => {
        expect(snooze(State.NORMAL)).toEqual({state: State.NORMAL, action: Action.NONE});
    });
    it("アラームセット中を渡す", () => {
        expect(snooze(State.ALARM_SET)).toEqual({state: State.SNOOZING, action: Action.STOP_ALARM});
    });
    it("アラーム鳴動中を渡す", () => {
        expect(snooze(State.ALARM_SOUNDING)).toEqual({state: State.ALARM_SOUNDING, action: Action.NONE});
    });
    it("スヌーズ中を渡す", () => {
        expect(snooze(State.SNOOZING)).toEqual({state: State.SNOOZING, action: Action.NONE});
    });
});

describe("elapseSnoozeTime", () => {
    it("通常を渡す", () => {
        expect(elapseSnoozeTime(State.NORMAL)).toEqual({state: State.NORMAL, action: Action.NONE});
    });
    it("アラームセット中を渡す", () => {
        expect(elapseSnoozeTime(State.ALARM_SET)).toEqual({state: State.ALARM_SET, action: Action.NONE});
    });
    it("アラーム鳴動中を渡す", () => {
        expect(elapseSnoozeTime(State.ALARM_SOUNDING)).toEqual({state: State.ALARM_SOUNDING, action: Action.NONE});
    });
    it("スヌーズ中を渡す", () => {
        expect(elapseSnoozeTime(State.SNOOZING)).toEqual({state: State.ALARM_SOUNDING, action: Action.SOUND_ALARM});
    });
});