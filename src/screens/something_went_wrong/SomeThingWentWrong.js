import React from 'react';
import {Image, SafeAreaView, StatusBar, Text} from 'react-native';
import {globalStyles} from '../../helpers/globalStyles';
import SomethingWentWrong from '../../../asserts/Images/SomethingWentWrong.png';
import {GLOBAL_FONT_FAMILY} from '../../helpers/utils';
import {Button} from '../../components';

const SomeThingWentWrong = ({navigation}) => {
  return (
      <>
        <StatusBar barStyle="dark-content" backgroundColor="#ffffff"/>
        <SafeAreaView
            style={[
              globalStyles.fl1,
              globalStyles.jcc,
              globalStyles.aic,
              //   globalStyles.whiteBC,
            ]}
        >
          <Image source={SomethingWentWrong} style={{width: 150, height: 134}}/>
          <Text
              style={{
                fontFamily: GLOBAL_FONT_FAMILY.SemiBold,
                textAlign: 'center',
                fontSize: 18,
                lineHeight: 22,
                color: 'rgb(34, 34, 34)',
                marginTop: 80,
              }}>Error!</Text>
          <Text
              style={{
                fontFamily: GLOBAL_FONT_FAMILY.Regular,
                textAlign: 'center',
                fontSize: 14,
                lineHeight: 22,
                color: 'rgb(51, 51, 51)',
                marginTop: 8,
              }}>Something went wrong without server. Please check after
            sometime..</Text>
          <Button
              text="Try again"
              onPress={() => console.log('Need to check the internet')}
              disabled={false}
              buttonStyle={[globalStyles.mt20, globalStyles.w80]}
          />
        </SafeAreaView>
      </>
  );
};

export {SomeThingWentWrong};
