import React, {memo} from 'react';
import {Pressable, StyleSheet} from 'react-native';
import EvilIcons from 'react-native-vector-icons/EvilIcons';
import {useNavigation} from '@react-navigation/native';

const styles = StyleSheet.create({
  userIconWrapper: {
    width: 60,
    height: '100%',
    alignItems: 'center',
    justifyContent: 'center',
  },
  userIcon: {
    color: '#ffffff',
    fontSize: 27,
  },
});

const DashboardLeftIcon = memo(() => {
  const navigation = useNavigation();

  const goToProfileScreen = () => {
    navigation.navigate('YourPersonalDetails');
  };

  return (
      <Pressable style={styles.userIconWrapper} onPress={goToProfileScreen}>
        <EvilIcons name="user" style={styles.userIcon}/>
      </Pressable>
  );
});

export default DashboardLeftIcon;
