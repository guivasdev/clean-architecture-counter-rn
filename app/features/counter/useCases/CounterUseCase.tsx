import ICountRepository from "../interfaces/repositories/ICountRepository"

export default class CounterUseCase {
    private countRepository: ICountRepository

    constructor(countRepository: ICountRepository) {
        this.countRepository = countRepository
    }

    increment() {
        this.countRepository.increment()
    }
    decrement() {
        this.countRepository.decrement()
    }

}