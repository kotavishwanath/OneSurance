import React from 'react';
import {Image, StatusBar, StyleSheet, Text, View} from 'react-native';
import wifiSlash from '../../../asserts/Images/wifiSlash.png';
import {GLOBAL_FONT_FAMILY} from '../../helpers/utils';
import {Button} from '../../components';
import RNRestart from 'react-native-restart';

const styles = StyleSheet.create({
  ids: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },
  idsLogo: {
    width: 140,
    height: 140,
  },
  idsTitle: {
    fontFamily: GLOBAL_FONT_FAMILY.SemiBold,
    fontSize: 18,
    lineHeight: 22,
    letterSpacing: -0.27,
    color: 'rgb(34, 34, 34)',
    textAlign: 'center',
    marginTop: '60%',
  },
  idsSubTitle: {
    fontFamily: GLOBAL_FONT_FAMILY.Regular,
    fontSize: 14,
    lineHeight: 22,
    letterSpacing: -0.21,
    color: 'rgb(51, 51, 51)',
    textAlign: 'center',
    marginTop: 8,
  },
  idsButton: {
    width: 300,
    borderRadius: 30,
    marginTop: 26,
  },
});

const restartApp = () => {
  RNRestart.Restart();
};

const InternetDisconnected = () => {
  return (
      <View style={styles.ids}>
        <StatusBar barStyle="dark-content" backgroundColor="transparent"/>
        <Image
            source={wifiSlash}
            resizeMode="contain"
            style={styles.idsLogo}
        />
        <Text style={styles.idsTitle}>No internet connection</Text>
        <Text style={styles.idsSubTitle}>Please check your internet
          connection.</Text>
        <Button
            text="Try again"
            buttonStyle={styles.idsButton}
            onPress={restartApp}
        />
      </View>
  );
};

export {InternetDisconnected};
