import React, { useState } from 'react';
import { Image, StyleSheet, View } from 'react-native';

/**
 * A box with a picture filling it edge to edge (cropped, never stretched), with
 * children on top. Replaces ImageBackground, which on some Android phones drew
 * the picture narrower than the box and left a strip without it. Here the box
 * is measured and the picture is given exactly that size.
 */
export default function Photo({ source, style, children, ...props }) {
  const [size, setSize] = useState(null);

  const onLayout = (event) => {
    const { width, height } = event.nativeEvent.layout;
    setSize((old) => (old && old.width === width && old.height === height ? old : { width, height }));
  };

  return (
    <View style={[styles.box, style]} onLayout={onLayout} {...props}>
      {size && (
        <Image
          source={source}
          resizeMode="cover"
          resizeMethod="resize"
          style={[styles.picture, { width: size.width, height: size.height }]}
        />
      )}
      {children}
    </View>
  );
}

const styles = StyleSheet.create({
  box: { overflow: 'hidden' },
  picture: { position: 'absolute', top: 0, left: 0 },
});
