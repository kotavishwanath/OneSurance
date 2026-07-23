import React, {useRef, useState} from 'react';
import {FlatList, Image, Pressable, StatusBar, Text, View} from 'react-native';
import {deviceHeight, deviceWidth} from '../../helpers/utils';
import {globalStyles} from '../../helpers/globalStyles';
import styles from './LandingStyles';

const items = [
  {
    imgPath: require('../../../asserts/Images/SlideImage1.png'),
    title: '1surance',
    text: 'One stop solution for all your insurance and utility billing needs',
    backgroundImg: require('../../../asserts/Images/SlideBg1.png'),
  },
  {
    imgPath: require('../../../asserts/Images/SlideImage2.png'),
    title: 'Digitalise',
    text: 'Get reminders for renewals',
    backgroundImg: require('../../../asserts/Images/SlideBg2.png'),
  },
  {
    imgPath: require('../../../asserts/Images/SlideImage3.png'),
    title: 'Security',
    text: 'Trust your data to be in responsible hands',
    backgroundImg: require('../../../asserts/Images/SlideBg3.png'),
  },
  {
    imgPath: require('../../../asserts/Images/SlideImage4.png'),
    title: 'Deals',
    text: 'We suggest better deals for your insurances',
    backgroundImg: require('../../../asserts/Images/SlideBg4.png'),
  },
];

const Landing = (props) => {
  const [activeSlide, setActiveSlide] = useState(0);
  const elementsRef = useRef(null);

  const _renderItem = ({item}) => {
    return (
        <View style={[styles.lsCarouselItem, {width: deviceWidth}]}>
          <View
              style={[
                globalStyles.jcc,
                globalStyles.aic,
                globalStyles.ml30,
                globalStyles.mr30,
                globalStyles.mt40,
              ]}
          >
            <Image
                style={styles.lsCarouselItemImage}
                resizeMode="contain"
                source={item.imgPath}
            />
          </View>
          <Image
              style={styles.lsCarouselItemBGImage}
              resizeMode="stretch"
              source={item.backgroundImg}
          />
          {_pagination()}
          <View style={styles.lsCarouselItemContent}>
            <Text style={styles.lsCarouselItemSubHeading}>{item.text}</Text>
          </View>
          {/* {
            activeSlide === 3 && ( */}
          <View style={styles.lsViewBottom}>
            <Pressable
                style={styles.signupButton}
                onPress={redirectToAgreementScreen}
            >
              <Text style={styles.signupButtonText}>Sign up</Text>
            </Pressable>
            <Pressable
                style={styles.loginButton}
                onPress={redirectToLoginScreen}
            >
              <Text style={styles.loginButtonText}>Login</Text>
            </Pressable>
          </View>
          {/* )
          } */}
        </View>
    );
  };

  const _pagination = () => {
    return (
        // style={{marginTop: -124}} marginBottom: 24
        <View style={{
          flexDirection: 'row',
          alignItems: 'center',
          marginLeft: -(deviceWidth / 1.5),
          marginTop: deviceHeight / 7,
        }}>
          {items.map((_, index) => (
              <View
                  key={index}
                  style={index === activeSlide ? {
                    width: 26,
                    height: 10,
                    borderRadius: 5,
                    backgroundColor: '#ffffff',
                    marginHorizontal: 3,
                  } : {
                    width: 10,
                    height: 10,
                    borderRadius: 5,
                    borderWidth: 1,
                    backgroundColor: 'transparent',
                    borderColor: '#ffffff',
                    marginHorizontal: 3,
                  }}
              />
          ))}
        </View>
    );
  };

  const handleScroll = (event) => {
    const index = Math.round(
        event.nativeEvent.contentOffset.x / deviceWidth);
    if (index !== activeSlide) {
      setActiveSlide(index);
    }
  };

  const redirectToAgreementScreen = () => {
    props.navigation.navigate('AgreeTerms');
  };

  const redirectToLoginScreen = () => {
    props.navigation.navigate('MobileNumber', {
      from: 'login',
    });
  };

  return (
      <View style={[styles.lsView, globalStyles.containerColor]}>
        <StatusBar barStyle="dark-content" backgroundColor="#ffffff"/>
        <View style={styles.lsViewTop}>
          {/* {_pagination()} */}
          <FlatList
              ref={elementsRef}
              data={items}
              renderItem={_renderItem}
              keyExtractor={(item, index) => `${item.title}-${index}`}
              horizontal
              pagingEnabled
              showsHorizontalScrollIndicator={false}
              onMomentumScrollEnd={handleScroll}
          />
        </View>
        {/* <View style={styles.lsViewBottom}>

          <Pressable
              style={[
                globalStyles.fdr,
                globalStyles.jcc,
                globalStyles.aic,
                globalStyles.mt25,
              ]}
              onPress={redirectToLoginScreen}
          >
            <Text style={styles.lsViewBottomText}>Already have an
              account?</Text>
          </Pressable>
        </View> */}
      </View>
  );
};

export {Landing};
