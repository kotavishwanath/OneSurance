import React, {memo} from 'react';
import {Pressable, StyleSheet} from 'react-native';
import {useNavigation} from '@react-navigation/native';
import EvilIcons from 'react-native-vector-icons/EvilIcons';

const styles = StyleSheet.create({
  searchIconWrapper: {
    width: 60,
    height: '100%',
    alignItems: 'center',
    justifyContent: 'center',
  },
  searchIcon: {
    color: '#ffffff',
    fontSize: 25,
  },
});

const HeaderSearchIcon = memo(() => {
  const navigation = useNavigation();

  const goToSearchScreen = () => {
    console.log('Coming');
  };

  return (
      <Pressable style={styles.searchIconWrapper} onPress={goToSearchScreen}>
        <EvilIcons name="search" style={styles.searchIcon}/>
      </Pressable>
  );
});

export default HeaderSearchIcon;
