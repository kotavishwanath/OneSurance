import React from 'react';
import {Button, SafeAreaView, ScrollView, Text} from 'react-native';
import {globalStyles} from '../../helpers/globalStyles';

const Terms = (props) => {
  return (
      <SafeAreaView style={globalStyles.containerColor}>
        <Button title="Done" onPress={() => props.navigation.pop()}/>
        <ScrollView style={{marginTop: 40}}>
          <Text>
            info Launching iPhone 11 (iOS 13.6)
            info Building (using "xcodebuild -workspace OnSurance.xcworkspace
            -configuration Debug -scheme OnSurance -destination
            id=C91D4DC1-0092-482F-858D-ED9BA90F443A")
            (node:29310) Warning: Accessing non-existent property 'padLevels' of
            module exports inside circular dependency
            (Use `node --trace-warnings ...` to show where the warning was
            created)
            success Successfully built the app
            info Installing
            "/Users/VishwanathKota/Library/Developer/Xcode/DerivedData/OnSurance-ctvgnlwydwbdzhhfexumulgllosw/Build/Products/Debug-iphonesimulator/OnSurance.app"
            info Launching "org.reactjs.native.example.OnSurance"
            success Successfully launched the app on the simulator
            Vishwanaths-MacBook-Pro:OnSurance VishwanathKota$
          </Text>
        </ScrollView>
      </SafeAreaView>

  );
};

export {Terms};
