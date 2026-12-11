import React from 'react';
import { StyleSheet, TouchableOpacity } from 'react-native';

/** Icon with a 44pt touch area and a screen-reader label. */
export default function IconButton({ icon: Icon, label, color, size = 24, fill = 'none', style, onPress, ...props }) {
  return (
    <TouchableOpacity
      accessibilityRole="button"
      accessibilityLabel={label}
      style={[styles.button, style]}
      onPress={onPress}
      {...props}
    >
      <Icon color={color} size={size} fill={fill} />
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  button: { minWidth: 44, minHeight: 44, alignItems: 'center', justifyContent: 'center' },
});
