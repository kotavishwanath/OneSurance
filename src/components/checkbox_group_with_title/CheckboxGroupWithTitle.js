import React from 'react';
import {Pressable, Text, View} from 'react-native';
import styles from './CheckboxGroupWithTitleStyles';
import PropTypes from 'prop-types';
import {Checkbox} from '../checkbox/Checkbox';

const CheckboxGroupWithTitle = props => {
  const {
    title = '',
    data = [],
    style,
    selectedIndexes = [],
    onChange,
  } = props;

  const handleSelectedCheckbox = index => {
    let tempArr = [...selectedIndexes].sort();
    const tempIndex = tempArr.indexOf(index);

    if (tempIndex > -1) {
      tempArr.splice(tempIndex, 1);
    } else tempArr.push(index);

    onChange(tempArr);
  };

  const dataLength = data.length;

  return (
      <View style={[styles.cg, style]}>
        {title !== '' && <Text style={styles.cgTitle}>{title}</Text>}
        {
          dataLength > 0 && (
              <View style={styles.cgWrapper}>
                {
                  data.map((item, index) => {
                    const isActive = selectedIndexes.indexOf(index) > -1;

                    return (
                        <Pressable
                            key={index}
                            style={[
                              styles.cgButton,
                              index < dataLength - 1 && styles.cgBottomBorder,
                            ]}
                            onPress={() => handleSelectedCheckbox(index)}
                        >
                          <Text style={styles.cgButtonText}>{item}</Text>
                          <Checkbox active={isActive}/>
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

CheckboxGroupWithTitle.propTypes = {
  title: PropTypes.string.isRequired,
  style: PropTypes.object,
  data: PropTypes.array.isRequired,
  selectedIndexes: PropTypes.array,
  onChange: PropTypes.func,
};

export {CheckboxGroupWithTitle};
