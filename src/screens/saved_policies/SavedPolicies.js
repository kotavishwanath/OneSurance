import React, {useEffect, useState} from 'react';
import {Image, Pressable, ScrollView, Text, View} from 'react-native';
import {useSelector} from 'react-redux';
import Toast from 'react-native-simple-toast';
import {InsurancePolicyCard} from '../../components/insurance_policy_card/InsurancePolicyCard';
import axiosInstance from '../../helpers/axiosInstance';
import {P} from '../../components';
import {globalStyles} from '../../helpers/globalStyles';
import {styles} from './SavedPoliciesStyles';
import SpinnerImg from '../../../asserts/Images/Loader.gif';

const POLICIES_TYPE = [
  'All Policies',
  'Motor Policies',
  'Property Policies',
  'Health Policies',
  'Utility Bills',
  'Archived Policies',
];

const SavedPolicies = ({navigation}) => {
  const [activePolityType, setActivePolicyType] = useState(0);
  const [policiesList, setPoliciesList] = useState({
    All: [],
    MotorInsurancePolicies: [],
    PropertyInsurancePolicies: [],
    HealthInsurancePolicies: [],
    UtilityInsurancePolicies: [],
    ArchivedPolicies: [],
    loading: true,
  });

  const {customerId} = useSelector(state => state.userData);

  useEffect(() => {
    return navigation.addListener('focus', () => {
      setPoliciesList(prevState => ({...prevState, loading: true}));
      getArchivedPolicies();
    });
  }, []);

  const getArchivedPolicies = () => {
    axiosInstance.get(
        `/products/common/get/archive/policies/${customerId}?id=${customerId}`).
        then(response => {
          const {status, data} = response;
          if (status === 200) {
            getSavedPoliciesData(data?.ArchivePolicies ?? []);
          } else {
            getSavedPoliciesData([]);
          }
        }).
        catch(() => {
          getSavedPoliciesData([]);
        });
  };

  const getSavedPoliciesData = archivePolicyList => {
    axiosInstance.get(
        `/products/common/active/policies/${customerId}?id=${customerId}`).
        then(response => {
          const {status, data} = response;
          if (status === 200) {
            const {
              MotorInsurancePolicies = [],
              PropertyInsurancePolicies = [],
              HealthInsurancePolicies = [],
              UtilityInsurancePolicies = [],
            } = data;
            const AllPolicies = [
              ...MotorInsurancePolicies,
              ...PropertyInsurancePolicies,
              ...HealthInsurancePolicies,
              ...UtilityInsurancePolicies,
            ];
            const tempData = {
              All: AllPolicies,
              MotorInsurancePolicies: MotorInsurancePolicies,
              PropertyInsurancePolicies: PropertyInsurancePolicies,
              HealthInsurancePolicies: HealthInsurancePolicies,
              UtilityInsurancePolicies: UtilityInsurancePolicies,
              ArchivedPolicies: archivePolicyList,
              loading: false,
            };
            setPoliciesList(tempData);
          } else {
            setPoliciesList(prevData => ({
              ...prevData,
              loading: false,
            }));
          }
        }).
        catch(() => {
          setPoliciesList(prevData => ({
            ...prevData,
            loading: false,
          }));
          Toast.showWithGravity('Something went wrong. Please try again.',
              Toast.LONG, Toast.BOTTOM);
        });
  };

  if (policiesList.loading) {
    return (
        <View style={[globalStyles.fl1, globalStyles.aic, globalStyles.jcc]}>
          {/* <ActivityIndicator size="large" color="red"/> */}
          <Image source={SpinnerImg} style={{width: 100, height: 100}}/>
        </View>
    );
  }

  const buildPolicyCard = () => {
    let activePolicyKey = '';

    switch (activePolityType) {
      case 0:
        activePolicyKey = 'All';
        break;
      case 1:
        activePolicyKey = 'MotorInsurancePolicies';
        break;
      case 2:
        activePolicyKey = 'PropertyInsurancePolicies';
        break;
      case 3:
        activePolicyKey = 'HealthInsurancePolicies';
        break;
      case 4:
        activePolicyKey = 'UtilityInsurancePolicies';
        break;
      case 5:
        activePolicyKey = 'ArchivedPolicies';
        break;
    }

    const currPoliciesCount = policiesList[activePolicyKey].length;

    return (
        <View style={styles.spContent}>
          <Text style={styles.spContentHeader}>{POLICIES_TYPE[activePolityType]}<P
              fontSize={12} color="#666666"> ({currPoliciesCount})</P></Text>
          {/*<View style={styles.spContentFilterSection}>*/}
          {/*  <Pressable style={styles.spContentFilter}>*/}
          {/*    <Ionicons*/}
          {/*        name="funnel-outline"*/}
          {/*        color="rgb(1, 154, 232)"*/}
          {/*        size={18}*/}
          {/*    />*/}
          {/*    <Text style={styles.spContentFilterText}>Filter</Text>*/}
          {/*  </Pressable>*/}
          {/*  <Pressable style={styles.spContentFilter}>*/}
          {/*    <Ionicons name="filter" color="rgb(1, 154, 232)" size={19}/>*/}
          {/*    <Text style={styles.spContentFilterText}>Sort</Text>*/}
          {/*  </Pressable>*/}
          {/*</View>*/}
          {
            currPoliciesCount === 0 ?
                <Text style={[globalStyles.h3, globalStyles.mt20]}>You don't
                  have any policies</Text> :
                policiesList[activePolicyKey].map(item => <InsurancePolicyCard
                        isArchive={activePolityType === 5}
                        key={item.idAsString}
                        data={item}
                    />,
                )
          }
        </View>
    );
  };

  const policiesTypeLength = POLICIES_TYPE.length;

  return (
      <ScrollView style={styles.sp}>
        <ScrollView
            horizontal
            showsVerticalScrollIndicator={false}
            showsHorizontalScrollIndicator={false}
            style={styles.spHeader}
        >
          {
            POLICIES_TYPE.map((item, index) => {
              const headerItemStyle = activePolityType === index ?
                  styles.spHeaderActiveItem :
                  styles.spHeaderItem;
              const headerItemTextStyle = activePolityType === index ?
                  styles.spHeaderActiveItemText :
                  styles.spHeaderItemText;

              const handlePolicyTypeChange = () => {
                setActivePolicyType(index);
              };

              return (
                  <Pressable
                      style={[
                        headerItemStyle,
                        index === policiesTypeLength - 1 && globalStyles.mr10,
                      ]}
                      onPress={handlePolicyTypeChange}
                      key={index}
                  >
                    <Text style={headerItemTextStyle}>{item}</Text>
                  </Pressable>
              );
            })
          }
        </ScrollView>
        {buildPolicyCard()}
      </ScrollView>
  );
};

export {SavedPolicies};
