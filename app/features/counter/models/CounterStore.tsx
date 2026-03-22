import { types, getSnapshot } from "mobx-state-tree"
import { Counter } from "../entities"

export type ICounterStore = {
    counter: Counter
}

export const CounterStore = types.model("CounterStore", {
    counter: types.number
}).actions(self => ({
    increment() {
        self.counter++
    },
    decrement() {
        self.counter--
    }
}))

export const counterStore = CounterStore.create({
    counter: 0
})

console.log(getSnapshot(counterStore))

