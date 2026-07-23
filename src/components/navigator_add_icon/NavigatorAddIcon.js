import React from 'react';
import {Pressable, StyleSheet} from 'react-native';
import {useNavigation} from '@react-navigation/native';
import FeatherIcons from 'react-native-vector-icons/Feather';

const styles = StyleSheet.create({
  backIconWrapper: {
    width: 60,
    height: '100%',
    alignItems: 'center',
    justifyContent: 'center',
  },
  backIcon: {
    color: '#ffffff',
    fontSize: 25,
  },
});

const NavigatorAddIcon = () => {
  const {navigate} = useNavigation();
  const redirectToAddDigitalWalletScreen = () => navigate('DigitalWallet');

  return (
      <Pressable style={styles.backIconWrapper}
                 onPress={redirectToAddDigitalWalletScreen}>
        <FeatherIcons name="plus" style={styles.backIcon}/>
      </Pressable>
  );
};

export default NavigatorAddIcon;
