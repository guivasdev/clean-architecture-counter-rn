// adapters/counterAdapter.ts
import { Counter } from "../entities";
import { CounterInteractor } from "../useCases/CounterInteraction";

export function incrementAdapter(currentValue: number) {
    const interactor = new CounterInteractor(currentValue);
    interactor.increment();
    return new Counter(interactor.counter.count);
}

export function decrementAdapter(currentValue: number) {
    const interactor = new CounterInteractor(currentValue);
    interactor.decrement();
    return new Counter(interactor.counter.count);
}