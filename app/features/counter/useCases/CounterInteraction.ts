import { Counter } from "../entities";

export class CounterInteractor {
    counter: Counter
    maxValue: number = 10
    minValue: number = 0

    constructor(startValue: number, maxValue: number = 10, minValue: number = 0) {
        this.counter = new Counter(startValue);
        this.maxValue = maxValue;
        this.minValue = minValue;
    }

    increment() {
        this.counter.increment();

        if (this.counter.count >= this.maxValue)
            this.counter = new Counter(this.maxValue)

        return this.counter
    }

    decrement() {
        this.counter.decrement();

        if (this.counter.count <= this.minValue)
            this.counter = new Counter(this.minValue)

        return this.counter
    }

    reset() {
        this.counter.reset();
    }

    getCount() {
        return this.counter.getCount();
    }

}