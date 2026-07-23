import React from 'react';
import {Image, ScrollView, StyleSheet, Text, View} from 'react-native';
import {globalStyles} from '../../helpers/globalStyles';
import {GLOBAL_FONT_FAMILY} from '../../helpers/utils';
import Wallet
  from '../../../asserts/Images/dashboard_images/DigitalWalletGray.png';
import {Button} from '../../components';

const DigitalWalletWithNoCards = () => {
  return (
      <ScrollView style={globalStyles.containerColor}>
        <View style={styles.containerView}>
          <Text style={styles.titleText}>Start adding your indentities</Text>
          <Image
              source={Wallet}
              style={{width: 162, height: 186, resizeMode: 'contain'}}
          />
          <Text style={styles.subtitleText}>Lorem ipsum dolor sit amet,
            consectetur adipiscing elit. Sed in aliquam tortor nulla aenean
            tortor, vitae nulla pretium quisque vitae aenean.</Text>
          <View style={styles.bottomButtonView}>
            <Button
                text={'Add your Identities'}
                buttonStyle={{
                  width: '80%',
                  marginHorizontal: 36,
                }}
            />
          </View>

        </View>
      </ScrollView>
  );
};

const styles = StyleSheet.create({
  containerView: {
    backgroundColor: '#ffffff',
    borderRadius: 10,
    marginHorizontal: 18,
    marginVertical: 20,
    alignItems: 'center',
  },
  titleText: {
    fontFamily: GLOBAL_FONT_FAMILY.HEADING.Bold,
    fontSize: 26,
    lineHeight: 30,
    letterSpacing: -0.39,
    color: 'rgb(51, 51, 51)',
    marginVertical: 33,
    marginHorizontal: 45,
    textAlign: 'center',
  },
  subtitleText: {
    fontFamily: GLOBAL_FONT_FAMILY.Regular,
    fontSize: 15,
    lineHeight: 19,
    letterSpacing: -0.23,
    textAlign: 'center',
    marginTop: 48,
    marginHorizontal: 32,
    marginBottom: 27,
  },
  bottomButtonView: {
    marginBottom: 76,
  },
});

export {DigitalWalletWithNoCards};
