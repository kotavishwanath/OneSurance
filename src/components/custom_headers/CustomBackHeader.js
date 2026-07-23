import React from 'react';
import {Image, Pressable, View} from 'react-native';
import {useNavigation} from '@react-navigation/native';
import PropTypes from 'prop-types';
import {styles} from './CustomHeaderStyles';
import chevronArrowLeft
  from '../../../asserts/Images/icons/NavChevronArrowLeft/ChevronArrowLeft.png';

const CustomBackHeader = ({onBack}) => {
  const {goBack} = useNavigation();

  const handleBack = () => {
    onBack ? onBack() : goBack();
  };

  return (
      <View style={styles.customHeader}>
        <View style={styles.chLeft}>
          <Pressable onPress={handleBack}>
            <Image source={chevronArrowLeft} style={styles.chLeftIcon}/>
          </Pressable>
        </View>
        <View style={styles.chCenter}/>
      </View>
  );
};

CustomBackHeader.propTypes = {
  onBack: PropTypes.func,
};

export {CustomBackHeader};
