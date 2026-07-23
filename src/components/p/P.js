import React from 'react';
import {Text} from 'react-native';

const P = ({fontSize, color, children}) => {

  const styles = {
    fontSize: fontSize || 14,
    color: color || '#050a19',
  };

  return <Text style={styles}>{children}</Text>;
};

export {P};
