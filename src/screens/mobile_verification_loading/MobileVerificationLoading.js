import React, {useEffect} from 'react';
import {Image, Text, View} from 'react-native';
import {globalStyles} from '../../helpers/globalStyles';
import SpinnerImg from '../../../asserts/Images/Loader.gif';

const MobileVerificationLoading = ({navigation}) => {

  useEffect(() => {
    navigation.navigate('CreatePasscode');
  }, [5000]);

  return (
      <View style={[
        globalStyles.fl1,
        globalStyles.aic,
        globalStyles.containerColor]}>
        <Text
            style={[
              globalStyles.h1,
              globalStyles.bold,
              globalStyles.mt40,
              globalStyles.mb20,
            ]}
        >Verification is being sent now</Text>
        {/* <ActivityIndicator size="large" color={'#000000'}/> */}
        <Image source={SpinnerImg} style={{width: 100, height: 100}}/>
      </View>
  );
};

export {MobileVerificationLoading};
