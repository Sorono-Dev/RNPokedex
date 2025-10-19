import { Text, View } from 'react-native'

export default function Header() {
  return (
    <View className='w-full justify-center items-center p-4'>
      <Text style={{ fontSize: 25, fontFamily: 'Minecraftia', color: '#ffba00' }}>Pokédex</Text>
      <Text className='font-[Minecraftia] text-amber-400'>Gotta catch'em all!</Text>
      <Text className='text-normal text-red-500'>by ソロ</Text>
    </View>
  )
}