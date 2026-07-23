import React, {memo} from 'react';
import {FlatList, Pressable, StyleSheet, Text, View} from 'react-native';
import Icon from 'react-native-vector-icons/Feather';
import PropTypes from 'prop-types';

const styles = StyleSheet.create({
  countryItem: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 13,
    paddingHorizontal: 20,
    marginVertical: 2,
    borderLeftWidth: 6,
    borderLeftColor: 'transparent',
  },
  countryItemActive: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 13,
    paddingHorizontal: 20,
    marginVertical: 2,
    backgroundColor: '#efefef',
    borderLeftWidth: 6,
    borderLeftColor: '#00a06b',
  },
  countryItemText: {
    flex: 1,
    fontSize: 16,
  },
  countryItemActiveIcon: {
    width: 50,
    alignItems: 'flex-end',
  },
});

const CountryListWithCodes = memo(
    ({data = [], selectedCountryCode = '', onCountryChange}) => {

      if (data.length < 1) {
        return <Text>No data found</Text>;
      }

      const renderItem = ({item}) => {
        const {name, dial_code, code} = item;
        const isActive = selectedCountryCode === code;

        const handleChange = () => {
          onCountryChange(item);
        };

        return (
            <Pressable onPress={handleChange}>
              <View
                  style={
                    isActive ?
                        styles.countryItemActive :
                        styles.countryItem
                  }
              >
                <Text style={styles.countryItemText}>{name} {dial_code}</Text>
                {
                  isActive && (
                      <View style={styles.countryItemActiveIcon}>
                        <Icon name="check" size={20.6} color={'#000000'}/>
                      </View>
                  )
                }
              </View>
            </Pressable>
        );
      };

      const keyExtractor = item => item.code;

      return (
          <FlatList
              data={data}
              renderItem={renderItem}
              keyExtractor={keyExtractor}
          />
      );
    });

CountryListWithCodes.propTypes = {
  data: PropTypes.array,
  selectedCountryCode: PropTypes.string,
  onCountryChange: PropTypes.func,
};

export {CountryListWithCodes};
