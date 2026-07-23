import React from 'react';
import {Pressable, ScrollView, StyleSheet, Text, View} from 'react-native';
import {GLOBAL_FONT_FAMILY} from '../../helpers/utils';
import EvilIcons from 'react-native-vector-icons/EvilIcons';
import {globalStyles} from '../../helpers/globalStyles';

const ProfileOptions = ({navigation}) => {
  const personalDetailsButtonClicked = () => {
    navigation.navigate('YourPersonalDetails');
  };

  const updatePhoneNumberClicked = () => {
    navigation.navigate('UpdatePhoneNumberNavigator');
  };

  const changePasscodeClicked = () => {
    navigation.navigate('UpdatePasscodeNavigator');
  };

  const savedAddressClicked = () => {
    navigation.navigate('SavedAddressNavigator');
  };
  return (
      <ScrollView style={globalStyles.containerColor}>
        <View style={styles.topOptionsContainerView}>
          <Pressable style={styles.optionView}
                     onPress={personalDetailsButtonClicked}>
            <View style={globalStyles.fl1}>
              <Text style={styles.optionText}>Your personal details</Text>
            </View>
            <EvilIcons name="chevron-right" size={36}
                       style={styles.optionRightIcon}/>
          </Pressable>
          <View style={styles.borderView}/>
          <Pressable style={styles.optionView}
                     onPress={updatePhoneNumberClicked}>
            <View style={globalStyles.fl1}>
              <Text style={styles.optionText}>Update phone number</Text>
            </View>
            <EvilIcons name="chevron-right" size={36}
                       style={styles.optionRightIcon}/>
          </Pressable>
          <View style={styles.borderView}/>
          <Pressable style={styles.optionView} onPress={changePasscodeClicked}>
            <View style={globalStyles.fl1}>
              <Text style={styles.optionText}>Change your passcode</Text>
            </View>
            <EvilIcons name="chevron-right" size={36}
                       style={styles.optionRightIcon}/>
          </Pressable>
          <View style={styles.borderView}/>
          <Pressable style={styles.optionView} onPress={savedAddressClicked}>
            <View style={globalStyles.fl1}>
              <Text style={styles.optionText}>Your saved addresses</Text>
            </View>
            <EvilIcons name="chevron-right" size={36}
                       style={styles.optionRightIcon}/>
          </Pressable>
        </View>
      </ScrollView>
  );
};

const styles = StyleSheet.create({
  topOptionsContainerView: {
    backgroundColor: '#ffffff',
    borderRadius: 6,
    marginTop: 30,
    marginHorizontal: 18,
  },
  optionView: {
    flexDirection: 'row',
    height: 60,
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  optionText: {
    fontFamily: GLOBAL_FONT_FAMILY.Regular,
    fontSize: 18,
    letterSpacing: 0.03,
    color: 'rgba(51, 51, 51, 1)',
    marginLeft: 17,
  },
  optionRightIcon: {
    color: 'rgb(102, 102, 102)',
    marginRight: 20,
  },
  borderView: {
    height: 1,
    backgroundColor: 'rgb(239, 239, 239)',
  },
});

export {ProfileOptions};
