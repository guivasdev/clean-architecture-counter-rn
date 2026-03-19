import { FC, useState } from "react"
import { ViewStyle } from "react-native"
import type { AppStackScreenProps } from "@/navigators/navigationTypes"
import { Screen } from "@/components/Screen"
import { Text } from "@/components/Text"
import { decrementAdapter, incrementAdapter } from "@/features/counter/adapters/counterAdapter"
import { Counter } from "@/features/counter/entities"
import { Button } from "@/components/Button"

interface HomeScreenProps extends AppStackScreenProps<"Home"> { }

export const HomeScreen: FC<HomeScreenProps> = () => {
  const [counter, setCounter] = useState(new Counter(0))

  const handleIncrement = () => {
    const newCounter = incrementAdapter(counter.count)
    setCounter(newCounter)
  }
  
  const handleDecrement = () => {
    const newCounter = decrementAdapter(counter.count)
    setCounter(newCounter)
  }

  return (
    <Screen style={$root} contentContainerStyle={{ flex: 1, justifyContent: 'center', alignItems: 'center' }} preset="scroll">
      <Text>{counter.count}</Text>
      <Button onPress={handleIncrement}>Increment</Button>
      <Button onPress={handleDecrement}>Decrement</Button>
    </Screen>
  )
}

const $root: ViewStyle = {
  flex: 1,
}