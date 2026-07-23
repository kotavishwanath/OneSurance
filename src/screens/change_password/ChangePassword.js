import React from 'react';
import {StyleSheet, View} from 'react-native';

const styles = StyleSheet.create({
  optionsView: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    height: 50,
  },
  optionTitle: {
    fontSize: 20,
    color: 'rgb(9,53,213)',
    marginLeft: '5%',
  },
  optionIcon: {
    marginRight: 10,
  },
  versionView: {
    marginTop: 40,
    justifyContent: 'center',
    alignItems: 'center',
  },
});

const ChangePassword = ({navigation}) => {
  const changePassword = () => {
    navigation.navigate('NumberVerification');
  };

  return (
      <View style={{flex: 1, backgroundColor: '#ffffff'}}>
      </View>
  );
};

export {ChangePassword};
