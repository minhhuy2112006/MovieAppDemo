import { icons } from '@/constants/icons';
import React from 'react';
import { Image, TextInput, View } from 'react-native';

interface Props {
  placeholder: string;
  value: string;
  onPress?: () => void;
  onChangeText: (text: string) => void;
}

const SearchBar = ({ placeholder, value, onPress, onChangeText }: Props) => {
  return (
    <View className="flex-row items-center rounded-full py-4">
      {/* Icon Search */}
      <Image source={icons.search} className="size-5" resizeMode="contain" tintColor="#ab8bff" />

      {/* Text Input */}
      <TextInput
        onPress={onPress}
        placeholder={placeholder}
        value={value}
        onChangeText={onChangeText}
        placeholderTextColor="#a8b5db"
        className="ml-2 flex-1 text-white"
      />
    </View>
  );
};

export default SearchBar;
