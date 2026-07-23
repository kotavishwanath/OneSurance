import React, {useEffect, useState} from 'react';
import {globalStyles} from '../../helpers/globalStyles';
import {Image, Pressable, StyleSheet, View} from 'react-native';
import FeatherIcon from 'react-native-vector-icons/Feather';
import {deviceWidth} from '../../helpers/utils';
import {Button} from '../button/Button';

const styles = StyleSheet.create({
  lsCarouselWrapper: {
    flexDirection: 'column'
  },
  lsCarouselItem: {
    width: deviceWidth - 96,
    position: 'relative',
    backgroundColor: '#ffffff',
    elevation: 5,
    zIndex: 1
  },
  lsCarouselLeftArrow: {
    width: 30,
    justifyContent: 'center',
  },
  lsCarouselRightArrow: {
    width: 30,
    alignItems: 'flex-end',
    justifyContent: 'center',
  },
  lsCarouselItemImage: {
    width: '100%',
    height: 200,
  },
  lsCarouselAddMoreButton: {
    width: 150,
    marginBottom: 15,
    alignSelf: 'flex-end',
  },
  lsCarouselItemDeleteIcon: {
    position: 'absolute',
    top: 10,
    right: 10,
    zIndex: 10,
  },
  lsCarouselBulletSection: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    marginTop: 10
  },
  lsCarouselBullet: {
    width: 8,
    height: 8,
    backgroundColor: '#bdbdbd',
    borderRadius: 4,
    marginHorizontal: 2,
    elevation: 1
  },
  lsCarouselBulletActive: {
    width: 8,
    height: 8,
    backgroundColor: 'gray',
    borderRadius: 4,
    marginHorizontal: 2
  }
});

const CustomCarousel = ({data = [], isBase64 = false, onDelete}) => {
  const [activeSlide, setActiveSlide] = useState(0);

  useEffect(() => {
    setActiveSlide(0);
  }, [data]);

  const handlePrevSlide = () => {
    if (activeSlide > 0) {
      setActiveSlide(prevState => prevState - 1);
    } else setActiveSlide(data.length - 1);
  };

  const handleNextSlide = () => {
    if (activeSlide < data.length - 1) {
      setActiveSlide(prevState => prevState + 1);
    } else setActiveSlide(0);
  };

  if (data.length < 1) {
    return null;
  }

  const imageUri = isBase64 ? `data:image/gif;base64,${data?.[activeSlide]}` : data?.[activeSlide];
  const renderBullets = data.map((value, index) => <View key={index} style={ index === activeSlide ? styles.lsCarouselBulletActive : styles.lsCarouselBullet }/>)
  const handleDelete = () => onDelete && onDelete(activeSlide);

  return (
      <View style={styles.lsCarouselWrapper}>
        <View style={[globalStyles.fl1, globalStyles.fdr]}>
          <Pressable
              style={styles.lsCarouselLeftArrow}
              onPress={handlePrevSlide}
          >
            <FeatherIcon
                name="chevron-left"
                size={25}
                color="#000000"
            />
          </Pressable>
          <View style={styles.lsCarouselItem}>
            {
              data.length > 1 && (
                  <FeatherIcon
                      name="trash-2"
                      size={20}
                      style={styles.lsCarouselItemDeleteIcon}
                      onPress={handleDelete}
                  />
              )
            }
            <Image
                style={styles.lsCarouselItemImage}
                resizeMode="center"
                source={{uri: imageUri}}
            />
          </View>
          <Pressable
              style={styles.lsCarouselRightArrow}
              onPress={handleNextSlide}
          >
            <FeatherIcon
                name="chevron-right"
                size={25}
                color="#000000"
            />
          </Pressable>
        </View>
        <View style={styles.lsCarouselBulletSection}>
          {renderBullets}
        </View>
      </View>
  );
};

export default CustomCarousel;
