
import { ICounterStore } from "@/features/counter/models/CounterStore"
export type ICountRepository = {
  increment(): void
  decrement(): void

}

export default class CountRepository implements ICountRepository {
  private store: ICounterStore

  constructor(store: ICounterStore) {
    this.store = store
  }
  increment(): void {
    this.store.counter.increment()
  }
  decrement(): void {
    this.store.counter.decrement()
  }
  reset(): void {
    this.store.counter.reset()
  }

}