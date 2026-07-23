import React from 'react';
import {
  Image,
  ImageBackground,
  Pressable,
  ScrollView,
  StatusBar,
  StyleSheet,
  Text,
  View,
} from 'react-native';
import {GLOBAL_FONT_FAMILY, POLICIES_COLOR_SCHEMA} from '../../helpers/utils';
import CategoryHeaderSquareBottom
  from '../../../asserts/Images/Insurances/Categories-Header.png';
import {globalStyles} from '../../helpers/globalStyles';

const Wallet = ({navigation}) => {
  const motoringInsuranceClicked = () => {
    navigation.navigate('MotorInsuranceDashboard');
  };

  const propertInsuranceClicked = () => {
    navigation.navigate('PropertyInsuranceDashboard');
  };

  const healthInsuranceClicked = () => {
    navigation.navigate('HealthInsuranceDashboard');
  };

  const businessInsuranceClicked = () => {
    navigation.navigate('BusinessInsurancesDashboard');
  };

  const financeClicked = () => {
    navigation.navigate('FinanaceDashboard');
  };

  const utilityBilleClicked = () => {
    navigation.navigate('UtilityDashboard');
  };

  const categoryDashboardClicked = (index) => {
    switch (index) {
      case 0:
        navigation.navigate('MotorInsuranceDashboard');
        break;
      case 1:
        navigation.navigate('PropertyInsuranceDashboard');
        break;
      case 2:
        navigation.navigate('HealthInsuranceDashboard');
        break;
      case 3:
        navigation.navigate('UtilityDashboard');
        break;
      case 4:
        navigation.navigate('FinanaceDashboard');
        break;
      case 5:
        navigation.navigate('BusinessInsurancesDashboard');
        break;
      default:
        break;
    }
  };

  return (
      <ScrollView style={globalStyles.containerColor}>
        <StatusBar
            barStyle="light-content"
            backgroundColor="transparent"
            translucent={true}
        />
        <ImageBackground
            source={CategoryHeaderSquareBottom}
            style={{aspectRatio: 2}}
            imageStyle={{
              height: 200,
              // borderBottomLeftRadius: 40,
              // borderBottomRightRadius: 40,
            }}
        />
        <Text style={styles.titleText}>Policies you can add</Text>
        <Text style={styles.subTitleText}>Chose a category to add a
          policy</Text>
        <View style={styles.dashboardContent}>
          <View style={styles.dashboardInsurancesGrid}>
            {
              [1, 2, 3, 4].map((item, index) => {
                const {
                  text,
                  color,
                  topColor,
                  bottomColor,
                  imagePath,
                  bgColor,
                } = POLICIES_COLOR_SCHEMA[index];
                return (
                    <Pressable
                        style={styles.dashboardInsurancesGridItem}
                        onPress={() => categoryDashboardClicked(index)}
                        key={index}
                    >
                      <View
                          style={{
                            padding: 25,
                            borderRadius: 8,
                            backgroundColor: bgColor,
                          }}
                      >
                        <Image
                            style={styles.dashboardInsurancesGridItemImage}
                            resizeMode={'contain'}
                            source={imagePath}
                        />
                        <Text
                            style={[
                              styles.dashboardInsurancesGridItemText,
                              {color},
                            ]}
                        >{text}</Text>
                      </View>
                    </Pressable>
                );
              })
            }
          </View>
        </View>
      </ScrollView>
  );
};

const styles = StyleSheet.create({
  titleText: {
    fontFamily: GLOBAL_FONT_FAMILY.HEADING.Bold,
    fontSize: 26,
    marginTop: -170,
    color: '#ffffff',
    marginLeft: 18,
  },
  subTitleText: {
    marginTop: 12,
    marginLeft: 18,
    fontFamily: GLOBAL_FONT_FAMILY.Medium,
    fontSize: 16,
    marginRight: 90,
    marginBottom: 30,
    color: '#ffffff',
  },
  motoringView: {
    // backgroundColor: 'rgb(230, 224, 239)',
    marginHorizontal: 18,
    height: 125,
    borderRadius: 6,
    marginTop: 26,
  },
  motoringIcon: {
    height: 26,
    width: 38,
    marginLeft: 20,
    marginTop: 35,
  },
  propertyIcon: {
    height: 31,
    width: 38,
    marginTop: 31,
    marginLeft: 20,
  },
  healthIcon: {
    height: 31,
    width: 31,
    marginLeft: 20,
    marginTop: 28,
  },
  businessIcon: {
    height: 35,
    width: 34,
    marginLeft: 20,
    marginTop: 28,
    marginBottom: 7,
  },
  financeIcon: {
    height: 28,
    width: 28,
    marginLeft: 20,
    marginTop: 26,
  },
  utilityIcon: {
    height: 44,
    width: 34,
    marginLeft: 20,
    marginTop: 20,
  },
  categoryTitleText: {
    fontFamily: GLOBAL_FONT_FAMILY.Bold,
    fontSize: 28,
  },
  propertyView: {
    backgroundColor: 'rgb(246, 240, 249)',
    marginHorizontal: 18,
    height: 125,
    borderRadius: 6,
    marginTop: 10,
  },
  healthView: {
    backgroundColor: 'rgb(195, 285, 248)',
    marginHorizontal: 18,
    height: 125,
    borderRadius: 6,
    marginTop: 10,
  },
  businessView: {
    backgroundColor: 'rgb(188, 227, 232)',
    marginHorizontal: 18,
    height: 125,
    borderRadius: 6,
    marginTop: 10,
  },
  financeView: {
    backgroundColor: 'rgb(202, 219, 225)',
    marginHorizontal: 18,
    height: 125,
    borderRadius: 6,
    marginTop: 10,
  },
  utilityView: {
    backgroundColor: 'rgb(237, 205, 197)',
    marginHorizontal: 18,
    height: 125,
    borderRadius: 6,
    marginTop: 10,
  },
  dashboardContent: {
    padding: 16,
  },
  dashboardInsurancesGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
  },
  dashboardInsurancesGridItem: {
    width: '49%',
    // padding: 25,
    marginBottom: 7,
    // borderRadius: Platform.OS === 'ios' ? 6 : 2,
  },
  dashboardInsurancesGridItemImage: {
    width: 32,
    height: 32,
  },
  dashboardInsurancesGridItemText: {
    fontFamily: GLOBAL_FONT_FAMILY.Bold,
    fontSize: 18,
    lineHeight: 20,
    letterSpacing: -0.27,
    marginTop: 5,
  },
});

export {Wallet};
