import { Pressable, PressableProps, Text } from 'react-native';

interface Props extends PressableProps {
    children: string
    color?: 'primary' | `secondary` | 'tertiary'
    variant?: 'contained' | 'text-only'
    className? : string
}
const CustomButton = ({ children, color, onPress, onLongPress, variant, className }: Props) => {

    const btnColor = {
        primary: 'bg-primary',
        secondary: 'bg-secondary',
        tertiary: 'bg-tertiary'
    }[color || 'primary'];

    const textColor = {
        primary: 'text-primary',
        secondary: 'text-secondary',
        tertiary: 'text-tertiary'
    }[color || 'primary'];

    if (variant === 'text-only') {
        return (
            <Pressable
                className={`p-3 ${className}`}
                onPress={onPress}
                onLongPress={onLongPress}
            >
                <Text className={`text-center ${textColor} font-work-medium`}>{children}</Text>
            </Pressable>
        )
    }

    return (
        <Pressable
            className={`p-3 rounded-md ${btnColor} active:opacity-80 ${className}`}
            onPress={onPress}
            onLongPress={onLongPress}
        >
            <Text className='text-white text-center font-work-medium' >{children}</Text>
        </Pressable>
    )
}

export default CustomButton