import { View } from 'react-native'

import Header from '@/components/Header'
import SearchBar from '@/components/SearchBar'

const HomeScreen = () => {
  return (
    <View className='flex-1 bg-slate-900'>
      <Header />
      <SearchBar />
    </View>
  )
}

export default HomeScreen