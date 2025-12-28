import { Ionicons } from '@expo/vector-icons'
import { DrawerActions, useNavigation } from '@react-navigation/native'
import { Pressable } from 'react-native'

const CustomHeaderLeft = () => {
  const navigation = useNavigation()

  const handlePress = () => {
    if (navigation.canGoBack()) {
      navigation.goBack()
    } else {
      navigation.dispatch(DrawerActions.toggleDrawer())
    }
  }

  const iconName = navigation.canGoBack() ? 'arrow-back-outline' : 'grid-outline'

  return (
    <Pressable onPress={handlePress} style={{ paddingHorizontal: 12 }}>
      <Ionicons name={iconName} size={24} />
    </Pressable>
  )
}

export default CustomHeaderLeft
