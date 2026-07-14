import React from 'react';
import { View, ActivityIndicator, Text } from 'react-native';
import { useAuth } from '../context/AuthContext';
import AuthStack from './AuthStack';
import MainTabNavigator from './MainTabNavigator';
import { colors } from '../theme/colors';

export default function RootNavigator() {
  const { isLoggedIn, isLoading } = useAuth();

  if (isLoading) {
    return (
      <View className="flex-1 items-center justify-center bg-bg">
        <ActivityIndicator size="large" color={colors.cyan} />
        <Text
          style={{ fontFamily: 'VT323' }}
          className="text-textMuted text-lg mt-4"
        >
          Loading KampusMarket...
        </Text>
      </View>
    );
  }

  return isLoggedIn ? <MainTabNavigator /> : <AuthStack />;
}