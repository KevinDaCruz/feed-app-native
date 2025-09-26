import React from "react";
import { SafeAreaView } from "react-native-safe-area-context";
import { useHeaderHeight } from "@react-navigation/elements";
import { View, Text } from "react-native";

export const Feed = () => {
  const headerHeight = useHeaderHeight();
  return (
    <SafeAreaView style={{ flex: 1, paddingTop: headerHeight }}>
      <View>
        <Text>This will be the feed screen</Text>
      </View>
    </SafeAreaView>
  );
};
