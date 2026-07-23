import React from 'react';
import {
  Dimensions,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  View,
} from 'react-native';
import MaterialCommunityIcons
  from 'react-native-vector-icons/MaterialCommunityIcons';
import Ionicons from 'react-native-vector-icons/Ionicons';
import {globalStyles} from '../../helpers/globalStyles';
import {GLOBAL_FONT_FAMILY} from '../../helpers/utils';
import LinearGradient from 'react-native-linear-gradient';
import {CommonActions} from '@react-navigation/native';

const DigitalMonitorNewUser = ({navigation}) => {
  const screenWidth = Dimensions.get('window').width;

  const addPolicyClicked = () => {
    navigation.dispatch(
        CommonActions.reset({
          index: 0,
          routes: [
            {name: 'Categories'},
          ],
          // actions: [ CommonActions.navigate({ routeName: 'Categories'}) ]
          actions: navigation.navigate('Categories'),
        }),
    );
  };

  return (
      <ScrollView style={[styles.container, globalStyles.containerColor]}>
        <Text style={styles.titleText}>See how much you are spending?</Text>
        <View style={[globalStyles.aic, {marginVertical: 36}]}>
          <MaterialCommunityIcons name="chart-donut-variant"
                                  size={screenWidth / 2}
                                  color="rgb(218, 218, 218)"/>
        </View>
        <Text style={styles.contentText}>Our digital monitor tells you how much
          you are spending on policies yearly and also categorises it based on
          insurance types.{'\n\n'}Unfortunately, this feature is available for
          only who have added their policies to the app.{'\n\n'}We can see you
          have not added any policies yet.{'\n\n'}Start adding your policies now
          to use this feature.</Text>
        <Pressable style={globalStyles.mb30} onPress={addPolicyClicked}>
          <LinearGradient
              start={{x: 0, y: 0}}
              end={{x: 0, y: 1}}
              colors={[
                'rgba(87,57,106,1)',
                'rgba(23,52,86,1)',
              ]}
              style={styles.addPolicyButton}
          >
            <Ionicons name="md-add-circle-outline" size={24} color="#ffffff"/>
            <Text style={styles.addText}>Add a policy</Text>
          </LinearGradient>
        </Pressable>
      </ScrollView>
  );
};

const styles = StyleSheet.create({
  container: {
    marginVertical: 20,
    marginHorizontal: 18,
    backgroundColor: '#ffffff',
    borderRadius: 6,
  },
  titleText: {
    color: 'rgb(51, 51, 51)',
    marginHorizontal: 45,
    marginTop: 23,
    fontFamily: GLOBAL_FONT_FAMILY.HEADING.Bold,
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

export {DigitalMonitorNewUser};
