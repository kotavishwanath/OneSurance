import React from 'react';
import {Image, Pressable, Text, View} from 'react-native';
import {useNavigation} from '@react-navigation/native';
import PropTypes from 'prop-types';
import {styles} from './CustomHeaderWithTitleStyles';
import chevronArrowLeft
  from '../../../asserts/Images/icons/NavChevronArrowLeft/ChevronArrowLeft.png';

const CustomHeaderWithTitle = ({onBack, title}) => {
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
        <View style={styles.chCenter}>
          <Text style={{fontSize: 17, fontWeight: '600'}}>{title}</Text>
        </View>
      </View>
  );
};

CustomHeaderWithTitle.propTypes = {
  onBack: PropTypes.func,
  title: PropTypes.string,
};

export {CustomHeaderWithTitle};
