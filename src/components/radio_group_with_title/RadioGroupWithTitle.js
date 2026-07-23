import React from 'react';
import {Pressable, StyleSheet, Text, View} from 'react-native';
import PropTypes from 'prop-types';
import {Radio} from '../radio/Radio';
import {GLOBAL_FONT_FAMILY} from '../../helpers/utils';

const styles = StyleSheet.create({
  // rg - Radio Group
  rg: {
    flexDirection: 'column',
  },
  rgTitle: {
    fontFamily: GLOBAL_FONT_FAMILY.Regular,
    fontSize: 15,
    lineHeight: 24,
    color: '#000000',
  },
  rgWrapper: {
    backgroundColor: '#ffffff',
    width: '100%',
    marginTop: 8,
    // borderRadius: Platform.OS === 'ios' ? 8 : 3,
    borderBottomLeftRadius: 8,
    borderBottomRightRadius: 8,
  },
  rgButton: {
    flexDirection: 'row',
    minHeight: 42,
    alignItems: 'center',
    paddingVertical: 15,
    paddingLeft: 15,
  },
  rgBottomBorder: {
    borderBottomWidth: 0.5,
    borderBottomColor: '#cccccc',
  },
  rgButtonText: {
    flex: 1,
    fontFamily: GLOBAL_FONT_FAMILY.Regular,
    fontSize: 15,
    lineHeight: 24,
    color: '#333333',
    marginRight: 5,
  },
});

const RadioGroupWithTitle = ({title = '', data = [], style, selectedIndex = -1, onChange}) => {
  const dataLength = data.length;

  return (
      <View style={[styles.rg, style]}>
        {title !== '' && <Text style={styles.rgTitle}>{title}</Text>}
        {
          dataLength > 0 && (
              <View style={styles.rgWrapper}>
                {
                  data.map((item, index) => {
                    const selectOption = () => {
                      onChange(index);
                    };

                    return (
                        <Pressable
                            key={index}
                            style={[
                              styles.rgButton,
                              index < dataLength - 1 && styles.rgBottomBorder,
                            ]}
                            onPress={selectOption}
                        >
                          <Text style={styles.rgButtonText}>{item}</Text>
                          <Radio active={selectedIndex === index}/>
                        </Pressable>
                    );
                  })
                }
              </View>
          )
        }
      </View>
  );
};

RadioGroupWithTitle.propTypes = {
  title: PropTypes.string.isRequired,
  style: PropTypes.object,
  data: PropTypes.array.isRequired,
  selectedIndex: PropTypes.number,
  onChange: PropTypes.func,
};

export {RadioGroupWithTitle};
