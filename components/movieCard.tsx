// Import Link của Expo Router để chuyển trang
import { Link } from 'expo-router';

// Import React
import React from 'react';

// Import các component của React Native
import { Image, Text, TouchableOpacity, View } from 'react-native';

// Import icon từ thư mục constants
import { icons } from '../constants/icons';

// Component MovieCard nhận dữ liệu của 1 bộ phim
const MovieCard = ({ id, poster_path, title, vote_average, release_date }: Movie) => {
  return (
    // Khi bấm vào card sẽ chuyển đến trang /movies/:id
    <Link href={`/movies/${id}`} asChild>
      {/* TouchableOpacity giúp card có thể bấm được và có hiệu ứng mờ */}
      <TouchableOpacity className="w-[30%]">
        {/* Hiển thị ảnh poster */}
        <Image
          source={{
            // Nếu API có poster thì dùng ảnh từ TMDB
            uri: poster_path
              ? `https://image.tmdb.org/t/p/w500${poster_path}`
              : // Nếu không có thì dùng ảnh mặc định
                'https://placehold.co/600x400/1a1a1a/ffffff.png',
          }}
          // Chiều cao 52, rộng 100%, bo góc
          className="h-52 w-full rounded-lg"
          // Ảnh được cắt để vừa khung
          resizeMode="cover"
        />

        {/* Tiêu đề phim */}
        <Text
          className="mt-2 text-sm font-bold text-white"
          numberOfLines={1} // Chỉ hiển thị 1 dòng, dài quá sẽ ...
        >
          {title}
        </Text>

        {/* Hàng chứa icon sao và điểm đánh giá */}
        <View className="flex-row items-center justify-start gap-x-1">
          {/* Icon ngôi sao */}
          <Image source={icons.star} className="size-4" />

          {/* Điểm đánh giá */}
          <Text className="text-xs text-white">
            {/* TMDB chấm theo thang 10.
                Chia 2 để đổi sang thang 5 và làm tròn. */}
            {Math.round(vote_average / 2)}
          </Text>
        </View>

        {/* Hàng chứa năm phát hành */}
        <View className="flex-row items-center justify-between">
          <Text className="mt-1 text-xs font-medium text-[#c5c4c4]">
            {/* release_date có dạng:
                "2023-07-15"

                split('-') =>
                ["2023","07","15"]

                [0] => "2023"
            */}

            {release_date?.split('-')[0]}
          </Text>
        </View>
      </TouchableOpacity>
    </Link>
  );
};

// Export component để sử dụng ở nơi khác
export default MovieCard;
