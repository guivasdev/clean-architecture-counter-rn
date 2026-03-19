export class Counter {
    count: number;

    constructor(startValue: number) {
        this.count = startValue;
    }

    increment() {
        this.count++;
    }

    decrement() {
        this.count--;
    }

    reset() {
        this.count = 0;
    }

    getCount() {
        return this.count;
    }
}