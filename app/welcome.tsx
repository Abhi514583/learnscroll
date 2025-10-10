import { SafeAreaView } from 'react-native-safe-area-context';
import { View, Text, TouchableOpacity } from 'react-native';
import { useRouter } from 'expo-router';

export default function Welcome() {
  const router = useRouter();
  return (
    <SafeAreaView className="flex-1 bg-white">
      <View className="flex-1 items-center justify-center">
        <Text className="text-3xl font-extrabold">LearnScroll</Text>
        <TouchableOpacity
          className="mt-6 bg-green-600 px-6 py-4 rounded-2xl"
          onPress={() => router.push('/(tabs)/home')}
        >
          <Text className="text-white font-semibold">Start</Text>
        </TouchableOpacity>
      </View>
    </SafeAreaView>
  );
}
