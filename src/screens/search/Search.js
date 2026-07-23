import React from 'react';
import {
  Dimensions,
  Image,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  View,
} from 'react-native';
import {CommonActions} from '@react-navigation/native';
import {useSelector} from 'react-redux';
import LinearGradient from 'react-native-linear-gradient';
import {GLOBAL_FONT_FAMILY} from '../../helpers/utils';
import {globalStyles} from '../../helpers/globalStyles';
import DiscountOutline from '../../../asserts/Images/DiscountOutline.png';
import BiPlus from '../../../asserts/Images/BiPlus.png';

const Search = ({navigation}) => {
  const {dashboardData} = useSelector(state => state.util);

  const addPolicyClicked = () => {
    navigation.dispatch(
        CommonActions.reset({
          index: 0,
          routes: [
            {name: 'Categories'},
          ],
          actions: navigation.navigate('Categories'),
        }),
    );
  };

  return (
      //This View should be shown if the policies are avaiable if not show the bottom scroll view by uncommenting it
      <ScrollView style={[styles.container]}>
        {
          dashboardData && dashboardData.AllPolicyCount[0] > 0 ? (
              <>
                <Text style={styles.titleText}>Coming soon...</Text>
                <View style={[globalStyles.aic, globalStyles.mt30]}>
                  <Image source={DiscountOutline} resizeMode="contain"
                         style={styles.discountImg}/>
                </View>
                <Text style={styles.contentText}>This functionality is not
                  available on the App yet, but will notify you when we are
                  ready</Text>
                <Pressable style={globalStyles.mb50} onPress={addPolicyClicked}>
                  <LinearGradient
                      start={{x: 0, y: 0}}
                      end={{x: 0, y: 1}}
                      colors={[
                        'rgba(87,57,106,1)',
                        'rgba(23,52,86,1)',
                      ]}
                      style={styles.addPolicyButton}
                  >
                    <Image source={BiPlus} style={{width: 24, height: 24}}/>
                    <Text style={styles.addText}>Add a policy</Text>
                  </LinearGradient>
                </Pressable>
              </>
          ) : (
              <>
                <Text style={styles.titleText}>Can’t see deals yet?</Text>
                <View style={[globalStyles.aic, globalStyles.mt30]}>
                  <Image source={DiscountOutline} resizeMode="contain"
                         style={styles.discountImg}/>
                </View>
                <Text style={styles.contentText}>We do not have your policy
                  information to show you suitable deals{'\n \n'}Add your
                  policies to utilise this feature.</Text>
                <Pressable style={globalStyles.mb50} onPress={addPolicyClicked}>
                  <LinearGradient
                      start={{x: 0, y: 0}}
                      end={{x: 0, y: 1}}
                      colors={[
                        'rgba(87,57,106,1)',
                        'rgba(23,52,86,1)',
                      ]}
                      style={styles.addPolicyButton}
                  >
                    <Image source={BiPlus} style={{width: 24, height: 24}}/>
                    <Text style={styles.addText}>Add a policy</Text>
                  </LinearGradient>
                </Pressable>
              </>
          )
        }
      </ScrollView>

//-----------------------------------------------------

      // <ScrollView style={styles.container}>
      // </ScrollView>
  );
};

const styles = StyleSheet.create({
  discountImg: {
    width: Dimensions.get('window').width / 2,
    height: Dimensions.get('window').width / 2,
    marginBottom: 54,
  },
  container: {
    marginVertical: 20,
    marginHorizontal: 18,
    backgroundColor: '#ffffff',
    borderRadius: 10,
  },
  titleText: {
    color: 'rgb(51, 51, 51)',
    marginHorizontal: 45,
    marginTop: 23,
    fontFamily: GLOBAL_FONT_FAMILY.Bold,
    fontSize: 26,
    textAlign: 'center',
    lineHeight: 30,
    letterSpacing: -0.39,
  },
  contentText: {
    color: 'rgb(51, 51, 51)',
    marginHorizontal: 32,
    fontFamily: GLOBAL_FONT_FAMILY.Regular,
    fontSize: 15,
    textAlign: 'center',
    lineHeight: 19,
    letterSpacing: -0.23,
  },
  addPolicyButton: {
    justifyContent: 'center',
    alignItems: 'center',
    flexDirection: 'row',
    marginTop: 54,
    marginHorizontal: 38,
    height: 50,
    borderRadius: 25,
  },
  addText: {
    color: '#ffffff',
    marginHorizontal: 15,
    fontFamily: GLOBAL_FONT_FAMILY.SemiBold,
    fontSize: 16,
  },
});

export {Search};
