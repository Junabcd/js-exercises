import { Warrior, MagicWarrior } from "./index.js";

describe("class版", () => {
    it("Warriorに0未満のatkを渡す", () => {
        expect(() => new Warrior(-1)).toThrow(Error);
    });

    it("Warriorに0以上のatkを渡す", () => {
        const w = new Warrior(10);
        expect(w.atk).toBe(10);
    });

    it("Warriorのattack", () => {
        const w = new Warrior(10);
        expect(w.attack()).toBe(20);
    });

    it("MagicWarriorに0未満のmgcを渡す", () => {
        expect(() => new MagicWarrior(-1)).toThrow(Error);
    });

    it("MagicWarriorに0以上のmgcを渡す", () => {
        const m = new MagicWarrior(10,5);
        expect(m.mgc).toBe(5);
    });

    it("MagicWarriorのattack", () => {
        const m = new MagicWarrior(10,5);
        expect(m.attack()).toBe(25);
    });
});