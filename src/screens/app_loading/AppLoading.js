import React from 'react';
import {Image, SafeAreaView, StatusBar} from 'react-native';
import {globalStyles} from '../../helpers/globalStyles';
import SpinnerImg from '../../../asserts/Images/Loader.gif';
import CompanyLogo from '../../../asserts/Images/CompanyLogo.png';

const AppLoading = ({navigation}) => {
  /*
  useEffect(
    () => {
    //  setTimeout(() => { navigation.navigate('Modal1') }, 3000)
    navigation.navigate('Modal1')
    }
  ), [];
  */
  return (
      <>
        <StatusBar barStyle="dark-content" backgroundColor="#ffffff"/>
        <SafeAreaView
            style={[
              globalStyles.fl1,
              globalStyles.jcc,
              globalStyles.aic,
              globalStyles.whiteBC,
            ]}
        >
          <Image source={CompanyLogo}
                 style={{width: '80%', height: 90, marginBottom: 70}}/>
          <Image source={SpinnerImg} style={{width: 100, height: 100}}/>
          {/* <Text
              style={{
                fontFamily: GLOBAL_FONT_FAMILY.Regular,
                textAlign: 'center',
                fontSize: 14,
                lineHeight: 22,
                color: 'rgb(51, 51, 51)',
                marginTop: 15,
              }}>Loading.. Please wait!</Text> */}
        </SafeAreaView>
      </>
  );
};

export {AppLoading};
